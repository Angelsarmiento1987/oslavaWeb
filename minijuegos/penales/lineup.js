(function(root){
 const clean=value=>String(value||'').replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,60);
 function normalize(values){if(!Array.isArray(values))return[];const seen=new Set(),result=[];for(const value of values.slice(0,100)){const name=clean(typeof value==='string'?value:value?.displayName||value?.nombre);const key=name.toLocaleLowerCase('es');if(name&&!seen.has(key)){seen.add(key);result.push(name)}}return result}
 function order(names,account){const own=clean(account)||'Jugador',rest=normalize(names).filter(n=>n.toLocaleLowerCase('es')!==own.toLocaleLowerCase('es'));return[own,...rest]}
 function shooter(names,account,round,role){if(round.mode==='free')return clean(account)||'Jugador';const sequence=order(names,account),index=role==='defend'?round.defended:round.attempts;return role==='defend'&&sequence.length===1?'Rival':sequence[(index*2+(role==='defend'?1:0))%sequence.length]}
 const api={normalize,order,shooter};if(typeof module!=='undefined')module.exports=api;else root.PenaltyLineup=api;
})(typeof window!=='undefined'?window:globalThis);
