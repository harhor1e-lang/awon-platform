import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url),html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),app=readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../assets/css/main.css',import.meta.url),'utf8'),geo=JSON.parse(readFileSync(new URL('../data/iraq-adm1.geojson',import.meta.url),'utf8'));
test('Boundary attribution is visible and links to geoBoundaries',()=>{assert.match(html,/geoBoundaries/);assert.match(html,/CC BY 4\.0/);assert.match(html,/geoboundaries\.org/)});
test('Homepage has map, news and sources',()=>{for(const id of ['mapSection','newsSection','sources','provincePoints','newsGrid'])assert.ok(html.includes(id))});
test('19 governorates are represented and boundaries are actual GeoJSON',()=>{const names=app.match(/\["[^"]+",-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?,"[^"]+","[^"]+","[^"]+"\]/g)||[];assert.equal(names.length,19);assert.equal(geo.type,'FeatureCollection');assert.equal(geo.features.length,18);});
test('Governorate favorites are validated, displayed and toggleable',()=>{assert.match(app,/function getFavorites\(\)/);assert.match(app,/localStorage\.getItem\("nabdh-favorites"\)/);assert.match(app,/saved\.filter\(name=>name!==p\[0\]\)/);assert.match(app,/محافظة محفوظة/);assert.match(app,/محفوظة — إلغاء الحفظ/);});
test('Geographic polygons are projected and interactive',()=>{assert.ok(app.includes('renderGeoMap'));assert.ok(app.includes('polygonPath'));assert.ok(app.includes('showProvince'));assert.ok(app.includes('nabdh-favorites'));});

test("Anbar landmark has a verified fallback image",()=>{assert.match(app,/Hit%20city%20with%20a%20waterwheel\.jpg/);assert.match(app,/fallbackTried/);});

test('Iraq scenic journey embeds an accessible player, matches the site background and hides source branding',()=>{assert.match(html,/id="iraqJourney"/);assert.match(html,/journeyVideoShell/);assert.match(html,/<iframe[^>]+id="iraqScenicVideo"/);assert.match(html,/youtube-nocookie\.com\/embed/);assert.doesNotMatch(html,/الفيديو ومصدره|commons\.wikimedia/);assert.doesNotMatch(html,/مشهد بعد مشهد|مرّر بهدوء/);assert.match(css,/journey-sticky[^}]*background:var\(--bg\)/);assert.match(css,/journey-video-shell iframe/);assert.match(css,/\.iraq-journey\{[^}]*background:transparent/);assert.match(app,/prefers-reduced-motion/);assert.match(app,/requestAnimationFrame\(update\)/);assert.doesNotMatch(app,/data-video-src/);});
