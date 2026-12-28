# DEV STATUS 2026-12-28 — Teegan GCP Auth Gate

## Status
- gcloud SDK installed and ready in sandbox (596.0.2).
- No credentialed accounts (`gcloud auth list` empty). Project unset.
- IAM mutations blocked per apd-gcp-access skill until operator authenticates.
- No project ID invented. No secrets or ID documents stored.

## Fresh auth URL for operator (expires quickly)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=PvSq9wuyojw7I9qHws72Jr45QygYDV&prompt=consent&token_usage=remote&access_type=offline&code_challenge=kHFlkwau_7mcY2epZ-BhW-CRxz2o44muIrozLufnN_Y&code_challenge_method=S256

After verification code, paste back here or run locally:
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
- Runtime SA `apd-payment-sa`: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF `github-apd` bound to windsorroyalapps/ai-pharma-developments
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions after keys provided)
- Region: australia-southeast1

## Skills present (no new skills required)
- apd-gcp-access + gcloud: least-privilege IAM, WIF, Secret Manager
- payment-api + stripe + stripe-full: Checkout, webhooks, Google Pay, agent-gated orders (confirm=true)
- teegan-avatar-automation: background 3D nude avatar + HF video gen ready

## Site ready without GCP / live Stripe
Static site fully functional. pay.html local dry-run + automation.html queue + dry-run-server.js operational. Live mode waits for ID verification + explicit confirmation.

## Next after auth
Deploy worker, set GH Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), replace placeholders in pay.html.

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for privileges.
