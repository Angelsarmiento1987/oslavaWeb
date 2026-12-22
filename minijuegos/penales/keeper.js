(function(root){
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const levels={easy:{speed:7.1,reaction:.15,read:.48,error:.9},normal:{speed:10.6,reaction:.09,read:.74,error:.6},hard:{speed:11.4,reaction:.075,read:.86,error:.43}};
 function idle(clock,history=[]){const recent=history.slice(-2);const bias=recent.length===2&&Math.sign(recent[0].x)===Math.sign(recent[1].x)?Math.sign(recent[0].x)*.22:0;return{x:clamp(Math.sin(clock*2.7)*.72+Math.sin(clock*5.9)*.16+bias,-1.05,1.05),y:1.03+Math.sin(clock*10)*.035};}
 function plan(shot,{difficulty='normal',clock=0,history=[]}={},random=Math.random){
  const cfg=levels[difficulty]||levels.normal,start=idle(clock,history),reads=random()<cfg.read;
  // Commit once at contact: curve and aim-reading errors can send the keeper the wrong way.
  const predictedX=reads?shot.target.x+shot.spin*.68:(random()-.5)*6.6;
  const predictedY=reads?shot.target.y:.5+random()*1.6;
  const x=clamp(predictedX+(random()-.5)*cfg.error*2,-3.35,3.35),y=clamp(predictedY+(random()-.5)*cfg.error*.7,.48,1.95);
  const distance=Math.hypot(x-start.x,(y-start.y)*.8);
  return{start,x,y,reaction:cfg.reaction,speed:cfg.speed,duration:Math.max(.08,distance/cfg.speed),reads};
 }
 function pose(plan,time){const progress=clamp((time-plan.reaction)/plan.duration,0,1);return{x:plan.start.x+(plan.x-plan.start.x)*progress,y:plan.start.y+(plan.y-plan.start.y)*progress,progress,direction:Math.sign(plan.x-plan.start.x)||1};}
 const api={idle,plan,pose,levels};if(typeof module!=='undefined')module.exports=api;else root.KeeperAI=api;
})(typeof window!=='undefined'?window:globalThis);
