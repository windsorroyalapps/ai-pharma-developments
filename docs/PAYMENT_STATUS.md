# Payment and GCP status — 2026-12-25 09:14 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK installed to $HOME/google-cloud-sdk (version 596.0.2). `gcloud auth list` returns no credentialed accounts. Project unset (`gcloud config get-value project` = unset). **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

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

## Built / confirmed this cycle (dry-run only)

- Enhanced worker health endpoint note with cycle timestamp and explicit auth blocker.
- Improved pay.html local ledger banner (charged forced false, local-only emphasis).
- Strengthened consult intake fallback message (no ID documents, GCP auth pending).
- Added explicit confirm=true gate status note in automation.html.
- confirm=true gate remains active on all agent paths. charged always false.
- Secrets remain name-only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key.
- All dry-run features (ledger, queues, previews, support, readiness, catalog, quote, intake) operational without keys.

## Blocked on operator
1. GCP login + PROJECT_ID
2. bootstrap + GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
3. Stripe test key versions into Secret Manager (after login)
4. Stripe identity verification before any live keys or charges. Explicit "live" confirmation required.

All features remain dry-run. No live charges. No secret values committed. No IAM mutations this cycle.
