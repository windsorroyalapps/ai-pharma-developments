# Payment and GCP status — 2026-12-18 09:15 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK installed to $HOME/google-cloud-sdk (version 596.0.0). `gcloud auth list` returns empty array (no credentialed accounts). Project unset (`gcloud config get-value project` = unset). **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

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

- Added POST `/quote` to `cloud/worker/dry-run-server.js` (catalog SKU lookup, confirm=true gate for agent source, ledger append, charged always false).
- Added matching dry-run quote form to `automation.html` (select SKU, source, confirm checkbox).
- Existing confirm=true gates, ledger, queues, customer/subscription/invoice previews remain intact.
- No secrets or ID documents stored. Live charges still blocked. Runtime SA never granted Owner/Editor. WIF pool bound only to windsorroyalapps/ai-pharma-developments. Region australia-southeast1.
- Static site remains dry-run ready. Agent orders require confirm=true.

## Still needs operator

1. gcloud auth login (no-launch-browser) on a machine that can complete the flow. Reply with PROJECT_ID only.
2. Stripe Dashboard: finish identity verification. Paste test keys only into Secret Manager (names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key). Never commit values.
3. After bootstrap: set GitHub Actions vars GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
4. Explicit "live" confirmation before any live charges. Agent orders always require confirm=true.

Continue expanding static site + dry-run ledger + automation console without live keys or IAM mutations.

R = (W × C) ÷ T. Goal: least-privilege GCP access + agent-gated dry-run Stripe. Concentration on status accuracy and readiness. Distractions minimized.
