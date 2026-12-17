# DEV STATUS 2026-12-18 — Teegan continue cycle

## Goal
Continue windsorroyalapps/ai-pharma-developments non-live site and automation features. Maximize R = (W × C) ÷ T. Queue processing, invoice preview, consult intake, status page accuracy, least-privilege docs. Agent checkout refuses unless confirm=true.

## GCP / Auth blocker
- gcloud SDK 596.0.0 installed this session.
- `gcloud auth list`: No credentialed accounts (empty).
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh not run. No project ID invented. Login still required.

## Fresh Auth URL for operator (expires quickly)
Visit on a machine you control and complete sign-in, then paste the verification code back:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=eKNtdrEdvVUgF9yKNwXvrzqGg85Xc8&prompt=consent&token_usage=remote&access_type=offline&code_challenge=Qvj3kwIUaEGHS9h8DV0h9vTUnCVUkkSDplk1ZS0gTLA&code_challenge_method=S256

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

## Non-live features confirmed / improved
- process-queue.js: full dry-run for orders, consult_intake, invoice_preview, subscription_preview, credit_note, support_ticket, fulfillment, customer_preview. Agent source always refuses unless confirm===true (including intakes). Appends JSONL ledger. charged always 0. Exit code 2 if any agent item accepted without confirm.
- cloud/worker/index.js and dry-run-server.js: /healthz reports accurate blockers (gcp_auth_required_for_deploy, stripe keys missing). /invoice-preview, /intake, /create-checkout-session enforce confirm=true for agents. Never charges. live_charges: false.
- consult.html + js/intake.js: local fallback when worker placeholder or unreachable. No PHI. Exports JSONL. Clear local. Message notes dry-run and GCP/Stripe blockers.
- automation.html: dry-run forms (customer, subscription, quote, gate tester, health) for status accuracy. All point to localhost:8080 dry-run server. Explicit notes that live charges blocked.
- PRIVILEGES.md updated with 2026-12-18 status.
- No secrets or ID documents in repo. Live Stripe charges blocked pending explicit operator "live" + verification.

## Next
Operator auth + PROJECT_ID reply enables bootstrap. Then Secret Manager test keys only (names only), GitHub vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), Cloud Run deploy. Until then, expand local dry-run UX only. Agent checkout continues to refuse unless confirm=true.

R maximized: auth is the sole high-impact blocker. Fresh URL issued this cycle. Small safe docs committed to main.
