/* ===== Capa de adaptación al MOOC (Módulo 2): Conoce la pantalla, desafíos a la vista, pista y "Por qué" ===== */
(function(){
const IV={
 d1:[['.gd-acc','Tu foto de perfil','Muestra con qué cuenta estás trabajando. Al tocarla ves todas tus cuentas y cambias de una a otra. Fíjate en el correo que aparece debajo del nombre.'],
  ['[data-tab=seg]','Cuenta y Seguridad','Es la página de tu cuenta de Google. En Seguridad ves los dispositivos con la sesión iniciada, la actividad reciente y cómo inicias sesión: la contraseña y la verificación en dos pasos.'],
  ['[data-tab=mail]','Correo','Tu bandeja de entrada. Ahí llegan los avisos de seguridad y también, a veces, correos falsos que imitan a alguien conocido.']],
 g13:[['.gd-new','Nuevo','Crea carpetas y documentos, o sube archivos desde tu computadora.'],
  ['[data-pane=my]','Mi unidad','Tus carpetas y archivos. Lo que creas queda acá.'],
  ['[data-pane=shared]','Compartido conmigo','Lo que otras personas te compartieron. No queda guardado en tu unidad: para tenerlo a mano, le agregas un acceso directo.'],
  ['[data-pane=trash]','Papelera','Lo que borras queda acá un tiempo y se puede restaurar.'],
  ['[data-q]','Buscador','Escribe parte del nombre de un archivo y lo encuentras sin recorrer carpetas.'],
  ['.gd-chips','Filtros','Tipo, Personas y Modificado. Combinados, encuentran un archivo aunque no recuerdes su nombre.'],
  ['.gd-crumb','La ruta','Muestra en qué carpeta estás. Toca Mi unidad para volver al principio.'],
  ['.gd-dots','Más acciones','Los tres puntos de cada archivo (o el clic derecho) abren Cambiar nombre, Mover, Añadir acceso directo y Compartir.']],
 g14:[['.chatstrip','Mensajes','Lo que te piden tus colegas y el grupo. Léelos antes de compartir.'],
  ['.gd-dots','Compartir','Desde los tres puntos (o el clic derecho) abres Compartir: ahí eliges con quién, con qué rol (Lector, Comentarista o Editor) y el acceso general.'],
  ['[data-va]','Ver como','Muestra qué ve otra persona con los permisos que diste. Te sirve para comprobar antes de avisarle al grupo.'],
  ['.gd-crumb','La ruta','Muestra en qué carpeta estás. Los permisos de una carpeta pasan a todo lo que tiene adentro.']],
 g15:[['.gx-name','El documento','Es Mi secuencia didáctica, la misma que comparten tú y tus colegas: un solo archivo, sin copias.'],
  ['#mArch','Archivo','Ahí está el Historial de versiones: ves versiones anteriores, las restauras y les pones nombre.'],
  ['.gx-mode','Modo de edición','Edición cambia el texto. Sugerencias marca tus cambios en color para que quien escribe el documento los acepte o los rechace. Visualización solo muestra.'],
  ['[data-cm=o]','Comentar','Deja un comentario sobre esa parte sin cambiar el texto. Si escribes @ y el nombre de un colega, le llega un aviso.'],
  ['.gx-side','Comentarios','Acá ves, respondes y resuelves los comentarios. Resolver no los borra.'],
  ['#shr','Compartir','Eliges a quién das acceso al documento y con qué rol.']]
};
const WHY={
 d1:['Todo lo del curso se hace con la cuenta institucional: ahí están tus archivos y tus colegas. La foto de perfil te dice con cuál estás.',
  'Una sesión abierta en una computadora compartida deja entrar a cualquiera que la use después.',
  'Marcar que no fuiste tú avisa del acceso y te lleva a proteger la cuenta.',
  'Si alguien entró, puede conocer la contraseña. Una frase larga, sin datos de la institución, es difícil de adivinar.',
  'La verificación en dos pasos agrega una capa de seguridad, además de la contraseña.',
  'El remitente imitaba el dominio real. Denunciarlo también protege a tus colegas.'],
 g13:['Una carpeta por secuencia, con asignatura, tema y año en el nombre, se reconoce sin abrirla.',
  'Las subcarpetas separan los materiales por finalidad. El número al principio mantiene el orden.',
  'Tu secuencia queda con el resto de la planificación, en la subcarpeta que solo ves tú.',
  'Un nombre que dice qué es se encuentra rápido. "Copia de" no informa nada.',
  'Con un buen nombre, el buscador lo encuentra sin recorrer carpetas.',
  'El acceso directo muestra la carpeta también en Cursos 2027, sin moverla ni duplicarla.',
  '"Sin título" no dice qué guarda: con el tiempo, nadie sabe si se puede borrar.'],
 g14:['Lector deja ver y descargar sin cambiar nada: es lo que el grupo necesita.',
  'Como Comentarista, Ana deja comentarios y sugerencias, y tú decides qué aceptar.',
  'En Evaluación están las calificaciones: con el acceso restringido, solo tú las ves.',
  'Comprobar qué ve la otra persona es la forma de estar seguro de que los permisos quedaron como querías.'],
 g15:['Con @, a Ana le llega un aviso con un enlace a esa frase.',
  'Resolver no borra el comentario: queda guardado por si alguien quiere ver qué se decidió.',
  'Una tarea asignada le queda pendiente a Diego hasta que la marque como hecha.',
  'La sugerencia queda marcada hasta que alguien la acepta o la rechaza: nadie pisa el texto de otro.',
  'Una versión con nombre se encuentra rápido en el historial, aunque el documento tenga muchos cambios.']
};
const css=document.createElement('style');css.textContent=`
.lt-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;align-items:start}
.chl{position:sticky;top:64px;margin:18px 16px 16px 0;background:#fff;border:1px solid #cfe7e3;border-top:4px solid #00A096;border-radius:10px;padding:12px 14px;font-size:14px;max-height:calc(100vh - 110px);overflow:auto}
.chl h4{margin:0 0 2px;color:#05428F;font-size:15px}.chl .cnt{font-size:12.5px;color:#5f6368;margin:0 0 10px}
.chl ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
.chl li{display:flex;gap:8px;align-items:flex-start;padding:7px 8px;border-radius:8px;background:#f6f8fa;line-height:1.35}
.chl li .c{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #9aa0a6;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff;margin-top:1px}
.chl li.ok{background:#E6F6F4}.chl li.ok .c{background:#00A096;border-color:#00A096}.chl li.cur{background:#fff;outline:2px solid #05428F}
.chl li .why{display:block;margin-top:6px;padding:6px 8px;border-left:3px solid #00A096;background:#fff;font-size:12.5px;color:#1f3b4d}
.chl li .why b{color:#00A096}.chl li.chnew{animation:chIn .6s ease}@keyframes chIn{from{transform:scale(.96);background:#c9efe9}to{transform:none}}
.hintbox{margin:10px 18px 0;padding:10px 14px;background:#FFF7D6;border:1px solid #f2d98a;border-left:4px solid #f9ab00;border-radius:8px;font-size:14px;line-height:1.45;display:flex;gap:10px;align-items:flex-start}
.hintbox button{margin-left:auto;border:0;background:none;font-size:16px;cursor:pointer;color:#5f6368}
.nowbar{background:#05428F!important}.nowbar.done{background:#00A096!important}.nowbar button{color:#05428F!important}
.iv-k{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#00A096;margin-bottom:4px}
@media (max-width:1000px){.lt-grid{grid-template-columns:1fr}.chl{position:static;margin:12px 14px 0;max-height:none}}
`;document.head.appendChild(css);

const ivOf=m=>(IV[m.id]||[]);
/* Conoce la pantalla: reemplaza la guía clic a clic (superposición propia, sin interactuar con la escena) */
let IVT=null;const _tourEnd0=tourEnd;
function ivEnd(){if(IVT){removeEventListener('resize',IVT.pos);IVT.el.remove();IVT=null;}}
tourEnd=function(){ivEnd();_tourEnd0();};
function ivPos(){if(!IVT)return;const {el,tgt}=IVT;const dim=$('.tour-dim',el),ring=$('.tour-ring',el),tip=$('.tour-tip',el);
 const vw=innerWidth,vh=innerHeight,tw=Math.min(tip.classList.contains('wide')?560:380,vw-24);tip.style.width=tw+'px';
 if(!tgt||!tgt.isConnected){dim.style.clipPath='none';ring.hidden=true;tip.style.left=(vw-tw)/2+'px';tip.style.top=Math.max(12,(vh-tip.offsetHeight)/2)+'px';return;}
 const r=tgt.getBoundingClientRect(),p=6,Lx=Math.max(0,r.left-p),T=Math.max(0,r.top-p),R=Math.min(vw,r.right+p),B=Math.min(vh,r.bottom+p);
 dim.style.clipPath=`polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${Lx}px ${T}px,${Lx}px ${B}px,${R}px ${B}px,${R}px ${T}px,${Lx}px ${T}px)`;
 ring.hidden=false;Object.assign(ring.style,{left:Lx+'px',top:T+'px',width:(R-Lx)+'px',height:(B-T)+'px'});
 const th=tip.offsetHeight,below=B+18+th<=vh-8;const top=below?B+18:Math.max(8,T-th-18);
 tip.style.left=Math.max(12,Math.min(vw-tw-12,(Lx+R)/2-tw/2))+'px';tip.style.top=top+'px';}
tourShow=function(m){tourEnd();gdState();const el=document.createElement('div');el.className='tour';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Conoce la pantalla');
 el.innerHTML='<div class="tour-dim" style="pointer-events:auto"></div><div class="tour-ring" hidden></div><div class="tour-tip"></div>';document.body.appendChild(el);
 IVT={el,m,tgt:null,pos:()=>ivPos()};addEventListener('resize',IVT.pos);ivStep(m,0);};
function ivStep(m,k){if(!IVT)return;const L=ivOf(m),n=L.length,o=ONEOF(m);k=Math.max(0,Math.min(k,n));
 let t=null,it=L[k-1];if(it){t=$(it[0]);if(t&&!tvis(t))t=null;}IVT.tgt=t;
 const dots=`<div class="gb-dots" aria-hidden="true">${Array.from({length:n+1},(_,i)=>`<span class="${i===k?'on':i<k?'ok':''}"></span>`).join('')}</div>`;
 const tip=$('.tour-tip',IVT.el);tip.className='tour-tip'+(k===0?' wide':'');
 tip.innerHTML=k===0?`<div class="iv-k">Recorrido ${esc(o.num)} - La situación</div><h2>${esc(o.page)}</h2><p>${esc(m.paso)}</p><div class="lt-task" style="margin:0 0 10px"><span>Tu desafío</span>${esc(m.mision)}</div>
   <p class="gb-q">Primero recorre la pantalla para ver para qué sirve cada herramienta. Después vas a tener una lista de desafíos: prueba como quieras. Si te trabas, pide una pista o usa "Muéstrame dónde".</p>${dots}
   <div class="gb-nav"><button class="btn" id="gdSkip">Ir a los desafíos</button><button class="btn primary" id="gdN">Conoce la pantalla</button></div>`
  :`<div class="iv-k">Conoce la pantalla - ${k} de ${n}</div><h3>${esc(it[1])}</h3><p>${esc(it[2])}</p>${dots}
   <div class="gb-nav"><button class="btn small" id="gdP">Anterior</button><button class="lk" id="gdSkip">Ir a los desafíos</button>${k<n?'<button class="btn primary small" id="gdN">Siguiente</button>':'<button class="btn primary small" id="gdGo">Empezar los desafíos</button>'}</div>`;
 const b=(id,f)=>{const x=$('#'+id,tip);if(x)x.onclick=f;};
 const go2=()=>{ivEnd();leaveGuide(m,false);};
 b('gdN',()=>ivStep(m,k+1));b('gdP',()=>ivStep(m,k-1));b('gdSkip',go2);b('gdGo',go2);
 if(t){const r=t.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-40)t.scrollIntoView({block:'center'});}
 ivPos();const f=$('#gdN',tip)||$('#gdGo',tip);if(f)f.focus({preventScroll:true});}

/* Barra superior: desafío actual, Muéstrame dónde, Pista y Conoce la pantalla */
nowBar=function(m){const i=stepIx(m);const n=m.steps.length;const done=i>=n;const h=helpOn(m);
 return `<div class="nowbar ${done?'done':''}" role="status"><span class="ns">${done?'Listo':'Desafío '+(i+1)+' de '+n}</span><b>${done?'Completaste este recorrido.':esc(m.steps[i].t)}${!done&&h&&m.steps[i].how?`<small class="nb-how">${esc(m.steps[i].how)}</small>`:''}${done?`<small class="nb-how">${nextTxt(m)}</small>`:''}</b>${!done&&m.steps[i].hint?'<button id="nbH">Pista</button>':''}${!done?`<button id="nbA" aria-pressed="${h}">${h?'Ocultar dónde':'Muéstrame dónde'}</button>`:''}<button id="nbM">${done?'Cierre':'Conoce la pantalla'}</button></div><div id="hintSlot"></div>`;};
let HINT=null;
function drawHint(ms){const sl=$('#hintSlot');if(!sl)return;const k=stepIx(ms);if(HINT!==ms.id+':'+k||!ms.steps[k]||!ms.steps[k].hint){sl.innerHTML='';return;}
 sl.innerHTML=`<div class="hintbox" role="note"><span><b>Pista.</b> ${esc(ms.steps[k].hint)}</span><button aria-label="Cerrar la pista" id="hbX">×</button></div>`;$('#hbX',sl).onclick=()=>{HINT=null;drawHint(ms);};}
bindBar=function(ms){const m=$('#main');const h=$('#nbH',m);if(h)h.onclick=()=>{const k=stepIx(ms);HINT=ms.id+':'+k;drawHint(ms);if(!S.ui.hints[ms.id+k]){S.ui.hints[ms.id+k]=1;ev(ms.id,'Pidió una pista (desafío '+(k+1)+')');}save();};
 const a=$('#nbA',m);if(a)a.onclick=()=>{gdState();S.ui.help[ms.id]=!helpOn(ms);save();refreshBar();};
 $('#nbM',m).onclick=()=>{if(mDone(ms))debrief(ms);else briefing(ms);};drawHint(ms);};

/* Lista de desafíos a la vista, con lo logrado arriba y el "Por qué" */
let SIG={},NEW={};
function drawList(ms){const el=$('#chl');if(!el||!ms)return;const W=WHY[ms.id]||[];const st=ms.steps.map(s=>safe(s.ok));const i=stepIx(ms);
 const okN=st.filter(Boolean).length;const order=[...(NEW[ms.id]!=null?[NEW[ms.id]]:[]),...st.map((o,k)=>k).filter(k=>st[k]&&k!==NEW[ms.id]),...st.map((o,k)=>k).filter(k=>!st[k])];
 el.innerHTML=`<h4>Desafíos</h4><p class="cnt">${okN} de ${ms.steps.length} desafíos logrados</p><ol>${order.map(k=>{const o=st[k];return `<li class="${o?'ok':k===i?'cur':''}${k===NEW[ms.id]?' chnew':''}"><span class="c">${o?'✓':''}</span><span>${esc(ms.steps[k].t)}${o&&k===NEW[ms.id]&&W[k]?`<span class="why"><b>Por qué.</b> ${esc(W[k])}</span>`:''}</span></li>`;}).join('')}</ol>`;}
renderMain=function(){const m=$('#main');const v=S.ui.view;tourEnd();
 if(v==='reporte')return viewReport(m);const ms=mis(v);if(!ms){S.ui.view='hub';return viewHub(m);}
 gdState();m.innerHTML=`${nowBar(ms)}<div class="lt-grid"><div class="pad lt-pad"><div id="scene"></div></div><aside class="chl" id="chl" aria-live="polite"></aside></div>`;VIEWS[ms.id]($('#scene',m));bindBar(ms);stepAdv(ms);
 if(SIG[ms.id]==null)SIG[ms.id]=ms.steps.map(s=>safe(s.ok)?1:0).join('');drawList(ms);
 if(!S.ui.guided[ms.id]){$$('.go-here').forEach(e=>e.classList.remove('go-here'));setTimeout(()=>{if(S.ui.view===ms.id&&!S.ui.guided[ms.id])tourShow(ms);},30);return;}
 applyAt(ms);};
setInterval(()=>{const ms=mis(S.ui.view);if(!ms||!$('#chl'))return;const sg=ms.steps.map(s=>safe(s.ok)?1:0).join('');const old=SIG[ms.id];if(sg===old)return;SIG[ms.id]=sg;
 if(old){for(let k=0;k<sg.length;k++)if(sg[k]==='1'&&old[k]!=='1'){NEW[ms.id]=k;}}drawList(ms);if(HINT&&HINT.split(':')[0]===ms.id&&+HINT.split(':')[1]!==stepIx(ms)){HINT=null;drawHint(ms);}},400);
})();
