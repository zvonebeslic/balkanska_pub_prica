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
  const flakes=[];
  const groups=[
    {count:150,type:"ellipse",radiusRange:[.2,.7]},
    {count:120,type:"crumpled",radius:.4},
    {count:100,type:"ellipse",radius:.7},
    {count:40,type:"ellipse",radius:.85},
    {count:10,type:"crumpled",radius:.65}
  ];
  let width=0,height=0,frame=0,last=0,spawnTimer=0;
  function newFlake(group,initial){
    const baseSize=width>=1024?height/1000:1;
    const radius=(group.radius||rand(...group.radiusRange))*baseSize;
    const points=[];
    if(group.type==="crumpled"){
      for(let i=0;i<6;i++){
        const angle=i*Math.PI*2/6+Math.random()*.5;
        const r=radius*4+Math.random()*2;
        points.push({x:Math.cos(angle)*r,y:Math.sin(angle)*r});
      }
    }
    return {x:rand(0,width),y:initial?rand(0,height):-rand(0,30),
      radius, speedY:height/800+Math.random()*height/1200,
      alpha:rand(.6,1),type:group.type,points,
      drift:rand(-.14,.14),phase:rand(0,Math.PI*2),sway:rand(.025,.13)};
  }
  function resize(){
    const rect=canvas.getBoundingClientRect();
    const w=Math.round(rect.width),h=Math.round(rect.height);
    if(w<1||h<1||(w===width&&h===height))return;
    const oldWidth=width,oldHeight=height;
    width=w;height=h;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    if(oldWidth&&oldHeight){
      for(const flake of flakes){flake.x*=width/oldWidth;flake.y*=height/oldHeight;flake.speedY*=height/oldHeight;}
    }else{
      for(const group of groups){group.current=0;const n=Math.round(group.count*.35);for(let i=0;i<n;i++){flakes.push(newFlake(group,true));group.current++;}}
    }
  }
  function spawn(){
    for(const group of groups){if(group.current<group.count){flakes.push(newFlake(group,false));group.current++;return;}}
  }
  function draw(now){
    frame=0;
    if(document.hidden||motion.matches)return;
    if(!width||!height){resize();frame=requestAnimationFrame(draw);return;}
    const elapsed=last?Math.min(50,now-last):16.67;
    last=now;
    const scale=elapsed/16.67;
    spawnTimer+=elapsed;
    if(spawnTimer>=50){spawnTimer%=50;spawn();}
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle="#fff";
    for(const f of flakes){
      f.y+=f.speedY*scale;
      f.phase+=.012*scale;
      f.x+=(f.drift+Math.sin(f.phase)*f.sway)*scale;
      if(f.x>width+10)f.x=-10;
      if(f.x< -10)f.x=width+10;
      if(f.y>height+10){f.y=-10;f.x=rand(0,width);}
      ctx.globalAlpha=f.alpha;
      ctx.beginPath();
      if(f.type==="crumpled"){
        ctx.moveTo(f.x+f.points[0].x,f.y+f.points[0].y);
        for(let i=1;i<f.points.length;i++)ctx.lineTo(f.x+f.points[i].x,f.y+f.points[i].y);
        ctx.closePath();
      }else ctx.ellipse(f.x,f.y,f.radius*2,f.radius*1.5,0,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    if(frame){cancelAnimationFrame(frame);frame=0;}
    last=0;
    if(document.hidden||motion.matches){ctx.clearRect(0,0,width,height);return;}
    resize();frame=requestAnimationFrame(draw);
  }
  window.addEventListener("resize",resize,{passive:true});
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
