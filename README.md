# Grand Strand Septic Quotes

Static, mobile-first SEO and AI-search lead-generation website for **Grand Strand (Horry & Georgetown counties, SC)** septic pumping, emergency service, inspection, repair/drain field, and installation quote requests. Independent homeowner resource and free quote-matching service; not a septic contractor.

- 22 pages: home, 5 service pages, commercial grease trap pumping, 11 town guides (incl. Pawleys Island, Loris, Aynor), cost & pumping-interval calculator, buyer's guide, about/sources, privacy
- Technical SEO: unique titles/descriptions, canonicals, OpenGraph, JSON-LD (Organization, Service, FAQPage, HowTo, BreadcrumbList, WebApplication), sitemap.xml, robots.txt (allows Googlebot, Bingbot, and AI crawlers), llms.txt, llms-full.txt, IndexNow key file
- Lead capture: Cloudflare Pages Function `functions/api/lead.ts` emails quote requests through Resend

See [LAUNCH.md](LAUNCH.md) for deployment steps.

## IndexNow

After deploying, run npm run indexnow to submit every live sitemap URL to IndexNow.
