class KeeperComedy{
 constructor(scene){this.scene=scene;this.meta=scene.cache.json.get('comedy-meta');this.actor=scene.add.sprite(480,358,'comedy','comedy-0').setDepth(24).setVisible(false);this.shadow=scene.add.ellipse(480,358,85,11,0x092619,.35).setDepth(9).setVisible(false);this.bottle=scene.add.image(480,200,'comedy','comedy-16').setDepth(50).setVisible(false);this.active=false;this.kind=null;this.time=0;this.returning=false;}
 pose(local,x,foot,flip=false){const offset=this.scene.teamId==='orange'?8:0,index=offset+local,m=this.meta[index],height=local>=6?115:170;this.actor.setFrame('comedy-'+index).setOrigin(m.originX,m.originY).setScale(height/m.bounds.height).setPosition(x,foot).setFlipX(flip).setVisible(true);this.shadow.setPosition(x,foot+2).setDisplaySize(local>=6?75:85,11).setVisible(true)}
 start(kind,onDone){this.stop();this.active=true;this.kind=kind;this.time=0;this.returning=false;this.done=onDone;this.homeX=this.scene.keeper.x;this.scene.keeper.setVisible(false);this.scene.keeperShadow.setVisible(false);this.bottle.setVisible(false);this.scene.message(kind==='beer'?'Tres atajadas seguidas… ¡me gané un brindis!':kind==='bottle'?'Tres goles seguidos… ¡se calentó el arquero!':`${this.scene.player.displayName}, ¿pateás o me quedo tomando algo?`);}
 requestReturn(callback){if(!this.active||this.kind!=='idle')return;this.returning=true;this.returnAt=this.time;this.done=callback;this.scene.message('Dejá que guarde el vaso… ya vuelve al arco.');}
 stop(){this.returning=false;this.landed=false;this.active=false;this.kind=null;this.done=null;this.actor.setVisible(false).setAngle(0);this.shadow.setVisible(false);this.bottle.setVisible(false);this.scene.keeper?.setVisible(true);this.scene.keeperShadow?.setVisible(true);this.scene.striker?.setAngle(0)}
 finish(){const done=this.done;this.stop();done?.()}
 update(dt){if(!this.active)return;const before=this.time;this.time+=dt;const t=this.time,post=153,walk=Math.floor(t*8)%2;
  if(this.returning){const u=Math.min(1,(t-this.returnAt)/.8);this.pose(walk,Phaser.Math.Linear(post,this.scene.idleKeeperX(),u),358,true);if(u===1)this.finish();return}
  if(this.kind==='beer'){if(before<1.1&&t>=1.1)this.scene.gameAudio?.play('pour',.65);
   if(t<1.1)this.pose(walk,Phaser.Math.Linear(this.homeX,post,t/1.1),358);
   else if(t<2.2)this.pose(2,post,358);
   else if(t<3.3)this.pose(3,post,358);
   else if(t<4.4)this.pose(walk,Phaser.Math.Linear(post,this.scene.idleKeeperX(),(t-3.3)/1.1),358,true);
   else this.finish();
  }else if(this.kind==='bottle'){
   this.pose(t<.5?4:t<1.5?5:0,this.homeX,358);
   if(t>=.5){const u=Math.min(1,(t-.5)/.72),m=this.meta[16];this.bottle.setVisible(true).setOrigin(m.originX,.5).setScale((32+u*25)/m.bounds.height);this.bottle.setPosition(Phaser.Math.Linear(this.homeX+30,this.scene.striker.x-58,u),Phaser.Math.Linear(205,558,u)-Math.sin(u*Math.PI)*125).setRotation(u*9);if(u===1){const bounce=Math.abs(Math.sin((t-1.22)*18))*10*Math.exp(-(t-1.22)*5);this.bottle.y=558-bounce;this.bottle.setRotation(1.4);this.scene.striker.setAngle(Math.sin(t*30)*Math.max(0,2-(t-1.22)*5));if(!this.landed){this.scene.gameAudio?.play('bottle',.6);this.scene.cameras.main.shake(90,.0015);this.landed=true}}}
   if(t>2.5){this.landed=false;this.finish()}
  }else if(this.kind==='idle'){
   if(t<1.1)this.pose(walk,Phaser.Math.Linear(this.homeX,post,t/1.1),358);
   else this.pose(Math.floor((t-1.1)/1.25)%2?6:7,post,358);
  }
 }
}
