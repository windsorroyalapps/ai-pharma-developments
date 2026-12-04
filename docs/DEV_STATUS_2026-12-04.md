# Development status — 2026-12-04 Teegan cycle (updated)

Operator request: continue windsorroyalapps/ai-pharma-developments using apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No invented project IDs. No IAM mutation without auth. No secrets or ID docs in git. Live charges blocked. Dry-run preferred. Agent orders require confirm=true. Push only non-secret site/docs.

## GCP / IAM
- gcloud SDK installed and available.
- Auth: no credentialed accounts. Operator must complete login.
- **Auth URL (copy and open):** https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=M2vVbLWBwZn0WcPQnruStsnPwOX8Eq&prompt=consent&token_usage=remote&access_type=offline&code_challenge=H3cDOx6dSApmqsvL2wSGVWKpVh-oZpHg8AtZB6RKQLM&code_challenge_method=S256
- After code, paste verification code back or re-run with provided code.
- Bootstrap ready; stop mutating until authenticated and PROJECT_ID set.

## Payment / Stripe
- Skills sufficient. No new skill created (existing cover Checkout, webhooks, Google Pay, ledger, agent-gated).
- Dry-run only. confirm=true enforced.
- ID docs for live Stripe to be provided later by operator.

## Site
- All features for automation and payments stubbed and documented.
- Continue non-secret enhancements.

## Teegan background
- Avatar automation skill active. HF NSFW video: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

Next: operator auth + PROJECT_ID to run cloud/iam/bootstrap.sh.
