(function(root){
 const clean=value=>String(value||'').replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,60);
 function normalize(values){if(!Array.isArray(values))return[];const seen=new Set(),result=[];for(const value of values.slice(0,100)){const name=clean(typeof value==='string'?value:value?.displayName||value?.nombre);const key=name.toLocaleLowerCase('es');if(name&&!/^ivan(?:\s|$)/.test(key.normalize('NFD').replace(/[\u0300-\u036f]/g,''))&&!seen.has(key)){seen.add(key);result.push(name)}}return result}
 function order(names,account){const own=clean(account)||'Jugador',rest=normalize(names).filter(n=>n.toLocaleLowerCase('es')!==own.toLocaleLowerCase('es'));return[own,...rest]}
 function teams(value){const green=normalize(value?.verde),used=new Set(green.map(n=>n.toLocaleLowerCase('es')));return{verde:green,blanco:normalize(value?.blanco).filter(n=>!used.has(n.toLocaleLowerCase('es'))),source:value?.source==='partido'?'partido':'plantel'}}
 function shooter(names,account,round,role,squads=null,side='verde'){if(round.mode==='free')return clean(account)||'Jugador';const index=role==='defend'?round.defended:round.attempts;
  if(squads){const key=role==='defend'?(side==='verde'?'blanco':'verde'):side,pool=normalize(squads[key]);if(!pool.length)return 'Jugador del '+(key==='verde'?'Verde':'Blanco');const own=clean(account),found=pool.findIndex(n=>n.toLocaleLowerCase('es')===own.toLocaleLowerCase('es')),start=role==='attack'&&found>=0?found:0;return pool[(start+index)%pool.length]}
  const sequence=order(names,account);return role==='defend'&&sequence.length===1?'Rival':sequence[(index*2+(role==='defend'?1:0))%sequence.length]}
 const api={normalize,order,shooter,teams};if(typeof module!=='undefined')module.exports=api;else root.PenaltyLineup=api;
})(typeof window!=='undefined'?window:globalThis);
