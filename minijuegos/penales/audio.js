(function(root){
 'use strict';
 class PenaltyAudio {
  constructor(){this.enabled=true;try{this.enabled=localStorage.getItem('oslava-penales-sound')!=='off'}catch{}this.context=null;this.master=null;this.buffers=new Map();this.voices=new Set();this.ambient=null;this.paused=false;this.disposed=false;this.loading=null;}
  async unlock(){if(this.disposed||!this.enabled||this.paused)return;try{
   if(!this.context){const Context=root.AudioContext||root.webkitAudioContext;if(!Context)return;this.context=new Context();this.master=this.context.createGain();this.master.gain.value=.65;this.master.connect(this.context.destination);this.loading=this.load();}
   if(this.context.state==='suspended')await this.context.resume();await this.loading;if(!this.disposed&&!this.paused&&this.enabled)this.startAmbient();
  }catch{/* The game remains playable when the browser blocks sound. */}}
  async load(){await Promise.all(['stadium','goal','kick','save','post','net','pour','bottle','groan','scooter'].map(async name=>{try{const response=await fetch('assets/audio/'+name+'.mp3');if(!response.ok)return;const bytes=await response.arrayBuffer(),buffer=await this.context.decodeAudioData(bytes);if(!this.disposed)this.buffers.set(name,buffer)}catch{}}));}
  play(name,volume=.7,loop=false){if(!this.enabled||this.paused||this.disposed||this.context?.state!=='running'||!this.buffers.has(name))return null;const source=this.context.createBufferSource(),gain=this.context.createGain();source.buffer=this.buffers.get(name);source.loop=loop;gain.gain.value=volume;source.connect(gain);gain.connect(this.master);const voice={source,gain,name};this.voices.add(voice);source.onended=()=>{this.voices.delete(voice);gain.disconnect();source.disconnect();if(this.ambient===voice)this.ambient=null};source.start();return voice;}
  startAmbient(){if(!this.ambient)this.ambient=this.play('stadium',.55,true);}
  stopVoices(){for(const voice of this.voices){try{voice.source.stop()}catch{}}this.voices.clear();this.ambient=null;}
  setEnabled(value){this.enabled=Boolean(value);try{localStorage.setItem('oslava-penales-sound',this.enabled?'on':'off')}catch{}if(!this.enabled)this.stopVoices();else this.unlock();return this.enabled;}
  setPaused(value){this.paused=Boolean(value);if(this.paused){this.stopVoices();this.context?.suspend().catch(()=>{})}else if(this.context)this.unlock();}
  result(result,{defending=false}={}){if(result==='goal'){this.play('net',.6);this.play(defending?'groan':'goal',.65)}else if(result==='save'){this.play('save',.8);this.play(defending?'goal':'groan',.8)}else if(result==='post')this.play('post',.8);}
  state(){return{enabled:this.enabled,unlocked:this.context?.state==='running',paused:this.paused,loaded:this.buffers.size,voices:this.voices.size}}
  destroy(){this.disposed=true;this.stopVoices();this.buffers.clear();this.context?.close().catch(()=>{});}
 }
 root.PenaltyAudio=PenaltyAudio;
})(window);
