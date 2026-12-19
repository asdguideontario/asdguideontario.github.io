/* Shared communication tools. A local, optional companion to a child's own AAC. */
(()=>{
'use strict';
const d=document,sy=window.familySymbols,$=(s,n=d)=>n.querySelector(s),asd=d.body.hasAttribute('data-quiet-guide');
const page=(d.body.dataset.page||location.pathname.split('/').pop()||'index').split('.')[0];
const el=(tag,cls='',text)=>{const x=d.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};
const box=(...children)=>{const x=el('div');x.append(...children);return x};
const p=text=>el('p','',text);
const button=(text,fn,cls='')=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;return b};
const art=(key,img)=>{const n=el('span','ac-art');if(img){const a=el('img');a.alt='';a.src=img;n.append(a)}else sy.put(n,key);return n};
const validPhoto=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(v);
const ids=['talk-board','safe-space','personal-space','communication-cards'],icons=['board','room','space','cards'];
let es,lang,opener,dialog,part,byHash,storeKey,words,defaults,titles,hints;
const t=window.familyLocale.t;
const layouts={},plans={},planCards={};
function translate(){
 es=window.familyLocale.lang()==='es';
 lang=window.familyLocale.tag(window.familyLocale.lang());storeKey='family-board-v1-'+lang;
 titles=t(['Communication board','Safe space','Personal space'],['Tablero de comunicación','Espacio seguro','Espacio personal']);
 hints=t(['Choose from 12 messages','Plan a quiet break','Ask before getting close'],['Elegir entre 12 mensajes','Preparar una pausa','Preguntar antes de acercarse']);
 titles.push(t('Communication cards','Tarjetas de comunicación'));
 hints.push(t('Board, Safe space and Personal space','Tablero, espacio seguro y espacio personal'));
 const en='Yes|No|Stop|Help|Break|All done|I need space|Less noise|Stay near me|More|More time|Something else|Show me|Listen|Later|Watch|Play|Toilet|Drink|Eat|It hurts|Hug|Outside|Quiet place|Ask|Talk|Timer|Headphones|Home|Book|Pencil|Bag|Shoes|Screen|Toy|Basket|Toothbrush|Night|Music|Shirt|Bed|Car|Wash|Snack|Happy|Sad|Love|Key|Folder|Paper|Sock|Bus|Puzzle|Ball|Bowl|Bath|Box|Coat|Slide';
 const sp='Sí|No|Para|Ayuda|Pausa|Terminé|Necesito espacio|Menos ruido|Quédate cerca|Más|Más tiempo|Otra cosa|Muéstrame|Escúchame|Después|Mirar|Jugar|Baño|Beber|Comer|Me duele|Abrazo|Afuera|Lugar tranquilo|Preguntar|Hablar|Temporizador|Auriculares|Casa|Libro|Lápiz|Mochila|Zapatos|Pantalla|Juguete|Cesta|Cepillo de dientes|Noche|Música|Camiseta|Cama|Coche|Lavar|Merienda|Feliz|Triste|Amor|Llave|Carpeta|Papel|Calcetín|Autobús|Rompecabezas|Pelota|Tazón|Bañera|Caja|Abrigo|Tobogán';
 const labels=t(en,sp).split('|');
 words=Object.fromEntries(sy.keys.map((k,i)=>[k,labels[i]]));
 for(const [,k,en,sp] of sy.devices)if(k!=='screen')words[k]=t(en,sp);
 defaults=sy.keys.slice(0,12).map(k=>({k,label:words[k]}));
 if(!layouts[lang]){
  layouts[lang]=defaults.slice();
  try{
   const a=JSON.parse(localStorage.getItem(storeKey));
   if(Array.isArray(a)&&a.length===12&&a.every(c=>c&&sy.keys.includes(c.k)&&typeof c.label==='string'&&c.label.length<=80&&(!c.img||validPhoto(c.img))))layouts[lang]=a;
  }catch{}
 }
 if(!plans[lang])plans[lang]={place:'',meets:''};
}
function tile(c,on){
 const b=button('',on,'ac-tile');b.append(art(c.k,c.img),el('span','',c.label));b.lastElementChild.dir='auto';b.setAttribute('aria-pressed','false');return b
}
function row(cls,...items){const n=box(...items);n.className=cls;return n}
function printPage(...nodes){
 clearPaper();
 const paper=el('article','ac-paper');paper.lang=lang;paper.dir=window.familyLocale.dir(lang);
 paper.append(el('h1','',titles[part]),...nodes.map(n=>n.cloneNode(true)),el('small','',t('Toronto family guide','Guía para familias de Toronto')+' · '+(asd?'Autism / TEA':'ADHD / TDAH')));
 d.body.append(paper);d.body.classList.add('ac-printing');window.print()
}
function clearPaper(){d.body.classList.remove('ac-printing');$('.ac-paper')?.remove()}
window.addEventListener('afterprint',clearPaper);
const printBtn=fn=>button(t('Print / Save PDF','Imprimir / Guardar PDF'),fn,'ac-print');
function modelling(){
 const tip=el('details','ac-tip');
 const source=el('a','',t('See examples of AAC modelling (AssistiveWare)','Ver ejemplos de modelado de CAA (AssistiveWare, en inglés)'));
 source.href='https://www.assistiveware.com/learn-aac/start-modeling';source.target='_blank';source.rel='noopener noreferrer';
 tip.append(el('summary','',t('How to use this with AAC','Cómo usarlo con la CAA')),
 p(t('Keep your child’s augmentative and alternative communication (AAC) system within reach. This small board is one more option. Ask before touching their device.','Mantenga al alcance de su hijo su sistema de comunicación aumentativa y alternativa (CAA). Este tablero es otra opción. Pida permiso antes de tocar su dispositivo.')),
 p(t('Try it yourself first. Point to “Break” as you say “I need a break” and pause. Accept a look, gesture, movement, sign, word or no response. There’s no need to copy you.','Dé el ejemplo. Señale «Pausa» mientras dice «Necesito una pausa» y espere. Acepte una mirada, un gesto, un movimiento, una seña, palabras o el silencio. No hace falta que le imite.')),
 p(t('These are original pictures. Use “Edit board” to match familiar words, pictures and positions. Ask your speech-language pathologist about symbol size, spacing or other ways to select a message.','Estas imágenes son originales. Use «Editar tablero» para adaptar las palabras, las imágenes y su ubicación. Consulte con su especialista en lenguaje sobre el tamaño, el espacio entre símbolos u otras formas de elegir un mensaje.')),source);
 return tip
}
function childSwitch(host,keepMessage=false){
 const control=button(t('Child view','Modo infantil'),toggle,'ac-child');
 control.setAttribute('aria-pressed','false');
 if(keepMessage)host.classList.add('ac-communicate');
 function toggle(){
  const active=host.classList.toggle('ac-only');
  dialog.classList.toggle('ac-handoff',active);
  control.textContent=active?t('Parent view','Modo adulto'):t('Child view','Modo infantil');
  control.setAttribute('aria-pressed',String(active));
  const first=$('.ac-all',host)||$('.ac-tile',host);
  (active?first:control)?.focus({preventScroll:true});dialog.scrollTop=0
 }
 return control
}
function board(host){
 const cells=layouts[lang],grid=el('div','ac-grid'),msg=el('strong','ac-message'),tip=modelling();
 const start=t('Point or tap. You can also use your own way to communicate.','Señala, toca o comunícate a tu manera.');
 msg.setAttribute('role','status');msg.textContent=start;
 const reset=button(t('Clear','Borrar'),()=>select(-1));
 const live=row('ac-live',msg,reset);
 let active=-1;
 function select(i){
  active=i;
  [...grid.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  msg.textContent=i<0?start:cells[i].label;live.classList.toggle('ac-chosen',i>=0);
 }
 function draw(){
  grid.replaceChildren(...cells.map((c,i)=>tile(c,()=>select(active===i?-1:i))));
  select(-1)
 }
 draw();
 const edit=button(t('Edit board','Editar tablero'),()=>editor(host,active<0?0:active));
 const actions=row('ac-actions',edit,printBtn(()=>{
  const notes=el('div','ac-print-tips');notes.append(...[...tip.querySelectorAll('p')].map(v=>v.cloneNode(true)));
  printPage(p(start),grid,notes);
 }));
 host.append(childSwitch(host,true),live,grid,actions,tip)
}
function field(label,input){const n=el('label','ac-field');n.append(el('span','',label),input);return n}
function editor(host,index){
 dialog.classList.add('ac-editing');
 const cells=layouts[lang].slice(),grid=el('div','ac-grid ac-preview'),pick=el('select'),label=el('input'),photo=el('input'),keep=el('input'),status=p('');
 let busy=false;
 const saved=()=>{try{return !!localStorage.getItem(storeKey)}catch{return false}};
 keep.type='checkbox';keep.checked=saved();status.setAttribute('role','status');
 photo.type='file';photo.accept='image/png,image/jpeg,image/webp';label.maxLength=80;label.dir='auto';label.autocomplete='off';
 for(const k of sy.keys)pick.add(new Option(words[k],k));
 function update(){
  const c=cells[index],b=grid.children[index];b.replaceChildren(art(c.k,c.img),el('span','',c.label))
 }
 function load(i){
  index=i;pick.value=cells[i].k;label.value=cells[i].label;photo.value='';
  [...grid.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 }
 function draw(){grid.replaceChildren(...cells.map((c,i)=>tile(c,()=>{if(!busy)load(i)})));load(index)}
 pick.onchange=()=>{cells[index]={k:pick.value,label:words[pick.value]};update();load(index)};
 label.oninput=()=>{cells[index]={...cells[index],label:label.value.trim()||words[pick.value]};update()};
 const forget=button(t('Use built-in picture','Usar dibujo original'),()=>{cells[index]={...cells[index],img:undefined};update();load(index)});
 photo.onchange=()=>{
  const f=photo.files[0];if(!f||busy)return;
  const fail=()=>{status.textContent=t('Choose a PNG, JPG or WebP file under 2 MB.','Elija un archivo PNG, JPG o WebP de menos de 2 MB.')};
  if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>2000000){fail();return}
  busy=true;status.textContent=t('Reading picture…','Leyendo imagen…');
  const reader=new FileReader();
  reader.onloadend=()=>{
   busy=false;
   if(!validPhoto(reader.result)){fail();return}
   cells[index]={...cells[index],img:reader.result};update();status.textContent=''
  };reader.readAsDataURL(f)
 };
 const restore=button(t('Reset all 12 cards','Restablecer las 12 tarjetas'),()=>{if(!busy){cells.splice(0,12,...defaults);keep.checked=false;draw();status.textContent=t('Apply to reset and remove the saved board.','Pulse Aplicar para restablecer y eliminar el tablero guardado.')}});
 const back=()=>{dialog.classList.remove('ac-editing');host.replaceChildren();board(host);dialog.scrollTop=0;$('.ac-actions button',host).focus({preventScroll:true})};
 const apply=button(t('Apply','Aplicar'),()=>{
  if(busy)return;
  try{if(keep.checked)localStorage.setItem(storeKey,JSON.stringify(cells));else localStorage.removeItem(storeKey)}
  catch{if(keep.checked){status.textContent=t('Could not save on this device. Untick the box to apply for this page only.','No se pudo guardar. Desmarque la casilla para usarlo solo en esta página.');return}
   if(saved()){status.textContent=t('Could not remove saved data. Check browser settings.','No se pudieron borrar los datos. Revise los ajustes del navegador.');return}}
  layouts[lang]=cells;back()
 },'ac-main');
 draw();
 host.replaceChildren(p(t('Select a card. Choose a picture, then change the words if needed.','Elija una tarjeta y una imagen. Cambie las palabras si lo desea.')),grid,
 row('ac-fields',field(t('Picture','Imagen'),pick),field(t('Words','Palabras'),label)),
 field(t('Or use a familiar picture from this device (under 2 MB)','O elija una imagen del dispositivo (menos de 2 MB)'),photo),
 row('ac-actions',forget,restore),row('ac-check',field(t('Remember this board in this browser for this language','Recordar este tablero en este navegador para este idioma'),keep)),
 p(t('Pictures stay on this device. Anyone using this browser can see saved cards. Leave the box unticked to remove the saved copy and use changes only on this page.','Las imágenes se quedan en este dispositivo. Quien use el navegador podrá ver las tarjetas guardadas. Deje la casilla sin marcar para borrar la copia guardada y usar los cambios solo en esta página.')),
 status,row('ac-actions',apply,button(t('Cancel','Cancelar'),back)));
 dialog.scrollTop=0;grid.children[index].focus({preventScroll:true})
}
function skill(host,safe){
 const plan=plans[lang],prop=safe?'place':'meets';
 const lead=safe?t('Choose a place together where your child can take a break and leave freely.','Elijan juntos un lugar donde su hijo pueda descansar y salir cuando quiera.'):t('Ask before moving closer or touching. Either person can change their mind at any time.','Pregunte antes de acercarse o tocar. Cualquiera puede cambiar de opinión en cualquier momento.');
 const label=safe?t('My break spot','Mi lugar para descansar'):t('How I like to say hello','Cómo me gusta saludar');
 const example=safe?t('The reading corner','El rincón de lectura'):t('A wave from here','Saludar con la mano desde aquí');
 const input=el('input');input.placeholder=t('For example, ','Por ejemplo, ')+example;input.maxLength=72;input.value=plan[prop];input.autocomplete='off';input.oninput=()=>{plan[prop]=input.value};
 const keys=safe?['rest','quiet','near','space','help','done']:['space','near','stop','yes','no','different'];
 const responses=safe?t(['Pause the activity. Offer the chosen place or a break right here.','Reduce the sound or offer headphones if wanted.','Stay in sight without touching or asking questions.','Step back and stay available at a safe distance.','Offer one change at a time. “Shall I turn off the light?”','Let them leave. Ask what they would like to do next.'],['Ponga la actividad en pausa. Ofrezca el lugar elegido o descansar aquí mismo.','Baje el volumen u ofrezca auriculares si los quiere.','Quédese a la vista sin tocar ni hacer preguntas.','Dé un paso atrás y siga disponible a una distancia segura.','Ofrezca un cambio a la vez. «¿Apago la luz?»','Deje que salga. Pregunte qué le gustaría hacer después.']):
 t(['Step back. “Is this enough space?” Wait.','Stay nearby. Being close does not mean permission to touch.','Stop right away. Move back and give them room.','Only do what was agreed. Stop if they pull away.','Accept the answer right away. “OK, I’ll stay here.”','Offer an alternative, such as waving or smiling.'],['Retroceda. «¿Así tienes suficiente espacio?» Espere.','Quédese cerca. Estar cerca no da permiso para tocar.','Pare de inmediato. Retroceda y deje espacio.','Haga solo lo acordado. Pare si se aparta.','Acepte la respuesta de inmediato. «Está bien, me quedo aquí».','Ofrezca otra opción, como saludar con la mano o sonreír.']);
 const prompts=safe?t([
  ['Taking a break','Would you like a break here or in your quiet spot?'],
  ['Too much noise','I can make it quieter. What would help?'],
  ['After school','Would you like some space or shall I stay nearby?'],
  ['A busy shop','We can stop here. Show me what you need.'],
  ['Returning to an activity','More quiet time or are you all done?']
 ],[
  ['Hacer una pausa','¿Quieres descansar aquí o en tu lugar tranquilo?'],
  ['Demasiado ruido','Puedo bajar el ruido. ¿Qué te ayudaría?'],
  ['Después de la escuela','¿Quieres espacio o prefieres que me quede cerca?'],
  ['En una tienda llena','Podemos parar aquí. Muéstrame qué necesitas.'],
  ['Volver a una actividad','¿Quieres más calma o ya terminaste?']
 ]):t([
  ['Sitting together','Can I sit beside you?'],
  ['Saying hello','Would you like a hug? You can say no.'],
  ['Joining a game','Can I play with you?'],
  ['Someone is too close','Do you want me to step back?'],
  ['Helping with clothes','Can I help with your coat?']
 ],[
  ['Sentarse juntos','¿Me puedo sentar a tu lado?'],
  ['Saludar','¿Quieres un abrazo? Puedes decir que no.'],
  ['Unirse al juego','¿Puedo jugar contigo?'],
  ['Alguien se acerca demasiado','¿Quieres que me aleje un poco?'],
  ['Ayudar a vestirse','¿Te ayudo con el abrigo?']
 ]);
 const menu=el('select','ac-scenario');
 menu.add(new Option(t('Cards only · no phrase','Solo tarjetas · sin frase'),'none'));
 prompts.forEach(([name],i)=>menu.add(new Option(name,String(i))));
 const key=prop+'Scenario';
 menu.value=plan[key]??'0';
 const line=el('strong'),say=row('ac-say',art(safe?'room':'space'),line);
 line.setAttribute('aria-live','polite');
 function updatePrompt(){
  plan[key]=menu.value;
  say.hidden=menu.value==='none';
  line.textContent=say.hidden?'':(es?'«':'“')+prompts[+menu.value][1]+(es?'»':'”')
 }
 menu.onchange=updatePrompt;updatePrompt();
 const selector=field(t('Situation (optional)','Situación (opcional)'),menu);
 const hint=p(safe?t('Point or tap. Any way of communicating is welcome.','Pueden señalar, tocar o comunicarse a su manera.'):t('Point to “I need space” and take a step back. For “Stay near me”, stay close without touching. Your child can answer in any way.','Señale «Necesito espacio» y dé un paso atrás. Para «Quédate cerca», permanezca cerca sin tocar. Su hijo puede responder a su manera.'));
 const grid=el('div','ac-grid'),feedback=p('');feedback.className='ac-feedback';feedback.setAttribute('role','status');
 // Keep adult guidance tied to the original meaning of the request.
 const matches=keys.map(k=>{
  const match=layouts[lang].find(c=>c.k===k);
  return {k,label:words[k],img:match?.img}
 });
 keys.forEach((k,i)=>grid.append(tile(matches[i],()=>{
  [...grid.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  feedback.textContent=responses[i]
 })));
 const steps=el('ol','ac-steps');
 const entries=safe?[
 [t('Set it up when things are calm','Prepárenlo con calma'),asd?t('Try a corner with softer light or less noise. Let your child choose what feels comfortable. Keep their AAC and a favourite object within reach.','Prueben un rincón con luz suave o menos ruido. Deje que su hijo elija lo que le resulta cómodo. Mantenga a mano su CAA y un objeto favorito.'):t('Choose a spot away from distractions. Make room to move safely or sit with a cushion. Keep communication tools nearby.','Elijan un lugar con pocas distracciones y espacio para moverse de forma segura o sentarse con un cojín. Dejen a mano los apoyos de comunicación.')],
 [t('Practise in two places','Practiquen en dos lugares'),t('At home, point to “Break” when the blender starts. At school, agree on a signal and a supervised spot with the teacher before a noisy assembly.','En casa, señale «Pausa» cuando empiece a sonar la licuadora. En la escuela, acuerden con el docente una señal y un lugar supervisado antes de una asamblea ruidosa.')],
 [t('If they stay where they are','Si prefiere quedarse'),t('Bring the break to them. Pause requests, lower the noise and wait nearby. Never force a child into a space, block the exit or use it as punishment. They can leave before a timer ends.','Permita descansar ahí mismo. Haga una pausa, reduzca el ruido y espere cerca. Nunca obligue a entrar, bloquee la salida ni use el lugar como castigo. Puede salir antes de que suene el temporizador.')]
 ]:[
 [t('Ask and wait','Pregunte y espere'),asd?t('Give time to answer in their own way, including AAC. A clear yes is needed. If they freeze, turn away or do not answer, give space. Eye contact is optional.','Dé tiempo para responder a su manera, incluso con CAA. Hace falta un sí claro. Si se queda inmóvil, se aparta o no responde, deje espacio. No hace falta mirar a los ojos.'):t('Practise a pause before moving. Stop your feet, ask once and wait for a clear yes. If there is no answer or the person moves away, stay back.','Practiquen una pausa antes de acercarse. Pare, pregunte una vez y espere un sí claro. Si no hay respuesta o la persona se aparta, mantenga la distancia.')],
 [t('Practise both roles','Practiquen ambos papeles'),t('At home, offer a hug or a wave. Accept neither, too. At school, practise asking “Can I join you?” and waiting at the edge of the game. Let your child practise saying no to you.','En casa, ofrezca un abrazo o un saludo con la mano. También está bien rechazar ambos. En la escuela, practiquen preguntar «¿Puedo jugar?» y esperar a un lado. Deje que su hijo practique decirle que no.')],
 [t('If someone gets too close','Si alguien se acerca demasiado'),t('Model a repair. “I got too close. I’ll move back.” If someone ignores a stop signal, help your child move away safely and tell a trusted adult. Adults are responsible for safety.','Dé el ejemplo. «Me acerqué demasiado. Voy a retroceder». Si alguien no respeta la señal de parar, ayude a su hijo a alejarse de forma segura y a decírselo a un adulto de confianza. La seguridad es responsabilidad de los adultos.')]
 ];
 for(const [title,body] of entries){const li=el('li');li.append(el('strong','',title),p(body));steps.append(li)}
 const openBoard=button(t('Open communication board','Abrir tablero de comunicación'),()=>render(0,part),'ac-main');
 const child=childSwitch(host);
 const actions=row('ac-actions',openBoard,printBtn(()=>{
  const map=el('div','ac-map');
  matches.forEach((c,i)=>map.append(row('ac-pair',el('strong','',c.label),el('span','',responses[i]))));
  const selected=matches.find((c,i)=>grid.children[i].getAttribute('aria-pressed')==='true');
  printPage(p(lead),p(label+' — '+(input.value.trim()||'___________________')),...(say.hidden?[]:[say]),hint,grid,...(selected?[p(t('My choice — ','Mi elección — ')+selected.label)]:[]),map,steps)
 }));
 host.classList.add('ac-spaces');
 const demo=el('details','ac-tip');
 demo.append(el('summary','',t('How to use these cards','Cómo utilizar estas tarjetas')),p(lead),hint,field(label,input),steps);
 host.append(child,selector,say,grid,feedback,demo,actions)
}
// Cards show one message large. The board keeps all twelve choices in place.
function cards(host){
 const primary=layouts[lang], grid=el('div','ac-grid ac-deck');
 const everyday=['toilet','drink','eat','hurt','hug','play','outside','headphones','listen'];
 const extras=everyday.filter(k=>!primary.some(c=>c.k===k)).map(k=>({k,label:words[k]}));
 // Cards made by the parent are separate from the stable 12-place board.
 const ownKey='family-custom-cards-v1-'+lang;
 if(!planCards[lang]){
  let initial=[];
  try{
   const stored=JSON.parse(localStorage.getItem(ownKey)||'[]');
   if(Array.isArray(stored))initial=stored.filter(c=>c&&sy.keys.includes(c.k)&&typeof c.label==='string'&&c.label.length<=120&&(!c.img||validPhoto(c.img))).map(c=>({...c,saved:true}))
  }catch{}
  planCards[lang]=initial
 }
 const mine=planCards[lang];
 const form=el('div','ac-new');form.hidden=true;
 const create=button(t('Create a card','Crear una tarjeta'),()=>compose(),'ac-create ac-main');
 create.setAttribute('aria-expanded','false');create.setAttribute('aria-controls',form.id='ac-compose');
 function store(list){
  const saved=list.filter(c=>c.saved);
  try{if(saved.length)localStorage.setItem(ownKey,JSON.stringify(saved));else localStorage.removeItem(ownKey);return true}
  catch{return false}
 }
 function compose(original){
  const word=el('input'),pick=el('select'),photo=el('input'),keep=el('input'),status=p('');
  const preview=row('ac-preview'),name=el('strong');name.dir='auto';
  word.type='text';word.dir='auto';word.lang=lang;word.maxLength=120;word.autocomplete='off';word.value=original?.label||'';
  word.placeholder=t('You can type in any language.','Puede escribir en cualquier idioma.');
  for(const k of sy.keys)pick.add(new Option(words[k],k));
  pick.value=original?.k||'help';
  photo.type='file';photo.accept='image/png,image/jpeg,image/webp';
  keep.type='checkbox';keep.checked=!!original?.saved;
  status.setAttribute('role','status');
  let img=original?.img,busy=false;
  const refresh=()=>{name.textContent=word.value.trim()||words[pick.value];preview.replaceChildren(art(pick.value,img),name)};
  pick.onchange=()=>{img=null;photo.value='';refresh()};word.oninput=refresh;
  photo.onchange=()=>{
   const f=photo.files[0];if(!f||busy)return;
   const fail=()=>{status.textContent=t('Choose a PNG, JPG or WebP file under 2 MB.','Elija un archivo PNG, JPG o WebP de menos de 2 MB.');photo.value=''};
   if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>2000000)return fail();
   busy=true;photo.disabled=pick.disabled=save.disabled=true;status.textContent=t('Reading picture…','Leyendo imagen…');
   const reader=new FileReader();reader.onloadend=()=>{
    busy=false;photo.disabled=pick.disabled=save.disabled=false;
    if(!validPhoto(reader.result))return fail();
    img=reader.result;status.textContent='';refresh()
   };reader.readAsDataURL(f)
  };
  const cancel=()=>{form.hidden=true;form.replaceChildren();create.setAttribute('aria-expanded','false');create.focus()};
  const save=button(t('Use this card','Usar esta tarjeta'),()=>{
   if(busy)return;
   if(!word.value.trim()){status.textContent=t('Type your message','Escriba su mensaje');word.focus();return}
   const item={k:pick.value,label:word.value.trim(),img,saved:keep.checked},remaining=mine.filter(c=>c!==original);
   if((keep.checked||original?.saved)&&!store([item,...remaining])){status.textContent=t('Could not save on this device. Untick the box to apply for this page only.','No se pudo guardar. Desmarque la casilla para usar la tarjeta solo en esta página.');return}
   mine.splice(0,mine.length,item,...remaining);cancel();drawCards();grid.firstElementChild.click()
  },'ac-main');
  const controls=row('ac-actions',save,button(t('Cancel','Cancelar'),cancel));
  if(original)controls.append(button(t('Delete','Eliminar'),()=>{
   if(!window.confirm(t('Remove this card','¿Eliminar esta tarjeta?')))return;
   const next=mine.filter(c=>c!==original);
   if(original.saved&&!store(next)){status.textContent=t('Could not remove saved data. Check browser settings.','No se pudo borrar. Revise los ajustes del navegador.');return}
   mine.splice(0,mine.length,...next);cancel();drawCards()
  }));
  const upload=el('details','ac-tip');upload.append(el('summary','',t('Add a picture','Añadir una foto')),field(t('Or use a familiar picture from this device (under 2 MB)','O elija una imagen del dispositivo (menos de 2 MB)'),photo));
  form.replaceChildren(field(t('Your own words','Sus propias palabras'),word),field(t('Picture','Imagen'),pick),preview,upload,field(t('Keep this card in this browser','Guardar esta tarjeta en este navegador'),keep),p(t('Anyone using this browser can see saved cards.','Quien use este navegador podrá ver las tarjetas guardadas.')),status,controls);
  create.setAttribute('aria-expanded','true');form.hidden=false;refresh();word.focus()
 }
 const child=childSwitch(host);
 const intro=p(t('Tap a card to make it bigger. Edit the first 12 in Board.','Toque una tarjeta para ampliarla. Edite las primeras 12 en Tablero.'));
 const printer=printBtn(()=>printPage(grid));
 const actions=row('ac-actions');
 if(asd){
  const library=el('a','ac-library',t('Choose individual cards to print','Elegir tarjetas individuales para imprimir'));
  library.href=opener?.dataset.library||('cards.html?lang='+window.familyLocale.lang()+'#cards');
  if(page==='cards'){
   library.href='#cards';
   library.onclick=()=>{dialog.close();requestAnimationFrame(()=>$('#cards')?.scrollIntoView({block:'start'}))}
  }
  actions.append(library)
 }
 function enlarge(c,b){
  const offset=dialog.scrollTop;
  const large=el('div','ac-large');
  large.setAttribute('role','group');large.setAttribute('aria-label',c.label);
  const caption=el('strong','',c.label);caption.dir='auto';
  const back=button(t('All cards','Todas las tarjetas'),restore,'ac-all ac-main');
  const tools=row('ac-actions',back);
  function restore(){
   stopVoice();large.remove();host.classList.remove('ac-enlarged');
   dialog.scrollTop=offset;b.focus({preventScroll:true});
  }
  if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const error=el('span','');error.setAttribute('role','status');
   const say=button(t('Say it','Escuchar'),()=>{
    stopVoice();
    const fail=()=>{error.textContent=t('Voice unavailable. You can still show the picture.','No hay voz disponible. Puede mostrar la imagen.')};
    try{
     const phrase=new SpeechSynthesisUtterance(c.label);phrase.lang=lang;
     phrase.onerror=evt=>{if(!['interrupted','canceled'].includes(evt.error))fail()};
     voice=phrase;window.speechSynthesis.speak(phrase)
    }catch{fail()}
   });
   tools.append(say,error)
  }
  if(mine.includes(c))tools.append(button(t('Edit','Editar'),()=>{restore();compose(c)},'ac-own-action'));
  large.append(art(c.k,c.img),caption,tools);
  host.classList.add('ac-enlarged');host.append(large);dialog.scrollTop=0;back.focus({preventScroll:true});
 }
 function drawCards(){
 grid.replaceChildren();
 for(const c of [...mine,...primary,...extras]){
  const b=tile(c,()=>enlarge(c,b));b.removeAttribute('aria-pressed');grid.append(b)
 }
 }
 drawCards();host.append(child,printer,create,form,intro,grid);if(actions.childElementCount)host.append(actions)
}
let voice;
function stopVoice(){if(voice){window.speechSynthesis?.cancel();voice=null}}
function render(i,from){
 stopVoice();part=i;
 dialog.classList.remove('ac-handoff','ac-editing');
 const heading=el('h2','',titles[3]);heading.id='ac-title';heading.tabIndex=-1;
 const close=button(t('Close ×','Cerrar ×'),()=>dialog.close(),'ac-close');
 const head=row('ac-head',heading,close),host=el('div','ac-content');
 const options=el('div','ac-modes');options.setAttribute('role','group');options.setAttribute('aria-label',t('Choose a view','Elegir vista'));
 const names=t(['Board','Safe space','Personal space','Cards'],['Tablero','Espacio seguro','Espacio personal','Tarjetas']);
 for(const j of [3,0,1,2]){
  const b=button('',()=>{if(i!==j)render(j);$('.ac-modes [aria-pressed=true]',dialog)?.focus({preventScroll:true})});
  b.append(art(icons[j]),el('span','',names[j]));b.dataset.mode=ids[j];
  b.setAttribute('aria-pressed',String(i===j));b.setAttribute('aria-controls','ac-panel');
  options.append(b)
 }
 host.id='ac-panel';host.setAttribute('role','region');host.setAttribute('aria-label',titles[i]);
 dialog.replaceChildren(head,options,host);
 if(i===3)cards(host);
 else if(i===0){
  board(host);
  if(from!=null)host.prepend(button(t('Back to ','Volver a ')+titles[from],()=>render(from),'ac-back'))
 }else skill(host,i===1);
 dialog.scrollTop=0;
 if(dialog.open)heading.focus({preventScroll:true})
}
function show(i,b,via=false){
 if(!dialog){
  dialog=el('dialog','ac-dialog');dialog.id='ac-dialog';dialog.setAttribute('aria-labelledby','ac-title');d.body.append(dialog);
  dialog.addEventListener('cancel',e=>{
   if($('.ac-all',dialog)){e.preventDefault();$('.ac-all',dialog).click();return}
   if(dialog.classList.contains('ac-handoff')){e.preventDefault();$('.ac-child',dialog).click()}
  });
  dialog.onclose=()=>{
   stopVoice();
   dialog.classList.remove('ac-handoff');
   d.documentElement.classList.remove('ac-active');
   if(byHash&&ids.includes(location.hash.slice(1)))history.replaceState(history.state,'',location.pathname+location.search);
   byHash=false;dialog.replaceChildren();if(opener?.isConnected)opener.focus({preventScroll:true})
  }
 }
 opener=b;byHash=via;dialog.lang=lang;dialog.dir=window.familyLocale.dir(lang);
 render(i);
 if(!dialog.open)dialog.showModal();
 d.documentElement.classList.add('ac-active');$('#ac-title',dialog).focus({preventScroll:true})
}
// Quick tools share one rendering path for links and in-place controls.
// Reuse the original controls to retain return URLs, presets and keyboard focus.
function shortcut(b,key,title,hint,mini){
 const label=el('span','ac-label');label.append(el('strong','',title));
 if(!mini)label.append(el('small','',hint));
 b.replaceChildren(art(key),label);
 b.className='ac-shortcut';b.dataset.tool=key;
 if(b.tagName==='BUTTON')b.setAttribute('aria-haspopup','dialog');
 return b
}
function describe(b){
 const path=b.getAttribute('href')?.split(/[?#]/)[0];
 const ref=b.hash?.slice(1);
 const key={
  'cards.html':'cards','first-then.html':'first','schedule.html':'schedule',
  'tools-guide.html':'home','home-support.html':'home','search.html':'search',
  'timer.html':'timer','quick-support.html':'chat','checklist.html':'checklist',
  'assessment.html':'assessment','handout.html':'sheet'
 }[path]||{
  'p234-social':'play','p234-observe':'book',cards:'cards',boards:'first',scheds:'schedule',
  'route-school':'school','school-guides':'ages','parent-resource-library':'book',plan:'plan',timer:'time'
 }[ref]||'timer';
 const hint={
  cards:t('Show one message at a time','Mostrar un mensaje a la vez'),
  first:t('Show two steps in order','Mostrar dos pasos en orden'),
  schedule:t('Build a routine with pictures','Crear una rutina con imágenes'),
  timer:t('Show what changes when time is up','Mostrar qué sigue al terminar'),
  time:t('Time one activity','Medir una actividad'),
  home:t('Choose a situation to practise','Elegir qué practicar'),
  search:t('Search by word or topic','Buscar por palabra o tema'),
  chat:t('Try a short phrase together','Probar una frase breve'),
  checklist:t('Keep track of next steps','Anotar los próximos pasos'),
  book:ref==='p234-observe'?t('Explore what happened','Entender lo que pasó'):t('Explore resources for parents','Consultar recursos para familias'),
  school:t('Ask for help in class','Pedir apoyo en clase'),
  ages:t('Choose a school stage','Elegir la etapa escolar'),
  assessment:t('Find out where to start','Saber por dónde empezar'),
  plan:t('Prepare to finish screen time','Preparar el fin de la actividad'),
  sheet:t('Share the main steps','Compartir los pasos principales'),
  play:t('Try taking turns together','Practicar turnos en familia')
 }[key];
 const name=key==='timer'?t('Now and next timer','Temporizador de ahora y después'):b.textContent.trim();
 return [key,name,hint]
}
function rail(mini=false,existing=[]){
 const n=el('nav','ac-rail'+(mini?' ac-mini':''));n.lang=lang;n.dir=window.familyLocale.dir(lang);
 const heading=t('Quick tools','Herramientas rápidas');n.setAttribute('aria-label',heading);
 if(!mini)n.append(el('div','ac-heading',heading));
 const grid=el('div','ac-shortcuts');n.append(grid);
 const actions=existing.map(b=>[b,...describe(b)]);
 const add=([b,k,title,hint])=>grid.append(shortcut(b,k,title,hint,mini));
 // Keep the original card library reachable from the new, single entry.
 const library=actions.find(a=>a[1]==='cards');
 const entry=button('',()=>show(3,entry));entry.dataset.skill=ids[3];
 if(library){entry.dataset.library=library[0].getAttribute('href');library[0].remove()}
 actions.filter(a=>a[1]==='timer').forEach(add);
 add([entry,'cards',titles[3],hints[3]]);
 actions.filter(a=>!['timer','cards'].includes(a[1])).forEach(add);
 grid.dataset.size=grid.children.length;
 return n
}
function combine(){
 const area=asd?{
  index:'main>.sh-options','tools-guide':'#find .sh-toolbox','quick-support':'.fp-overview>.sh-options',
  start:'.fp-overview>.fp-row','full-guide':'main>.sh-options',
  cards:'main>.sh-direct','social-skills':'main>.sh-direct','behaviour-guide':'main>.sh-direct',
  schedule:'main>.sh-direct','first-then':'main>.sh-direct',timer:'main>.sh-direct,main>.rt-entry','screen-time':'main>.sh-direct,main>.rt-entry'
 }:{
  index:'main>.wp-rail','home-support':'.gp-list>.rt-entry,.gp-list>.wp-rail',
  'parent-strategies':'.gp-list>.rt-entry','quick-support':'.sp-overview>.wp-rail',
  school:'.sp-overview>.sd-links,.sp-resources>.wp-rail'
 };
 const selector=area[page];if(!selector)return;
 const sections=[...d.querySelectorAll(selector)].filter(x=>!x.matches('.fp-home-return'));
 if(!sections.length)return;
 const actions=sections.flatMap(n=>n.matches('button')?[n]:[...n.children].filter(b=>b.matches('a,button')));
 const marker=page==='start'?$('.fp-overview>.fp-title'):sections[0];
 const slot=d.createComment('quick tools');marker.before(slot);
 const nav=rail(false,actions);
 for(const x of sections)if(!x.matches('button'))x.remove();
 slot.replaceWith(nav)
}
function inline(){
 for(const s of d.querySelectorAll('#q10 .pc-tool,#q6 .pc-tool,#q9 .pc-tool,.gp-feelings .gp-tools,.gp-waiting .gp-tools,.gp-team .gp-tools,.sp-detail .sp-coach,.fp-board')){
  if($('.ac-rail',s))continue;
  const parent=s.closest('.fp-view,.sp-detail');
  const tools=parent?[...parent.querySelectorAll('.fp-actions .fp-timer,.fp-actions a[href*="cards.html"],.sp-links .sp-alarm')]:[];
  s.append(rail(true,tools))
 }
}
function devicePicker(){
 const tabs=$('#ftPick .cats'),items=$('#ftPick .arts');
 if(!tabs||!items)return;
 const active=$('.ac-device-tab',tabs)?.getAttribute('aria-selected')==='true';
 for(const node of d.querySelectorAll('.ac-device-tab,.ac-device-picture'))node.remove();
 const tab=el('button','cat ac-device-tab',t('Electronics','Dispositivos'));
 tab.type='button';tab.dataset.cat='devices';tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(active));
 tabs.firstElementChild?.after(tab);
 for(const [glyph,key,en,sp] of sy.devices){
  const name=es?sp:en;
  const opt=el('button','art ac-device-picture');opt.type='button';opt.dataset.u=glyph;opt.dataset.cat='devices';
  opt.setAttribute('aria-label',name);opt.hidden=!active;sy.put(opt,key);opt.append(el('span','',name.split(' /')[0]));
  items.append(opt)
 }
}
function mount(){
 translate();
 for(const n of d.querySelectorAll('.ac-rail,a[data-ac-search]'))n.remove();
 if(dialog?.open)dialog.close();
 if(['cards','schedule','first-then'].includes(page)){
  devicePicker();
  for(const b of d.querySelectorAll('button.art[aria-label]:not(.ac-device-picture)'))sy.put(b,sy.activity(b.textContent.trim()))
 }
 combine();
 for(const b of d.querySelectorAll('button[data-need]')){
  const k=sy.cardKeys[+b.dataset.need.slice(1)-1];if(k&&b.firstElementChild?.matches('[aria-hidden=true]'))sy.put(b.firstElementChild,k);else if(k&&b.firstChild?.nodeType===3)b.replaceChildren(art(k),d.createTextNode(' '+b.textContent.replace(/^\S+\s*/,'')))
 }
 if(page==='search'){
  const list=$('#search-list');
  const tablet=el('a','',t('Tablet / iPad — Now and next timer','Tableta / iPad — Temporizador de ahora y después'));
  tablet.href='index.html?lang='+window.familyLocale.lang()+'&routine=tablet#now-next';
  tablet.dataset.keywords='tablet ipad electronics screen phone game TV computer screen time transition dispositivos electrónicos celular teléfono pantalla videojuegos temporizador';tablet.dataset.acSearch='tablet';list.prepend(tablet);
  const extra=['aac caa symbols pictures communication nonverbal talking comunicar imágenes pictogramas','sensory break quiet space overload calm down ruido sensorial calma descanso pausa','boundaries distance touching hugs consent stop límites distancia abrazo consentimiento contacto','communication cards cards talk picture AAC tarjetas pictogramas comunicación CAA'];
  ids.forEach((id,i)=>{
   const a=el('a','',titles[i]+' — '+hints[i]);a.href='index.html?lang='+window.familyLocale.lang()+'#'+id;a.dataset.keywords=extra[i];a.dataset.acSearch=id;list.prepend(a)
  });$('#portal-search')?.dispatchEvent(new Event('input'))
 }
 inline()
}
function route(){
 const i=ids.indexOf(location.hash.slice(1));
 if(i>=0)show(i,[...d.querySelectorAll('[data-skill=communication-cards]')].find(b=>!b.closest('[hidden]'))||$('main'),true);
 else if(dialog?.open)dialog.close()
}
function init(){
 d.addEventListener('click',e=>{
  const b=e.target.closest('[data-show-aac]');
  if(b&&ids.includes(b.dataset.showAac))show(ids.indexOf(b.dataset.showAac),b)
 });
 mount();route();
 window.addEventListener('hashchange',route);
 new MutationObserver(()=>{if(window.familyLocale.tag(window.familyLocale.lang())!==lang||(!$('.ac-rail')&&$('main>.sh-direct,#find .sh-toolbox')))mount()}).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
 const area=$('#garden,#support,#find,.fp-root');
 if(area)new MutationObserver(inline).observe(area,{childList:true,subtree:true})
}
if(d.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
})();
