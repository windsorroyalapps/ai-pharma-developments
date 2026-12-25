# DEV STATUS 2026-12-25

- GCP auth blocker active: gcloud not authenticated in sandbox. Run `gcloud auth login --no-launch-browser` and paste code.
- Bootstrap script ready at cloud/iam/bootstrap.sh for least-privilege SAs, WIF, Secret Manager (names only).
- Site features dry-run only. Catalog SKU on pay.html, local ledger, agent confirm=true gate enforced.
- Stripe live gated on ID verification (operator to provide docs).
- Automation: cloud/automation scripts for queue processing, scheduler ready post-auth.
- Next: operator auth → run bootstrap → set GitHub vars → deploy worker → test keys.
