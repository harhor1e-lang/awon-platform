const provinces=[
["نينوى",36.335,43.1189,"الموصل","المدينة القديمة","IQ-NI"],["دهوك",36.867,42.95,"دهوك","جبال كردستان","IQ-DA"],["أربيل",36.1912,44.0119,"أربيل","قلعة أربيل","IQ-AR"],["السليمانية",35.5571,45.4351,"السليمانية","المدينة الجبلية","IQ-SU"],["حلبجة",35.1787,45.9864,"حلبجة","طبيعة كردستان","IQ-HL"],["كركوك",35.4681,44.3922,"كركوك","قلعة كركوك","IQ-KI"],["الأنبار",33.428,43.294,"الرمادي","امتداد الفرات","IQ-AN"],["صلاح الدين",34.61,43.68,"تكريت","نهر دجلة","IQ-SD"],["ديالى",33.75,44.65,"بعقوبة","بساتين ديالى","IQ-DI"],["بغداد",33.3152,44.3661,"بغداد","العاصمة العراقية","IQ-BG"],["بابل",32.6161,44.0253,"الحلة","آثار بابل","IQ-BB"],["كربلاء",32.616,44.0249,"كربلاء","المدينة المقدسة","IQ-KA"],["النجف",32.0003,44.3355,"النجف","مدينة النجف","IQ-NA"],["القادسية",31.992,44.926,"الديوانية","أرض القادسية","IQ-QA"],["المثنى",31.316,45.28,"السماوة","بادية السماوة","IQ-MU"],["ذي قار",31.0439,46.2573,"الناصرية","أهوار الجنوب","IQ-DQ"],["ميسان",31.8356,47.1456,"العمارة","أهوار ميسان","IQ-MA"],["واسط",32.4907,45.831,"الكوت","ضفاف دجلة","IQ-WA"],["البصرة",30.5085,47.7804,"البصرة","شط العرب","IQ-BA"]];
const sources=[
{name:"وكالة الأنباء العراقية",type:"وكالة رسمية",desc:"الأخبار الوطنية والتصريحات المنشورة.",url:"https://ina.iq/"},
{name:"شبكة الإعلام العراقي",type:"إعلام عام",desc:"قنوات ومؤسسات شبكة الإعلام العراقي.",url:"https://imn.iq/"},
{name:"بوابة أور",type:"خدمات حكومية",desc:"بوابة الخدمات الحكومية الإلكترونية.",url:"https://ur.gov.iq/"},
{name:"الأمانة العامة لمجلس الوزراء",type:"حكومي",desc:"القرارات والبيانات الحكومية.",url:"https://cabinet.iq/"},
{name:"وزارة التربية",type:"تعليم",desc:"الأخبار والإعلانات التعليمية الرسمية.",url:"https://moedu.gov.iq/"},
{name:"وزارة الصحة",type:"صحة",desc:"التوجيهات والبيانات الصحية.",url:"https://moh.gov.iq/"},
{name:"هيئة الأنواء الجوية",type:"طقس",desc:"مصدر رسمي لمعلومات الطقس.",url:"https://met.gov.iq/"},
{name:"وزارة الداخلية",type:"خدمات وأمن",desc:"الإعلانات والخدمات المنشورة من الوزارة.",url:"https://moi.gov.iq/"}
];
const feeds=[
{title:"الأخبار الوطنية",desc:"تابع أحدث البيانات والأخبار المنشورة من وكالة الأنباء العراقية.",kind:"official",prov:"all",source:"وكالة الأنباء العراقية",url:"https://ina.iq/"},
{title:"قرارات ومعلومات حكومية",desc:"ارجع إلى مصدر القرار أو البيان الحكومي مباشرة.",kind:"official",prov:"all",source:"الأمانة العامة لمجلس الوزراء",url:"https://cabinet.iq/"},
{title:"المستجدات التعليمية",desc:"إعلانات وتوجيهات وزارة التربية والمديريات الرسمية.",kind:"service",prov:"all",source:"وزارة التربية",url:"https://moedu.gov.iq/"},
{title:"تنبيهات الطقس",desc:"راجع النشرات والتحذيرات من هيئة الأنواء الجوية العراقية.",kind:"service",prov:"all",source:"هيئة الأنواء الجوية",url:"https://met.gov.iq/"},
{title:"أخبار ومصادر بغداد",desc:"بوابات المؤسسات المحلية والمصادر الوطنية الخاصة بالعاصمة.",kind:"local",prov:"بغداد",source:"بوابة أور",url:"https://ur.gov.iq/"},
{title:"صوت المحافظات",desc:"من هنا تبدأ متابعة المصدر المحلي، مع التحقق من تاريخ النشر والجهة.",kind:"local",prov:"all",source:"شبكة الإعلام العراقي",url:"https://imn.iq/"}
];
const mapSvg=document.querySelector("#iraqMap"),pointLayer=document.querySelector("#provincePoints"),quick=document.querySelector("#provinceQuick"),select=document.querySelector("#newsProvince");
const NS="http://www.w3.org/2000/svg",mapW=520,mapH=620,lonFactor=Math.cos(33.5*Math.PI/180);
const landmarkAssets=[
 {name:"Nineveh",description:"Mosul Hadba minaret",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Hadba-16200v.jpg?width=1000"},
 {name:"Duhok",description:"Duhok mountain landscape",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Duhok%20mountain.jpg?width=1000"},
 {name:"Erbil",description:"Erbil Citadel",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Erbil%20Citadel-Erbil.jpg?width=1000"},
 {name:"Sulaymaniyah",description:"Chwarta landscape near Sulaymaniyah",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Chwarta-%20Slemani.jpg?width=1000"},
 {name:"Halabja",description:"Halabja city",url:"https://commons.wikimedia.org/wiki/Special:FilePath/City%20of%20Halabja.jpg?width=1000"},
 {name:"Kirkuk",description:"Kirkuk Citadel",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Kirkuk%20Citadel%2C%20Kirkuk%2C%20Iraq.jpg?width=1000"},
 {name:"Anbar",description:"Hit on the Euphrates in Anbar",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20city.jpg?width=1000"},
 {name:"Salah al-Din",description:"Samarra Malwiya minaret",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Malwiya%20minaret%2C%20Samara.jpg?width=1000"},
 {name:"Diyala",description:"Diyala landscape",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Dialya.jpg?width=1000"},
 {name:"Baghdad",description:"Tigris river in Baghdad",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Tigris%2C%20Baghdad.jpg?width=1000"},
 {name:"Babylon",description:"Babylon archaeological gate",url:"https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A8%D9%88%D8%A7%D8%A8%D8%A9%20%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9%20%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A8%D8%A7%D8%A8%D9%84.jpg?width=1000"},
 {name:"Karbala",description:"Razzaza lake in Karbala",url:"https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A8%D8%AD%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B2%D8%A7%D8%B2%D8%A9%20%D9%81%D9%8A%20%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1.jpg?width=1000"},
 {name:"Najaf",description:"Imam Ali shrine in Najaf",url:"https://commons.wikimedia.org/wiki/Special:FilePath/%D9%85%D8%B1%D9%82%D8%AF%20%D8%A7%D9%84%D8%A7%D9%85%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.jpg?width=1000"},
 {name:"Qadisiyah",description:"Nippur archaeological site in Qadisiyah",url:"https://commons.wikimedia.org/wiki/Special:FilePath/%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D9%86%D9%81%D8%B1%20%D8%A7%D9%84%D8%A7%D8%AB%D8%B1%D9%8A%D8%A9.jpg?width=1000"},
 {name:"Muthanna",description:"Lake and landscape in southern Iraq",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Lake100154.jpg?width=1000"},
 {name:"Dhi Qar",description:"Euphrates landscape in Dhi Qar",url:"https://commons.wikimedia.org/wiki/Special:FilePath/20151228-Euphrates%209283.jpg?width=1000"},
 {name:"Maysan",description:"Hawizeh marshes in Maysan",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Hawizeh%20Marshes%20-%20Oct%202013%2002.jpg?width=1000"},
 {name:"Wasit",description:"Tigris river in Kut",url:"https://commons.wikimedia.org/wiki/Special:FilePath/2019-03-28%20Kut%20barrage%20Wassit%20Iraq%20Tigris.jpg?width=1000"},
 {name:"Basra",description:"Basra bridge and river",url:"https://commons.wikimedia.org/wiki/Special:FilePath/Shat%20al-arab-22.JPG?width=1000"},
];

/* Editorial photographs: topic-matched Iraq imagery from Wikimedia Commons. */
const editorialPhotos=[
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/The-modern-Baghdad-with-the-Tigris-in-the-foreground-352041839815.jpg?width=1200",alt:"بغداد ونهر دجلة",page:"https://commons.wikimedia.org/wiki/File:The-modern-Baghdad-with-the-Tigris-in-the-foreground-352041839815.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Republican_Palace_Baghdad.jpg?width=1200",alt:"القصر الجمهوري في بغداد",page:"https://commons.wikimedia.org/wiki/File:Republican_Palace_Baghdad.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Najaf_Industrial_Secondary_School%2C_Najaf%2C_central_Iraq_01.jpg?width=1200",alt:"مدرسة صناعية في النجف",page:"https://commons.wikimedia.org/wiki/File:Najaf_Industrial_Secondary_School,_Najaf,_central_Iraq_01.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Clouds_in_iraq.jpg?width=1200",alt:"غيوم فوق أربيل في العراق",page:"https://commons.wikimedia.org/wiki/File:Clouds_in_iraq.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Tigris_in_Baghdad.jpeg?width=1200",alt:"نهر دجلة في بغداد",page:"https://commons.wikimedia.org/wiki/File:Tigris_in_Baghdad.jpeg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Baghdad_Green_Zone.jpg?width=1200",alt:"المنطقة الخضراء في بغداد",page:"https://commons.wikimedia.org/wiki/File:Baghdad_Green_Zone.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Sandstorm_at_Haditha_Dam.jpg?width=1200",alt:"عاصفة غبار قرب سد حديثة في العراق",page:"https://commons.wikimedia.org/wiki/File:Sandstorm_at_Haditha_Dam.jpg"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Hawizeh_Marshes_-_Oct_2013_01.jpg?width=1200",alt:"أهوار الحويزة في ميسان",page:"https://commons.wikimedia.org/wiki/Category:Hawizeh_Marshes"},
 {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Baghdad%27s_Medical_City_2007.jpg?width=1200",alt:"مدينة الطب في بغداد",page:"https://commons.wikimedia.org/wiki/File:Baghdad%27s_Medical_City_2007.jpg"}
];
function addCardPhoto(card,photoIndex){
 const photo=editorialPhotos[photoIndex];if(!photo)return;
 const img=document.createElement("img");img.className="card-photo";img.src=photo.url;img.alt="";img.setAttribute("aria-hidden","true");img.loading="lazy";img.decoding="async";
 img.onerror=()=>{img.remove();card.classList.add("photo-unavailable")};
 card.append(img);

}

function getLandmark(i){return Promise.resolve(landmarkAssets[i]||null)}
function project(lon,lat,b){const x=lon*lonFactor,y=lat,s=Math.min((mapW-38)/(b.maxX-b.minX),(mapH-38)/(b.maxY-b.minY));return[(mapW-(b.maxX-b.minX)*s)/2+(x-b.minX)*s,(mapH-(b.maxY-b.minY)*s)/2+(b.maxY-y)*s]}
function ringsOf(g){return g.type==="Polygon"?g.coordinates:g.type==="MultiPolygon"?g.coordinates.flat():[]}
function polygonPath(rings,b){return rings.map(r=>r.map((p,i)=>{const [x,y]=project(p[0],p[1],b);return(i?"L":"M")+x.toFixed(2)+","+y.toFixed(2)}).join("")+"Z").join("")}
function svg(tag,attrs,parent){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.append(e);return e}
function renderGeoMap(geo){
 const coords=geo.features.flatMap(f=>ringsOf(f.geometry).flat()).filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])).map(p=>[p[0]*lonFactor,p[1]]);
 const bounds={minX:Math.min(...coords.map(p=>p[0])),maxX:Math.max(...coords.map(p=>p[0])),minY:Math.min(...coords.map(p=>p[1])),maxY:Math.max(...coords.map(p=>p[1]))};
 pointLayer.innerHTML="";quick.innerHTML="";select.querySelectorAll("option:not(:first-child)").forEach(o=>o.remove());
 const byIso=new Map(geo.features.map(f=>[f.properties.shapeISO,f]));
 mapSvg.classList.add("map-ready");
 provinces.forEach((p,i)=>{
  const g=svg("g",{class:"province-point","data-index":i,tabindex:0,role:"button","aria-label":"محافظة "+p[0]},pointLayer),f=byIso.get(p[5]);
  if(f){
   const d=polygonPath(ringsOf(f.geometry),bounds),outline=svg("path",{class:"province-shape province-base",d},g);
   const box=outline.getBBox(),clipId="province-clip-"+i;
   const clip=svg("clipPath",{id:clipId,clipPathUnits:"userSpaceOnUse"},mapSvg.querySelector("defs"));
   svg("path",{d},clip);
   const photo=svg("image",{class:"province-photo-fill",x:box.x,y:box.y,width:box.width,height:box.height,preserveAspectRatio:"xMidYMid slice","clip-path":"url(#"+clipId+")"},g);
   const result=landmarkAssets[i];if(result){photo.addEventListener("load",()=>photo.classList.add("photo-loaded"),{once:true});photo.addEventListener("error",()=>{if(!photo.dataset.fallbackTried){photo.dataset.fallbackTried="1";const fallback=result.fallback||(i===6?"https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20city%20with%20a%20waterwheel.jpg?width=1000":"https://commons.wikimedia.org/wiki/Special:FilePath/The%20marshes%20of%20Iraq.jpg?width=1000");photo.setAttribute("href",fallback);return}photo.classList.add("photo-failed");photo.classList.remove("photo-loaded")});photo.setAttribute("href",result.url);}
   svg("path",{class:"province-shape province-outline",d},g);
  }else{
   const [cx,cy]=project(p[2],p[1],bounds);
   const tag=svg("text",{class:"halabja-tag",x:cx,y:cy,"text-anchor":"middle"},g);tag.textContent="حلبجة";
  }
  const label=svg("text",{class:"province-label",x:0,y:0,"text-anchor":"middle"},g);
  const [lx,ly]=project(p[2],p[1],bounds);label.setAttribute("x",lx);label.setAttribute("y",ly);label.textContent=p[0];
  g.setAttribute("aria-pressed","false");g.onclick=()=>showProvince(i);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showProvince(i)}};
  const btn=document.createElement("button");btn.className="mini-province";btn.textContent=(getFavorites().includes(p[0])?"★ ":"")+p[0];btn.setAttribute("aria-label",(getFavorites().includes(p[0])?"محافظة محفوظة: ":"احفظ أو افتح محافظة: ")+p[0]);btn.onclick=()=>showProvince(i);quick.append(btn);
  const option=document.createElement("option");option.value=p[0];option.textContent=p[0];select.append(option);
 });
 mapSvg.setAttribute("viewBox","0 0 "+mapW+" "+mapH);
 requestAnimationFrame(()=>mapSvg.classList.add("map-revealed"));
}

fetch("./data/iraq-adm1.geojson").then(r=>{if(!r.ok)throw Error("geo");return r.json()}).then(renderGeoMap).catch(()=>{pointLayer.innerHTML='<text x="260" y="300" text-anchor="middle" fill="#f0dca9">تعذر تحميل بيانات الخريطة</text>';toast("تعذر تحميل الخريطة الجغرافية؛ تأكد من اكتمال النشر.")});
function getFavorites(){try{const value=JSON.parse(localStorage.getItem("nabdh-favorites")||"[]");return Array.isArray(value)?value.filter(name=>provinces.some(p=>p[0]===name)):[]}catch{return []}}
function showProvince(i){if(!Number.isInteger(i)||i<0||i>=provinces.length)return;const p=provinces[i],panel=document.querySelector("#provincePanel");pointLayer.querySelectorAll(".province-point").forEach(el=>{const selected=Number(el.dataset.index)===i;el.classList.toggle("selected",selected);el.setAttribute("aria-pressed",String(selected))});panel.innerHTML="";const wrap=document.createElement("div");wrap.className="province-detail";wrap.innerHTML='<div class="detail-head"><span class="kicker">IRAQ / GOVERNORATE</span><span class="governorate-no">محافظة '+String(i+1).padStart(2,"0")+'</span></div><h3>'+p[0]+'</h3><p>مركز المحافظة: '+p[3]+'<br>معلم محلي: '+p[4]+'</p><div class="detail-actions"><a href="https://ur.gov.iq/" target="_blank" rel="noopener">الخدمات الحكومية ↗</a><button id="filterThis">أخبار المحافظة</button><button id="saveThis">☆ حفظ المحافظة</button><a href="https://ina.iq/" target="_blank" rel="noopener">الأخبار العراقية ↗</a></div><div class="detail-note">الدليل المحلي يتوسع بإضافة روابط الديوان والجامعات والمستشفيات والمصادر الرسمية الخاصة بكل محافظة بعد التحقق منها.</div>';panel.append(wrap);
 wrap.querySelector("#saveThis").textContent=getFavorites().includes(p[0])?"★ محفوظة — إلغاء الحفظ":"☆ حفظ المحافظة";
 const photo=landmarkAssets[i];if(photo&&wrap.isConnected){const img=document.createElement("img");img.className="landmark-photo";img.src=photo.url;img.alt=photo.description;img.loading="lazy";img.onerror=()=>{if(!img.dataset.fallbackTried){img.dataset.fallbackTried="1";img.src=photo.fallback||(i===6?"https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20city%20with%20a%20waterwheel.jpg?width=1000":"https://commons.wikimedia.org/wiki/Special:FilePath/The%20marshes%20of%20Iraq.jpg?width=1000");return}img.classList.add("photo-failed")};wrap.insertBefore(img,wrap.querySelector(".detail-actions"));}
 wrap.querySelector("#filterThis").onclick=()=>{select.value=p[0];document.querySelector("#newsSection").scrollIntoView({behavior:"smooth"});renderNews()};wrap.querySelector("#saveThis").onclick=()=>{try{const saved=getFavorites(),wasSaved=saved.includes(p[0]),next=wasSaved?saved.filter(name=>name!==p[0]):[...saved,p[0]];localStorage.setItem("nabdh-favorites",JSON.stringify(next));quick.querySelectorAll(".mini-province").forEach((button,index)=>{const name=provinces[index][0],active=next.includes(name);button.textContent=(active?"★ ":"")+name;button.setAttribute("aria-label",(active?"محافظة محفوظة: ":"احفظ أو افتح محافظة: ")+name)});wrap.querySelector("#saveThis").textContent=wasSaved?"☆ حفظ المحافظة":"★ محفوظة — إلغاء الحفظ";toast(wasSaved?"انشالت "+p[0]+" من المفضلة":"انحفظت "+p[0]+" ضمن محافظاتك المفضلة")}catch{toast("تعذر الحفظ على هذا الجهاز")}}}
function drawSources(){const grid=document.querySelector("#sourceGrid");sources.forEach((s,index)=>{const a=document.createElement("article");a.className="source-card";a.innerHTML='<span class="source-type">'+s.type+'</span><b>'+s.name+'</b><p>'+s.desc+'</p><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a>';addCardPhoto(a,[0,1,5,1,2,8,3,5][index]);grid.append(a)})}
let activeKind="all";document.querySelectorAll("#newsChips button").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.kind==="all"));b.onclick=()=>{activeKind=b.dataset.kind;document.querySelectorAll("#newsChips button").forEach(x=>{const active=x===b;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});renderNews()}});
function renderNews(){const q=document.querySelector("#newsSearch").value.trim().toLowerCase(),province=select.value,grid=document.querySelector("#newsGrid");grid.innerHTML="";const rows=feeds.filter(f=>(activeKind==="all"||f.kind===activeKind)&&(province==="all"||f.prov==="all"||f.prov===province)&&(!q||(f.title+" "+f.desc+" "+f.source).toLowerCase().includes(q)));rows.forEach((f,index)=>{const a=document.createElement("article");a.className="news-card";a.innerHTML='<div class="news-meta"><span>'+({official:"مصدر رسمي",local:"محلي",service:"خدمات"}[f.kind])+'</span><span>'+(f.prov==="all"?"العراق":f.prov)+'</span></div><h3>'+f.title+'</h3><p>'+f.desc+'</p><a href="'+f.url+'" target="_blank" rel="noopener noreferrer">تابع من المصدر: '+f.source+' ↗</a>';addCardPhoto(a,[0,1,2,3,4,7][index]);grid.append(a)});if(!rows.length)grid.innerHTML='<div class="detail-note">ماكو مصدر مطابق للبحث الحالي. جرّب فلتر آخر.</div>'}
select.onchange=renderNews;document.querySelector("#newsSearch").oninput=renderNews;function toast(t){const el=document.querySelector("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}drawSources();renderNews();const menuButton=document.querySelector("#menuBtn"),navMenu=document.querySelector("#nav");menuButton.onclick=()=>{const opened=navMenu.classList.toggle("show");menuButton.setAttribute("aria-expanded",String(opened));menuButton.setAttribute("aria-label",opened?"إغلاق القائمة":"فتح القائمة")};navMenu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navMenu.classList.remove("show");menuButton.setAttribute("aria-expanded","false")}));document.addEventListener("keydown",event=>{if(event.key==="Escape"&&navMenu.classList.contains("show")){navMenu.classList.remove("show");menuButton.setAttribute("aria-expanded","false");menuButton.focus()}});
/* Quick contacts are opened in a dedicated overlay screen, separate from homepage scrolling. */
(()=>{
 const panel=document.querySelector("#hotlinesSection"),close=document.querySelector("#hotlineClose");
 if(!panel||!close)return;
 let opened=false,previousFocus=null,historyEntry=false;
 function openScreen(fromHistory=false){
  if(opened)return;opened=true;previousFocus=document.activeElement;
  panel.classList.add("is-open");document.body.classList.add("hotlines-screen-open");
  if(!fromHistory){history.pushState({nabdhHotlines:true},"","#hotlinesSection");historyEntry=true}
  close.focus({preventScroll:true});
 }
 function closeScreen(){
  if(!opened)return;opened=false;panel.classList.remove("is-open");document.body.classList.remove("hotlines-screen-open");
  if(historyEntry&&history.state&&history.state.nabdhHotlines){historyEntry=false;history.back()}else historyEntry=false;
  if(previousFocus&&previousFocus.focus)previousFocus.focus({preventScroll:true});
 }
 document.querySelectorAll('a[href="#hotlinesSection"]').forEach(link=>link.addEventListener("click",event=>{event.preventDefault();openScreen()}));
 close.addEventListener("click",closeScreen);
 window.addEventListener("popstate",event=>{if(opened&&!(event.state&&event.state.nabdhHotlines)){opened=false;panel.classList.remove("is-open");document.body.classList.remove("hotlines-screen-open");historyEntry=false;if(previousFocus&&previousFocus.focus)previousFocus.focus({preventScroll:true})}else if(event.state&&event.state.nabdhHotlines){openScreen(true)}});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&opened){event.preventDefault();closeScreen()}});
 if(location.hash==="#hotlinesSection")openScreen(true);
})();
/* Site-wide cinematic scroll: sections and cards gently grow as they enter focus. */
(()=>{
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce)return;
 const targets=document.querySelectorAll(".hero-copy,.hero-art,.section-head,.map-card,.province-panel,.news-controls,.news-card,.source-card,.news-foot,footer,.hotline-intro,.hotline-card,.hotline-tools");
 if(!targets.length)return;
 targets.forEach(el=>el.classList.add("scroll-cinematic"));
 /* CSS view-timelines handle modern browsers; RAF fallback keeps the same motion elsewhere. */
 const supportsTimeline=CSS.supports("animation-timeline: view()");
 if(supportsTimeline)return;
 let visible=new Set(),pending=false;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target);
 }),{rootMargin:"120px 0px 120px 0px"});
 targets.forEach(el=>observer.observe(el));
 const update=()=>{pending=false;for(const el of visible){const r=el.getBoundingClientRect(),vh=window.innerHeight||1,center=r.top+r.height/2,focus=Math.max(0,1-Math.abs(center-vh*.5)/(vh*.72)),scale=.965+focus*.075,shift=(1-focus)*10;el.style.setProperty("--cinema-scale",scale.toFixed(3));el.style.setProperty("--cinema-y",shift.toFixed(1)+"px")}};
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
 window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});update();
})();

