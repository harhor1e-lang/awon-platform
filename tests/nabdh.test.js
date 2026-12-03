import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const app=readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8');
test('واجهة نبض العراق تحتوي خريطة، أخبار ومصادر',()=>{for(const id of ['mapSection','newsSection','sources','provincePoints','newsGrid'])assert.ok(html.includes(id));});
test('قائمة المحافظات تضم 19 محافظة عراقية',()=>{const matches=app.match(/\["[^"]+",\d+,\d+,"[^"]+","[^"]+"\]/g)||[];assert.equal(matches.length,19);});
test('اختيار المحافظة يدعم الفلترة والحفظ المحلي',()=>{assert.ok(app.includes('showProvince'));assert.ok(app.includes('renderNews'));assert.ok(app.includes('nabdh-favorites'));});
