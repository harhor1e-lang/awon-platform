import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {GUIDE_ROUTES,normalizeArabic,rankGuides} from '../assets/js/ask-nabdh.js';
import {filterHotlineRecords,getHotlinePage,HOTLINE_BATCH_SIZE} from '../assets/js/hotlines.js';
import {filterMarketStores,normalizeMarketText} from '../assets/js/iraq-market.js';
const root=new URL('../',import.meta.url),html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),app=readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../assets/css/main.css',import.meta.url),'utf8'),sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8'),geo=JSON.parse(readFileSync(new URL('../data/iraq-adm1.geojson',import.meta.url),'utf8'));
test('Boundary attribution is visible and links to geoBoundaries',()=>{assert.match(html,/geoBoundaries/);assert.match(html,/CC BY 4\.0/);assert.match(html,/geoboundaries\.org/)});
test('Homepage has map, news and sources',()=>{for(const id of ['mapSection','newsSection','sources','provincePoints','newsGrid'])assert.ok(html.includes(id))});
test('Empty governorate panel displays the Iraq map instead of the letter placeholder',()=>{assert.match(html,/<img class="mini-map-mark" src=".\/icon.svg" alt="خريطة العراق مقسمة حسب المحافظات"/);assert.match(html,/<h3>العراق يبدأ من محافظتك<\/h3>/);assert.doesNotMatch(html,/<span class="mini-mark">ن<\/span>/);assert.match(css,/\.mini-map-mark\{[^}]*object-fit:contain/);});
test("Babylon map marker uses Hilla coordinates rather than overlapping Karbala",()=>{assert.match(app,/\["بابل",32\.4721,44\.4317,"الحلة","آثار بابل","IQ-BB"\]/);assert.doesNotMatch(app,/\["بابل",32\.6161,44\.0253/);});
test('19 governorates are represented and boundaries are actual GeoJSON',()=>{const names=app.match(/\["[^"]+",-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?,"[^"]+","[^"]+","[^"]+"\]/g)||[];assert.equal(names.length,19);assert.equal(geo.type,'FeatureCollection');assert.equal(geo.features.length,18);});
test('Governorate favorites are validated, displayed and toggleable',()=>{assert.match(app,/function getFavorites\(\)/);assert.match(app,/localStorage\.getItem\("nabdh-favorites"\)/);assert.match(app,/saved\.filter\(name=>name!==p\[0\]\)/);assert.match(app,/محافظة محفوظة/);assert.match(app,/محفوظة — إلغاء الحفظ/);});
test('Geographic polygons are projected and interactive',()=>{assert.ok(app.includes('renderGeoMap'));assert.ok(app.includes('polygonPath'));assert.ok(app.includes('showProvince'));assert.ok(app.includes('nabdh-favorites'));});

test("Anbar landmark has a verified fallback image",()=>{assert.match(app,/Hit%20city%20with%20a%20waterwheel\.jpg/);assert.match(app,/fallbackTried/);});

test("Iraq scenic videos pause when the chapter leaves view or the browser tab is hidden",()=>{assert.match(app,/IntersectionObserver/);assert.match(app,/rootMargin:"120px 0px"/);assert.match(app,/document\.hidden/);assert.match(app,/visibilitychange/);assert.match(app,/function stop\(\)/);assert.match(app,/layers\.forEach\(v=>v\.pause\(\)\)/);assert.match(app,/preload="none"/);assert.match(app,/if\(!canRun\(\)\)return/);});
test('Iraq journey expansion uses native view timelines without a JavaScript scroll loop',()=>{assert.match(css,/view-timeline-name:--iraq-journey/);assert.match(css,/animation-timeline:--iraq-journey/);assert.match(css,/iraq-journey-expand/);assert.match(css,/prefers-reduced-motion:reduce/);assert.doesNotMatch(app,/journey-scale|Scroll expansion only|getBoundingClientRect\(\).*requestAnimationFrame/);assert.doesNotMatch(app,/addEventListener\("scroll",schedule/);});
test('Iraq scenic journey uses a native licensed player without YouTube branding',()=>{assert.match(html,/id="iraqJourney"/);assert.match(html,/journeyVideoShell/);assert.match(html,/<video[^>]+id="iraqScenicVideo"/);assert.match(html,/pexels\.com\/download\/video\/36225216/);assert.match(html,/pexels\.com\/video\/aerial-view-of-duhok-dam-in-kurdistan-36225216/);assert.match(app,/pexels\.com\/download\/video\/26953477/);assert.match(app,/iraqi-marshes-26953477/);assert.match(app,/addEventListener\("ended"/);assert.doesNotMatch(html,/youtube-nocookie\.com\/embed/);assert.doesNotMatch(html,/الفيديو ومصدره|commons\.wikimedia/);assert.match(css,/journey-sticky[^}]*background:var\(--bg\)/);assert.match(css,/journey-video-shell \.journey-video/);assert.match(css,/object-fit:cover/);assert.match(css,/pointer-events:none/);assert.match(css,/\.iraq-journey\{[^}]*background:transparent/);assert.match(app,/prefers-reduced-motion/);assert.match(css,/animation-timeline:--iraq-journey/);});
test('Every permanent interactive app control has a matching HTML element',()=>{const required=['menuBtn','nav','iraqJourney','journeyVideoShell','iraqScenicVideo','mapSection','iraqMap','provincePoints','provincePanel','provinceQuick','newsSection','newsSearch','newsProvince','newsChips','newsGrid','sources','sourceGrid','toast'];for(const id of required)assert.match(html,new RegExp("id=[\"']"+id+"[\"']"),'Missing interactive control #'+id);});

test("Map selections and news filters expose accessible pressed states",()=>{assert.match(app,/aria-pressed/);assert.match(app,/Number\.isInteger\(i\)/);assert.match(html,/aria-live="polite"/);assert.match(html,/data-kind="official" aria-pressed="false"/)});
test("Scenic motion respects reduced-motion and browser data-saving preferences",()=>{assert.match(app,/prefers-reduced-motion: reduce/);assert.match(app,/navigator\.connection&&navigator\.connection\.saveData/);assert.match(app,/journey-static/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(html,/preload="none"/)});
test("Shell cache and asset versions advance together for a safe update",()=>{assert.match(sw,/nabdh-shell-v80/);for(const tool of ['citizen-kit','grade-calculator','house-budget','study-week'])assert.match(sw,new RegExp('tools/'+tool+'\\.html'));assert.match(html,/main\.css\?v=65/);assert.match(html,/app\.js\?v=44/)});

test('Homepage removes the redundant map CTA but keeps essential quick contacts and install actions',()=>{const heroEnd=html.indexOf('</section>',html.indexOf('<section class="hero">'));const mapStart=html.indexOf('<section class="section map-section" id="mapSection">');const goalStart=html.indexOf('<section class="goal-navigator section"');assert.ok(mapStart>heroEnd&&mapStart<goalStart,'Map should follow hero before goal cards');assert.doesNotMatch(html,/افتح خريطة المحافظات/);assert.doesNotMatch(html,/href="\\.\\/tools\\/iraq-navigation\\.html"/);assert.doesNotMatch(html,/href="#mapSection">محافظات العراق/);assert.doesNotMatch(html,/goal-card[^>]*iraq-navigation/);assert.match(html,/href="\\.\\/tools\\/iraq-hotlines\\.html"[^>]*>الأرقام السريعة/);assert.match(html,/id="installAppBtn"/);});
test('Quick hotline action navigates to a dedicated page instead of an in-page section',()=>{const actions=html.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)?.[1]||"";assert.match(actions,/href="\.\/tools\/iraq-hotlines\.html"[^>]*>الأرقام السريعة/);assert.match(html,/href="\.\/tools\/iraq-hotlines\.html">الأرقام السريعة/);assert.doesNotMatch(html,/href="#hotlinesSection"/);});
test('Dedicated quick contacts page includes searchable, categorized data and copy controls',()=>{const page=readFileSync(new URL('../tools/iraq-hotlines.html',import.meta.url),'utf8');assert.match(page,/id="hotlinesSection"/);assert.match(page,/id="hotlineSearch"/);assert.match(page,/id="hotlineFilters"/);assert.match(page,/id="hotlineGrid"/);assert.match(page,/data-hotlines-standalone="true"/);assert.match(readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8'),/iraq-hotlines\.json/);assert.match(readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8'),/navigator\.clipboard\.writeText/);assert.match(sw,/tools\/iraq-hotlines\.html/);const contacts=JSON.parse(readFileSync(new URL('../data/iraq-hotlines.json',import.meta.url),'utf8'));assert.ok(contacts.length>=90);assert.ok(contacts.some(x=>x.category==='banks'));assert.ok(contacts.some(x=>x.category==='emergency'));});

test('Homepage contains no embedded hotline screen; it routes to the dedicated tool page',()=>{assert.doesNotMatch(html,/id="hotlinesSection"/);assert.doesNotMatch(html,/assets\/js\/hotlines\.js/);assert.match(html,/tools\/iraq-hotlines\.html/);});

test('Quick contacts use a standalone page mode and do not depend on modal overlay logic',()=>{const hotline=readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8');const page=readFileSync(new URL('../tools/iraq-hotlines.html',import.meta.url),'utf8');assert.match(page,/data-hotlines-standalone="true"/);assert.match(hotline,/const standalone\s*=\s*document\.body\.dataset\.hotlinesStandalone/);assert.ok(hotline.includes('if (standalone)') && hotline.indexOf('ensureDataLoaded();',hotline.indexOf('if (standalone)')) > hotline.indexOf('if (standalone)'));assert.match(css,/body\.hotlines-standalone \.hotlines-section/);});

test('Hotline cards receive real photo backgrounds matched to the institution/service',()=>{const hotline=readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8');assert.match(hotline,/function hotlinePhoto\(item\)/);assert.match(hotline,/photoMap\.military/);assert.match(hotline,/photoMap\.police/);assert.match(hotline,/hotline-photo/);assert.match(css,/\.hotline-card \.hotline-photo/);assert.match(css,/object-fit:cover/);});

test('Native scroll-driven reveals use view timelines without a JavaScript scroll loop',()=>{assert.match(css,/@supports \(animation-timeline:view\(\)\)/);assert.match(css,/animation-timeline:view\(block\)/);assert.match(css,/animation-range:entry 0% cover 38%/);assert.match(css,/@keyframes nabdh-scroll-reveal/);assert.match(css,/prefers-reduced-motion:reduce/);assert.doesNotMatch(app,/scroll-zoom-focus|scroll-focus-scale|Whole-site scroll focus/);});
test('Hotline photo URL remains a valid Unsplash query URL',()=>{const hotline=readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8');assert.doesNotMatch(hotline,/e8e9auto=format/);assert.match(hotline,/photo-1497435334941-8c899ee9e8e9\?auto=format/);});

test('Scroll motion uses the native CSS engine without duplicate legacy observers',()=>{assert.match(css,/nabdh-scroll-reveal/);assert.match(css,/animation-timeline:view\(block\)/);assert.doesNotMatch(app,/scroll-zoom-focus|scroll-focus-scale/);assert.doesNotMatch(css,/scroll-cinematic|reveal-ready \.reveal-item/);});

test('Standalone quick contacts return to the main page through a real navigation link',()=>{const page=readFileSync(new URL('../tools/iraq-hotlines.html',import.meta.url),'utf8');assert.match(page,/href="\.\.\/index\.html"/);assert.match(page,/رجوع للواجهة/);});

test('Brand identity uses the Iraq map across header, intro and footer',()=>{assert.ok(html.includes('header-iraq-logo')&&html.includes('src="./icon.svg"'));assert.match(html,/id="introScreen"/);assert.match(html,/class="intro-map"/);assert.ok(html.includes('footer-iraq-logo'));assert.match(css,/introProgress 3s linear/);assert.match(html,/nabdh-intro-shown-v1/);assert.match(app,/dataset\.introSkip/);});
test('Arabic site typography uses a consistent Kufi family with a Diwani-style intro title',()=>{assert.match(html,/Aref\+Ruqaa/);assert.match(css,/--font:'Noto Kufi Arabic'/);assert.doesNotMatch(css,/IBM Plex Sans Arabic/);assert.match(css,/Aref Ruqaa/);});

test('Intro logo and title are larger and map has layered motion',()=>{assert.match(css,/introMapFloat/);assert.match(css,/introHalo/);assert.match(css,/clamp\(150px,34vw,224px\)/);assert.match(css,/clamp\(42px,8vw,64px\)/);assert.match(css,/prefers-reduced-motion:reduce/);});
test("Reading progress is driven by the native document scroll timeline",()=>{assert.match(html,/class="reading-progress"/);assert.match(css,/animation-timeline:scroll\(root block\)/);assert.match(css,/reading-progress-fill/);assert.match(css,/prefers-reduced-motion:reduce/);assert.doesNotMatch(app,/reading-progress|scrollY/);});


test('Local navigation reflects the visible section using IntersectionObserver, not scroll handlers',()=>{assert.match(app,/Keep the navigation in sync with the section/);assert.match(app,/new IntersectionObserver/);assert.match(app,/aria-current/);assert.match(css,/#nav a\.nav-current/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(html,/main\.css\?v=65/);assert.match(html,/app\.js\?v=44/);assert.match(sw,/nabdh-shell-v80/);});

test('Main site adapts navigation, layout grids, touch targets and landscape-safe layouts across devices',()=>{assert.match(css,/@media\(max-width:1080px\)/);assert.match(css,/@media\(max-width:820px\)/);assert.match(css,/@media\(max-width:380px\)/);assert.match(css,/max-height:520px/);assert.match(css,/env\(safe-area-inset-bottom\)/);assert.match(css,/pointer:coarse/);assert.match(html,/main\.css\?v=65/);assert.match(sw,/nabdh-shell-v80/);});
test('Every standalone tool page keeps a mobile viewport and has narrow-screen layout rules',()=>{for(const path of ['tools/citizen-kit.html','tools/grade-calculator.html','tools/house-budget.html','tools/study-week.html','tools/iraq-navigation.html','tools/ask-nabdh.html']){const page=readFileSync(new URL('../'+path,import.meta.url),'utf8');assert.match(page,/name="viewport"/,path+' viewport');assert.match(page,/@media\(max-width:/,path+' responsive rules');assert.match(page,/min-width:320px/,path+' minimum supported width');}});

test('PWA install action and manifest shortcuts provide install and quick-launch paths',()=>{assert.match(html,/id="installAppBtn"/);assert.match(html,/ثبّت نبض العراق/);const manifest=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));assert.equal(manifest.lang,'ar');assert.equal(manifest.dir,'rtl');assert.equal(manifest.display,'standalone');assert.ok(manifest.shortcuts.some(x=>x.url.includes('#mapSection')));assert.ok(manifest.shortcuts.some(x=>x.url.includes('citizen-kit.html')));assert.match(html,/beforeinstallprompt/);assert.match(html,/appinstalled/);});
test('Mobile performance mode trims decorative blur, SVG filters and infinite ambient animations without removing core motion',()=>{assert.match(css,/@media\(max-width:700px\),\(prefers-reduced-data:reduce\)/);assert.match(css,/backdrop-filter:none/);assert.match(css,/prefers-reduced-motion:no-preference/);assert.match(css,/header-orbit-logo \.logo-orbit/);assert.match(css,/#iraqMap \.province-point \.halo/);assert.match(html,/main\.css\?v=65/);assert.match(sw,/nabdh-shell-v80/);});

test('Standalone tools expose the shared install manifest and register the root offline service worker',()=>{for(const path of ['tools/citizen-kit.html','tools/grade-calculator.html','tools/house-budget.html','tools/study-week.html','tools/iraq-navigation.html']){const page=readFileSync(new URL('../'+path,import.meta.url),'utf8');assert.match(page,/rel="manifest" href="\.\.\/manifest\.webmanifest"/,path+' manifest');assert.match(page,/register\('\.\.\/sw\.js',\{scope:'\.\.\/'\}\)/,path+' service worker');assert.match(page,/rel="icon" href="\.\.\/icon\.svg"/,path+' icon')}});

test('Official institution directory covers Iraq-wide and regional public services with source-verified links',()=>{const block=app.slice(app.indexOf('const sources=['),app.indexOf('const feeds=['));for(const domain of ['parliament.iq','presidency.iq','mofa.gov.iq','mod.mil.iq','moj.gov.iq','mof.gov.iq','moelc.gov.iq','oil.gov.iq','mop.gov.iq','mot.gov.iq','mohesr.gov.iq','molsa.gov.iq','mowr.gov.iq','moc.gov.iq','zeraa.gov.iq','industry.gov.iq','motrans.gov.iq','moys.gov.iq','mocul.gov.iq','gov.krd','cbi.iq','tbi.com.iq'])assert.ok(block.includes(domain),'Missing official institution link '+domain);assert.ok((block.match(/\{name:/g)||[]).length>=28);});

test('Official-source directory has live search, category filters and province context without inventing local endpoints',()=>{assert.match(html,/id="sourceSearch"/);assert.match(html,/id="sourceFilters"/);assert.match(html,/id="sourceCount"/);assert.match(app,/function drawSources\(\)/);assert.match(app,/sourceCategory\(s\)/);assert.match(app,/activeSourceCategory/);assert.match(app,/مصادر وطنية متاحة للبحث عن/);assert.match(app,/document\.querySelector\("#sourceSearch"\)\.addEventListener\("input",drawSources\)/);assert.match(css,/\.source-directory-tools/);});

test('Cinematic motion enhancement uses Iraqi accent colors, smooth interaction states and reduced-motion fallbacks',()=>{assert.match(css,/--iraq-green:#23834e/);assert.match(css,/iraq-title-sheen/);assert.match(css,/section-line-grow/);assert.match(css,/motion-cinema/);assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);assert.match(css,/@media\(max-width:700px\),\(prefers-reduced-data:reduce\)/);assert.match(css,/translate3d\(0,-5px,0\)/);assert.match(css,/hero-map-mark:hover img/);assert.match(html,/main\.css\?v=65/);assert.match(sw,/nabdh-shell-v80/);});


test('Governorate detail supports comparison and shareable direct links',()=>{assert.match(app,/id="compareThis"/);assert.match(app,/id="provinceCompare"/);assert.match(app,/const rad=Math\.PI\/180/);assert.match(app,/navigator\.share/);assert.match(app,/searchParams\.set\("province",p\[0\]\)/);assert.match(app,/get\("province"\)/);assert.match(css,/\.province-compare/);assert.match(css,/prefers-reduced-motion:reduce/);});

test('Future hero horizon adds lightweight CSS-only depth and honors reduced motion',()=>{assert.match(css,/future-orbit:before/);assert.match(css,/future-orbit:after/);assert.match(css,/horizonSweep/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(html,/main\.css\?v=65/);assert.match(sw,/nabdh-shell-v80/);});

test('Futuristic section framing stays CSS-only, subtle and accessible',()=>{assert.match(css,/section-head \.kicker:before/);assert.match(css,/sectionSignal/);assert.match(css,/\.section:before/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(html,/main\.css\?v=65/);assert.match(sw,/nabdh-shell-v80/);});

test('Iraq navigation uses OpenFreeMap styles with satellite imagery and 2D/3D controls',()=>{const page=readFileSync(new URL('../tools/iraq-navigation.html',import.meta.url),'utf8');assert.match(html,/href="\.\/tools\/iraq-navigation\.html">خريطة العراق/);assert.match(page,/id="map"/);assert.match(page,/maplibre-gl@6\.16\.0/);for(const style of ['dark','liberty','positron','bright'])assert.match(page,new RegExp('tiles\\.openfreemap\\.org/styles/'+style));assert.match(page,/data-style="dark"/);assert.match(page,/World_Imagery/);assert.match(page,/id="view2dBtn"/);assert.match(page,/id="view3dBtn"/);assert.doesNotMatch(page,/Maptoolkit/);assert.match(sw,/tools\/iraq-navigation\.html/);});

test('Nabdh map provides GPS, search, route preview, POI shortcuts and Iraqi traffic access without technical disclaimers',()=>{const page=readFileSync(new URL('../tools/iraq-navigation.html',import.meta.url),'utf8');assert.match(page,/navigator\.geolocation\.getCurrentPosition/);assert.match(page,/navigator\.geolocation\.watchPosition/);assert.match(page,/nominatim\.openstreetmap\.org\/search/);assert.match(page,/router\.project-osrm\.org\/route/);assert.match(page,/nabdh-route-line/);assert.match(page,/function route\(\)/);assert.match(page,/function toggleFollow\(\)/);for(const poi of ['مستشفيات','محطات وقود','صيدليات','مطاعم','مواقف سيارات','صراف آلي'])assert.ok(page.includes(poi));assert.doesNotMatch(page,/dlleel\.com|live\.lvnmap\.com|waze\.lialis\.co|مصادر مباشرة|ازدحام · إغلاقات · بلاغات|مرور حي · مسارات|تنبيهات الطريق/);assert.doesNotMatch(page,/نسخة تطوير|ليست خدمة إنتاج مضمونة|لا تعرض ازدحاماً مباشراً/);assert.doesNotMatch(page,/API KEY REQUIRED|maps\.google\.com\/maps\?q=Iraq|cartocdn/);});

test('Removed visitor experience settings control is absent from the homepage',()=>{assert.doesNotMatch(html,/experienceSettingsTrigger|experienceSettingsPanel|تجربتك/);assert.ok(html.includes('app.js?v=44'));});

test('Preference script safely stops when the removed settings panel is absent',()=>{const prefs=readFileSync(new URL('../assets/js/preferences.js',import.meta.url),'utf8');assert.match(prefs,/if\(!trigger\|\|!panel\|\|!themeButton\|\|!motionButton\)return/);assert.doesNotMatch(html,/experienceFocusToggle/);});

test('Removed visitor experience settings control is absent from standalone tools',()=>{for(const path of ['tools/iraq-navigation.html','tools/citizen-guide.html','tools/citizen-kit.html','tools/grade-calculator.html','tools/house-budget.html','tools/study-week.html','tools/my-space.html','tools/whats-new.html']){const page=readFileSync(new URL('../'+path,import.meta.url),'utf8');assert.doesNotMatch(page,/experienceSettingsTrigger|experienceSettingsPanel|إعدادات تجربتي/,path);}});
test('Shared preference stylesheet is cached for offline shell rendering',()=>{assert.match(sw,/visitor-controls\.css/);assert.match(sw,/nabdh-shell-v80/);});

test('Goal-first navigation routes visitors to learning, civic and planning tools while map is immediately visible',()=>{assert.match(html,/id="goalNavigator"/);for(const href of ['./tools/study-week.html','./tools/citizen-guide.html','./tools/my-space.html','./tools/iraq-market.html'])assert.ok(html.includes(href));assert.doesNotMatch(html,/أريد أبحث عن مكان/);assert.match(html,/أريد أنجز معاملة/);const heroEnd=html.indexOf('</section>',html.indexOf('<section class="hero">'));assert.ok(html.indexOf('id="mapSection"')>heroEnd&&html.indexOf('id="mapSection"')<html.indexOf('id="goalNavigator"'));assert.match(css,/\.goal-grid/);assert.match(css,/prefers-reduced-motion:reduce/);});

test('Release notes page transparently records delivered platform features and links from navigation',()=>{const page=readFileSync(new URL('../tools/whats-new.html',import.meta.url),'utf8'),manifest=readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8');assert.ok(html.includes('./tools/whats-new.html'));assert.ok(page.includes('تحديثات نبض العراق'));assert.ok(page.includes('مساحتي'));assert.ok(page.includes('وضع التركيز'));assert.ok(page.includes('localStorage')||page.includes('محلياً'));assert.ok(sw.includes('./tools/whats-new.html'));assert.ok(manifest.includes('./tools/whats-new.html'));});
test('Release notes page is listed in offline app shell',()=>{assert.match(sw,/nabdh-shell-v80/);assert.ok(sw.includes("'./tools/whats-new.html'"));});


test('Quick contacts are listed as an offline-capable standalone tool and not bound to homepage hash listeners',()=>{const page=readFileSync(new URL('../tools/iraq-hotlines.html',import.meta.url),'utf8');assert.match(page,/assets\/js\/hotlines\.js/);assert.match(page,/register\('\.\.\/sw\.js',\{scope:'\.\.\/'\}\)/);assert.match(sw,/tools\/iraq-hotlines\.html/);const hotline=readFileSync(new URL('../assets/js/hotlines.js',import.meta.url),'utf8');assert.ok(hotline.includes('if (standalone)'));assert.doesNotMatch(html,/href="#hotlinesSection"/);});

test("Citizen guide filters verified local datasets by selected governorate and labels national versus local sources",()=>{const guide=readFileSync(new URL("../tools/citizen-guide.html",import.meta.url),"utf8");assert.match(guide,/p:\["بغداد"\]/);assert.match(guide,/p:\["ديالى"\]/);assert.match(guide,/x\.p\.includes\(place\)/);assert.match(guide,/مصدر محلي · /);assert.match(guide,/مصدر وطني · /);assert.match(guide,/لم نضف بعد سجلات محلية موثقة لهذه المحافظة/);});

test("Governorate map opens the citizen guide with a province query and guide validates the selected province",()=>{assert.match(app,/دليل خدمات المحافظة/);assert.match(app,/citizen-guide\.html\?province=/);const guide=readFileSync(new URL("../tools/citizen-guide.html",import.meta.url),"utf8");assert.match(guide,/requestedProvince=new URLSearchParams\(location\.search\)\.get\("province"\)/);assert.match(guide,/province\.options\).*requestedProvince/);assert.match(guide,/province\.value=requestedProvince/);assert.match(html,/app\.js\?v=44/);assert.match(sw,/nabdh-shell-v80/);});


test('Iraqi alerts center is reachable from the homepage and exposes its core filters',()=>{
 const pagePath=new URL('../tools/iraq-alerts.html',import.meta.url);
 assert.ok(existsSync(pagePath),'Iraqi alerts center page should exist');
 const page=readFileSync(pagePath,'utf8');
  assert.ok(html.includes('href="./tools/iraq-alerts.html"'));
 assert.match(page,/مركز التنبيهات العراقية/);
 for(const category of ['weather','emergency','health','education','electricity','transport','government','news'])assert.match(page,new RegExp('data-category="'+category+'"'));
 assert.match(page,/id="alertSearch"/);
 assert.match(page,/id="alertDirectory"/);
 assert.match(page,/id="alertCount"/);
 assert.match(page,/nabdh-alert-favorites-v1/);
 assert.match(page,/محلياً|على جهازك/);
});

test('Iraqi alerts are presented as source links, not fabricated live warnings',()=>{
 const page=readFileSync(new URL('../tools/iraq-alerts.html',import.meta.url),'utf8');
 for(const domain of ['met.gov.iq','moi.gov.iq','moh.gov.iq','moedu.gov.iq','moelc.gov.iq','ina.iq'])assert.ok(page.includes(domain),'Missing official source '+domain);
 assert.match(page,/لا تستقبل إشعارات حكومية مباشرة/);
 assert.match(page,/آخر تحديث للمصدر|تاريخ النشر/);
 assert.match(page,/target="_blank" rel="noopener noreferrer"/);
});

test('Emergency number and published Iraqi warning-system announcement include their source and date',()=>{
 const page=readFileSync(new URL('../tools/iraq-alerts.html',import.meta.url),'utf8');
 assert.match(page,/tel:911/);
 assert.match(page,/258717-/);
 assert.match(page,/22-03-2026|22 آذار 2026/);
 assert.match(page,/تطبيق عين العراق/);
});

test('Iraqi alerts center is included in PWA shortcuts, offline shell and offline navigation fallback',()=>{
 const page=readFileSync(new URL('../tools/iraq-alerts.html',import.meta.url),'utf8');
 const manifest=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
 assert.match(page,/register\('\.\.\/sw\.js',\{scope:'\.\.\/'\}\)/);
 assert.ok(manifest.shortcuts.some(item=>item.url==='./tools/iraq-alerts.html'));
 assert.match(sw,/tools\/iraq-alerts\.html/);
 assert.match(sw,/nabdh-shell-v80/);
});


test('Ask Nabdh normalizes Arabic diacritics and letter variants before matching',()=>{
 assert.equal(normalizeArabic('إِمْطارٌ، الأَنْواء'), 'امطار الانواء');
 assert.equal(normalizeArabic('مُسْتَشْفَى'), 'مستشفي');
});

test('Ask Nabdh maps common Iraqi questions to the most relevant official guidance',()=>{
 assert.equal(rankGuides('شلون أنجز معاملة حكومية عبر بوابة أور؟')[0]?.id,'transactions');
 assert.equal(rankGuides('أريد أعرف الطقس وأمطار بغداد')[0]?.id,'weather');
 assert.equal(rankGuides('أريد رقم الطوارئ 911')[0]?.id,'emergency');
 assert.equal(rankGuides('أريد جامعة وقبول جامعي')[0]?.id,'education');
});

test('Ask Nabdh does not invent a route for unrelated or empty questions',()=>{
 assert.deepEqual(rankGuides(''),[]);
 assert.deepEqual(rankGuides('xyz qwerty'),[]);
});

test('Every Ask Nabdh route includes a next step and at least one named source or platform tool',()=>{
 assert.ok(GUIDE_ROUTES.length>=8);
 for(const route of GUIDE_ROUTES){
  assert.ok(route.id&&route.title&&route.description,route.id);
  assert.ok(Array.isArray(route.steps)&&route.steps.length>0,route.id);
  assert.ok((route.sources?.length||0)+(route.tools?.length||0)>0,route.id);
  for(const source of route.sources||[])assert.ok(source.url.startsWith("https://"),route.id);
 }
});

test('Ask Nabdh page is linked, honest about its local routing, and does not transmit or store questions',()=>{
 const pagePath=new URL('../tools/ask-nabdh.html',import.meta.url);
 assert.ok(existsSync(pagePath),'Ask Nabdh page should exist');
 const page=readFileSync(pagePath,'utf8');
 assert.ok(html.includes('./tools/ask-nabdh.html'));
 assert.match(page,/اسأل نبض/);
 assert.match(page,/مساعد توجيهي محلي/);
 assert.match(page,/لا يتصل حالياً بنموذج ذكاء اصطناعي/);
 assert.match(page,/سؤالك لا يُرسل إلى خادم ولا يُحفظ/);
 assert.match(page,/id="askForm"/);
 assert.match(page,/id="questionInput"/);
 assert.match(page,/id="answerResults"/);
  for(const token of ['fetch(', 'localStorage', 'sessionStorage', 'indexedDB', 'sendBeacon'])assert.ok(!page.includes(token),'Unexpected data transmission or persistence: '+token);
});

test('Ask Nabdh is included in manifest shortcuts, offline shell, and offline navigation fallback',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
 const page=readFileSync(new URL('../tools/ask-nabdh.html',import.meta.url),'utf8');
 assert.ok(manifest.shortcuts.some(item=>item.url==='./tools/ask-nabdh.html'));
  assert.ok(page.includes('assets/js/ask-nabdh.js'));
  assert.ok(sw.includes('tools/ask-nabdh.html'));
 assert.match(sw,/nabdh-shell-v80/);
});


test('Ask Nabdh provides quick answer, simple explanation and detailed steps for every known route',()=>{
 for(const route of GUIDE_ROUTES){
  assert.ok(route.quickAnswer?.trim().length>10,'Missing quick answer: '+route.id);
  assert.ok(route.simpleExplanation?.trim().length>20,'Missing simple explanation: '+route.id);
  assert.ok(route.steps?.length>=2,'Missing detailed steps: '+route.id);
 }
 const engine=readFileSync(new URL('../assets/js/ask-nabdh.js',import.meta.url),'utf8');
 assert.match(engine,/الجواب السريع/);
 assert.match(engine,/شرح مبسّط/);
 assert.match(engine,/التفاصيل والخطوات/);
 assert.match(engine,/تاريخ النشر وآخر تحديث يظهران في صفحة الجهة الأصلية/);
});

test('Ask Nabdh release notes explain the three-level answer update without claiming generative AI',()=>{
 const page=readFileSync(new URL('../tools/whats-new.html',import.meta.url),'utf8');
 assert.match(page,/اسأل نبض/);
 assert.match(page,/جواب سريع/);
 assert.match(page,/شرح مبسّط/);
 assert.match(page,/لا يتصل حالياً بنموذج ذكاء اصطناعي/);
});


test('Iraqi market filters search, category, governorate coverage and local favorites',()=>{
 const stores=[
  {id:'national',name:'متجر وطني',category:'shopping',coverage:'all',provinces:[],keywords:['إلكترونيات']},
  {id:'baghdad',name:'متجر بغداد',category:'groceries',coverage:'selected',provinces:['بغداد'],keywords:['غذائيات']},
  {id:'unknown',name:'متجر غير محدد',category:'shopping',coverage:'unknown',provinces:[],keywords:['منزل']},
  {id:'erbil',name:'متجر أربيل',category:'regional',coverage:'selected',provinces:['أربيل'],keywords:['محلي']}
 ];
 assert.deepEqual(filterMarketStores(stores,{province:'بغداد'}).map(x=>x.id),['national','baghdad','unknown']);
 assert.deepEqual(filterMarketStores(stores,{province:'البصرة'}).map(x=>x.id),['national','unknown']);
 assert.deepEqual(filterMarketStores(stores,{province:'بغداد',category:'groceries'}).map(x=>x.id),['baghdad']);
 assert.deepEqual(filterMarketStores(stores,{savedOnly:true,favorites:['unknown']}).map(x=>x.id),['unknown']);
});
test('Iraqi market search normalizes Arabic hamza, diacritics and letter variants',()=>{
 assert.equal(normalizeMarketText('إِلِكْتْرُونِيّات'), 'الكترونيات');
 assert.deepEqual(filterMarketStores([{id:'x',name:'إلكترونيات منزلية',coverage:'all'}],{query:'الكترونيات'}).map(x=>x.id),['x']);
});
test('Market directory includes only curated HTTPS source links and clearly states unknown delivery scope',()=>{
 const data=JSON.parse(readFileSync(new URL('../data/iraq-market.json',import.meta.url),'utf8'));
 assert.ok(data.entries.length>=8);
 assert.equal(new Set(data.entries.map(x=>x.id)).size,data.entries.length);
 for(const entry of data.entries){assert.ok(entry.url.startsWith('https://'),entry.id);assert.ok(['all','selected','unknown'].includes(entry.coverage),entry.id);if(entry.coverage==='unknown')assert.match(entry.areaLabel,/تحقق|يختلف|يحدده/);}
 assert.ok(data.entries.some(x=>x.id==='taawon'&&x.provinces.includes('بغداد')));
 assert.ok(data.entries.some(x=>x.id==='lezzoo'&&x.provinces.includes('نينوى')));
});
test('Market directory is linked from the homepage and integrated with offline PWA and accessible local favorites',()=>{
 const pagePath=new URL('../tools/iraq-market.html',import.meta.url);
 assert.ok(existsSync(pagePath),'Market directory page should exist');
 const page=readFileSync(pagePath,'utf8');
 const data=JSON.parse(readFileSync(new URL('../data/iraq-market.json',import.meta.url),'utf8'));
 const manifest=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
 assert.ok(html.includes('./tools/iraq-market.html'));
 assert.match(html,/href="\.\/tools\/iraq-market\.html">سوق العراق المحلي/);
 assert.match(page,/id="marketSearch"/);
 assert.match(page,/id="marketProvince"/);
 assert.match(page,/id="marketFilters"/);
 assert.match(page,/id="marketDirectory"/);
 assert.match(page,/id="marketStatus"/);
 assert.match(page,/module" src="\.\.\/assets\/js\/iraq-market\.js/);
 assert.match(page,/مو متجر إلكتروني/);
 assert.match(page,/لا يبيع المنتجات ولا يستقبل الطلبات أو المدفوعات/);
 assert.match(readFileSync(new URL('../assets/js/iraq-market.js',import.meta.url),'utf8'),/nabdh-market-favorites-v1/);
 assert.ok(manifest.shortcuts.some(item=>item.url==='./tools/iraq-market.html'));
 assert.ok(data.entries.length>=8);
 assert.ok(sw.includes('./assets/js/iraq-market.js'));
 assert.ok(sw.includes('./data/iraq-market.json'));
 assert.ok(sw.includes('./tools/iraq-market.html'));
 assert.ok(sw.includes("'tools/iraq-market.html'"));
});


test('Returning from a tool in the same tab skips the brand intro before first paint',()=>{
 assert.match(html,/sessionStorage\.getItem\("nabdh-intro-shown-v1"\)/);
 assert.match(html,/dataset\.introSkip="1"/);
 assert.match(css,/:root\[data-intro-skip="1"\] #introScreen/);
 assert.match(app,/dataset\.introSkip/);
});
test('Hotline gallery renders in small batches and defers remote images until visible',()=>{
 const path=new URL('../assets/js/hotlines.js',import.meta.url);
 assert.ok(existsSync(path),'Hotline UI should be isolated in its own module');
 const hotline=readFileSync(path,'utf8');
 assert.match(hotline,/HOTLINE_BATCH_SIZE\s*=\s*18/);
 assert.match(hotline,/function getHotlinePage/);
 assert.match(hotline,/function filterHotlineRecords/);
 assert.match(hotline,/dataset\.src/);
 assert.match(hotline,/new IntersectionObserver/);
 assert.match(hotline,/loadMore/);
});


test('Hotline records filter in Arabic and paginate without dropping the remaining results',()=>{
 const records=[
  {number:'911',title:'الطوارئ الموحد',subtitle:'الطوارئ',category:'emergency'},
  {number:'104',title:'شرطة النجدة',subtitle:'الطوارئ والأمن',category:'emergency'},
  {number:'130',title:'العمليات الأمنية',subtitle:'عمليات',category:'security'}
 ];
 assert.deepEqual(filterHotlineRecords(records,{query:'النجدة',category:'emergency'}).map(item=>item.number),['104']);
 assert.deepEqual(filterHotlineRecords(records,{category:'security'}).map(item=>item.number),['130']);
 assert.equal(HOTLINE_BATCH_SIZE,18);
 const many=Array.from({length:43},(_,index)=>index);
 const first=getHotlinePage(many);
 assert.equal(first.items.length,18);
 assert.equal(first.nextOffset,18);
 assert.equal(first.remaining,25);
 const second=getHotlinePage(many,first.nextOffset);
 assert.equal(second.items.length,18);
 assert.equal(second.remaining,7);
 const third=getHotlinePage(many,second.nextOffset);
 assert.equal(third.items.length,7);
 assert.equal(third.remaining,0);
});
