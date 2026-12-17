# DEV STATUS 2026-12-17 — Teegan GCP Auth Gate

## Status
- gcloud SDK 596.0.0 installed in sandbox.
- No credentialed accounts. Project unset.
- IAM not mutated (apd-gcp-access skill forbids until operator auth).

## Fresh Auth URL for operator (expires quickly)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=LfBDW9xtXFyW4DP49sEPevOg9NX5AS&prompt=consent&token_usage=remote&access_type=offline&code_challenge=JcV3Vg_6z52D7l16hucxUOc67DVTQNcaAz-DSUZ65SE&code_challenge_method=S256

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
- Runtime SA: apd-payment-sa → secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA: apd-deploy-sa → run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions only after keys pasted)
- Region: australia-southeast1
- No Owner/Editor, no JSON keys in git, no ID documents stored.

## Skills present (no new ones required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule: confirm=true required for outbound orders

## Site ready without GCP / live Stripe
Static site + pay.html local dry-run (placeholders) + automation.html queue + dry-run-server.js all functional.
Live Stripe blocked pending ID verification and explicit live confirmation.

## Next after auth
Deploy worker, set GH Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), replace placeholders in pay.html.

R = (W × C) ÷ T maximized: auth is the sole blocker for IAM. Site features continue in dry-run.
