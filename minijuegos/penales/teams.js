(function(root){
 const kits={
  white:{id:'white',label:'Azul y blanco',texture:'kit-white',keeper:{name:'Mariano',number:89,color:'Gris'},numberColor:'#163765'},
  orange:{id:'orange',label:'Azul y naranja',texture:'kit-orange',keeper:{name:'Pablo',number:5,color:'Amarillo'},numberColor:'#fff3d1'}
 };
 if(typeof module!=='undefined')module.exports=kits;else root.TeamKits=kits;
})(typeof window!=='undefined'?window:globalThis);
