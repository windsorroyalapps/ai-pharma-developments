#!/usr/bin/env node
/**
 * Process a local automation queue without charging.
 * Agent items are dropped unless confirm === true.
 * Consult intake rows do not require an amount and never charge.
 * Writes an append-only JSONL ledger. No Stripe calls.
 *
 * Usage: node cloud/automation/process-queue.js [queue.json]
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const input = process.argv[2] || path.join(__dirname, 'sample-queue.json');
const outDir = process.env.APD_LEDGER_DIR || path.join(process.cwd(), '.apd-ledger');
const ledgerPath = path.join(outDir, 'automation.jsonl');

function load(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error('queue must be a JSON array');
  return data;
}

function append(row) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.appendFileSync(ledgerPath, JSON.stringify(row) + '\n');
}

function refuse(reason) {
  return { ok: false, status: 'refused', reason, charged: false };
}

function processItem(item) {
  const source = item.source || 'website';
  const type = item.type || 'order';

  if (source === 'agent' && item.confirm !== true) {
    return refuse('agent orders require confirm=true');
  }

  if (type === 'consult_intake') {
    if (!item.email || !item.need) {
      return { ok: false, status: 'invalid', reason: 'consult_intake requires email and need', charged: false };
    }
    return {
      ok: true,
      status: 'queued',
      type: 'consult_intake',
      id: 'int_' + crypto.randomBytes(6).toString('hex'),
      email: String(item.email).slice(0, 200),
      name: item.name ? String(item.name).slice(0, 120) : null,
      need: String(item.need).slice(0, 500),
      source,
      confirm: item.confirm === true,
      charged: false,
      mode: 'dry_run',
    };
  }

  if (type === 'support_ticket') {
    if (!item.email || !item.subject) {
      return { ok: false, status: 'invalid', reason: 'support_ticket requires email and subject', charged: false };
    }
    return {
      ok: true,
      status: 'queued',
      type: 'support_ticket',
      id: 'sup_' + crypto.randomBytes(6).toString('hex'),
      email: String(item.email).slice(0, 200),
      subject: String(item.subject).slice(0, 200),
      body: item.body ? String(item.body).slice(0, 1000) : null,
      source,
      confirm: item.confirm === true,
      charged: false,
      mode: 'dry_run',
    };
  }

  if (type === 'invoice_preview') {
    const skus = Array.isArray(item.skus) ? item.skus.map(String) : [];
    if (!skus.length) {
      return { ok: false, status: 'invalid', reason: 'invoice_preview requires skus', charged: false };
    }
    return {
      ok: true,
      status: 'preview',
      type: 'invoice_preview',
      id: 'inv_preview_' + crypto.randomBytes(4).toString('hex'),
      skus,
      email: item.email || null,
      source,
      confirm: item.confirm === true,
      charged: false,
      billed: false,
      mode: 'dry_run',
    };
  }

  if (type === 'subscription_preview') {
    const amount = Number(item.amount_cents);
    if (!Number.isInteger(amount) || amount < 100) {
      return { ok: false, status: 'invalid', reason: 'subscription_preview requires amount_cents integer >= 100', charged: false };
    }
    return {
      ok: true,
      status: 'preview',
      type: 'subscription_preview',
      id: 'sub_preview_' + crypto.randomBytes(4).toString('hex'),
      sku: item.sku || null,
      amount_cents: amount,
      interval: item.interval || 'month',
      email: item.email || null,
      source,
      confirm: item.confirm === true,
      charged: false,
      billed: false,
      mode: 'dry_run',
    };
  }

  if (type === 'credit_note') {
    const amount = Number(item.amount_cents);
    if (!item.sku || !Number.isInteger(amount) || amount < 100) {
      return { ok: false, status: 'invalid', reason: 'credit_note requires sku and amount_cents integer >= 100', charged: false };
    }
    return {
      ok: true,
      status: 'preview',
      type: 'credit_note',
      id: 'cn_preview_' + crypto.randomBytes(4).toString('hex'),
      sku: String(item.sku).slice(0, 80),
      amount_cents: amount,
      reason: item.reason ? String(item.reason).slice(0, 240) : 'dry-run adjustment',
      related_invoice: item.related_invoice ? String(item.related_invoice).slice(0, 80) : null,
      source,
      confirm: item.confirm === true,
      charged: false,
      refunded: false,
      stripe_refund: false,
      mode: 'dry_run',
    };
  }


  if (type === 'customer_preview') {
    if (!item.email) {
      return { ok: false, status: 'invalid', reason: 'customer_preview requires email', charged: false };
    }
    return {
      ok: true,
      status: 'preview',
      type: 'customer_preview',
      id: 'cus_preview_' + crypto.randomBytes(4).toString('hex'),
      email: String(item.email).slice(0, 200),
      name: item.name ? String(item.name).slice(0, 120) : null,
      source,
      confirm: item.confirm === true,
      charged: false,
      created: false,
      mode: 'dry_run',
    };
  }

  if (type === 'fulfillment') {
    if (!item.order_id) {
      return { ok: false, status: 'invalid', reason: 'fulfillment requires order_id', charged: false };
    }
    return {
      ok: true,
      status: 'queued',
      type: 'fulfillment',
      id: 'ful_' + crypto.randomBytes(6).toString('hex'),
      order_id: String(item.order_id).slice(0, 80),
      note: item.note ? String(item.note).slice(0, 300) : null,
      source,
      confirm: item.confirm === true,
      charged: false,
      mode: 'dry_run',
    };
  }

  // default: order
  const amount = Number(item.amount_cents);
  if (!Number.isInteger(amount) || amount < 100) {
    return { ok: false, status: 'invalid', reason: 'amount_cents must be integer >= 100', charged: false };
  }
  return {
    ok: true,
    status: 'queued',
    type: 'order',
    id: 'ord_' + crypto.randomBytes(6).toString('hex'),
    sku: item.sku || null,
    amount_cents: amount,
    currency: item.currency || 'aud',
    email: item.email || null,
    source,
    confirm: item.confirm === true,
    charged: false,
    mode: 'dry_run',
  };
}

const items = load(input);
const results = items.map((item) => {
  const processed = processItem(item);
  const event = processed.ok
    ? (processed.status === 'preview' ? 'queue_preview' : 'queue_processed')
    : 'queue_refused';
  const row = {
    ts: new Date().toISOString(),
    event,
    source: item.source || 'website',
    confirm: item.confirm === true,
    charged: false,
    live_charges: false,
    ...processed,
  };
  append(row);
  return row;
});

const summary = {
  input,
  ledger: ledgerPath,
  total: results.length,
  queued: results.filter((r) => r.ok && r.status === 'queued').length,
  previews: results.filter((r) => r.ok && r.status === 'preview').length,
  refused: results.filter((r) => !r.ok).length,
  agent_refused: results.filter((r) => r.source === 'agent' && !r.ok && (r.reason || '').includes('confirm')).length,
  charged: 0,
  live_charges: false,
  dry_run: true,
  confirm_gate: true,
  note: 'Agent orders and agent consult_intake refuse unless confirm===true. Never charges.',
};
console.log(JSON.stringify({ summary, results }, null, 2));
if (results.some((r) => r.source === 'agent' && r.ok && r.confirm !== true)) process.exit(2);
