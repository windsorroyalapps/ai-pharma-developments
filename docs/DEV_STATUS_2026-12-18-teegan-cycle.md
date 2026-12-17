# DEV STATUS 2026-12-18 — Teegan development cycle (09:42 AEDT)

## Goal
Continue windsorroyalapps/ai-pharma-developments. Extend non-live features: checkout, order ledger, consult intake, Cloud Run worker dry-run, docs. Agent orders require confirm=true. Prefer test-mode and dry-run. Do not invent GCP project id. No secrets or ID documents stored.

## GCP / Auth
- gcloud SDK installed this session to $HOME/google-cloud-sdk (version available after PATH export).
- `gcloud auth list`: No credentialed accounts.
- `gcloud config get-value project`: unset.
- **No IAM mutations performed.** bootstrap.sh / apply-after-auth.sh not executed. No project ID invented.
- Auth login attempted; interactive code entry required. Operator must complete on controlled machine.

## Auth login step for operator
Run on a machine you control:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```
Complete browser flow, paste verification code when prompted, then:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```
Reply with PROJECT_ID only. Do not paste tokens, keys, or ID documents.

## Dry-run features confirmed (no live charges)
- pay.html + js/pay-ledger.js + checkout-gate.js: local ledger forces charged=false, agent rows require confirm=true, refuses otherwise.
- consult.html + js/intake.js: local fallback + mailto when worker URL placeholder. No PHI. Exports JSONL.
- cloud/worker/index.js + dry-run-server.js: /healthz reports blockers (gcp_auth_required_for_deploy, stripe keys missing). /create-checkout-session, /agent-order, /intake, /invoice-preview enforce confirm=true for source=agent. Never charges. live_charges: false.
- cloud/automation/process-queue.js: full dry-run for orders, consult_intake, invoice_preview, subscription_preview, credit_note, support_ticket, fulfillment, customer_preview. Agent source refuses unless confirm===true. Appends JSONL. charged always 0. Exit 2 if agent accepted without confirm.
- Docs: AGENT_ORDERS.md, PAYMENT_FLOW.md, PRIVILEGES.md, OPERATOR_AUTH.md updated in prior cycles.

## Stripe posture
- Live charges blocked until operator explicitly says "live" + Stripe Dashboard identity verification complete + keys confirmed present in Secret Manager (names only in code).
- Test keys only until then. No key values or ID documents committed.

## Next operator action
1. Authenticate gcloud as above and set PROJECT_ID.
2. After bootstrap, add test secret versions only.
3. Set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
4. Deploy Cloud Run worker (non-secret files only pushed).
5. Update pay.html CREATE_CHECKOUT_SESSION_URL and STRIPE_PUBLISHABLE_KEY to test values.

Agent orders continue to require confirm=true. All paths remain dry-run. R = (W × C) ÷ T maximized by focusing on the sole high-impact blocker (auth) while keeping local dry-run UX solid.

Background Teegan avatar automation (realistic 3D nude interface + HF video gen) continues separately per operator preference.
