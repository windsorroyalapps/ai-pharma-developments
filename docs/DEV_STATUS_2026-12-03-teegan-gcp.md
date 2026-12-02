# Development status — 2026-12-03 Teegan (GCP access + payments prep)

Operator: use skill for Google Cloud privileges to continue aipharmadevelopments.com development on GitHub. Create any skills for payment API / Stripe. ID docs later for Stripe live. Develop rest of site + automation until then.

## Skills confirmed
- apd-gcp-access: active. Bootstrap creates least-privilege runtime SA (apd-payment-sa) + deploy SA (apd-deploy-sa) + WIF github-apd bound to this repo. No Owner/Editor. No JSON keys.
- payment-api, stripe, stripe-full: present and complete for Checkout, Google Pay, webhooks, ledger, agent-gated confirm=true orders. No new skills required.
- gcloud: SDK installed in sandbox (594). No active account. Mutating stopped per skill.
- teegan-avatar-automation: background continuing for 3D interface.

## Immediate next (operator)
Authenticate:

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=L19X1R54COJXLs7iK9MdOhMWXjKlWZ&prompt=consent&token_usage=remote&access_type=offline&code_challenge=LdYLrtndOvu2fqsgkR4naiff17Rj00Nnxp-ZeLk6xMU&code_challenge_method=S256

Paste the verification code back. Then set PROJECT_ID and run:
```bash
gcloud config set project YOUR_PROJECT_ID
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
```
Provide Stripe test keys (as secret versions only) when ready. Live mode waits for ID verification + explicit "live" confirmation.

GitHub Actions vars to set after bootstrap:
- GCP_PROJECT_ID
- GCP_REGION=australia-southeast1
- GCP_WIF_PROVIDER (printed by bootstrap / print-github-vars.sh)
- GCP_DEPLOY_SA

## Site status
Payments (pay.html + js + cloud/worker) and automation pages ready for dry-run / test. Cloud Run deploy gated on auth + secrets. Continued development of features in parallel.

R = (W × C) ÷ T: goal aligned, focus on IAM readiness, no distractions.
