/* Private, in-page practice. No names, answers or notes are sent or stored. */
(() => {
  'use strict';
  const root = document.querySelector('#find');
  const menu = document.querySelector('#lang');
  const lessons = JSON.parse(document.getElementById('coaching-text').textContent);
  const make = (tag, cls='', value) => {
    const n = document.createElement(tag);
    if(cls) n.className = cls;
    if(value !== undefined) n.textContent = value;
    return n;
  };
  const add = (host,...nodes) => { host.append(...nodes); return host; };
  const btn = (label, fn, cls='') => {
    const b=make('button', cls, label);
    b.type='button'; b.addEventListener('click',fn); return b;
  };
  const tr = lang => window.familyLocale.t;
  const group = (...nodes) => add(make('div','pc-row'),...nodes);
  const live = () => {
    const box=make('div','pc-status');
    box.setAttribute('role','status');return box;
  };
  const icon = glyph => {
    const s=make('span','pc-symbol',glyph);window.familySymbols?.put(s,window.familySymbols.key(glyph));
    s.setAttribute('aria-hidden','true');return s;
  };
  const cache = new Map();
  let current, dialog;
  const paper = make('div','pc-page');
  paper.setAttribute('aria-hidden','true');
  document.body.append(paper);

  function present(t,title,draw) {
    if(dialog)dialog.close();
    const d=make('dialog','pc-modal');
    dialog=d;
    const b=btn(t('Close','Cerrar'),()=>d.close());
    const content=make('div','pc-stage');
    add(d,add(make('div','pc-top'),make('strong','',title),b),content);
    d.setAttribute('aria-label',title);
    d.addEventListener('close',()=>{d.remove(); if(d===dialog)dialog=null},{once:true});
    draw(content);document.body.append(d);d.showModal();b.focus();
  }
  const privacy=t=>make('div','pc-private',t('Edits last until you reload or leave this page.','Los cambios duran hasta que actualice o salga de esta página.'));
  function choices(m) {
    const {t,id,box,data}=m;
    const options=id==='q10'?
      [['🔇',t('Less noise','Menos ruido')],['⏸',t('A break','Descanso')],['↔',t('I need space','Necesito espacio')],['🪑',t('Stay near me','Quédate cerca')]]:
      [['🙋',t('Help','Ayuda')],['⏸',t('Break','Descanso')],['👍',t('Yes','Sí')],['👎','No'],['🚽',t('Toilet','Baño')],['💧',t('Drink','Agua')]];
    const grid=make('div','pc-options');
    for(const [glyph,label] of options){
      const b=btn('',()=>present(t,data.tool,view=>{
        add(view,icon(glyph),make('strong','pc-big',label));
      }));
      grid.append(add(b,icon(glyph),make('span','',label)));
    }
    box.append(grid);
  }
  function timer(m) {
    const {box,t}=m;
    let total=300, remaining=300, deadline=0, job=0;
    const dial=make('div','pc-dial');
    dial.setAttribute('aria-hidden','true');
    const clock=make('output','pc-clock');
    clock.setAttribute('role','timer');clock.setAttribute('aria-live','off');
    const note=live();
    let large;
    function expand(){
      if(!custom.commit())return;
      present(t,m.data.tool,view=>{
        const dialCopy=dial.cloneNode(),digits=clock.cloneNode(),toggle=btn('',()=>start.click(),'pc-primary');
        const status=live();
        add(view,dialCopy,digits,group(toggle,btn(t('Reset','Reiniciar'),()=>set(total))),status);
        large={dialCopy,digits,toggle,status};
        dialog.addEventListener('close',()=>{large=null},{once:true});
        draw();
      });
    }
    const start=btn('',()=>{
      if(job){pause();return}
      if(!custom.commit())return;
      if(!remaining)remaining=total;
      note.textContent='';
      deadline=Date.now()+remaining*1000;
      job=setInterval(tick,200);draw();
    },'pc-primary');
    const reset=btn(t('Reset','Reiniciar'),()=>set(total));
    const custom=window.familyDuration.picker(set,()=>total);
    const presets=[1,2,5,10].map(n=>btn(n+' min',()=>{custom.hide();set(n*60)}));
    function draw(){
      const n=Math.ceil(remaining);
      const digits=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
      if(clock.textContent!==digits)clock.textContent=digits;
      dial.style.setProperty('--left',360*remaining/total+'deg');
      const name=job?t('Pause','Pausar'):remaining>0&&remaining<total?t('Resume','Continuar'):t('Start','Iniciar');
      if(start.textContent!==name)start.textContent=name;
      if(large){
        large.dialCopy.style.setProperty('--left',360*remaining/total+'deg');
        if(large.digits.textContent!==digits)large.digits.textContent=digits;
        if(large.toggle.textContent!==name)large.toggle.textContent=name;
        if(large.status.textContent!==note.textContent)large.status.textContent=note.textContent;
      }
    }
    function tick(){
      remaining=Math.max(0,Math.min(total,(deadline-Date.now())/1000));
      if(!remaining){clearInterval(job); job=0;note.textContent=t('Time is up. Offer help with the change.','Se acabó el tiempo. Ofrezca ayuda con el cambio.')}
      draw();
    }
    function pause(){
      if(!job)return;
      tick(); clearInterval(job);job=0;draw();
    }
    function set(seconds){
      clearInterval(job);job=0;total=remaining=seconds;
      presets.forEach((b,i)=>b.setAttribute('aria-pressed',String([1,2,5,10][i]*60===total)));
      note.textContent='';draw();
    }
    m.pause=pause;
    box.append(dial,clock,group(start,reset),group(...presets),custom.root,btn(t('Enlarge timer','Ampliar temporizador'),expand,'pc-expand'),note);
    set(total);
  }
  function checklist(m,steps){
    const {t,box}=m;
    const status=live();
    const list=make('div','pc-list');
    const checks=[];
    const update=()=>{
      const n=checks.filter(c=>c.checked).length;
      status.textContent=n===checks.length?t('All steps marked.','Todos los pasos marcados.'):n+t(' of ',' de ')+checks.length;
    };
    for(const step of steps){
      const check=make('input');check.type='checkbox';check.addEventListener('change',update);
      checks.push(check);
      list.append(add(make('label','pc-check'),check,make('span','',step)));
    }
    box.append(list,group(status,btn(t('Start over','Empezar de nuevo'),()=>{checks.forEach(c=>c.checked=false);update()})));
    update();
  }
  function rolePlay(m){
    const {box,t}=m;
    const scripts=[
      [t('Join in','Participar'),t('Can I build with you?','¿Puedo construir contigo?'),t('Yes. Would you like a block?','Sí. ¿Quieres un bloque?')],
      [t('Take turns','Turnarse'),t('Can I have a turn after you?','¿Me toca después de ti?'),t('Yes. I’ll pass it to you when I finish.','Sí. Te lo paso cuando termine.')],
      [t('Ask for space','Pedir espacio'),t('I need some space.','Necesito espacio.'),t('OK. I’ll move back.','De acuerdo. Me alejo un poco.')],
      [t('Hear “no”','Escuchar un «no»'),t('Would you like to play?','¿Quieres jugar?'),t('No, thank you. I want to read.','No, gracias. Quiero leer.')]];
    let selected=0,swap=false;
    const parts=make('div','pc-dialogue');parts.setAttribute('aria-live','polite');
    const labels=[t('My part','Mi parte'),t('Other part','Otra parte')];
    const buttons=scripts.map(([name],i)=>btn(name,()=>{selected=i;render()}));
    function render(){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
      parts.replaceChildren(...[0,1].map(i=>add(make('div','pc-part'),make('strong','',labels[swap?1-i:i]),make('div','',scripts[selected][i+1]))));
    }
    render();box.append(group(...buttons),parts,btn(t('Swap parts','Cambiar de papel'),()=>{swap=!swap;render()}));
  }

  // Each preset keeps its own working draft, even after switching languages.
  function planner(m,labels,plans,mode){
    const {t,box,data}=m;
    let key=0;
    const symbols={
      q2:[['👟','👟'],['📖','❓'],['🚗','📦']],
      q3:[['👕','🪥','🎒'],['👟','🎒','🛋️'],['🌙','🪥','📖']]
    }[m.id];
    const pictures=['','👟','📖','❓','🚗','📦','👕','🪥','🎒','🛋️','🌙','🚽','🧼','🧥','🚌','🛝','🎵','🧩','💧','✏️','🤝','🌳'];
    const names=t(
      ['No picture','Shoe','Book','Question','Car','Box','Shirt','Toothbrush','Bag','Rest','Bedtime','Toilet','Soap','Coat','Bus','Playground','Music','Puzzle','Drink','Pencil','Help','Outside'],
      ['Sin imagen','Zapato','Libro','Pregunta','Coche','Caja','Camiseta','Cepillo','Mochila','Descanso','Dormir','Baño','Jabón','Abrigo','Autobús','Parque','Música','Rompecabezas','Agua','Lápiz','Ayuda','Salir']);
    for(const [glyph,,en,sp] of window.familySymbols.devices){
      if(!pictures.includes(glyph)){pictures.push(glyph);names.push(t(en,sp))}
    }
    const state=plans.map((row,j)=>row.slice(1).map((value,i)=>({value,picture:symbols?.[j][i]||'',done:false})));
    if(symbols)m.activeSteps=()=>state[key];
    const switches=plans.map(([name],index)=>btn(name,()=>{key=index;paint()}));
    const fields=make('div','pc-fields');
    const status=live();
    function update(){
      if(mode==='check'){
        const count=state[key].filter(item=>item.done).length;
        status.textContent=count+t(' of ',' de ')+labels.length+t(' steps marked',' pasos marcados');
      }
    }
    function paint(){
      fields.replaceChildren();
      switches.forEach((b,i)=>b.setAttribute('aria-pressed',String(key===i)));
      state[key].forEach((item,i)=>{
        const row=make('div','pc-field');
        if(mode==='check'){
          const check=make('input');check.type='checkbox';check.checked=item.done;
          check.setAttribute('aria-label',t('Mark step ','Marcar paso ')+(i+1));
          check.onchange=()=>{item.done=check.checked;update()};
          row.append(check);
        }
        const input=make(mode==='story'||mode==='notes'?'textarea':'input');
        if(input.tagName==='TEXTAREA')input.rows=2;
        else input.type='text';
        input.dir='auto';input.autocomplete='off';input.maxLength=mode==='notes'?220:120;
        input.value=item.value;
        input.oninput=()=>{item.value=input.value};
        let photoGroup;
        if(symbols){
          const visual=make('div','pc-image');
          const display=icon(item.picture||'＋');
          const select=make('select');
          select.setAttribute('aria-label',t('Picture for ','Imagen para ')+labels[i]);
          for(let j=0;j<pictures.length;j++)select.add(new Option(pictures[j]+' '+names[j],pictures[j]));
          select.value=item.picture;
          function photoTools(){
            photoGroup?.remove();
            photoGroup=window.stepPhotos.controls(labels[i],!!item.photo,src=>{
             item.photo=src;item.picture=select.value='';display.textContent='＋';delete display.dataset.acSymbol;
             window.stepPhotos.render(display,src,item.value)
            });
            window.stepPhotos.render(display,item.photo,item.value)
          }
          photoTools();
          select.onchange=()=>{if(item.photo){item.photo='';photoTools();row.append(photoGroup)}item.picture=select.value;display.textContent=item.picture||'＋';window.familySymbols?.put(display,window.familySymbols.key(item.picture))};
          row.append(add(visual,display,select));
        }
        const label=add(make('label'),make('span','',labels[i]),input);
        row.append(label);if(photoGroup)row.append(photoGroup);fields.append(row);
      });
      update();
    }
    function show(){
      if(window.stepPhotos.busy(fields))return;
      const steps=state[key].map((item,i)=>[labels[i],item.value.trim(),item.done,item.picture,i,item.photo]).filter(s=>s[1]||s[3]||s[5]);
      if(!steps.length){status.textContent=t('Add a few words first.','Escriba unas palabras primero.');fields.querySelector('input[type="text"],textarea')?.focus();return}
      present(t,data.tool,view=>{
        if(mode==='story'){
          let i=0;
          const icons=[['💇','✂️','✋'],['🏥','🪑','🙋'],['🏫','👋','💬']][key];
          const picture=icon(''),line=make('strong','pc-story'),page=make('span');
          const prev=btn(t('Back','Atrás'),()=>{i--;draw()});
          const next=btn(t('Next','Siguiente'),()=>{i++;draw()},'pc-primary');
          const draw=()=>{
            line.textContent=steps[i][1];line.dir='auto';
            picture.textContent=icons[labels.indexOf(steps[i][0])];window.familySymbols?.put(picture,window.familySymbols.key(picture.textContent));
            page.textContent=(i+1)+' / '+steps.length;
            prev.disabled=i===0;next.disabled=i===steps.length-1;
          };
          line.setAttribute('aria-live','polite');
          add(view,picture,line,group(prev,page,next));draw();
        }else{
          const checkable=mode==='check'&&!!symbols;
          if(checkable){
            view.classList.add('pc-child-list');
            view.append(make('p','pc-tap',t('Tap a step when you finish it. Tap again to undo.','Toca un paso cuando termines. Toca de nuevo para deshacer.')))
          }
          for(const [label,value,done,picture,idx,photo] of steps){
            const large=make('strong','',value);large.dir='auto';
            const caption=make('span','',(done?'✓ ':'')+label);
            const panel=add(make(checkable?'button':'div','pc-panel'),caption);
            if(checkable){
              const check=fields.children[idx].querySelector('input[type=checkbox]');
              panel.type='button';panel.setAttribute('aria-pressed',String(check.checked));
              panel.onclick=()=>{
                check.click();panel.setAttribute('aria-pressed',String(check.checked));
                caption.textContent=(check.checked?'✓ ':'')+label
              }
            }
            if(photo){
              const pic=icon('');pic.removeAttribute('aria-hidden');window.stepPhotos.render(pic,photo,value||label);panel.append(pic);
            }else if(picture){
              const pic=icon(picture);
              pic.removeAttribute('aria-hidden');pic.setAttribute('role','img');
              pic.setAttribute('aria-label',names[pictures.indexOf(picture)]);
              panel.append(pic);
            }
            add(view,add(panel,large));
          }
        }
      });
    }
    paint();
    if(plans.length>1)box.append(group(...switches));
    box.append(fields);
    const act=group(btn(mode==='story'?t('Read together','Leer juntos'):mode==='notes'?t('Review notes','Revisar notas'):symbols?t('Child view','Modo infantil'):t('Show plan','Mostrar plan'),show,'pc-primary'));
    if(mode==='check')act.append(btn(t('Untick all','Desmarcar todo'),()=>{state[key].forEach(v=>v.done=false);paint()}));
    if(mode==='notes')act.append(btn(t('Clear notes','Borrar notas'),()=>{
      if(state[key].some(f=>f.value)&&confirm(t('Clear these notes?','¿Borrar estas notas?'))){state[key].forEach(v=>v.value='');paint();status.textContent=''}
    }));
    box.append(act,status,privacy(t));
    if(symbols)box.append(make('p','pc-hint',window.stepPhotos.note()));
  }
  function tools(m){
    const {id,t}=m;
    switch(id){
      case 'q10':case 'q6':return choices(m);
      case 'q4':return timer(m);
      case 'q8':return rolePlay(m);
      case 'q-repair':return checklist(m,t([
        'Pause until I can speak calmly.','Name what I did and apologise.','Listen or give space.','Say what I will change.','Offer time together without pressure.'
      ],['Esperar a poder hablar con calma.','Decir qué hice y disculparme.','Escuchar o dar espacio.','Explicar qué cambiaré.','Ofrecer tiempo juntos sin presionar.']));
      case 'q3':return planner(m,[1,2,3].map(i=>t('Step ','Paso ')+i),t([
        ['Morning','Get dressed','Brush teeth','Pick up bag'],['After school','Shoes off','Bag down','Rest'],['Bedtime','Pyjamas','Brush teeth','Read together']
      ],[['Mañana','Vestirse','Cepillarse los dientes','Coger la mochila'],['Después de clase','Quitarse los zapatos','Dejar la mochila','Descansar'],['Noche','Ponerse el pijama','Cepillarse los dientes','Leer juntos']]),'check');
      case 'q2':return planner(m,t(['First','Then'],['Primero','Después']),t([
        ['Shoes','Find one shoe','Find the other together'],['Homework','Open the book','Choose one question'],['Tidy up','Find the cars','Put them in the box']
      ],[['Zapatos','Buscar un zapato','Buscar el otro juntos'],['Tarea','Abrir el libro','Elegir una pregunta'],['Ordenar','Buscar los coches','Guardarlos en la caja']]),'plan');
      case 'q9':return planner(m,t(['Just before','What I saw or heard','What helped','Try next time'],['Justo antes','Qué vi u oí','Qué ayudó','Qué probar la próxima vez']),[['','','','','']],'notes');
      case 'q-past':return planner(m,t(['What happened then','What is happening now','What might help next'],['Qué pasó entonces','Qué pasa ahora','Qué podría ayudar después']),[['','','','']],'notes');
      case 'q1':return planner(m,t(['Where I’m going','What might happen','How I can ask for help'],['Adónde voy','Qué podría pasar','Cómo puedo pedir ayuda']),t([
        ['Haircut','I am going for a haircut.','I may hear the scissors near my ears.','I can raise my hand to ask for a pause.'],
        ['Clinic','I am going to the clinic.','I may sit in the waiting room.','I can show my Help card.'],
        ['School','I am going to my new school.','A teacher might meet us at the door.','I can ask who will show me my classroom.']
      ],[['Peluquería','Voy a cortarme el pelo.','Quizá oiga las tijeras cerca de las orejas.','Puedo levantar la mano para pedir una pausa.'],
        ['Consulta','Voy a la clínica.','Puede que me siente en la sala de espera.','Puedo mostrar mi tarjeta de Ayuda.'],
        ['Escuela','Voy a mi nueva escuela.','Tal vez un docente nos reciba en la puerta.','Puedo preguntar quién me mostrará mi aula.']]),'story');
      case 'q5':return planner(m,t(['When to stop','Before switching','Next activity'],['Cuándo parar','Antes del cambio','Actividad siguiente']),t([
        ['Video','End of this episode','Stop autoplay','Choose a book'],['Game','End of this round','Save and say goodbye','Walk the dog'],['Drawing','Finish this shape','Save the drawing','Get paper and crayons']
      ],[['Vídeo','Al terminar el episodio','Desactivar la reproducción automática','Elegir un libro'],['Juego','Al terminar esta ronda','Guardar y despedirse','Pasear al perro'],['Dibujo','Al terminar esta figura','Guardar el dibujo','Sacar papel y lápices']]),'plan');
      case 'q7':return planner(m,t(['I show','We try','I notice'],['Muestro','Probamos','Reconozco']),t([
        ['Coat','Line up the zip','Pull it up a little','You kept the zip steady.'],['Water','Tilt a small jug','Pour a little','You stopped before the rim.'],['Bag','Find the pocket','Slide in a book','You held the pocket open.']
      ],[['Abrigo','Alinear la cremallera','Subirla un poco','La mantuviste firme.'],['Agua','Inclinar una jarra pequeña','Servir un poco','Paraste antes del borde.'],['Mochila','Encontrar el bolsillo','Guardar un libro','Mantuviste el bolsillo abierto.']]),'check');
    }
  }
  function examples(title,rows){
    const section=add(make('div','pc-block'),make('h4','',title));
    for(const [label,text] of rows)
      section.append(add(make('div','pc-pair'),make('strong','',label),make('div','',text)));
    return section;
  }
  function copy(d,t){
    const list=make('ol','pc-steps');
    for(const step of d.steps)list.append(make('li','',step));
    return [
      add(make('div','pc-start'),make('h3','',d.title),make('p','pc-why',d.why),
        make('h4','',t('What to try','Qué puede hacer')),list,
        add(make('div','pc-say'),make('strong','',t('You could say','Podría decir')),make('p','',t('“','«')+d.say+t('”','»')))),
      examples(t('Everyday examples','Ejemplos cotidianos'),d.examples),
      examples(t('If it’s still hard','Si todavía cuesta'),d.tips)
    ];
  }
  function printable({data:d,t,activeSteps}){
    const lines=add(make('div','pc-write'),...d.paper.map(s=>make('span','',s)));
    const active=activeSteps?.();
    if(active?.some(x=>x.photo)){
     lines.className='pc-custom-sheet';lines.replaceChildren();
     active.forEach((item,i)=>{
      const line=make('div','pc-photo-line');
      line.append(make('strong','',String(i+1)));
      if(item.photo){const mark=make('span');window.stepPhotos.render(mark,item.photo,item.value);line.append(mark)}
      else if(item.picture)line.append(icon(item.picture));
      line.append(make('span','',item.value));lines.append(line)
     })
    }
    paper.replaceChildren(make('div','pc-caption',t('TORONTO   /   PARENT SKILLS','TORONTO   /   HABILIDADES PARA FAMILIAS')),
      make('div','pc-topic',d.topic),...copy(d,t),make('h4','',d.tool),lines,make('h4','',d.prompt),make('div','pc-line'));
  }
  function build(id,lang){
    const t=tr(lang),data=lessons[lang][id];
    const box=make('div','pc-tool');
    const label=make('h4','',data.tool);label.id='practice-'+id+'-'+lang;
    box.setAttribute('role','group');box.setAttribute('aria-labelledby',label.id);
    box.append(label,make('p','pc-hint',data.hint));
    const m={t,data,box,id,lang};
    const [start,ex,tips]=copy(data,t);
    tools(m);
    if(window.familyRoutine&&['q2','q3','q4','q5'].includes(id)){
      const steps=()=>m.activeSteps().map(item=>[item.picture,item.value,2,0,item.photo]);
      const use=['q2','q3'].includes(id);
      const open=window.familyRoutine.entry(use?steps:null,id==='q5'?4:undefined);
      open.addEventListener('click',()=>m.pause?.());
      box.append(open);
      if(use&&window.stepPlans)box.append(window.stepPlans.launch(id==='q3'?1:0));
    }
    m.panel=add(make('div','pc-coach'),add(make('div','pc-split'),start,box),ex,tips);
    return m;
  }
  const back=root.querySelector('.hs-all');
  const print=btn('',()=>{if(current)printable(current);window.print()},'pc-print');
  const bundle=make('a','pc-bundle');
  bundle.target='_blank';bundle.rel='noopener';
  root.append(bundle);
  back.after(print);
  const glyph='<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6zM17 10.5h2"/></svg>';
  function sync(){
    const lang=menu.value||'en',t=tr(lang);
    const lesson=root.querySelector('.hs-skill[open]');
    const id=lesson?.id;
    if(!Object.hasOwn(lessons,lang))lessons[lang]=window.familyLocale.local(lessons.en,lang);
    const enabled=!!lessons[lang];
    const use=enabled && !!lessons[lang][id];
    if(dialog)dialog.close();
    bundle.hidden=!enabled||!window.familyLocale.original();
    if(enabled){
      bundle.href='parent-skills-'+(lang==='es'?'es':'en')+'.pdf';
      bundle.innerHTML=glyph;
      bundle.append(make('span','',t('All 12 parent skill sheets (PDF)','Las 12 fichas para familias (PDF)')));
    }
    print.hidden=!use;
    document.body.classList.toggle('pc-current',use);
    if(current && use && current.lang===lang && current.id===id)return;
    if(current){
      current.pause?.();
      const old=document.getElementById(current.id);
      old.classList.remove('pc-open');
      const link=current.box.querySelector('a.asd-r4-primary');
      link.querySelector('.pc-detail')?.remove();
      if(link.dataset.originalHash){
        link.setAttribute('href',link.getAttribute('href').split('#')[0]+link.dataset.originalHash);
        delete link.dataset.originalHash;
      }
      link.removeAttribute('aria-describedby');
      old.querySelector('.hs-why').before(link);
      current.panel.remove();
      current=null;
      paper.replaceChildren();
    }
    if(!use)return;
    const key=lang+id;
    if(!cache.has(key))cache.set(key,build(id,lang));
    current=cache.get(key);
    print.innerHTML=glyph;
    print.append(make('span','',t('Print skill sheet','Imprimir ficha')));
    lesson.classList.add('pc-open');
    const link=lesson.querySelector('.asd-r4-primary');
    if(id==='q6'||id==='q9'){
      link.dataset.originalHash=link.hash;
      link.setAttribute('href',link.getAttribute('href').split('#')[0]+(id==='q6'?'#cards':'#abc'));
    }
    link.prepend(make('span','pc-detail',current.data.more));
    current.box.append(link);
    lesson.append(current.panel);window.familyDuration.refresh();
    printable(current);
  }
  menu.addEventListener('change',sync);
  window.addEventListener('home-situation',sync);
  window.addEventListener('pagehide',()=>current?.pause?.());
  window.addEventListener('beforeprint',()=>{current?.pause?.();if(current)printable(current)});
  sync();
})();
