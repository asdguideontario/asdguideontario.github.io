// Task plans and routines share the guide's picture vocabulary. Saving is optional.
(()=>{
 'use strict';
 const d=document;
 const editors=new Map();
 function install(){
 const lang=window.familyLocale.lang();
 if(editors.has(lang)){window.stepPlans=editors.get(lang);return}

 const es=lang==='es',t=window.familyLocale.t,sy=window.familySymbols;
 const node=(tag,cls='',text='')=>{const n=d.createElement(tag);n.className=cls;n.textContent=text;return n};
 const block=(cls,...kids)=>{const n=node('div',cls);n.append(...kids);return n};
 const p=(text,cls='')=>node('p',cls,text);
 const btn=(text,fn,cls='')=>{const b=node('button',cls,text);b.type='button';b.onclick=fn;return b};
 const art=glyph=>{const a=node('span','st-symbol');a.setAttribute('aria-hidden','true');sy.put(a,sy.key(glyph)||glyph);return a};
 const names=[t('Break down a task','Dividir una tarea'),t('Routine builder','Crear una rutina')];
 const hashes=['#focus-plan','#routine-builder'];
 const hints=[t('Turn one big job into small steps','Convertir una tarea grande en pasos pequeños'),t('Make a picture routine to use again','Crear una rutina visual para repetirla')];
 const key='asd-step-plans-v1-'+lang;
 const pictures=['','✏️','📖','📄','🎒','📁','📦','🧺','🧸','🧼','🪥','👕','👟','🥣','🥪','💧','🌿','🎵','🛏️','📲','💻','🎮','🏠','🌳','⚽','✅'];
 const labels=t('Number only|Pencil|Book|Paper|School bag|Folder|Box|Basket|Toy|Wash|Brush teeth|Clothes|Shoes|Breakfast|Snack|Water|Break|Music|Bed|Tablet / iPad|Computer|Video game|Home|Outside|Ball|Done','Solo número|Lápiz|Libro|Papel|Mochila|Carpeta|Caja|Cesta|Juguete|Lavarse|Cepillarse|Ropa|Zapatos|Desayuno|Merienda|Agua|Pausa|Música|Cama|Tableta / iPad|Computadora|Videojuego|Casa|Afuera|Pelota|Listo').split('|');
 for(const [g,label] of [['👀',t('Look','Mirar')],['👂',t('Listen','Escuchar')],['💬',t('Say it aloud','Decirlo en voz alta')],['🙋',t('Ask for help','Pedir ayuda')],['❓',t('Ask a question','Hacer una pregunta')],['⭕',t('Circle one','Rodear una opción')],['🧮',t('Calculate','Calcular')],['📏',t('Measure','Medir')],['✂️',t('Cut','Recortar')],['🧴',t('Glue','Pegar')],['☑️',t('Check work','Revisar')],['📥',t('Put away','Guardar')],['🗑️',t('Throw away','Tirar')],['🎧',t('Headphones','Auriculares')],['⏳',t('Wait','Esperar')],['🙆',t('Stretch','Estirarse')],['🤫',t('Quiet','Silencio')],['🧩',t('Puzzle','Puzle')],['🚽',t('Toilet','Ir al baño')],['🛁',t('Bath','Bañarse')],['🧦',t('Socks','Calcetines')],['🧥',t('Coat','Abrigo')],['🔑',t('Keys','Llaves')],['🚌',t('Bus','Autobús')],['🚗',t('Car','Coche')],['📱',t('Phone','Teléfono')],['📺',t('TV','Televisión')]]){pictures.push(g);labels.push(label)}
 function photoArt(src,alt){
  const holder=node('span','st-symbol');window.stepPhotos.render(holder,src,alt);return holder
 }
 const labelFor=g=>labels[pictures.indexOf(g)]||'';
 const groups=[
  [t('Schoolwork','Tareas escolares'),'👀 👂 📖 ✏️ 📄 ⭕ 🧮 📏 ✂️ 🧴 💬 🙋 ❓ ☑️ 🎒 📁 💻 ✅'],
  [t('Getting ready','Prepararse'),'🚽 🧼 🛁 🪥 👕 🧦 👟 🧥 🎒 🔑 🚌 🚗 🏠'],
  [t('Meals and tidying','Comidas y orden'),'🥣 🥪 💧 🧼 📥 🧺 📦 🧸 🗑️ 🛏️'],
  [t('Breaks and play','Pausas y juego'),'🌿 🙆 🎧 🤫 ⏳ 🎵 🧩 ⚽ 🌳 📲 📱 📺 🎮 🧸']
 ].map(([title,items])=>[title,items.split(' ')]);
 const templates=[
  [
   ['✏️📖📄🎒',t(['Homework','After my snack','My work will be ready for tomorrow.','Put a pencil on the table','Open the book to the marked page','Try the first question','Put the work in my bag'],['Tarea escolar','Después de la merienda','Tendré mi trabajo listo para mañana.','Poner un lápiz en la mesa','Abrir el libro en la página marcada','Probar la primera pregunta','Guardar el trabajo en la mochila'])],
   ['🧺🧸📖👕',t(['Clear the floor','Before we play music','I’ll have space to play.','Get the laundry basket','Put the toys in the box','Put the books on the shelf','Put dirty clothes in the basket'],['Despejar el suelo','Antes de poner música','Tendré espacio para jugar.','Traer la cesta de ropa','Guardar los juguetes en la caja','Poner los libros en el estante','Poner la ropa sucia en la cesta'])],
   ['📄💻✏️📁',t(['Start a project','At the kitchen table after school','Tomorrow I’ll know what to do next.','Read the first instruction','Find one example','Write down one idea','Put the notes in the folder'],['Empezar un proyecto','En la mesa después de la escuela','Mañana sabré cómo seguir.','Leer la primera instrucción','Buscar un ejemplo','Anotar una idea','Guardar los apuntes en la carpeta'])]
  ],[
   ['👕🥣🪥🎒👟',t(['Morning','When I get up','I’ll have time to walk to school.','Get dressed','Eat breakfast','Brush my teeth','Pick up my bag','Put on my shoes'],['Por la mañana','Al levantarme','Tendré tiempo para ir a pie a la escuela.','Vestirme','Desayunar','Cepillarme los dientes','Recoger la mochila','Ponerme los zapatos'])],
   ['🎒🧼🥪🌿📖',t(['After school','When I get home','I’ll have a break before homework.','Hang up my bag','Wash my hands','Have a snack','Take a quiet break','Open my homework book'],['Después de clase','Cuando llego a casa','Podré descansar antes de la tarea.','Colgar la mochila','Lavarme las manos','Merendar','Descansar un rato','Abrir el cuaderno de tareas'])],
   ['📲👕🪥📖🛏️',t(['Bedtime','After the last video','I’ll have time for a story.','Put my tablet on charge','Put on pyjamas','Brush my teeth','Choose a story','Get into bed'],['Antes de dormir','Después del último vídeo','Tendré tiempo para un cuento.','Poner la tableta a cargar','Ponerme el pijama','Cepillarme los dientes','Elegir un cuento','Acostarme'])]
  ]
 ];
 // Segment emoji without splitting variation selectors.
 function template(kind,i){
  if(i<0)return {kind,name:'',cue:'',why:'',time:'',steps:[['',''],['','']]};
  const [icons,[name,cue,why,...words]]=templates[kind][i],glyphs=icons.match(/.\uFE0F?/gu);
  return {kind,name,cue,why,time:'',steps:words.map((v,i)=>[glyphs[i],v])}
 }
 const dialog=node('dialog','st-dialog');dialog.setAttribute('aria-labelledby','st-title');
 const head=block('st-top'),title=node('h2');title.id='st-title';title.tabIndex=-1;
 const close=btn(t('Close','Cerrar'),()=>dialog.close(),'st-close');
 head.append(title,close);
 const editor=block('st-editor'),stage=block('st-stage'),notice=p('','st-notice');
 notice.setAttribute('role','status');dialog.append(head,editor,stage);d.body.append(dialog);
 const copy=x=>JSON.parse(JSON.stringify(x));
 const drafts=[template(0,0),template(1,0)],positions=[0,0],changed=[false,false],picked=[0,0];
 let kind=0,trigger,plan,via=false;
 function read(){
  try{
   const list=JSON.parse(localStorage.getItem(key)||'[]');
   return list.filter(x=>[0,1].includes(x.kind)&&['name','cue','why','time'].every(k=>typeof x[k]==='string')&&Array.isArray(x.steps)&&x.steps.length&&x.steps.every(r=>Array.isArray(r)&&pictures.includes(r[0])&&typeof r[1]==='string'&&(!r[2]||window.stepPhotos.valid(r[2]))))
  }catch{return []}
 }
 function write(value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{notice.textContent=t('This browser could not save your plan. You can still use or print it.','El navegador no pudo guardar el plan. Puede usarlo o imprimirlo.');return false}
 }
 const scroll=focus=>{dialog.scrollTop=0;focus.focus({preventScroll:true})};
 const nameOf=i=>t('Step ','Paso ')+(i+1);
 function mount(){
  const routine=kind===1;
  title.textContent=names[kind];
  editor.hidden=false;stage.hidden=true;stage.replaceChildren();editor.replaceChildren();dialog.classList.remove('st-child');
  dialog.scrollTop=0;
  notice.textContent='';
  const left=block('st-left'),right=block('st-right'),actions=block('st-actions');
  const intro=p(routine?t('Choose a familiar time of day. Keep the steps in the same order so your child can see what comes next.','Elija un momento habitual. Mantenga el orden de los pasos para que su hijo sepa qué sigue.'):t('Pick one job. Start with something your child can do in a minute or two. Stay beside them for the first step.','Elijan una tarea. Empiecen con algo que su hijo pueda hacer en uno o dos minutos. Acompáñelo durante el primer paso.'),'st-intro');
  const samples=block('st-samples'),fields=block('st-details'),saved=block('st-saved'),steps=block('st-list');
  const label=(caption,input)=>{const l=node('label');l.append(node('span','',caption),input);return l};
  const name=field('name',routine?t('Routine name','Nombre de la rutina'):t('What needs doing?','¿Qué hay que hacer?'),routine?t('e.g. Leaving home','Ej. Salir de casa'):t('e.g. Pack my bag','Ej. Preparar la mochila'));
  const cue=field('cue',t('Start cue (optional)','Señal para empezar (opcional)'),t('e.g. After breakfast','Ej. Después del desayuno'));
  const time=field('time',t('Start time (optional)','Hora de inicio (opcional)'),'','time');
  const why=field('why',t('What will this help me do? (optional)','¿Para qué me servirá? (opcional)'),t('e.g. Find my things tomorrow','Ej. Encontrar mis cosas mañana'));
  const timeRow=block('st-when',cue,time);
  fields.append(name,timeRow,why);
  function edit(reset=true){
   changed[kind]=true;notice.textContent='';
   if(reset)positions[kind]=0;
   if(picked[kind]!=null){picked[kind]=null;for(const b of samples.children)b.setAttribute('aria-pressed','false')}
  }
  function field(k,caption,placeholder,type='text'){
   const i=node('input');i.type=type;i.autocomplete='off';i.placeholder=placeholder;i.value=plan[k];i.oninput=()=>{plan[k]=i.value;edit(false)};
   return label(caption,i)
  }
  function load(data,i=null){
   if(changed[kind]&&!window.confirm(t('Replace your unsaved changes with this plan?','¿Quiere reemplazar los cambios sin guardar por este plan?')))return;
   picked[kind]=i;changed[kind]=false;positions[kind]=0;drafts[kind]=plan=copy(data);mount();
   if(i!==-1)scroll(title)
  }
  for(let i=0;i<templates[kind].length;i++){
   const b=btn(templates[kind][i][1][0],()=>load(template(kind,i),i));b.setAttribute('aria-pressed',String(picked[kind]===i));samples.append(b)
  }
  const blank=btn(t('Start with pictures','Empezar con imágenes'),()=>{load(template(kind,-1),-1);if(picked[kind]===-1)editor.querySelector('.st-pick')?.click()});blank.setAttribute('aria-pressed',String(picked[kind]===-1));samples.append(blank);
  function savedList(){
   saved.replaceChildren();
   const all=read().filter(x=>x.kind===kind);
   if(!all.length)return;
   saved.append(node('strong','',t('Saved in this browser','Guardado en este navegador')));
   for(const x of all){
    const use=btn(x.name,()=>load(x),'st-load');
    const remove=btn(t('Delete','Eliminar'),()=>{
     if(!window.confirm(t('Delete this saved copy? ','¿Eliminar esta copia guardada? ')+x.name))return;
     if(write(read().filter(v=>v.kind!==kind||v.name!==x.name))){savedList();notice.textContent=t('Saved copy deleted.','Copia guardada eliminada.');title.focus()}
    });
    remove.setAttribute('aria-label',remove.textContent+' '+x.name);saved.append(block('st-pair',use,remove))
   }
  }
  savedList();
  function draw(focus=-1,which='input'){
   steps.replaceChildren();
   plan.steps.forEach((r,i)=>{
    const number=node('span','st-n',String(i+1)),input=node('input'),mark=block('st-pic'),task=block('st-task');
    input.value=r[1];input.autocomplete='off';input.setAttribute('aria-label',nameOf(i)+' · '+t('Optional words','Texto opcional'));
    input.placeholder=t('Add words if helpful','Añada texto si le ayuda');
    input.oninput=()=>{r[1]=input.value;edit()};
    const pick=btn('',toggle,'st-pick'),tray=block('st-tray');
    pick.append(mark);tray.id='st-pictures-'+i;tray.hidden=true;
    pick.setAttribute('aria-controls',tray.id);pick.setAttribute('aria-expanded','false');
    const caption=t('Picture for ','Imagen del ')+nameOf(i);
    function symbol(){
     mark.replaceChildren(r[2]?photoArt(r[2],r[1]):r[0]?art(r[0]):node('span','st-plus','+'));
     pick.setAttribute('aria-label',caption+' · '+(r[2]?window.stepPhotos.title():labelFor(r[0])));
     pick.title=pick.getAttribute('aria-label')
    }
    function closeTray(focus=true){
     tray.hidden=true;tray.replaceChildren();pick.setAttribute('aria-expanded','false');
     if(focus)pick.focus({preventScroll:true})
    }
    function toggle(){
     if(!tray.hidden){closeTray();return}
     steps.querySelector('.st-pick[aria-expanded=true]')?.click();
     tray.hidden=false;pick.setAttribute('aria-expanded','true');
     const filter=node('select','st-category'),grid=block('st-icons');
     filter.setAttribute('aria-label',t('Picture group','Grupo de imágenes'));
     groups.forEach(([label],index)=>filter.add(new Option(label,String(index))));
     filter.add(new Option(t('All pictures','Todas las imágenes'),'-1'));
     const initial=groups.findIndex(([,items])=>items.includes(r[0]));
     filter.value=String(initial>=0?initial:kind?1:0);
     const dismiss=btn(t('Close','Cerrar'),()=>closeTray(),'st-dismiss');
     const clear=btn(t('No picture','Sin imagen'),()=>choose(''),'st-clear-icon');
     function choose(g,src=''){r[2]=src;r[0]=g;symbol();edit();closeTray();pick.scrollIntoView({block:'nearest'})}
     function populate(){
      grid.replaceChildren();
      const items=groups[filter.value]?.[1]||pictures.slice(1);
      for(const g of items){
       const option=btn('',()=>choose(g),'st-option');option.dataset.picture=sy.key(g);
       option.setAttribute('aria-pressed',String(r[0]===g));
       option.append(art(g),node('span','',labelFor(g)));grid.append(option)
      }
     }
     filter.onchange=populate;
     tray.append(block('st-tray-top',filter,dismiss),window.stepPhotos.controls(nameOf(i),!!r[2],src=>choose('',src)),p(window.stepPhotos.note(),'st-small'),grid,clear);populate();
     filter.focus({preventScroll:true});filter.scrollIntoView({block:'nearest'})
    }
    task.onkeydown=e=>{if(e.key==='Escape'&&!tray.hidden){e.preventDefault();e.stopPropagation();closeTray()}};
    symbol();
    const options=block('st-moves');
    const move=by=>{
     const j=i+by;if(j<0||j>=plan.steps.length)return;
     plan.steps.splice(j,0,...plan.steps.splice(i,1));edit();draw(j)
    };
    const up=btn(t('Earlier','Antes'),()=>move(-1)),down=btn(t('Later','Después'),()=>move(1));
    const remove=btn(t('Remove','Quitar'),()=>{plan.steps.splice(i,1);edit();draw(Math.min(i,plan.steps.length-1))});
    up.disabled=!i;down.disabled=i===plan.steps.length-1;remove.disabled=plan.steps.length===1;
    for(const b of [up,down,remove])b.setAttribute('aria-label',nameOf(i)+' · '+b.textContent);
    options.append(up,down,remove);task.append(number,pick,input,tray,options);steps.append(task)
   });
   if(focus>=0)steps.children[focus]?.querySelector(which)?.focus()
  }
  const add=btn(t('Add a step','Añadir un paso'),()=>{plan.steps.push(['','']);edit();draw(plan.steps.length-1,'.st-pick');steps.lastElementChild.querySelector('.st-pick').click()},'st-add');
  const order=btn(t('Reorder or remove','Ordenar o quitar'),()=>{
   const on=steps.classList.toggle('st-order');order.setAttribute('aria-pressed',String(on));order.textContent=on?t('Done editing','Terminar edición'):t('Reorder or remove','Ordenar o quitar')
  });order.setAttribute('aria-pressed','false');
  function valid(){
   if(window.stepPhotos.busy(steps))return false;
   steps.querySelector('.st-pick[aria-expanded=true]')?.click();
   const i=plan.steps.findIndex(r=>!r[0]&&!r[2]&&!r[1].trim());
   if(i>=0){notice.textContent=t('Choose a picture, add words or remove this step.','Elija una imagen, añada texto o elimine este paso.');steps.children[i].querySelector('.st-pick').focus();return false}
   return true
  }
  const save=btn(t('Save in browser','Guardar en el navegador'),()=>{
   if(!valid())return;
   const label=plan.name.trim();
   if(!label){notice.textContent=t('Name the plan to save it.','Ponga un nombre al plan para guardarlo.');name.querySelector('input').focus();return}
   const all=read(),index=all.findIndex(x=>x.kind===kind&&x.name===label);
   if(index>=0&&!window.confirm(t('Update the saved plan “','¿Actualizar el plan guardado «')+label+(es?'»?':'”?')))return;
   const data=copy(plan);data.name=label;
   if(index<0)all.unshift(data);else all[index]=data;
   if(write(all)){changed[kind]=false;savedList();notice.textContent=t('Saved in this browser. Reopen it here next time.','Guardado en este navegador. Puede volver a abrirlo aquí.')}
  });
  const start=btn(t('Show one step at a time','Ver un paso a la vez'),()=>{if(valid())play()},'st-go');
  const print=btn(t('Print / Save PDF','Imprimir / Guardar PDF'),()=>{if(valid())printPlan()});
  const timed=btn(t('Use with timer','Usar con temporizador'),()=>{
   if(!valid())return;
   const i=positions[kind]>=plan.steps.length-1?0:positions[kind];
   const items=plan.steps.slice(i,i+6);
   if(items.length<2){notice.textContent=t('The Now and next timer needs two steps. You can show a single step without a timer.','El temporizador de ahora y después requiere dos pasos. Puede mostrar un solo paso sin temporizador.');return}
   window.familyRoutine.open(timed,items.map(([g,s,photo])=>[window.familyRoutine.pictureFor(sy.key(g)),s.trim()||(photo?'':labelFor(g)),2,0,photo]))
  });
  const coach=node('details','st-coach');coach.append(node('summary','',t('If a step still feels too big','Si el paso aún parece difícil')),p(t('Replace “Get ready” with “Find socks” and “Put on socks”. Show the first action, wait, then help if asked. If your child is overwhelmed, pause and return to the same step.','Cambie «Prepárate» por «Buscar calcetines» y «Ponerse los calcetines». Muestre la primera acción, espere y ayude si se lo piden. Si su hijo se agobia, hagan una pausa y vuelvan al mismo paso.')));
  left.append(node('h3','',t('Use an example or start your own','Use un ejemplo o cree su plan')),samples,saved,fields,p(t('The start time is a visual reminder. No alarm is set.','La hora es un recordatorio visual. No sonará una alarma.'),'st-small'),coach);
  right.append(node('h3','',t('Small steps, in order','Pasos pequeños, en orden')),p(t('Tap a picture or + to add your own photo or choose a picture. Words are optional.','Toque una imagen o + para añadir una foto o elegir una imagen. Las palabras son opcionales.'),'st-small'),steps,block('st-actions',add,order));
  const run=block('st-run',start,notice);
  actions.append(save,print,timed);
  const about=p(t('The timer opens up to six steps at a time. Set a length for each. Only save plans you’re comfortable sharing with others who use this browser.','El temporizador abre hasta seis pasos a la vez. Elija la duración de cada uno. Guarde solo planes que puedan ver otras personas que usen este navegador.'),'st-small');
  editor.append(intro,block('st-columns',left,right),run,actions,about,window.familyPraise());
  draw()
 }
 function context(){
  const title=plan.name.trim()||names[kind],start=[plan.cue.trim(),plan.time].filter(Boolean).join(' · ');
  return block('st-context',node('strong','',title),...(start?[p(start)]:[]))
 }
 function play(){
  editor.hidden=true;stage.hidden=false;dialog.classList.add('st-child');title.textContent=t('My steps','Mis pasos');
  const i=positions[kind],len=plan.steps.length,done=i===len;
  const status=p(i+' / '+len+t(' complete',' completados'),'st-score');
  const progress=node('progress');progress.max=len;progress.value=i;progress.setAttribute('aria-label',status.textContent);
  const back=btn(t('Edit plan','Editar plan'),()=>{mount();scroll(title)});
  const undo=btn(t('Go back one step','Retroceder un paso'),()=>{positions[kind]--;play()});undo.disabled=!i;
  const next=btn(done?t('Use again','Repetir'):t('Done with this step','Terminé este paso'),()=>{positions[kind]=done?0:i+1;play()},'st-go');
  const cards=block('st-panes');
  const make=(j,cap)=>{
   const [g,text,photo]=plan.steps[j],name=node('h3','',text);
   if(!text.trim()){name.className='st-sr';name.textContent=photo?window.stepPhotos.title():labelFor(g)}
   name.tabIndex=-1;
   const cue=node('span','st-cap',cap);cue.id='st-cap-'+j;name.id='st-line-'+j;
   name.setAttribute('aria-labelledby',cue.id+' '+name.id);
   return block('st-pane',cue,photo?photoArt(photo,text):g?art(g):node('span','st-index',String(j+1)),name)
  };
  if(done){
   const msg=node('h3','',t('All done','Todo listo'));msg.tabIndex=-1;
   cards.append(block('st-pane st-end',art('done'),msg,p(plan.why)))
  }else{
   cards.append(make(i,t('Now','Ahora')));
   if(i+1<len)cards.append(make(i+1,t('Next','Después')))
  }
  stage.replaceChildren(context(),status,progress,cards,next,block('st-actions',undo,back));
  scroll(stage.querySelector('h3'))
 }
 function printPlan(){
  const paper=node('article','st-paper');paper.append(node('h1','',plan.name||names[kind]));
  const stamp=[plan.cue.trim(),plan.time].filter(Boolean).join(' · ');
  if(stamp)paper.append(p(stamp));
  if(plan.why.trim())paper.append(p(plan.why));
  plan.steps.forEach(([g,txt,photo],i)=>paper.append(block('st-line',node('strong','',String(i+1)),photo?photoArt(photo,txt):g?art(g):node('span'),p(txt),node('span','st-tick',i<positions[kind]?'✓':''))));
  d.body.append(paper);d.body.classList.add('st-print');
  const cleanup=()=>{d.body.classList.remove('st-print');paper.remove()};
  window.addEventListener('afterprint',cleanup,{once:true});
  try{window.print()}catch{cleanup()}
 }
 function show(i,b,route=false){
  if(dialog.open&&i===kind)return;
  trigger=b;kind=i;plan=drafts[i];via=route;
  mount();if(!dialog.open)dialog.showModal();d.documentElement.classList.add('st-open');scroll(title)
 }
 dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  d.documentElement.classList.remove('st-open');
  if(via&&hashes.includes(location.hash))history.replaceState(history.state,'',location.pathname+location.search);
  if(trigger?.isConnected)trigger.focus({preventScroll:true})
 });
 dialog.addEventListener('cancel',e=>{if(!stage.hidden){e.preventDefault();mount();scroll(title)}});
 function route(){
  if(window.familyLocale.lang()!==lang)return;
  const i=hashes.indexOf(location.hash);
  if(i>=0)show(i,d.querySelector('[data-plan="'+i+'"]'),true);
  else if(dialog.open)dialog.close()
 }
 function launch(i,cls='st-entry'){
  const b=btn('',()=>show(i,b),cls);b.dataset.plan=i;b.setAttribute('aria-haspopup','dialog');
  b.append(art(i?'schedule':'plan'),node('span','',names[i]));return b
 }
 window.stepPlans={launch,names,hints};editors.set(lang,window.stepPlans);
 const heading=d.querySelector('#p234-routine h2');
 if(heading)heading.after(launch(1));
 window.addEventListener('hashchange',route);window.addEventListener('load',route);
 }
 install();d.getElementById('lang')?.addEventListener('change',install);
})();
