(()=>{"use strict";
const THEME_KEY="nabdh-pref-theme-v1",MOTION_KEY="nabdh-pref-motion-v1";
const root=document.documentElement,body=document.body;
const trigger=document.getElementById("experienceSettingsTrigger"),panel=document.getElementById("experienceSettingsPanel"),close=document.getElementById("experienceSettingsClose"),themeButton=document.getElementById("experienceThemeToggle"),motionButton=document.getElementById("experienceMotionToggle"),themeDescription=document.getElementById("experienceThemeDescription"),reset=document.getElementById("experienceSettingsReset");
if(!trigger||!panel||!themeButton||!motionButton)return;
const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,value);return true}catch{return false}};
function applyTheme(theme){if(theme==="dark")body.setAttribute("data-theme","dark");else body.removeAttribute("data-theme");themeButton.setAttribute("aria-checked",String(theme==="dark"));themeButton.textContent=theme==="dark"?"ليلي · مفعّل":"نهاري";themeDescription.textContent=theme==="dark"?"ليلي":"نهاري";const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==="dark"?"#071522":"#f4f8fc"}
function applyMotion(motion){if(motion==="calm")body.setAttribute("data-motion","calm");else body.removeAttribute("data-motion");motionButton.setAttribute("aria-checked",String(motion==="calm"));motionButton.textContent=motion==="calm"?"هادئة · مفعّلة":"حركة كاملة"}
applyTheme(read(THEME_KEY,"light"));applyMotion(read(MOTION_KEY,"full"));
function open(){panel.hidden=false;trigger.setAttribute("aria-expanded","true");close?.focus()}
function shut(){panel.hidden=true;trigger.setAttribute("aria-expanded","false");trigger.focus()}
trigger.addEventListener("click",()=>panel.hidden?open():shut());close?.addEventListener("click",shut);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden)shut()});
document.addEventListener("pointerdown",event=>{if(!panel.hidden&&!panel.contains(event.target)&&!trigger.contains(event.target)){panel.hidden=true;trigger.setAttribute("aria-expanded","false")}});
themeButton.addEventListener("click",()=>{const next=body.getAttribute("data-theme")==="dark"?"light":"dark";applyTheme(next);if(!write(THEME_KEY,next))window.alert("تعذر حفظ التفضيل في هذا المتصفح. سيبقى فعالاً حتى تغلق الصفحة.")});
motionButton.addEventListener("click",()=>{const next=body.getAttribute("data-motion")==="calm"?"full":"calm";applyMotion(next);if(!write(MOTION_KEY,next))window.alert("تعذر حفظ التفضيل في هذا المتصفح. سيبقى فعالاً حتى تغلق الصفحة.")});
reset.addEventListener("click",()=>{try{localStorage.removeItem(THEME_KEY);localStorage.removeItem(MOTION_KEY)}catch{}applyTheme("light");applyMotion("full");});
})();