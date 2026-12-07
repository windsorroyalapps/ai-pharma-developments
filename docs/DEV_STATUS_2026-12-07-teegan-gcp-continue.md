# DEV STATUS 2026-12-07 — Teegan GCP Continue

## Status
- gcloud SDK 594.0.1 installed in sandbox.
- No active account. Project unset. No IAM mutations (apd-gcp-access skill forbids until authenticated).
- Repo skills present: apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No new skills required.

## Auth URL for operator (session-specific, expires)
Visit in browser on machine you control and complete sign-in, then provide the verification code:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=wzTXLPXd7wDkZ0a1eO9zbwNTMxB0bj&prompt=consent&token_usage=remote&access_type=offline&code_challenge=5UMbSRcLYm7zwS4jioKyhUeum09oO2S7w1arhCKbqqo&code_challenge_method=S256

Preferred: run locally on your machine:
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

## Privileges (post-auth via bootstrap.sh)
- Runtime SA apd-payment-sa: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA apd-deploy-sa: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key — add test key versions after you paste them. Live keys after Stripe ID verification.

## Site / automation ready without live GCP
- Static site + pay.html local dry-run (ledger in localStorage)
- automation.html with confirm=true gate
- cloud/worker dry-run-server.js
- Stripe Checkout + Google Pay frontend stubs
- Agent orders require confirm=true

## Next after auth
1. Run bootstrap + apply-after-auth
2. Deploy Cloud Run worker
3. Replace YOUR-CLOUD-RUN-URL and pk_test_placeholder in pay.html
4. Test with 4242 4242 4242 4242
5. Provide ID docs when ready for live Stripe

R = (W × C) ÷ T : auth remains the sole blocker for IAM. Site features continue in parallel.