/* Existing reveal observer adds accessibility-friendly entry states without blocking scroll. */
(()=>{
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const targets=document.querySelectorAll(".hero-copy,.hero-art,.section-head,.map-card,.province-panel,.news-controls,.news-card,.source-card,.news-foot,footer");
 if(!("IntersectionObserver"in window))return;
 document.body.classList.add("reveal-ready");
 targets.forEach((el,i)=>{el.classList.add("reveal-item");el.style.setProperty("--reveal-order",i%5)});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:"0px 0px -45px 0px"});
 targets.forEach(el=>observer.observe(el));
})();
(()=>{
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const targets=document.querySelectorAll(".hero-copy,.hero-art,.section-head,.map-card,.province-panel,.news-controls,.news-card,.source-card,.news-foot,footer");
 if(!("IntersectionObserver"in window))return;
 document.body.classList.add("reveal-ready");
 targets.forEach((el,i)=>{el.classList.add("reveal-item");el.style.setProperty("--reveal-order",i%5)});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:"0px 0px -45px 0px"});
 targets.forEach(el=>observer.observe(el));
})();

/* Scroll expansion only; the embedded player is present immediately, not poster-lazy-loaded. */
(()=>{const section=document.querySelector("#iraqJourney"),shell=document.querySelector("#journeyVideoShell");if(!section||!shell)return;
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 let pending=false;
 const update=()=>{pending=false;const rect=section.getBoundingClientRect(),range=Math.max(1,section.offsetHeight-window.innerHeight),progress=Math.max(0,Math.min(1,-rect.top/range)),diameter=shell.offsetWidth,target=Math.max(window.innerWidth,window.innerHeight)*1.18;const scale=1+(target/diameter-1)*progress;shell.style.setProperty("--journey-scale",scale.toFixed(3));};
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
 window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});update();
})();


