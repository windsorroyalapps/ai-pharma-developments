# DEV STATUS 2026-12-31 — Teegan GCP Auth Gate

## Goal alignment (W)
Operator requested GCP least-privilege access privileges via apd-gcp-access skill to continue aipharmadevelopments.com development on GitHub, plus any required payment/Stripe skills. ID documents for Stripe live access later. Develop rest of site/features for automation until then.

## Current concentration (C)
- gcloud SDK installed in sandbox (596.0.2). Ready script confirms: no active account, project unset.
- Auth URL generated for operator (see chat). No mutations performed. No project ID invented.
- Skills already present and documented:
  - apd-gcp-access: bootstrap.sh creates apd-payment-sa (secretAccessor, logWriter, run.invoker) + apd-deploy-sa (run.admin, artifactregistry.writer, cloudbuild.editor, serviceAccountUser) + WIF github-apd pool bound to windsorroyalapps/ai-pharma-developments.
  - stripe, stripe-full, payment-api: Checkout, webhooks, Google Pay, ledger, agent confirm=true gate. Dry-run only.
- Site: pay.html + worker dry-run fully operational. Catalog SKU, local ledger, agent gate enforced. No live charges.

## Minimized distractions (T)
Stopped at auth gate. Privileges documented in cloud/iam/PRIVILEGES.md. Secrets names only (stripe-secret-key etc.). No ID docs stored.

## Next after operator auth
1. Paste verification code into gcloud auth login.
2. gcloud config set project PROJECT_ID (operator to confirm ID).
3. bash cloud/iam/bootstrap.sh
4. bash cloud/automation/apply-after-auth.sh
5. Set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
6. Add test key versions to Secret Manager when operator pastes. Live after ID verification + explicit confirm.

## Site automation features ready
- Dry-run Checkout Sessions, ledger JSONL, fulfillment hooks, credit notes, queues.
- Agent orders require confirm=true.
- HF video gen for kinky demos: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

Future improvement: after auth, enable APIs, deploy worker, wire live URL in pay.html, multi-currency once verified.
