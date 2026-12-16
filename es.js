/* Spanish resources are compiled from this page's own source. Keyed content, tools,
   and interactive messages use the guide's original language engines. */
window.GuideES = (() => {
  'use strict';
  const pack = JSON.parse(document.getElementById('guide-es').textContent);
  const root = document.documentElement;
  const query = new URLSearchParams(location.search);
  const pref = pack.site + '-lang';
  let language = query.get('lang');
  try { if (language === null) language = localStorage.getItem(pref); } catch {}
  let active = language === 'es';
  if (active) {
    root.lang = 'es';
    root.dir = 'ltr';
    try {localStorage.setItem(pref,'es')} catch {}
  }
  const localeMenus = '#portal-language,#lang,#qglang,#langsel';
  const normalize = s => s.replace(/\s+/g,' ').trim();
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function translated(s) {
    const k=normalize(s);
    if(!Object.hasOwn(pack.text,k)) return s;
    return s.match(/^\s*/)[0]+pack.text[k]+s.match(/\s*$/)[0];
  }
  const t = s => active ? translated(s) : s;
  const attributes=['placeholder','aria-label','aria-description','title','alt','data-confirm'];
  const slots=[],langs=[];
  const skip='script,style,svg,noscript,textarea,[contenteditable],'+localeMenus+' option';
  function collect(container, keyed) {
    // Record only source nodes present before any user data is loaded.
    const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
    let n;
    while((n=walker.nextNode())) {
      const parent=n.parentElement;
      if(!n.data.trim()||!parent||parent.closest(skip))continue;
      if (!keyed && parent.closest('[data-tk],[data-k],[data-i18n]'))continue;
      const v=translated(n.data);
      if(v===n.data)continue;
      if (keyed)n.data=v;
      else slots.push([n,null,n.data,v]);
    }
    for(const el of container.querySelectorAll('[placeholder],[aria-label],[aria-description],[title],[alt],[data-confirm],[data-fill]')){
      for(const a of attributes)if(el.hasAttribute(a)){
        const en=el.getAttribute(a),es=translated(en);
        if(en===es)continue;
        if(keyed)el.setAttribute(a,es);else slots.push([el,a,en,es]);
      }
      if(!keyed && el.dataset.fill) {
        const data=JSON.parse(el.dataset.fill);
        for(const key in data)if(typeof data[key]==='string')data[key]=translated(data[key]);
        slots.push([el,'data-fill',el.dataset.fill,JSON.stringify(data)]);
      }
    }
  }
  let captured=false, applied=false, title='';
  function capture(){
    if(captured)return;
    captured=true;
    title=document.title;
    collect(document.body,false);
    for (const el of document.querySelectorAll('body [lang="en"]:not(option)'))langs.push(el);
    for (const el of document.querySelectorAll('script[data-scenarios]')){
      const rows=JSON.parse(el.textContent);
      slots.push([el.firstChild,null,el.textContent,JSON.stringify(rows.map(row=>row.map(translated)))]);
    }
  }
  function apply(code){
    capture();
    active=code==='es';
    if(active===applied)return;
    applied=active;
    if(active||root.lang==='es')root.lang=code||'en-CA';
    if(active)root.dir='ltr';
    for(const [el,attr,en,es] of slots){
      const val=active?es:en;
      if(attr)el.setAttribute(attr,val);else el.data=val;
    }
    for(const el of langs) if(active||el.lang==='es')el.lang=active?'es':'en';
    if(active) document.title=translated(title);
    else if(document.title===translated(title))document.title=title;
  }
  function content(deferCapture){
    if(!deferCapture)capture();
    const data={};
    for(const el of document.querySelectorAll('[data-tk]')){
      const key=el.dataset.tk;
      el.__guideOriginal=el.innerHTML;
      const copy=el.cloneNode(true);
      collect(copy,true);
      for(const a of copy.querySelectorAll('a')) for(const attr of [...a.attributes])a.removeAttribute(attr.name);
      for(const e of copy.querySelectorAll('[lang=en]'))e.lang='es';
      const value=copy.innerHTML;
      data[key]=value;
      el.__guideSpanish=value;
    }
    return data;
  }
  function links(){
    for(const a of document.links){
      const h=a.getAttribute('href');
      if(!h||!/^([\w-]+\.html|\.\/)(?:[?#]|$)/.test(h))continue;
      if(!active&&!a.hasAttribute('data-es-link'))continue;
      const u=new URL(h,location.href);
      if(active){
        u.searchParams.set('lang','es');
        a.setAttribute('data-es-link','');
      } else {
        if(u.searchParams.get('lang')==='es')u.searchParams.delete('lang');
        a.removeAttribute('data-es-link');
      }
      a.setAttribute('href',h.split(/[?#]/)[0]+u.search+u.hash);
    }
  }
  function sync(code){
    const old=active;
    apply(code);
    if(active||old||document.querySelector('[data-es-link]')) {
      const u=new URL(location.href);
      if(code)u.searchParams.set('lang',code);else u.searchParams.delete('lang');
      try{history.replaceState(history.state,'',u)}catch{}
      links();
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    if(!captured)apply(language);
    if(!active)return;
    links();
    // A few print dialogs follow the main script in the source.
    for(const dialog of document.querySelectorAll('#px-child')){
      if(!dialog.querySelector('input,textarea'))collect(dialog,true);
    }
  });
  return {t,fold,apply,sync,content,capture,pack,get active(){return active}};
})();