/* Iraq scenic sequence: short natural-speed excerpts, rapidly crossfaded; source/license credits remain in this data. */
(()=>{
 const shell=document.querySelector("#journeyVideoShell"),first=document.querySelector("#iraqScenicVideo");if(!shell||!first)return;
 const clips=[
  {src:"https://www.pexels.com/download/video/36225216/",place:"دهوك",page:"https://www.pexels.com/video/aerial-view-of-duhok-dam-in-kurdistan-36225216/",creator:"Haron Mziri · Pexels"},
  {src:"https://www.pexels.com/download/video/33143969/",place:"أربيل",page:"https://www.pexels.com/video/aerial-view-of-erbil-cityscape-with-mountains-33143969/",creator:"Haron Mziri · Pexels"},
  {src:"https://www.pexels.com/download/video/34406008/",place:"جبال دهوك",page:"https://www.pexels.com/video/stunning-aerial-drone-view-of-duhok-mountains-34406008/",creator:"Haron Mziri · Pexels"},
  {src:"https://www.pexels.com/download/video/26953477/",place:"الأهوار الجنوبية",page:"https://www.pexels.com/video/iraqi-marshes-26953477/",creator:"Almuntadhar Faris · Pexels"}
 ];
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,saveData=Boolean(navigator.connection&&navigator.connection.saveData);
 if(reduced||saveData){shell.classList.add("journey-static");shell.innerHTML='<div class="journey-static-copy" role="img" aria-label="مشهد ثابت من العراق"><span>IRAQ · ONE PULSE</span><strong>من دهوك إلى الأهوار</strong><small>'+(reduced?"الحركة متوقفة حسب إعدادات جهازك":"تم تقليل استهلاك البيانات حسب إعداد المتصفح")+'</small></div>';return}
 first.autoplay=true;first.preload="auto";
 const second=document.createElement("video");second.className="journey-video journey-video-next";second.muted=true;second.autoplay=true;second.playsInline=true;second.preload="auto";second.setAttribute("aria-hidden","true");second.tabIndex=-1;shell.append(second);
 const layers=[first,second];layers.forEach(v=>{v.muted=true;v.autoplay=true;v.playsInline=true;v.loop=false;v.removeAttribute("controls");v.addEventListener("ended",advance);});
 let active=0,index=0,timer=null,failed=new Set(),busy=false;
 const sceneMs=2500,fadeMs=380;
 function preload(layer,clipIndex){layer.dataset.clipIndex=String(clipIndex);layer.src=clips[clipIndex].src;layer.load();}
 function play(layer){const p=layer.play();if(p&&p.catch)p.catch(()=>{});}
 function schedule(){clearTimeout(timer);timer=setTimeout(advance,sceneMs);}
 function advance(){
  if(busy)return;clearTimeout(timer);busy=true;
  const target=(index+1)%clips.length,back=1-active,old=layers[active],next=layers[back];
  const show=()=>{
   next.removeEventListener("loadeddata",show);next.removeEventListener("error",onError);
   next.currentTime=0;next.playbackRate=1;play(next);next.classList.add("is-active");old.classList.remove("is-active");
   active=back;index=target;busy=false;failed.clear();schedule();
   setTimeout(()=>{old.pause();preload(old,(index+1)%clips.length);},fadeMs);
  };
  const onError=()=>{
   next.removeEventListener("loadeddata",show);next.removeEventListener("error",onError);busy=false;failed.add(target);
   if(failed.size<clips.length){index=target;advance();}
  };
  if(next.dataset.clipIndex===String(target)&&next.readyState>=2)show();
  else{next.addEventListener("loadeddata",show,{once:true});next.addEventListener("error",onError,{once:true});preload(next,target);}
 }
 first.src=clips[0].src;first.dataset.clipIndex="0";first.load();
 first.addEventListener("loadeddata",()=>{first.playbackRate=1;first.classList.add("is-active");play(first);preload(second,1);schedule();},{once:true});
 first.addEventListener("error",()=>{failed.add(0);index=0;advance();},{once:true});
})();


