# DEV STATUS 2026-12-24 — Teegan continue cycle

## Goal
Continue windsorroyalapps/ai-pharma-developments non-live site and automation features. Maximize R = (W × C) ÷ T. GCP least-privilege access ready but blocked on operator auth. Payment/Stripe integration dry-run only until ID verification.

## GCP / Auth blocker (unchanged)
- gcloud SDK installed this session (596.0.2).
- `gcloud auth list`: No credentialed accounts.
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh not run. No project ID invented.

## Fresh Auth URL for operator (expires quickly)
Visit on a machine you control and complete sign-in, then paste the verification code back if using interactive, or better run locally:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=XMSewOkmnJLF1vwyw9zy4sVkMRY6FB&prompt=consent&token_usage=remote&access_type=offline&code_challenge=81t7Eyt9xX2qnwstbV768OZCVCOstrwIo0IpHxYiawc&code_challenge_method=S256

Recommended on your machine:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Non-live features confirmed
- pay.html + catalog SKU selector + agent confirm=true gate intact.
- cloud/worker dry-run-server.js and process-queue.js: full dry-run, charged always 0, agent refuses without confirm=true.
- automation.html: multiple dry-run forms (ledger, customer, subscription, quote, gate tester, health).
- Secrets never committed. Live Stripe waits for identity verification (ID docs) + explicit "live" confirmation.
- Skills ready: apd-gcp-access, gcloud, payment-api, stripe, stripe-full.

## Next
Operator auth + PROJECT_ID enables bootstrap and Secret Manager test keys only. Then GitHub Actions vars and Cloud Run deploy. Until then expand local dry-run UX only. Agent checkout continues to refuse unless confirm=true.

R maximized: auth remains the sole high-impact blocker. Status committed this cycle.
