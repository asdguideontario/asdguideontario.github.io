// Brief coaching for parents, in the language of the open guide.
(()=>{
 const d=document;
 window.familyPraise=()=>{
  const t=window.familyLocale.t;
  const shell=d.createElement('details');shell.className='family-praise';
  const add=(tag,text,parent=shell)=>{const n=d.createElement(tag);n.textContent=text;parent.append(n);return n};
  const head=add('summary','');
  add('strong',t('Parent tip · Praise the small step','Consejo para familias · Reconozca los pequeños pasos'),head);
  add('span',t('“You opened your book even though starting felt hard.”','«Abriste el libro aunque te costaba empezar».'),head);
  const list=add('ul','');
  for(const [label,example] of t([
   ['Notice everyday efforts.','Say what you saw while it’s fresh. “You waited while I finished talking. Thank you.”'],
   ['Name the first step.','If the goal is getting dressed, notice one sock. “You found your socks all by yourself.”'],
   ['Recognise a strategy.','“That question was tricky. You asked for help and tried a new way.” You can notice a strategy even when the answer is wrong.'],
   ['Let small slips pass.','If a pencil rolls away, help pick it up. When your child returns, try “You found your place again.” Respond to distress or unsafe behaviour right away.'],
   ['Make it comfortable.','Offer specific, sincere feedback often. If praise feels uncomfortable, ask whether a quiet nod, a note or a thumbs-up feels better. Respect a request to stop.']
  ],[
   ['Fíjese en el esfuerzo diario.','Diga lo que observó en el momento. «Esperaste a que terminara de hablar. Gracias».'],
   ['Reconozca el primer paso.','Si la meta es vestirse, empiece por los calcetines. «Encontraste los calcetines sin ayuda».'],
   ['Reconozca la estrategia.','«Era una pregunta difícil. Pediste ayuda y probaste otra forma». Puede reconocer la estrategia aunque la respuesta sea incorrecta.'],
   ['Deje pasar los pequeños tropiezos.','Si se cae el lápiz, ayude a recogerlo. Cuando su hijo retome la tarea, pruebe «Volviste a encontrar dónde ibas». Atienda enseguida el malestar o los riesgos.'],
   ['Adáptese a su hijo.','Reconozca el esfuerzo con frecuencia y sinceridad. Si los elogios incomodan, pregunte si prefiere un gesto, una nota o el pulgar hacia arriba. Si le pide que pare, respételo.']
  ])){
   const item=add('li','',list);add('strong',label+' ',item);item.append(d.createTextNode(example))
  }
  return shell
 };
 if(d.body.hasAttribute('data-quiet-guide')){
  const render=()=>{
   const area=d.querySelector('#find .asd-r4-situations');
   if(!area)return;
   d.querySelector('#find>.family-praise')?.remove();area.after(window.familyPraise())
  };
  window.addEventListener('load',render);
  new MutationObserver(render).observe(d.documentElement,{attributes:true,attributeFilter:['lang']})
 }
})();