/* Iraq hotlines directory: independent searchable cards, grouped by category. */
(()=>{const grid=document.querySelector("#hotlineGrid"),search=document.querySelector("#hotlineSearch"),filters=document.querySelector("#hotlineFilters");if(!grid||!search||!filters)return;let records=[],active="all";const icons={emergency:"✚",security:"⬡",services:"⌂",banks:"▤",telecom:"⌁"};
const photoMap={
military:"https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=1000&q=82",
police:"https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&w=1000&q=82",
ambulance:"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=82",
fire:"https://images.unsplash.com/photo-1599708153386-62bf4f0be7f1?auto=format&fit=crop&w=1000&q=82",
medical:"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=82",
government:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
electric:"https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=82",
bank:"https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1000&q=82",
telecom:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=82",
transport:"https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=82",
justice:"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=82",
utility:"https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=82",
default:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=82"
};
function hotlinePhoto(item){const s=(item.title+" "+item.subtitle).toLowerCase();
if(/جيش|دفاع|عسكري|وزارة الدفاع|استخبارات.*دفاع/.test(s))return photoMap.military;
if(/شرطة|أمن|جريمة|مخابرات|نجدة|عمليات|مكافحة|سيطرة|مرور|حماية|بلاغات/.test(s))return photoMap.police;
if(/إطفاء|دفاع مدني/.test(s))return photoMap.fire;
if(/إسعاف|صحة|طبي|مستشفى/.test(s))return photoMap.ambulance;
if(/مصرف|بنك|دفع|مالي|بطاقة/.test(s))return photoMap.bank;
if(/اتصالات|هاتف|إنترنت|شبكة|زين|آسياسيل|كورك/.test(s))return photoMap.telecom;
if(/طيران|خطوط جوية|نقل/.test(s))return photoMap.transport;
if(/نزاهة|قضاء|محكمة|رقابة|شكاوى/.test(s))return photoMap.justice;
if(/كهرباء|طاقة|نفط|غاز/.test(s))return photoMap.electric;
if(/وزارة|محافظة|أمانة|حكومة|بلدية|خدمات|مؤسسة/.test(s))return photoMap.government;
return photoMap[item.category]||photoMap.default;}fetch("./data/iraq-hotlines.json").then(r=>{if(!r.ok)throw Error("directory");return r.json()}).then(data=>{records=data;render()}).catch(()=>{grid.innerHTML='<p class="detail-note">تعذر تحميل دليل الأرقام. حدّث الصفحة وحاول مجدداً.</p>'});function render(){const q=search.value.trim().toLowerCase(),rows=records.filter(x=>(active==="all"||x.category===active)&&[x.number,x.title,x.subtitle].join(" ").toLowerCase().includes(q));grid.innerHTML="";rows.forEach(item=>{const card=document.createElement("article");card.className="hotline-card";const photo=document.createElement("img");photo.className="hotline-photo";photo.src=hotlinePhoto(item);photo.alt="";photo.setAttribute("aria-hidden","true");photo.loading="lazy";photo.decoding="async";photo.addEventListener("error",()=>photo.remove(),{once:true});const icon=document.createElement("span");icon.className="hotline-icon hotline-"+item.category;icon.setAttribute("aria-hidden","true");icon.textContent=icons[item.category]||"•";const body=document.createElement("div");body.className="hotline-card-copy";const heading=document.createElement("h3");heading.textContent=item.title;const subtitle=document.createElement("p");subtitle.textContent=item.subtitle;const number=document.createElement("strong");number.className="hotline-number";number.dir="ltr";number.textContent=item.number;const status=document.createElement("small");status.className="hotline-verification";status.textContent=item.verification;const copy=document.createElement("button");copy.type="button";copy.className="hotline-copy";copy.textContent="نسخ الرقم";copy.setAttribute("aria-label","نسخ الرقم "+item.number);copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(item.number);copy.textContent="تم النسخ ✓";setTimeout(()=>copy.textContent="نسخ الرقم",1400)}catch{const ta=document.createElement("textarea");ta.value=item.number;ta.style.position="fixed";ta.style.opacity="0";document.body.append(ta);ta.select();try{document.execCommand("copy");copy.textContent="تم النسخ ✓"}catch{copy.textContent=item.number}ta.remove();setTimeout(()=>copy.textContent="نسخ الرقم",1400)}});body.append(heading,subtitle,number,status,copy);card.append(photo,icon,body);grid.append(card)});if(!rows.length)grid.innerHTML='<p class="detail-note">ما لقينا رقم مطابق. جرّب كلمة أو تصنيف ثاني.</p>';}
search.addEventListener("input",render);filters.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{active=button.dataset.hotlineCategory;filters.querySelectorAll("button").forEach(b=>{const on=b===button;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});render()}));})();

