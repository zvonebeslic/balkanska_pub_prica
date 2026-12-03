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
  const canvas=make("canvas","kz-xmas-snow",document.body);
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const mobile=matchMedia("(max-width: 768px), (pointer: coarse)");
  const groups=[
    {count:150,type:"ellipse",radiusRange:[.2,.7]},
    {count:120,type:"crumpled",radius:.4},
    {count:100,type:"ellipse",radius:.7},
    {count:40,type:"ellipse",radius:.85},
    {count:10,type:"crumpled",radius:.65}
  ];
  let width=0,height=0,frame=0,last=0,resizeTimer=0,flakes=[],sprites=[];
  // Render each snow shape once; animation only moves the prepared sprites.
  function sprite(group,dpr){
    const baseSize=width>=1024?Math.min(1.7,height/1000):1;
    const r=(group.radius||rand(...group.radiusRange))*baseSize;
    const size=24;
    const tile=document.createElement("canvas");
    tile.width=tile.height=Math.ceil(size*dpr);
    const g=tile.getContext("2d");
    const actual=tile.width/size;
    g.setTransform(actual,0,0,actual,tile.width/2,tile.height/2);
    g.fillStyle="#fff";g.globalAlpha=rand(.6,1);
    g.beginPath();
    if(group.type==="crumpled"){
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3+Math.random()*.5,rr=r*4+Math.random()*2;
        if(i===0)g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);
        else g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);
      }
      g.closePath();
    }else g.ellipse(0,0,r*2,r*1.5,0,0,Math.PI*2);
    g.fill();
    return {tile,size};
  }
  function resize(){
    const rect=canvas.getBoundingClientRect(),w=Math.round(rect.width),h=Math.round(rect.height);
    if(w<1||h<1||(w===width&&h===height))return;
    const oldWidth=width,oldHeight=height;
    width=w;height=h;
    const dpr=mobile.matches?1:Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    sprites=groups.map(group=>Array.from({length:10},()=>sprite(group,dpr)));
    if(oldWidth&&oldHeight){
      for(const f of flakes){f.x*=width/oldWidth;f.y*=height/oldHeight;}
    }
    // Same shapes and proportions as Netlify1, with fewer particles on phones.
    const density=mobile.matches ? 0.52 : 1;
    const existing=groups.map((_,i)=>flakes.filter(f=>f.group===i));
    flakes=[];
    groups.forEach((group,i)=>{
      const count=Math.round(group.count*density);
      for(let j=0;j<count;j++){
        flakes.push(existing[i][j]||{group:i,variant:Math.floor(rand(0,10)),x:rand(0,width),y:rand(0,height),speed:rand(.8,1.4),drift:rand(-.14,.14),phase:rand(0,Math.PI*2),sway:rand(.025,.13)});
      }
    });
  }
  function draw(now){
    frame=0;
    if(document.hidden||motion.matches)return;
    if(!width||!height){resize();frame=requestAnimationFrame(draw);return;}
    const elapsed=last?Math.min(40,now-last):16.67;
    last=now;
    const scale=elapsed/16.67;
    ctx.clearRect(0,0,width,height);
    for(const f of flakes){
      f.y+=f.speed*(height/800)*scale;
      f.phase+=.012*scale;
      f.x+=(f.drift+Math.sin(f.phase)*f.sway)*scale;
      if(f.x>width+12)f.x=-12;
      if(f.x< -12)f.x=width+12;
      if(f.y>height+12){f.y=-12;f.x=rand(0,width);}
      const s=sprites[f.group][f.variant];
      ctx.drawImage(s.tile,f.x-s.size/2,f.y-s.size/2,s.size,s.size);
    }
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    if(frame){cancelAnimationFrame(frame);frame=0;}
    last=0;
    if(document.hidden||motion.matches){ctx.clearRect(0,0,width,height);return;}
    resize();frame=requestAnimationFrame(draw);
  }
  function scheduleResize(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{if(!document.hidden&&!motion.matches)resize();},180);
  }
  window.addEventListener("resize",scheduleResize,{passive:true});
  document.addEventListener("visibilitychange",sync);
  if(motion.addEventListener)motion.addEventListener("change",sync);
  else if(motion.addListener)motion.addListener(sync);
  sync();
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
