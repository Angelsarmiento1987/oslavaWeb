(function(root){
 class LateAssistPolicy{
  constructor(){this.reset()}
  reset(){this.assessed=false;this.awarded=false;this.pendingIntro=false;this.blockAvailable=false;this.reboundAvailable=false}
  check({mode,remaining,goals,started}){if(this.assessed||mode!=='free'||!started||remaining>30||remaining<=0)return false;this.assessed=true;if(goals>=3)return false;this.awarded=true;this.pendingIntro=true;this.blockAvailable=true;this.reboundAvailable=true;return true}
  introduced(){this.pendingIntro=false}
  takeBlock(){if(!this.awarded||this.pendingIntro||!this.blockAvailable)return false;this.blockAvailable=false;return true}
  takeRebound(){if(!this.awarded||this.pendingIntro||!this.reboundAvailable)return false;this.reboundAvailable=false;return true}
  snapshot(){return{assessed:this.assessed,awarded:this.awarded,pendingIntro:this.pendingIntro,blockAvailable:this.blockAvailable,reboundAvailable:this.reboundAvailable}}
 }
 const api={LateAssistPolicy};if(typeof module!=='undefined')module.exports=api;else root.LateAssistRules=api;
})(typeof window!=='undefined'?window:globalThis);
