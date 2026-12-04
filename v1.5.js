/* Open Retail India V1.5 — navigation and dashboard preferences */
(()=>{
"use strict";
const KEY="open-retail-india-ui-v1-5";
const defaults={theme:"light",hidden:[],background:"",overlay:0.86};
let prefs;try{prefs={...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{prefs={...defaults}}
const $=s=>document.querySelector(s);
const save=()=>localStorage.setItem(KEY,JSON.stringify(prefs));
const panels=[...document.querySelectorAll("main.container > section.panel")];
const ids=["quick","inventory","activity","partners","purchases","operations","audit","finance"];
const names=["Quick actions","Inventory","Invoice history","Customers & suppliers","Purchases","Stock operations","Stock activity","Finance"];
panels.forEach((p,i)=>{if(ids[i])p.id=p.id||ids[i]+"Panel";p.dataset.widget=ids[i]||"panel"+i});
const stats=$(".stats");if(stats)stats.dataset.widget="stats";
const nav=document.createElement("nav");nav.className="section-nav";nav.setAttribute("aria-label","Main sections");
const links=[["#top","Overview"],...panels.map((p,i)=>["#"+p.id,names[i]||"Section"])];
nav.innerHTML=links.map(([href,label])=>'<a href="'+href+'">'+label+'</a>').join("");
const header=$(".topbar");header.id="top";header.after(nav);
const customize=document.createElement("button");customize.className="icon-btn customize-btn";customize.id="customizeDashboard";customize.textContent="⚙ Customize";
header.querySelector(".top-actions").append(customize);
const dialog=document.createElement("dialog");dialog.id="dashboardSettings";
dialog.innerHTML='<form method="dialog"><div class="dialog-head"><div><p class="eyebrow">WORKSPACE</p><h2>Dashboard settings</h2></div><button class="close" value="cancel" aria-label="Close">×</button></div><div class="settings-group"><h3>Appearance</h3><div class="settings-options"><label><input type="radio" name="theme" value="light"> Light</label><label><input type="radio" name="theme" value="dark"> Dark</label><label><input type="radio" name="theme" value="grey"> Grey</label></div></div><div class="settings-group"><h3>Dashboard sections</h3><div id="widgetChoices" class="settings-options"></div></div><div class="settings-group"><h3>Background image</h3><input id="backgroundFile" type="file" accept="image/jpeg,image/png,image/webp"><label>Readability overlay <input id="overlayRange" type="range" min="55" max="96" value="86"></label><button type="button" class="mini-btn" id="removeBackground">Remove background</button></div><button class="submit-btn" id="saveDashboard" value="save">Save settings</button></form>';
document.body.append(dialog);
$("#widgetChoices").innerHTML=[["stats","Overview metrics"],...ids.map((id,i)=>[id,names[i]])].map(([id,label])=>'<label><input type="checkbox" data-widget-toggle="'+id+'"> '+label+'</label>').join("");
function apply(){
document.body.classList.toggle("dark",prefs.theme==="dark");
document.body.classList.toggle("grey-theme",prefs.theme==="grey");
document.body.classList.toggle("custom-background",!!prefs.background);
if(prefs.background)document.body.style.setProperty("--dashboard-bg",'url("'+prefs.background+'")');
else document.body.style.removeProperty("--dashboard-bg");
document.body.style.setProperty("--bg-overlay",String(prefs.overlay));
document.querySelectorAll("[data-widget]").forEach(el=>el.classList.toggle("is-hidden",prefs.hidden.includes(el.dataset.widget)));
dialog.querySelectorAll('[name="theme"]').forEach(x=>x.checked=x.value===prefs.theme);
dialog.querySelectorAll("[data-widget-toggle]").forEach(x=>x.checked=!prefs.hidden.includes(x.dataset.widget));
$("#overlayRange").value=Math.round(prefs.overlay*100);
}
customize.addEventListener("click",()=>{apply();dialog.showModal()});
$("#backgroundFile").addEventListener("change",e=>{
const file=e.target.files&&e.target.files[0];if(!file)return;
if(!/^image\/(jpeg|png|webp)$/.test(file.type)){alert("Choose a JPG, PNG or WebP image.");return}
if(file.size>1800000){alert("Choose an image smaller than 1.8 MB.");e.target.value="";return}
const reader=new FileReader();reader.onload=()=>{prefs.background=reader.result;apply()};reader.readAsDataURL(file);
});
$("#removeBackground").addEventListener("click",()=>{prefs.background="";$("#backgroundFile").value="";apply()});
$("#saveDashboard").addEventListener("click",e=>{
e.preventDefault();
prefs.theme=dialog.querySelector('[name="theme"]:checked')?.value||"light";
prefs.hidden=[...dialog.querySelectorAll("[data-widget-toggle]:not(:checked)")].map(x=>x.dataset.widget);
prefs.overlay=Number($("#overlayRange").value)/100;
save();apply();dialog.close();
});
nav.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;nav.querySelectorAll("a").forEach(x=>x.classList.toggle("active",x===a))});
apply();
})();