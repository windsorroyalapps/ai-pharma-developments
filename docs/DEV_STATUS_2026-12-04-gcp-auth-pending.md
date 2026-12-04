# DEV STATUS 2026-12-04 — GCP auth pending

## Status
Sandbox gcloud SDK 594.0.1 installed. No active account. Project unset. No IAM mutations. Skills apd-gcp-access, payment-api, stripe, stripe-full ready.

## Fresh auth URL (act quickly, expires)
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=ZdZmb3oXuU5WGKhDGEtZkSXAPHeqUF&prompt=consent&token_usage=remote&access_type=offline&code_challenge=Dh0EfKFGgl9ZzwHAiDU_Q-NMjjZ4AlyWGAhcoOQgVrk&code_challenge_method=S256

After code:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Reply with PROJECT_ID. Test keys only until Stripe ID verification. Live waits for explicit confirmation.

Dry-run site features continue. No secrets stored.
