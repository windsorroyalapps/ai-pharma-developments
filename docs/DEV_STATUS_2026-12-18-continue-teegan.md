# DEV STATUS 2026-12-18 continue — Teegan

## Probe this cycle
- gcloud SDK 596.0.0 present (installed this session).
- `gcloud auth list`: empty (no credentialed accounts).
- Project: (unset).
- No IAM changes. bootstrap.sh / apply-after-auth.sh not executed. No project ID invented.

## Fresh auth URL (expires soon)
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=lyoNEm86YHmig51sxtXVyXADPaADoc&prompt=consent&token_usage=remote&access_type=offline&code_challenge=26zyhGAUwIxrZuESwbRaZBDj-0yN-e_HrhdeKtO-sUg&code_challenge_method=S256

Complete on controlled machine, paste verification code, then:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Confirmed non-live state
- Worker index.js / dry-run-server.js: confirm=true gate on agent source for /create-checkout-session, /agent-order, /intake, /invoice-preview. dry_run when no key or live key without LIVE_OK. live_charges always false in readiness.
- process-queue.js: refuses agent items unless confirm===true; charged always 0; exit 2 on bad agent accept.
- Frontend pay.html + checkout-gate.js: agent option requires checkbox; local ledger dry-run only.
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key. No values, no ID docs.
- No Owner/Editor grants planned for runtime SA.

## Blockers (unchanged)
1. gcloud auth + PROJECT_ID from operator.
2. GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
3. Stripe test keys as Secret Manager versions (not live).

Live charges remain blocked until explicit operator confirmation after identity verification.

Small site/automation only until auth lands. R = (W × C) ÷ T maximized by documenting exact next commands.
