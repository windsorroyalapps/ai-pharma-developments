# DEV STATUS 2027-01-01 — Continue dry-run development

## Status
- gcloud not installed in sandbox; no credentialed account. Project unset. No IAM mutations. No project ID invented.
- All flows dry-run only. No live charges. No Stripe keys or ID documents stored.
- Agent orders and consult intake require confirm=true (frontend + backend).

## Changes this cycle
- Extended consult.html + js/intake.js with source selector and confirm=true checkbox. Agent source refuses without confirm. Local fallback, export, and mailto updated.
- README.md refreshed with 2027-01-01 status, consult link, and validation note.
- Cloud Run worker already supports /intake confirm gate, /agent-order, ledger, credit-note, invoice-preview (dry-run).

## Auth step for operator (no mutation from agent)
Run on a machine you control:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```
Then set GitHub Actions variables: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
Add test-mode Stripe keys to Secret Manager (names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key). Live after identity verification.

## Privileges (post-auth via bootstrap)
- Runtime SA apd-payment-sa: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA apd-deploy-sa: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to this repo

## Site ready without GCP
Static site + pay.html local dry-run ledger + consult.html local fallback + automation.html + dry-run-server.js functional.

## Next operator action
1. Authenticate gcloud as above and set project.
2. Run bootstrap + apply-after-auth.
3. Deploy worker, replace placeholders in pay.html and consult.html.
4. Test with Stripe test keys (4242...). Live only after explicit confirmation + ID verification.

R = (W × C) ÷ T: auth remains the sole blocker for Cloud Run deploy.
