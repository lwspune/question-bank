# AWS lab

The site on a `cloudfront.net` address: CloudFront in front, the server on one Lambda in Mumbai
(ap-south-1), beside the database. AWS plan phase 2 (2026-12-01): measure India routing (Jio,
Airtel, BSNL, ACT), speed from India and the US, the AI-crawler test and SEO parity against Vercel
before any switch. Every answer is `X-Robots-Tag: noindex, nofollow`. www and Vercel are untouched.

- **Run:** a push to `lab/aws` builds (reads production once, owner's OK) and deploys
  (`.github/workflows/aws-lab.yml`). Actions -> AWS lab -> Run workflow with `from_run=<run id>`
  redeploys that run's saved build (7 days) and reads nothing from production.
- **Access:** GitHub OIDC role `github-deploy-pyqvault` in account 094813111570 (project
  "Touch Grass Later" in the PYQVault organisation), trusted for `lab/aws` only. No AWS keys.
- **Files:** `open-next.aws.config.ts` (root; the adapter's AWS config, beside Cloudflare's
  `open-next.config.ts`), `lab-storage.json` (bucket + image repository stack),
  `lab-template.mjs` (the CloudFront + Lambda stack, built from OpenNext's
  `open-next.output.json`; spec `tests/aws-lab-template.test.ts`), `lab-deploy.sh`.
- **The lab is not production:** only the three database settings reach the server (no payment,
  email or push keys), no tag table (revalidateTag does nothing), no revalidation queue (a stale
  page is rebuilt in the server), no visitor country, no image optimiser (the site uses none).
- **Code size:** Lambda takes a zip up to 250 MB unzipped. Past 240 MB the deploy builds a container
  image instead (ECR `pyqvault-lab-server`, 10 GB limit).
- **Cost guard:** budgets in the management account email at any spend over $0.01 and at $10/month.
  Logs are kept 7 days. Idle, the lab costs nothing measurable (pay per request).
- **Take down:** `aws cloudformation delete-stack --stack-name pyqvault-lab`, then empty the bucket
  and delete `pyqvault-lab-storage` (region ap-south-1).
