// Optional, silent first-activity timers. Keep times out of saved boards and printouts.
// Board IDs survive the editor's re-renders, including language and picture changes.
(()=>{
 'use strict';
 const d=document,list=d.querySelector('#ftList');
 if(!list)return;
 const boards=()=>[...list.querySelectorAll('.ftb')];
 const lang=()=>window.familyLocale.lang();
 const available=()=>true;
 const t=window.familyLocale.t;
 const el=(tag,cls='',text='')=>{const n=d.createElement(tag);n.className=cls;n.textContent=text;return n};
 const box=(cls,...nodes)=>{const n=el('div',cls);n.append(...nodes);return n};
 const button=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
 const text=(n,s)=>{if(n.textContent!==s)n.textContent=s};
 const states=new Map();
 let selected='',display=null,routine=null,serial=0,interval=null,running=null;
 const initial=()=>({mode:'off',duration:120000,total:120000,remaining:120000,deadline:0});
 const format=ms=>{const seconds=Math.ceil(ms/1000);return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')};
 const index=()=>Math.max(0,boards().findIndex(c=>c.dataset.id===selected));
 const hasFirst=card=>!!(card.querySelector('.first .ftt').value.trim()||card.querySelector('.first .ftpic [role=img],.first .ftpic img,.first .ftpic svg'));
 function select(card){
  if(!card)return;
  selected=card.dataset.id;
  if(!routine?.isConnected)return;
  const i=index()+1;
  text(routine.querySelector('.rt-copy strong'),t('Now and next timer','Temporizador de ahora y después'));
  text(routine.querySelector('.rt-copy span'),t('Board '+i+' · Set a time for both activities and choose an optional sound.','Tablero '+i+' · Elija la duración de ambas actividades y un sonido opcional.'));
  text(routine.querySelector('.rt-open'),t('Set up','Configurar'))
 }
 function draw(s){
  s.editor?.update();
  if(display?.s===s)display.update()
 }
 function stop(s){
  if(s!==running)return;
  clearInterval(interval);interval=null;running=null
 }
 function tick(){
  const s=running;if(!s)return;
  const before=Math.ceil(s.remaining/1000);
  s.remaining=Math.max(0,s.deadline-Date.now());
  if(!s.remaining){stop(s);s.mode='ended'}
  if(Math.ceil(s.remaining/1000)!==before||!s.remaining)draw(s)
 }
 function pause(s){
  if(s!==running)return;
  tick();
  if(s!==running)return;
  stop(s);s.mode='paused';draw(s)
 }
 function reset(s,mode='ready',duration=s.duration){
  stop(s);s.duration=s.remaining=s.total=duration;s.mode=mode;draw(s)
 }
 function start(s){
  if(running&&running!==s)pause(running);
  if(s.mode==='ended')reset(s);
  s.mode='running';s.deadline=Date.now()+s.remaining;running=s;interval=setInterval(tick,200);draw(s)
 }
 function more(s){
  if(running===s)tick();
  const amount=60000;
  if(!Number.isSafeInteger(Date.now()+s.remaining+amount))return;
  s.remaining+=amount;s.total=Math.max(s.remaining,s.total+amount);
  if(s.mode==='ended'){s.total=s.remaining;s.mode='ready';start(s);return}
  if(s.mode==='running')s.deadline+=amount;
  draw(s)
 }
 function prompt(card,note=card.querySelector('.bt-warning')){
  if(note)text(note,t('Add a picture or a word for the first activity.','Añada una imagen o una palabra para la primera actividad.'))
 }
 function makeTimer(card,host,preview){
  const s=states.get(card.dataset.id),id='bt-settings-'+(++serial);
  const block=el('div','bt-widget');block.setAttribute('role','group');block.setAttribute('aria-label',t('First activity timer','Temporizador de la primera actividad'));
  const add=button('bt-add',t('Add a timer','Añadir temporizador'),()=>{
   reset(s);primary.focus({preventScroll:true})
  });
  const mark=el('span','bt-icon');window.familySymbols?.put(mark,'timer');add.prepend(mark);
  const off=box('bt-off',add,el('span','bt-sub',t('Optional · first activity only','Opcional · solo la primera actividad')));
  const remove=button('bt-remove',t('No timer','Sin temporizador'),()=>{
   reset(s,'off');
   if(block.closest('.fv-child'))host.querySelector('.fv-switch')?.focus({preventScroll:true});
   else add.focus({preventScroll:true})
  });
  const label=el('span','bt-caption');
  const value=el('span','bt-digits');value.setAttribute('role','timer');value.setAttribute('aria-live','off');
  value.setAttribute('aria-label',t('Time left for the first activity','Tiempo restante para la primera actividad'));
  const ring=box('bt-ring',value);
  const status=el('div','bt-message');status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
  const primary=button('bt-primary','',()=>{
   if(s.mode==='running'){pause(s);return}
   if(!hasFirst(card)){
    prompt(card,warning);if(!preview)card.querySelector('.first .ftt').focus();return
   }
   if(!custom.commit())return;
   start(s)
  });
  const plus=button('bt-plus',t('+1 min','+1 min'),()=>more(s));
  plus.setAttribute('aria-label',t('Add one minute','Añadir un minuto'));
  const restart=button('bt-reset',t('Reset','Reiniciar'),()=>{reset(s);primary.focus({preventScroll:true})});
  const option=box('bt-presets');
  const custom=window.familyDuration.picker(seconds=>reset(s,'ready',seconds*1000),()=>s.duration/1000);
  for(const n of [1,2,5,10]){
   const b=button('bt-choice',n+' min',()=>{
    custom.hide();
    reset(s,'ready',n*60000)
   });
   b.value=String(n);option.append(b)
  }
  const warning=el('div','bt-warning');warning.setAttribute('role','alert');
  const head=box('bt-head',label,remove),controls=box('bt-controls',primary,plus,restart);
  const time=box('bt-time',ring,box('bt-main',status,controls));
  const setup=box('bt-setup',option,custom.root);
  const active=box('bt-on',head,setup,time);active.id=id;
  add.setAttribute('aria-controls',id);
  block.append(off,active,warning);
  if(preview)host.append(block);else card.querySelector('.btns').before(block);
  let lastMode='',previousSecond;
  function update(){
   const mode=s.mode,on=mode!=='off',ended=mode==='ended',ready=mode==='ready';
   const second=Math.ceil(s.remaining/1000);
   if(lastMode===mode&&previousSecond===second&&mode==='running')return;
   previousSecond=second;
   text(value,format(s.remaining));
   value.classList.toggle("bt-long",second>=60000);
   ring.style.setProperty('--remaining',Math.min(360,s.remaining/Math.max(1,s.total)*360)+'deg');
   if(lastMode===mode&&mode==='running')return;
   lastMode=mode;
   block.dataset.state=mode;off.hidden=on;active.hidden=!on;
   add.setAttribute('aria-expanded',String(on));
   setup.hidden=!ready;restart.hidden=ready;plus.hidden=ready;
   if(!ready)custom.hide();
   if(!on||hasFirst(card))warning.textContent='';
   for(const b of option.querySelectorAll('.bt-choice'))b.setAttribute('aria-pressed',String(+b.value*60000===s.duration));
   const current=card.querySelector('.first .ftt').value.trim()||card.querySelector('.first .fth').textContent;
   text(label,t('Silent timer · ','Temporizador sin sonido · ')+current);
   text(primary,mode==='running'?t('Pause','Pausar'):mode==='paused'?t('Resume','Continuar'):ended?t('Start again','Volver a iniciar'):t('Start','Iniciar'));
   const next=card.querySelector('.then .ftt').value.trim();
   const cue=next?t('Ready for '+next+'?','¿Seguimos con '+next+'?'):t('Ready for the next activity?','¿Pasamos a la siguiente actividad?');
   text(status,ended?cue:mode==='paused'?t('Paused','En pausa'):'');
   host.classList.toggle('bt-ready-next',ended);
   host.classList.toggle('bt-timed',on)
  }
  update();return {s,update,commit:custom.commit,refresh(){lastMode='';update()}}
 }
 function commit(card){
  const source=card?states.get(card.dataset.id)?.editor:display;
  return source?.commit()??true
 }
 function bind(){
  const cards=boards(),ids=new Set(cards.map(c=>c.dataset.id));
  for(const [id,s] of states){
   if(!ids.has(id)||!available()){stop(s);states.delete(id)}
  }
  if(!available())return;
  for(const card of cards){
   const id=card.dataset.id;
   if(!states.has(id))states.set(id,initial());
   const s=states.get(id);s.editor=null;
   if(card.querySelector('.isdone')){
    if(s.mode!=='off')reset(s);
    continue
   }
   s.editor=makeTimer(card,card,false)
  }
  select(cards[index()])
 }
 function selectView(card){
  if(display&&display.s!==states.get(card.dataset.id))pause(display.s);
  display=null;select(card)
 }
 function preview(card,item){
  if(!card.querySelector('.isdone'))display=makeTimer(card,item,true)
 }
 function leaveView(){display=null}
 for(const name of ['focusin','click','input']){
  list.addEventListener(name,e=>{
   const card=e.target.closest('.ftb');
   if(!available()||!card)return;
   if(selected!==card.dataset.id)select(card);
   if(name==='input'&&e.target.matches('.ftt'))states.get(selected)?.editor?.refresh()
  },true)
 }
 function linkRoutine(b){routine=b;select(boards()[index()])}
 function forRoutine(){if(running)pause(running);return boards()[index()]}
 d.addEventListener('visibilitychange',()=>{if(!d.hidden)tick()});
 window.addEventListener('pagehide',()=>{if(running)pause(running)});
 window.firstThenTimer={available,bind,preview,selectView,leaveView,index,prompt,commit,linkRoutine,forRoutine};
 bind()
})();
