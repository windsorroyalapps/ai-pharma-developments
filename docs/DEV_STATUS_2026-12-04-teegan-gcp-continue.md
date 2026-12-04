# DEV STATUS 2026-12-04 — Teegan GCP + Payment Continue

## Status
- gcloud SDK 594.0.1 installed in sandbox.
- No active account. Project unset. No IAM mutated (per apd-gcp-access skill).
- Fresh auth URL required (previous expired).

## Operator auth (run on controlled machine)
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```
Then set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.

## Privileges (created by bootstrap.sh after auth)
Runtime SA apd-payment-sa:
- secretmanager.secretAccessor
- logging.logWriter
- run.invoker
+ secret-level on stripe-* secrets

Deploy SA apd-deploy-sa:
- run.admin
- artifactregistry.writer
- cloudbuild.builds.editor
- iam.serviceAccountUser
- iam.workloadIdentityUser via WIF pool github-apd (bound to windsorroyalapps/ai-pharma-developments)

Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key. Test versions only until ID verification.

## Skills present (no new required for payment/Stripe)
- apd-gcp-access (this workflow)
- gcloud
- payment-api
- stripe
- stripe-full
Agent rule enforced: confirm=true for any agent-created Checkout Session. Refuse otherwise.

## Site + automation ready (no live charges)
- pay.html + stripe-checkout.js: local dry-run ledger when Cloud Run placeholder present
- automation.html + process-queue.js: confirm-gated queues
- catalog.html: fixed SKUs with dry-run checkout
- cloud/worker: dry-run-server.js + full index.js (sessions, webhooks, ledger)
- All paths refuse live until Stripe ID verification + explicit live confirmation + STRIPE_LIVE_OK=1

## Next after auth + test keys
1. Deploy worker to Cloud Run (australia-southeast1)
2. Replace YOUR-CLOUD-RUN-URL and pk_test_placeholder in pay.html
3. Add test secret versions
4. Webhook endpoint + Stripe CLI local forward for testing
5. Live only after operator supplies ID docs and confirms

R = (W × C) ÷ T: auth is sole blocker. Site features compound until then. No ID docs stored. No keys in git.
