# Launch guide: Grand Strand Septic Quotes

Static SEO + AI-search lead-generation site for Myrtle Beach / Horry County, SC septic pumping, inspection, repair, and installation quote requests.

- Source: `src/` (content + assets), `build.mjs` generates `dist/`
- Build: `npm run build` (Node 18+; no dependencies). Output directory: `dist`
- Lead endpoint: `functions/api/lead.ts` (Cloudflare Pages Function, auto-detected from the `functions/` folder)

## Option A: Cloudflare Pages (recommended, supports the lead form + email alerts)

1. Go to https://dash.cloudflare.com > **Workers & Pages** > **Create** > **Pages** > **Connect to Git**, and pick `mbbcp/myrtle-beach-septic-leads`.
2. Build settings: **Framework preset:** None. **Build command:** `npm run build`. **Build output directory:** `dist`. Click **Save and Deploy**.
3. Open the project > **Settings** > **Variables and Secrets** (Production), and add:
   - `RESEND_API_KEY` (Secret): your Resend API key
   - `LEAD_TO_EMAIL` (Text): the inbox that should receive quote requests
   - `LEAD_FROM_EMAIL` (Text, optional): a sender on a domain you verified in Resend, e.g. `Grand Strand Septic Quotes <leads@yourdomain.com>`
   
   Then **Deployments** > latest > **Retry deployment** so the new variables take effect.

Test it: submit the quote form on the live site. You should see a success message and receive an email with reply-to set to the homeowner.

Notes:
- Without a verified domain in Resend, the default sender `beth.t@example.com` only delivers to the email address that owns the Resend account. Set `LEAD_TO_EMAIL` to that address, or verify a domain and set `LEAD_FROM_EMAIL`.
- Custom domain: project > **Custom domains** > add your domain, then rebuild with the environment variable `SITE_URL=https://yourdomain.com` so canonical URLs, the sitemap, robots.txt, and llms.txt point to it.
- Until lead delivery is configured, the form shows the visitor a copyable summary of their request instead of failing silently.

## Option B: GitHub Pages (static only, no lead emails)

GitHub Pages cannot run `functions/`, so quote requests will not be emailed unless you set a fallback email.

1. Repo **Settings** > **Pages** > **Build and deployment** > **Source:** GitHub Actions. The included workflow `.github/workflows/pages.yml` builds `dist/` with the correct `SITE_URL` and `BASE_PATH` and deploys it.
2. Optional fallback: in `src/assets/lead-form.js`, set `FALLBACK_EMAIL` to a public contact email. The form will then open the visitor's email app with the request filled in.

## Local preview

```bash
npm run build
npm run preview            # http://localhost:8080 (static only)
npm run dev:cloudflare     # serves dist + /api/lead using .env (copy from .env.example)
```

## SEO / AI-search checklist after launch

- Add the site to Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
- Update `SITE_URL` if you use a custom domain.
- Keep cost ranges current; sources are listed on `/about/`.
