# DEV STATUS 2026-11-30 — Teegan GCP Auth Gate & Site Continuation

## Goal (W)
Continue development of aipharmadevelopments.com: grant least-privilege GCP access for payment worker + GitHub Actions WIF, complete non-live site features and automation until Stripe ID verification.

## Status
- gcloud SDK installed and ready in sandbox.
- No active account. Project unset. IAM not mutated (skill forbids until auth).
- Payment skills present: payment-api, stripe, stripe-full. No new skills required.
- Site static pages + pay.html (test placeholders) + automation.html + dry-run worker fully functional.
- Live Stripe / Secret versions blocked pending operator ID docs and explicit "live" confirmation.

## Auth URL for operator (expires quickly — complete in browser you control)
Visit:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=G9KEzCK3zcwy8EwxljQJA4XNogzGpl&prompt=consent&token_usage=remote&access_type=offline&code_challenge=nEQs7y_74QxxaW1S2IPEUjmYDF4kNs0kM05vcbCziq0&code_challenge_method=S256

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

Then set GitHub Actions variables:
- GCP_PROJECT_ID
- GCP_REGION = australia-southeast1
- GCP_WIF_PROVIDER (printed by script)
- GCP_DEPLOY_SA (printed by script)

## Privileges (post-auth via bootstrap.sh)
Runtime SA apd-payment-sa:
- secretmanager.secretAccessor
- logging.logWriter
- run.invoker

Deploy SA apd-deploy-sa:
- run.admin
- artifactregistry.writer
- cloudbuild.builds.editor
- iam.serviceAccountUser
- iam.workloadIdentityUser via WIF pool github-apd (bound to windsorroyalapps/ai-pharma-developments)

Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key
Add test key versions only after pasting. Live after ID verification.

## Next site/automation improvements (no GCP required)
- Enhance pay.html ledger export / status indicators
- Expand automation.html with queue viewer stub
- Update README with current auth gate
- Prepare Firestore ledger schema docs
- Background: Teegan 3D avatar automation ongoing (HF video gen ready)

R = (W × C) ÷ T maximized by unblocking auth as sole remaining dependency.
