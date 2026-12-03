import { existsSync, readFileSync } from 'node:fs';
import { provinces, institutions, activeCategoryServices, additions } from '../assets/js/data/catalog.js';

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};
const isHttpUrl = value => typeof value === 'string' && (value.startsWith('https://') || value.startsWith('http://'));

check(provinces.length === 19, 'Expected 19 governorates; found ' + provinces.length);
check(new Set(provinces.map(item => item[0])).size === 19, 'Governorate names must be unique');
for (const province of provinces) {
  check(isHttpUrl(province[3]), 'Missing official link: ' + province[0]);
  check(isHttpUrl(province[5]), 'Missing image: ' + province[0]);
  check(isHttpUrl(province[6]), 'Missing image source: ' + province[0]);
  check(Boolean(province[4]), 'Missing landmark: ' + province[0]);
}

check(institutions.length >= 100, 'Institution directory unexpectedly small: ' + institutions.length);
check(new Set(institutions.map(item => item.n)).size === institutions.length, 'Duplicate institution names');
for (const institution of institutions) {
  check(isHttpUrl(institution.u), 'Institution missing URL: ' + institution.n);
}

const serviceLists = [
  ...Object.values(activeCategoryServices),
  ...Object.values(additions).map(category => category.services || [])
];
const services = serviceLists.flat();
const count = services.length;
const uniqueTitles = new Set(services.map(service => service.title).filter(Boolean)).size;
const allowedActions = new Set(['info', 'directory', 'tools', 'provinces', 'citizen']);
const allowedToolTargets = new Set(['textInput', 'makeCV', 'quickNote', 'addCheck', 'calcBudget', 'calcPercent', 'convertImage', 'addTask']);

for (const service of services) {
  check(Boolean(service.title && String(service.title).trim()), 'Service with empty title found');
  if (service.phone) {
    check(/^\\+?[0-9]{2,6}$/.test(String(service.phone)), 'Invalid phone contact: ' + service.title);
  }
  if (service.url) {
    check(isHttpUrl(service.url), 'Invalid service URL: ' + service.title);
  } else {
    check(allowedActions.has(service.action), 'Service has no supported destination: ' + service.title);
  }
  if (service.action === 'tools' && service.target) {
    check(allowedToolTargets.has(service.target), 'Unknown tool target: ' + service.target);
  }
}

check(count > 100, 'Service catalog unexpectedly small: ' + count);
for (const path of [
  'index.html',
  'assets/css/main.css',
  'assets/js/app.js',
  'assets/js/data/catalog.js',
  'assets/js/data/navigation-history.js',
  'assets/js/data/tool-utils.js',
  'manifest.webmanifest',
  'sw.js',
  'icon.svg'
]) {
  check(existsSync(new URL('../' + path, import.meta.url)), 'Missing file: ' + path);
}

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
check(html.includes('محافظات العراق الـ19'), 'Governorate section missing');
check(!html.includes('ابدأ رحلتك'), 'Intro CTA must not return');
check(html.includes('assets/js/app.js'), 'Application entry module missing');

if (errors.length) {
  console.error('Awon validation FAILED:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Awon validation passed: ' + provinces.length + ' governorates, ' +
  institutions.length + ' institutions, ' + count + ' service records, ' +
  uniqueTitles + ' unique service titles.');
