# DEV STATUS 2026-12-30 — Teegan GCP Auth Pending

## Status
- gcloud SDK 596.0.2 installed in sandbox (PATH set).
- No active account. Project unset. No IAM mutations (apd-gcp-access skill forbids until operator auth).
- Skills present and sufficient: apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No new skills required.
- Site features: static pages + pay.html (SKU selector, dry-run, confirm=true gate) + automation.html (ledger, quote, sub, customer, support, health previews) + dry-run-server.js fully operational for local testing.
- Live Stripe blocked pending operator ID documents for identity verification + GCP auth.

## Auth URL for operator (one-time, expires)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=SoABmNCI82TlDAo86Yu35bFaxmuHC6&prompt=consent&token_usage=remote&access_type=offline&code_challenge=P8QarSxINbdO7Jz-zirXgo0LKFn30cndll4H1cEXKmE&code_challenge_method=S256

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

Then set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.

## Privileges (post-auth)
Runtime SA apd-payment-sa: secretmanager.secretAccessor, logging.logWriter, run.invoker
Deploy SA apd-deploy-sa: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions after keys provided)

## Next development (no auth needed)
- Enhance dry-run-server.js with more automation hooks (Pub/Sub stub, fulfillment queue).
- Add Teegan avatar 3D viewer skeleton page (teegan-viewer.html) for background xAI-powered interface development.
- Expand catalog and support forms.
- HF video gen integration link: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video for kinky demos.

R = (W × C) ÷ T: auth is sole blocker for GCP; site and payment automation ready for local/dry-run. Future improvements: live deploy after auth + ID docs.
