# DEV STATUS 2026-12-30 — Teegan GCP Auth Gate

## Status
- gcloud SDK installed in sandbox (PATH updated).
- No credentialed accounts. Project unset.
- IAM not mutated (apd-gcp-access skill forbids until operator auth).

## Auth URL for operator (expires quickly — regenerate if needed)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=duUKWeyPA5ePkDfNQt8n9PZaSh9s3q&prompt=consent&token_usage=remote&access_type=offline&code_challenge=nxLBOwKdnXGCzNtNpuhXgaAFDAieFYfrSDgwXpJfLXg&code_challenge_method=S256

After verification code, paste it back here or run locally:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Then set GitHub Actions variables:
- GCP_PROJECT_ID
- GCP_REGION = australia-southeast1
- GCP_WIF_PROVIDER (printed by script)
- GCP_DEPLOY_SA

## Privileges (post-auth via bootstrap)
- Runtime SA: apd-payment-sa → secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA: apd-deploy-sa → run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions after you paste keys)

## Skills present (no new ones required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule enforced: confirm=true required for outbound orders

## Site ready without GCP / live keys
- Static site + pay.html with catalog SKU selector + local dry-run ledger
- cloud/worker/dry-run-server.js fully functional for local testing
- Automation queue, consult intake, credit notes stubs ready
- Live Stripe blocked pending your ID documents for identity verification

## Next after auth + test keys
Deploy Cloud Run worker, wire CREATE_CHECKOUT_SESSION_URL + publishable key in pay.html, enable Google Pay in Stripe Dashboard, test with 4242 card.

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for privileges and deploy. Site features continue in dry-run. Background Teegan avatar automation active.
