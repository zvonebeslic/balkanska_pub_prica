/* KvizToGo: false iskljucuje blagdanski efekt na svim povezanim stranicama. */
(()=>{
"use strict";
const CHRISTMAS_ENABLED=true;
if(!CHRISTMAS_ENABLED)return;
const colors=["#2f80ff","#22c55e","#ef4444","#facc15"];
const rand=(a,b)=>a+Math.random()*(b-a);
function make(tag,cls,parent){const e=document.createElement(tag);e.className=cls;e.setAttribute("aria-hidden","true");parent.appendChild(e);return e}
/* Winter particle shapes, sizes and falling speeds adapted from Netlify1/season.js.
   No gusts, global wind or audio. */
function startRealisticSnow(){
  const snow=make("div","kz-xmas-snow",document.body);
  const mobile=matchMedia("(max-width:768px), (pointer:coarse)").matches;
  const groups=[
    {count:150,type:"ellipse",radiusRange:[.2,.7]},
    {count:120,type:"crumpled",radius:.4},
    {count:100,type:"ellipse",radius:.7},
    {count:40,type:"ellipse",radius:.85},
    {count:10,type:"crumpled",radius:.65}
  ];
  // Paint three reusable textures once. CSS moves the textures on compositor
  // layers; no animation-frame callbacks, viewport resize or canvas redraws.
  const width=Math.max(1,Math.round(document.documentElement.clientWidth||innerWidth));
  const height=Math.max(1,Math.round(Math.max(innerHeight,document.documentElement.clientHeight)));
  const density=mobile?0.52:1;
  const baseSize=width>=1024?Math.min(1.7,height/1000):1;
  const layers=[{weight:.35,speed:22},{weight:.35,speed:17},{weight:.30,speed:13}];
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
        // Wrap particles at both vertical edges so a tile repeats seamlessly.
        for(const offset of [0,-height,height]){
          if(offset!==0&&(offset<0?y<height-12:y>12))continue;
          ctx.beginPath();
          if(points.length){
            ctx.moveTo(x+points[0][0],y+offset+points[0][1]);
            for(let j=1;j<points.length;j++)ctx.lineTo(x+points[j][0],y+offset+points[j][1]);
            ctx.closePath();
          }else ctx.ellipse(x,y+offset,r*2,r*1.5,0,0,Math.PI*2);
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
