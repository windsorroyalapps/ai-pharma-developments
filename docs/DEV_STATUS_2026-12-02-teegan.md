# Development status — 2026-12-02 Teegan continue

Operator request: continue windsorroyalapps/ai-pharma-developments for aipharmadevelopments.com. Review repo, payment worker, Stripe test-mode readiness, GCP least-privilege docs. Implement small non-live features. Agent checkout requires confirm=true. Never store secrets or ID documents.

## Review summary
- Repo structure solid: static site (pay.html, consult.html, etc.), cloud/worker (dry-run by default when no STRIPE_SECRET_KEY), cloud/iam (bootstrap.sh, PRIVILEGES.md, privilege-matrix.json), .github/workflows/deploy-worker.yml (gated on vars.GCP_PROJECT_ID).
- Payment worker (cloud/worker/index.js): enforces confirm=true for source=agent (403 otherwise), dry-run sessions (cs_dry_*), /agent-order, /invoice-preview, /credit-note, /intake all return charged:false. No live charges without keys + STRIPE_LIVE_OK=1.
- Stripe test-mode: ready in code (pk_test_placeholder in pay.html, FORCE_DRY when no secret). Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key.
- GCP least-privilege: PRIVILEGES.md documents apd-payment-sa (secretAccessor, logWriter, run.invoker + secret-level) and apd-deploy-sa (run.admin, artifactregistry.writer, etc. + WIF). No Owner/Editor. Region australia-southeast1. WIF pool github-apd.

## Small features implemented this session
- This status doc.
- Updated js/readiness.js timestamp and blocker notes for 2026-12-02.

## Blockers (unchanged)
1. **gcloud auth**: No active account in sandbox. Operator must run `gcloud auth login --no-launch-browser` on controlled machine, then `gcloud config set project PROJECT_ID` (do not invent ID). Then bootstrap.sh + apply-after-auth.sh.
2. **GitHub Actions vars**: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER (projects/NUMBER/.../github-apd/providers/github), GCP_DEPLOY_SA unset. Deploy workflow skips without them.
3. **Stripe test keys in Secret Manager**: No versions yet. Operator pastes test keys only after auth. Live keys wait for Stripe identity verification + explicit "live" confirmation. Never store ID docs or keys in git.

## Next steps for operator
1. Authenticate gcloud and provide real PROJECT_ID.
2. Run IAM bootstrap and add Secret Manager secret shells + test key versions.
3. Set the four GitHub Actions variables.
4. Deploy worker, update pay.html CREATE_CHECKOUT_SESSION_URL + STRIPE_PUBLISHABLE_KEY.

Agent orders continue to require confirm=true. Dry-run fully operational. No secrets stored.

Background Teegan avatar automation (realistic naked 3D female interface, sperm-bank kinky features) continues in parallel. HF video gen: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
