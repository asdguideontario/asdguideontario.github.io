// The key for guide text is its exact English source. Edited sentences cannot match old translations.
// Only static guide strings passed here are eligible. Inputs, notes, pictures and saved data are excluded.
(()=>{
 'use strict';
 const d=document,pack=window.familyWords;
 const canon=code=>code==='en-CA'||!code?'en':code;
 function lang(){
  const menu=d.querySelector('#portal-language,#lang,#qglang');
  const requested=canon(menu?menu.value:d.documentElement.lang);
  return requested==='es'||requested==='en'||Object.hasOwn(pack.words,requested)?requested:'en'
 }
 const tag=code=>code==='en'?'en-CA':code;
 const dir=code=>['ar','fa','ur'].includes(code)?'rtl':'ltr';
 const missing=new Set(),cache=new Map();
 const text=(s,locale=lang())=>{
  if(typeof s!=='string'||['en','es'].includes(locale)||!s.trim())return s;
  if(s.includes('|'))return s.split('|').map(w=>text(w,locale)).join('|');
  const k=s.trim();
  if(!/[A-Za-z]/.test(k)||/^(https?:|#)|\.html|\.pdf/.test(k))return s;
  const key=locale+'\n'+k,labels=pack.words[locale]||{};
  const term=Object.hasOwn(labels,k)?labels[k]:cache.get(key);
  if(term)return s.replace(k,()=>term);
  if(k.length>2&&!/^(?:Ready for |https?:)|[<>]/.test(k))missing.add(k);
  return s
 };
 function local(value,locale=lang()){
  if(Array.isArray(value))return value.map(x=>local(x,locale));
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,['id','target','url','key','hash','href'].includes(k)?v:local(v,locale)]));
  return text(value,locale)
 }
 const t=(en,es)=>{const l=lang();return l==='es'?es:l==='en'?en:local(en,l)};
 window.familyLocale={lang,tag,dir,local,t,text,menu:()=>d.querySelector('#portal-language,#lang,#qglang'),original:()=>['en','es'].includes(lang())};
 // A browser that supports on-device translation can fill new English passages.
 // Only a user's explicit click can trigger downloading a browser language pack.
 window.addEventListener('load',async()=>{
  const l=lang();
  if(l==='en'||l==='es')return;
  const notice=d.createElement('aside');notice.className='lg-notice';notice.lang=tag(l);notice.dir=dir(l);
  notice.textContent=text('Some items are in English. Automatic translations may contain errors.',l);
  const old=d.getElementById('translation-note');
  if(old&&!old.hidden){old.after(notice);old.hidden=true}
  else (d.querySelector('main')||d.body).append(notice);
  const loader=window.Translator;
  if(!loader?.availability||l==='rom')return;
  const options={sourceLanguage:'en',targetLanguage:l==='tl'?'fil':l};
  let state;
  try{state=await loader.availability(options)}catch{return}
  if(!['available','downloadable','downloading'].includes(state))return;
  const action=d.createElement('button');action.type='button';action.textContent=text('Translate remaining English on this device',l);notice.append(action);
  const safe='[data-bt],form,script,style,textarea,input,option,select,[contenteditable],.ac-tile,.ac-large,.ac-live,.st-pane,.st-context,.pr-child-rows,.rt-words,.fv-steps,.st-saved,.ac-paper,[translate=no]';
  async function enable(){
   action.disabled=true;
   try{
    const translator=await loader.create(options);
    let timer,busy=false,again=false;
    const scan=async()=>{
     if(l!==lang())return;
     if(busy){again=true;return}
     busy=true;
     const walker=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);
     const queue=new Map();
     while(walker.nextNode()){
      const n=walker.currentNode,raw=n.data.trim();
      const k=raw.replace(/^“(.*)”$/u,'$1');
      if(!missing.has(k)||n.parentElement.closest(safe)||n.parentElement.closest('[hidden],dialog:not([open])'))continue;
      if(!queue.has(k))queue.set(k,[]);queue.get(k).push(n)
     }
     for(const [k,nodes] of queue){
      const key=l+'\n'+k;
      try{
       const v=cache.get(key)||await translator.translate(k);
       if(!v||l!==lang())continue;
       cache.set(key,v);
       for(const n of nodes)if(n.isConnected&&n.data.trim().replace(/^“(.*)”$/u,'$1')===k&&v!==k)n.data=n.data.replace(k,()=>v)
      }catch{}
     }
     busy=false;
     if(again){again=false;schedule()}
    };
    function schedule(){clearTimeout(timer);timer=setTimeout(scan,120)}
    new MutationObserver(schedule).observe(d.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
    action.remove();scan()
   }catch{action.disabled=false}
  }
  action.onclick=enable;
  if(state==='available')enable()
 });
})();
