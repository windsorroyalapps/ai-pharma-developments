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
const fs = require('fs');
const pathMod = require('path');
const { append, summarizeDir, recent } = require('./ledger');
const { buildCreditNote, CATALOG } = require('./credit-note');
const { queueSummary } = require('./queues-summary');

const PORT = Number(process.env.PORT || 8080);
const ALLOWED = ['aud'];
const LAST_RECHECK = '2027-01-01T09:36:00+11:00';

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
    req.on('data', chunk => { data += chunk; if (data.length > 32 * 1024) req.destroy(); });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

function recentSupportTickets(limit) {
  const dir = process.env.APD_LEDGER_DIR;
  const tickets = [];
  if (!dir || !fs.existsSync(dir)) return tickets;
  try {
    const files = fs.readdirSync(dir).filter(n => n.endsWith('.jsonl'));
    for (const f of files) {
      const lines = fs.readFileSync(pathMod.join(dir, f), 'utf8').split('\n').filter(Boolean);
      for (const line of lines) {
        try {
          const row = JSON.parse(line);
          if (row.event === 'support_ticket') tickets.push(row);
        } catch (e) {}
      }
    }
  } catch (e) {}
  return tickets.slice(-limit);
}

function processQueueItem(item) {
  const source = item.source || 'website';
  if (source === 'agent' && item.confirm !== true) {
    const row = append('queue_refused', { reason: 'agent orders require confirm=true', source, confirm: false, charged: false });
    return { ok: false, status: 'refused', reason: 'agent orders require confirm=true', charged: false, row };
  }
  const type = item.type || 'order';
  const id = 'q_' + crypto.randomBytes(6).toString('hex');
  const base = {
    id,
    type,
    source,
    confirm: item.confirm === true,
    charged: false,
    mode: 'dry_run',
  };
  if (type === 'order' || !type) {
    const amount = Number(item.amount_cents);
    if (!Number.isInteger(amount) || amount < 100) {
      const row = append('queue_refused', Object.assign({ reason: 'amount_cents must be integer >= 100' }, base));
      return { ok: false, status: 'invalid', reason: 'amount_cents must be integer >= 100', charged: false, row };
    }
    const row = append('queue_processed', Object.assign({
      amount_cents: amount,
      currency: item.currency || 'aud',
      sku: item.sku || null,
      email: item.email || null,
      status: 'queued',
    }, base));
    return { ok: true, status: 'queued', charged: false, row };
  }
  const row = append('queue_processed', Object.assign({ status: 'queued', note: 'type ' + type }, base));
  return { ok: true, status: 'queued', charged: false, row };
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
      subscription_preview: true,
      blockers: ['gcp_auth_missing', 'stripe_test_key_missing', 'stripe_identity_verification_pending'],
      note: 'Dry-run only. LIVE CHARGES BLOCKED. No live charges until operator GCP login and Stripe Dashboard identity verification complete. confirm=true gate enforced for agents. charged always false. Auth blocker: no credentialed gcloud account. Cycle 2027-01-01 09:36 AEDT Teegan. readiness last_recheck added.',
      ledger: summarizeDir(),
      health_cycle: '2027-01-01-teegan-recheck',
      last_recheck: LAST_RECHECK,
      timestamp: new Date().toISOString(),
    });
  }
  if (req.method === 'GET' && path === '/readiness') {
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      confirm_gate: true,
      charged_always_false: true,
      last_recheck: LAST_RECHECK,
      blockers: [
        { id: 'gcp_auth_missing', description: 'No credentialed gcloud account. Project unset. IAM not mutated.', action: 'Operator: gcloud auth login --no-launch-browser' },
        { id: 'stripe_test_key_missing', description: 'No Stripe test keys in Secret Manager', action: 'After GCP auth, add versions for stripe-secret-key, stripe-webhook-secret, stripe-publishable-key' },
        { id: 'stripe_identity_verification_pending', description: 'Stripe identity verification not complete', action: 'Complete in Stripe Dashboard. Live blocked until operator says live' }
      ],
      features: {
        catalog: true,
        quote: true,
        intake: true,
        credit_note: true,
        invoice_preview: true,
        subscription_preview: true,
        customer_preview: true,
        support_ticket: true,
        support_queue: true,
        ledger: true,
        agent_confirm_gate: true
      },
      note: 'All operational in dry-run. No live charges possible. last_recheck reported.',
      timestamp: new Date().toISOString()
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
  if (req.method === 'GET' && path === '/ledger/recent') {
    const limit = Number(url.parse(req.url, true).query.limit || 20);
    return send(res, 200, { ok: true, dry_run: true, charged: false, entries: recent(null, limit) });
  }
  if (req.method === 'GET' && path === '/queues/summary') {
    return send(res, 200, queueSummary());
  }
  if (req.method === 'GET' && path === '/support/queue') {
    const limit = Number(parsed.query.limit || 20);
    const tickets = recentSupportTickets(limit);
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      charged: false,
      count: tickets.length,
      tickets,
      note: 'Dry-run support queue listing. No charges. Agent tickets require confirm=true at creation.',
    });
  }

  if (req.method === 'GET' && path === '/stats') {
    const summary = summarizeDir();
    return send(res, 200, { ok: true, dry_run: true, live_charges: false, summary, note: 'stats' });
  }
  if (req.method === 'GET' && path === '/intake/summary') {
    const summary = summarizeDir();
    const intakes = [];
    try {
      const dir = process.env.APD_LEDGER_DIR;
      if (dir && fs.existsSync(dir)) {
        const files = fs.readdirSync(dir).filter(n => n.endsWith('.jsonl'));
        for (const f of files) {
          const lines = fs.readFileSync(pathMod.join(dir, f), 'utf8').split('\n').filter(Boolean);
          for (const line of lines.slice(-50)) {
            try {
              const row = JSON.parse(line);
              if (row.event && String(row.event).includes('intake')) intakes.push(row);
            } catch (e) {}
          }
        }
      }
    } catch (e) {}
    return send(res, 200, {
      ok: true,
      dry_run: true,
      live_charges: false,
      summary,
      recent_intakes: intakes.slice(-20),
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
    const success_url = body.success_url || 'https://aipharmadevelopments.com/pay.html?success=1';
    const id = 'cs_dry_' + crypto.randomBytes(8).toString('hex');
    const row = append('dry_run_session', {
      id,
      amount_cents: order.amount_cents,
      currency: order.currency,
      email: order.customer_email,
      source: order.source,
      mode: order.mode,
      sku: order.sku || null,
      confirm: order.confirm,
    });
    return send(res, 200, {
      id,
      url: success_url + (success_url.includes('?') ? '&' : '?') + 'dry_run=1&session=' + id,
      dry_run: true,
      mode: order.mode,
      charged: false,
      row,
    });
  }

  if (path === '/agent-order') {
    if (body.confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    const order = validate({ ...body, source: 'agent', confirm: true });
    if (order.error) return send(res, order.status, { error: order.error });
    const id = 'ord_' + crypto.randomBytes(6).toString('hex');
    const row = append('agent_order_queued', {
      id,
      amount_cents: order.amount_cents,
      currency: order.currency,
      source: order.source,
      mode: order.mode,
      sku: order.sku || null,
      confirm: true,
      charged: false,
    });
    return send(res, 200, { ok: true, id, charged: false, note: 'queued only; no live charge', row });
  }

  if (path === '/credit-note') {
    const note = buildCreditNote(body, CATALOG);
    if (note.error) return send(res, note.status, { error: note.error });
    const id = 'cn_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('credit_note_preview', Object.assign({ id }, note));
    return send(res, 200, { ok: true, id, charged: false, refunded: false, stripe_refund: false, row });
  }

  if (path === '/intake') {
    const blob = JSON.stringify(body || {});
    if (/sk_(live|test)_|pk_live_|whsec_/.test(blob)) {
      return send(res, 400, { error: 'do not send secrets in the request body' });
    }
    const { name, email, org, when, need, source, confirm } = body || {};
    if (source === 'agent' && confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    if (!name || !email || !need) {
      return send(res, 400, { error: 'name, email, and need are required' });
    }
    if (String(need).length > 4000) {
      return send(res, 400, { error: 'need too long' });
    }
    const row = append('consult_intake', {
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 200),
      org: String(org || '').slice(0, 200),
      when: String(when || '').slice(0, 200),
      need: String(need).slice(0, 4000),
      source: source || 'website',
      confirm: confirm === true,
    });
    return send(res, 200, { ok: true, queued: true, charged: false, row });
  }

  if (path === '/invoice-preview') {
    const order = validate(body);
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

  if (path === '/customer-preview') {
    const { email, name, source, confirm } = body || {};
    if (source === 'agent' && confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    if (!email) return send(res, 400, { error: 'email required' });
    const id = 'cus_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('customer_preview', {
      id,
      email: String(email).slice(0, 200),
      name: name ? String(name).slice(0, 120) : null,
      source: source || 'website',
      confirm: confirm === true,
      charged: false,
    });
    return send(res, 200, { ok: true, id, dry_run: true, charged: false, note: 'preview only; no Stripe Customer created', row });
  }

  if (path === '/subscription-preview') {
    const order = validate(body);
    if (order.error) return send(res, order.status, { error: order.error });
    const id = 'sub_dry_' + crypto.randomBytes(6).toString('hex');
    const interval = body.interval || 'month';
    const row = append('subscription_preview', {
      id,
      amount_cents: order.amount_cents,
      currency: order.currency,
      interval,
      email: order.customer_email || null,
      source: order.source,
      sku: order.sku || null,
      confirm: order.confirm,
      charged: false,
    });
    return send(res, 200, {
      ok: true,
      id,
      dry_run: true,
      charged: false,
      interval,
      note: 'preview only; no Stripe Subscription created',
      row,
    });
  }

  if (path === '/quote') {
    const { sku, email, source = 'website', confirm, description } = body || {};
    if (source === 'agent' && confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    if (!sku) return send(res, 400, { error: 'sku required' });
    const catalog = [
      { sku: 'consult-30', amount_cents: 15000 },
      { sku: 'scoping', amount_cents: 45000 },
      { sku: 'support', amount_cents: 25000 },
      { sku: 'careflow-setup', amount_cents: 35000 },
      { sku: 'retainer', amount_cents: 100000 },
      { sku: 'ops-retainer', amount_cents: 75000 },
    ];
    const item = catalog.find(c => c.sku === sku);
    if (!item) return send(res, 400, { error: 'unknown sku' });
    const id = 'qt_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('quote_preview', {
      id,
      sku,
      amount_cents: item.amount_cents,
      currency: 'aud',
      email: email || null,
      source,
      confirm: confirm === true,
      description: description || null,
      charged: false,
    });
    return send(res, 200, { ok: true, id, dry_run: true, charged: false, amount_cents: item.amount_cents, note: 'quote preview only', row });
  }

  if (path === '/queue/process') {
    const items = Array.isArray(body.items) ? body.items : [];
    const results = items.map(processQueueItem);
    const summary = {
      total: results.length,
      queued: results.filter(r => r.ok).length,
      refused: results.filter(r => !r.ok).length,
      charged: 0,
      live_charges: false,
    };
    const row = append('queue_process', { ...summary, note: 'dry-run queue batch' });
    return send(res, 200, { ok: true, dry_run: true, summary, results, charged: 0, row });
  }

  if (path === '/support') {
    const blob = JSON.stringify(body || {});
    if (/sk_(live|test)_|pk_live_|whsec_/.test(blob)) {
      return send(res, 400, { error: 'do not send secrets in the request body' });
    }
    const { subject, message, email, source = 'website', confirm } = body || {};
    if (source === 'agent' && confirm !== true) {
      return send(res, 403, { error: 'agent orders require confirm=true' });
    }
    if (!subject || !message) {
      return send(res, 400, { error: 'subject and message are required' });
    }
    if (String(message).length > 4000) {
      return send(res, 400, { error: 'message too long' });
    }
    const id = 'sup_dry_' + crypto.randomBytes(6).toString('hex');
    const row = append('support_ticket', {
      id,
      subject: String(subject).slice(0, 200),
      message: String(message).slice(0, 4000),
      email: email ? String(email).slice(0, 200) : null,
      source,
      confirm: confirm === true,
      charged: false,
      status: 'queued',
    });
    return send(res, 200, { ok: true, id, queued: true, charged: false, note: 'support ticket queued (dry-run, no charge)', row });
  }

  return send(res, 404, { error: 'not found' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(JSON.stringify({ listening: PORT, dry_run: true, live_charges: false }));
  });
}

module.exports = { validate, server, processQueueItem };
