#!/usr/bin/env node
/**
 * Link check for the JadoeFromTheTrap site.
 *
 * Usage:
 *   node scripts/check-links.mjs [baseUrl]
 *
 * Defaults to http://localhost:3000. It reads /sitemap.xml, opens every route,
 * checks the HTTP status, then collects every external <a href>, <img src> and
 * <iframe src> from the rendered HTML and checks that each one resolves.
 * Exit code 0 only when every route and every external URL passes.
 */

const base = (process.argv[2] || process.env.CHECK_BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const CONCURRENCY = 8;
const TIMEOUT_MS = 25000;

/** Hosts that reject automated requests but resolve in a browser. */
const ALLOWED_BLOCKED = [
  { host: "beatport.com", statuses: [403, 429] },
  { host: "instagram.com", statuses: [429] },
  { host: "music.amazon.com", statuses: [429] },
  // Threads rate-limits scripted requests. Shazam answers automated requests
  // from data-centre addresses with 405. Both pages load in a browser.
  { host: "threads.com", statuses: [429] },
  { host: "threads.net", statuses: [429] },
  { host: "shazam.com", statuses: [403, 405, 429] },
];

function isAllowedBlocked(url, status) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return ALLOWED_BLOCKED.some((a) => (host === a.host || host.endsWith(`.${a.host}`)) && a.statuses.includes(status));
  } catch {
    return false;
  }
}

async function fetchWithTimeout(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { redirect: "follow", signal: ctrl.signal, ...opts });
  } finally {
    clearTimeout(timer);
  }
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  console.log(`Link check against ${base}`);
  const sitemapRes = await fetchWithTimeout(`${base}/sitemap.xml`);
  if (!sitemapRes.ok) throw new Error(`sitemap.xml returned ${sitemapRes.status}`);
  const sitemapXml = await sitemapRes.text();
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length === 0) throw new Error("No URLs found in sitemap.xml");

  const routes = locs.map((loc) => {
    const u = new URL(loc);
    return u.pathname + u.search;
  });
  if (!routes.includes("/")) routes.unshift("/");

  const external = new Map(); // url -> Set(routes)
  const internal = new Set(); // internal paths linked from pages
  const routeFailures = [];

  const routeResults = await mapLimit(routes, CONCURRENCY, async (route) => {
    try {
      const res = await fetchWithTimeout(`${base}${route}`, { headers: { "User-Agent": UA } });
      const html = await res.text();
      if (res.status !== 200) return { route, status: res.status, html: "" };
      // Collect external links and assets.
      const urls = [
        ...[...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]),
        ...[...html.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
        ...[...html.matchAll(/<iframe\b[^>]*src="([^"]+)"/g)].map((m) => m[1]),
      ];
      for (const raw of urls) {
        const url = raw.replace(/&amp;/g, "&");
        if (url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/_next/")) {
          const clean = url.split("#")[0];
          if (clean && clean !== "/") internal.add(clean);
          continue;
        }
        if (!/^https?:\/\//.test(url)) continue;
        if (new URL(url).origin === new URL(base).origin) continue;
        if (!external.has(url)) external.set(url, new Set());
        external.get(url).add(route);
      }
      return { route, status: res.status, html };
    } catch (err) {
      return { route, status: 0, error: String(err), html: "" };
    }
  });

  for (const r of routeResults) {
    if (r.status !== 200) routeFailures.push(`${r.route} → ${r.status || r.error}`);
  }
  console.log(`Routes checked: ${routes.length}, failures: ${routeFailures.length}`);

  // Also check the machine routes that are not in the sitemap.
  for (const path of ["/robots.txt", "/opengraph-image", "/api/health", "/this-route-does-not-exist"]) {
    try {
      const res = await fetchWithTimeout(`${base}${path}`, { headers: { "User-Agent": UA } });
      const expected = path === "/this-route-does-not-exist" ? 404 : 200;
      if (res.status !== expected) routeFailures.push(`${path} → ${res.status} (expected ${expected})`);
    } catch (err) {
      routeFailures.push(`${path} → ${String(err)}`);
    }
  }

  const internalList = [...internal].filter((p) => !routes.includes(p) && !p.startsWith("/api/"));
  console.log(`Internal links to verify (not already sitemap routes): ${internalList.length}`);
  await mapLimit(internalList, CONCURRENCY, async (path) => {
    try {
      const res = await fetchWithTimeout(`${base}${path}`, { headers: { "User-Agent": UA } });
      if (res.status !== 200) routeFailures.push(`internal link ${path} → ${res.status}`);
    } catch (err) {
      routeFailures.push(`internal link ${path} → ${String(err)}`);
    }
  });

  const externalList = [...external.keys()];
  console.log(`External URLs found in rendered HTML: ${externalList.length}`);

  const externalFailures = [];
  const externalNotes = [];
  await mapLimit(externalList, CONCURRENCY, async (url) => {
    if (url.includes("youtube-nocookie.com/embed/")) return; // verified by the embed test
    let res;
    try {
      res = await fetchWithTimeout(url, { headers: { "User-Agent": UA, Accept: "text/html,image/*,*/*" } });
    } catch (err) {
      externalFailures.push(`${url} → ${String(err)} (on ${[...external.get(url)].join(", ")})`);
      return;
    }
    if (res.ok) return;
    if (isAllowedBlocked(url, res.status)) {
      externalNotes.push(`${url} → ${res.status} (bot protection; opens in a browser)`);
      return;
    }
    externalFailures.push(`${url} → ${res.status} (on ${[...external.get(url)].slice(0, 3).join(", ")})`);
  });

  for (const n of externalNotes) console.log(`  note: ${n}`);
  if (externalFailures.length) {
    console.error(`\nExternal failures (${externalFailures.length}):`);
    for (const f of externalFailures) console.error(`  ✗ ${f}`);
  }
  if (routeFailures.length) {
    console.error(`\nRoute failures (${routeFailures.length}):`);
    for (const f of routeFailures) console.error(`  ✗ ${f}`);
  }
  console.log(`\nResult: routes ok ${routes.length - routeResults.filter((r) => r.status !== 200).length}/${routes.length}, external ok ${externalList.length - externalFailures.length}/${externalList.length}`);
  if (routeFailures.length || externalFailures.length) process.exit(1);
}

main().catch((err) => {
  console.error("Link check failed:", err);
  process.exit(1);
});
