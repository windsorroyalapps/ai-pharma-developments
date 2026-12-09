# Development status — 2026-12-10 Teegan (GCP auth + payments + automation)

Operator: use skill for Google Cloud access privileges to continue aipharmadevelopments website on GitHub. Create skills for payment API and Stripe. Provide ID docs later for Stripe live. Until then develop rest of site and automation features.

## Status
- Skills: apd-gcp-access, gcloud, payment-api, stripe, stripe-full active and sufficient. No new skill needed.
- gcloud SDK installed. No active auth. Mutating stopped per skill.
- Site: pay.html, stripe-checkout.js, google-pay.js, local ledger, cloud/worker ready.
- Background: teegan-avatar-automation cycle continuing for realistic 3D naked female avatar interface (Three.js skeleton ready, HF video gen hooked).

## Action required
Complete gcloud auth (browser login then paste verification code):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=BMjjOZx1hWePgzqdA7fZwP8UwPlYaX&prompt=consent&token_usage=remote&access_type=offline&code_challenge=8EpZUupNITjuUrPUgirJw93cTiFt6zzyAYx01kN6_ao&code_challenge_method=S256

Then set PROJECT_ID and run:
```bash
gcloud config set project YOUR_PROJECT_ID
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
```
Provide PROJECT_ID and later test Stripe keys (secret versions only). Live mode after ID verification + explicit yes.

## Next after auth
Deploy Cloud Run payment worker, set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), update window.STRIPE_PUBLISHABLE_KEY and CREATE_CHECKOUT_SESSION_URL in pay.html.

R = (W × C) ÷ T maximized. Goal aligned, deep on least-privilege IAM + agent-gated payments, zero distractions.
