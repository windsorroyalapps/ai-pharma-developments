# Payment and GCP status — 2026-12-04 09:36 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK 594.0.1 installed. `gcloud auth list` empty (no credentialed accounts). Project unset. **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

**Authenticate now (operator machine):**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

After auth succeeds, reply with PROJECT_ID only, then run:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / improved this cycle (dry-run only)
- Added GET `/readiness` on dry-run-server.js: structured readiness board (capabilities, blockers, ledger summary, ready_for_dry_run=true, ready_for_live=false). Agent confirm=true gate noted. Always dry-run, no charges.


- Restored full `cloud/worker/dry-run-server.js` (was placeholder in recent commits) and confirmed `/subscription-preview` + `/customer-preview` endpoints.
- `/subscription-preview`: amount_cents (default 5000), interval month|year, optional sku/email. Agent source requires confirm=true. Always charged=false, created=false. Appends ledger.
- confirm=true gate remains enforced for agent source in checkout-gate.js, dry-run-server.js, index.js, and process-queue.js.
- Automation console forms already target localhost:8080 for dry-run previews.
- No secrets or ID documents stored. Live charges still blocked. Runtime SA never granted Owner/Editor.

## Still needs operator

1. gcloud auth login (no-launch-browser) on a machine that can complete the flow. Reply with PROJECT_ID only.
2. Stripe Dashboard: finish identity verification. Paste test keys only into Secret Manager (names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key). Never commit values.
3. After bootstrap: set GitHub Actions vars GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
4. Explicit "live" confirmation before any live charges. Agent orders always require confirm=true.

Continue expanding static site + dry-run ledger + automation console without live keys or IAM mutations.
