(function(root){
 const kits={
  white:{id:'white',label:'Blanco',side:'blanco',texture:'kit-white',keeper:{name:'Iván',number:89,color:'Gris'},numberColor:'#163765'},
  orange:{id:'orange',label:'Verde',side:'verde',texture:'kit-orange',keeper:{name:'Iván',number:5,color:'Amarillo'},numberColor:'#fff3d1'}
 };
 if(typeof module!=='undefined')module.exports=kits;else root.TeamKits=kits;
})(typeof window!=='undefined'?window:globalThis);
