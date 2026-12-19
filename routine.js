// Decode and resize pictures locally. Only a re-encoded JPEG can enter a saved plan.
(()=>{
 const d=document, t=window.familyLocale.t;
 const valid=value=>typeof value==='string'&&value.length<750000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(value);
 const title=()=>t('My photo','Mi foto');
 function render(host,src,label){
  if(!valid(src))return;
  const image=d.createElement('img');image.className='step-photo';image.alt=label||title();
  image.src=src;host.replaceChildren(image)
 }
 async function resize(file){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>16*1024*1024)throw Error();
  const url=URL.createObjectURL(file);
  try{
   const picture=new Image();picture.src=url;await picture.decode();
   const {naturalWidth:w,naturalHeight:h}=picture;
   if(!(w*h)||w*h>64000000)throw Error();
   const edge=Math.min(1,640/Math.max(w,h));
   const canvas=d.createElement('canvas');
   canvas.width=Math.max(1,Math.round(w*edge));canvas.height=Math.max(1,Math.round(h*edge));
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(picture,0,0,canvas.width,canvas.height);
   const value=canvas.toDataURL('image/jpeg',.82);if(!valid(value))throw Error();
   return value
  }finally{URL.revokeObjectURL(url)}
 }
 function controls(step,exists,onChange){
  const group=d.createElement('div'),pick=d.createElement('button'),remove=d.createElement('button'),input=d.createElement('input'),status=d.createElement('span');
  group.className='step-photos';input.type='file';input.accept='image/jpeg,image/png,image/webp';input.hidden=true;
  status.setAttribute('role','status');pick.type=remove.type='button';pick.className='photo-pick';remove.className='photo-remove';
  function refresh(hasImage){
   pick.textContent=hasImage?t('Change photo','Cambiar foto'):t('Add photo','Añadir foto');
   remove.textContent=t('Remove photo','Quitar foto');remove.hidden=!hasImage;
   for(const button of [pick,remove])button.setAttribute('aria-label',button.textContent+' · '+step)
  }
  refresh(exists);pick.onclick=()=>input.click();
  remove.onclick=()=>{status.textContent='';refresh(false);pick.focus();onChange('')};
  input.onchange=async()=>{
   const file=input.files?.[0];if(!file||group.hasAttribute('aria-busy'))return;
   input.value='';group.setAttribute('aria-busy','true');pick.disabled=remove.disabled=true;
   status.textContent=t('Preparing photo…','Preparando foto…');
   try{
    const result=await resize(file);
    if(!group.isConnected)return;
    status.textContent='';refresh(true);onChange(result)
   }catch{
    status.textContent=t('Choose a JPG, PNG or WebP image up to 16 MB. Try a smaller picture if needed.','Elija una imagen JPG, PNG o WebP de hasta 16 MB. Si hace falta, pruebe una imagen más pequeña.')
   }finally{group.removeAttribute('aria-busy');pick.disabled=remove.disabled=false}
  };
  group.append(pick,remove,input,status);return group
 }
 const note=()=>t('Photos stay in this browser. Anyone who uses it can see saved plans. Try a photo of a familiar object.','Las fotos se quedan en este navegador. Quienes lo usen podrán ver los planes guardados. Pruebe una foto de un objeto conocido.');
 window.stepPhotos={valid,controls,render,title,note,busy:root=>!!root.querySelector('.step-photos[aria-busy]')}
})();
// Shared, browser-local visual routine. No recordings, uploads or notifications.
(()=>{
 'use strict';
 const menu=document.getElementById('lang');
 let cleanup=()=>{};
 function install(){
 cleanup();window.familyRoutine=null;
 const life=new AbortController(),listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:life.signal});
 const d=document,asd=d.body.hasAttribute('data-quiet-guide'),lang=window.familyLocale.lang()||'en';

 const t=window.familyLocale.t, el=(tag,cls='',text='')=>{let n=d.createElement(tag);n.className=cls;n.textContent=text;return n};
 const box=(cls,text)=>el('div',cls,text),button=(title,fn,cls='')=>{const b=el('button',cls,title);b.type='button';b.onclick=fn;return b};
 const attr=(n,label)=>{n.setAttribute('aria-label',label);return n};
 const title=t('Now and next timer','Temporizador de ahora y después');
 const pictures=['🥪','💧','🌿','✏️','📖','🎒','👟','🎮','🧸','🧺','🪥','🌙','🎵','🍽️','🔑','📁','📄','❓','🧦','👕','🛏️','🚌','🧩','⚽','🥣','🏠','🎧','🛁','🚗','🧼','💬','📦','🛋️','🚽','🧥','🛝','🤝','🌳',''];
 const names=t('Snack|Water|Rest|Pencil|Book|Bag|Shoes|Game|Toy|Basket|Brush teeth|Night|Music|Meal|Keys|Folder|Paper|Question|Socks|Shirt|Bed|Bus|Puzzle|Ball|Bowl|Home|Headphones|Bath|Car|Wash|Talk|Box|Rest|Toilet|Coat|Playground|Help|Outside|No picture','Merienda|Agua|Descanso|Lápiz|Libro|Mochila|Zapatos|Juego|Juguete|Cesta|Cepillarse|Noche|Música|Comida|Llaves|Carpeta|Papel|Pregunta|Calcetines|Camiseta|Cama|Autobús|Puzle|Pelota|Tazón|Casa|Auriculares|Baño|Coche|Lavarse|Hablar|Caja|Descanso|Baño|Abrigo|Parque|Ayuda|Afuera|Sin imagen').split('|');
 const devices=window.familySymbols.devices;
 // Put electronics at the top of every native phone picker. Keep existing saved values.
 const game=pictures.indexOf('🎮');pictures.splice(game,1);names.splice(game,1);
 pictures.unshift(...devices.map(r=>r[0]));
 names.unshift(...devices.map(r=>r[lang==='es'?3:2]));
 const routines=[
  [t('After school','Después de clase'),['🥪',t('Have a snack','Merendar'),5],['🌿',t('Take a quiet break','Descansar en calma'),5],['🎒',t('Unpack my bag','Vaciar la mochila'),2]],
  [t('Homework','Tarea'),['✏️',t('Try one question','Intentar una pregunta'),2],['💧',t('Water break','Beber agua'),1],['📖',t('Read together','Leer juntos'),5]],
  [t('Leaving home','Salir de casa'),['👟',t('Put on shoes','Ponerse los zapatos'),2],['🎒',t('Get my bag','Buscar la mochila'),1]],
  [t('Screen break','Pausa de pantalla'),['🎮',t('Finish my game','Terminar el juego'),5],['🧩',t('Play with a puzzle','Hacer un puzle'),5]],
  [t('Bedtime','Hora de dormir'),['🪥',t('Brush teeth','Cepillarse los dientes'),2],['📖',t('Read a story','Leer un cuento'),5],['🌙',t('Settle in','Acomodarse'),2]],
  [t('My own steps','Mis pasos'),['','',2],['','',2]]
 ];
 if(asd)routines.unshift([t('Play and pause','Juego y pausa'),['🧸',t('Play together','Jugar juntos'),5],['🎧',t('Quiet time','Un rato de calma'),3]]);
 const tablet=routines.length-1;
 routines.splice(tablet,0,[t('Tablet / iPad','Tableta / iPad'),['📲',t('Tablet time','Usar la tableta'),5],['✏️',t('Draw together','Dibujar juntos'),5]]);
 const modal=el('dialog','rt'),header=box('rt-header'),heading=el('h2','',title),setup=box('rt-setup'),stage=box('rt-stage');
 heading.id='rt-title';modal.setAttribute('aria-labelledby',heading.id);modal.lang=lang;modal.dir=window.familyLocale.dir(lang);
 const exit=button(t('Close','Cerrar')+' ×',close,'rt-close');
 header.append(heading,exit);modal.append(header,setup,stage);d.body.append(modal);
 const msg=box('rt-message');msg.setAttribute('role','status');
 const choices=box('rt-choices'),editor=box('rt-editor'),bottom=box('rt-actions'),prefs=box('rt-prefs');
 const add=button(t('+ Add step','+ Añadir paso'),()=>{rows.push(['','',2,0]);drawEditor();editor.lastChild.querySelector('input').focus()});
 const storageKey='family-routine-'+(asd?'asd':'adhd')+'-'+lang;
 let named={},rows=[],preset=0,source=null,origin='',trigger=null,clock=null,mode='edit',step=0,total=0,left=0,end=0,context,lock,requesting=false;
 try{
  const plans=JSON.parse(localStorage.getItem(storageKey));
  if(plans && typeof plans==='object')for(const [n,v] of Object.entries(plans)){
   if(/^p\d+$/.test(n)&&typeof v.name==='string'&&Array.isArray(v.steps)&&v.steps.length>=2&&v.steps.length<=6&&v.steps.every(r=>Array.isArray(r)&&typeof r[1]==='string'&&pictures.includes(r[0])&&(!r[4]||window.stepPhotos.valid(r[4]))))named[n]=v;
  }
 }catch{}
 function choice(text,checked){
  const l=el('label'),c=el('input');c.type='checkbox';c.checked=checked;l.append(c,d.createTextNode(text));prefs.append(l);return c;
 }
 const sound=choice(t('Soft chime','Sonido suave'),false),digits=choice(t('Show numbers','Ver números'),!asd),manual=choice(t('Wait for a tap between steps','Esperar un toque entre pasos'),asd);
 function audio(){
  try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error();
   context??=new Audio();if(context.state==='suspended')context.resume().catch(noAudio);return true;
  }catch{noAudio();return false}
 }
 function noAudio(){sound.checked=false;msg.textContent=t('Sound unavailable. The pictures will still change.','Sonido no disponible. Las imágenes seguirán cambiando.')}
 function chime(){
  if(!sound.checked||!context)return;
  try{const o=context.createOscillator(),g=context.createGain(),s=context.currentTime;
   o.frequency.value=523.25;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.058,s+.055);g.gain.exponentialRampToValueAtTime(.0001,s+.85);o.connect(g);g.connect(context.destination);o.start(s);o.stop(s+.88)
  }catch{noAudio()}
 }
 sound.onchange=()=>{if(sound.checked&&audio())chime()};
 const savebox=el('details','rt-save'),name=el('input'),library=box('rt-library');
 name.placeholder=t('Routine name','Nombre de la rutina');name.maxLength=38;name.autocomplete='off';attr(name,name.placeholder);
 const save=button(t('Save','Guardar'),()=>{
  if(!valid())return;
  if(!name.value.trim()){msg.textContent=t('Give your routine a name.','Ponga un nombre a la rutina.');name.focus();return}
  const id=Object.keys(named).find(k=>named[k].name===name.value.trim())||'p'+Date.now();
  if(write({...named,[id]:{name:name.value.trim(),steps:rows}})){
   preset=id;drawChoices();msg.textContent=t('Saved in this browser.','Guardado en este navegador.')}
 });
 function write(v){
  try{localStorage.setItem(storageKey,JSON.stringify(v));named=JSON.parse(JSON.stringify(v));return true}
  catch{msg.textContent=t('This browser cannot save the plan. You can still start or print it.','Este navegador no puede guardar el plan. Aún puede iniciarlo o imprimirlo.');return false}
 }
 savebox.append(el('summary','',t('Save a routine on this device','Guardar una rutina en este dispositivo')),el('p','',t('Anyone using this browser can see saved plans. Use the same name to update one.','Quien use este navegador podrá ver los planes. Use el mismo nombre para actualizar uno.')),name,save);
 function drawChoices(){
  choices.replaceChildren();library.replaceChildren();
  const item=(label,id,group)=>{
   const b=button(label,()=>{load(id);(named[id]?library:choices).querySelector('[aria-pressed=true]')?.focus({preventScroll:true})});b.setAttribute('aria-pressed',String(id===preset));if(id===tablet){
    const mark=el('span','rt-device');window.familySymbols.put(mark,'tablet');b.prepend(mark);b.className='rt-tablet'
   }
   group.append(b);
  };
  if(source)item(t('My current steps','Mis pasos actuales'),-1,choices);
  routines.forEach((r,i)=>{if(i===2)item(routines[tablet][0],tablet,choices);if(i!==tablet)item(r[0],i,choices)});
  for(const [id,v] of Object.entries(named)){
   const pair=box('rt-pair');item(v.name,id,pair);
   const del=button('×',()=>{if(del.dataset.confirm){if(write(Object.fromEntries(Object.entries(named).filter(([k])=>k!==id)))){if(preset===id)preset=null;drawChoices()}}
    else{del.dataset.confirm='1';del.textContent=t('Delete?','¿Eliminar?');del.removeAttribute('aria-label')}});
   attr(del,t('Remove ','Eliminar ')+v.name);pair.append(del);library.append(pair)
  }
 }
 const durationTools=window.familyDuration;
 const timeHelp=t('Enter minutes and seconds. Tap “Last used” to reuse your last custom time in this browser.','Indique los minutos y segundos. Toque «Último tiempo» para repetir el último tiempo que eligió en este navegador.');
 const timeNote=el('p','rt-duration-help',timeHelp);
 timeNote.setAttribute('role','status');
 let lastEdited=null,selecting=false;
 // Keep the first Last used button from moving the next control during a tap.
 modal.addEventListener('pointerdown',()=>{selecting=true},true);
 modal.addEventListener('pointercancel',()=>{selecting=false});
 modal.addEventListener('click',()=>{if(selecting){selecting=false;rememberTime()}});
 modal.addEventListener('keydown',()=>{selecting=false});
 function rememberTime(){
  if(!lastEdited||!rows.includes(lastEdited))return;
  const seconds=lastEdited[2]*60+lastEdited[3];
  if(durationTools.valid(seconds)){
   const stored=durationTools.remember(seconds);
   timeNote.textContent=stored?timeHelp:t('Time set. This browser cannot save it for later.','Tiempo fijado. Este navegador no puede guardarlo para después.')
  }
  lastEdited=null
 }
 function load(id){
  rememberTime();
  preset=id;rows=(id===-1?source:named[id]?.steps||routines[id].slice(1)).map(([i,label,min,sec=0,photo])=>[i,label,min,sec,photo||'']);
  name.value=named[id]?.name||'';msg.textContent='';drawChoices();drawEditor();
 }
 function drawEditor(){
  editor.replaceChildren();
  rows.forEach((r,i)=>{
   const line=box('rt-row'),count=el('span','rt-count',String(i+1)),pick=el('select'),text=el('input');
   const stepName=t('Step ','Paso ')+(i+1);
   const electronics=el('optgroup'),other=el('optgroup');
   electronics.label=t('Electronics','Dispositivos electrónicos');other.label=t('Other pictures','Otras imágenes');
   pictures.forEach((symbol,j)=>{const o=el('option','',(symbol||'—')+' '+names[j]);o.value=symbol;(j<devices.length?electronics:other).append(o)});
   pick.append(electronics,other);
   pick.value=r[0];attr(pick,t('Picture for ','Imagen para ')+stepName);pick.onchange=()=>{
    const previous=window.familyLocale.text(window.familySymbols.deviceName(r[0],lang==='es'));
    const word=window.familyLocale.text(window.familySymbols.deviceName(pick.value,lang==='es'));
    if(word&&(!text.value.trim()||text.value===previous||routines[preset]?.[i+1]?.[1]===text.value))r[1]=text.value=word;
    if(r[4]){r[4]='';renderTools()}
    r[0]=pick.value;delete symbol.dataset.acSymbol;symbol.textContent=r[0]||'—';window.familySymbols?.put(symbol,window.familySymbols.key(r[0]))};
   const image=box('rt-pick'),symbol=el('span','',r[0]||'—');symbol.setAttribute('aria-hidden','true');window.familySymbols?.put(symbol,window.familySymbols.key(r[0]));image.append(symbol,pick);
   text.value=r[1];text.placeholder=stepName;text.maxLength=95;text.autocomplete='off';attr(text,stepName);text.oninput=()=>r[1]=text.value;
   const duration=box('rt-duration');
   const inputs=[];
   for(const [k,label] of [[2,'min'],[3,t('sec','seg')]]){
    const field=el('input'),wrap=el('label');field.type='number';field.min=0;field.step=1;field.inputMode='numeric';field.value=r[k];attr(field,stepName+' '+label);
    field.oninput=()=>{
     r[k]=field.value===''?0:Number(field.value);
     lastEdited=durationTools.parse(...inputs)?r:null
    };
    field.onchange=()=>{
     field.oninput();
     if(lastEdited&&!selecting)rememberTime()
    };
    inputs.push(field);wrap.append(field,d.createTextNode(label));duration.append(wrap);
   }
   duration.append(durationTools.last(seconds=>{
    inputs[0].value=r[2]=Math.floor(seconds/60);inputs[1].value=r[3]=seconds%60;
    lastEdited=null;msg.textContent=''
   },stepName));
   const remove=button('×',()=>{rows.splice(i,1);drawEditor();add.focus()},'rt-remove');remove.disabled=rows.length===2;attr(remove,t('Remove ','Quitar ')+stepName);
   line.append(count,image,text,duration,remove);editor.append(line);
   let tools;
   function renderTools(){
    tools?.remove();tools=window.stepPhotos.controls(stepName,!!r[4],src=>{
     r[4]=src;r[0]=pick.value='';delete symbol.dataset.acSymbol;
     symbol.textContent='—';window.stepPhotos.render(symbol,src,r[1]);
    });
    line.append(tools);window.stepPhotos.render(symbol,r[4],r[1])
   }
   renderTools();
  });
  add.disabled=rows.length>=6;
 }
 function valid(){
  if(window.stepPhotos.busy(editor))return false;
  for(const [i,r] of rows.entries()){
   const fields=editor.children[i].querySelectorAll('input:not([type=file])');
   if(!r[1].trim()&&!r[4]){msg.textContent=t('Name each activity.','Escriba cada actividad.');fields[0].focus();return false}
   const seconds=durationTools.parse(fields[1],fields[2]);
   if(!seconds){msg.textContent=durationTools.issue();(!fields[2].validity.valid?fields[2]:fields[1]).focus();return false}
   fields[1].value=r[2]=Math.floor(seconds/60);fields[2].value=r[3]=seconds%60
  }
  rememberTime();
  msg.textContent='';return true
 }
 const print=button(t('Print picture plan','Imprimir plan con imágenes'),()=>{
  if(!valid())return;
  const sheet=el('section','rt-paper');sheet.append(el('h1','',name.value||title));
  rows.forEach(([pic,label,m,s,photo],i)=>{
   const line=el('p'),mark=el('span','rt-paper-pic',pic);
   window.familySymbols.put(mark,window.familySymbols.key(pic));window.stepPhotos.render(mark,photo,label);
   line.append(el('strong','',String(i+1)),mark,el('span','',label),el('b','',time(m*60+s)));sheet.append(line)
  });
  d.body.append(sheet);d.body.classList.add('rt-print');
  const done=()=>{sheet.remove();d.body.classList.remove('rt-print')};
  window.addEventListener('afterprint',done,{once:true});window.print();
 });
 function startRun(forChild){
  if(!valid())return;
  if(sound.checked)audio();
  setup.hidden=true;stage.hidden=false;header.classList.add('rt-compact');modal.classList.add('rt-playing');
  clearRequest();begin(0);setChild(forChild)
 }
 const start=button(t('Start','Iniciar'),()=>startRun(false),'rt-primary');
 const startChild=button(t('Start in child view','Iniciar en modo infantil'),()=>startRun(true),'rt-child-start');
 const childTip=el('p','rt-child-tip',t('Handing over your phone? In child view, your child can ask for help or more time. Only the parent controls change the time.','¿Va a pasarle el teléfono? En modo infantil, su hijo puede pedir ayuda o más tiempo. Solo los controles para adultos cambian la duración.'));
 bottom.append(start,startChild,print);
 setup.append(el('p','rt-intro',t('Pick a routine or tap a picture to change it. You can edit the words and time for each step.','Elija una rutina o toque una imagen para cambiarla. Puede editar el texto y el tiempo de cada paso.')),choices,library,
  timeNote,editor,add,prefs,el('p','rt-child-tip',window.stepPhotos.note()),savebox,msg,childTip,
 el('p','rt-foot',t('Keep this screen open. A sleeping device or background tab can delay the cue.','Mantenga esta pantalla abierta. El aviso puede retrasarse si se apaga la pantalla o cambia de pestaña.')),bottom);
 const board=box('rt-board'),now=box('rt-now'),next=box('rt-next'),current=box('rt-words'),soon=box('rt-words'),ring=box('rt-ring'),clockface=box('rt-face'),pic=box('rt-pic'),num=box('rt-digits'),nextPic=box('rt-pic'),status=box('rt-status'),controls=box('rt-actions'),progress=box('rt-progress');
 const nowTitle=box('rt-label',t('Now','Ahora')),nextTitle=box('rt-label',t('Next','Después'));
 status.setAttribute('role','status');status.setAttribute('aria-atomic','true');num.setAttribute('role','timer');ring.setAttribute('aria-hidden','true');
 clockface.append(pic);ring.append(clockface);now.append(nowTitle,ring,current,num);next.append(nextTitle,nextPic,soon);board.append(now,next);
 const pause=button(t('Pause','Pausar'),()=>{if(mode==='run'){tick();if(mode==='run')hold()}else if(mode==='hold'){run();announce()}else if(mode==='wait')advance();else if(mode==='done'){clearRequest();begin(0)}},'rt-primary');
 const extra=button(t('+1 min','+1 min'),()=>{if(request==='time')clearRequest();const restart=mode==='wait';if(mode==='run')tick();if(mode==='done')return;
  total+=60000;left+=60000;if(mode==='run')end+=60000;if(restart||mode==='wait')run();paint();announce()});
 const skip=button(t('Next step','Siguiente paso'),advance),edit=button(t('Edit routine','Editar rutina'),showEdit);
 controls.append(pause,extra,skip,edit);stage.append(progress,board,status,controls);
 // The clock is shared across views. Requests are visual messages only.
 let child=false,request='';
 const switchView=button('',()=>setChild(!child),'rt-view');
 const asks=box('rt-asks'),answer=box('rt-answer'),signal=el('strong'),childActions=box('rt-child-actions');
 const ready=button('',()=>{if(mode==='hold'){run();announce();focusStage()}else if(mode==='wait'){clearRequest();advance();if(child)focusStage()}},'rt-primary rt-ready');
 const clear=button(t('Clear','Borrar'),clearRequest,'rt-clear');
 signal.setAttribute('role','status');signal.setAttribute('aria-atomic','true');
 answer.append(signal,clear);answer.hidden=true;
 for(const [key,label,phrase] of [
  ['help',t('Help','Ayuda'),t('I need help','Necesito ayuda')],
  ['time',t('More time','Más tiempo'),t('I need more time','Necesito más tiempo')]
 ]){
  const b=button('',()=>{
   const toggle=request===key;clearRequest();
   if(toggle)return;
   request=key;b.setAttribute('aria-pressed','true');answer.hidden=false;signal.textContent=phrase;
  });
  const mark=el('span','rt-ask-icon');window.familySymbols?.put(mark,key);
  b.setAttribute('aria-pressed','false');b.append(mark,el('span','',label));asks.append(b)
 }
 function clearRequest(){
  request='';answer.hidden=true;signal.textContent='';
  for(const b of asks.children)b.setAttribute('aria-pressed','false')
 }
 function focusStage(){
  const target=child?(mode==='wait'?ready:nowTitle):pause;
  target.focus({preventScroll:true})
 }
 function syncView(){
  modal.classList.toggle('rt-child',child);
  switchView.textContent=child?t('Parent view','Modo adulto'):t('Child view','Modo infantil');
  switchView.hidden=mode==='edit';exit.hidden=child;heading.hidden=child;
  controls.hidden=child;childActions.hidden=!child||mode==='done';
  header.dataset.step=mode==='done'?t('All done','Terminé'):t('Step ','Paso ')+(step+1)+' / '+rows.length;
  ready.hidden=mode!=='wait'&&mode!=='hold';ready.textContent=mode==='hold'?t('Resume','Continuar'):step+1===rows.length?t('Finish','Terminar'):t('I’m ready','Estoy listo');
  // Keep announcements available to assistive technology without repeating both labels visually.
  status.classList.toggle('rt-quiet',child&&mode==='run');
 }
 function setChild(on){
  child=on;syncView();modal.scrollTop=0;
  if(mode!=='edit')focusStage()
 }
 header.insertBefore(switchView,exit);switchView.hidden=true;
 nowTitle.tabIndex=-1;childActions.append(ready,asks);stage.append(answer,childActions);
 const time=seconds=>Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 function showEdit(){
  stop();mode='edit';setChild(false);clearRequest();setup.hidden=false;stage.hidden=true;header.classList.remove('rt-compact');modal.classList.remove('rt-playing');modal.scrollTop=0;heading.tabIndex=-1;heading.focus()
 }
 async function wake(){
  if(!navigator.wakeLock||mode!=='run'||lock||requesting||d.hidden)return;
  requesting=true;try{const granted=await navigator.wakeLock.request('screen');
   if(mode==='run'){lock=granted;granted.addEventListener('release',()=>{if(lock===granted)lock=null})}else await granted.release()
  }catch{}finally{requesting=false}
 }
 function stop(){clearInterval(clock);clock=null;if(lock){lock.release().catch(()=>{});lock=null}}
 function announce(){
  syncView();
  const waiting=mode==='wait',done=mode==='done',paused=mode==='hold';
  const nextText=rows[step+1]?(rows[step+1][1]||window.stepPhotos.title()):t('All done','Fin');
  pause.textContent=done?t('Play again','Repetir'):waiting?(step+1===rows.length?t('Finish','Terminar'):t('I’m ready','Estoy listo')):paused?t('Resume','Continuar'):t('Pause','Pausar');
  extra.hidden=done;skip.hidden=waiting||done;skip.textContent=step===rows.length-1?t('Finish','Terminar'):t('Next step','Siguiente paso');
  status.textContent=done?t('Routine complete.','Rutina terminada.'):waiting?t('Ready to change? Take more time if you need it.','¿Pasamos al siguiente paso? Puedes pedir más tiempo.'):paused?t('Paused. Take your time.','En pausa. Tómate tu tiempo.'):t('Now, ','Ahora, ')+rows[step][1]+t('. Next, ','. Después, ')+nextText+'.';
 }
 function paint(){
  const seconds=Math.max(0,Math.ceil(left/1000));ring.style.setProperty('--left',(360*left/total)+'deg');
  num.hidden=!digits.checked||mode==='done'||mode==='wait';if(num.textContent!==time(seconds))num.textContent=time(seconds)
 }
 function begin(i){
  stop();step=i;delete pic.dataset.acSymbol;delete nextPic.dataset.acSymbol;const r=rows[i],after=rows[i+1];next.hidden=!r;
  progress.replaceChildren();rows.forEach((x,j)=>progress.append(el('span',j<i?'rt-past':j===i?'rt-present':'')));
  attr(progress,t('Step ','Paso ')+Math.min(rows.length,i+1)+' / '+rows.length);
  if(!r){mode='done';pic.textContent='✓';window.familySymbols?.put(pic,'done');current.textContent=t('All done','Fin');nowTitle.textContent=t('Finished','Terminado');left=0;ring.style.setProperty('--left','360deg');num.hidden=true;announce();focusStage();return}
  nowTitle.textContent=t('Now','Ahora');pic.textContent=r[0]||String(i+1);current.textContent=r[1];nextPic.textContent=after?after[0]||String(i+2):'✓';window.familySymbols?.put(pic,window.familySymbols.key(r[0]));window.familySymbols?.put(nextPic,after?window.familySymbols.key(after[0]):'done');window.stepPhotos.render(pic,r[4],r[1]);if(after)window.stepPhotos.render(nextPic,after[4],after[1]);soon.textContent=after?after[1]:t('All done','Fin');
  left=total=(r[2]*60+r[3])*1000;run();paint();announce();
 }
 function run(){mode='run';end=Date.now()+left;clock=setInterval(tick,200);wake()}
 function hold(){stop();mode='hold';announce()}
 function advance(){begin(step+1)}
 function tick(){
  if(mode!=='run')return;
  left=Math.min(total,Math.max(0,end-Date.now()));paint();
  if(!left){stop();chime();if(manual.checked){mode='wait';paint();announce();focusStage()}else advance()}
 }
 listen(d,'visibilitychange',()=>{if(!d.hidden&&mode==='run'){tick();wake()}});
 listen(window,'pagehide',()=>{rememberTime();if(mode==='run')hold()});
 function close(){
  rememberTime();stop();if(modal.open)modal.close();
  if(location.hash==='#now-next')history.replaceState(null,'',location.pathname+location.search+origin);
  if(trigger?.isConnected)trigger.focus({preventScroll:true});
 }
 modal.addEventListener('cancel',e=>{e.preventDefault();if(child)setChild(false);else close()});
 modal.addEventListener('close',()=>{if(!modal.open)stop()});
 function open(target,steps,index){
  if(modal.open)return;
  d.dispatchEvent(new Event('routine-open'));
  trigger=target;origin=location.hash==='#now-next'?'':location.hash;
  if(index==='tablet')index=tablet;
  if(steps){source=steps;load(-1)}else if(!rows.length||index!==undefined){source=null;load(index||0)}
  durationTools.refresh();modal.showModal();showEdit();
 }
 function route(){if(location.hash==='#now-next')open(null,null,new URLSearchParams(location.search).get('routine')==='tablet'?'tablet':undefined);else if(modal.open)close()}
 listen(window,'hashchange',route);
 const entry=(steps,index)=>{
  const c=button('',()=>window.familyRoutine?.open(c,steps?.(),index),'rt-entry');
  const mark=el('span','rt-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="32" r="23" fill="#fffaf0" stroke="currentColor" stroke-width="3"/><path d="M30 14a18 18 0 1 1-16 26l16-8Z" fill="'+(asd?'#7ca6c2':'#e89c60')+'"/><path d="M30 31V17m0 15 10 5M25 4h10m-5 1v4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  const copy=el('span','rt-copy');copy.append(el('strong','',steps?t('Time these steps','Poner tiempo a estos pasos'):title),el('span','',steps?t('Use your own words and pictures.','Use sus palabras e imágenes.'):t('Show what’s happening now and what comes next.','Muestre lo que pasa ahora y lo que sigue.')));
  c.append(mark,copy,el('span','rt-open',t('Set up','Preparar')+' ›'));return c;
 };
 cleanup=()=>{life.abort();stop();modal.remove();if(context?.close)context.close().catch(()=>{})};
 window.familyRoutine={entry,open,pictureFor:key=>pictures.find(p=>window.familySymbols.key(p)===key)||''};route();
 }
 install();menu?.addEventListener('change',install);
})();
