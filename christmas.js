/* KvizToGo: false iskljucuje blagdanski efekt na svim povezanim stranicama. */
(()=>{
"use strict";
const CHRISTMAS_ENABLED=true;
if(!CHRISTMAS_ENABLED)return;
const colors=["#2f80ff","#22c55e","#ef4444","#facc15"];
const rand=(a,b)=>a+Math.random()*(b-a);
function make(tag,cls,parent){const e=document.createElement(tag);e.className=cls;e.setAttribute("aria-hidden","true");parent.appendChild(e);return e}
function init(){
if(!document.body||document.querySelector(".kz-xmas-snow"))return;
const snow=make("div","kz-xmas-snow",document.body);
for(let i=0;i<30;i++){const f=make("span","kz-xmas-flake",snow),d=rand(12,25);f.style.setProperty("--x",rand(0,100)+"%");f.style.setProperty("--size",(i%5===4?rand(9,15):rand(2,5))+"px");f.style.setProperty("--alpha",rand(.3,.8).toFixed(2));f.style.setProperty("--sway",rand(-38,38)+"px");f.style.setProperty("--duration",d+"s");f.style.setProperty("--delay",-rand(0,d)+"s");if(i%5===4)f.textContent="❄"}
const h=document.querySelector("header.site-header,.site-header,header.head,body > header");
if(!h)return;
if(getComputedStyle(h).position==="static")h.classList.add("kz-xmas-static-header");
const deco=make("div","kz-xmas-header",h);make("span","kz-xmas-wire",deco);const bulbs=make("div","kz-xmas-bulbs",deco);
const count=matchMedia("(max-width:768px)").matches?20:36;
for(let i=0;i<count;i++){const b=make("span","kz-xmas-bulb",bulbs);b.style.setProperty("--lamp",colors[i%colors.length]);b.style.setProperty("--delay",-rand(0,3.2)+"s")}
[7,25,72,92].forEach((x,i)=>{const b=make("span","kz-xmas-bauble",deco);b.style.setProperty("--x",x+"%");b.style.setProperty("--hang",(i%2===0?14:9)+"px");b.style.setProperty("--lamp",colors[i])});
const logo=h.querySelector(".brand-logo");if(logo){if(getComputedStyle(logo).position==="static")logo.classList.add("kz-xmas-logo-anchor");make("span","kz-xmas-logo-snow",logo)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
