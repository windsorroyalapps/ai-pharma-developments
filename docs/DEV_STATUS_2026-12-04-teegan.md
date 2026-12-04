# DEV STATUS 2026-12-04 — Teegan continue cycle

## Goal
Continue windsorroyalapps/ai-pharma-developments dry-run payment and automation features. Maximize R = (W × C) ÷ T.

## GCP / Auth blocker
- gcloud SDK 594.0.1 installed in sandbox.
- `gcloud auth list`: No credentialed accounts.
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh not run. No project ID invented.
- Runtime SA never granted Owner or Editor (none created).

## Fresh Auth URL for operator (expires quickly)
Visit on a machine you control and complete sign-in, then paste the verification code back:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=Yi11BOREk3r81zsdS7yrRgwuYUifK9&prompt=consent&token_usage=remote&access_type=offline&code_challenge=EGMbE9RqQmx0_WzJkojrRD8X4l0ESN2G214IUCt-FL0&code_challenge_method=S256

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

## Dry-run site features (confirmed working)
- pay.html: confirm=true gate via checkout-gate.js (agent orders refused without it). Local ledger in localStorage (apd_ledger) with export/clear. Always charged=false.
- automation.html: dry-run forms for customer/subscription preview, gate tester, health check. All target localhost:8080 dry-run-server.
- cloud/worker/dry-run-server.js: full endpoints (/create-checkout-session, /customer-preview, /subscription-preview, /readiness, /stats, /support/queue, etc.). confirm=true enforced. Never charges.
- No secrets or ID documents in repo. Live Stripe charges blocked pending explicit operator "live" + verification.

## Next
Operator auth + PROJECT_ID reply enables bootstrap. Then Secret Manager test keys, GitHub vars, Cloud Run deploy. Until then, expand local dry-run UX only.

R maximized: auth is the sole high-impact blocker. Fresh URL issued this cycle.