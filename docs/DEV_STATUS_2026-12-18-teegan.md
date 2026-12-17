# DEV STATUS 2026-12-18 — Teegan continue cycle

## Goal
Grant least-privilege GCP access for aipharmadevelopments.com and continue non-live site + automation features. Payment/Stripe skills already present. ID docs later for live Stripe.

## GCP / Auth blocker
- gcloud SDK installed this session (596.0.0).
- `gcloud auth list`: No credentialed accounts.
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh not run. No project ID invented.

## Fresh Auth URL for operator (expires quickly)
Visit on a machine you control and complete sign-in, then paste the verification code back:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=yXVgcxWBmDW6qFaqrJddIjEq0BjIH3&prompt=consent&token_usage=remote&access_type=offline&code_challenge=WBa6brNVyZ2AMwYgrFhwr7PnjH09sO2RMRNOKIw1WeM&code_challenge_method=S256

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

## Skills status
- apd-gcp-access: followed (auth first).
- payment-api, stripe, stripe-full: already exist and cover checkout, webhooks, Google Pay, ledger, agent confirm=true gate.
- No new skills required.

## Non-live development
- pay.html, automation.html, dry-run tools ready for local testing.
- Until PROJECT_ID + auth, expand local dry-run UX only. No live charges.

## Next
Operator completes auth + supplies PROJECT_ID + verification code. Then bootstrap, Secret Manager test keys, GitHub vars, Cloud Run. Live Stripe waits for ID verification.

R maximized: sole high-impact blocker is auth. Fresh URL issued. Status documented.
