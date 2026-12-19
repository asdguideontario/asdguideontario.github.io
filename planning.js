/* Age checklist and service finder for the Toronto guide. The full directory,
   translations, return paths and program sources stay in the original HTML. */
(()=>{
 'use strict';
 const d=document, q=(sel,root=d)=>root.querySelector(sel), all=(sel,root=d)=>[...root.querySelectorAll(sel)];
 const lang=window.familyLocale.lang(), es=lang==='es', T=window.familyLocale.t;
 const plan=q('#pick-help'), directory=q('#ahead'), filter=q('.sh-filter'), field=q('#sh-search');
 const cards=all('#ahead .resource-card'), timeline=q('ol.timeline'), title=q('#af-heading');
 if(!plan||!directory||!field||!timeline||!title||cards.length!==13)return;
 const make=(tag,cls='',text='')=>{const e=d.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
 const btn=(cls,text,handler)=>{const b=make('button',cls,text);b.type='button';b.onclick=handler;return b};
 const link=(cls,text,url)=>{const a=make('a',cls,text);a.href=url;return a};
 const group=(cls,...nodes)=>{const e=make('div',cls);e.append(...nodes);return e};
 const paths={
  list:'M9 6h12M9 12h12M9 18h12M2 5l1.4 1.5L6 3.8M2 11l1.4 1.5L6 9.8M2 17l1.4 1.5L6 15.8',
  search:'M17.2 10a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 1 1 14.4 0ZM15.3 15.3 21 21',
  print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
  go:'M6 18 18 6M6 6h12v12',
  copy:'M4 15H2.8V3H15v2M8 8h13v13H8Z',
  school:'M2 8 12 3l10 5-10 5zM6 10v6q6 5 12 0v-6M22 8v8',
  folder:'M2 8V5h7l3 3h10v12H2ZM2 11h20M12 14v4M10 16h4',
  wallet:'M19 8V4L4 7Q2 7.5 2 10v8q0 2 2 2h17V8H4M21 12h-5a2 2 0 0 0 0 4h5',
  adult:'M12 21 3 12Q0 7 5 4q4-2 7 2 3-4 7-2 5 3 2 8ZM4 12h5l1-3 3 6 2-3h5',
  week:'M3 6h18v15H3zM7 3v5M17 3v5M3 11h18M8 16l3 2.5 5-5'
 };
 function icon(key){
  const svg=d.createElementNS('http://www.w3.org/2000/svg','svg'),p=d.createElementNS(svg.namespaceURI,'path');
  for(const [k,v] of Object.entries({viewBox:'0 0 24 24','aria-hidden':'true',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round',width:'22',height:'22'}))svg.setAttribute(k,v);
  p.setAttribute('d',paths[key]);svg.append(p);return svg
 }
 // Use the same published links as the directory, including its phone numbers.
 const sources=[
  ['/odsp','Apply for ODSP','Solicitar el ODSP'],
  ['/eligibility.html','Check benefit eligibility','Consultar los requisitos'],
  ['/get-coverage-prescription-drugs','Check drug coverage','Consultar la cobertura de medicamentos'],
  ['/get-help-high-prescription-drug-costs','Trillium drug costs','Costos de medicamentos con Trillium'],
  ['/how-to-access-services','How to apply to DSO','Cómo solicitar servicios de DSO'],
  ['/passport-program-adults','Passport funding','Fondos de Passport'],
  ['tel:','Call Geneva Centre','Llamar al Geneva Centre'],
  ['#week','See a sample week','Ver una semana de ejemplo'],
  ['/inclusive-education','Find college programs','Buscar programas de educación superior'],
  ['osap.gov.on.ca','Check bursary eligibility','Consultar los requisitos de la beca'],
  ['eligibility-for-rent','Check housing eligibility','Consultar los requisitos de vivienda'],
  ['publications.gov.on.ca','Power of attorney kit (PDF)','Guía sobre poderes legales (PDF)'],
  ['registered-disability-savings','Disability savings plans','Planes de ahorro por discapacidad']
 ];
 function action(num,cls='pl-go'){
  const [key,en,sp]=sources[num-1],label=T(en,sp);
  if(key[0]==='#')return link(cls,label,key);
  const original=all('.resource-body a',cards[num-1]).find(a=>a.getAttribute('href')?.includes(key));
  if(!original)return link(cls,T('Read details','Ver detalles'),'#'+cards[num-1].id);
  const a=link(cls,label,original.getAttribute('href'));
  if(original.protocol==='https:'){
   a.target='_blank';a.rel='noopener noreferrer';a.append(icon('go'));
   a.setAttribute('aria-label',label+T(' (opens in a new tab)',' (se abre en otra pestaña)'))
  }
  return a
 }
 d.body.classList.add('pl-ready');
 q('.sh-hero p').textContent=T('Choose one step together. If a date has passed, you can still ask for help now.','Elijan juntos un paso. Si ya pasó una fecha, aún pueden pedir ayuda.');
 plan.classList.replace('af-panel','pl-plan');
 q('.af-list',plan).remove();
 title.removeAttribute('data-label');
 title.textContent=T('What to do and when','Qué hacer y cuándo');
 const nav=make('nav','pl-nav');
 nav.setAttribute('aria-label',T('On this page','En esta página'));
 const byAge=link('pl-jump',T('Plan by age','Plan por edad'),'#pick-help'),find=link('pl-jump',T('Find a service','Buscar servicios'),'#plan-services');
 byAge.prepend(icon('list'));find.prepend(icon('search'));
 const print=btn('pl-jump pl-print',T('Print plan','Imprimir plan'),()=>{
  d.body.classList.add('pl-printing');
  try{window.print()}finally{if(!window.matchMedia('print').matches)d.body.classList.remove('pl-printing')}
 });
 window.addEventListener('afterprint',()=>d.body.classList.remove('pl-printing'));
 print.prepend(icon('print'));nav.append(byAge,find,print);plan.before(nav);
 const heading=group('pl-heading',title);heading.tabIndex=-1;
 const count=make('span','pl-count'),meter=make('progress');meter.max=5;meter.setAttribute('aria-label',T('Steps completed','Pasos completados'));
 count.setAttribute('role','status');heading.append(group('pl-track',meter,count));plan.append(heading);
 const data=[
  ['school','Around 14','Hacia los 14','Ask the school for a transition meeting','Pida una reunión de transición en la escuela',
   'Choose one goal with your teen. Ask the school to add it to their Individual Education Plan (IEP) and name who will help.',
   'Pregunte qué le gustaría hacer al terminar la escuela. Incluyan una meta y quién le ayudará en su Plan Educativo Individual (IEP).'],
  ['folder','At 16','A los 16','Start the adult services application','Inicie la solicitud de servicios para adultos',
   'Ask Developmental Services Ontario (DSO) which reports to send. They can check eligibility at 16. Services start at 18 or later and may have a wait list.',
   'Developmental Services Ontario (DSO) puede evaluar la elegibilidad a los 16 años. Pregunte qué informes enviar. Los servicios pueden comenzar a partir de los 18. Puede haber una lista de espera.'],
  ['wallet','At 17½','A los 17½','Apply separately for income support','Solicite por separado el apoyo económico',
   'Six months before the 18th birthday, ask about the Ontario Disability Support Program (ODSP). If you have a DSO eligibility letter, keep it handy.',
   'Seis meses antes de cumplir 18 años, pregunten por el Programa de Apoyo a la Discapacidad de Ontario (ODSP). Tengan a mano la carta de elegibilidad de DSO si la tienen.'],
  ['adult','At 18','A los 18','Check which supports will continue','Confirmen qué apoyos continuarán',
   'Ask each provider for an end date and a contact for adult care. Check medication and dental coverage. Ask the young adult who they want involved in decisions.',
   'Pidan a cada proveedor la fecha en que termina el servicio y un contacto para la atención de adultos. Revisen la cobertura de medicamentos y dental. Pregunten a la persona joven a quién quiere incluir en sus decisiones.'],
  ['week','Leaving school','Al salir de la escuela','Plan the first week after school ends','Planifiquen la primera semana sin clases',
   'Confirm the last day with the school. Plan one activity, how to get there and what support would help.',
   'Confirmen el último día con la escuela. Elijan una actividad, cómo llegar y qué apoyo necesitarán.']
 ];
 const school=T('Could we meet to plan for life after school? We’d like to choose one goal together, add it to the IEP and agree on who will help and when we’ll check in.','¿Podemos reunirnos para planificar la vida después de la escuela? Queremos elegir una meta en conjunto, incluirla en el IEP y acordar quién ayudará y cuándo revisaremos el progreso.');
 const example=T('Monday and Wednesday, practise the bus route to the library with a trusted person. Tuesday and Thursday, try a short activity there. Friday, decide together what to keep or change. Leave time for rest each day.','Lunes y miércoles, practiquen la ruta en autobús a la biblioteca con alguien de confianza. Martes y jueves, prueben una actividad breve allí. El viernes, decidan juntos qué mantener o cambiar. Dejen tiempo para descansar cada día.');
 function sample(isSchool){
  const id=isSchool?'school-message':'week';
  const control=make('button','pl-go pl-sample',isSchool?T('Message for school','Mensaje para la escuela'):T('Sample week','Semana de ejemplo'));
  const message=make('p','',isSchool?school:example),notice=make('span','pl-notice');notice.setAttribute('role','status');
  const copy=btn('pl-copy',T('Copy text','Copiar texto'),async()=>{
   try{
    await navigator.clipboard.writeText(message.textContent);
    notice.textContent=T('Copied','Texto copiado')
   }catch{
    const range=d.createRange();range.selectNodeContents(message);const selected=window.getSelection();
    selected.removeAllRanges();selected.addRange(range);
    notice.textContent=T('Text selected. Use Copy on your device.','Texto seleccionado. Use Copiar en su dispositivo.')
   }
  });
  const panel=group('pl-example',message,copy,notice);
  panel.hidden=true;panel.id=id;
  control.type='button';control.setAttribute('aria-controls',id);control.setAttribute('aria-expanded','false');
  const reveal=open=>{panel.hidden=!open;control.setAttribute('aria-expanded',String(open))};
  control.onclick=()=>reveal(panel.hidden);
  copy.prepend(icon('copy'));return [control,panel]
 }
 const storageKey='asd-transition-steps-v1';
 const checks=[],list=make('ol','pl-steps');
 const save=make('span'),reset=btn('pl-clear',T('Clear ticks','Borrar marcas'),()=>{checks.forEach(c=>c.checked=false);update(true)});
 let saved='';
 try{saved=localStorage.getItem(storageKey)||''}catch{}
 const update=changed=>{
  const values=checks.map(c=>Number(c.checked)),n=values.reduce((x,y)=>x+y,0);
  meter.value=n;reset.disabled=!n;
  count.textContent=es?n+' de 5 listos':n+' of 5 done';
  save.textContent=T('Ticks stay in this browser.','Las marcas se guardan en este navegador.');
  if(changed)try{
   if(n)localStorage.setItem(storageKey,values.join(''));else localStorage.removeItem(storageKey)
  }catch{save.textContent=T('Ticks last until you leave this page.','Las marcas se borrarán al salir de esta página.')}
 };
 data.forEach(([key,age,edad,name,nombre,body,texto],i)=>{
  const item=make('li','pl-step'),badge=make('span','pl-age',T(age,edad)),label=make('label','pl-label'),box=make('input');
  badge.prepend(icon(key));badge.id='pl-age-'+i;
  box.type='checkbox';box.checked=saved[i]==='1';box.onchange=()=>update(true);
  const line=make('strong','',T(name,nombre));line.id='pl-name-'+i;
  box.setAttribute('aria-labelledby',badge.id+' '+line.id);checks.push(box);
  label.append(box,line);
  const go=i===0?sample(true):i===4?sample(false):i===3?link('pl-go',T('Check coverage','Revisar la cobertura'),'#ahead-resource-4'):action(i===1?5:1);
  const copy=make('p','pl-info',T(body,texto));
  item.append(badge,group('pl-task',label,copy));
  if(Array.isArray(go))item.append(...go);else item.append(go);
  if(i===1||i===2)item.append(make('span','pl-url',go.href.replace(/^https?:\/\//,'')));
  list.append(item)
 });
 update(false);
 plan.append(list,group('pl-saved',save,reset));
 // Retain the original timeline, the general introduction and its sources.
 const more=make('details','pl-more'),full=make('summary','',T('Full timeline and sources','Cronología completa y fuentes'));
 more.append(full);
 const oldTitle=q('h3#ahead-group-1',directory),oldSummary=q('h2',directory);
 if(oldTitle.nextElementSibling?.matches('a.sh-link'))oldTitle.nextElementSibling.remove();
 oldTitle.remove();oldSummary.remove();heading.id='ahead-group-1';
 const source=timeline.nextElementSibling;
 for(const p of all(':scope > p:not(.topwrap)',directory))more.append(p);
 more.append(timeline,source);plan.append(more);
 // Retain #ahead as a top-of-page destination without duplicating the intro.
 const ahead=make('div');ahead.id='ahead';directory.id='pl-listings';plan.before(ahead);
 // Keep the original resources in document order. Filtering never changes the URL.
 const section=make('section','pl-finder'),label=make('h2','',T('Find a service','Buscar servicios'));
 section.id='plan-services';section.tabIndex=-1;label.id='pl-heading';section.setAttribute('aria-labelledby',label.id);
 filter.before(section);
 const topics=group('pl-topics');topics.setAttribute('role','group');topics.setAttribute('aria-label',T('Filter by topic','Filtrar por tema'));
 const clear=q('button',filter),status=q('[role=status]',filter),filterLabel=q('label',filter);
 filterLabel.textContent=T('Search all services','Buscar en todos los servicios');
 field.placeholder=T('Try DSO, ODSP or housing','Pruebe DSO, ODSP o vivienda');
 field.setAttribute('aria-controls',directory.id);
 const up=link('pl-back',T('Back to my plan','Volver a mi plan'),'#pick-help');
 section.append(group('pl-heading',label,up),filter,topics,status);
 status.className='pl-results';clear.textContent=T('Clear','Borrar');
 const names=T(['All','Income & health','Adult services','School & work','Housing','Decisions & savings'],['Todo','Ingresos y salud','Servicios para adultos','Estudios y trabajo','Vivienda','Decisiones y ahorros']);
 const related=q('.ra-related');if(related)directory.after(related);
 const headings=all('h3[id^=ahead-group-]',directory);
 const groups=[1,1,1,1,2,2,2,3,3,3,4,5,5];
 headings.forEach((h,k)=>{
  if(h.nextElementSibling?.matches('a.sh-link'))h.nextElementSibling.remove();
  h.tabIndex=-1;h.classList.add('pl-topic-title');
  h.append(link('pl-back',T('All topics','Todos los temas'),'#plan-services'))
 });
 const spanishTitles=['Programa de Apoyo a la Discapacidad de Ontario (ODSP)','Prestación por Discapacidad de Canadá','Programa de Medicamentos de Ontario (ODB)','Cobertura de medicamentos, atención dental y visión para adultos jóvenes','Servicios de Desarrollo de Ontario (DSO)','Programa Passport','Geneva Centre — Servicios para adultos','Al terminar la escuela secundaria','CICE — Programas inclusivos de educación superior','Apoyo económico para estudios postsecundarios (BSWD y CSG-PDSE)','Vivienda de alquiler ajustado a los ingresos (RGI) en Toronto','Apoyo para tomar decisiones a los 18 años','Fideicomiso Henson'];
 cards.forEach((card,i)=>{
  const disclosure=q('.resource-disclosure',card),summary=q('summary',disclosure),back=q('.resource-body>.sh-link',card);
  if(es)q('.resource-name',summary).textContent=spanishTitles[i];
  if(back){back.href='#plan-services';back.textContent=T('Back to services','Volver a los servicios')}
  const go=action(i+1);
  card.append(group('pl-links',go));
  if(i===4||i===0)q('.pl-links',card).append(link('pl-back',T('My age checklist','Mi lista por edad'),'#pick-help'));
 });
 const fold=value=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const keywords=cards.map((card,i)=>fold([card.dataset.search,names[groups[i]],q('summary',card).textContent,q('.resource-body',card).textContent].join(' ')));
 const buttons=names.map((name,i)=>{
  const b=btn('pl-topic',name,()=>{field.value='';run(i)});b.setAttribute('aria-controls',directory.id);topics.append(b);return b
 });
 function run(topic=0){
  const words=fold(field.value.trim()).split(/\s+/);let hits=0;
  const shown=new Set();
  cards.forEach((card,i)=>{
   const hit=(!topic||groups[i]===topic)&&words.every(s=>keywords[i].includes(s));
   card.hidden=!hit;if(hit){hits++;shown.add(groups[i])}
  });
  headings.forEach((h,i)=>h.hidden=!shown.has(i+1));
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===topic)));
  status.textContent=hits?(es?hits+' de 13 opciones':hits+' of 13 listings'):T('No results. Try one word or choose a topic below the search box.','Sin resultados. Pruebe una palabra o elija un tema debajo del buscador.');
 }
 field.oninput=()=>run();clear.onclick=()=>{field.value='';run();field.focus()};run();
 function route(){
  const key=location.hash.slice(1),target=d.getElementById(key);
  if(!target)return;
  if((key==='week'||key==='school-message')&&target.hidden)q('[aria-controls="'+key+'"]').click();
  if(target.closest('[hidden]')&&directory.contains(target)){field.value='';run()}
  if(target.classList.contains('resource-card'))q('.resource-disclosure',target).open=true;
  if(key==='week'||key==='school-message'){target.closest('.pl-step').scrollIntoView({block:'start'});q('[aria-controls="'+key+'"]').focus({preventScroll:true})}
  else if(['ahead-group-1','plan-services','ahead'].includes(key))target.scrollIntoView({block:'start'})
 }
 d.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]');if(!a)return;
  if(a.hash==='#plan-services'&&a.closest('.pl-topic-title')){field.value='';run()}
  if(a.hash==='#week'&&q('#week').hidden)q('[aria-controls=week]').click();
  if(a.hash===location.hash)route();
 });
 window.addEventListener('hashchange',route,true);
 let pending=false,previous;
 const state=()=>{
  pending=false;
  const services=section.getBoundingClientRect().top<=nav.getBoundingClientRect().bottom+42;
  if(services===previous)return;
  previous=services;
  for(const [a,on] of [[byAge,!services],[find,services]]){
   if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
  }
 };
 const refresh=()=>{if(!pending){pending=true;requestAnimationFrame(state)}};
 window.addEventListener('scroll',refresh,{passive:true});
 window.addEventListener('resize',refresh);
 byAge.setAttribute('aria-current','location');route();refresh();
})();
