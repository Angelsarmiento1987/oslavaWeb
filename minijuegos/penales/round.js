(function(root){
 class PenaltyRound{
  constructor(mode='challenge'){this.reset(mode)}
  reset(mode=this.mode){this.mode=mode==='free'?'free':'challenge';this.results=[];this.goals=0;this.saves=0;this.goalStreak=0;this.saveStreak=0;this.bestGoalStreak=0;this.complete=false;this.lastComedy=null;}
  record(result){if(this.complete)return null;if(!['goal','save','post','miss'].includes(result))throw new Error('Resultado inválido');this.results.push(result);this.goals+=result==='goal';this.saves+=result==='save';this.goalStreak=result==='goal'?this.goalStreak+1:0;this.saveStreak=result==='save'?this.saveStreak+1:0;this.bestGoalStreak=Math.max(this.bestGoalStreak,this.goalStreak);let comedy=null;if(this.saveStreak>0&&this.saveStreak%3===0){comedy='beer'}else if(this.goalStreak>0&&this.goalStreak%3===0){comedy='bottle'}this.lastComedy=comedy;this.complete=this.mode==='challenge'&&this.results.length===5;return{result,comedy,complete:this.complete};}
  snapshot(){return{mode:this.mode,attempts:this.results.length,goals:this.goals,saves:this.saves,goalStreak:this.goalStreak,saveStreak:this.saveStreak,bestGoalStreak:this.bestGoalStreak,results:[...this.results],complete:this.complete,won:this.complete&&this.goals>=3}}
 }
 const api={PenaltyRound};if(typeof module!=='undefined')module.exports=api;else root.RoundRules=api;
})(typeof window!=='undefined'?window:globalThis);
