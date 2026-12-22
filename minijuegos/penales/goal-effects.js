(function(root){
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function goalMotion(shot,elapsed){
  const g=9.81,R=.11,depth=1.2,backSpeed=shot.speed*.55,netTime=depth/backSpeed,after=Math.max(0,elapsed-shot.duration),vy=shot.vy-g*shot.duration;
  const impactY=clamp(shot.target.y+vy*netTime-.5*g*netTime*netTime,R,2.30);
  if(after<netTime)return{pos:{x:shot.target.x,y:clamp(shot.target.y+vy*after-.5*g*after*after,R,2.30),z:11+backSpeed*after},netAge:-1,impact:{x:shot.target.x,y:impactY,z:11+depth}};
  const t=after-netTime,v=.12*vy,fall=(v+Math.sqrt(v*v+2*g*(impactY-R)))/g;
  let y=impactY+v*t-.5*g*t*t;
  if(t>=fall){const tau=t-fall,bounce=Math.sqrt(Math.max(0,2*g*(impactY-R)))*.24;y=R+Math.max(0,bounce*tau-.5*g*tau*tau)}
  return{pos:{x:clamp(shot.target.x+Math.sign(shot.target.x)*Math.min(.15,t*.08),-3.45,3.45),y:Math.max(R,y),z:11+depth-.45*(1-Math.exp(-t*4))},netAge:t,impact:{x:shot.target.x,y:impactY,z:11+depth}};
 }
 function netDisplacement(x,y,bounds,hit,age,power){
  if(age<0||age>2.5)return{dx:0,dy:0};
  const u=(x-bounds.x)/bounds.width,v=(y-bounds.y)/bounds.height,pin=clamp(Math.min(u,1-u,v,1-v)*12,0,1);
  if(pin===0)return{dx:0,dy:0};
  const rx=x-hit.x,ry=y-hit.y,d=Math.hypot(rx,ry),local=Math.exp(-d*d/(2*90*90));
  const onset=1-Math.exp(-age*32),fade=Math.exp(-age*3.5),strength=(12+power*.16)*pin;
  const pull=local*onset*fade,wave=Math.sin(d*.045-age*22)*Math.exp(-d/155)*onset*fade;
  return{dx:strength*((480-x)*.005*pull+rx/(d+20)*.4*wave),dy:strength*(1.0*pull+ry/(d+20)*.45*wave)};
 }
 const api={goalMotion,netDisplacement};if(typeof module!=='undefined')module.exports=api;else root.GoalEffects=api;
})(typeof window!=='undefined'?window:globalThis);
