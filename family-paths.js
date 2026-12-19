/* One named view per card. Only public topic IDs travel between pages. */
(()=>{
 'use strict';
 function initialise(){
 const d=document,$=(s,p=d)=>p.querySelector(s),all=(s,p=d)=>Array.from(p.querySelectorAll(s));
 const lang=window.familyLocale.lang(),page=(d.body.dataset.page||location.pathname.split('/').pop()||'index').split('.')[0];
 if(!$('main'))return;
 const es=lang==='es',t=window.familyLocale.t,main=$('main'),source=$('.source-content'),hero=$('.sh-hero');
 const el=(tag,cls='',text='')=>{const n=d.createElement(tag);n.className=cls;n.textContent=text;return n};
 const div=(cls,txt)=>el('div',cls,txt),para=text=>el('p','',text);
 const btn=(text,fn,cls='')=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;return b};
 const params=new URLSearchParams(location.search),back=params.get('backTo');
 const jump=(url,title,origin='',cls='fp-link')=>{
  const a=el('a',cls,title);
  if(url.startsWith('#')||url.startsWith('tel:'))a.href=url;
  else if(url.startsWith('https://')){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(d.createTextNode(' ↗'))}
  else{
   const [file,hash]=url.split('#');
   a.href=file+'?lang='+lang+(origin?'&backTo='+encodeURIComponent(origin):'')+(hash?'#'+hash:'')
  }return a;
 };
 const icon=key=>{const e=el('span','fp-icon');e.setAttribute('aria-hidden','true');e.innerHTML=window.familyPathIcons[key]||window.familyPathIcons.q3;return e};
 const heading=(title,description)=>{$('h1',hero).textContent=title;$('.sh-words p',hero).textContent=description};
 const box=(title,text,cls='')=>{const b=div('fp-box '+cls);b.append(el('h2','',title),para(text));return b};
 const row=(...children)=>{const n=div('fp-row');n.append(...children);return n};
 const quote=s=>es?'«'+s+'»':'“'+s+'”';
 const original=(node,label)=>{
  const wrap=el('details','fp-reference');node.before(wrap);wrap.append(el('summary','',label),node);return wrap
 };
 const makeTile=(id,key,title,body,subtitle='')=>{
  const a=jump('#'+id,'','','fp-tile'),words=div('fp-text'),arrow=el('span','fp-arrow','›');
  arrow.setAttribute('aria-hidden','true');
  words.append(el('strong','',title),el('span','fp-description',body));
  if(subtitle)words.append(el('span','fp-instant',subtitle));
  a.append(icon(key),words,arrow);return a
 };
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
 const data=window.familyPathsData?.(es);
 const startLinks={'start-costs':'financial.html','start-adult':'planning.html#pick-help'};
 if(page==='start'){
  const old=location.hash.slice(1);
  if(Object.hasOwn(startLinks,old)){location.replace(jump(startLinks[old],'','start-all').href);return}
  if(old==='start-call')history.replaceState(null,'',location.pathname+location.search+'#start-all')
 }
 if(['quick-support','start','wording'].includes(page)){
  const skies='<circle cx="179" cy="69" r="49" fill="#ffdd9c"/><path d="M41 33q11-4 17 4 6-12 18-12m159 6q10-4 16 4 3-8 13-9" stroke="#c8f0ff" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  const water='<path d="M0 146q42-25 99-7t108-4 93-15v55H0" fill="#77b6cc"/><path d="M0 152q79 20 156-2t144-6v28H0" fill="#98d9db"/><path d="M31 153h40m40 10h44m35-14h31m40 13h20" stroke="#edfffe" stroke-width="3.5" stroke-linecap="round"/>';
  const shore='<path d="M0 135Q41 69 128 110t172-18v80H0" fill="#779bbf"/><path d="M0 116q58-33 107 0t95-12 98-23v78H0" fill="#aab9dc"/>';
  const subjects={
   start:'<path d="M80 149q109-40 55-43t-38-14q11-11 50-13-47 9-36 16t64 11q53 7-49 44" fill="#fff2d4"/><path d="M147 84V25" stroke="#fef5e5" stroke-width="5" stroke-linecap="round"/><path d="M149 25l53 15-53 18z" fill="#ed9479"/><path d="M211 124l24-60 24 60z" fill="#315982"/><path d="M227 130l28-59 29 59z" fill="#47759a"/>',
   'quick-support':'<rect x="55" y="66" width="101" height="56" rx="22" fill="#bdc9fa"/><path d="M96 112l-26 22 4-28" fill="#bdc9fa"/><rect x="115" y="32" width="111" height="72" rx="26" fill="#fff8e7"/><path d="M178 92l31 27-6-29" fill="#fff8e7"/><path d="M171 88q-37-24-23-35 12-10 23 4 12-15 23-4 14 11-23 35" fill="#df8167"/><path d="M74 87h26m-26 12h18" stroke="#3c6087" stroke-width="5" stroke-linecap="round"/>',
   wording:'<rect x="68" y="47" width="151" height="87" rx="12" fill="#fff6df"/><path d="M69 52l74 53 75-53" fill="#f6b395"/><path d="M70 130l55-40 18 15 19-15 55 40" fill="#e7e6fa"/><path d="M50 75h-23m16 15h-28m33 15H27" stroke="#edf9ff" stroke-width="4" stroke-linecap="round"/>'
  };
  $('.sh-art',hero).innerHTML='<svg viewBox="0 0 300 172" fill="none">'+skies+shore+subjects[page]+water+'</svg>';
 }
 const returnPaths={
  start:['start',t('Start here','Comience aquí')],quick:['quick-support',t('Quick support','Apoyo rápido')],message:['wording',t('My example','Mi ejemplo')],contacts:['contacts',t('Contacts','Contactos')],checklist:['checklist',t('Family checklist','Lista familiar')],search:['search',t('Search','Buscar')]
 };
 const known=/^(?:start-(?:new|register|waiting|call|costs|adult|all)|quick-(?:[0-9]|10|11)|message-[0-5]|contacts-(?:all|family|money|adult|language)|checklist-[0-3]|search-all)$/;
 if(back&&known.test(back)){
  const [dest,word]=returnPaths[back.split('-')[0]];
  const a=jump(dest+'.html#'+back,'← '+word,'','fp-back fp-return');
  main.prepend(a);
  // Put a return control beside a deep-linked listing as well as at the top.
  const target=d.getElementById(location.hash.slice(1));
  if(target&&['pick-help','find','cards','scheds','boards','p234-start'].includes(target.id))target.prepend(a);
  if(target?.matches('.sh-choice'))target.before(a);
  if(target&&/^(people|money|ahead)-/.test(target.id)){
   const body=$('.resource-body',target);
   if(body)body.prepend(a.cloneNode(true));else target.after(a.cloneNode(true))
  }
 }
 const getFocus=(n,where='start')=>{n.focus({preventScroll:true});n.scrollIntoView({block:where,behavior:'instant'})};
 function displayBoard(keyset){
  const group=div('fp-board'),choices=div('fp-pictures'),caption=el('h2','',t('Show your child','Mostrar a su hijo'));
  const reset=btn(t('Show all choices','Mostrar todas las opciones'),()=>update(-1),'fp-reset');
  const help=para(t('They can point, tap or use their own way to communicate. A response is optional.','Puede señalar, tocar o comunicarse a su manera. No es necesario responder.'));
  group.append(caption,help,choices,reset);
  let last=0;
  const buttons=keyset.map((key,i)=>{
   const [picture,en,sp]=data.choices[key],b=btn('',()=>update(i),'fp-picture'),symbol=el('span','fp-picture-symbol',picture);window.familySymbols?.put(symbol,key);
   symbol.setAttribute('aria-hidden','true');b.append(symbol,el('strong','',t(en,sp)));choices.append(b);return b
  });
  function update(i){
   if(i>=0)last=i;
   choices.classList.toggle('fp-single',i>=0);reset.hidden=i<0;
   buttons.forEach((b,k)=>{b.hidden=i>=0&&i!==k;b.setAttribute('aria-pressed',String(i===k))});
   if(i<0)buttons[last].focus({preventScroll:true});
  }
  const full=btn(t('Show pictures only','Mostrar solo imágenes'),()=>{
   const dialog=el('dialog','fp-child');dialog.setAttribute('aria-label',t('My choices','Mis opciones'));
   const end=btn(t('Close','Cerrar')+' ×',()=>dialog.close(),'fp-close');
   const actions=div('fp-child-controls');
   const returnAll=btn(t('Show all choices','Mostrar todas las opciones'),()=>{select(-1);large[0].focus()});
   const options=div('fp-large');
   const large=buttons.map((b,i)=>{
    const clone=b.cloneNode(true);clone.onclick=()=>select(i);options.append(clone);return clone
   });
   function select(chosen){
    returnAll.hidden=chosen===-1;options.classList.toggle('fp-chosen',chosen!==-1);
    large.forEach((b,i)=>{b.hidden=chosen!==-1&&i!==chosen;b.setAttribute('aria-pressed',String(i===chosen))})
   }
   actions.append(returnAll,end);dialog.append(options,actions);d.body.append(dialog);
   dialog.addEventListener('close',()=>{dialog.remove();full.focus({preventScroll:true})},{once:true});
   select(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));dialog.showModal()
  },'fp-enlarge');
  group.append(full);reset.hidden=true;return group
 }
 function scriptBox(text,title){
  const area=div('fp-box fp-script'),field=el('textarea'),status=el('span','fp-status'),label=el('label','',title);
  const tip=para(t('Change the wording or read it aloud. Edits stay on this page. Leave out private details.','Adapte el texto o léalo en voz alta. Los cambios duran solo en esta página. Omita datos privados.'));
  field.rows=5;field.value=text;field.autocomplete='off';field.dir='auto';field.spellcheck=true;
  field.setAttribute('aria-label',title);label.append(field);status.setAttribute('role','status');
  const copy=btn(t('Copy message','Copiar mensaje'),async()=>{
   try{
    if(!field.value.trim()){field.focus();status.textContent=t('Enter a message first.','Escriba un mensaje primero.');return}
    await navigator.clipboard.writeText(field.value);status.textContent=t('Copied.','Copiado.')
   }catch{field.focus();field.select();status.textContent=t('Text selected. Use Copy on your device.','Texto seleccionado. Use Copiar en su dispositivo.')}
  },'fp-primary');
  const reset=btn(t('Restore example','Restaurar ejemplo'),()=>{field.value=text;status.textContent='';field.focus()});
  field.addEventListener('input',()=>status.textContent='');
  area.append(label,tip,row(copy,reset),status);return area
 }
 function examples(id,first){
  const more={
   'start-new':t([['School or child care','What do you notice during group play or changes? Could you write down one example and what helped?'],['Following up','Did the clinic receive the referral? When should I check back, and what support can we use while we wait?']],[['Escuela o guardería','¿Qué observan al jugar en grupo o cambiar de actividad? ¿Pueden anotar un ejemplo y lo que ayudó?'],['Seguimiento','¿Recibió la clínica la derivación? ¿Cuándo vuelvo a llamar y qué apoyo podemos utilizar mientras esperamos?']]),
   'start-register':t([['Checking the application','Can you confirm my child’s registration date and tell me if anything is missing?'],['Funding and support','How will we hear about core clinical funding? Which free family supports can we start now?']],[['Revisar la solicitud','¿Puede confirmar la fecha de inscripción de mi hijo y decirme si falta algo?'],['Fondos y apoyos','¿Cómo nos avisarán de la financiación de servicios clínicos? ¿Qué apoyos gratuitos podemos usar ya?']]),
   'start-waiting':t([['Asking for coaching','Could someone show us how to make leaving the house easier?'],['Checking in','How can I update our contact details so we receive the invitation?']],[['Pedir orientación','¿Podrían enseñarnos a facilitar la salida de casa?'],['Seguimiento','¿Cómo actualizo nuestros datos para recibir la invitación?']]),
  };
  const entries=[[id==='start-new'?t('At the doctor’s office','En la consulta'):id==='start-register'?t('Registration','Inscripción'):t('First conversation','Primera conversación'),first],...more[id]];
  const area=scriptBox(first,t('What you could say','Qué podría decir')),field=$('textarea',area);
  const select=el('select','fp-scenarios'),drafts=entries.map(r=>r[1]);
  select.setAttribute('aria-label',t('Choose a conversation','Elija una conversación'));
  entries.forEach(([name],i)=>select.add(new Option(name,String(i))));
  field.parentElement.before(select);
  field.addEventListener('input',()=>drafts[select.selectedIndex]=field.value);
  select.onchange=()=>{field.value=drafts[select.selectedIndex];$('.fp-status',area).textContent=''};
  $('.fp-row button:last-child',area).onclick=()=>{
   const i=select.selectedIndex;drafts[i]=field.value=entries[i][1];field.focus();$('.fp-status',area).textContent=''
  };
  return area
 }
 function observations(){
  const area=box(t('1. What have you noticed?','1. ¿Qué ha observado?'),t('Choose any examples that feel familiar or add your own. These patterns can have many explanations. There is no score or required number to ask for an assessment.','Marque los ejemplos que reconozca o añada uno propio. Estos patrones pueden tener muchas explicaciones. No hay puntuación ni un mínimo para pedir una evaluación.'),'fp-observe fp-steps');
  const patterns=t([
   ['Communicating','My child takes my hand to show me what they need, or repeats familiar phrases to answer.'],
   ['Connecting and playing','They enjoy being near other children but find joining a game or taking turns in conversation hard.'],
   ['Interests and repetition','They spend a long time sorting objects or repeating a favourite part of a story.'],
   ['Changes','A different route or an unexpected end to an activity can be very distressing.'],
   ['Sounds, touch or movement','They cover their ears at the hand dryer, avoid certain clothes or seek rocking and jumping.'],
   ['Differences between settings','They manage at school but need quiet time to recover once they get home.']
  ],[
   ['Comunicación','Mi hijo me toma de la mano para mostrarme lo que necesita o repite frases conocidas para responder.'],
   ['Relaciones y juego','Le gusta estar cerca de otros niños pero le cuesta unirse al juego o turnarse en una conversación.'],
   ['Intereses y repetición','Pasa mucho tiempo ordenando objetos o repitiendo su parte favorita de un cuento.'],
   ['Cambios','Una ruta diferente o el fin inesperado de una actividad puede causarle mucha angustia.'],
   ['Sonidos, tacto o movimiento','Se tapa los oídos con el secador de manos, evita cierta ropa o busca balancearse y saltar.'],
   ['Diferencias entre entornos','Se desenvuelve bien en la escuela pero necesita tranquilidad al llegar a casa.']
  ]);
  const note=el('textarea'),label=el('label','fp-own',t('One example in your own words','Un ejemplo con sus propias palabras'));
  note.rows=3;note.autocomplete='off';
  note.placeholder=t('Where did it happen? How often? What helped? What does your child enjoy?','¿Dónde pasó? ¿Con qué frecuencia? ¿Qué ayudó? ¿Qué disfruta su hijo?');
  label.append(note);
  const feedback=el('p','fp-status');feedback.setAttribute('role','status');
  const copy=btn(t('Copy my observations','Copiar mis observaciones'),async()=>{
   const lines=patterns.filter((_,i)=>checks[i].checked).map(([name,s])=>name+' — '+s);
   if(note.value.trim())lines.push(note.value.trim());
   if(!lines.length){feedback.textContent=t('Select an example or add a note first.','Elija un ejemplo o añada una nota primero.');return}
   const text=lines.join('\n');
   try{await navigator.clipboard.writeText(text);feedback.textContent=t('Copied. You can paste this into your notes.','Copiado. Puede pegarlo en sus notas.')}
   catch{const manual=el('textarea');manual.value=text;manual.readOnly=true;manual.setAttribute('aria-label',copy.textContent);feedback.replaceChildren(d.createTextNode(t('Select Copy on your device.','Elija Copiar en su dispositivo.')),manual);manual.focus();manual.select()}
  });
  const checks=patterns.map(([name,desc])=>{
   const check=el('input'),line=el('label'),words=el('span');check.type='checkbox';
   words.append(el('strong','',name),el('span','',desc));line.append(check,words);area.append(line);return check
  });
  area.oninput=()=>feedback.textContent='';
  area.append(label,el('p','fp-note',t('These notes stay on this page only. Copy or print them before leaving. Skip names and identifying details.','Estas notas solo duran en esta página. Cópielas o imprímalas antes de salir. Omita nombres y datos personales.')),copy,feedback);
  return area
 }
 const terms=[
 'sensory overload meltdown overwhelmed loud ears safe space quiet calm noise ruido sensorial crisis agobio espacio seguro tranquilo 소리 소음 감각 과부하 안전 쉼터 휴식 조용한 곳',
 'start homework first then tarea empezar comenzar primero después 시작 숙제 먼저 다음',
 'past repeat worry worries anxious ansiedad pasado pregunta repite preocupación 지난 일 걱정 불안 반복',
 'change wait transition timer countdown waiting plans cambio esperar transición temporizador 변경 기다림 전환 계획 타이머',
 'fight argument conflict stop personal space fight repair discusión pelea conflicto espacio personal 갈등 다툼 개인 공간 화해',
 'communication cards board AAC picture nonverbal talking talk words gesture comunicar tarjetas tablero CAA palabras imágenes 의사소통 카드 그림 말하기 표현',
 'routine schedule morning bed steps first then rutina horario mañana dormir pasos primero después 일과 일정표 아침 잠자기 순서',
 'screen time tablet ipad tv phone electronics timer game screen-time pantalla celular juego temporizador tecnología 아이패드 태블릿 기기 전자기기 게임 핸드폰 화면 타이머',
 'new prepare story visit appointment social story nuevo preparar historia visita cita 처음 준비 이야기 방문',
 'friends playing personal space sharing turns touch hug body consent amigos turnos jugar espacio personal abrazo tocar permiso 개인 공간 만지기 포옹 동의 놀이 친구 개인 공간 안아주기 동의',
 'learn skill help practise learning frustrated frustración aprender ayuda practicar 기술 도움 연습 좌절',
 'behaviour behavior pattern repeat trigger hard moment ABC conducta comportamiento patrón difícil 행동 반복 힘든 순간'
 ];
 function quickFind(overview,grid,items,links){
  const form=div('fp-search fp-quickfind'),label=el('label','',t('Find a situation or tool','Buscar una situación o herramienta')),field=el('input');
  field.id=label.htmlFor='quick-search';field.type='search';field.autocomplete='off';
  field.placeholder=t('Try “noise”, “iPad” or “personal space”','Pruebe «ruido», «iPad» o «espacio personal»');
  const clear=btn(t('Clear','Borrar'),()=>{field.value='';run();field.focus()});
  const count=el('p','fp-status');count.setAttribute('role','status');
  const matches=div('fp-matched'),index=items.map(([id,k,topic,say,act,example])=>[links.get(id),normal([topic,say,act,example,terms[+id.slice(6)]].join(' '))]);
  const direct=[
   ['safe-space',t('Safe space','Espacio seguro'),'sensory overload noise calm break quiet descanso sensorial ruido pausa 소음 안전 휴식 조용한 곳'],
   ['personal-space',t('Personal space','Espacio personal'),'stop touch hug body consent abrazo tocar permiso 개인 공간 만지기 포옹 동의'],
   ['talk-board',t('Communication board','Tablero de comunicación'),'communication cards AAC pictures tarjetas CAA imágenes 그림 의사소통 카드'],
   ['timer',t('Now and next timer','Temporizador de ahora y después'),'ipad tablet screen time electronics pantalla countdown 아이패드 태블릿 전자기기 화면 휴대폰'],
   ['first',t('First–Then board','Tablero Primero y Después'),'first then steps transition primero después pasos transición 먼저 다음 순서']
  ].map(([id,name,aliases])=>{
   const b=id==='first'?jump('first-then.html#boards',name,'quick-all'):btn(name,e=>{if(id==='timer')window.familyRoutine.open(e.currentTarget,null,/ipad|screen|tablet|pantalla|아이패드|태블릿|화면|전자기기/.test(normal(field.value))?'tablet':0)});
   if(!['timer','first'].includes(id))b.dataset.showAac=id;
   matches.append(b);return [b,normal(name+' '+aliases)]
  });
  function run(){
   const words=normal(field.value).split(/[^\p{L}\p{N}\p{M}]+/u).filter(w=>w&&!['a','my','the','is','de','el','la','mi','un','una','to'].includes(w));
   function hit(text){return words.every(w=>text.includes(w))}
   let n=0,m=0;
   index.forEach(([a,text])=>{a.hidden=!hit(text);if(!a.hidden)n++});
   direct.forEach(([b,text])=>{b.hidden=!words.length||!hit(text);if(!b.hidden)m++});
   matches.hidden=!m;
   count.textContent=!words.length?'':n+m?t('Results','Resultados')+' · '+(n+m):t('No match. Try a shorter word or search the whole guide.','Sin resultados. Pruebe una palabra más corta o busque en toda la guía.');
   $('.fp-title',overview).hidden=!n;grid.hidden=!n
  }
  field.oninput=run;field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const target=$(':scope > :not([hidden])',matches)||$('a:not([hidden])',grid);target?.click()}});
  form.append(label,field,clear,count,matches);overview.prepend(form);run()
 }
 function quickTool(n){
  const choices=[
   ['safe-space','Offer a quieter place or a break right here. Let your child point.','Ofrezca un lugar tranquilo o una pausa aquí mismo. Deje que su hijo señale.'],
   ['first','Show the first tiny step and what will come next.','Muestre el primer paso pequeño y lo que viene después.'],
   ['talk-board','Offer “Help” or “Break” without asking for the whole story.','Ofrezca «Ayuda» o «Pausa» sin pedir que cuente toda la historia.'],
   ['timer','Make the wait visible. Show what will happen when it ends.','Muestre cuánto falta y qué va a pasar al terminar.'],
   ['personal-space','Step back first. Let your child ask for space or company.','Primero retroceda. Deje que su hijo pida espacio o compañía.'],
   ['talk-board','Point to one picture yourself, then wait for any response.','Señale una imagen y espere cualquier forma de respuesta.'],
   ['schedule','Show just the next step, then mark it done together.','Muestre solo el paso siguiente y márquenlo al terminar.'],
   ['timer','Show the tablet and the next activity before screen time ends.','Muestre la tableta y la siguiente actividad antes de terminar.'],
   ['story','Make a short picture story about the new place or activity.','Hagan una historia breve con imágenes sobre el lugar o la actividad.'],
   ['personal-space','Practise asking to join in and respecting a “no”.','Practiquen pedir permiso para jugar y respetar un «no».'],
   ['first','Show one small attempt followed by a break.','Muestre un intento pequeño seguido de una pausa.'],
   ['safe-space','Agree on a place to pause before the same hard moment happens again.','Acuerden un lugar para hacer una pausa antes de que se repita el momento difícil.']
  ];
  const [id,en,sp]=choices[n],names={'safe-space':t('Safe space','Espacio seguro'),'personal-space':t('Personal space','Espacio personal'),'talk-board':t('Communication board','Tablero de comunicación'),first:t('First–Then board','Tablero Primero y Después'),schedule:t('Visual schedule','Horario visual'),timer:t('Now and next timer','Temporizador de ahora y después'),story:t('Story maker','Creador de historias')};
  const url={first:'first-then.html#boards',schedule:'schedule.html#scheds',story:'asd-tools.html#p234-start'}[id];
  const group=div('fp-suggest'),go=url?jump(url,names[id],'quick-'+n):btn(names[id],e=>{if(id==='timer')window.familyRoutine.open(e.currentTarget,null,n===7?'tablet':0)},'fp-primary');
  if(!url&&id!=='timer')go.dataset.showAac=id;
  group.append(para(t(en,sp)),go);return group
 }
 function printCard(view){
  const paper=el('article','fp-paper');
  paper.append(el('p','',t('Autism Supports in Toronto  •  Family guide','Apoyos para el autismo en Toronto  •  Guía familiar')));
  const content=view.cloneNode(true);
  all('.fp-scenarios,.fp-guidance,.fp-observe .fp-status',content).forEach(n=>n.remove());
  all('a,button:not(.fp-picture),.fp-bar,.fp-actions,.fp-status,.fp-script p,.fp-board p,.fp-row,.fp-more,.fp-timer',content).forEach(n=>n.remove());
  all('textarea',content).forEach((n,i)=>n.replaceWith(el('p','fp-writing',all('textarea',view)[i].value)));
  all('input',content).forEach((n,i)=>n.replaceWith(d.createTextNode(all('input',view)[i].checked?'☑  ':'☐  ')));
  all('.fp-picture',content).forEach(n=>{n.hidden=false;n.setAttribute('aria-pressed','false')});
  $('.fp-single',content)?.classList.remove('fp-single');
  paper.append(content);d.body.append(paper);d.body.classList.add('fp-printing');
  const done=()=>{paper.remove();d.body.classList.remove('fp-printing')};
  window.addEventListener('afterprint',done,{once:true});window.print();
 }
 function setupViews(items,config){
  const root=div('fp-root'),overview=div('fp-overview'),grid=div('fp-grid'),stage=div('fp-stage'),title=el('h2','fp-title',config.question);
  overview.id=config.root;overview.tabIndex=-1;overview.append(title,grid);root.append(overview,stage);
  hero.after(root);d.body.classList.add('fp-guide');
  const views=new Map(),links=new Map();let current;
  items.forEach(item=>{
   const [id,key,topic,desc]=item;
   const a=makeTile(id,key,topic,config.quick?quote(desc):desc);
   if(page==='start'&&Object.hasOwn(startLinks,id)){
    a.href=jump(startLinks[id],'','start-all').href;
    if(id==='start-adult')a.classList.add('fp-ahead')
   }
   links.set(id,a);grid.append(a);
  });
  if(config.top)overview.prepend(config.top);
  if(config.quick)quickFind(overview,grid,items,links);
  if(config.after)overview.append(config.after);
  function make(item){
   const [id,key,topic]=item,view=div('fp-view'),h=el('h1','',topic),bar=div('fp-bar');
   h.tabIndex=-1;
   const back=jump('#'+config.root,'← '+config.all,'','fp-back');
   bar.append(back,btn(t('Print this sheet','Imprimir esta ficha'),()=>printCard(view),'fp-print'));
   const intro=div('fp-subtitle');intro.append(icon(key),h);view.append(bar,intro);
   config.draw(view,item);
   view.append(back.cloneNode(true));return view
  }
  function render(){
   const openDialog=$('.fp-child[open]');if(openDialog)openDialog.close();
   const key=location.hash.slice(1),id=(config.aliases&&Object.hasOwn(config.aliases,key))?config.aliases[key]:key,item=items.find(r=>r[0]===id),prev=current;
   current=item?.[0];stage.replaceChildren();overview.hidden=!!item;stage.hidden=!item;
   d.body.classList.toggle('fp-focused',!!item);
   if(item){
    if(!views.has(id))views.set(id,make(item));
    stage.append(views.get(id));getFocus($('h1',stage));
   }else if(prev&&(!key||key===config.root)){
    getFocus(links.get(prev),'center')
   }else if([config.root,'quick-support','start','pick-help','wording'].includes(key)){getFocus(overview)}
  }
  root.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(!a||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button)return;
   e.preventDefault();
   try{history.pushState({fpTrail:true},'',a.hash);render()}catch{location.hash=a.hash}
  });
  window.addEventListener('hashchange',render);window.addEventListener('pageshow',e=>{if(e.persisted)render()});
  render();if(current)requestAnimationFrame(()=>{if(current)getFocus($('h1',stage))});
 }
 if(page==='quick-support'){
  heading(t('Quick support','Apoyo rápido'),t('Search or choose a situation for words to try and a tool to use together.','Busque o elija una situación para ver una frase y una herramienta que pueden usar juntos.'));
  const panel=$('.qs-panel'),tools=$('.source-content>.sh-options');
  tools.append(jump('search.html',t('Search the guide','Buscar en la guía')));
  // Keep the source version available for languages without the expanded edition.
  all('a',tools).forEach(a=>{const url=new URL(a.href);url.searchParams.set('backTo','quick-all');a.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash)});
  panel.classList.add('fp-original');$('.qs-panel .qs-note:last-child')&&panel.after($('.qs-panel .qs-note:last-child'));
  const allPhrases=btn(t('Print all 12 phrases','Imprimir las 12 frases'),()=>{
   const paper=el('article','fp-paper fp-all-phrases');
   paper.append(el('h1','',t('Quick support','Apoyo rápido')),para(t('Try one phrase and wait. A gesture, a picture or a pause is enough.','Pruebe una frase y espere. Un gesto, una imagen o una pausa son suficientes.')));
   for(const [n,key,topic,say] of data.quick){
    const card=div('fp-mini');card.append(el('strong','',topic),para(quote(say)));paper.append(card)
   }
   d.body.append(paper);d.body.classList.add('fp-printing');
   window.addEventListener('afterprint',()=>{paper.remove();d.body.classList.remove('fp-printing')},{once:true});window.print();
  },'fp-print-all');
  const items=data.quick.map(([n,...v])=>['quick-'+n,...v]);
  setupViews(items,{root:'quick-all',aliases:{overwhelmed:'quick-0'},question:t('What’s happening right now?','¿Qué pasa en este momento?'),all:t('All situations','Todas las situaciones'),top:tools,quick:true,after:row(allPhrases),
   draw(view,[id,key,topic,say,act,example,help,choices]){
    const split=div('fp-split'),first=div('fp-stack'),speaking=box(t('You could say','Podría decir'),quote(say),'fp-say');
    first.append(speaking,box(t('Try this now','Pruebe esto ahora'),act,'fp-now'));
    first.append(quickTool(Number(id.slice(6))));
    split.append(first,displayBoard(choices));
    const more=div('fp-pair');
    more.append(box(t('For example','Por ejemplo'),example),box(t('If it’s still hard','Si todavía cuesta'),help,'fp-soft'));
    const actions=div('fp-actions'),practice=jump('tools-guide.html#'+key,t('Practise this at home','Practicar en casa')+' →');
    practice.href='tools-guide.html?lang='+lang+'&return='+id+'#'+key;
    actions.append(practice);
    if(['q10','q6'].includes(key))actions.append(jump('cards.html#cards',t('More communication cards','Más tarjetas de comunicación'),id));
    if(['q3','q2'].includes(key))actions.append(btn(t('Now and next timer','Temporizador de ahora y después'),e=>window.familyRoutine.open(e.currentTarget,null,key==='q5'?4:0),'fp-timer'));
    view.append(split,more,actions);
   }});
 }
 if(page==='start'){
  heading(t('Start here','Comience aquí'),t('Choose a next step, from exploring autism to planning for adulthood.','Elija un paso, desde consultar sobre el autismo hasta prepararse para la vida adulta.'));
  $('#pick-help').classList.add('fp-original');
  original(source,t('Registration overview and sources','Resumen de la inscripción y fuentes'));
  const learn=div('fp-about');
  const about=el('details','fp-basics'),facts=el('details','fp-basics');
  about.id='about-autism';facts.id='autism-myths';
  about.append(el('summary','',t('What is autism (ASD)?','¿Qué es el autismo (TEA)?')),para(t('Autism spectrum disorder (ASD), also called autism, is a lifelong neurodevelopmental condition. It affects how someone communicates, connects with others and experiences the world. Repeated movements, deep interests, a need for predictability and differences in how sounds or textures feel can be part of autism.','El trastorno del espectro autista (TEA), también llamado autismo, es una condición del neurodesarrollo que dura toda la vida. Influye en la comunicación, las relaciones y la forma de percibir el mundo. Puede incluir movimientos repetitivos, intereses intensos, necesidad de previsibilidad y diferencias al percibir sonidos o texturas.')));
  about.append(para(t('The spectrum includes many combinations of strengths and support needs. One child might tell long stories but need a picture to ask for a break in a noisy shop. Another might use a communication device to invite a friend to play. No single trait confirms or rules out autism.','El espectro incluye distintas combinaciones de fortalezas y necesidades. Un niño puede contar cuentos largos y necesitar una imagen para pedir un descanso en una tienda ruidosa. Otro puede usar un dispositivo de comunicación para invitar a un amigo a jugar. Ningún rasgo aislado confirma ni descarta el autismo.')));
  facts.append(el('summary','',t('Autism myths and facts','Mitos y realidades sobre el autismo')));
  for(const [q,answer] of [
   [t('“Will my child grow out of autism?”','«¿Se le pasará el autismo con la edad?»'),t('Autism is lifelong. There is no age when it is expected to disappear. A child may learn new ways to communicate or cope. Support needs can change, especially at a new school or during puberty. Keep asking what helps now.','El autismo dura toda la vida. No hay una edad a la que se espere que desaparezca. El niño puede aprender nuevas formas de comunicarse y afrontar dificultades. Sus necesidades pueden cambiar, por ejemplo al cambiar de escuela o en la pubertad. Pregunte qué le ayuda ahora.')],
   [t('“My child makes eye contact and has friends. Does that rule out autism?”','«Mi hijo mira a los ojos y tiene amigos. ¿Eso descarta el autismo?»'),t('No. Autistic people can enjoy close relationships. A child may enjoy playing with one friend and still find a busy group exhausting. Look at the whole pattern across settings.','No. Las personas autistas pueden disfrutar de relaciones cercanas. Un niño puede disfrutar al jugar con un amigo y agotarse en un grupo grande. Observe el conjunto en distintos entornos.')],
   [t('“Did my parenting cause autism?”','«¿Mi forma de criar causó el autismo?»'),t('No. Parenting does not cause autism. You can help by respecting how your child communicates, making changes more predictable and adjusting uncomfortable surroundings.','No. La crianza no causa el autismo. Puede ayudar respetando cómo se comunica su hijo, anticipando los cambios y adaptando los entornos incómodos.')]
  ])facts.append(el('h3','',q),para(answer));
  const canada='https://www.canada.ca/en/public-health/services/diseases/autism-spectrum-disorder-asd.html';
  for(const block of [about,facts]){
   block.append(row(jump('#start-new',t('How to ask for an assessment','Cómo solicitar una evaluación')),jump(canada,t('Public Health Agency of Canada','Agencia de Salud Pública de Canadá'))));
   block.addEventListener('toggle',()=>{if(block.open)(block===about?facts:about).open=false})
  }
  learn.append(about,facts);
  const items=data.start.map(([key,...v])=>['start-'+key,...v]);
  const extras=row(jump('checklist.html',t('Family checklist','Lista familiar'),'start-all'),jump('handout.html',t('One-page handout','Resumen de una página'),'start-all'),jump('quick-support.html',t('I need help right now','Necesito ayuda ahora'),'start-all'));
  const destinations={
   'start-register':[['https://accessoap.ca/for-families-new-to-the-oap/',t('Open AccessOAP','Abrir AccessOAP')],['https://news.accessoap.ca/applying-for-the-ontario-autism-program-oap-eligible-documents-for-proof-of-age-residency-and-diagnosis/',t('Accepted documents','Documentos aceptados')],['financial.html#money-resource-2',t('About OAP funding','Sobre los fondos del OAP')]],
   'start-waiting':[['services.html#people-group-1',t('Find family services','Buscar servicios familiares')],['contacts.html#contacts-family',t('Call a provider','Llamar a un proveedor')]],
  };
  setupViews(items,{root:'start-all',top:learn,all:t('All starting points','Todos los puntos de partida'),question:t('Where are you starting?','¿En qué punto se encuentra?'),after:extras,
   draw(view,[id,key,topic,desc,intro,steps,say,other]){
    const before=id==='start-new',after=id==='start-register';
    const split=div('fp-split'),list=div('fp-box fp-steps'),status=el('p','fp-status'),side=div('fp-stack');
    const docs=destinations['start-register'][1],funds=destinations['start-register'][2];
    status.setAttribute('role','status');
    view.append(el('p','fp-intro',intro));
    if(id==='start-waiting'){
     const free=box(t('Free Foundational Family Services','Servicios familiares básicos gratuitos'),t('With an OAP registration you can contact either provider now. Ask about the next free workshop, caregiver coaching or help finding services. Check dates and availability with the provider.','Si ya está inscrito en el OAP, puede contactar a cualquiera de estas organizaciones. Pregunte por talleres gratuitos, orientación para cuidadores o ayuda para buscar servicios. Confirme las fechas y plazas.'));
     free.append(row(jump('https://stridestorontoautismservices.ca/program-service/autism-foundational-family-services/','Strides Toronto'),jump('https://surreyplace.ca/foundational-family-services','Surrey Place')));
     const money=box(t('Financial help while you wait','Ayuda económica mientras espera'),t('Check benefits, tax credits and respite funding. Each program has its own eligibility rules. Ask about approval before you pay.','Consulte prestaciones, créditos fiscales y ayudas de respiro. Cada programa tiene sus requisitos. Pregunte si necesita aprobación antes de pagar.'));
     money.append(row(jump('financial.html',t('Explore financial support','Ver ayudas económicas'),id)));
     const lead=div('fp-pair fp-lead');lead.append(free,money);view.append(lead)
    }
    if(before){
     const routes=div('fp-pair fp-lead');
     const route=box(t('Getting assessed in Toronto','Evaluación en Toronto'),t('Ask your doctor or nurse practitioner for a referral to Holland Bloorview’s autism diagnostic hub. The hub offers initial assessments covered by OHIP. Check its eligibility criteria with your provider.','Pida a su médico o profesional de enfermería especializada una derivación al centro de diagnóstico de autismo de Holland Bloorview. OHIP cubre las evaluaciones iniciales del centro. Consulte los requisitos con su profesional.'),'fp-funding fp-clinic');
     route.append(row(jump('https://hollandbloorview.ca/services/programs-services/diagnostic-services',t('Toronto hub and referral criteria','Centro de Toronto y criterios de derivación'))));
     const school=box(t('Ask for an assessment at a TDSB school','Pedir una evaluación en una escuela del TDSB'),t('You can ask the school and a clinician for help at the same time. Classroom support can start before a diagnosis.','Puede pedir ayuda a la escuela y a un profesional de salud al mismo tiempo. El apoyo en clase puede comenzar antes del diagnóstico.'));
     const actions=el('ol','fp-school-steps');
     for(const step of [
      t('Share one example with the teacher. Ask the In-School Support Team (IST) to try a specific support, such as a picture schedule, and agree on a review date.','Comparta un ejemplo con el docente. Pida al equipo interno (IST) que pruebe un apoyo, como un horario visual, y acuerden cuándo revisarlo.'),
      t('If concerns continue, ask the principal for a School Support Team (SST) meeting. Ask to attend and discuss a referral to TDSB Psychological Services.','Si las dificultades continúan, pida al director una reunión del equipo de apoyo escolar (SST). Pida asistir y hablar de una derivación a los servicios de psicología del TDSB.'),
      t('Before giving written consent, ask what the free school assessment will cover, how long it may take and how to get a copy of the report.','Antes de dar su consentimiento por escrito, pregunte qué incluye la evaluación escolar gratuita, cuánto podría tardar y cómo obtener el informe.')
     ])actions.append(el('li','',step));
     school.append(actions);
     const clarify=box(t('Will the assessment look at autism?','¿Se evaluará el autismo?'),t('A school assessment may focus on learning and classroom needs. Ask if the clinician will assess for ASD and can provide a written diagnosis if appropriate. If the assessment does not cover autism, ask your health care provider for a referral.','La evaluación escolar puede centrarse en el aprendizaje y el apoyo en clase. Pregunte si se evaluará el TEA y si se puede emitir un diagnóstico escrito cuando corresponda. Si no se evalúa el autismo, pida una derivación a su profesional de salud.'),'fp-soft');
     school.append(row(jump('https://www.tdsb.on.ca/Learning-Equity-and-Well-Being/Special-Education-and-Inclusion/The-Referral-Process',t('TDSB referral process','Proceso de derivación del TDSB')),jump('https://tdsb.on.ca/About-Us/Professional-Support-Services/Psychological-Services',t('TDSB Psychological Services','Servicios de psicología del TDSB'))));
     const clinic=div('fp-stack');clinic.append(route,clarify);routes.append(school,clinic);view.append(routes)
    }
    if(after){
     const apply=box(t('1. Register through AccessOAP','1. Inscríbase con AccessOAP'),t('Create an account, then add your child and complete the application. You can also apply by phone or mail.','Cree una cuenta, añada a su hijo y complete la solicitud. También puede solicitar por teléfono o por correo postal.'),'fp-now');
     const call=el('a','fp-link','1-833-425-2445');call.href='tel:+18334252445';
     apply.append(row(jump(destinations[id][0][0],t('Start registration','Iniciar inscripción')),call));
     const funding=box(t('How OAP funding works','Cómo funciona la financiación del OAP'),t('Registration does not release funds. Invitations for core clinical services follow registration order. After you accept, a care coordinator helps determine your child’s needs and funding. Confirm eligible costs before paying.','La inscripción no libera fondos. Las invitaciones a servicios clínicos básicos siguen el orden de inscripción. Al aceptar, un coordinador ayuda a determinar las necesidades de su hijo y la financiación. Confirme los gastos admisibles antes de pagar.'),'fp-funding');
     funding.append(row(jump(funds[0],t('OAP funding and eligible costs','Fondos y gastos admisibles del OAP'),id)));
     const lead=div('fp-pair fp-lead');lead.append(apply,funding);view.append(lead)
    }
    list.append(el('h2','',before?t('2. Prepare for a clinical assessment','2. Prepararse para la evaluación clínica'):after?t('2. What to prepare and expect','2. Qué preparar y qué esperar'):t('Steps to try','Pasos a seguir')));
    const tools=before?[
     ['tel:811',t('No regular provider? Call 811','¿Sin profesional habitual? Llame al 811')],
     ['https://www.ontario.ca/page/autism-assessment-diagnosis',t('Ontario diagnostic hubs','Centros de diagnóstico de Ontario')],
     ['tools-guide.html#find',t('Support at home while waiting','Apoyos en casa durante la espera')],
     ['#start-register',t('If autism is diagnosed','Si se confirma el diagnóstico')]
    ]:after?[
     docs,['financial.html#money-resource-1',t('Organise your documents','Organice sus documentos')],
     ['checklist.html#checklist-0',t('Open the family checklist','Abrir la lista familiar')],
     ['#start-waiting',t('Services while you wait','Servicios durante la espera')]
    ]:[];
    steps.forEach((txt,i)=>{
     const label=el('label'),check=el('input');check.type='checkbox';
     check.onchange=()=>status.textContent=all('input:checked',list).length+' / '+steps.length+t(' marked',' marcados');
     label.append(check,el('span','',txt));list.append(label);
     if(tools[i]){
      const [url,name]=tools[i],a=jump(url,name,id,'fp-step-link');list.append(a)
     }
    });
    list.append(status,el('p','fp-note',t('Ticks last until you leave this page.','Las marcas se mantienen hasta que salga de la página.')));
    if(before)split.append(observations(),list);
    else split.append(list);
    side.append(examples(id,say),box(before?t('While you wait','Mientras espera'):t('If you get stuck','Si necesita otra opción'),other,'fp-soft'));
    if(before){side.className='fp-pair';view.append(split,side)}
    else{split.append(side);view.append(split)}
    if(before||after){
     const refs=el('details','fp-guidance');
     refs.append(el('summary','',t('Guidance and official links','Guías y enlaces oficiales')));
     const sources=before?[
      ['https://cps.ca/en/documents/position/asd-diagnostic-assessment',t('Canadian Paediatric Society · Diagnostic assessment','Sociedad Canadiense de Pediatría · Evaluación diagnóstica')],tools[1]
     ]:[docs,['https://news.accessoap.ca/accessing-services-and-supports-in-the-ontario-autism-program-oap-2/',t('AccessOAP · Registration and services','AccessOAP · Inscripción y servicios')]];
     refs.append(row(...sources.map(([url,name])=>jump(url,name))));view.append(refs)
    }else view.append(row(...destinations[id].map(([url,label])=>jump(url,label,id))))

   }
  });
  function readMore(){
   const match=[about,facts].find(x=>location.hash==='#'+x.id);
   if(match){match.open=true;requestAnimationFrame(()=>getFocus($('summary',match)))}
  }
  window.addEventListener('hashchange',readMore);readMore()
 }
 const messages=[
 ['q3',t('Free family services','Servicios familiares gratuitos'),t('Ask about workshops or coaching while you wait.','Pregunte por talleres u orientación mientras espera.'),
 'We’re registered with the Ontario Autism Program. We’d like help with [one goal]. Which free Foundational Family Services can we use now, and how do we sign up?',
 'Estamos inscritos en el Programa de Autismo de Ontario. Nos gustaría recibir ayuda con [una meta]. ¿Qué servicios básicos gratuitos para familias podemos usar ahora y cómo nos inscribimos?',
 t('If there’s a waitlist, ask whether there is an online session or another provider you can try sooner.','Si hay lista de espera, pregunte si hay una sesión en línea u otro proveedor disponible antes.'),'family'],
 ['q9',t('Choosing a service','Elegir un servicio'),t('Ask a coordinator to help narrow the options.','Pida ayuda para elegir entre las opciones.'),
 'We’re trying to find support for [one everyday difficulty]. Can a service coordinator help us choose one option to start with? Who should we contact next?',
 'Buscamos apoyo para [una dificultad cotidiana]. ¿Puede un coordinador ayudarnos a elegir una opción para empezar? ¿Con quién debemos comunicarnos después?',
 t('Ask for the name of one program, a direct contact and a time to follow up.','Pida el nombre de un programa, un contacto directo y una fecha para volver a consultar.'),'family'],
 ['q4',t('Respite for caregivers','Relevo para cuidadores'),t('Ask about a break from caregiving and funding.','Consulte las opciones de descanso y su financiación.'),
 'I’m looking for respite care in Toronto. What options fit our family? Could you explain the current funding requirements, application dates and wait times?',
 'Busco servicios de relevo en Toronto. ¿Qué opciones se ajustan a nuestra familia? ¿Podría explicar los requisitos actuales para recibir fondos, las fechas de solicitud y los tiempos de espera?',
 t('Ask whether you need approval before arranging or paying for care.','Pregunte si necesita autorización antes de organizar o pagar los cuidados.'),'money'],
 ['money',t('The total cost of a program','Coste total de un programa'),t('Find out what the quoted fee includes.','Averigüe qué incluye el precio indicado.'),
 'Could you send a written estimate for [program]? Please include any assessment, report, materials and cancellation fees. What would we pay before the first session?',
 '¿Podrían enviarme un presupuesto por escrito para [programa]? Incluyan los gastos de evaluación, informes, materiales y cancelación. ¿Cuánto pagaríamos antes de la primera sesión?',
 t('Check how often you will be billed and whether there is a minimum commitment.','Confirme cada cuánto se cobra y si hay una duración mínima.'),'family'],
 ['q1',t('Help paying for services','Ayuda para pagar servicios'),t('Ask about subsidies or a reduced fee.','Pregunte por subsidios o tarifas reducidas.'),
 'We’re interested in [service], but the current fee is difficult for us. Do you offer reduced fees, instalments or subsidies? What would we need to apply?',
 'Nos interesa [servicio], pero nos cuesta pagar la tarifa actual. ¿Ofrecen tarifas reducidas, pagos a plazos o subsidios? ¿Qué necesitaríamos para presentar una solicitud?',
 t('Ask whether support is available now and how to submit documents securely.','Pregunte si hay apoyos disponibles y cómo enviar documentos de forma segura.'),'money'],
 ['q6',t('Support in my language','Apoyo en mi idioma'),t('Request an interpreter or written information.','Solicite un intérprete o información por escrito.'),
 'I’d like to discuss [service] in [language]. Is an interpreter available? Is there a fee? Could you send the next steps in writing?',
 'Me gustaría hablar de [servicio] en [idioma]. ¿Hay intérprete disponible? ¿Tiene algún coste? ¿Podrían enviarme los próximos pasos por escrito?',
 t('Confirm the language and interpreter arrangements before the appointment.','Confirme el idioma y la disponibilidad del intérprete antes de la cita.'),'language']
 ];
 if(page==='wording'){
  heading(t('What to say','Qué decir'),t('Pick a reason for reaching out. Edit a short message to read, copy or print.','Elija el motivo de su consulta. Edite un mensaje breve para leer, copiar o imprimir.'));
  original(source,t('Full examples and sources','Ejemplos completos y fuentes'));
  setupViews(messages.map(([key,...v],i)=>['message-'+i,key,...v]),{root:'messages',question:t('What would you like to ask?','¿Qué quiere preguntar?'),all:t('All messages','Todos los mensajes'),
   draw(view,[id,key,topic,desc,en,spanish,tip,category]){
    const panel=scriptBox(t(en,spanish),t('Your message','Su mensaje')),field=$('textarea',panel);
    const drafts={en,es:spanish};let chosen=window.familyLocale.original()?lang:'en';
    const toggle=btn(es?'English':'Español',()=>{
     drafts[chosen]=field.value;chosen=chosen==='es'?'en':'es';
     field.value=drafts[chosen];field.lang=chosen;toggle.textContent=chosen==='es'?'English':'Español';
     $('.fp-status',panel).textContent=t('Each language has its own draft.','Cada idioma tiene su propio borrador.');
    });
    field.lang=window.familyLocale.original()?lang:'en';$('.fp-row',panel).lastElementChild.onclick=()=>{field.value=chosen==='es'?spanish:en;field.focus()};
    $('.fp-row',panel).append(toggle);
    const split=div('fp-split'),aside=div('fp-stack');
    aside.append(box(t('Before you finish','Antes de terminar'),tip,'fp-soft'),box(t('If you reach voicemail','Si responde el buzón de voz'),t('Leave a short request for a call back. Avoid sharing a diagnosis or identification number in voicemail.','Pida brevemente que le devuelvan la llamada. Evite dejar diagnósticos o números de identificación.')));
    split.append(panel,aside);
    view.append(split,row(jump('contacts.html#contacts-'+category,t('Find a contact','Buscar un contacto'),id),jump('services.html#pick-help',t('Compare services','Comparar servicios'),id)))
   }});
 }
 if(page==='contacts'){
  const trs=all('#contacts .dir tr').filter(n=>$('td',n));
  const categories={all:t('All','Todos'),family:t('Family services','Servicios familiares'),money:t('Funding and costs','Fondos y gastos'),language:t('Language and community','Idioma y comunidad'),adult:t('Adult supports','Apoyos para adultos')};
  const types=['family','family','family','money','family','family','money','money','money','money','adult','family','family','family','language','language','language','language','money','adult','family','money'];
  const names=window.familyContactNames;
  const filters=div('fp-filters'),grid=div('fp-directory'),form=div('fp-search'),field=el('input'),count=el('p','fp-status');
  const label=el('label','',t('Organisation or type of help','Organización o tipo de apoyo'));
  label.htmlFor=field.id='fp-contact';field.type='search';field.placeholder=t('Try “respite” or “OAP”','Pruebe «relevo» u «OAP»');
  count.setAttribute('role','status');
  const clear=btn(t('Clear','Borrar'),()=>{field.value='';select('all');field.focus()});
  form.append(label,field,clear);
  const help=div('fp-root');help.append(form,filters,count,grid);hero.after(help);
  const records=trs.map((tr,i)=>{
   const cells=all('td',tr),record=el('article','fp-contact'),info=div('fp-contact-data'),title=el('h2','',names[i]||cells[0].textContent.trim());
   const brief=para(cells[1].textContent.trim());title.lang='en-CA';
   for(const n of cells[2].childNodes)info.append(n.cloneNode(true));
   if(i===19&&!$('a',info))info.append(jump('https://www.dsontario.ca',t('Open DSO','Abrir DSO')));
   if(i===20)info.append(jump('https://accessoap.ca','AccessOAP'));
   const id=types[i];record.append(title,brief,info);
   grid.append(record);return {record,id,terms:normal(record.textContent+' '+tr.textContent+' '+categories[id]+(i===3?' respite relevo descanso respiro':'')+(i===20?' register registration inscripcion':'')+(i===19?' adult adulto dso':'')+(i===0?' navigation navegacion orientacion':''))}
  });
  const buttons={},getHash=()=>location.hash.replace('#contacts-','');
  let active='all';
  function filter(){
   const words=normal(field.value.trim()).split(/\s+/);let matches=0;
   records.forEach(({record,id,terms})=>{record.hidden=!(active==='all'||active===id)||!words.every(w=>terms.includes(w));if(!record.hidden)matches++});
   count.textContent=matches?t(matches+' of '+records.length+' contacts',matches+' de '+records.length+' contactos'):t('No matches. Clear the filters or try a shorter word.','Sin resultados. Borre los filtros o pruebe una palabra más corta.');
  }
  function select(id,push=true){
   active=Object.hasOwn(categories,id)?id:'all';
   Object.entries(buttons).forEach(([key,b])=>b.setAttribute('aria-pressed',String(active===key)));
   if(push)history.replaceState(null,'','#contacts-'+active);
   filter()
  }
  for(const [key,value] of Object.entries(categories)){
   const b=btn(value,()=>{field.value='';select(key)});b.id='contacts-'+key;buttons[key]=b;filters.append(b)
  }
  field.oninput=filter;select(getHash(),false);window.addEventListener('hashchange',()=>select(getHash(),false));
  const words=jump('wording.html',t('Prepare a message','Preparar un mensaje'),'contacts-all');
  words.onclick=()=>{words.href='wording.html?lang='+lang+'&backTo=contacts-'+active};
  help.insertBefore(row(words),grid);
  source.classList.add('fp-old-directory');const reference=$('#contacts .source');if(reference)help.append(reference.cloneNode(true));
 }
 if(page==='checklist'){
  const lists=all('#checklist .chk-list'),controls=div('fp-filters'),buttons=[];
  const remaining=btn(t('Show unfinished only','Ver solo las pendientes'),()=>{
   remaining.setAttribute('aria-pressed',String(remaining.getAttribute('aria-pressed')!=='true'));render()
  });
  const resources=['start.html','financial.html','services.html','planning.html'];
  const destinations=['start.html#start-register',1,'start.html#start-waiting','wording.html#message-1','contacts.html#contacts-family',3,4,5,9,8,10,6,17,18,20,29,'ahead-1','ahead-13','ahead-8','ahead-5','ahead-1','ahead-12','ahead-11'];
  const labels=t(['Registration','Documents','Free services','Call script','Contacts','Tax credit','Child benefit','Savings plan','SSAH','ACSD','Child care','Expenses','Respite','Seasonal help','Sports','Equipment','ODSP','Trusts','School','DSO','ODSP','Decisions','Housing'],['Inscripción','Documentos','Servicios','Guion','Contactos','Crédito fiscal','Prestación','Ahorro','SSAH','ACSD','Guardería','Gastos','Relevo','Vacaciones','Deportes','Equipo','ODSP','Fideicomisos','Escuela','DSO','ODSP','Decisiones','Vivienda']);
  all('#checklist .chk').forEach((mark,i)=>{
   const dest=destinations[i],section=lists.indexOf(mark.closest('.chk-list'));
   const url=typeof dest==='number'?'financial.html#money-resource-'+dest:dest.startsWith('ahead-')?'planning.html#'+dest.replace('ahead-','ahead-resource-'):dest;
   const a=jump(url,labels[i]+' ›','checklist-'+section,'fp-task');
   mark.closest('li').append(a);
  });
  const blank=para(t('All visible tasks are marked. Show all tasks to review them.','Todas las tareas visibles están marcadas. Muéstrelas todas para revisarlas.'));
  blank.className='fp-blank';remaining.setAttribute('aria-pressed','false');
  const name=el('h2','fp-title',t('Choose a part of your plan','Elija una parte de su plan'));
  const note=para(t('Choose only the tasks that fit your family. Ticks are saved in this browser if storage is available.','Elija solo las tareas que correspondan a su familia. Las marcas se guardan en este navegador si hay almacenamiento disponible.'));
  note.className='fp-blank';
  let pick=-1;
  function render(){
   const hide=remaining.getAttribute('aria-pressed')==='true';let shown=0;
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===pick+1)));
   lists.forEach((list,i)=>{
    const match=i===pick||pick===-1;
    list.classList.toggle('fp-off',!match);list.previousElementSibling.classList.toggle('fp-off',!match);
    list.nextElementSibling.classList.toggle('fp-off',!match);
    for(const item of all('li',list)){
     const done=$('.chk',item).checked;item.classList.toggle('fp-done',done);item.classList.toggle('fp-off',hide&&done);
     if(match&&!(hide&&done))shown++
    }
   });
   blank.hidden=!!shown;
  }
  function choose(i){pick=i;history.replaceState(null,'',i<0?'#checklist':'#checklist-'+i);render()}
  buttons.push(btn(t('All','Todas'),()=>choose(-1)));
  lists.forEach((list,i)=>{
   const title=list.previousElementSibling,b=btn(title.textContent,()=>choose(i));b.id='checklist-'+i;buttons.push(b);
   list.after(jump(resources[i],t(['Starting points','Find financial help','Explore services','Plan for adulthood'],['Primeros pasos','Buscar ayuda económica','Explorar servicios','Planificar la vida adulta'])[i]+' →','checklist-'+i,'fp-link fp-section-link'))
  });
  controls.append(...buttons);
  const bar=$('#checklist .sh-bar');bar.after(name,note,controls,row(remaining),blank);
  lists.forEach(list=>list.addEventListener('change',e=>{
   const focus=e.target;render();
   if(focus.closest('.fp-off'))remaining.focus({preventScroll:true})
  }));
  main.addEventListener('click',e=>{if(e.target.closest('.btn'))queueMicrotask(render)});
  function route(){const m=/^#checklist-([0-3])$/.exec(location.hash);pick=m?Number(m[1]):-1;render()}
  window.addEventListener('hashchange',route);route()
 }
 if(page==='search'){
  const list=$('#search-list'),field=$('#portal-search');
  for(const [url,label,keywords] of [
   ...data.quick.map(([i,key,topic,say])=>['quick-support.html#quick-'+i,t('Quick support · ','Apoyo rápido · ')+topic,say+' '+t('help now','ayuda ahora')+' '+['sensory overload overwhelmed noise ruido sensorial agobio','start tarea','past worry pasado','change transition cambiar transición','conflict discusión','communication AAC comunicación SAAC','routine rutina','screen pantalla','new nuevo','friends amigos','practice habilidad','behaviour conducta'][i]]),
   ['start.html#about-autism',t('What is autism (ASD)?','¿Qué es el autismo (TEA)?'),'spectrum neurodivergent what is autism autismo espectro 자폐'],
   ['start.html#autism-myths',t('Autism myths and facts','Mitos y realidades sobre el autismo'),'lifelong growing out of autism outgrow age disappear mitos 자폐 오해'],
   ...data.start.map(([key,icon,topic,desc])=>[startLinks['start-'+key]||'start.html#start-'+key,t('Start here · ','Comience aquí · ')+topic,desc+' '+(key==='new'?'traits signs suspect symptoms pre diagnosis assessment rasgos señales evaluación diagnóstico':key==='register'?'accessoap funding OAP fondos financiación':'')]),
   ...messages.map(([key,topic,desc],i)=>['wording.html#message-'+i,t('What to say · ','Qué decir · ')+topic,desc])
  ].reverse()){
   const item=jump(url,label,'search-all','');item.dataset.keywords=keywords;list.prepend(item)
  }
  field.dispatchEvent(new Event('input'));
 }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialise,{once:true});else initialise();
})();
