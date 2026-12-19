(()=>{
 'use strict';
 const d=document,$=(s,parent=d)=>parent.querySelector(s),all=(s,parent=d)=>[...parent.querySelectorAll(s)];
 const menu=$('#lang');
 function render(){
 const page=(d.body.dataset.page||location.pathname.split('/').pop()||'index').split('.')[0],main=$('main'),lang=window.familyLocale.lang();
 if(!main)return;
 const es=lang==='es',t=window.familyLocale.t;
 const el=(type,cls='',txt='')=>{const n=d.createElement(type);n.className=cls;n.textContent=txt;return n};
 const link=(url,text)=>{const a=el('a','sh-link',text);a.href=url.replace(/\.html(?=#|$)/,'.html?lang='+lang);return a};
 const group=(...list)=>{const nav=el('div','sh-options');for(const pair of list)nav.append(link(...pair));return nav};
 const cards=['cards.html#cards',t('Communication cards','Tarjetas de comunicación')],first=['first-then.html#boards',t('First–Then board','Tablero Primero y Después')],home=['tools-guide.html#find',t('Home skills','Estrategias en casa')],schedule=['schedule.html#scheds',t('Picture schedule','Horario visual')];
 const alarm=t('Now and next timer','Temporizador de ahora y después');
 function clock(){
  const b=el('button','sh-link sh-primary',alarm);b.type='button';b.onclick=()=>window.familyRoutine.open(b);return b
 }
 const copy={
  index:t('Choose what would help your family today.','Elija lo que podría ayudar a su familia hoy.'),
  'tools-guide':t('Pick a situation to find words to use, a practical step and a tool to try together.','Elija una situación para ver qué decir, qué hacer y qué herramienta probar juntos.'),
  start:t('Choose one starting point. You can ask for help while you wait for funding.','Elija un primer paso. Puede pedir apoyo mientras espera la financiación.'),
  services:t('Start with what you need. Each service includes a question you can ask when you get in touch.','Empiece por lo que necesita. Cada servicio incluye una idea para el primer contacto.'),
  financial:t('Find help by expense. Check current eligibility and dates with each program.','Busque ayuda según el gasto. Consulte los requisitos y las fechas de cada programa.'),
  planning:t('Include your young person in the decisions. Start with one change they want to plan for.','Incluya a su hijo en las decisiones. Empiecen por un cambio que quiera preparar.'),
  'quick-support':t('Try one short phrase, then allow time for a response. A gesture or a picture can be an answer.','Pruebe una frase breve y espere. Un gesto o una imagen también pueden ser una respuesta.'),
  contacts:t('Find a phone number or email address for your next call or message.','Encuentre un teléfono o correo electrónico para su próxima consulta.'),
  search:t('Look for a situation, a tool or an organisation.','Busque una situación, una herramienta o una organización.'),
  checklist:t('Pick one next step. Your printed copy includes the steps you’ve marked.','Elija un próximo paso. La copia impresa incluye las tareas marcadas.'),
  faq:t('Search the questions or open one for an answer.','Busque una pregunta o ábrala para ver la respuesta.'),
  glossary:t('Look up a term or short form from a letter, form or meeting.','Consulte un término o una sigla de una carta, un formulario o una reunión.'),
  wording:t('Borrow a phrase for a call or email. Change the words to fit your family.','Elija una frase para llamar o escribir y adáptela a su familia.'),
  research:t('Explore the evidence and sources behind the guide.','Consulte la investigación y las fuentes de esta guía.'),
  handout:t('Keep a short guide on your phone or take a printed copy to a meeting.','Guarde una guía breve en el teléfono o lleve una copia impresa a una reunión.')
 };
 d.body.classList.add('shore','sh-'+page);
 const title=$('h1'),tool=title?.closest('header');
 if(title&&(copy[page]||tool)&&page!=='full-guide'){
  const panel=el('div','sh-hero'),words=el('div','sh-words'),art=el('div','sh-art');
  art.setAttribute('aria-hidden','true');
  art.innerHTML='<svg viewBox="0 0 300 172" fill="none"><circle cx="190" cy="72" r="52" fill="#ffdf98"/><path d="M55 53q12-4 19 5 3-13 18-13m5-13q8-2 12 5 4-8 12-8" stroke="#bde3f4" stroke-width="3" stroke-linecap="round"/><path d="M0 140q33-27 83-19l92 6 125-38v83H0" fill="#6693b7"/><path d="M185 119l22-13 25-3 18-21 50-11v70H171" fill="#8eadd2"/><path d="M245 87l4-42h19l5 38z" fill="#fff3dc"/><path d="M247 58h23l1 10h-25zM244 45h29l-4-6h-20z" fill="#e98a72"/><path d="M251 39V27h15v12M247 27l11-9 12 9" fill="#ffda88" stroke="#293d67" stroke-width="3"/><path d="M0 154q51-29 123-13t177-21v52H0" fill="#9bd8db"/><path d="M60 113h132l-34 30H95z" fill="#cfdbff"/><path d="M60 113l70-49-19 49M111 113l19-49 62 49" fill="#fffdf3"/><path d="M60 113l71-29-20 29" fill="#afbee3"/><path d="M130 64l3 49h59" fill="#ffefcc"/><path d="M60 113l75 9 57-9-34 30H95z" fill="#f7af94"/><path d="M60 113l75 9-40 21z" fill="#e88474"/><path d="M29 151h55m30 9h54m-8-15h40m24-8h38" stroke="#eefcfd" stroke-width="3" stroke-linecap="round"/></svg>';
  words.append(el('span','sh-caption',t('Toronto • Autism family guide','Toronto • Guía familiar sobre autismo')));
  title.before(panel);words.append(title);
  if(copy[page])words.append(el('p','',copy[page]));
  else if($('header .lead'))words.append($('header .lead'));
  panel.append(words,art);
  if(tool)panel.classList.add('sh-tool-banner');
 }
 const actions={
  index:t(['Explore autism assessment, AccessOAP registration and funding.','Find a short phrase for a difficult moment.','Compare local programs, languages and supports.','Check funding, tax credits and everyday costs.','Try practical tools for communication and routines.','Plan services, study, work and housing.'],['Evaluación de autismo, inscripción en AccessOAP y financiación.','Una frase breve para un momento difícil.','Compare programas, idiomas y apoyos locales.','Consulte fondos, créditos fiscales y gastos diarios.','Pruebe herramientas de comunicación y rutinas.','Planifique servicios, estudios, trabajo y vivienda.']),
  start:t(['See which documents to have ready.','Ask who can guide you while you wait.','Use a sample phone or email script.','Look at costs, tax credits and benefits.','Mark steps as you complete them.'],['Vea qué documentos preparar.','Pregunte quién puede orientarle mientras espera.','Use un ejemplo de llamada o correo.','Revise gastos, créditos y prestaciones.','Marque los pasos al completarlos.']),
  services:t(['Find someone to help you decide where to start.','Compare what is offered and ask about fees.','Ask about languages and community connections.','Use a short script for your first call.','Go straight to the contact directory.'],['Encuentre a alguien que le oriente.','Compare las opciones y pregunte por los costes.','Pregunte por los idiomas y contactos comunitarios.','Use un guion breve para su primera llamada.','Vaya al directorio de contactos.']),
  financial:t(['Collect reports, receipts and daily examples.','Check registration and program information.','Compare disability and caregiver credits.','Look at child care, dental and transit costs.','Find help with camp, breaks and assistive devices.','Ask about disability savings options.'],['Reúna informes, recibos y ejemplos diarios.','Consulte la inscripción y el programa.','Compare créditos por discapacidad y cuidados.','Revise los gastos de cuidado, dentista y transporte.','Consulte campamentos, relevo y dispositivos de apoyo.','Pregunte por el ahorro por discapacidad.']),
  planning:t(['Check age-related steps and gather records.','Review benefits, medication and dental plans.','Contact adult services and explore programs.','Ask about accessibility, training and opportunities.','Understand applications and waiting lists.','Talk about decisions and long-term plans.'],['Revise los pasos por edad y reúna documentos.','Consulte prestaciones, medicamentos y atención dental.','Contacte con servicios de adultos y explore programas.','Pregunte por accesibilidad, formación y oportunidades.','Consulte solicitudes y listas de espera.','Hablen de decisiones y planes futuros.'])
 };
 const symbols=['M7 5h10v4H7zM7 7H4v14h16V7h-3M8 14l3 3 5-6','M3 4h18v13H9l-6 4V4Zm5 5h8m-8 4h5','M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v2m0 8v2','M2 11 12 3l10 8M5 9v12h14V9m-9 12v-7h4v7','M4 20h12a4 4 0 0 0 0-8H8a4 4 0 1 1 0-8h10m-2-2 3 2-3 3'];
 if(actions[page]){
  const panel=page==='index'?$('.task-list'):$('.af-panel');panel.id='pick-help';panel.tabIndex=-1;
  all(page==='index'?'.task':'.af-list>li>a',panel).forEach((a,i)=>{
   const line=$('span[data-label],span[data-af-text]',a);if(!line||!actions[page][i])return;
   const badge=el('span','sh-mark');badge.setAttribute('aria-hidden','true');
   badge.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[i]+'"/></svg>';
   const body=el('span','sh-action');body.append(line,el('small','',actions[page][i]));
   const arrow=el('span','sh-arrow','›');arrow.setAttribute('aria-hidden','true');a.classList.add('sh-choice');a.replaceChildren(badge,body,arrow);
  });
  if(page==='index'){
   const ahead=$('a.task[href^="planning.html"] .sh-action small');
   if(ahead)ahead.textContent=t('Turning 18 · Find next steps by age for school, services and benefits.','Al cumplir 18 · Consulte los pasos por edad para la escuela, los servicios y las prestaciones.');
   const links=group(cards,first,['search.html',t('Search','Buscar')]);links.prepend(clock());$('.sh-hero').after(links);
  }
 }
 if(page==='tools-guide'){
  const links=group(cards,first,schedule);links.prepend(clock());links.classList.add('sh-toolbox');
  $('#find .hs-row').after(links);
  const via=new URLSearchParams(location.search).get('return');
  if(via&&/^quick-(?:[0-9]|1[01])$/.test(via)){
   const returnTo=group(['quick-support.html#'+via,t('← Back to quick support','← Volver a apoyo rápido')]);
   returnTo.classList.add('fp-home-return');$('#find').prepend(returnTo);
  }
 }
 if(page==='timer'||page==='screen-time'){
  const start=$('#p234-start')||$('#timer');const alarmEntry=window.familyRoutine.entry(null,page==='timer'?undefined:'tablet');

  start.before(alarmEntry);
 }
 if(['schedule','first-then'].includes(page)){
  const area=$(page==='schedule'?'#scheds':'#boards');
  const b=window.familyRoutine.entry(()=>{
   const selected=page==='first-then'?window.firstThenTimer?.forRoutine():null;
   const fields=all(page==='schedule'?'.scb:first-of-type .scstep input[type=text]':'.ftrow .ftp input[type=text]',selected||area);
   const rows=fields.slice(0,page==='schedule'?6:2).map(inp=>{
    const picture=$('.ftpic svg.ac-symbol,.scpic svg.ac-symbol',inp.closest('.ftp,.scstep'));
    const key=picture?.getAttribute('data-picture');
    const glyph=window.familyRoutine.pictureFor(key);
    return [glyph,inp.value||window.familySymbols.deviceName(glyph,es)||'',2,0]
   });
   return rows.length>1?rows:[['','',2,0],['','',2,0]];
  });
  $('.rt-copy span',b).textContent=t('Use the first two to six steps. Matching pictures carry over.','Use los primeros dos a seis pasos. Se mantienen las imágenes compatibles.');
  area.append(b);
  if(page==='first-then')window.firstThenTimer?.linkRoutine(b);
 }
 if(page==='quick-support'){
  const qs=$('.qs-panel'),ids=['q10','q2','q-past','q4','q-repair'];
  const links=group(cards,first);links.append(clock());qs.before(links);
  const repair=$('#repair-foundation');if(repair)qs.after(repair);
  all('details',qs).forEach((entry,i)=>{
   entry.id='quick-'+i;
   const line=$('p',entry).cloneNode(true);$('strong',line)?.remove();
   $('summary',entry).append(el('span','sh-phrase',line.textContent.trim()));
   const go=group([('tools-guide.html?lang='+lang+'&return=quick-'+i+'#'+ids[i]),t('Practise this at home','Practicar en casa')]);
   if(i===0)go.prepend(link(...cards));if(i===1)go.prepend(link(...first));if(i===3)go.prepend(clock());
   entry.append(go);
  });
  function show(){const n=d.getElementById(location.hash.slice(1));if(n&&n.matches('.qs-panel details')){n.open=true;n.scrollIntoView({block:'start'})}}
  show();window.addEventListener('hashchange',show)
 }
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function filter(label,sets,before){
  const area=el('div','sh-filter'),field=el('input'),caption=el('label','',label),status=el('span'),clear=el('button','sh-link',t('Clear','Borrar'));
  field.type='search';field.id='sh-search';caption.htmlFor=field.id;clear.type='button';status.setAttribute('role','status');
  area.append(caption,field,clear,status);before.before(area);
  function run(){
   const words=normal(field.value.trim()).split(/\s+/);let count=0;
   sets.forEach(set=>{
    const text=normal(set.map(n=>n.textContent+' '+(n.dataset.search||'')).join(' '));const hit=words.every(w=>text.includes(w));
    set.forEach(n=>n.hidden=!hit);if(hit)count++;
   });
   status.textContent=count?count+' / '+sets.length:t('No matches. Try a shorter word.','Sin resultados. Pruebe una palabra más corta.');
   d.body.classList.toggle('sh-filtering',!!field.value.trim())
  }
  field.oninput=run;clear.onclick=()=>{field.value='';run();field.focus()};
  d.addEventListener('click',e=>{if(e.target.closest('.af-panel a[href^="#"]')){field.value='';run()}});
  window.addEventListener('hashchange',()=>{if(d.getElementById(location.hash.slice(1))?.closest('[hidden]')){field.value='';run()}});
 }
 if(window.shoreNotes){
  const entries=all('.resource-card'),back=()=>link('#pick-help',t('↑ Back to choices','↑ Volver a las opciones'));
  for(const entry of entries){
   const [key,,n]=entry.id.split('-'),parts=window.shoreNotes[key]?.[+n-1]?.split('|');
   if(!parts)continue;
   const summary=$('.resource-disclosure>summary',entry),note=el('span','sh-note'),scan=$('.card-scan',summary);
   const lines=scan?[scan.textContent,parts[es?1:0]]:parts.slice(es?2:0,es?4:2);
   if(es){
    for(const chip of all('.chip',summary)){
     const clean=chip.textContent.replace('El tiempo en Scarborough','Scarborough / Toronto').replace('Todas las edades 18','Menores de 18 años').replace('Aplicar a las 16','Solicitar a los 16 años').replace('Norte de York','North York');
     if(clean!==chip.textContent)chip.textContent=clean;
    }
   }
   scan?.remove();
   lines.forEach((line,i)=>{
    const panel=el('span');panel.append(el('strong','',i?t('First step','Primer paso'):t('What it covers','Qué ofrece')),d.createTextNode(line));note.append(panel);
   });
   summary.append(note);$('.resource-body',entry)?.append(back());
  }
  for(const h of all('.source-content h3[id*="-group-"]'))h.after(back());
  filter(t('Filter these listings','Filtrar estas opciones'),entries.map(e=>[e]),$('.source-content'));
 }
 if(page==='faq'||page==='glossary'){
  const faq=page==='faq',nodes=all(faq?'#faq details':'#glossary dt');
  if(nodes.length)filter(faq?t('Find a question','Buscar una pregunta'):t('Look up a term','Buscar un término'),nodes.map(n=>faq?[n]:[n,n.nextElementSibling]),faq?nodes[0]:nodes[0].parentElement);
 }
 if(page==='checklist'){
  const marks=all('#checklist .chk'),bar=el('div','sh-bar'),progress=el('progress'),status=el('span');
  progress.max=marks.length;progress.setAttribute('aria-label',t('Tasks marked','Tareas marcadas'));status.setAttribute('role','status');bar.append(status,progress);$('#checklist h2').after(bar);
  function count(){progress.value=marks.filter(n=>n.checked).length;status.textContent=progress.value+' / '+marks.length+t(' marked',' marcadas')}
  main.addEventListener('change',count);main.addEventListener('click',()=>queueMicrotask(count));window.addEventListener('pageshow',count);count();
 }
 if(page==='search'){
  const input=$('#portal-search'),list=$('#search-list');
  const extras=[
   ['timer.html#now-next',alarm,'alarma alarm rutina visual transition cambio'],
   [...cards,'communication help comunicar apuntar express needs pedir'],
   [...first,'first then empezar before now next antes después'],
   [...schedule,'routine checklist morning bedtime rutina noche mañana'],
   ['tools-guide.html#q10',t('Sensory overload or big feelings','Sobrecarga sensorial o emociones intensas'),'sensory noise sensory overload ruido calma'],
   ['tools-guide.html#q4',t('Waiting and changing activities','Esperar y cambiar de actividad'),'switch wait transitions esperar cambiar'],
   ['tools-guide.html#q1',t('Preparing for something new','Prepararse para algo nuevo'),'new school haircut dentist peluquería dentista'],
   ['asd-tools.html#p234-start',t('Make a social story','Crear una historia social'),'stories maker pictures historia social crear'],
   ['tools-guide.html#q-repair',t('Reconnect after a conflict','Volver a conectar tras un conflicto'),'argument repair conflicto disculpa']
  ];
  for(const [url,name,keys]of extras.reverse()){
   const a=link(url,name);a.dataset.keywords=keys;a.className='';list.prepend(a)
  }
  const actions=el('div','sh-options');
  for(const word of t(['Sensory','Timer','Funding','School','Clear'],['Sensorial','Temporizador','Ayuda','Escuela','Borrar'])){
   const b=el('button','sh-link',word);b.type='button';b.onclick=()=>{input.value=word===t('Clear','Borrar')?'':word;input.dispatchEvent(new Event('input'));input.focus()};actions.append(b)
  }
  input.after(actions);input.dispatchEvent(new Event('input'))
 }
 if(page==='full-guide')$('.home-paths')?.before(group(home,cards,first,['timer.html#now-next',alarm]));
 if(tool&&!['tools-guide','asd-tools'].includes(page)){
  const paths={
   'behaviour-guide':['#p234-observe',t('Look back together','Repasar juntos')],
   'social-skills':['#p234-social',t('Practise a situation','Practicar una situación')],
   'first-then':['#boards',t('Use the board','Usar el tablero')],
   'cards':['#cards',t('Show a card','Mostrar una tarjeta')],
   'schedule':['#scheds',t('Choose a routine','Elegir una rutina')],
   'reward-charts':['#charts',t('Choose a skill','Elegir una habilidad')],
   'screen-time':['#plan',t('Make an ending plan','Planificar el final')],
   'timer':['#timer',t('Single countdown','Cuenta regresiva sencilla')]
  };
  if(paths[page]){
   const line=group(paths[page],home);line.classList.add('sh-direct');

   main.prepend(line);
  }
 }

 }
 render();
 if(menu)menu.addEventListener('change',()=>{
  const old=$('.sh-hero');
  if(old){
   const title=$('h1',old),lead=$('.lead',old);
   if(title)old.before(title);
   if(lead)old.before(lead);
   old.remove();
  }
  all('.sh-direct,.sh-toolbox,.fp-home-return,main>.rt-entry,#boards>.rt-entry,#scheds>.rt-entry,main>.sh-options').forEach(n=>n.remove());
  d.body.classList.remove('shore');render();
 });
})();
