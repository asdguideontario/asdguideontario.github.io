/* On-screen versions of the guides' printable resources. The original tools own
   each family's data. Read the current values on demand, including unsaved edits. */
(() => {
  'use strict';
  const {guide,page}=document.currentScript.dataset;
  const $=(s,scope=document)=>scope.querySelector(s);
  const all=(s,scope=document)=>Array.from(scope.querySelectorAll(s));
  const menu=()=>$('#portal-language,#lang,#qglang');
  const lang=()=>menu()?.value || (menu()?'en':document.documentElement.lang.split('-')[0]);
  const words=window.familyLocale.t;
  const labels={
    en:['Use on screen','Print','Close','On screen or on paper','Printable','Back','Next'],
    es:['Usar en pantalla','Imprimir','Cerrar','En pantalla o en papel','Para imprimir','Volver','Siguiente'],
    fr:['Utiliser à l’écran','Imprimer','Fermer','À l’écran ou sur papier','À imprimer','Retour','Suivant'],
    ko:['화면에서 사용','인쇄','닫기','화면 또는 종이로 사용','인쇄용','이전','다음'],
    ar:['استخدم على الشاشة','طباعة','إغلاق','على الشاشة أو على الورق','قابل للطباعة','رجوع','التالي'],
    bn:['স্ক্রিনে ব্যবহার করুন','প্রিন্ট করুন','বন্ধ করুন','স্ক্রিনে বা কাগজে','প্রিন্টযোগ্য','ফিরুন','পরবর্তী'],
    'zh-CN':['在屏幕上使用','打印','关闭','屏幕或纸张','可打印','返回','下一步'],
    'zh-TW':['在螢幕上使用','列印','關閉','螢幕或紙張','可列印','返回','下一步'],
    gu:['સ્ક્રીન પર વાપરો','પ્રિન્ટ કરો','બંધ કરો','સ્ક્રીન પર કે કાગળ પર','છાપવા માટે','પાછા','આગળ'],
    hi:['स्क्रीन पर इस्तेमाल करें','प्रिंट करें','बंद करें','स्क्रीन या कागज़ पर','प्रिंट करने योग्य','पीछे','आगे'],
    hu:['Használat a képernyőn','Nyomtatás','Bezárás','Képernyőn vagy papíron','Nyomtatható','Vissza','Tovább'],
    ml:['സ്ക്രീനിൽ ഉപയോഗിക്കുക','പ്രിന്റ് ചെയ്യുക','അടയ്‌ക്കുക','സ്ക്രീനിലോ കടലാസിലോ','പ്രിന്റ് ചെയ്യാവുന്നത്','മടങ്ങുക','അടുത്തത്'],
    ne:['स्क्रिनमा प्रयोग गर्नुहोस्','प्रिन्ट गर्नुहोस्','बन्द गर्नुहोस्','स्क्रिन वा कागजमा','प्रिन्ट गर्न मिल्ने','पछाडि','अर्को'],
    fa:['استفاده روی صفحه','چاپ','بستن','روی صفحه یا روی کاغذ','قابل چاپ','بازگشت','بعدی'],
    pa:['ਸਕ੍ਰੀਨ ਉੱਤੇ ਵਰਤੋ','ਪ੍ਰਿੰਟ ਕਰੋ','ਬੰਦ ਕਰੋ','ਸਕ੍ਰੀਨ ਜਾਂ ਕਾਗਜ਼ ਉੱਤੇ','ਛਾਪਣ ਲਈ','ਪਿੱਛੇ','ਅੱਗੇ'],
    pt:['Usar na tela','Imprimir','Fechar','Na tela ou no papel','Para imprimir','Voltar','Avançar'],
    'pt-PT':['Usar no ecrã','Imprimir','Fechar','No ecrã ou em papel','Para imprimir','Voltar','Seguinte'],
    si:['තිරය මත භාවිත කරන්න','මුද්‍රණය කරන්න','වසන්න','තිරය මත හෝ කඩදාසි මත','මුද්‍රණය සඳහා','ආපසු','ඊළඟ'],
    so:['Ku isticmaal shaashadda','Daabac','Xir','Shaashad ama warqad','La daabici karo','Dib','Xiga'],
    tl:['Gamitin sa screen','I-print','Isara','Sa screen o papel','Napi-print','Bumalik','Susunod'],
    ta:['திரையில் பயன்படுத்துக','அச்சிடுக','மூடுக','திரையில் அல்லது காகிதத்தில்','அச்சிடலாம்','பின்செல்','அடுத்து'],
    te:['తెరపై వాడండి','ముద్రించండి','మూసివేయండి','తెరపై లేదా కాగితంపై','ముద్రించవచ్చు','వెనక్కి','తర్వాత'],
    ti:['ኣብ ስክሪን ተጠቐም','ሕተም','ዕጸው','ኣብ ስክሪን ወይ ወረቐት','ንሕትመት','ንድሕሪት','ቀጻሊ'],
    tr:['Ekranda kullan','Yazdır','Kapat','Ekranda veya kâğıtta','Yazdırılabilir','Geri','İleri'],
    uk:['На екрані','Друкувати','Закрити','На екрані або на папері','Для друку','Назад','Далі'],
    ur:['اسکرین پر استعمال کریں','پرنٹ کریں','بند کریں','اسکرین یا کاغذ پر','پرنٹ کے لیے','واپس','اگلا'],
    vi:['Dùng trên màn hình','In','Đóng','Trên màn hình hoặc giấy','Có thể in','Quay lại','Tiếp theo']
  };
  const tr=i=>(labels[lang()]||labels.en)[i];
  const el=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=='')e.textContent=text;return e};
  const icons={
    screen:'M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 17v4m-4 0h8',
    print:'M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11.5h1',
    paper:'M6 3h8l5 5v13H5V3h1m8 0v6h5M8.5 13h7m-7 4h5',
    close:'M6 6l12 12M6 18 18 6',check:'M5 12l4 4L19 6'
  };
  function icon(name){
    const wrap=el('span','fv-icon');
    wrap.setAttribute('aria-hidden','true');
    wrap.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
    return wrap;
  }
  function button(label,fn,kind='',img=''){
    const b=el('button','fv-button '+kind);b.type='button';
    if(img)b.append(icon(img));b.append(el('span','',label));b.addEventListener('click',fn);return b;
  }
  function clone(node){
    const copy=node.cloneNode(true);
    for(const n of [copy,...all('*',copy)]){
      for(const at of n.getAttributeNames())if(/^on|^data-|^(?:id|for|tabindex|aria-labelledby|aria-describedby)$/.test(at))n.removeAttribute(at);
    }
    return copy;
  }
  const clean=t=>t?.textContent.replace(/^[\s📄🖨️📋📝🗓]+/u,'').trim()||'';
  const picture=src=>{const p=el('span','fv-picture');if(src)for(const n of src.childNodes)if(n.nodeType===3||!n.matches('.empty,input,button'))p.append(n.nodeType===3?n.cloneNode(true):clone(n));return p};
  function go(target,focus){
    if(!target)return;
    for(let n=target;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;
    const f=focus||target;
    if(f.tabIndex<0)f.tabIndex=-1;
    f.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  }
  let popup, panel, heading, foot, previous, captured, printRoot;
  // Use the same formatter for print and screen, without starting a print job.
  window.FamilyView={preview(data){
    if(!captured)return false;
    captured.data=data;return true;
  }};
  function rendered(source){
    const sink={}; captured=sink;
    try{ source.click() }finally{ captured=null }
    const box=el('div','fv-content');
    const data=sink.data;
    if(data)box.innerHTML=typeof data==='string'?data:data.rows({size:'L'}).map(r=>r.html).join('');
    for(const n of all('.pv-sc',box))n.remove();
    return box;
  }
  function close(){
    if(!popup?.open)return;
    popup.close();
  }
  function openView(title,printFn){
    if(!popup){
      popup=el('dialog','fv-dialog');popup.setAttribute('aria-labelledby','fv-title');
      const bar=el('div','fv-top');heading=el('h2','fv-heading');heading.id='fv-title';
      const exit=button(tr(2),close,'fv-close','close');
      bar.append(heading,exit);panel=el('div','fv-body');foot=el('div','fv-foot');popup.append(bar,panel,foot);
      document.body.append(popup);
      popup.addEventListener('close',()=>{
        document.documentElement.classList.remove('fv-open');
        if(window.speechSynthesis?.speaking && page==='cards')speechSynthesis.cancel();
        panel.replaceChildren();foot.replaceChildren();previous?.focus({preventScroll:true});
      });
    }
    previous=document.activeElement;heading.textContent=title;
    $('.fv-close span:last-child',popup).textContent=tr(2);
    panel.replaceChildren();foot.replaceChildren();
    if(printFn)foot.append(button(tr(1),()=>{close();printFn()},'','print'));
    popup.showModal();document.documentElement.classList.add('fv-open');panel.scrollTop=0;
    $('.fv-close',popup).focus();
    return panel;
  }
  // Isolate the chosen output, including when the source lives inside closed details.
  function endPrint(){
    document.body.classList.remove('fv-print');printRoot?.remove();printRoot=null;
  }
  function paper(title,contents){
    endPrint();printRoot=el('div','fv-sheet');
    if(title)printRoot.append(el('h1','',title));
    printRoot.append(contents);
    document.body.append(printRoot);document.body.classList.add('fv-print');
    window.print();
  }
  window.addEventListener('afterprint',endPrint);
  function pager(items,paint,initial=0){
    let idx=0;const row=el('div','fv-pages'),count=el('span','fv-count');count.setAttribute('aria-live','polite');
    const back=button(tr(5),()=>draw(idx-1)),next=button(tr(6),()=>draw(idx+1),'fv-solid');
    function draw(i){
      idx=i;back.disabled=i===0;next.disabled=i===items.length-1;
      count.textContent=(i+1)+' / '+items.length;
      panel.replaceChildren();paint(items[i],i);panel.scrollTop=0;
    }
    if(items.length>1){row.append(back,count,next);foot.prepend(row)}
    if(items.length)draw(Math.min(initial,items.length-1));
  }
  const names={
    cards:['Communication cards','Tarjetas de comunicación','Tap a card to enlarge it or hear the words. Print and cut out the cards you tick.','Toque una tarjeta para ampliarla o escucharla. Imprima y recorte las que marque.'],
    first:['First–then boards','Tableros «Primero y después»','Show the board at your child’s pace. Add a silent timer to the first activity if it helps, or print the pictures.','Muestre el tablero al ritmo de su hijo. Si le ayuda, añada un temporizador silencioso a la primera actividad. También puede imprimir las imágenes.'],
    reward:['Reward charts','Tablas de recompensas','Tap a space to add a star or print a chart with cut-out tokens.','Toque una casilla para añadir una estrella o imprima la tabla con fichas recortables.'],
    schedule:['Visual schedules','Horarios visuales','Tick off steps together or print a copy to put on the wall.','Marquen juntos los pasos o impriman una copia para la pared.'],
    maker:['Social story','Historia social','Read together when your child feels calm. Ask what they would change. You can cut out the printed pages to make a booklet.','Lean juntos cuando su hijo esté tranquilo. Pregúntele qué cambiaría. Pueden recortar las páginas impresas para hacer un librito.'],
    outline:['Story outline','Esquema de la historia','Fill in the sentences here or write on a printed copy.','Complete las frases aquí o a mano en una copia impresa.'],
    observe:['A-B-C observation log','Registro de observaciones A-B-C','Write what happened before, during and after. You can also print a blank log.','Anote lo que ocurrió antes, durante y después. También puede imprimir una hoja en blanco.'],
    cheat:['Behaviour support sheet','Guía de apoyo a la conducta','Read the suggestions side by side or print a copy to keep nearby.','Compare las sugerencias o imprima una copia para tenerla a mano.'],
    situations:['Situation cards','Tarjetas de situaciones','Read one example at a time or cut out the cards to practise together.','Lea un ejemplo a la vez o recorte las tarjetas para practicar juntos.'],
    screen:['Screen time plan','Plan de tiempo de pantalla','Check your choices together or put a printed copy near the device.','Revisen juntos el plan o coloquen una copia impresa cerca del dispositivo.'],
    story:['Story about AI','Historia sobre la IA','Read together here or print the story to read away from a screen.','Lean juntos aquí o impriman la historia para leerla sin pantalla.'],
    routine:['Routine chart','Tabla de rutinas','Tick off each step by day or print a weekly chart to fill in by hand.','Marque cada paso por día o imprima una tabla semanal para completarla a mano.'],
    card:['First–then card','Tarjeta «Primero y después»','Show the card to your child or print it to take with you.','Muestre la tarjeta a su hijo o imprímala para llevarla consigo.'],
    day:['Daily schedule','Horario diario','Tap each activity as you finish or print a copy for the day.','Marque cada actividad al terminarla o imprima una copia para el día.'],
    log:['ABC log','Registro ABC','Review your entries or print them for an appointment. An empty log prints as a blank worksheet.','Revise sus notas o imprímalas para una cita. Si no hay entradas, se imprime una hoja en blanco.'],
    plan:['Family plan','Plan familiar','Review your plan together or print a copy to share at a meeting.','Revisen juntos el plan o impriman una copia para una reunión.'],
    chain:['Behaviour chain','Cadena de conducta','Review the steps here or print a copy for your care team.','Revise los pasos aquí o imprima una copia para su equipo de atención.'],
    checklist:['Family checklist','Lista familiar','Tick items as you go. A printed copy includes your ticks.','Marque las tareas a medida que avance. La copia impresa incluye sus marcas.'],
    handout:['One-page handout','Hoja informativa','Read the steps here or print a copy to take to an appointment.','Lea los pasos aquí o imprima una copia para llevarla a una cita.'],
    qr:['QR handout','Hoja con código QR','Show the code on your phone or print a copy to share.','Muestre el código en el teléfono o imprima una copia para compartir.'],
    docs:['Document checklist','Lista de documentos','','']
  };
  const refresh=[],links=[];
  function nameOf(key,ref){
    if(lang()==='en'||lang()==='es')return words(...names[key]);
    return clean(ref)||tr(4);
  }
  // Keep reading, paging and check-offs in reach. Return to the same item
  // before making edits, clearing an entire chart or printing.
  function offerHandoff(key,direct=false){
    if(!popup?.open)return;
    if(!['cards','schedule','first','reward','day','routine','situations','story','screen'].includes(key))return;
    if(!panel.querySelector('.fv-tiles,.fv-steps,.fv-pair,.fv-stars,.fv-day,.fv-routine,.fv-board,.fv-report,.fv-compare,.fv-list'))return;
    if(panel.querySelector('.fv-board')&&!panel.querySelector('.fv-pair,.fv-steps,.fv-stars')&&['first','schedule','reward'].includes(key))return;
    const bar=$('.fv-top',popup),exit=$('.fv-close',bar);
    const change=button(words('Child view','Modo infantil'),toggle,'fv-mode');
    change.setAttribute('aria-pressed','false');
    const enter=el('div','fv-handoff');enter.append(change);foot.prepend(enter);
    function toggle(){
      if(direct&&popup.classList.contains('fv-child')){close();return}
      if(key==='first'&&!popup.classList.contains('fv-child')&&window.firstThenTimer&&!window.firstThenTimer.commit())return;
      const on=popup.classList.toggle('fv-child');
      change.setAttribute('aria-pressed',String(on));
      change.firstElementChild.textContent=on?words('Parent view','Modo adulto'):words('Child view','Modo infantil');
      if(on)bar.insertBefore(change,exit);else enter.append(change);
      change.focus({preventScroll:true})
    }
    function cancel(e){if(popup.classList.contains('fv-child')){e.preventDefault();toggle()}}
    popup.addEventListener('cancel',cancel);
    popup.addEventListener('close',()=>{
      popup.classList.remove('fv-child');change.remove();popup.removeEventListener('cancel',cancel)
    },{once:true})
  }
  function strip({key,before,after,host,source,view,print,ref,jump,compact=false}){
    if(!before&&!after&&!host)return;
    const group=el('div','fv-strip'+(compact?' fv-compact':''));group.dataset.material=key;group.setAttribute('role','group');
    const title=()=>nameOf(key,ref), runPrint=print||(()=>source.click());
    const body=el('div','fv-info'),label=el('strong','fv-label'),hint=el('span','fv-hint');
    const actions=el('div','fv-actions');
    const use=button('',()=>{view(title(),runPrint);offerHandoff(key)},'fv-solid fv-use','screen');
    const out=button('',runPrint,'fv-output','print');
    actions.append(use,out);body.append(label,hint);group.append(icon('paper'),body,actions);
    if(host)host.append(group);else if(after)after.after(group);else before.before(group);
    if(!compact&&jump){group.id='material-'+key;links.push([group,title])}
    const update=()=>{
      const titleText=title();
      label.textContent=compact?tr(4):titleText;
      hint.textContent=lang()==='en'?names[key][2]:lang()==='es'?names[key][3]:'';
      $('.fv-use span:last-child',group).textContent=tr(0);
      $('.fv-output span:last-child',group).textContent=key==='observe'?words('Print blank log','Imprimir hoja en blanco'):tr(1);
      group.setAttribute('aria-label',titleText);
      use.setAttribute('aria-label',tr(0)+' · '+titleText);
      out.setAttribute('aria-label',out.textContent+' · '+titleText);
    };
    update();if(key!=='chain')refresh.push(update);
    return group;
  }
  function navigatorBar(){
    if(!links.length||page==='asd-tools')return;
    const nav=el('nav','fv-index');nav.append(icon('print'));
    const caption=el('strong');nav.append(caption);
    refresh.push(()=>{caption.textContent=tr(3);nav.setAttribute('aria-label',tr(3))});
    const items=el('div','fv-links');
    for(const [target,title] of links){
      const a=el('a');a.href='#'+target.id;
      a.addEventListener('click',e=>{
        e.preventDefault();
        const group=target.closest('#scheds,#charts,#boards,#plan,#cheat,#abc,#sits,#cards,#abclog,#schedule');
        const intro=({routine:$('#maker'),card:$('#firstthen')})[target.dataset.material] ||
          (group && $('h2,h3,h4',group));
        go(intro||target);
      });
      refresh.push(()=>a.textContent=title());
      items.append(a);
    }
    nav.append(items);
    const anchor=$('#main > .p234')||$('#main > .repair-foundation')||$('#main > .ua-preferences');
    if(anchor)anchor.after(nav);else $('#main').prepend(nav);
  }
  function communication(){
    const grid=$('#ccGrid'),src=$('#ccPrint'),tap=$('#cards > p');
    const selected=()=>all('.ccw',grid).filter(c=>$('.ccchk',c).checked);
    const note=el('span','fv-count');note.setAttribute('aria-live','polite');
    const tally=()=>{
      const n=selected().length,total=grid.children.length;
      note.textContent=n+' / '+total+words(' selected',' seleccionadas');
      for(const input of all('.ccchk',grid)){
        if(['en','es'].includes(lang())){
          const caption=words('Include','Incluir');
          $('span',input.parentNode).textContent=caption;
          input.setAttribute('aria-label',caption+' · '+clean($('.ccl2',input.closest('.ccw'))));
        }
      }
    };
    function show(title,send){
      const list=selected();openView(title,send);
      const tiles=el('div','fv-tiles'),back=button(words('All selected cards','Tarjetas seleccionadas'),()=>display(last),'','');
      let last;
      function display(focus){
        if('speechSynthesis' in window)window.speechSynthesis?.cancel();
        panel.replaceChildren(tiles);if(focus)focus.focus();
      }
      if(!list.length){
        panel.append(el('p','',words('Tick the cards you want to show.','Marque las tarjetas que desea mostrar.')),button(words('Choose cards','Elegir tarjetas'),()=>{close();go(grid,$('.ccchk',grid))},'fv-solid'));
        foot.replaceChildren();return;
      }
      list.forEach((item,i)=>{
        const word=clean($('.ccl2',item));
        const image=()=>picture($('.ccp',item));
        const tile=button(word,()=>{
          last=tile;
          const big=el('div','fv-large'),caption=el('strong','',word);
          big.append(image(),caption);
          if(word&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
            const speak=button(clean($('#ccSay')),()=>{
              speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang=document.documentElement.lang;
              speechSynthesis.speak(u);
            },'fv-solid');big.append(speak);
          }
          big.append(back);panel.replaceChildren(big);panel.scrollTop=0;back.focus();
        },'fv-tile');
        if(!word)tile.setAttribute('aria-label',title+' '+(i+1));
        tile.prepend(image());tiles.append(tile);
      });
      display();
    }
    const group=strip({key:'cards',before:grid,source:src,view:show,ref:$('#cards h2'),jump:true});
    const tools=el('div','fv-select');tools.append(note);
    for(const checked of [true,false]){
      const b=button('',()=>{
        for(const c of all('.ccchk',grid))if(c.checked!==checked)c.click();
        tally();
      },'fv-small');
      refresh.push(()=>b.textContent=checked?words('Select all','Todas'):words('Clear selection','Quitar selección'));
      tools.append(b);
    }
    group.after(tools);
    const alert=el('span','fv-error');alert.setAttribute('role','status');tools.append(alert);
    src.addEventListener('click',()=>{if(!selected().length)alert.textContent=$('#ccMsg').textContent});
    grid.addEventListener('change',()=>{alert.textContent='';tally()});
    new MutationObserver(tally).observe(grid,{childList:true});
    refresh.push(()=>{tap.hidden=['en','es'].includes(lang());tally()});
  }
  function boards(key,area,source){
    const root=$(area),box=$(source);
    const boards=()=>Array.from(root.children);
    const timed=()=>key==='first'&&window.firstThenTimer?.available();
    function view(title,send,only=null){
      const rows=boards();
      if(timed()&&!window.firstThenTimer.commit(only||rows[window.firstThenTimer.index()]))return;
      openView(title,send);
      if(timed()){
        popup.classList.add('bt-display');
        popup.addEventListener('close',()=>{
          popup.classList.remove('bt-display');window.firstThenTimer.leaveView()
        },{once:true})
      }
      function paint(_,i){
        const current=()=>boards()[i],card=current();
        if(timed())window.firstThenTimer.selectView(card);
        const heading=$('.scname',card)?.value||clean($('.chead strong',card))||title;
        const item=el('div','fv-board');
        item.append(el('h3','',heading));
        panel.append(item);
        function update(selector){
          const saved=panel.scrollTop;
          panel.replaceChildren();paint(null,i);$(selector,panel)?.focus({preventScroll:true});panel.scrollTop=saved;
        }
        if(key==='reward'){
          const goal=$('.goal',card);item.append(el('p','fv-goal',goal.value||goal.placeholder));
          const stars=el('div','fv-stars');
          const list=all('.tok',card);
          for(const [j,t] of list.entries()){
            const b=button(t.textContent,()=>{t.click();update('.fv-star:nth-child('+(j+1)+')')},'fv-star');
            b.setAttribute('aria-pressed',t.getAttribute('aria-pressed'));
            b.setAttribute('aria-label',t.getAttribute('aria-label'));stars.append(b);
          }
          item.append(stars,el('p','',clean($('.przpick',card).previousElementSibling)),picture($('.przpick',card)));
          if(!$('.rwdone',card).hidden)item.append(el('strong','',clean($('.rwdone',card))));
          return;
        }
        const empty=all('.ftt,.sct',card).every(f=>!f.value.trim())&&!$('.scpic img,.ftpic img,.scpic [role="img"],.ftpic [role="img"],.ftpic svg,.scpic svg',card);
        if(empty){
          item.append(el('p','',words('Choose a starting example or add your own steps in the editor.','Elija un ejemplo o añada pasos en el editor.')));
          for(const example of all('.ftideas button[data-tpl]')){
            item.append(button(example.textContent,()=>{example.click();panel.replaceChildren();foot.querySelector('.fv-pages')?.remove();pager(boards(),paint);
              const nav=$('.fv-pages',foot);if(nav)for(let z=1;z<boards().length;z++)nav.lastElementChild.click();
              if(timed()&&!$('.fv-mode',popup))offerHandoff(key);
            }));
          }
          item.append(button(words('Edit my own','Personalizar'),()=>{close();go(card,$('.ftt,.sct',card))},'fv-solid'));return;
        }
        if(key==='schedule'){
          const steps=el('div','fv-steps');
          all('.scstep',card).forEach((step,j)=>{
            const check=$('.chk',step),input=$('.sct',step);
            const b=button(input.value||input.getAttribute('aria-label'),()=>{check.click();update('.fv-step:nth-child('+(j+1)+')')},'fv-step');
            b.prepend(picture($('.scpic',step)));b.append(icon('check'));b.setAttribute('aria-pressed',check.getAttribute('aria-pressed'));
            steps.append(b);
          });
          item.append(steps);
          if($('.scyay',card))item.append(el('strong','',clean($('.scyay',card))));
        }else{
          const pair=el('div','fv-pair');
          for(const part of all('.ftp',card)){
            const side=el('div','fv-side'+(part.classList.contains('isdone')?' fv-done':''));
            side.append(el('strong','',clean($('.fth',part))),picture($('.ftpic',part)),el('div','',$('.ftt',part).value));
            pair.append(side);
          }
          item.append(pair);
          if(timed())window.firstThenTimer.preview(card,item);
          const btn=$('.done',card)||$('.reset',card);
          item.append(button(clean(btn),()=>{btn.click();update('.fv-switch')},'fv-solid fv-switch'));
          if($('.ftyay',card))item.append(el('p','',clean($('.ftyay',card))));
        }
      }
      if(only)paint(null,rows.indexOf(only));
      else pager(rows,paint,timed()?window.firstThenTimer.index():0);
    }
    if(key==='first')window.showFirstThenBoard=(card,trigger)=>{
      if(!timed()||!boards().includes(card))return false;
      const id=card.dataset.id;
      const filled=all('.ftt',card).some(f=>f.value.trim())||$('.ftpic img,.ftpic [role=img],.ftpic svg',card);
      if(!filled){
        const f=$('.ftt',card);f.focus();window.firstThenTimer.prompt(card);return true
      }
      // Open this board in child view directly. Return to the same board after a reset or completion.
      view(nameOf(key,$('h2',root.parentElement)),()=>box.click(),card);
      if(!popup?.open)return true;
      offerHandoff(key,true);$('.fv-mode',popup)?.click();
      popup.addEventListener('close',()=>{
        const source=trigger.isConnected?trigger:$('[data-px-show]',boards().find(c=>c.dataset.id===id)||root);
        source?.focus({preventScroll:true})
      },{once:true});
      return true
    };
    const section=root.parentElement;
    strip({key,after:$(':scope > p',section)||$('h2',section),ref:$('h2',section),source:box,view,jump:true});
  }
  function displayPrint(key,ref,src,anchor,after=false){
    const source=$(src),pos=$(anchor);
    function view(title,send){
      const template=rendered(source);
      openView(title,send);
      if(key==='situations')pager(all('.pvk .inner',template),node=>panel.append(node));
      else if(key==='story'){
        const bits=all('li',template);
        if(bits.length)pager(bits,node=>panel.append(el('p','fv-read',node.textContent)));else panel.append(template);
      }else if(key==='cheat'){
        const list=el('div','fv-compare'),table=$('table',template);
        const columns=all('thead th',table).map(clean);
        for(const row of all('tbody tr',table)){
          const line=el('div','fv-line');
          all('td,th',row).forEach((td,i)=>{const cell=el('div');cell.append(el('strong','',columns[i]||''),el('p','',td.textContent));line.append(cell)});
          list.append(line);
        }
        panel.append(list.childElementCount&&columns.length?list:template);
      }else panel.append(template);
    }
    strip({key,ref:$(ref),source,view,jump:true,[after?'after':'before']:pos});
    if(key==='cheat'||key==='story'||key==='screen')source.closest('.btns').classList.add('fv-original');
  }
  // Only keep new reflections and outline drafts in this open page, not local storage.
  function worksheet(key){
    const log=key==='observe',target=$(log?'#abc':'#tpl'),origin=log?$('#printLog'):null;
    const drafts=[[]];
    const prompts=()=>log?['bh_log_d','bh_log_a','bh_log_b','bh_log_c','bh_log_r'].map(k=>window.__ssRaw(k)):all('#tplList li').map(clean);
    function output(title){
      const sheet=el('div','fv-lines');
      drafts.forEach(row=>{
        const field=el('div','fv-entry');
        prompts().forEach((text,index)=>{
          field.append(el('h3','',text),el('p','fv-answer',row[index]||''));
        });
        sheet.append(field);
      });
      paper(title,sheet);
    }
    function view(title){
      openView(title,()=>output(title));
      panel.append(el('p','fv-notice',words('These notes stay on this page until you reload or leave. Print or save a PDF to keep them.','Estas notas se conservan hasta que recargue la página o salga. Imprima o guarde un PDF para conservarlas.')));
      const list=el('div','fv-fields');panel.append(list);
      function draw(){
        list.replaceChildren();
        drafts.forEach((row,i)=>{
          const group=el('fieldset','fv-entry');group.append(el('legend','',title+(log?' '+(i+1):'')));
          prompts().forEach((text,j)=>{
            const label=el('label','',text),box=el('textarea','fv-field');
            box.rows=log&&j===0?1:2;box.value=row[j]||'';box.dir='auto';
            box.addEventListener('input',()=>{row[j]=box.value});
            label.append(box);group.append(label);
          });
          group.append(button(words('Clear this entry','Borrar esta entrada'),()=>{
            if(row.some(t=>t)&&!confirm(words('Clear this entry?','¿Borrar esta entrada?')))return;
            drafts.splice(i,1);if(!drafts.length)drafts.push([]);draw();$('textarea',list).focus();
          },'fv-small'));list.append(group);
        });
      }
      draw();
      if(log)foot.prepend(button(words('Add an entry','Añadir entrada'),()=>{drafts.push([]);draw();$('textarea',list.lastElementChild).focus()},'fv-solid'));
    }
    const title=$('h2',target);
    strip({key,after:log?$('.eg2',target)||$('ol',target):$('p',target),source:origin,ref:title,jump:true,view,print:log?()=>origin.click():()=>output(nameOf(key,title))});
    if(log)origin.classList.add('fv-original');
  }
  function adhd(){
    const daily=$('#scType'),routine=$('#rcType');
    const key='adhd-family-ticks-v1';

    let progress={};try{progress=JSON.parse(localStorage.getItem(key))||{}}catch{}
    function checks(mode){
      const select=mode==='routine'?routine:daily;
      const code=mode+'-'+select.value;
      const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-(now.getDay()+6)%7);
      const date=(mode==='routine'?mon:now).toDateString();
      if(progress[code]?.date!==date)progress[code]={date,ticks:{}};
      return progress[code].ticks;
    }
    function save(){try{localStorage.setItem(key,JSON.stringify(progress))}catch{}}
    function reset(mode){const t=checks(mode);Object.keys(t).forEach(k=>delete t[k]);save()}
    function makeChecks(table,mode){
      const ticks=checks(mode),week=mode==='routine';
      all('tbody tr',table).forEach((r,i)=>{
        all('.tick',r).forEach((span,j)=>{
          const cell=span.parentElement;
          const check=el('input','fv-tick');check.type='checkbox';check.checked=!!ticks[i+'-'+j];
          check.setAttribute('aria-label',clean($('th',r))+(week?' · '+clean(table.tHead.rows[0].cells[j+1]):''));
          check.addEventListener('change',()=>{
            ticks[i+'-'+j]=check.checked;save();
            if(!week)r.classList.toggle('fv-done',check.checked);
            if(week)for(const other of all('.fv-tick[data-row="'+i+'"][data-day="'+j+'"]'))other.checked=check.checked;
          });
          if(week){check.dataset.row=i;check.dataset.day=j;cell.dataset.dayName=clean(table.tHead.rows[0].cells[j+1])}
          if(!week)r.classList.toggle('fv-done',check.checked);
          cell.replaceChildren(check);
        });
      });
    }
    const preview=$('#rcPreview');
    function liveChart(){const table=$('table',preview);if(table)makeChecks(table,'routine')}
    liveChart();new MutationObserver(liveChart).observe(preview,{childList:true});
    $('#rcSteps').addEventListener('input',e=>{
      const i=all('input',$('#rcSteps')).indexOf(e.target),t=checks('routine');
      for(const id in t)if(+id.split('-')[0]>=i)delete t[id];save();
    });
    $('#rcReset').addEventListener('click',()=>reset('routine'));
    const visibleRows=()=>all('#scRows tr').filter(r=>all('input',r).some(f=>f.value.trim()));
    // Match rows in memory while the editor changes their order. Persist ticks only.
    const rowKey=r=>JSON.stringify(all('input',r).map(f=>f.value));
    let priorRows=visibleRows().map(rowKey);
    function matchRows(){
      const rows=visibleRows().map(rowKey),bits=checks('day'),saved=Object.assign({},bits);
      for(const k in bits)delete bits[k];
      rows.forEach((r,i)=>{
        const old=priorRows.indexOf(r);
        if(old>=0){priorRows[old]=null;if(saved[old+'-0'])bits[i+'-0']=true}
      });
      priorRows=rows;save();
    }
    $('#scRows').addEventListener('input',matchRows);
    $('#scRows').addEventListener('click',e=>{if(e.target.closest('button'))matchRows()});
    $('#scSort').addEventListener('click',matchRows);
    $('#scExample').addEventListener('click',matchRows);
    daily.addEventListener('change',()=>{priorRows=visibleRows().map(rowKey)});
    const formats={routine:'#rcPrint',card:'#ftPrint',day:'#scPrint',plan:'#printBtn',log:'#abPrint',chain:'#cPrint'};
    const text=window.__t||((s)=>s);
    function blankLog(){
      const page=el('div','fv-lines');
      for(let i=0;i<2;i++){
        const section=el('div','fv-entry');
        for(const k of ['When','A — Before','B — Behaviour','C — After','Function','My reaction','Try next']){
          section.append(el('h3','',text(k)),el('p','fv-answer'));
        }
        page.append(section);
      }
      return page;
    }
    // Use native print formatters and add a legible mark for completed steps.
    const deliver=window.FamilyView.preview;
    window.FamilyView.preview=data=>{
      if(deliver(data))return true;
      if(typeof data!=='string')return false;
      if(data.includes('rtable')||data.includes('abtable')||data.includes('plansheet')){
        const sheet=el('div','fv-report');sheet.innerHTML=data;
        for(const table of all('table.rtable',sheet)){
          const mode=table.classList.contains('sprint')?'day':'routine',bits=checks(mode);
          all('tbody tr',table).forEach((row,i)=>all('input.fv-tick,span.tick',row).forEach((s,j)=>{
            s.replaceWith(el('span','fv-box',bits[i+'-'+j]?'✓':''));
          }));
        }
        paper('',sheet);return true;
      }
      return false;
    };
    function material(key,ref,place){
      const source=$(formats[key]);if(!source||!place)return;
      const title=()=>nameOf(key,ref);
      function print(){
        if(key==='log'&&!$('#abList tbody tr'))paper(title(),blankLog());
        else source.click();
      }
      if(key==='log')source.addEventListener('click',e=>{
        if(!$('#abList tbody tr')){e.stopImmediatePropagation();paper(title(),blankLog())}
      },true);
      function view(title,send){
        if(key==='card'){
          const opener=document.activeElement;
          $('#px-child').addEventListener('close',()=>opener?.focus({preventScroll:true}),{once:true});
          $('#px-show').click();return;
        }
        if(key==='log'&&!$('#abList tbody tr')){
          go($('#abclog'),$('#abA'));return;
        }
        const content=rendered(source);
        openView(title,send);
        for(const n of all('.cardnote',content))n.remove();
        if(key==='routine'||key==='day'){
          const table=$('table',content),weekly=key==='routine';
          if(weekly){
            for(const i of all('.fv-tick',table))i.replaceWith(el('span','tick'));
          }
          makeChecks(table,key);
          content.classList.add(weekly?'fv-routine':'fv-day');
          if(!$('tbody tr',table)){
            panel.append(el('p','',words('Add a step to get started.','Añada un paso para empezar.')),button(words('Edit steps','Editar pasos'),()=>{close();go(weekly?$('#rcSteps'):$('#schedule'))}));
            return;
          }
          const when=el('p','fv-notice',weekly?words('Tick each day as you go. A new week starts on Monday.','Marque cada día. La semana comienza el lunes.'):words('Tick an activity when it is done. A new list starts each day.','Marque la actividad al terminar. La lista se reinicia cada día.'));
          panel.append(when);
          foot.prepend(button(words('Clear ticks','Quitar marcas'),()=>{
            for(const i of all('.fv-tick:checked',table))i.click();
          }));
        }
        if(key==='log'){
          const table=$('table',content),headers=all('thead th',table).map(clean);
          const records=el('div','fv-records');
          for(const row of all('tbody tr',table)){
            const entry=el('div','fv-entry');
            all('td',row).forEach((cell,i)=>{if(cell.textContent)entry.append(el('strong','',headers[i]),el('p','',[...cell.childNodes].map(n=>n.textContent).join(' ')))});
            records.append(entry);
          }
          table.replaceWith(records);
          foot.prepend(button(words('Add an entry','Añadir entrada'),()=>{close();go($('#abclog'),$('#abA'))}));
        }
        if(key==='plan'){
          for(const entry of all('.plansheet h5',content))if(entry.nextElementSibling?.tagName==='P'&&!entry.nextElementSibling.textContent.trim()){
            entry.nextElementSibling.textContent='—';
          }
          content.classList.add('fv-day');
        }
        if(key==='chain'){
          const alert=$('#cRes .alert');if(alert)content.prepend(clone(alert));
        }
        panel.append(content);
      }
      strip({key,ref,source,view,print,jump:key!=='chain',...place});
      if(key==='card'){
        $('#px-show').classList.add('fv-original');source.classList.add('fv-original');
      }
      if(key==='routine')preview.classList.add('fv-routine-inline');
    }
    material('routine',$('#maker'),{before:$('#rcPrint').closest('.maker')});
    material('card',$('#firstthen'),{before:$('#ftPrint').closest('.maker')});
    material('log',$('#abclog h4'),{after:$('#abclog > p.small')});
    material('day',$('#schedule h4'),{after:$('#schedule > p.small')});
    material('plan',$('#plan h2'),{before:$('#planForm')});
    const result=$('#cRes');
    new MutationObserver(()=>{
      if($('#cPrint',result)&&!$('.fv-strip',result)){
        material('chain',$('#chain'),{before:$('#cPrint').parentElement});
        $('#cPrint').classList.add('fv-original');
      }
    }).observe(result,{childList:true});
  }
  function checklists(){
    for(const node of all('#checklist,details.docs')){
      const docs=node.matches('details');
      if(!$('input[type="checkbox"]',node))continue;
      const ref=$(docs?'summary':'h2',node);
      const name=()=>clean($('.resource-name',node.closest('.resource-card')||node))||clean($('h4',node.closest('.card')||node))||clean(ref);
      const rows=()=>all('input[type="checkbox"]',node);
      function list(print){
        const box=el('div','fv-list');
        if(!docs){
          const intro=$(':scope > p:not(.insh):not(.source),.phase2 p:not(.phase2-note)',node);
          if(intro&&!$('button',intro))box.append(el('p','fv-notice',intro.textContent));
        }
        let last;
        for(const input of rows()){
          const section=input.closest('ul,fieldset');
          if(section&&section!==last){
            const title=section.querySelector('legend')||section.previousElementSibling;
            if(title&&title.matches('h3,h4,legend'))box.append(el('h3','',clean(title)));
            last=section;
          }
          const line=el(print?'div':'label','fv-item'),caption=el('span','',clean(input.closest('label')||input.parentElement));
          if(print)line.append(el('span','fv-box',input.checked?'✓':''));
          else{
            const c=el('input','fv-tick');c.type='checkbox';c.checked=input.checked;
            c.addEventListener('change',()=>{if(c.checked!==input.checked)input.click();c.checked=input.checked;count()});
            line.append(c);
          }
          line.append(caption);box.append(line);
        }
        const note=docs?$('p.small',node):$('p.source',node);
        if(note)box.append(el('p','fv-notice',note.textContent));
        return box;
      }
      let total;
      function count(){total.textContent=rows().filter(x=>x.checked).length+' / '+rows().length}
      const print=()=>paper(name(),list(true));
      function view(_,send){
        openView(name(),send);panel.append(list(false));
        total=el('strong','fv-count');total.setAttribute('role','status');foot.prepend(total);count();
      }
      strip({key:docs?'docs':'checklist',ref,after:ref,view,print,compact:docs});
      const original=$('[onclick*="printChecklist"],[data-portal-print]',node);
      if(original)original.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();print()},true);
    }
  }
  function handouts(){
    const sheet=$('#handout');
    if(sheet){
      const button=$('[onclick*="printHandout"],[data-portal-print]');
      const create=()=>{
        const copy=clone(sheet);
        copy.hidden=false;copy.style.display='block';copy.removeAttribute('aria-hidden');
        for(const n of all('button,.fv-strip',copy))n.remove();return copy;
      };
      const view=(title,send)=>openView(title,send).append(create());
      const print=()=>paper('',create());
      if(button){
        strip({key:'handout',ref:$('h2',sheet),before:page==='full-guide'?button.parentElement:sheet,view,print});
        if(page==='full-guide')button.classList.add('fv-original');
        else button.addEventListener('click',e=>{e.stopImmediatePropagation();print()},true);
      }
    }
    const qr=$('.qr-panel');
    if(qr){
      const ref=$('h1');
      const create=()=>{
        const q=el('div','fv-qr');
        q.append(el('h2','',clean(ref)),clone($('.qr-image',qr)),clone($('.site-address',qr)));
        for(const p of all('#main > .muted'))q.append(clone(p));return q;
      };
      const source=$('button[onclick]',qr);
      strip({key:'qr',ref,before:qr,view:(title,send)=>openView(title,send).append(create()),print:()=>paper('',create())});
      source?.classList.add('fv-original');
    }
  }
  function startStory(title){
    const hasContent=all('#mkPages textarea').some(x=>x.value.trim())||$('#mkPages .slot.has');
    if(hasContent){$('#mkRead').click();return}
    openView(title);
    const options=el('div','fv-board');
    options.append(el('p','',words('Write a story or choose an example to read together.','Escriba una historia o elija un ejemplo para leer juntos.')));
    options.append(button(words('Write my story','Escribir mi historia'),()=>{close();go($('#make'),$('#mkTitle'))},'fv-solid'));
    for(const example of all('#make button[data-tpl]:not([data-tpl="blank"])')){
      options.append(button(example.textContent,()=>{
        const titleValue=$('#mkTitle').value;
        example.click();
        if(!$('#mkPages .slot.has'))return;
        if(titleValue.trim()){$('#mkTitle').value=titleValue;$('#mkTitle').dispatchEvent(new Event('input',{bubbles:true}))}
        close();if(example.dataset.tpl==='bus')$('#mkRead').click();else go($('#mkPages'),$('#mkPages textarea'));
      }));
    }
    panel.append(options);
  }
  function init(){
    if(!menu()?.value&&document.documentElement.lang==='en')document.documentElement.lang='en-CA';
    if(guide==='ASD'){
      switch(page){
        case 'cards':communication();break;
        case 'schedule':boards('schedule','#scList','#scPrintAll');break;
        case 'first-then':boards('first','#ftList','#ftPrintAll');break;
        case 'reward-charts':boards('reward','#rwList','#rwPrintAll');break;
        case 'asd-tools':
          strip({key:'maker',after:$('#make .mkgrid'),ref:$('#make h2'),source:$('#mkPrint'),view:startStory,jump:true});
          // Keep the original editor and print handlers as the sole source of the story.
          for(const b of all('#mkRead,#mkPrint'))b.classList.add('fv-original');
          worksheet('outline');break;
        case 'behaviour-guide':
          worksheet('observe');displayPrint('cheat','#cheat h2','#printCheat','#cheat > p',true);break;
        case 'social-skills':displayPrint('situations','#sits h2','#printCards','#sits h2',true);break;
        case 'screen-time':
          displayPrint('screen','#plan h2','#svPrint','#plan > p',true);
          displayPrint('story','#aiStory h3','#aiPrint','#aiStory');break;
      }
    }
    if(page==='parent-strategies')adhd();
    checklists();handouts();navigatorBar();
    if(page==='start'){
      const handout=$('a.btn[href*="handout.html"]');
      if(handout&&['en','es'].includes(lang()))handout.textContent=words('Read or print the one-page handout','Leer o imprimir la hoja informativa');
    }
    if(page==='tools-guide'){
      for(const a of all('#glance a.asd-r4-card-link')){
        if(!/^(cards|first-then|schedule|asd-tools|screen-time|behaviour-guide|social-skills|reward-charts)\.html/.test(a.getAttribute('href'))||(a.pathname.endsWith('/behaviour-guide.html')&&a.hash&&a.hash!=='#p234-practice'))continue;
        const tag=el('span','fv-badge'),text=el('span');tag.append(icon('print'),text);a.append(tag);refresh.push(()=>text.textContent=tr(3));
      }
    }
    const update=()=>{for(const f of refresh)f()};
    update();
    for(const select of all('#lang,#qglang,#langsel'))select.addEventListener('change',()=>{
      if(!select.value)document.documentElement.lang='en-CA';
      update();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
