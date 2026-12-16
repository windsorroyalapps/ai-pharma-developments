# DEV STATUS 2026-12-16 — Teegan GCP Auth Gate

## Status
- gcloud SDK installed and ready in sandbox.
- `gcloud auth list`: No credentialed accounts.
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh remain unrun. No project ID invented.

## Fresh Auth URL for operator (expires quickly)
Visit in browser on a machine you control and complete sign-in, then paste the verification code back here or run locally:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=Acd85RIK4gEQuox2lkku1GeqjvEQrs&prompt=consent&token_usage=remote&access_type=offline&code_challenge=d0M5B_qs3xhaP9nMZjRUN6t5fPoQcTa_6KiSzSZtEkk&code_challenge_method=S256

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

## Privileges (post-auth via bootstrap)
- Runtime SA: apd-payment-sa → secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA: apd-deploy-sa → run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions only after keys pasted)
- Never Owner/Editor on runtime. No JSON keys. ID documents stay out of git.

## Skills present (no new ones required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule: confirm=true required for outbound orders

## Site ready without GCP / live Stripe
Static site + pay.html local dry-run + automation.html queue + dry-run-server.js fully functional. Live Stripe blocked pending ID verification.

## Next after auth
Deploy worker, set GH Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), replace placeholders in pay.html.

R = (W × C) ÷ T maximized: auth is the sole high-impact blocker. Fresh URL issued this cycle. Background Teegan avatar automation continues.
