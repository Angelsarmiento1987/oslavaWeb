(function(root){
 class PenaltyRound{
  constructor(mode='challenge'){this.reset(mode)}
  reset(mode=this.mode){this.mode=mode==='free'?'free':'challenge';this.results=[];this.defense=[];this.goals=0;this.opponentGoals=0;this.saves=0;this.goalStreak=0;this.saveStreak=0;this.saveTriplets=0;this.bestGoalStreak=0;this.points=0;this.complete=false;this.lastComedy=null;}
  get role(){return this.mode==='free'||this.results.length===this.defense.length?'attack':'defend'}
  record(result){if(this.complete)return null;if(!['goal','save','post','miss'].includes(result))throw new Error('Resultado inválido');const role=this.role;let comedy=null;
   if(role==='attack'){this.results.push(result);this.goals+=result==='goal';this.goalStreak=result==='goal'?this.goalStreak+1:0;this.saveStreak=result==='save'?this.saveStreak+1:0;this.bestGoalStreak=Math.max(this.bestGoalStreak,this.goalStreak);if(result==='goal')this.points+=100+Math.min(100,25*(this.goalStreak-1));if(this.saveStreak>0&&this.saveStreak%3===0){this.saveTriplets++;comedy=this.saveTriplets%2===0?'scooter':'beer';}else if(this.goalStreak>0&&this.goalStreak%3===0)comedy='bottle';}
   else{this.defense.push(result);this.opponentGoals+=result==='goal';this.saves+=result==='save';}
   this.lastComedy=comedy;this.complete=this.mode==='challenge'&&this.results.length>=5&&this.defense.length===this.results.length&&this.goals!==this.opponentGoals;return{result,role,comedy,complete:this.complete};
  }
  snapshot(){return{mode:this.mode,role:this.role,attempts:this.results.length,defended:this.defense.length,goals:this.goals,opponentGoals:this.opponentGoals,saves:this.saves,points:this.points,scoringVersion:1,goalStreak:this.goalStreak,saveStreak:this.saveStreak,saveTriplets:this.saveTriplets,bestGoalStreak:this.bestGoalStreak,results:[...this.results],defense:[...this.defense],suddenDeath:!this.complete&&this.defense.length>=5,complete:this.complete,won:this.complete&&this.goals>this.opponentGoals}}
 }
 const api={PenaltyRound};if(typeof module!=='undefined')module.exports=api;else root.RoundRules=api;
})(typeof window!=='undefined'?window:globalThis);
