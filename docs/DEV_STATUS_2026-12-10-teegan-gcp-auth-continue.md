# DEV STATUS 2026-12-10 — Teegan GCP Auth Continue

## Status
- gcloud SDK 595.0.0 installed in sandbox.
- `gcloud auth list` empty. Project unset.
- IAM not mutated (apd-gcp-access skill forbids until operator authenticates).

## Auth URL for operator (expires quickly — use immediately)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=lsFd07DL47H16h8if89iJpe1IaG3lI&prompt=consent&token_usage=remote&access_type=offline&code_challenge=02Kza9VbEZOw__LJ0f-1Hz0WisujegP02skrzvZhqPo&code_challenge_method=S256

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
- Runtime SA `apd-payment-sa`: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key — add test versions after keys provided. Live after ID verification.

## Skills present (no new skills required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule enforced: confirm=true required for outbound orders

## Site & automation status
Static site fully functional (pay.html dry-run, automation.html queue, worker dry-run-server.js).
Frontend ready for Cloud Run URL swap.
Live Stripe blocked pending operator ID documents and explicit live confirmation.

## Next after auth
1. Run bootstrap + apply-after-auth
2. Set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
3. Deploy worker
4. Replace placeholders in pay.html
5. Test with 4242 card

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for GCP privileges. Site development continues offline.
