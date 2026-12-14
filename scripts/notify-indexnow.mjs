// Run after production deployment, e.g. node scripts/notify-indexnow.mjs / /services
// Only explicitly selected, live canonical URLs from this public sitemap are sent.
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

const site = "https://www.favhair.co.kr";
const paths = [...new Set(process.argv.slice(2))];
assert(paths.length, "Pass the paths updated in this release");
const dir = new URL("../public/", import.meta.url);
const files = (await readdir(dir)).filter(f => /^[a-f0-9]{32}\.txt$/.test(f));
assert.equal(files.length, 1);
const key = files[0].slice(0, -4);
assert.equal((await readFile(new URL(files[0], dir), "utf8")).trim(), key);
const keyLocation = site + "/" + files[0];
async function get(url) {
  const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, url);
  return res.text();
}
assert.equal((await get(keyLocation)).trim(), key, "IndexNow verification file is not live");
const sitemap = await get(site + "/sitemap.xml");
const urlList = paths.map(path => {
  assert(/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path));
  const url = site + path;
  assert(sitemap.includes("<loc>" + url + "</loc>"), url);
  return url;
});
await Promise.all(urlList.map(async url => {
  const html = await get(url);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  assert(canonical && new URL(canonical).href === url, url);
}));
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", redirect: "error", signal: AbortSignal.timeout(25000),
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
});
console.log("IndexNow HTTP", response.status, paths, (await response.text()).slice(0, 300));
assert([200, 202].includes(response.status));
