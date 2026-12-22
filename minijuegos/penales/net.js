class GoalNet {
 constructor(scene){
  this.scene=scene;this.bounds={x:192,y:160,width:576,height:173};this.active=false;this.maxOffset=0;
  if(scene.game.renderer.type===Phaser.WEBGL){
   this.mesh=scene.add.mesh(480,320,'stadium').setDepth(3).setVisible(false);this.mesh.hideCCW=false;this.mesh.setOrtho(this.mesh.width,this.mesh.height);this.mesh.ignoreDirtyCache=true;
   const verts=[],uv=[],indices=[],cols=32,rows=16,b=this.bounds;
   for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){const x=b.x+c*b.width/cols,y=b.y+r*b.height/rows;verts.push(x-480,320-y);uv.push(x/960,y/640)}
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*(cols+1)+c;indices.push(i,i+cols+1,i+1,i+1,i+cols+1,i+cols+2)}
   this.mesh.addVertices(verts,uv,indices);this.base=this.mesh.vertices.map(v=>({x:v.x+480,y:320-v.y}));
  }else{
   this.texture=scene.textures.createCanvas('moving-net',960,640);this.image=scene.add.image(0,0,'moving-net').setOrigin(0).setDepth(3).setVisible(false);
   this.source=document.createElement('canvas');this.source.width=960;this.source.height=640;this.source.getContext('2d').drawImage(scene.textures.get('stadium').getSourceImage(),0,0,960,640);
  }
 }
 reset(){this.active=false;this.maxOffset=0;this.mesh?.setVisible(false);this.image?.setVisible(false)}
 update(hit,age,power){
  if(age<0||age>2.5){this.reset();return}this.active=true;this.maxOffset=0;
  const displaced=(x,y)=>{const d=GoalEffects.netDisplacement(x,y,this.bounds,hit,age,power);this.maxOffset=Math.max(this.maxOffset,Math.hypot(d.dx,d.dy));return{x:x+d.dx,y:y+d.dy}};
  if(this.mesh){this.mesh.setVisible(true);for(let i=0;i<this.mesh.vertices.length;i++){const p=this.base[i],q=displaced(p.x,p.y);this.mesh.vertices[i].x=q.x-480;this.mesh.vertices[i].y=320-q.y}}
  else{
   const c=this.texture.context,b=this.bounds,cols=24,rows=12,grid=[];c.clearRect(0,0,960,640);
   for(let r=0;r<=rows;r++)for(let col=0;col<=cols;col++){const x=b.x+col*b.width/cols,y=b.y+r*b.height/rows;grid.push({source:{x,y},dest:displaced(x,y)})}
   for(let r=0;r<rows;r++)for(let col=0;col<cols;col++){const i=r*(cols+1)+col;this.triangle(c,[grid[i],grid[i+cols+1],grid[i+1]]);this.triangle(c,[grid[i+1],grid[i+cols+1],grid[i+cols+2]])}
   this.texture.refresh();this.image.setVisible(true);
  }
 }
 triangle(c,t){const [s0,s1,s2]=t.map(v=>v.source),[d0,d1,d2]=t.map(v=>v.dest),sx1=s1.x-s0.x,sx2=s2.x-s0.x,sy1=s1.y-s0.y,sy2=s2.y-s0.y,den=sx1*sy2-sx2*sy1;const a=((d1.x-d0.x)*sy2-(d2.x-d0.x)*sy1)/den,b=((d1.y-d0.y)*sy2-(d2.y-d0.y)*sy1)/den,cx=((d2.x-d0.x)*sx1-(d1.x-d0.x)*sx2)/den,d=((d2.y-d0.y)*sx1-(d1.y-d0.y)*sx2)/den;c.save();c.beginPath();c.moveTo(d0.x,d0.y);c.lineTo(d1.x,d1.y);c.lineTo(d2.x,d2.y);c.closePath();c.clip();c.transform(a,b,cx,d,d0.x-a*s0.x-cx*s0.y,d0.y-b*s0.x-d*s0.y);c.drawImage(this.source,0,0);c.restore()}
}
