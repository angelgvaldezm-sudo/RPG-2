import test from 'node:test';import assert from 'node:assert/strict';import * as C from '../core.js';
// DOM mínimo: verifica que las pantallas se generan sin excepciones.
// No reemplaza las pruebas de interacción/estilos en un navegador.
test('render local screens with populated model',async()=>{
 const data=C.initialize('Prueba',['fitness','music']);
 for(const r of [C.item('skill',{name:'Piano',mastery:1,criterion:'Demostración',areaId:'area_music'}),C.item('project',{name:'Canción',status:'active',steps:[{name:'Armonía',done:false}],areaId:'area_music'}),C.item('workout',{name:'Rutina',weekly:3,exercises:['Press banca']}),C.item('quest',{name:'Prueba',description:'Actividad',status:'accepted',start:C.today(),end:C.today(),xp:100,coins:40}),C.item('enemy',{name:'Distracción',description:'Pausa'}),C.item('season',{name:'Temporada',status:'active',start:C.today(),end:C.shift(C.today(),30)}),C.item('finance',{name:'Ahorro',target:1000}),C.item('knowledge',{name:'Acordes',stage:'Estudiado'}),C.item('journal',{name:'Diario',date:C.today(),description:'Nota'})])data[r.id]=r;
 const storage={'LR2_ITEMS_guest':JSON.stringify(data)};globalThis.localStorage={getItem:k=>storage[k]||null,setItem:(k,v)=>{storage[k]=v}};
 const root={innerHTML:''},dialog={open:false,innerHTML:'',showModal(){this.open=true},close(){this.open=false},querySelector(){return{onsubmit:null}}},listeners={};
 globalThis.window={LIFE_RPG_CONFIG:{cloudEnabled:false},addEventListener(){}};
 globalThis.document={querySelector(s){if(s==='#app')return root;if(s==='#dialog')return dialog;if(s==='#importFile')return{addEventListener(){}};return null},body:{classList:{toggle(){}}},addEventListener(type,fn){listeners[type]=fn}};
 globalThis.location={protocol:'https:'};const interval=globalThis.setInterval;globalThis.setInterval=()=>0;
 try{await import('../app.js');assert.match(root.innerHTML,/Nivel 1/);for(const [tab,expected] of [['campaign','Temporada'],['skills','Piano'],['projects','Canción'],['gym','Press banca'],['groups','Conecta Firebase'],['master','Game Master'],['life','Acordes'],['profile','Personaje']]){await listeners.click({target:{closest:()=>({dataset:{act:'nav',id:tab},type:'button'})},preventDefault(){}});assert(root.innerHTML.includes(expected),'Vista '+tab);}}
 finally{globalThis.setInterval=interval}
});
