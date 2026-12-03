import { existsSync, readFileSync } from 'node:fs';
import { provinces, institutions, activeCategoryServices, additions } from '../assets/js/data/catalog.js';
const errors=[];
const check=(ok,msg)=>{if(!ok)errors.push(msg)};
check(provinces.length===19,'Expected 19 governorates; found '+provinces.length);
check(new Set(provinces.map(p=>p[0])).size===19,'Governorate names must be unique');
for(const p of provinces){check((p[3]||'').startsWith('https://')||(p[3]||'').startsWith('http://'),'Missing official link: '+p[0]);check((p[5]||'').startsWith('https://')||(p[5]||'').startsWith('http://'),'Missing image: '+p[0]);check(Boolean(p[4]),'Missing landmark: '+p[0]);}
check(institutions.length>=100,'Institution directory unexpectedly small: '+institutions.length);
check(new Set(institutions.map(x=>x.n)).size===institutions.length,'Duplicate institution names');
for(const x of institutions)check((x.u||'').startsWith('https://')||(x.u||'').startsWith('http://'),'Institution missing URL: '+x.n);
const count=[...Object.values(activeCategoryServices),...Object.values(additions).map(x=>x.services||[])].reduce((n,a)=>n+a.length,0);
check(count>100,'Service catalog unexpectedly small: '+count);
for(const path of ['index.html','assets/css/main.css','assets/js/app.js','assets/js/data/catalog.js','assets/js/data/navigation-history.js','assets/js/data/tool-utils.js','manifest.webmanifest','sw.js','icon.svg'])check(existsSync(new URL('../'+path,import.meta.url)),'Missing file: '+path);
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
check(html.includes('محافظات العراق الـ19'),'Governorate section missing');
check(!html.includes('ابدأ رحلتك'),'Intro CTA must not return');
if(errors.length){console.error('Awon validation FAILED:');for(const e of errors)console.error(' - '+e);process.exit(1)}
console.log('Awon validation passed: 19 governorates, '+institutions.length+' institutions, '+count+' catalog records.');
