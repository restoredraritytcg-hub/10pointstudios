// Adds a per-page Content-Security-Policy <meta> to every exported HTML file.
//
// GitHub Pages cannot send response headers, so the policy ships as a meta tag.
// Next.js inlines its bootstrap scripts (self.__next_f.push), so each page gets
// the SHA-256 hashes of its own inline scripts instead of 'unsafe-inline'.
// JSON-LD blocks are data, not script, and are not affected by script-src.
// frame-ancestors, report-uri and sandbox are ignored in meta tags, so they are
// left out; they need a header-capable host (for example Cloudflare).
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, "../out");

const FORM_ORIGIN = "https://formsubmit.co";

// Cloudflare Web Analytics hosts, from the current docs:
// https://developers.cloudflare.com/web-analytics/faq/
// https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/
// https://developers.cloudflare.com/fundamentals/reference/policies-compliances/content-security-policies/
//
// script-src allows the host, not only /beacon.min.js. The FAQ permits that file,
// and a manual snippet may add ?token=. A host source covers both. The token is
// not in this repo, so it is not written into the policy.
// connect-src keeps 'self' for an automatic beacon on a proxied zone
// (https://<site>/cdn-cgi/rum) and adds https://cloudflareinsights.com for a
// manual snippet, which posts to https://cloudflareinsights.com/cdn-cgi/rum.
// This zone is not proxied today, so only a manual snippet can run, and only
// after Scott supplies the site token.
const CF_ANALYTICS_SCRIPT = "https://static.cloudflareinsights.com";
const CF_ANALYTICS_CONNECT = "https://cloudflareinsights.com";

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

const EXECUTABLE = new Set(["", "text/javascript", "application/javascript", "module"]);

function inlineScriptHashes(html) {
  const hashes = new Set();
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(re)) {
    const attrs = match[1];
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*"([^"]*)"/i)?.[1] ?? "").trim().toLowerCase();
    if (!EXECUTABLE.has(type)) continue;
    const digest = createHash("sha256").update(match[2], "utf8").digest("base64");
    hashes.add(`'sha256-${digest}'`);
  }
  return [...hashes];
}

function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${CF_ANALYTICS_SCRIPT} ${hashes.join(" ")}`.trim(),
    // React and the site use inline style attributes (for example --d delays).
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${FORM_ORIGIN} ${CF_ANALYTICS_CONNECT}`,
    `form-action 'self' ${FORM_ORIGIN}`,
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

let count = 0;
for (const file of htmlFiles(outDir)) {
  let html = readFileSync(file, "utf8");
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/gi, "");
  const tag = `<meta http-equiv="Content-Security-Policy" content="${policy(inlineScriptHashes(html))}"/>`;
  const charset = /<meta charSet="utf-8"\/>/i;
  if (!charset.test(html)) {
    console.error(`No <meta charSet> in ${path.relative(outDir, file)}; CSP not added.`);
    process.exit(1);
  }
  html = html.replace(charset, (m) => `${m}${tag}`);
  writeFileSync(file, html);
  count += 1;
}
console.log(`Added CSP meta to ${count} HTML files.`);
