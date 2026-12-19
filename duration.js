// One last custom time per guide in this browser. Presets and resets leave it alone.
(()=>{
 'use strict';
 const d=document,key='family-custom-time-v1-'+d.currentScript.dataset.kind;
 const lang=()=>window.familyLocale.lang(),t=window.familyLocale.t;
 const valid=n=>Number.isSafeInteger(n)&&n>0&&Number.isSafeInteger(Date.now()+n*1000);
 const el=(tag,cls,text='')=>{const n=d.createElement(tag);n.className=cls;n.textContent=text;return n};
 const button=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
 const format=n=>{
  const m=Math.floor(n/60),s=n%60;
  return [m?m+' min':'',s?s+t(' sec',' s'):''].filter(Boolean).join(' ')
 };
 let recent=0,sequence=0;
 function read(){
  try{const n=Number(localStorage.getItem(key));if(valid(n))recent=n}catch{}
 }
 function update(b){
  b.hidden=!valid(recent);
  if(b.hidden)return;
  const label=t('Last used','Último tiempo')+' · '+format(recent);
  if(b.textContent!==label)b.textContent=label;
  const scope=b.dataset.scope;
  if(scope)b.setAttribute('aria-label',scope+' · '+label);
 }
 function refresh(){d.querySelectorAll('.fd-last').forEach(update)}
 function remember(n){
  if(!valid(n))return false;
  recent=n;refresh();
  try{localStorage.setItem(key,String(n));return true}catch{return false}
 }
 function last(use,scope=''){
  const b=button('fd-last','',()=>{if(valid(recent))use(recent)});
  b.dataset.scope=scope;update(b);return b
 }
 function issue(){return t('Enter whole minutes or seconds. Set at least 1 second.','Escriba minutos o segundos enteros. Elija al menos 1 segundo.')}
 function parse(m,s){
  if([m,s].some(f=>f.validity.badInput||!f.validity.valid))return 0;
  const a=Number(m.value),b=Number(s.value),n=a*60+b;
  return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&valid(n)?n:0
 }
 // This small picker is shared by the silent timers, the screen plan and First–Then.
 function picker(use,current){
  const root=el('div','fd-picker'),bar=el('div','fd-bar'),fields=el('div','fd-fields'),hint=el('div','fd-note');
  fields.id='fd-fields-'+(++sequence);fields.hidden=true;hint.setAttribute('role','status');
  const edit=button('fd-edit','',()=>{
   if(!fields.hidden){hide();return}
   const n=recent||current()||60;
   mins.value=Math.floor(n/60);secs.value=n%60;
   edit.setAttribute('aria-expanded','true');fields.hidden=false;hint.textContent='';
   mins.focus();mins.select()
  });
  edit.setAttribute('aria-controls',fields.id);edit.setAttribute('aria-expanded','false');
  function hide(){fields.hidden=true;edit.setAttribute('aria-expanded','false');hint.textContent=''}
  function set(n){
   hide();use(n);
   if(!remember(n))hint.textContent=t('Time set for this page. This browser cannot save it for later.','Tiempo fijado para esta página. Este navegador no puede guardarlo para después.')
  }
  function commit(){
   if(fields.hidden)return true;
   const n=parse(mins,secs);
   if(!n){hint.textContent=issue();(!secs.validity.valid?secs:mins).focus();return false}
   edit.focus({preventScroll:true});set(n);return true
  }
  function field(){
   const label=el('label','fd-label'),name=el('span',''),input=el('input','fd-number');
   input.type='number';input.step=1;input.min=0;input.inputMode='numeric';input.autocomplete='off';
   input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit()}});
   input.addEventListener('input',()=>{hint.textContent=''});
   label.append(name,input);fields.append(label);return input
  }
  const mins=field(),secs=field(),apply=button('fd-set','',commit),recall=last(n=>{hide();use(n)});
  fields.append(apply);bar.append(edit,recall);root.append(bar,fields,hint);
  function labels(){
   edit.textContent=t('Custom time','Otro tiempo');apply.textContent=t('Set time','Fijar tiempo');
   mins.previousElementSibling.textContent=t('Minutes','Minutos');secs.previousElementSibling.textContent=t('Seconds','Segundos');
   update(recall)
  }
  labels();root.relabel=labels;
  return {root,commit,hide}
 }
 // Keep the standalone visual timers' familiar input and Set button.
 function standalone(input,apply){
  const host=input.parentElement;
  const extra=el('label','fd-seconds'),unit=el('span',''),sec=el('input','fd-number');
  sec.type='number';sec.step=1;sec.min=0;sec.value='0';sec.inputMode='numeric';sec.id=input.id+'Seconds';sec.autocomplete='off';
  input.min=0;input.removeAttribute('max');input.required=false;input.step=1;input.autocomplete='off';
  extra.append(unit,sec);input.after(extra);host.classList.add('fd-native');
  const b=last(n=>apply(n)),msg=el('div','fd-note');msg.setAttribute('role','status');
  host.before(b);host.after(msg);
  function relabel(){unit.textContent=t('Seconds','Segundos');extra.hidden=false;update(b)}
  relabel();
  let edited=false;
  function commit(){
   const n=parse(input,sec);
   if(!n){msg.textContent=issue();(!sec.validity.valid?sec:input).focus();return false}
   apply(n);
   if(!remember(n))msg.textContent=t('Time set. This browser cannot save it for later.','Tiempo fijado. Este navegador no puede guardarlo para después.')
   return true
  }
  for(const f of [input,sec]){
   f.addEventListener('input',()=>{edited=true;msg.textContent=''});
   f.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit()}})
  }
  return {commit,applyEdits:()=>!edited||commit(),set(n){edited=false;input.value=Math.floor(n/60);sec.value=n%60;msg.textContent=''},relabel}
 }
 read();
 window.addEventListener('pageshow',()=>{read();refresh()});
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){recent=0;read();refresh()}});
 d.addEventListener('change',e=>{
  if(!['lang','portal-language','qglang'].includes(e.target.id))return;
  queueMicrotask(()=>{
   d.querySelectorAll('.fd-picker').forEach(n=>n.relabel?.());
   for(const l of d.querySelectorAll('.fd-seconds')){l.hidden=false;l.firstElementChild.textContent=t('Seconds','Segundos')}
   refresh()
  })
 });
 window.familyDuration={valid,parse,remember,last,picker,standalone,issue,refresh}
})();
