/* KvizToGo: false iskljucuje blagdanski efekt na svim povezanim stranicama. */
(()=>{
"use strict";
const CHRISTMAS_ENABLED=true;
if(!CHRISTMAS_ENABLED)return;
// Svi stilovi su ovdje: HTML treba samo jedan script tag.
const CHRISTMAS_CSS="/* KvizToGo blagdanski ukrasi */\n.kz-xmas-snow,.kz-xmas-snow *,.kz-xmas-header,.kz-xmas-header *,.kz-xmas-logo-snow{pointer-events:none!important;user-select:none!important}\n.kz-xmas-snow{position:fixed!important;inset:0 auto auto 0!important;width:100%!important;height:100vh!important;height:100lvh!important;z-index:2147483000!important;overflow:hidden!important;contain:layout paint style;opacity:1;isolation:isolate;margin:0!important;padding:0!important;border:0!important}\n.kz-xmas-snow-layer{position:absolute!important;inset:0 0 auto!important;width:100%;height:calc(100% + 640px);background-repeat:repeat;background-size:480px 640px;opacity:.8;will-change:transform;animation:kz-xmas-layer-fall var(--snow-duration) linear var(--snow-delay) infinite;transform:translate3d(0,-640px,0);margin:0!important;padding:0!important;border:0!important}\n@keyframes kz-xmas-layer-fall{from{transform:translate3d(0,-640px,0)}to{transform:translate3d(0,0,0)}}\n.kz-xmas-static-header,.kz-xmas-logo-anchor{position:relative}\n.kz-xmas-header{position:absolute;z-index:2;inset:auto 0 0;height:0;overflow:visible}\n.kz-xmas-wire{position:absolute;height:2px;left:0;right:0;top:-2px;background:linear-gradient(90deg,#23472e,#395c80,#23472e);opacity:.9}\n.kz-xmas-bulbs{position:absolute;display:flex;justify-content:space-around;align-items:flex-start;left:0;right:0;top:-1px}\n.kz-xmas-bulb{position:relative;width:7px;height:10px;flex:0 0 7px;border-radius:45% 45% 55% 55%;background:var(--lamp);box-shadow:0 0 7px var(--lamp),0 0 12px var(--lamp);animation:kz-xmas-twinkle 3.2s ease-in-out var(--delay) infinite}\n.kz-xmas-bulb::before{content:\"\";position:absolute;width:5px;height:3px;left:1px;top:-2px;border-radius:1px;background:#85929b}\n@keyframes kz-xmas-twinkle{0%,100%{opacity:.65}50%{opacity:1}}\n.kz-xmas-bauble{position:absolute;left:var(--x);top:0;width:17px;height:17px;margin-top:var(--hang);border-radius:50%;border:1px solid rgba(255,255,255,.24);background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.9),transparent 29%),linear-gradient(145deg,var(--lamp),#0b1220);box-shadow:0 2px 8px rgba(0,0,0,.35)}\n.kz-xmas-bauble::before{content:\"\";position:absolute;width:1px;height:var(--hang);left:50%;bottom:100%;background:#b8c3d1}\n.kz-xmas-bauble::after{content:\"\";position:absolute;width:6px;height:4px;left:5px;top:-3px;background:#b8c3d1;border-radius:2px 2px 0 0}\n.kz-xmas-logo-snow{position:absolute;top:0;left:4%;right:4%;height:4px;border-radius:50% 65% 45% 40%;background:linear-gradient(90deg,transparent,#e9f5ff 12%,#fff 33%,transparent 42%,#eef6ff 49%,#fff 72%,transparent 82%);filter:drop-shadow(0 0 3px rgba(183,216,255,.65))}\nbody.quiz-playing .kz-xmas-snow-layer,body.keyboard-active .kz-xmas-snow-layer{opacity:.15}\nbody.quiz-playing .kz-xmas-bauble,body.keyboard-active .kz-xmas-bauble{display:none}\nbody.quiz-playing .kz-xmas-bulb,body.keyboard-active .kz-xmas-bulb{height:6px;opacity:.7;animation:none}\n@media(max-width:768px){.kz-xmas-bauble{width:13px;height:13px}.kz-xmas-bauble::after{left:3px}}\n@media(prefers-reduced-motion:reduce){.kz-xmas-snow{display:none}.kz-xmas-snow-layer{animation:none}.kz-xmas-bulb{animation:none;opacity:.9}}\n";
function installChristmasStyles(){
  if(document.getElementById("kz-xmas-style"))return;
  const style=document.createElement("style");
  style.id="kz-xmas-style";
  style.textContent=CHRISTMAS_CSS;
  document.head.appendChild(style);
}

const colors=["#2f80ff","#22c55e","#ef4444","#facc15"];
const rand=(a,b)=>a+Math.random()*(b-a);
function make(tag,cls,parent){const e=document.createElement(tag);e.className=cls;e.setAttribute("aria-hidden","true");parent.appendChild(e);return e}
/* Winter particle shapes, sizes and falling speeds adapted from Netlify1/season.js.
   No gusts, global wind or audio. */
function startRealisticSnow(){
  const snow=make("div","kz-xmas-snow",document.body);
  const groups=[
    {count:150,type:"ellipse",radiusRange:[.2,.7]},
    {count:120,type:"crumpled",radius:.4},
    {count:100,type:"ellipse",radius:.7},
    {count:40,type:"ellipse",radius:.85},
    {count:10,type:"crumpled",radius:.65}
  ];
  // Paint three reusable textures once. CSS moves the textures on compositor
  // layers; no animation-frame callbacks, viewport resize or canvas redraws.
  // Fixed-size repeating textures: identical particle size, density and px/s
  // on every page, regardless of header height, scroll or virtual keyboard.
  const width=480,height=640;
  const density=.42;
  const baseSize=1;
  const layers=[{weight:.35,speed:18},{weight:.35,speed:14},{weight:.30,speed:11}];
  for(const layer of layers){
    const tile=document.createElement("canvas");
    tile.width=width;tile.height=height;
    const ctx=tile.getContext("2d");
    if(!ctx)continue;
    ctx.fillStyle="#fff";
    for(const group of groups){
      const count=Math.round(group.count*density*layer.weight);
      for(let i=0;i<count;i++){
        const x=rand(0,width),y=rand(0,height),r=(group.radius||rand(...group.radiusRange))*baseSize;
        ctx.globalAlpha=rand(.6,1);
        const points=[];
        if(group.type==="crumpled"){
          for(let j=0;j<6;j++){
            const a=j*Math.PI/3+Math.random()*.5,rr=r*4+Math.random()*2;
            points.push([Math.cos(a)*rr,Math.sin(a)*rr]);
          }
        }
        // Seamless repeating texture in both directions.
        const xs=[0],ys=[0];
        if(x<12)xs.push(width);
        if(x>width-12)xs.push(-width);
        if(y<12)ys.push(height);
        if(y>height-12)ys.push(-height);
        for(const dx of xs)for(const dy of ys){
          ctx.beginPath();
          if(points.length){
            ctx.moveTo(x+dx+points[0][0],y+dy+points[0][1]);
            for(let j=1;j<points.length;j++)ctx.lineTo(x+dx+points[j][0],y+dy+points[j][1]);
            ctx.closePath();
          }else ctx.ellipse(x+dx,y+dy,r*2,r*1.5,0,0,Math.PI*2);
          ctx.fill();
        }
      }
    }
    const el=make("div","kz-xmas-snow-layer",snow);
    el.style.backgroundImage="url("+tile.toDataURL("image/png")+")";
    el.style.setProperty("--snow-duration",layer.speed+"s");
    el.style.setProperty("--snow-delay",-rand(0,layer.speed)+"s");
  }
}
function init(){
if(!document.body||document.querySelector(".kz-xmas-snow"))return;
installChristmasStyles();
startRealisticSnow();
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
