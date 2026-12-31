/** Operator readiness board. Names only. No secret values. */
(function () {
  var board = {
    live_charges: false,
    confirm_gate: true,
    checked_at: '2027-01-01T09:19:00Z',
    secret_names: ['stripe-secret-key', 'stripe-webhook-secret', 'stripe-publishable-key'],
    github_actions_vars: ['GCP_PROJECT_ID', 'GCP_REGION', 'GCP_WIF_PROVIDER', 'GCP_DEPLOY_SA'],
    blockers: [
      'gcloud auth required: SDK 596.0.2 present in sandbox, gcloud auth list empty, project unset. Operator runs gcloud auth login --no-launch-browser on controlled machine, then provides real PROJECT_ID. Do not invent IDs. IAM not mutated.',
      'GitHub Actions vars unset: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA. Deploy workflow skips without them.',
      'Secret Manager versions missing: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (test keys only after operator pastes).',
      'Stripe Dashboard identity verification still required before any live keys. Do not store ID documents in git or skills.'
    ],
    dry_run_ready: ['support_queue', 'ledger', 'checkout_gate', 'agent_confirm_true', 'invoice_preview', 'credit_notes', 'consult_intake', 'queue_processing']
  };
  var list = document.getElementById('blocker-list');
  var live = document.getElementById('live-line');
  if (!list || !live) return;
  board.blockers.forEach(function (item) {
    var li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  live.textContent = 'Checked ' + board.checked_at + '. live_charges=' + board.live_charges + '. Agent checkout refuses unless confirm=true. Region default australia-southeast1. Dry-run fully ready (support queue listing, ledger, invoice preview, consult intake, queue processing). No live charges. GCP auth, GitHub Actions vars, and Stripe test keys in Secret Manager still required.';
})();
