#!/usr/bin/env node
// Submit every URL in the live sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver, etc.).
// Usage: node scripts/ping-indexnow.mjs [sitemapUrl]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "grandstrandseptic.com";
const sitemapUrl = process.argv[2] || "https://" + HOST + "/sitemap.xml";

const keyFile = fs.readdirSync(path.join(root, "dist")).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.error("No 32-char hex IndexNow key file found in dist/. Run npm run build first."); process.exit(1); }
const key = keyFile.replace(/\.txt$/, "");

const res = await fetch(sitemapUrl, { headers: { "User-Agent": "grandstrandseptic-indexnow/1.0" } });
if (!res.ok) { console.error("Failed to fetch sitemap: HTTP " + res.status); process.exit(1); }
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim()).filter(u => new URL(u).host === HOST);
console.log("Submitting " + urlList.length + " URLs from " + sitemapUrl);

const ping = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: "https://" + HOST + "/" + key + ".txt", urlList }),
});
const body = await ping.text();
console.log("IndexNow HTTP " + ping.status + " " + ping.statusText + (body ? " — " + body.slice(0, 300) : ""));
process.exit(ping.status === 200 || ping.status === 202 ? 0 : 1);
