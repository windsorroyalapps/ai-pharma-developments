# Development status — 2026-12-11

## Auth / GCP

- `gcloud` installed in sandbox (SDK 595).
- `gcloud auth list` returns **no credentialed accounts**.
- Project is unset.
- Per apd-gcp-access + gcloud skills: **stopped all IAM mutation**.
- Next operator action: run the printed login flow, then set project.

### Login step (operator)

```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_REAL_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
```

Do not invent a project id. After login, re-run bootstrap (idempotent).

## Site / worker (no live charges)

- Checkout, Google Pay bridge, consult intake, order ledger, credit-note preview, invoice-preview, agent-order, support queue all present.
- Agent paths hard-require `confirm=true` (403 otherwise).
- Dry-run forced when no `STRIPE_SECRET_KEY` or when live key present without `STRIPE_LIVE_OK=1`.
- Local browser fallbacks on pay.html and consult.html when worker URL is placeholder.
- No Stripe keys, webhook secrets, or ID documents stored in the repo.

## What changed this turn

- Confirmed gcloud present but unauthenticated.
- Added this status note.
- No secrets pushed.
- No IAM changes.

## Next operator actions

1. Complete `gcloud auth login --no-launch-browser` and set the real project.
2. Supply Stripe **test** key names/values to Secret Manager only (never git).
3. Deploy worker (`gcloud builds submit` + `gcloud run deploy`) once auth succeeds.
4. Replace placeholders in `pay.html` (`CREATE_CHECKOUT_SESSION_URL`, `STRIPE_PUBLISHABLE_KEY`) and `consult.html` (`INTAKE_URL`).
5. Test with card 4242… in test mode.
6. Live keys only after Stripe identity verification and explicit confirmation.

Agent orders continue to require `confirm=true`.
