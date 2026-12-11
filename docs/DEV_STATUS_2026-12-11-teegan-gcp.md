# DEV STATUS 2026-12-11 — Teegan GCP Access Gate

## Status
- Google Cloud SDK 595.0.0 installed in sandbox.
- `gcloud auth list`: no credentialed accounts.
- Project unset. Region unset.
- IAM not mutated (apd-gcp-access skill forbids until operator auth).

## Fresh Auth URL for operator (expires quickly)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=9ZRWtUFI1E1qOZ5Y8ZDw9JYpDpmEk3&prompt=consent&token_usage=remote&access_type=offline&code_challenge=Vv5iX6A7wpDFla-BSjNpfs5bGsSMNvNP0xjPzLIQFb0&code_challenge_method=S256

After verification code:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Privileges (post-auth via bootstrap.sh)
- Runtime SA `apd-payment-sa`: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF pool github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key — add test versions after operator pastes keys. Live waits for Stripe ID verification.

## Skills
Existing: apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No new skills required.
Agent rule: confirm=true required for outbound orders.

## Site progress without GCP
Static site fully functional. pay.html + local dry-run ledger + automation.html queue + cloud/worker dry-run-server.js ready. Placeholders for Cloud Run URL and pk_test remain until deploy.

## Next
Operator completes auth on controlled machine, provides PROJECT_ID, runs bootstrap. Then set GitHub Actions vars and deploy worker.

R = (W × C) ÷ T maximized: auth is the sole remaining gate for live GCP privileges.