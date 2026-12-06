#!/usr/bin/env node
/**
 * Payment worker routes without npm packages or Stripe keys.
 * Same confirm=true gate as index.js. Never charges. Never refunds.
 *
 * Usage: node cloud/worker/dry-run-server.js
 * PORT defaults to 8080. APD_LEDGER_DIR writes worker.jsonl.
 */
const http = require('http');
const crypto = require('crypto');
const url = require('url');
const { append, summarizeDir } = require('./ledger');
const { buildCreditNote, CATALOG } = require('./credit-note');

const PORT = Number(process.env.PORT || 8080);
const ALLOWED = ['aud'];

function validate(body) {
  const blob = JSON.stringify(body || {});
  if (/sk_(live|test)_|pk_live_|whsec_/.test(blob)) {
    return { error: 'do not send secrets in the request body', status: 400 };
  }
  const amount = body.amount_cents == null ? 10000 : body.amount_cents;
  const currency = String(body.currency || 'aud').toLowerCase();
  const source = body.source || 'website';
  if (source === 'agent' && body.confirm !== true) {
    return { error: 'agent orders require confirm=true', status: 403 };
  }
  if (!Number.isInteger(amount) || amount < 100) {
    return { error: 'amount_cents must be integer >= 100', status: 400 };
  }
  if (!ALLOWED.includes(currency)) {
    return { error: 'currency must be aud until multi-currency is enabled', status: 400 };
  }
  const mode = body.mode === 'subscription' || body.mode === 'subscription_preview' ? 'subscription' : 'payment';
  return {
    amount_cents: amount,
    currency,
    description: body.description || 'AI Pharma Developments services',
    customer_email: body.customer_email || null,
    source,
    confirm: body.confirm === true,
    mode,
    sku: body.sku || null,
  };
}

function send(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; if (data.length > 1e6) reject(new Error('too large')); });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  const path = parsed.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    });
    return res.end();
  }

  if (req.method === 'GET' && (path === '/healthz' || path === '/health' || path === '/ready')) {
    return send(res, 200, {
      ok: true,
      service: 'apd-payment-worker-dry-run',
      dry_run: true,
      live_charges: false,
      confirm_gate: true,
      stripe_configured: false,
      intake: true,
      credit_notes: true,
      invoice_preview: true,
      support_ticket: true,
      support_queue: true,
      readiness: true,
      catalog: true,
      quote: true,
      queues: true,
      stats: true,
      customer_preview: true,
      blockers: ['gcp_auth_missing', 'stripe_test_key_missing', 'stripe_identity_verification_pending'],
      note: 'Dry-run only. No live charges until operator GCP login and Stripe Dashboard identity verification complete. confirm=true gate enforced for agents.',
      ledger: summarizeDir(),
    });
  }
  if (req.method === 'GET' && path === '/catalog') {
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      currency: 'aud',
      items: CATALOG,
      note: 'SKU catalog for dry-run quotes and credit notes. Never charges.',
    });
  }
  if (req.method === 'GET' && path === '/ledger/summary') {
    return send(res, 200, summarizeDir());
  }
  if (req.method === 'GET' && path === '/stats') {
    const summary = summarizeDir();
    return send(res, 200, { ok: true, dry_run: true, live_charges: false, summary, note: 'stats' });
  }
  if (req.method === 'GET' && path === '/intake/summary') {
    const summary = summarizeDir();
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      summary,
      note: 'Dry-run intake summary. No PHI. confirm=true required for agent source.',
    });
  }

  if (req.method !== 'POST') return send(res, 404, { error: 'not found' });

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    return send(res, 400, { error: 'invalid json' });
  }

  if (path === '/create-checkout-session') {
    const order = validate(body);
    if (order.error) return send(res, order.status, { error: order.error });
    const id = 'cs_dry_' + crypto.randomBytes(8).toString('hex');
    const success_url = body.success_url || 'https://aipharmadevelopments.com/pay.html?success=1';
    append('dry_run_session', {
      id,
      amount_cents: order.amount_cents,
      currency: order.currency,
      email: order.customer_email,
      source: order.source,
      mode: order.mode,
      sku: order.sku || null,
    });
    return send(res, 200, {
      id,
      url: success_url + (success_url.includes('?') ? '&' : '?') + 'dry_run=1&session=' + id,
      dry_run: true,
      mode: order.mode,
      charged: false,
    });
  }

  if (path === '/agent-order') {
    if (body.confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    const order = validate({ ...body, source: 'agent', confirm: true });
    if (order.error) return send(res, order.status, { error: order.error });
    const id = 'ord_' + crypto.randomBytes(6).toString('hex');
    append('agent_order_queued', { id, amount_cents: order.amount_cents, currency: order.currency, source: 'agent', mode: order.mode, charged: false });
    return send(res, 200, { ok: true, id, charged: false, note: 'queued only; no live charge' });
  }

  if (path === '/credit-note') {
    const note = buildCreditNote(body, CATALOG);
    if (note.error) return send(res, note.status, { error: note.error });
    const id = 'cn_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('credit_note_preview', Object.assign({ id }, note));
    return send(res, 200, { ok: true, id, charged: false, refunded: false, stripe_refund: false, row });
  }

  if (path === '/intake') {
    const secretErr = /sk_(live|test)_|pk_live_|whsec_/.test(JSON.stringify(body));
    if (secretErr) return send(res, 400, { error: 'do not send secrets' });
    const { name, email, org, when, need, source, confirm } = body || {};
    if (source === 'agent' && confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    if (!name || !email || !need) {
      return send(res, 400, { error: 'name, email, and need are required' });
    }
    append('consult_intake', {
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 200),
      org: String(org || '').slice(0, 200),
      when: String(when || '').slice(0, 200),
      need: String(need).slice(0, 4000),
    });
    return send(res, 200, { ok: true, queued: true, charged: false });
  }

  if (path === '/invoice-preview') {
    const order = validate(body || {});
    if (order.error) return send(res, order.status, { error: order.error });
    const id = 'inv_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('invoice_preview', {
      id,
      amount_cents: order.amount_cents,
      currency: order.currency,
      email: order.customer_email || null,
      source: order.source,
      sku: order.sku || null,
      mode: order.mode,
      charged: false,
    });
    return send(res, 200, {
      ok: true,
      id,
      dry_run: true,
      charged: false,
      currency: order.currency,
      amount_cents: order.amount_cents,
      note: 'preview only; no Stripe invoice created',
      row,
    });
  }

  if (path === '/queue/process') {
    const items = Array.isArray(body.items) ? body.items : [];
    const results = [];
    for (const item of items) {
      const source = item.source || 'website';
      if (source === 'agent' && item.confirm !== true) {
        const refused = { ok: false, status: 'refused', reason: 'agent orders require confirm=true', charged: false };
        append('queue_refused', refused);
        results.push(refused);
        continue;
      }
      const id = 'q_' + crypto.randomBytes(4).toString('hex');
      const processed = { ok: true, status: 'queued', id, type: item.type || 'order', source, charged: false };
      append('queue_processed', processed);
      results.push(processed);
    }
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      total: results.length,
      charged: 0,
      results,
    });
  }

  return send(res, 404, { error: 'not found' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(JSON.stringify({ listening: PORT, dry_run: true, live_charges: false }));
  });
}

module.exports = { validate, server };
