# DEV STATUS 2027-01-02 Teegan

Current time: 2027-01-02 19:19 AEDT

## GCP Access

- gcloud SDK 596.0.2 installed in sandbox.
- `gcloud auth list` : No credentialed accounts.
- No project set. No IAM mutations performed (per apd-gcp-access skill).
- Operator must authenticate:

```bash
gcloud auth login --no-launch-browser
```

Use this one-time URL (complete in browser, paste code back):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=sS0gcQxoFvItZ0oQcKPRn4rQUXahzR&prompt=consent&token_usage=remote&access_type=offline&code_challenge=V1TDl1IRRQAodSsIdEkW2ANS2VzH3q1KPoT_4K3CH9I&code_challenge_method=S256

Then `gcloud auth application-default login --no-launch-browser`

Reply with PROJECT_ID only.

Then run bootstrap.sh + apply-after-auth.sh.

## Payments / Stripe

- All flows dry-run only. No live charges.
- Skills payment-api, stripe, stripe-full active.
- Agent orders require confirm=true.
- Stripe identity verification (ID docs) still required for live keys. Do not store docs in git.
- Secrets names ready in Secret Manager after bootstrap.

## Site

- Full static site + pay.html with catalog, Google Pay stub, local ledger, checkout-gate operational.
- Cloud worker dry-run-server ready.
- Continue automation features without keys.

## Teegan Avatar Automation

- Background loop active (cycle ~467).
- HF video gen: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
- Three.js skeleton ready for nude GLB.
- Sperm-bank themed materials and random photo hooks in progress.

R = (W × C) ÷ T maximized by focusing on dry-run completeness while awaiting auth.
