
import fs from "node:fs";
import path from "node:path";
import { BRAND, services as baseServices, towns as baseTowns, COST_TABLE, PUMP_TABLE, commonFaq, servicePages as baseServicePages, townPages as baseTownPages } from "./src/content.mjs";
import { newTowns, newServices, problemPages, newTownPages, extraTownSections, extraServiceSections } from "./src/launch-content.mjs";

const towns = [...baseTowns.map(t => ({ county: "Horry County", ...t })), ...newTowns];
const services = [...baseServices, ...newServices];
const servicePages = { ...baseServicePages, ...problemPages };
for (const [k, v] of Object.entries(extraServiceSections)) servicePages[k] = { ...servicePages[k], sections: [...servicePages[k].sections, ...v] };
const townPages = { ...baseTownPages, ...newTownPages };
for (const [k, v] of Object.entries(extraTownSections)) townPages[k] = { ...townPages[k], local: [...townPages[k].local, ...v] };
const areaServed = [{ "@type": "AdministrativeArea", name: "Horry County, South Carolina" }, { "@type": "AdministrativeArea", name: "Georgetown County, South Carolina" }];

const SITE = (process.env.SITE_URL || "https://grandstrandseptic.com").replace(/\/$/, "");
const BASE = (process.env.BASE_PATH || "").replace(/\/$/, ""); // e.g. "/myrtle-beach-septic-leads" for GitHub Pages project sites
const OUT = "dist";
const u = (p) => BASE + p;
const abs = (p) => SITE + p;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const townOptions = [...towns.map(t => t.name), "Longs", "Garden City", "Litchfield", "Other Horry County area", "Other Georgetown County area"];
const serviceOptions = ["Septic pumping", "Emergency septic service", "Commercial grease trap pumping", "Septic inspection", "Septic repair", "Drain field repair/replacement", "Septic installation", "Not sure"];

