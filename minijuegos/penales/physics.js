(function(root){
 const G=9.81, DISTANCE=11, HALF=3.66, HEIGHT=2.44, RADIUS=.11;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function makeShot(aim,power,spin,random=Math.random){
  const speed=15+power*.18, duration=DISTANCE/speed;
  const error=.025+Math.max(0,power-88)*.027;
  const target={x:aim.x+(random()-.5)*error*2,y:aim.y+(random()-.5)*error*2};
  return {target,power,spin,duration,speed,vy:(target.y-RADIUS+G*duration*duration/2)/duration};
 }
 function position(s,t){const u=clamp(t/s.duration,0,1);return{x:s.target.x*u+s.spin*1.15*Math.sin(Math.PI*u),y:RADIUS+s.vy*t-G*t*t/2,z:DISTANCE*u};}
 function outcome(s,keeper){
  const {x,y}=s.target;
  const post=(Math.abs(Math.abs(x)-HALF)<RADIUS && y>=0 && y<=HEIGHT+RADIUS)||(Math.abs(y-HEIGHT)<RADIUS && Math.abs(x)<HALF+RADIUS);
  if(post)return 'post';
  if(Math.abs(x)>HALF-RADIUS||y>HEIGHT-RADIUS||y<RADIUS)return 'miss';
  if(Math.hypot((x-keeper.x)/.86,(y-keeper.y)/.85)<=1)return 'save';
  return 'goal';
 }
 const api={G,DISTANCE,HALF,HEIGHT,RADIUS,clamp,makeShot,position,outcome};
 if(typeof module!=='undefined')module.exports=api;else root.PenaltyPhysics=api;
})(typeof window!=='undefined'?window:globalThis);
