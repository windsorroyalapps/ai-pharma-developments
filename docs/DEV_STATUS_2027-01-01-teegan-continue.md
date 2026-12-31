# Development status — 2027-01-01 10:22 AEDT Teegan continue

Reviewed windsorroyalapps/ai-pharma-developments for aipharmadevelopments.com.
Payment worker, Stripe test-mode readiness, and GCP least-privilege docs reviewed. No live Stripe keys or gcloud auth used. No secrets or ID documents stored. Agent checkout continues to require confirm=true. No Owner or Editor grants.

## Review summary
- Static site + Cloud Run worker architecture intact.
- Dry-run server (`cloud/worker/dry-run-server.js`) fully operational with confirm=true gate on all agent paths (create-checkout-session, agent-order, intake, quote, support, etc.).
- Frontend gate in `js/checkout-gate.js` and pay.html checkbox enforce the same.
- Least-privilege plan in `cloud/iam/PRIVILEGES.md` and bootstrap scripts ready: apd-payment-sa (secretAccessor + logWriter + run.invoker), apd-deploy-sa (run.admin + artifactregistry.writer + cloudbuild.builds.editor + serviceAccountUser), WIF restricted to this repo only.
- Stripe test-mode paths ready (Checkout, Google Pay stubs, webhooks, ledger). Live charges blocked.
- Local tools under `tools/` validate gates, ledgers, readiness without external calls.

## Blockers (unchanged)
1. **gcloud auth**: No credentialed account in sandbox. `gcloud auth list` empty. Project unset. No IAM mutations performed. Operator must run `gcloud auth login --no-launch-browser` + application-default login on a controlled machine, then supply PROJECT_ID only.
2. **GitHub Actions vars** (after bootstrap + print-github-vars.sh):
   - GCP_PROJECT_ID
   - GCP_REGION = australia-southeast1
   - GCP_WIF_PROVIDER = projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/github-apd/providers/github
   - GCP_DEPLOY_SA = apd-deploy-sa@PROJECT_ID.iam.gserviceaccount.com
3. **Stripe test keys in Secret Manager** (versions only, after auth):
   - stripe-secret-key
   - stripe-webhook-secret
   - stripe-publishable-key
   Live keys wait for Stripe Dashboard identity verification + explicit operator "live" confirmation. Live charges stay blocked.

## Small features added this cycle (no auth required)
- Expanded this status document.
- `tools/blockers-summary.js` — offline printer of the three blockers above. Never reads secrets.

## Next high-R actions (after PROJECT_ID)
1. Run bootstrap.sh + apply-after-auth.sh.
2. Add test key versions only.
3. Set the four GitHub Actions variables.
4. Deploy worker to Cloud Run (australia-southeast1).
5. Wire CREATE_CHECKOUT_SESSION_URL + publishable key in pay.html.

Agent orders refuse without confirm=true. No live charges until operator says live after ID verification. Background Teegan avatar automation continues separately.
