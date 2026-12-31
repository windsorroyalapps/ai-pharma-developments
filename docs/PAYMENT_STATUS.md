# Payment and GCP status — 2027-01-01 09:20 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK installed to $HOME/google-cloud-sdk (version 596.0.2). `gcloud auth list` returns no credentialed accounts. Project unset (`gcloud config get-value project` = unset). **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

**Authenticate now (operator machine):**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

Auth URL generated this cycle (complete on your machine; expires quickly):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=y33UlRO3xluMvlLmH0PMtQIPK7ycQE&prompt=consent&token_usage=remote&access_type=offline&code_challenge=NRI6VI9MP2DsXNJaR1o-R9Iqf6TnB7ZPTVi8Sm7tiwc&code_challenge_method=S256

After auth succeeds, reply with PROJECT_ID only, then run:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / confirmed this cycle (dry-run only)

- Confirmed gcloud 596.0.2 installed, no credentialed accounts, project unset. Zero IAM changes.
- Improved automation console: added Queues Summary section that fetches GET /queues/summary from local dry-run worker.
- Updated dry-run-server.js health note and cycle stamp for this continue cycle.
- Agent orders continue to require confirm=true or are refused (worker + process-queue + client gate).
- Secrets remain name-only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key.
- All dry-run features (ledger, queues, previews, support, readiness, catalog, quote, intake, credit notes, subscription/customer previews) operational without keys.
- Least-privilege plan ready: apd-payment-sa, apd-deploy-sa, WIF pool github-apd bound only to windsorroyalapps/ai-pharma-developments, region australia-southeast1.

## Blocked on operator
1. GCP login + PROJECT_ID
2. bootstrap + GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
3. Stripe test key versions into Secret Manager (after login)
4. Stripe identity verification before any live keys or charges. Explicit "live" confirmation required.

All features remain dry-run. No live charges. No secret values committed. No IAM mutations this cycle.
