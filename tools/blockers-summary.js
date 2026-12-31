#!/usr/bin/env node
/**
 * Offline summary of current blockers for AI Pharma Developments payment worker.
 * Does not call gcloud, Stripe, or any network. Never reads or prints secret values.
 * Agent checkout still requires confirm=true. Live charges remain blocked.
 */
const blockers = [
  {
    id: 'gcloud_auth',
    description: 'No credentialed gcloud account. Project unset. IAM not mutated.',
    action: 'Operator: gcloud auth login --no-launch-browser && gcloud auth application-default login --no-launch-browser, then supply PROJECT_ID only.',
  },
  {
    id: 'github_actions_vars',
    description: 'GitHub Actions repository variables not set.',
    action: 'After bootstrap, set GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA from print-github-vars.sh output.',
  },
  {
    id: 'stripe_test_keys',
    description: 'Stripe test keys not present in Secret Manager.',
    action: 'After GCP auth, add versions for stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (test keys only). Live keys wait for identity verification + explicit live confirmation.',
  },
];

const summary = {
  ok: true,
  dry_run: true,
  live_charges: false,
  confirm_gate: true,
  charged: false,
  blockers,
  note: 'All operational paths remain dry-run. No secrets stored or printed. Owner/Editor not granted.',
  timestamp: new Date().toISOString(),
};

console.log(JSON.stringify(summary, null, 2));
process.exit(0);
