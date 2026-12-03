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
const landmarkQueries=["Mosul old city Nineveh Iraq","Dohuk mountains Iraq","Erbil citadel Iraq","Sulaymaniyah Azmar mountain Iraq","Halabja memorial Iraq","Kirkuk citadel Iraq","Anbar Habbaniyah Iraq landscape","Samarra Great Mosque Salah al Din Iraq","Diyala orchards Iraq","Baghdad historical landmark Iraq","Babylon ancient ruins Iraq","Karbala shrine Iraq","Najaf Imam Ali shrine Iraq","Qadisiyah Iraq landmark","Muthanna Samawah desert Iraq","Ur ziggurat Dhi Qar Iraq","Maysan Iraqi marshes","Wasit Kut Tigris Iraq","Basra Shatt al Arab Iraq"];
const landmarkImages=Array(provinces.length).fill(null),photoPromises=Array(provinces.length).fill(null);
function getLandmark(i){
 if(photoPromises[i])return photoPromises[i];
 photoPromises[i]=(async()=>{try{
  const url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(landmarkQueries[i])+"&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*";
  const res=await fetch(url);if(!res.ok)return null;const data=await res.json();
  const page=Object.values(data.query?.pages||{}).find(x=>x.imageinfo?.[0]?.thumburl);
  if(!page)return null;return landmarkImages[i]={url:page.imageinfo[0].thumburl,title:page.title.replace(/^File:/,"").replace(/_/g," ")};
 }catch{return null}})();return photoPromises[i];
}
function project(lon,lat,b){const x=lon*lonFactor,y=lat,s=Math.min((mapW-38)/(b.maxX-b.minX),(mapH-38)/(b.maxY-b.minY));return[(mapW-(b.maxX-b.minX)*s)/2+(x-b.minX)*s,(mapH-(b.maxY-b.minY)*s)/2+(b.maxY-y)*s]}
function ringsOf(g){return g.type==="Polygon"?g.coordinates:g.type==="MultiPolygon"?g.coordinates.flat():[]}
function polygonPath(rings,b){return rings.map(r=>r.map((p,i)=>{const [x,y]=project(p[0],p[1],b);return(i?"L":"M")+x.toFixed(2)+","+y.toFixed(2)}).join("")+"Z").join("")}
function svg(tag,attrs,parent){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.append(e);return e}
function renderGeoMap(geo){
 const coords=geo.features.flatMap(f=>ringsOf(f.geometry).flat()).filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])).map(p=>[p[0]*lonFactor,p[1]]);
 const b={minX:Math.min(...coords.map(p=>p[0])),maxX:Math.max(...coords.map(p=>p[0])),minY:Math.min(...coords.map(p=>p[1])),maxY:Math.max(...coords.map(p=>p[1]))};
 pointLayer.innerHTML="";quick.innerHTML="";select.querySelectorAll("option:not(:first-child)").forEach(o=>o.remove());
 const byIso=new Map(geo.features.map(f=>[f.properties.shapeISO,f]));
 mapSvg.classList.add("map-ready");
 provinces.forEach((p,i)=>{
  const g=svg("g",{class:"province-point","data-index":i,tabindex:0,role:"button","aria-label":"محافظة "+p[0]},pointLayer),f=byIso.get(p[5]);
  if(f){const path=svg("path",{class:"province-shape",d:polygonPath(ringsOf(f.geometry),b)},g);try{const length=path.getTotalLength();path.style.setProperty("--path-length",length);path.style.strokeDasharray=length;path.style.strokeDashoffset=length;path.style.animationDelay=(i*38)+"ms"}catch{}}
  const [x,y]=project(p[2],p[1],b);
  svg("circle",{class:"halo",cx:x,cy:y,r:14},g);
  const thumb=svg("image",{class:"province-landmark-thumb",x:x-10,y:y-10,width:20,height:20,preserveAspectRatio:"xMidYMid slice"},g);
  getLandmark(i).then(photo=>{if(photo&&thumb.isConnected){thumb.setAttribute("href",photo.url);thumb.style.opacity="1";}});
  svg("circle",{class:"dot",cx:x,cy:y,r:2.3},g);
  const right=x>mapW*.65,t=svg("text",{x:x+(right?-8:8),y:y-6,"text-anchor":right?"end":"start"},g);t.textContent=p[0];
  g.onclick=()=>showProvince(i);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showProvince(i)}};
  const btn=document.createElement("button");btn.className="mini-province";btn.textContent=p[0];btn.onclick=()=>showProvince(i);quick.append(btn);
  const o=document.createElement("option");o.value=p[0];o.textContent=p[0];select.append(o)
 });
 mapSvg.setAttribute("viewBox","0 0 "+mapW+" "+mapH);
 requestAnimationFrame(()=>mapSvg.classList.add("map-revealed"));
}
fetch("./data/iraq-adm1.geojson").then(r=>{if(!r.ok)throw Error("geo");return r.json()}).then(renderGeoMap).catch(()=>{pointLayer.innerHTML='<text x="260" y="300" text-anchor="middle" fill="#f0dca9">تعذر تحميل بيانات الخريطة</text>';toast("تعذر تحميل الخريطة الجغرافية؛ تأكد من اكتمال النشر.")});
function showProvince(i){const p=provinces[i],panel=document.querySelector("#provincePanel");pointLayer.querySelectorAll(".province-point").forEach(el=>el.classList.toggle("selected",Number(el.dataset.index)===i));panel.innerHTML="";const wrap=document.createElement("div");wrap.className="province-detail";wrap.innerHTML='<div class="detail-head"><span class="kicker">IRAQ / GOVERNORATE</span><span class="governorate-no">محافظة '+String(i+1).padStart(2,"0")+'</span></div><h3>'+p[0]+'</h3><p>مركز المحافظة: '+p[3]+'<br>معلم محلي: '+p[4]+'</p><div class="detail-actions"><a href="https://ur.gov.iq/" target="_blank" rel="noopener">الخدمات الحكومية ↗</a><button id="filterThis">أخبار المحافظة</button><button id="saveThis">☆ حفظ المحافظة</button><a href="https://ina.iq/" target="_blank" rel="noopener">الأخبار العراقية ↗</a></div><div class="detail-note">الدليل المحلي يتوسع بإضافة روابط الديوان والجامعات والمستشفيات والمصادر الرسمية الخاصة بكل محافظة بعد التحقق منها.</div>';panel.append(wrap);
 getLandmark(i).then(photo=>{if(!photo||!wrap.isConnected)return;const img=document.createElement("img");img.className="landmark-photo";img.src=photo.url;img.alt="معلم حقيقي من محافظة "+p[0];img.loading="lazy";const caption=document.createElement("div");caption.className="photo-caption";caption.textContent="الصورة: "+photo.title+" · ويكيميديا كومنز";wrap.insertBefore(img,wrap.querySelector(".detail-actions"));wrap.insertBefore(caption,wrap.querySelector(".detail-actions"));});
 wrap.querySelector("#filterThis").onclick=()=>{select.value=p[0];document.querySelector("#newsSection").scrollIntoView({behavior:"smooth"});renderNews()};wrap.querySelector("#saveThis").onclick=()=>{let saved=[];try{saved=JSON.parse(localStorage.getItem("nabdh-favorites")||"[]")}catch{}if(!saved.includes(p[0]))saved.push(p[0]);try{localStorage.setItem("nabdh-favorites",JSON.stringify(saved));toast("انحفظت "+p[0]+" ضمن محافظاتك المفضلة")}catch{toast("تعذر الحفظ على هذا الجهاز")}}}
