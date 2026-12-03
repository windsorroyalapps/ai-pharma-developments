#!/usr/bin/env node
/**
 * Local blocker summary for AI Pharma Developments.
 * No secrets, no GCP calls. Prints current operator blockers.
 * Agent checkout always requires confirm=true.
 */
const blockers = [
  'gcloud auth required (sandbox has SDK but no credentialed accounts; project unset)',
  'GitHub Actions variables unset: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA',
  'Secret Manager test key versions missing: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key',
  'Stripe Dashboard identity verification pending (live charges blocked until operator confirms "live")'
];

console.log(JSON.stringify({
  service: 'apd-blocker-summary',
  dry_run: true,
  live_charges: false,
  confirm_gate: true,
  region: 'australia-southeast1',
  checked_at: new Date().toISOString(),
  blockers,
  note: 'Do not invent project IDs. Never store secrets or ID documents. Runtime SA must not receive Owner/Editor.'
}, null, 2));
