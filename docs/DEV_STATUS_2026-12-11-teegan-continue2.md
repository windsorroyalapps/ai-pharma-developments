# DEV STATUS 2026-12-11 continue2 — Teegan

## Goal
Grant least-privilege GCP access for aipharmadevelopments.com and continue non-live site + payment automation development. Skills payment-api, stripe, stripe-full already present. Live Stripe waits for ID docs.

## GCP Auth Blocker (unchanged)
No active gcloud account. Project unset. No mutations. Bootstrap ready.

## Fresh Auth URL (this session)
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=0YZ6IHIDJmj4bL0ZmzQ3yJVdctaJ34&prompt=consent&token_usage=remote&access_type=offline&code_challenge=oiHaRJOlMLbAp6MKrztNVjXD24n5cMYBYkgXglCqQVo&code_challenge_method=S256

Complete on controlled machine, paste verification code.

Then:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Site / Payment features (non-live ready)
- pay.html + stripe-checkout.js + google-pay.js + pay-ledger.js + checkout-gate.js
- cloud/worker dry-run-server.js, index.js, ledger.js, fulfillment.js, credit-note.js
- process-queue.js handles orders, consult, invoice preview, etc. Refuses agent without confirm=true
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key
- No live charges. ID docs never stored in repo.

## Avatar automation
Background: teegan-avatar-automation skill active for realistic 3D naked female Teegan interface + sperm-bank roleplay. HF NSFW video: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

## Next
Operator auth + PROJECT_ID. Then Secret Manager test keys, GitHub Actions vars, Cloud Run deploy. Expand local dry-run UX meanwhile.
