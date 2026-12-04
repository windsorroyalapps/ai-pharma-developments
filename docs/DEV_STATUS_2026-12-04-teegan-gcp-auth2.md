# DEV STATUS 2026-12-04 — Teegan GCP auth cycle 2

## Goal
Grant least-privilege GCP access for aipharmadevelopments.com and payment worker. Continue dry-run development until auth lands. R = (W × C) ÷ T.

## Auth status
- gcloud SDK present.
- No active account. Project unset.
- Fresh login URL generated this cycle (paste verification code after completing in browser):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=bA7aVsrTQXfF72kAYE8AODIfvhQK8A&prompt=consent&token_usage=remote&access_type=offline&code_challenge=fk-C4K_rizhaOSVE_z3KsC2HlleKr5eUoXfmpdn7YtE&code_challenge_method=S256

After code received:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Skills ready
- apd-gcp-access: bootstrap + least privilege documented.
- payment-api, stripe, stripe-full: checkout, webhooks, Google Pay, ledger, confirm=true gate all specified. No live charges until ID verification + explicit "live".

## Site progress
Dry-run features intact. Next expansion: enhance automation.html local queue preview and pay.html AUD formatting while waiting on auth.

No mutations. No secrets. No ID docs stored.
