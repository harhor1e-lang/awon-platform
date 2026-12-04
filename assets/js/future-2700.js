/* Nabdh Iraq · 2700 innovation roadmap. Ideas are proposals, not claims of live services. */
(()=>{
"use strict";
const domains=[
["المحافظات والخرائط","الخرائط والبيانات الجغرافية"],["الخدمات المدنية","المعاملات والخدمات العامة"],["التعليم والمعرفة","التعلّم والبحث"],["الصحة والرفاه","المعلومات الصحية العامة"],["الاقتصاد والعمل","فرص ومشاريع"],["الذكاء الاصطناعي","مساعدات ذكية مسؤولة"],["البيئة والمناخ","الاستدامة والمخاطر"],["السياحة والتراث","المواقع والذاكرة العراقية"],["الزراعة والمياه","الأمن الغذائي والمائي"],["النقل والتنقل","الطرق والمواصلات"],["المدن الذكية","البنية الحضرية"],["السلامة والاستجابة","التوعية والطوارئ"],["الطاقة والتقنية","حلول الطاقة"],["الثقافة والفنون","الإبداع واللغة"],["المجتمع والتطوع","المشاركة المجتمعية"],["البيانات المفتوحة","المصادر والتحقق"],["إمكانية الوصول","تصميم للجميع"],["البحث والابتكار","المختبرات والأفكار"],["التجارة المحلية","الأسواق والخدمات"],["تطوير المنصة","الأداء والخصوصية"]];
const capabilities=[
"لوحة معلومات موحّدة","تخصيص حسب المحافظة","بحث دلالي متعدد اللغات","مساعد يشرح المصدر","تحديث آلي موثّق","تنبيهات اختيارية","مقارنة زمنية للبيانات","خريطة تفاعلية ثلاثية الأبعاد","مسار وصول واضح","حفظ العناصر المهمة",
"واجهة صوتية عربية","دعم اللهجات العراقية","وضع اتصال ضعيف","حزمة بيانات خفيفة","تجربة دون اتصال","واجهة ملائمة لقارئ الشاشة","تحكم بالحركة والوميض","ملخص قابل للمشاركة","سجل تغييرات شفاف","مؤشر جودة البيانات",
"ربط الجهات الرسمية","دليل إجراءات مبسّط","مواعيد وخطوات الخدمة","تتبع حالة بإذن المستخدم","نموذج موحّد آمن","تذكير بالمواعيد","مركز أسئلة شائعة","اقتراح خدمة مرتبطة","تجربة مستخدم موحّدة","واجهة للأجهزة القابلة للارتداء",
"تحليل اتجاهات غير شخصي","عرض بيانات مفتوحة","مقارنة بين المناطق","لوحة للباحثين","مصادر قابلة للتدقيق","ملاحظات مجتمعية موثّقة","مراجعة بشرية للمحتوى","كشف الروابط المنتهية","إبلاغ عن معلومة خاطئة","تاريخ آخر تحقق",
"محاكاة تعليمية تفاعلية","مختبر افتراضي آمن","توصيات تعلم اختيارية","مساحة للمشاريع الطلابية","دليل مهارات المستقبل","محتوى عراقي محلي","أرشيف رقمي للتراث","جولة افتراضية للمواقع","دليل فرص محلية","تكامل مع أدوات مفتوحة"
];
const items=domains.flatMap((d,di)=>capabilities.map((c,ci)=>({id:di*50+ci+1,domain:d[0],description:d[1],title:c,code:`N27-${String(di+1).padStart(2,"0")}-${String(ci+1).padStart(2,"0")}`})));
const stateKey="nabdh-2700-roadmap-v1";
let saved={};
try{saved=JSON.parse(localStorage.getItem(stateKey)||"{}");if(!saved||typeof saved!=="object")saved={}}catch{saved={}}
const section=document.querySelector("#futureSection");
if(!section)return;
const search=section.querySelector("#futureSearch"),filter=section.querySelector("#futureDomain"),grid=section.querySelector("#futureGrid"),count=section.querySelector("#futureCount"),progress=section.querySelector("#futureProgress"),reset=section.querySelector("#futureReset");
domains.forEach(d=>{const o=document.createElement("option");o.value=d[0];o.textContent=d[0];filter.append(o)});
function render(){
 const q=search.value.trim().toLocaleLowerCase("ar"),domain=filter.value;
 const visible=items.filter(x=>(domain==="all"||x.domain===domain)&&(!q||(x.title+" "+x.domain+" "+x.description+" "+x.code).toLocaleLowerCase("ar").includes(q)));
 count.textContent=`عرض ${visible.length.toLocaleString("ar")} من ${items.length.toLocaleString("ar")} فكرة منظّمة`;
 const done=Object.values(saved).filter(v=>v==="done").length;
 progress.textContent=`${done.toLocaleString("ar")} فكرة أُنجزت يدوياً · ${Object.keys(saved).length.toLocaleString("ar")} محفوظة الحالة`;
 grid.replaceChildren();
 visible.slice(0,120).forEach(x=>{
 const card=document.createElement("article");card.className="future-card";
 const meta=document.createElement("div");meta.className="future-meta";meta.textContent=x.code+" · "+x.domain;
 const h=document.createElement("h3");h.textContent=x.title;
 const p=document.createElement("p");p.textContent=x.description+" — تصور مستقبلي يحتاج دراسة وجدوى ومصدر بيانات قبل اعتماده.";
 const b=document.createElement("button");b.type="button";b.className="future-state";b.dataset.id=x.id;
 const status=saved[x.id]||"idea";b.textContent=status==="done"?"✓ أُنجز":"＋ أضف إلى قائمة التطوير";b.setAttribute("aria-pressed",String(status==="done"));
 b.addEventListener("click",()=>{if(saved[x.id]==="done")delete saved[x.id];else saved[x.id]="done";try{localStorage.setItem(stateKey,JSON.stringify(saved))}catch{}render()});
 card.append(meta,h,p,b);grid.append(card);
 });
 if(visible.length>120){const note=document.createElement("p");note.className="future-limit";note.textContent="تظهر أول 120 نتيجة لتبقى الصفحة سريعة؛ استخدم البحث لتضييق القائمة.";grid.append(note)}
}
search.addEventListener("input",render);filter.addEventListener("change",render);
reset.addEventListener("click",()=>{saved={};try{localStorage.removeItem(stateKey)}catch{}render()});
render();
})();