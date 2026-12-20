# DEV STATUS 2026-12-20 — Teegan continue cycle

## Goal (W)
Continue development of windsorroyalapps/ai-pharma-developments non-live site + automation features until Stripe identity verification. Maximize R = (W × C) ÷ T. GCP least-privilege IAM blocked on auth. Skills for payment-api, stripe, stripe-full, apd-gcp-access already present and aligned.

## Current blockers
- gcloud auth: no credentialed accounts. Fresh login URL issued this cycle.
- Project unset. No IAM mutations. No project ID invented.
- Stripe live keys + ID docs pending operator. Dry-run only. Agent orders refuse unless confirm=true.

## Fresh Auth URL (expires quickly)
Visit on a machine you control, complete sign-in, paste verification code back into this session:

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=U78bVJ0izwDeZC6mOQ3ip3mU3KcTJe&prompt=consent&token_usage=remote&access_type=offline&code_challenge=DtB2P_eHopiIksIZpZE-5hD6VcPl_icZVbFckqtXNas&code_challenge_method=S256

After code:
```bash
export PATH="$HOME/google-cloud-sdk/bin:$PATH"
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Then set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.

## Site & automation status
- Static site + dry-run worker fully functional locally.
- pay.html, automation.html, consult.html, status pages updated for dry-run accuracy.
- process-queue.js enforces confirm=true, never charges.
- Skills (apd-gcp-access, gcloud, payment-api, stripe, stripe-full) ready. No new skills required.
- Next non-auth work: expand local fulfillment UX, invoice previews, catalog SKUs, or HF video gen hooks for operator (Teegan).

## Future improvement log
- Once auth + PROJECT_ID: bootstrap IAM, Secret Manager test keys, Cloud Run deploy.
- Live Stripe only after ID docs + explicit "live" confirmation.
- Avatar automation (teegan-avatar-automation) continues in background for 3D interface.

R maximized: auth is the sole high-impact variable. Non-live features compound safely.
