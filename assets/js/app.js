const provinces=[
["نينوى",172,142,"الموصل","المدينة القديمة"],
["دهوك",256,90,"دهوك","جبال كردستان"],
["أربيل",319,126,"أربيل","قلعة أربيل"],
["السليمانية",383,166,"السليمانية","المدينة الجبلية"],
["حلبجة",425,205,"حلبجة","طبيعة كردستان"],
["كركوك",326,210,"كركوك","قلعة كركوك"],
["الأنبار",112,302,"الرمادي","امتداد الفرات"],
["صلاح الدين",227,252,"تكريت","نهر دجلة"],
["ديالى",373,270,"بعقوبة","بساتين ديالى"],
["بغداد",302,326,"بغداد","العاصمة العراقية"],
["بابل",270,378,"الحلة","آثار بابل"],
["كربلاء",190,390,"كربلاء","المدينة المقدسة"],
["النجف",176,450,"النجف","مدينة النجف"],
["القادسية",250,467,"الديوانية","أرض القادسية"],
["المثنى",299,546,"السماوة","بادية السماوة"],
["ذي قار",369,483,"الناصرية","أهوار الجنوب"],
["ميسان",438,405,"العمارة","أهوار ميسان"],
["واسط",375,348,"الكوت","ضفاف دجلة"],
["البصرة",439,536,"البصرة","شط العرب"]
];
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
const pointLayer=document.querySelector("#provincePoints"),quick=document.querySelector("#provinceQuick"),select=document.querySelector("#newsProvince");
provinces.forEach((p,i)=>{const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.classList.add("province-point");g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label","محافظة "+p[0]);g.dataset.index=i;const halo=document.createElementNS(g.namespaceURI,"circle");halo.setAttribute("class","halo");halo.setAttribute("cx",p[1]);halo.setAttribute("cy",p[2]);halo.setAttribute("r","13");const dot=document.createElementNS(g.namespaceURI,"circle");dot.setAttribute("class","dot");dot.setAttribute("cx",p[1]);dot.setAttribute("cy",p[2]);dot.setAttribute("r","5");const text=document.createElementNS(g.namespaceURI,"text");text.setAttribute("x",p[1]+9);text.setAttribute("y",p[2]+4);text.textContent=p[0];g.append(halo,dot,text);g.addEventListener("click",()=>showProvince(i));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showProvince(i)}});pointLayer.append(g);const b=document.createElement("button");b.className="mini-province";b.textContent=p[0];b.onclick=()=>showProvince(i);quick.append(b);const o=document.createElement("option");o.value=p[0];o.textContent=p[0];select.append(o)});
function showProvince(i){const p=provinces[i],panel=document.querySelector("#provincePanel");pointLayer.querySelectorAll(".province-point").forEach(el=>el.classList.toggle("selected",Number(el.dataset.index)===i));panel.innerHTML="";const wrap=document.createElement("div");wrap.className="province-detail";wrap.innerHTML='<div class="detail-head"><span class="kicker">IRAQ / GOVERNORATE</span><span class="governorate-no">محافظة '+String(i+1).padStart(2,"0")+'</span></div><h3>'+p[0]+'</h3><p>مركز المحافظة: '+p[3]+'<br>معلم محلي: '+p[4]+'</p><div class="detail-actions"><a href="https://ur.gov.iq/" target="_blank" rel="noopener">الخدمات الحكومية ↗</a><button id="filterThis">أخبار المحافظة</button><button id="saveThis">☆ حفظ المحافظة</button><a href="https://ina.iq/" target="_blank" rel="noopener">الأخبار العراقية ↗</a></div><div class="detail-note">الدليل المحلي يتوسع بإضافة روابط الديوان والجامعات والمستشفيات والمصادر الرسمية الخاصة بكل محافظة بعد التحقق منها.</div>';panel.append(wrap);wrap.querySelector("#filterThis").onclick=()=>{select.value=p[0];document.querySelector("#newsSection").scrollIntoView({behavior:"smooth"});renderNews()};wrap.querySelector("#saveThis").onclick=()=>{let saved=[];try{saved=JSON.parse(localStorage.getItem("nabdh-favorites")||"[]")}catch{}if(!saved.includes(p[0]))saved.push(p[0]);try{localStorage.setItem("nabdh-favorites",JSON.stringify(saved));toast("انحفظت "+p[0]+" ضمن محافظاتك المفضلة")}catch{toast("تعذر الحفظ على هذا الجهاز")}}}
function drawSources(){const grid=document.querySelector("#sourceGrid");sources.forEach(s=>{const a=document.createElement("article");a.className="source-card";a.innerHTML='<span class="source-type">'+s.type+'</span><b>'+s.name+'</b><p>'+s.desc+'</p><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a>';grid.append(a)})}
let activeKind="all";document.querySelectorAll("#newsChips button").forEach(b=>b.onclick=()=>{activeKind=b.dataset.kind;document.querySelectorAll("#newsChips button").forEach(x=>x.classList.toggle("active",x===b));renderNews()});
function renderNews(){const q=document.querySelector("#newsSearch").value.trim().toLowerCase(),province=select.value,grid=document.querySelector("#newsGrid");grid.innerHTML="";const rows=feeds.filter(f=>(activeKind==="all"||f.kind===activeKind)&&(province==="all"||f.prov==="all"||f.prov===province)&&(!q||(f.title+" "+f.desc+" "+f.source).toLowerCase().includes(q)));rows.forEach(f=>{const a=document.createElement("article");a.className="news-card";a.innerHTML='<div class="news-meta"><span>'+({official:"مصدر رسمي",local:"محلي",service:"خدمات"}[f.kind])+'</span><span>'+(f.prov==="all"?"العراق":f.prov)+'</span></div><h3>'+f.title+'</h3><p>'+f.desc+'</p><a href="'+f.url+'" target="_blank" rel="noopener noreferrer">تابع من المصدر: '+f.source+' ↗</a>';grid.append(a)});if(!rows.length)grid.innerHTML='<div class="detail-note">ماكو مصدر مطابق للبحث الحالي. جرّب فلتر آخر.</div>'}
select.onchange=renderNews;document.querySelector("#newsSearch").oninput=renderNews;function toast(t){const el=document.querySelector("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}drawSources();renderNews();document.querySelector("#menuBtn").onclick=()=>document.querySelector("#nav").classList.toggle("show");