function drawSources(){const grid=document.querySelector("#sourceGrid");sources.forEach(s=>{const a=document.createElement("article");a.className="source-card";a.innerHTML='<span class="source-type">'+s.type+'</span><b>'+s.name+'</b><p>'+s.desc+'</p><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a>';grid.append(a)})}
let activeKind="all";document.querySelectorAll("#newsChips button").forEach(b=>b.onclick=()=>{activeKind=b.dataset.kind;document.querySelectorAll("#newsChips button").forEach(x=>x.classList.toggle("active",x===b));renderNews()});
function renderNews(){const q=document.querySelector("#newsSearch").value.trim().toLowerCase(),province=select.value,grid=document.querySelector("#newsGrid");grid.innerHTML="";const rows=feeds.filter(f=>(activeKind==="all"||f.kind===activeKind)&&(province==="all"||f.prov==="all"||f.prov===province)&&(!q||(f.title+" "+f.desc+" "+f.source).toLowerCase().includes(q)));rows.forEach(f=>{const a=document.createElement("article");a.className="news-card";a.innerHTML='<div class="news-meta"><span>'+({official:"مصدر رسمي",local:"محلي",service:"خدمات"}[f.kind])+'</span><span>'+(f.prov==="all"?"العراق":f.prov)+'</span></div><h3>'+f.title+'</h3><p>'+f.desc+'</p><a href="'+f.url+'" target="_blank" rel="noopener noreferrer">تابع من المصدر: '+f.source+' ↗</a>';grid.append(a)});if(!rows.length)grid.innerHTML='<div class="detail-note">ماكو مصدر مطابق للبحث الحالي. جرّب فلتر آخر.</div>'}
select.onchange=renderNews;document.querySelector("#newsSearch").oninput=renderNews;function toast(t){const el=document.querySelector("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}drawSources();renderNews();document.querySelector("#menuBtn").onclick=()=>document.querySelector("#nav").classList.toggle("show");