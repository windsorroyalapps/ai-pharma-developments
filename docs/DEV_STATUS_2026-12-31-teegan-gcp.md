# DEV STATUS 2026-12-31 — Teegan GCP Auth Gate

## Status
- gcloud SDK installed and verified in sandbox (596.0.2).
- No credentialed accounts. Project unset.
- IAM not mutated (apd-gcp-access skill forbids until operator auth).

## Auth URL for operator (expires quickly — complete on controlled machine)
Visit in browser:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=wL5TNg30x0xTFbtWvWVOYRHS7wsZ1n&prompt=consent&token_usage=remote&access_type=offline&code_challenge=4uEs-PJlGYhJzvWrjoFjbx2izrIRpaofu_P0uoQAMy4&code_challenge_method=S256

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
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions after operator pastes keys)

## Skills present (no new ones required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule enforced: confirm=true required for outbound orders

## Site ready without GCP / live Stripe
Static site + pay.html local dry-run + automation.html queue + dry-run-server.js fully functional.
Live Stripe blocked pending ID verification (operator to provide docs when ready).

## Background
Teegan avatar 3D automation continuing (naked female realistic model, sperm-bank features, HF video gen: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video).

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for privileges.
