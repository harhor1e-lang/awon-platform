import { readFileSync } from "node:fs";
import { join } from "node:path";

const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
const serviceWorker = readFileSync(join(process.cwd(), "sw.js"), "utf8");
const fail = [];
const provinceStart = html.indexOf("const provinces=[", html.indexOf("// دليل المحافظات والمؤسسات العراقية"));
const provinceEnd = html.indexOf("\n ];", provinceStart);
if (provinceStart < 0 || provinceEnd < 0) {
  fail.push("Could not locate the canonical province data array.");
} else {
  const rows = [...html.slice(provinceStart, provinceEnd).matchAll(
    /\["([^"]+)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"/g
  )].map((m) => ({ name: m[1], official: m[4], landmark: m[5], image: m[6] }));
  const names = new Set(rows.map((p) => p.name));
  if (rows.length !== 19 || names.size !== 19) fail.push(`Expected 19 unique governorates; found ${rows.length} rows / ${names.size} unique.`);
  for (const p of rows) {
    if (!/^https?:\/\//.test(p.official)) fail.push(`Missing official link for governorate: ${p.name}`);
    if (!/^https?:\/\//.test(p.image)) fail.push(`Missing image URL for governorate: ${p.name}`);
    if (!p.landmark.trim()) fail.push(`Missing landmark label for governorate: ${p.name}`);
  }
}
if (!html.includes("محافظات العراق الـ19") && !html.includes("محافظات العراق التسع عشرة")) {
  fail.push("The homepage does not state the current 19-governorate count.");
}
if (/محافظات العراق (?:الثماني عشرة|الـ18)/.test(html)) {
  fail.push("A stale 18-governorate label remains.");
}
if (html.includes("ابدأ رحلتك") || html.includes('id="awonIntroEnter"')) {
  fail.push("The intro CTA was reintroduced, against the agreed design.");
}
const institutionStart = html.indexOf("const institutions=[");
const institutionEnd = html.indexOf("\n];", institutionStart);
if (institutionStart < 0 || institutionEnd < 0) {
  fail.push("Could not locate the institutions directory data.");
} else {
  const section = html.slice(institutionStart, institutionEnd);
  const entries = [...section.matchAll(/\{n:"([^"]+)"/g)].map((m) => m[1]);
  const emptyOfficial = [...section.matchAll(/\{n:"([^"]+)"[\s\S]*?u:""/g)].map((m) => m[1]);
  if (entries.length < 100) fail.push(`Institutions directory unexpectedly small: ${entries.length} entries.`);
  if (new Set(entries).size !== entries.length) fail.push("Duplicate institution names found in the canonical directory.");
  if (emptyOfficial.length) fail.push("Institutions with empty official URLs: " + emptyOfficial.join(", "));
}
const cacheVersion = serviceWorker.match(/CACHE_NAME\s*=\s*[\'"]awon-shell-v(\d+)[\'"]/);
if (!cacheVersion || Number(cacheVersion[1]) < 68) {
  fail.push("PWA cache version was not refreshed; stale installed-site files may persist.");
}
if (!html.includes(\'class="province-photo"\') || !html.includes("photo.src=p[5]") || !html.includes("photo-unavailable")) {
  fail.push("Governorate photo rendering or its fallback is missing.");
}
if (!html.includes("const activeCategoryServices=") || !html.includes("const additions={")) {
  fail.push("Core service catalogs are missing.");
}
if (fail.length) {
  console.error("Awon content audit FAILED:");
  for (const item of fail) console.error(" - " + item);
  process.exit(1);
}
console.log("Awon content audit passed: 19 governorates, photo rendering/fallback, current PWA cache, intro rule, and institution directory.");
