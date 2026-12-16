# DEV STATUS 2026-12-17 — Teegan GCP Auth Gate & Site Continuation

## Status
- gcloud SDK installed and ready in sandbox.
- No credentialed accounts. Project unset. IAM not mutated (skill forbids until auth).
- Skills present and complete: apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No new skills required.
- Site static features, pay.html dry-run, automation queue, CareFlow demo all functional without live keys.
- Live Stripe blocked pending operator ID verification and explicit live confirmation.

## Auth URL for operator (expires quickly — generate fresh if needed)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=oIazEcA6EjUrYvJGIHbjJzVbMPFLnp&prompt=consent&token_usage=remote&access_type=offline&code_challenge=EMuL-HajTvqOPFXvZEuyyRNgIJCy_fni1PXzvsP5k-4&code_challenge_method=S256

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

## GitHub Actions variables to set after bootstrap
- GCP_PROJECT_ID
- GCP_REGION = australia-southeast1
- GCP_WIF_PROVIDER
- GCP_DEPLOY_SA

## Site features continued
Static site fully operational. pay.html supports local dry-run ledger, agent confirm=true gate enforced. automation.html and cloud/worker ready for post-auth deploy. No secrets or ID documents stored.

## Next after auth
Deploy worker, set GH Actions vars, replace placeholders in pay.html with real Cloud Run URL and pk_test_ key. Provide ID docs when ready for live Stripe.

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for GCP privileges. Site automation continues independently.
