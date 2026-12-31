# Payment and GCP status — 2027-01-01 09:19 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK 596.0.2 at `$HOME/google-cloud-sdk`. `gcloud auth list` returns **no credentialed accounts**. Project unset. **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

**Authenticate on operator machine:**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

Fresh auth URL from this cycle (complete on your controlled machine, then reply **PROJECT_ID only**):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=M6LRh5N5tJgq5Ep7d1GfJ3WMVBIgmW&prompt=consent&token_usage=remote&access_type=offline&code_challenge=aneC3neDsjMiuTUGzluJjk_zETxT08jUJoP6Hsv8_68&code_challenge_method=S256

After auth succeeds:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / confirmed this cycle (dry-run only)

- Confirmed gcloud 596.0.2 installed, no credentialed accounts, project unset. Zero IAM changes.
- Status page accuracy: readiness.js checked_at advanced to 2027-01-01T09:19:00Z; blockers and dry-run list match current state.
- Queue processing: process-queue.js summary now includes `agent_refused` count and explicit confirm_gate note. Agent items (orders + consult_intake) refuse unless confirm=true. Event tags remain queue_processed | queue_preview | queue_refused. charged/live_charges forced false.
- Consult intake, invoice preview, support tickets, credit notes, fulfillment stubs, customer/subscription previews all remain dry-run safe.
- Agent checkout continues to refuse unless confirm=true (worker + process-queue + client gate).
- Secrets remain name-only: `stripe-secret-key`, `stripe-webhook-secret`, `stripe-publishable-key`.
- Least-privilege plan ready: `apd-payment-sa`, `apd-deploy-sa`, WIF pool `github-apd` bound only to `windsorroyalapps/ai-pharma-developments`, region `australia-southeast1`. No Owner/Editor, no JSON keys.

## Blocked on operator

1. GCP login + PROJECT_ID
2. bootstrap + GitHub Actions vars (`GCP_PROJECT_ID`, `GCP_REGION`, `GCP_WIF_PROVIDER`, `GCP_DEPLOY_SA`)
3. Test key versions in Secret Manager (never live keys or ID documents in git)
4. Explicit "live" confirmation after Stripe identity verification

Dry-run paths remain fully usable without keys. No live charges.