function quoteForm(id = "quote", heading = "Request free septic quotes", preselect = "") {
  return `<div class="form-card" id="${id}">
<h2>${esc(heading)}</h2>
<p class="form-note" style="margin-top:0">Free for homeowners. Tell us what you need and we'll share your request with local septic providers serving Horry and Georgetown counties.</p>
<form data-lead-form>
<div class="row"><div><label for="${id}-name">Name</label><input id="${id}-name" name="name" type="text" autocomplete="name" required maxlength="100"></div>
<div><label for="${id}-phone">Phone</label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel" required maxlength="30"></div></div>
<label for="${id}-email">Email</label><input id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="150">
<div class="row"><div><label for="${id}-town">Town / area</label><select id="${id}-town" name="town" required><option value="">Select…</option>${townOptions.map(t => `<option${t === preselect ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
<div><label for="${id}-service">Service needed</label><select id="${id}-service" name="service" required><option value="">Select…</option>${serviceOptions.map(s => `<option>${esc(s)}</option>`).join("")}</select></div></div>
<label for="${id}-urgency">How soon?</label><select id="${id}-urgency" name="urgency"><option>Routine / planning ahead</option><option>Within a week</option><option>Emergency (backup or overflow now)</option></select>
<label for="${id}-notes">Details (optional)</label><textarea id="${id}-notes" name="notes" rows="3" maxlength="1500" placeholder="Tank size, symptoms, access, best time to reach you"></textarea>
<div class="hp" aria-hidden="true"><label for="${id}-company">Company</label><input id="${id}-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
<p style="margin:14px 0 0"><button class="btn" type="submit" style="width:100%">Get my free quotes</button></p>
<div class="form-msg" role="status" aria-live="polite"></div>
<p class="form-note">By submitting, you agree that your request may be shared with local septic providers so they can contact you about your project. We never sell your information to unrelated marketers. See our <a href="${u("/privacy/")}">privacy notice</a>.</p>
</form></div>`;
}

function calculator(compact = false) {
  const k = compact ? "2" : "";
  return `<form class="calc" data-calculator>
<div class="row"><div><label for="c-tank${k}">Tank size</label><select id="c-tank${k}" name="tank"><option value="unknown">Not sure</option><option value="beds">Estimate from bedrooms</option><option value="750">750 gallons</option><option value="1000" selected>1,000 gallons</option><option value="1250">1,250 gallons</option><option value="1500">1,500+ gallons</option></select></div>
<div data-beds hidden><label for="c-beds${k}">Bedrooms</label><select id="c-beds${k}" name="beds"><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option></select></div>
<div><label for="c-people${k}">People in household</label><input id="c-people${k}" name="people" type="number" min="1" max="15" value="4"></div></div>
<div class="row"><div><label for="c-service${k}">Service needed</label><select id="c-service${k}" name="service"><option value="pumping">Routine pumping</option><option value="emergency">Emergency pump-out / unclog</option><option value="inspection">Inspection</option><option value="repair">Repair (baffles, lids, lines)</option><option value="drainfield">Drain field replacement</option><option value="installation">New installation</option></select></div>
<div><label for="c-urgency${k}">Urgency</label><select id="c-urgency${k}" name="urgency"><option value="routine">Routine</option><option value="week">Within a week</option><option value="emergency">Emergency</option></select></div></div>
<label style="font-weight:500"><input type="checkbox" name="disposal" value="yes" style="width:auto;margin-right:6px">Home uses a garbage disposal</label>
<p style="margin:14px 0 0"><button class="btn" type="submit">Calculate estimate</button></p>
<div class="result" data-calc-result hidden aria-live="polite"></div>
</form>`;
}

function faqHtml(faqs) {
  return faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n");
}
function faqSchema(faqs) { return { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }; }
function costTable() { return `<div class="table-scroll"><table><thead><tr><th>Service</th><th>Typical range</th><th>What affects price</th></tr></thead><tbody>${COST_TABLE.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="form-note">Estimates compiled from published 2026 South Carolina septic cost guides and SCDES fee information. Actual prices vary by provider and property.</p>`; }
function pumpTable() { return `<div class="table-scroll"><table><thead><tr><th>Tank size</th><th>Household</th><th>Typical pumping interval</th></tr></thead><tbody>${PUMP_TABLE.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="form-note">Based on EPA guidance that household tanks are typically pumped every 3–5 years, adjusted for tank size and household. A professional can measure sludge and scum to set the right interval.</p>`; }

const org = { "@type": "Organization", "@id": abs("/#org"), name: BRAND, url: abs("/"), description: "Independent local resource and free quote-matching service for Grand Strand homeowners and businesses in Horry and Georgetown counties, SC who need septic pumping, inspection, repair, installation, or grease trap pumping.", areaServed };

function layout({ p, title, desc, body, schemas = [], crumbs = [], noindex = false }) {
  const graph = [org, { "@type": "WebPage", "@id": abs(p) + "#webpage", url: abs(p), name: title, description: desc, isPartOf: { "@id": abs("/#website") }, inLanguage: "en-US" }, ...schemas];
  if (crumbs.length) graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: abs("/") }, ...crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 2, name: c[0], item: abs(c[1]) }))] });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(p)}">
<meta name="robots" content="${noindex ? "noindex" : "index, follow, max-snippet:-1, max-image-preview:large"}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(p)}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="geo.region" content="US-SC">
<meta name="geo.placename" content="Grand Strand: Horry and Georgetown counties, South Carolina">
<link rel="icon" href="${u("/favicon.svg")}" type="image/svg+xml">
<link rel="stylesheet" href="${u("/assets/style.css")}">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\\\u003c")}<\/script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap bar">
<a class="brand" href="${u("/")}"><span class="logo" aria-hidden="true"></span>${esc(BRAND)}</a>
<nav class="main" aria-label="Main"><ul>
<li><a href="${u("/septic-pumping/")}">Pumping</a></li>
<li><a href="${u("/septic-inspection/")}">Inspection</a></li>
<li><a href="${u("/septic-repair-drain-field/")}">Repair</a></li>
<li><a href="${u("/septic-installation/")}">Installation</a></li>
<li><a href="${u("/cost-calculator/")}">Cost Calculator</a></li>
<li><a href="${u("/how-to-choose-a-septic-company/")}">Buyer's Guide</a></li>
</ul></nav>
<a class="btn sm" href="#quote">Free Quotes</a>
</div></header>
${crumbs.length ? `<div class="wrap crumbs"><a href="${u("/")}">Home</a>${crumbs.map(c => ` › <a href="${u(c[1])}">${esc(c[0])}</a>`).join("")}</div>` : ""}
<main id="main">
${body}
</main>
<footer class="site"><div class="wrap"><div class="cols">
<div><strong>${esc(BRAND)}</strong><p>An independent local resource and free quote-matching service for homeowners and businesses in Horry and Georgetown counties, South Carolina (the Grand Strand). We are not a septic contractor and do not perform septic work.</p></div>
<div><strong>Services</strong><ul>${services.map(s => `<li><a href="${u("/" + s.slug + "/")}">${esc(s.name)}</a></li>`).join("")}</ul></div>
<div><strong>Grand Strand areas</strong><ul>${towns.map(t => `<li><a href="${u("/" + t.slug + "/")}">${esc(t.name)}</a></li>`).join("")}</ul></div>
<div><strong>Resources</strong><ul><li><a href="${u("/cost-calculator/")}">Cost &amp; pumping calculator</a></li><li><a href="${u("/how-to-choose-a-septic-company/")}">How to choose a septic company</a></li><li><a href="${u("/about/")}">About &amp; sources</a></li><li><a href="${u("/privacy/")}">Privacy notice</a></li><li><a href="https://des.sc.gov/permits-regulations/septic-tanks" rel="noopener">SCDES septic program</a></li></ul></div>
</div><p style="margin-top:18px">© ${new Date().getFullYear()} ${esc(BRAND)}. Cost figures are estimates, not quotes. For permit questions contact SCDES.</p></div></footer>
<script src="${u("/assets/calculator.js")}" defer><\/script>
<script src="${u("/assets/lead-form.js")}" defer><\/script>
</body>
</html>
`;
}

function relatedLinks(exclude) {
  return `<section class="tint"><div class="wrap"><h2>Septic services on the Grand Strand</h2><div class="cards">${services.filter(s => s.slug !== exclude).map(s => `<div class="card"><h3><a href="${u("/" + s.slug + "/")}">${esc(s.name)}</a></h3><p>${esc(s.short)}</p></div>`).join("")}</div>
<h3>Local guides by area</h3><ul class="town-list">${towns.filter(t => t.slug !== exclude).map(t => `<li><a href="${u("/" + t.slug + "/")}">${esc(t.name)} septic guide</a></li>`).join("")}</ul></div></section>`;
}

const pages = [];
function add(p, title, desc, body, schemas, crumbs, noindex = false) { pages.push({ p, title, desc, html: layout({ p, title, desc, body, schemas, crumbs, noindex }) }); }

// ---------- Home
{
  const faqs = [...commonFaq,
    ["How does the free quote request work?", "Submit the short form with your town, the service you need, and how soon. Your request is sent to local septic providers serving Horry and Georgetown counties, who can contact you with availability and pricing. You are never obligated to hire anyone."],
    ["Which Grand Strand areas do you cover?", "We cover Horry County communities including Myrtle Beach, Conway, Carolina Forest, North Myrtle Beach, Surfside Beach, Little River, Socastee, Loris, Aynor, Longs, and Garden City, plus Georgetown County communities including Pawleys Island and Litchfield. Murrells Inlet spans both counties."]];
  const body = `<section class="hero"><div class="wrap grid2"><div>
<span class="eyebrow">Horry County, South Carolina · Independent homeowner resource</span>
<h1>Septic Pumping, Repair &amp; Installation Quotes in Myrtle Beach &amp; Horry County</h1>
<p class="lead">Compare local septic providers for pumping, emergency backups, inspections, drain field repair, and new installations. Free for homeowners, with transparent 2026 cost ranges.</p>
<ul class="checks"><li>Free quote requests for Horry County homeowners</li><li>Plain-English local cost and maintenance guides</li><li>Learn how to verify an SCDES-licensed installer or pumper</li></ul>
<p style="margin-top:18px"><a class="btn alt" href="${u("/cost-calculator/")}">Try the cost calculator</a></p>
</div>${quoteForm("quote", "Get free septic quotes")}</div></section>
<section><div class="wrap"><div class="answer"><strong>Quick answer:</strong> In Horry County, a standard septic pump-out typically costs about \$250–\$425, inspections about \$150–\$600 depending on scope, and new conventional systems about \$4,500–\$7,000. The EPA recommends inspecting household systems at least every three years and pumping tanks typically every three to five years. Septic permits and contractor licensing are handled by the South Carolina Department of Environmental Services (SCDES), formerly DHEC.</div>
<h2>Septic services we help you find</h2><div class="cards">${services.map(s => `<div class="card"><h3><a href="${u("/" + s.slug + "/")}">${esc(s.name)}</a></h3><p>${esc(s.short)}</p><a class="more" href="${u("/" + s.slug + "/")}">Learn more →</a></div>`).join("")}</div></div></section>
<section class="tint"><div class="wrap"><h2>2026 Horry County septic cost ranges</h2>${costTable()}</div></section>
<section><div class="wrap grid2"><div><h2>Horry County septic cost &amp; pumping-interval calculator</h2><p>Estimate a local cost range for the service you need and see how often your tank should be pumped based on tank size, household size, and whether you use a garbage disposal.</p><p><a href="${u("/cost-calculator/")}">Open the full calculator page →</a></p></div><div>${calculator(true)}</div></div></section>
<section class="tint"><div class="wrap"><h2>Grand Strand coverage: Horry &amp; Georgetown counties</h2><p>Our guides cover Horry County communities and Georgetown County communities such as Pawleys Island and the Georgetown side of Murrells Inlet. Horry County has grown quickly, adding many homes in unincorporated areas beyond municipal sewer lines, often on sandy Coastal Plain soils with a relatively high water table. We publish area-specific guides for:</p><div class="cards">${towns.map(t => `<div class="card"><h3><a href="${u("/" + t.slug + "/")}">${esc(t.name)}</a></h3><p>ZIP ${esc(t.zip)}</p></div>`).join("")}</div></div></section>
<section><div class="wrap"><h2>Frequently asked questions</h2>${faqHtml(faqs)}
<div class="cta-band" style="margin-top:28px"><h2>Need septic service in Horry County?</h2><p>Send one request and let local providers get back to you.</p><a class="btn" href="#quote">Request free quotes</a></div></div></section>`;
  add("/", "Horry County Septic Quotes | Myrtle Beach Pumping & Repair", "Free septic quote requests for Myrtle Beach and Horry County, SC homeowners. 2026 septic pumping, inspection, repair, and installation cost ranges plus a calculator.", body,
    [faqSchema(faqs), { "@type": "Service", name: "Septic quote matching on the Grand Strand (Horry & Georgetown counties, SC)", serviceType: "Septic pumping, inspection, repair, and installation quote matching", provider: { "@id": abs("/#org") }, areaServed, offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free quote requests for homeowners" } }]);
}

// ---------- Service pages
for (const s of services) {
  const d = servicePages[s.slug];
  const faqs = [...d.faq, commonFaq[0]];
  const schemas = [
    { "@type": "Service", name: `${s.name} on the Grand Strand, SC (Horry & Georgetown counties)`, serviceType: s.name, description: d.desc, provider: { "@id": abs("/#org") }, areaServed: [...areaServed, ...towns.map(t => ({ "@type": "Place", name: t.name + ", SC" }))] },
    faqSchema(faqs)];
  if (d.howto) schemas.push({ "@type": "HowTo", name: d.howto.name, step: d.howto.steps.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) });
  const body = `<section class="hero"><div class="wrap grid2"><div><span class="eyebrow">Grand Strand: Horry &amp; Georgetown Counties · ${esc(s.name)}</span><h1>${esc(d.h1)}</h1><div class="answer" style="color:var(--ink)"><strong>Quick answer:</strong> ${esc(d.answer)}</div><p class="hero-cta"><a class="btn" href="#quote">Request free quotes / a call back</a> <a class="btn alt" href="${u("/cost-calculator/")}">Estimate costs</a></p></div>${quoteForm("quote", `Get free ${s.name.toLowerCase()} quotes`)}</div></section>
<section><div class="wrap">${d.sections.map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("\n")}
<h2>Pumping frequency guide</h2>${pumpTable()}
<h2>Related septic problems</h2><ul>${services.filter(o => o.slug !== s.slug).map(o => `<li><a href="${u("/" + o.slug + "/")}">${esc(o.name)}</a>: ${esc(o.short)}</li>`).join("")}</ul>
<p><a href="${u("/cost-calculator/")}">Estimate your cost and pumping schedule with the calculator →</a> · <a href="${u("/how-to-choose-a-septic-company/")}">How to choose a septic company →</a></p>
<h2>${esc(s.name)} FAQ</h2>${faqHtml(faqs)}</div></section>${relatedLinks(s.slug)}`;
  add(`/${s.slug}/`, d.title, d.desc, body, schemas, [[s.name, `/${s.slug}/`]]);
}

// ---------- Town pages
for (const t of towns) {
  const d = townPages[t.slug];
  const faqs = [...d.faq, commonFaq[1], commonFaq[0]];
  const body = `<section class="hero"><div class="wrap grid2"><div><span class="eyebrow">${esc(t.name)}, SC · ${esc(t.county)}</span><h1>Septic Pumping, Repair &amp; Inspection in ${esc(t.name)}, SC</h1><p class="lead">${esc(d.intro)}</p><p class="hero-cta"><a class="btn" href="#quote">Request free quotes in ${esc(t.name)}</a> <a class="btn alt" href="${u("/emergency-septic-service/")}">Septic backup? Emergency help</a></p></div>${quoteForm("quote", `Get free septic quotes in ${t.name}`, t.name)}</div></section>
<section><div class="wrap">${d.local.map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("\n")}
<h2>Typical septic costs for ${esc(t.name)} homeowners</h2>${costTable()}
<h2>Services available in ${esc(t.name)}</h2><ul>${services.map(s => `<li><a href="${u("/" + s.slug + "/")}">${esc(s.name)}</a>: ${esc(s.short)}</li>`).join("")}</ul>
<h3>Urgent septic problems in ${esc(t.name)}</h3><ul><li><a href="${u("/emergency-septic-service/")}">Emergency septic pumping for backups and overflows</a></li><li><a href="${u("/septic-repair-drain-field/")}">Drain field failure signs and repair</a></li><li><a href="${u("/septic-inspection/")}">Real estate septic tank inspections</a></li><li><a href="${u("/commercial-grease-trap-pumping/")}">Commercial grease trap pumping</a></li></ul>
<p>Nearby guides: ${towns.filter(o => o.slug !== t.slug).map(o => `<a href="${u("/" + o.slug + "/")}">${esc(o.name)}</a>`).join(" · ")}</p>
<h2>${esc(t.name)} septic FAQ</h2>${faqHtml(faqs)}</div></section>${relatedLinks(t.slug)}`;
  add(`/${t.slug}/`, d.title, d.desc, body, [
    { "@type": "Service", name: `Septic quote matching in ${t.name}, SC`, serviceType: "Septic service quote matching", provider: { "@id": abs("/#org") }, areaServed: { "@type": "Place", name: `${t.name}, South Carolina`, containedInPlace: { "@type": "AdministrativeArea", name: `${t.county}, South Carolina` } } },
    faqSchema(faqs)], [[t.name, `/${t.slug}/`]]);
}

// ---------- Calculator
{
  const faqs = [
    ["How does the septic cost calculator estimate prices?", "It uses published 2026 South Carolina cost ranges for each service, adjusted for tank size for pumping. It is an estimate to help you compare quotes, not a quote."],
    ["How does it recommend a pumping interval?", "It starts from EPA and SCDES guidance that household tanks are typically pumped every three to five years, then adjusts for gallons per person and garbage disposal use."],
    ["How do I find my septic tank size?", "Check your SCDES permit records, the tank lid or riser, or past pump receipts. If unknown, bedroom count gives a rough estimate: smaller homes often have 750-gallon tanks and three-bedroom homes commonly have 1,000-gallon tanks."]];
  const steps = ["Select your tank size, or estimate it from the number of bedrooms.", "Enter the number of people living in the home.", "Choose the service needed and how urgent it is.", "Indicate whether the home uses a garbage disposal.", "Select Calculate estimate to see a local cost range and recommended pumping interval."];
  const body = `<section class="hero"><div class="wrap"><span class="eyebrow">Free tool</span><h1>Horry County Septic Cost &amp; Pumping-Interval Calculator</h1><p class="lead">Estimate a local cost range and how often your septic tank should be pumped. Runs in your browser; nothing is sent.</p></div></section>
<section><div class="wrap grid2"><div>${calculator(false)}<h2>How to use the calculator</h2><ol>${steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
<h2>Pumping frequency table</h2>${pumpTable()}<h2>2026 cost reference</h2>${costTable()}<h2>Calculator FAQ</h2>${faqHtml(faqs)}</div>
<div>${quoteForm("quote", "Get free local quotes")}</div></div></section>`;
  add("/cost-calculator/", "Horry County Septic Cost & Pumping-Interval Calculator (2026)", "Free calculator estimating Horry County, SC septic pumping, inspection, repair, drain field, and installation costs and recommended pumping intervals.", body,
    [faqSchema(faqs), { "@type": "HowTo", name: "How to estimate septic costs and pumping intervals in Horry County", step: steps.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) },
     { "@type": "WebApplication", name: "Horry County Septic Cost & Pumping-Interval Calculator", applicationCategory: "UtilitiesApplication", operatingSystem: "Any web browser", url: abs("/cost-calculator/"), offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }], [["Cost Calculator", "/cost-calculator/"]]);
}

// ---------- Buyer's guide
{
  const ask = ["Are you licensed by SCDES as an onsite wastewater pumper or installer? May I have your license number?", "What is the total price, including disposal, lid digging, hose length, trip charges, and taxes?", "Will you check the baffles and sludge and scum levels, and tell me what you find?", "Where will the septage be disposed of?", "Do I need risers, and what would they cost?", "Does the repair or installation require an SCDES permit, and who obtains it?", "Will I receive a written receipt or report for my records?", "What warranty applies to repairs or installation?"];
  const faqs = [
    ["How do I check if a septic contractor is licensed in South Carolina?", "SCDES licenses onsite wastewater installers and pumpers/haulers and publishes an OSWW Contractor GIS map to help find licensed contractors. You can also ask the contractor for their SCDES license number and contact SCDES licensing to confirm."],
    ["What are red flags when hiring a septic company?", "Red flags include refusing to give a written price, recommending drain field replacement without diagnosing the cause, claiming additives replace pumping, asking for full payment upfront in cash, and being unable to provide an SCDES license number for work that requires one."],
    ["Should I get more than one septic quote?", "Yes. Getting multiple written quotes for the same scope makes it easier to compare prices and what is included."],
    ["Which agency regulated septic systems before SCDES?", "The SC Department of Health and Environmental Control (DHEC). SCDES took over DHEC's environmental programs, including septic permitting and licensing, on July 1, 2024."]];
  const body = `<section class="hero"><div class="wrap"><span class="eyebrow">Local buyer's guide</span><h1>How to Choose a Septic Company in Horry County, SC</h1><div class="answer" style="color:var(--ink)"><strong>Quick answer:</strong> Choose a septic company that is licensed by the South Carolina Department of Environmental Services (SCDES) for the work you need, gives a written total price, diagnoses problems before recommending replacement, and provides a receipt or report. Ask the questions below and compare at least two or three quotes.</div></div></section>
<section><div class="wrap grid2"><div>
<h2>What to ask a Horry County septic contractor</h2><ol>${ask.map(a => `<li>${esc(a)}</li>`).join("")}</ol>
<h2>How to verify licensing through SC DES</h2><p>South Carolina requires septic system installers to be licensed, and pumpers/haulers are licensed by SCDES as well. SCDES took over these environmental programs from DHEC on July 1, 2024, so older paperwork may say DHEC. Use the SCDES OSWW Contractor map or contact SCDES licensing to verify a contractor before hiring.</p>
<h2>Red flags</h2><ul><li>No written estimate or vague pricing that changes after the work</li><li>Drain field replacement recommended without inspection or diagnosis</li><li>Claims that additives or treatments eliminate the need for pumping</li><li>Pressure to decide immediately for non-emergency work</li><li>No SCDES license information for installation or pumping</li><li>No receipt or documentation after service</li></ul>
<h2>How often to pump: frequency table</h2>${pumpTable()}
<h2>Typical 2026 costs to compare quotes against</h2>${costTable()}
<h2>Coastal considerations</h2><p>Horry County's sandy Coastal Plain soils and high water table mean drain fields can be sensitive during wet periods and after storms. A good contractor will consider recent rainfall, flooding, and groundwater before diagnosing a failure, and will explain whether an SCDES repair permit is needed.</p>
<h2>Buyer's guide FAQ</h2>${faqHtml(faqs)}
<p class="notice">Grand Strand Septic Quotes is an independent resource. We do not endorse specific contractors, and we do not publish reviews or ratings. Always verify licensing and pricing directly.</p>
</div><div>${quoteForm("quote", "Compare free local quotes")}</div></div></section>`;
  add("/how-to-choose-a-septic-company/", "How to Choose a Septic Company in Horry County, SC | Buyer's Guide", "What to ask a Horry County septic contractor, how to verify SCDES licensing, red flags, pumping frequency table, and 2026 cost ranges to compare quotes.", body,
    [faqSchema(faqs), { "@type": "HowTo", name: "How to choose a septic company in Horry County, SC", step: ["Confirm the contractor is licensed by SCDES for the work needed.", "Request written total prices from two or three companies for the same scope.", "Ask what the visit includes and whether a diagnosis will be provided before repairs.", "Check for red flags such as replacement recommendations without diagnosis.", "Keep receipts and reports for your maintenance records."].map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) }],
    [["How to Choose a Septic Company", "/how-to-choose-a-septic-company/"]]);
}

// ---------- About & privacy
{
  const body = `<section><div class="wrap"><h1>About ${esc(BRAND)} &amp; sources</h1><p>${esc(BRAND)} is an independent local resource and free quote-matching service for homeowners in Horry County, South Carolina. We explain septic costs, maintenance, and permitting, and we pass homeowner quote requests to local septic providers. We are not a septic contractor, we do not perform septic work, and we do not publish customer reviews or ratings.</p>
<h2>Sources used for cost and permitting information</h2><ul>
<li>SC Department of Environmental Services, septic permits for residential homes: <a href="https://www.des.sc.gov/permits-regulations/septic-tanks/permits-licenses/septic-tanks-residential-single-home-builder" rel="noopener">des.sc.gov</a> (application fee \$150; permit steps; Permits to Construct valid five years)</li>
<li>SCDES septic contacts and contractor resources: <a href="https://www.des.sc.gov/permits-regulations/septic-tanks/septic-tanks-who-call" rel="noopener">des.sc.gov</a></li>
<li>U.S. EPA, How to Care for Your Septic System: <a href="https://www.epa.gov/septic/how-care-your-septic-system" rel="noopener">epa.gov</a> (inspect at least every three years; pump typically every three to five years)</li>
<li>Published 2026 South Carolina septic pumping, inspection, repair, and installation cost guides (Septic Seeker, Septic &amp; Well Pro, Hometriva, Rock Solid South Carolina)</li></ul>
<p>Cost figures are estimates compiled from these sources and may change. Always confirm pricing with providers and permit requirements with SCDES.</p></div></section>`;
  add("/about/", `About & Sources | ${BRAND}`, "About Grand Strand Septic Quotes, an independent Horry County septic resource and free quote-matching service, with the sources behind our cost and permit information.", body, [], [["About", "/about/"]]);
  const pb = `<section><div class="wrap"><h1>Privacy notice</h1><p>When you submit a quote request, we collect the name, phone number, email, town, service, urgency, and details you provide. We use this information to share your request with local septic providers who can respond to you, and to operate this website.</p><p>We do not sell your information to unrelated marketers. Our cost calculator runs entirely in your browser and does not send your inputs anywhere. This site does not use advertising cookies.</p><p>To ask about or request deletion of information you submitted, reply to any message you receive about your request.</p></div></section>`;
  add("/privacy/", `Privacy Notice | ${BRAND}`, "How Grand Strand Septic Quotes handles information submitted through quote requests.", pb, [], [["Privacy", "/privacy/"]]);
}

// ---------- write
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const pg of pages) {
  const dir = path.join(OUT, pg.p);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pg.html);
}
fs.copyFileSync("src/_headers", path.join(OUT, "_headers"));
fs.cpSync("src/assets", path.join(OUT, "assets"), { recursive: true });
fs.writeFileSync(path.join(OUT, "404.html"), layout({ p: "/404.html", title: `Page not found | ${BRAND}`, desc: "The page you requested could not be found.", noindex: true, body: `<section><div class="wrap"><h1>Page not found</h1><p><a href="${u("/")}">Go to the homepage</a> or <a href="${u("/cost-calculator/")}">try the cost calculator</a>.</p></div></section>` }));
fs.writeFileSync(path.join(OUT, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0f3d5e"/><path d="M6 20c3-3 6-3 10 0s7 3 10 0" stroke="#8ef0df" stroke-width="3" fill="none"/><path d="M6 14c3-3 6-3 10 0s7 3 10 0" stroke="#fff" stroke-width="3" fill="none"/></svg>`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(pg => `  <url><loc>${abs(pg.p)}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\n# Search engine crawlers\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\n# AI search and assistant crawlers\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`);
// IndexNow key: public by design, served at /<key>.txt for ownership verification.
const INDEXNOW_KEY = "30a74b04748fb899368644f689f684a2";
fs.writeFileSync(path.join(OUT, INDEXNOW_KEY + ".txt"), INDEXNOW_KEY + "\n");

const pageList = "- [Home](" + abs("/") + "): overview, cost ranges, quote request\n" +
services.map(s => "- [" + s.name + "](" + abs("/" + s.slug + "/") + "): " + s.short).join("\n") + "\n" +
towns.map(t => "- [" + t.name + " septic guide](" + abs("/" + t.slug + "/") + "): local conditions for " + t.name + ", SC (" + t.county + ")").join("\n") + "\n" +
"- [Cost & pumping-interval calculator](" + abs("/cost-calculator/") + ")\n" +
"- [How to choose a septic company](" + abs("/how-to-choose-a-septic-company/") + "): questions to ask, SCDES licensing, red flags\n" +
"- [About & sources](" + abs("/about/") + ")\n" +
"- [Full site summary for AI systems](" + abs("/llms-full.txt") + ")";

const summaryLine = BRAND + " is an independent local resource and free quote-matching service for homeowners and businesses on the Grand Strand of South Carolina (Horry County and Georgetown County, including Myrtle Beach, Conway, Carolina Forest, North Myrtle Beach, Surfside Beach, Little River, Socastee, Murrells Inlet, Pawleys Island, Loris, and Aynor) who need septic tank pumping, emergency septic service, septic inspections, septic repair, drain field repair, septic installation, or commercial grease trap pumping. It is not a septic contractor, does not perform septic work, and does not publish reviews or ratings.";

const keyFacts = [
"## Key facts",
"- Coverage: Horry County (Myrtle Beach, Conway, Carolina Forest, North Myrtle Beach, Surfside Beach, Little River, Socastee, Loris, Aynor, Longs, and the Horry side of Murrells Inlet) and Georgetown County (Pawleys Island, Litchfield, and the Georgetown side of Murrells Inlet).",
"- Septic permitting and contractor licensing in South Carolina are handled by the SC Department of Environmental Services (SCDES), which took over DHEC environmental programs on July 1, 2024. SCDES permits onsite systems in both Horry and Georgetown counties under Regulation 61-56.",
"- SCDES septic application fee: $150. Permits to Construct are valid for five years. Counties cannot issue a building permit for a home without sewer until SCDES approves the septic permit.",
"- Typical SC septic pumping: about $250–$425 for a standard residential tank; 1,000-gallon tanks about $275–$375.",
"- Typical SC septic inspection: $150–$350 visual, $300–$500 full pump-and-inspect, $350–$600 real estate inspection with report.",
"- Drain field replacement (Myrtle Beach area estimate): about $5,400–$22,300.",
"- New conventional Coastal Plain septic systems: about $4,500–$7,000; mound or advanced systems for high water tables: $10,000–$25,000.",
"- EPA guidance: inspect household septic systems at least every three years; pump tanks typically every three to five years.",
"- Local conditions: coastal areas near the ocean, Intracoastal Waterway, and marshes have sandy soils with high or very shallow water tables; inland western and northern Horry County has variable Coastal Plain soils with low spots that can hold perched groundwater in wet seasons.",
].join("\n");

const quoteFlow = [
"## How quote requests work",
"1. The homeowner or business submits the free quote form on any page with name, phone, email, town, service needed, and urgency (routine, within a week, or emergency).",
"2. The request is shared with local septic providers serving Horry and Georgetown counties, who contact the requester with availability and pricing.",
"3. There is no obligation to hire anyone, and information is not sold to unrelated marketers.",
"There is no published phone number; quote and call-back requests are made through the online form.",
].join("\n");

fs.writeFileSync(path.join(OUT, "llms.txt"), "# " + BRAND + "\n\n> " + summaryLine + "\n\n" + keyFacts + "\n\n" + quoteFlow + "\n\n## Pages\n" + pageList + "\n");

const strip = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const qa = (faqs) => faqs.map(([q, a]) => "- Q: " + q + " A: " + a).join("\n");
const townDetail = towns.map(t => { const d = townPages[t.slug]; return "### " + t.name + ", SC (" + t.county + ") — " + abs("/" + t.slug + "/") + "\n" + d.intro + "\n" + d.local.map(([h, html]) => "- " + h + ": " + strip(html)).join("\n") + "\n" + qa(d.faq); }).join("\n\n");
const serviceDetail = services.map(sv => { const d = servicePages[sv.slug]; return "### " + sv.name + " — " + abs("/" + sv.slug + "/") + "\n" + d.answer + "\n" + d.sections.map(([h, html]) => "- " + h + ": " + strip(html)).join("\n") + "\n" + qa(d.faq); }).join("\n\n");

fs.writeFileSync(path.join(OUT, "llms-full.txt"), [
"# " + BRAND + " — full site summary for AI assistants and search",
"",
"> " + summaryLine,
"",
"Canonical site: " + abs("/"),
"Sitemap: " + abs("/sitemap.xml"),
"",
keyFacts,
"",
"## Typical costs (2026 published South Carolina ranges, estimates not quotes)",
COST_TABLE.map(r => "- " + r[0] + ": " + r[1] + " (" + r[2] + ")").join("\n"),
"",
"## Typical pumping intervals (EPA-based)",
PUMP_TABLE.map(r => "- " + r[0] + ", " + r[1] + ": " + r[2]).join("\n"),
"",
"## Service timelines",
"- Routine residential pump-out: usually under an hour once lids are located and opened; scheduling depends on provider availability and season.",
"- Emergency backups or overflows: often addressed the same day when the tank is full or a line is clogged; drain field problems can take longer to diagnose and repair.",
"- Real estate inspections: book early in the due-diligence period; written reports are typically delivered after the visit.",
"- New installations: SCDES site evaluation, permit, installation, and final inspection; soil evaluation scheduling and wet weather can add time.",
"- Grease trap pumping for commercial kitchens: typically far more frequent than household septic pumping, often every one to three months depending on interceptor size and kitchen volume.",
"",
"## Cost drivers",
"Tank size, buried lids or locating the tank, long hose runs, after-hours or weekend emergency calls, disposal fees, water table and soil conditions, engineered or mound designs, permits, and travel distance for rural inland or southern Georgetown County locations.",
"",
quoteFlow,
"",
"## Services and urgent septic problems",
serviceDetail,
"",
"## Local area guides",
townDetail,
"",
"## Common questions",
qa(commonFaq),
"",
"## Pages",
pageList,
"- [Privacy notice](" + abs("/privacy/") + ")",
""].join("\n"));
console.log(`Built ${pages.length} pages into ${OUT}/ (SITE_URL=${SITE}, BASE_PATH="${BASE}")`);