/* Whole-site scroll focus: blocks grow at the focal point and contract after passing. */
(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const selector=".hero-copy,.hero-art,.journey-heading,.map-section .section-head,.map-card,.province-panel,.news-section .section-head,.news-controls,.news-grid>* ,.news-foot,.sources-section .section-head,.source-grid>* ,.hotline-intro,.hotline-tools,.hotline-grid>* ,.hotline-disclaimer,footer>*";
const compact=.82,peak=1.075;let nodes=[],pending=false;
function collect(root=document){root.querySelectorAll(selector).forEach(el=>{if(!el.classList.contains("scroll-zoom-focus")){el.classList.add("scroll-zoom-focus");nodes.push(el)}})}
function update(){pending=false;const vh=window.innerHeight||1;nodes=nodes.filter(el=>el.isConnected);for(const el of nodes){const r=el.getBoundingClientRect(),center=r.top+r.height*.5;const progress=Math.max(0,Math.min(1,1-Math.abs(center-vh*.5)/(vh*.72)));el.style.setProperty("--scroll-focus-scale",(compact+(peak-compact)*progress).toFixed(3));el.style.setProperty("--scroll-focus-y",((vh*.5-center)*.025).toFixed(1)+"px")}}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}collect();schedule();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});new MutationObserver(()=>{collect();schedule()}).observe(document.querySelector("main")||document.body,{childList:true,subtree:true});
})();