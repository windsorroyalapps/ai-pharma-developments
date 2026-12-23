# DEV STATUS 2026-12-23 — Teegan GCP Auth Gate

## Status
- gcloud SDK 596.0.1 installed in sandbox.
- No credentialed accounts (`gcloud auth list` empty). Project unset.
- IAM not mutated (apd-gcp-access skill forbids until operator authenticates).

## Auth URL for operator (expires quickly)
Visit in browser on a machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=l8oPKxYxGNslgsWb2ObBR2ztTH8PPg&prompt=consent&token_usage=remote&access_type=offline&code_challenge=u3-g2mPYo5Z1BNv51hC85Uxeu3nHg1TQkMWpqMSqrPM&code_challenge_method=S256

After you get the verification code, reply with it or run locally:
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
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF pool `github-apd` bound to windsorroyalapps/ai-pharma-developments
- Secret names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test key versions after you paste them; live keys wait for Stripe ID verification)

## Skills present (no new skills required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule enforced: outbound orders require confirm=true

## Site ready without GCP / live keys
Static site + pay.html local dry-run ledger + automation.html queue + cloud/worker dry-run-server.js fully functional.
Live Stripe blocked pending your ID documents and explicit live confirmation.

## Next after auth
1. Run bootstrap + apply-after-auth
2. Deploy Cloud Run worker
3. Set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
4. Replace placeholders in pay.html with real Cloud Run URL + pk_test_

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for privileges and deploy.
