import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url),html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),app=readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8'),geo=JSON.parse(readFileSync(new URL('../data/iraq-adm1.geojson',import.meta.url),'utf8'));
test('Homepage has map, news and sources',()=>{for(const id of ['mapSection','newsSection','sources','provincePoints','newsGrid'])assert.ok(html.includes(id))});
test('19 governorates are represented and boundaries are actual GeoJSON',()=>{const names=app.match(/\["[^"]+",-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?,"[^"]+","[^"]+","[^"]+"\]/g)||[];assert.equal(names.length,19);assert.equal(geo.type,'FeatureCollection');assert.equal(geo.features.length,18);});
test('Geographic polygons are projected and interactive',()=>{assert.ok(app.includes('renderGeoMap'));assert.ok(app.includes('polygonPath'));assert.ok(app.includes('showProvince'));assert.ok(app.includes('nabdh-favorites'));});
