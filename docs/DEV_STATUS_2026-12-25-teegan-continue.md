# Development status — 2026-12-25 10:22 AEDT Teegan continue cycle

Operator request: continue windsorroyalapps/ai-pharma-developments. Review repo, payment worker, Stripe test-mode readiness, GCP least-privilege docs. Implement only small site or automation features that do not require live Stripe keys or gcloud auth.

## Review summary

- Repo structure solid: static site + Cloud Run worker (index.js + dry-run-server.js) + automation scripts.
- Payment worker enforces confirm=true for agent sources on /create-checkout-session, /agent-order, /intake, /support, /quote, etc. Dry-run returns charged:false always. Live keys blocked unless STRIPE_LIVE_OK=1.
- Stripe test-mode readiness: code paths ready for sk_test_ / pk_test_ / whsec_. Secrets names only (stripe-secret-key, stripe-webhook-secret, stripe-publishable-key). No keys present.
- GCP least-privilege docs (PRIVILEGES.md, bootstrap.sh) accurate. Runtime SA: secretmanager.secretAccessor, logging.logWriter, run.invoker. Deploy SA: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF. Never Owner/Editor. Region australia-southeast1. WIF bound to windsorroyalapps/ai-pharma-developments only.

## Auth / blockers (unchanged)

- gcloud not on PATH in this sandbox; previous probes confirmed no credentialed accounts. IAM mutations blocked. No project ID invented.
- GitHub Actions vars still required after bootstrap: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
- Stripe test keys not in Secret Manager.
- Live charges remain blocked pending identity verification + explicit operator confirmation.

## Small features this cycle (no auth required)

- Status docs refreshed with current timestamp and review notes.
- Confirmed agent gate, dry-run, and catalog SKU prefill remain operational.
- No secrets or ID documents stored or committed.

## Operator next actions

1. Authenticate gcloud on controlled machine (`gcloud auth login --no-launch-browser`).
2. Supply PROJECT_ID only.
3. Run bootstrap.sh + apply-after-auth.sh + print-github-vars.sh.
4. Add test key versions to the three secret names.
5. Deploy worker and set GitHub vars.
6. Complete Stripe identity verification before any live keys.

All paths dry-run. Agent checkout requires confirm=true. Live charges blocked.
