(function(root){
 class TimedRun{
  constructor(seconds=90){this.duration=seconds;this.remaining=seconds;this.started=false;this.expired=false}
  start(){if(!this.expired)this.started=true}
  tick(seconds,phase){if(!this.started||this.expired||!['ready','runup','flight','result','rebound'].includes(phase))return;this.remaining=Math.max(0,this.remaining-Math.max(0,Number(seconds)||0));this.expired=this.remaining===0}
  label(){const seconds=Math.ceil(this.remaining);return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')}
 }
 const api={TimedRun};if(typeof module!=='undefined')module.exports=api;else root.PenaltyTimer=api;
})(typeof window!=='undefined'?window:globalThis);
