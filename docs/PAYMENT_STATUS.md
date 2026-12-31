# Payment and GCP status — 2026-12-31 22:15 UTC (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK 596.0.2 at `$HOME/google-cloud-sdk`. `gcloud auth list` returns **no credentialed accounts**. Project unset. **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

**Authenticate on operator machine:**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

After auth succeeds, reply with **PROJECT_ID only**, then:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / confirmed this cycle (dry-run only)

- Confirmed gcloud 596.0.2 installed, no credentialed accounts, project unset. Zero IAM changes.
- Extended dry-run:
  - `GET /queues/summary` on dry-run-server (uses queues-summary.js + ledger events).
  - `process-queue.js` now tags every row with `event` (`queue_processed` | `queue_preview` | `queue_refused`), forces `charged: false` / `live_charges: false`, and surfaces `confirm_gate: true` in summary.
  - `sample-queue.json` gains agent support ticket (must refuse) + website careflow-setup order.
- Agent orders continue to require `confirm=true` or are refused (worker + process-queue + client gate).
- Secrets remain name-only: `stripe-secret-key`, `stripe-webhook-secret`, `stripe-publishable-key`.
- All dry-run features (ledger, queues, previews, support, readiness, catalog, quote, intake, credit notes, subscription/customer previews) operational without keys.
- Least-privilege plan ready: `apd-payment-sa`, `apd-deploy-sa`, WIF pool `github-apd` bound only to `windsorroyalapps/ai-pharma-developments`, region `australia-southeast1`.

## Blocked on operator

1. GCP login + PROJECT_ID
2. bootstrap + GitHub Actions vars (`GCP_PROJECT_ID`, `GCP_REGION`, `GCP_WIF_PROVIDER`, `GCP_DEPLOY_SA`)
3. Stripe **test** key versions into Secret Manager (after login)
4. Stripe identity verification before any live keys or charges. Explicit "live" confirmation required.

All features remain dry-run. No live charges. No secret values committed. No IAM mutations this cycle.
