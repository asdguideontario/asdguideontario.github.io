// Original pictograms, shared by both guides. No external fonts, image requests or vendor symbol sets.
(()=>{
 'use strict';
 const ink='#19354a',white='#fff',green='#8dd8bd',blue='#90cdf3',peach='#ffbf91',gold='#ffda79',purple='#b9b1ed',red='#f37b74';
 const p=(d,f='none',w=3)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>',
 c=(x,y,r,f=white)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>',
 r=(x,y,w,h,rx,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'"/>',
 person=(x,y,f=blue,skin=gold)=>c(x,y,7,skin)+p('M'+(x-10)+' '+(y+30)+'v-10a10 10 0 0 1 20 0v10z',f),
 personSmall=(x,y,f)=>c(x,y,5,gold)+p('M'+(x-7)+' '+(y+21)+'v-7a7 7 0 0 1 14 0v7z',f),
 cloud=p('M7 15a7 7 0 0 1 7-7h36a7 7 0 0 1 7 7v22a7 7 0 0 1-7 7H32L18 55V44h-4a7 7 0 0 1-7-7Z',blue),
 heart=p('M32 55C23 45 6 36 6 22 6 6 25 4 32 17 39 4 58 6 58 22 58 36 41 46 32 55Z',red),
 time=c(32,32,23,white)+p('M32 16v16l11 6', 'none',4);
 // Repeat the same two people in the near and space symbols. The gap carries
 // the meaning even without colour. Use the same pictures at every size.
 const child=(x,y,shirt,skin,hair,flip=false)=>'<g transform="translate('+x+' '+y+') scale('+(flip?-1:1)+' 1)" stroke-width="2.6">'+
  p('M-9 30v-9c0-12 18-12 18 0v9Z',shirt,2.6)+
  c(0,4,9,skin)+p('M-9 6Q-12-5-2-6Q7-8 9 0Q4 2 0-1Q-3 4-9 6Z',hair,2.3)+
  '<circle cx="4" cy="5" r="1.3" stroke="none" fill="'+ink+'"/></g>';
 const pair=(a,b)=>child(a,21,blue,'#ffc594','#644635')+child(b,23,green,'#e4a476','#382f34',true);
 const line=(d)=>'<path d="'+d+'" stroke-dasharray="2 5" stroke-width="2.6"/>';
 const shapes={
 yes:c(32,32,24,green)+p('M18 33l10 10 19-23','none',5),
 no:c(32,32,24,white)+p('M21 21l22 22m0-22L21 43','none',6),
 stop:p('M21 5h22l16 16v22L43 59H21L5 43V21Z',red)+p('M23 45 15 32c-2-5 2-7 5-4l4 4V18a3 3 0 0 1 6 0v9-12a3 3 0 0 1 6 0v12-9a3 3 0 0 1 6 0v11-6a3 3 0 0 1 6 0v12q0 6-7 13H28Z',white,2),
 help:person(24,22,blue)+p('M33 39q11-5 11-22h8c0 14-2 24-18 32',blue)+p('M44 17V8m5 9V6m4 12 4-7M10 16 5 12m9-2-1-5'),
 rest:c(32,32,24,blue)+r(21,18,7,28,2,white)+r(36,18,7,28,2,white),
 done:r(9,8,46,48,8,white)+p('M11 21h42M18 33l9 10 19-19','none',4)+p('M19 8v7m13-7v7m13-7v7'),
 space:pair(12,52)+p('M25 43v6h14v-6','none',2.6)+line('M32 18V39'),
 quiet:p('M8 25h10l13-12v38L18 39H8z',blue)+p('M41 24l15 16m0-16L41 40','none',4),
 near:pair(21,43),
 more:c(32,32,24,green)+p('M18 32h28M32 18v28','none',5),
 time:p('M15 9h34c0 13-9 20-14 23 5 3 14 10 14 23H15c0-13 9-20 14-23-5-3-14-10-14-23Z',white)+p('M19 19h26L32 31Z M20 51l12-12 12 12Z',gold,2)+p('M10 8h44M10 56h44','none',5),
 different:p('M7 21h45l-8-8m8 8-8 8M57 43H12l8 8m-8-8 8-8','none',4),
 see:p('M5 32q27-35 54 0-27 35-54 0Z',white)+c(32,32,11,blue)+c(32,32,4,ink),
 listen:p('M15 29C10 1 51-1 51 23c0 11-12 13-14 24-2 12-18 12-20 1',peach)+p('M23 23c2-12 20-11 19 1 0 9-10 9-12 17M24 28q8-1 9 6'),
 later:time+p('M36 5h20v20L47 16Z',gold),
 watch:personSmall(14,32,green)+p('M27 20q16-20 32 0-16 20-32 0Z',white)+c(43,20,6,blue),
 play:personSmall(13,18,blue)+personSmall(51,18,green)+c(32,46,11,gold)+p('M22 43q12-2 18 10m-13 2q7-12 16-11','none',2),
 toilet:p('M12 10h12v23H12Zm2 23h39c-1 11-7 15-13 15v8H23l3-9q-9-4-12-14Z',white)+p('M25 32h28v5H25Z',blue)+p('M16 15h4'),
 drink:p('M13 16h38l-5 40H18Z',white)+p('M16 29q8-5 17 0t16 0l-3 27H18Z',blue,2)+p('M34 36V9l14-4'),
 eat:p('M8 9v12q0 7 7 7t7-7V9m-7 0v46M48 28v27m-7-37c0-18 15-18 15 0a7.5 10 0 0 1-15 0Z',white)+c(31,37,11,gold),
 hurt:p('M32 4l6 15 14-9-6 16 14 5-15 6 8 15-16-7-5 15-6-15-14 8 6-16-15-6 15-6-7-15 15 9Z',red)+p('M32 22v12m0 7v1','none',4),
 hug:person(23,23,blue)+person(42,22,green)+p('M13 39q13 12 29 4m10-5Q39 50 22 42','none',5),
 outside:p('M7 55h50M44 36v18M7 40h20m-8-8 8 8-8 8')+p('M36 39a9 9 0 0 1-4-17c-1-19 23-19 22 0 12 6 6 20-4 17Z',green),
 room:p('M6 56V25Q6 7 23 7H41Q58 7 58 25V56Z','#e3f3ff',2.7)+child(31,21,blue,'#ffc594','#644635')+r(13,45,38,11,5,green)+p('M15 34q9 0 8 10m26-10q-9 0-8 10','none',2.7),
 ask:cloud+p('M25 22c0-11 15-10 15-2 0 7-8 5-8 11m0 6v.2','none',4),
 talk:cloud+c(20,26,2,ink)+c(32,26,2,ink)+c(44,26,2,ink),
 timer:c(32,35,22,white)+p('M32 35V14a21 21 0 1 1-17 33Z',peach,2)+p('M26 6h12m-6 1v5m18 6 4-4M32 35l8 4'),
 headphones:p('M9 37V29a23 23 0 0 1 46 0v8')+r(6,30,14,24,5,blue)+r(44,30,14,24,5,blue),
 home:p('M5 29 32 6l27 23M11 25v31h42V25',peach)+p('M26 56V35h12v21',white),
 book:p('M32 17Q21 9 5 12v37q15-3 27 5 12-8 27-5V12q-16-3-27 5Z',white)+p('M32 17v37M12 22l13 2m-13 7 13 2m14-9 13-2m-13 11 13-2'),
 pencil:p('M9 55l4-15L45 8q4-4 8 0l4 4q3 3 0 7L25 51Z',gold)+p('m13 40 12 11m12-35 12 11m-38 21 5 5'),
 bag:r(13,16,38,42,9,blue)+p('M25 16V8h14v8M13 32H7v16h6m38-16h6v16h-6')+r(20,33,24,16,4,gold)+p('M21 39h22'),
 shoes:p('M7 22h17q6 13 25 15 9 1 9 11v5H7Z',blue)+p('M7 46h50M28 27l-6 5m13 0-5 5'),
 screen:r(5,10,54,36,5,blue)+p('M32 46v8m-10 0h20')+p('M26 18v20l17-10Z',white),
 toy:c(17,14,8,peach)+c(47,14,8,peach)+c(32,41,16,peach)+c(32,24,17,peach)+c(26,22,1,ink)+c(38,22,1,ink)+p('M29 29h6l-3 3z',ink),
 basket:p('M7 24h50l-7 30H14ZM18 24 28 9m18 15L36 9',green)+p('M20 32l3 13m9-13v13m12-13-3 13'),
 brush:p('M8 22h43q5 0 5 5t-5 5H8Z',blue)+p('M9 22V10h19v12m-13 0V10m7 0V10',white),
 night:p('M49 45A24 24 0 0 1 27 7C-4 17 7 65 40 54Z',gold)+p('M46 10v12m-6-6h12m-1 12v7m-4-4h9'),
 song:p('M23 44V16l28-7v28M23 24l28-7')+c(16,45,7,blue)+c(44,38,7,blue),
 shirt:p('M22 9q10 13 20 0l15 8-5 13-8-3v28H20V27l-8 3-5-13Z',green),
 bed:p('M7 53V13m50 40V35H7v11h50M11 34V23h14v11m0 0V21h25q7 0 7 7v7Z',blue),
 car:p('M7 26l8-13h34l8 13v20H7ZM8 26h48',blue)+c(18,36,4,white)+c(46,36,4,white)+p('M14 46v6h7v-6m22 0v6h7v-6'),
 wash:p('M9 27V15h30q8 0 8 8v4H34v-4H9m13-8V8m-7 0h14',blue)+p('M41 33q-16 21 0 21t0-21Z',blue),
 snack:p('M32 11 5 36h54ZM6 37v11h52V37',gold)+p('M6 42h52','none',3),
 happy:c(32,32,24,gold)+c(23,25,2,ink)+c(41,25,2,ink)+p('M21 39q11 13 22 0'),
 sad:c(32,32,24,blue)+c(23,25,2,ink)+c(41,25,2,ink)+p('M21 45q11-13 22 0'),
 love:heart,
 key:c(20,21,13,gold)+p('M29 31l24 24 6-6-6-6 3-3-6-6-3 3-12-12',gold)+c(17,18,4,white),
 folder:p('M6 15h19l6 6h26v31H6Z',gold)+p('M6 27h51',ink),
 sheet:p('M14 6h25l12 12v40H14ZM39 6v13h12',white)+p('M22 28h20m-20 9h20m-20 9h13'),
 sock:p('M26 6h21v33L24 56C11 62 3 45 14 39l12-8Z',green)+p('M26 14h21M15 39l9 15m13-10q-3-11 10-12'),
 bus:r(8,9,48,42,7,gold)+r(14,16,36,17,2,white)+p('M32 16v17M15 51v5h7v-5m20 0v5h7v-5')+c(18,42,3,white)+c(46,42,3,white),
 puzzle:p('M8 14h16c-4-14 20-14 16 0h13v13c-13-4-13 19 0 15v13H8V42c13 4 13-19 0-15Z',purple),
 ball:c(32,32,25,white)+p('M32 20l11 9-4 12H25l-4-12Z',ink)+p('M32 20V7M21 29 9 23m16 18-8 11m22-11 8 11m-4-23 12-6'),
 bowl:p('M6 27h52Q54 53 32 53T6 27Z',blue)+p('M8 35h48M36 27 50 9m-30 44h24'),
 bath:p('M6 29h52l-5 14q-2 6-8 6H19q-6 0-9-7Z',blue)+p('M16 49v6m32-6v6M12 29V13q7-9 12 1')+c(40,23,6,white)+c(50,13,4,white),
 box:p('M7 16 32 6l25 10v32l-25 10L7 48Z',peach)+p('M7 16l25 11 25-11M32 27v31M19 11l25 11v12'),
 coat:p('M24 7h16l14 9 5 29-10 2-5-15v25H20V32l-5 15L5 45l5-29Z',blue)+p('M24 7l8 12 8-12M32 19v38M20 43l7-5m17 5-7-5'),
 slide:p('M5 55 38 14h11L16 55Z',gold)+p('M38 14V6h14v49M38 28v27m0-18h14m-14 9h14')
 };
 // Navigation symbols are separate from the child's editable vocabulary.
 const navigation={
  pause:r(6,9,39,47,5,white)+p('M14 22h20M14 30h13M14 38h11','none',2.6)+p('M28 9h10v12l-5-4-5 4Z',green,2.2)+c(44,43,15,gold)+p('M40 38v10m8-10v10','none',4),
  cards:'<g transform="rotate(-13 28 33)">'+r(9,9,34,44,4,blue)+'</g>'+r(22,12,34,46,4,white)+p('M29 33l7 7 13-16','none',4)+p('M30 50h18','none',2.5),
  board:r(4,6,56,52,6,white)+p('M32 7v50M5 32h54','none',2.5)+c(18,19,7,gold)+p('M40 19l4 4 7-9','none',3)+r(11,39,14,12,2,blue)+p('M46 52c-18-11-6-18 0-12 6-6 18 1 0 12Z',red,2),
  first:r(4,11,26,42,4,white)+r(34,11,26,42,4,white)+p('M4 21h26M34 21h26')+p('M10 37l5 5 9-12','none',3.5)+c(47,36,8,gold)+p('M47 28q-4 8 0 16m-8-8h16','none',2),
  schedule:r(7,8,50,49,6,white)+p('M8 21h48M20 5v10m24-10v10')+c(21,32,5,gold)+c(21,46,5,green)+p('M33 32h15M33 46h15'),
  checklist:r(12,9,40,49,5,white)+r(22,5,20,10,3,green)+p('M18 26l4 4 6-8m5 5h11M18 42l4 4 6-8m5 5h11'),
  search:c(27,26,19,blue)+p('M41 40l15 15','none',7)+p('M16 25q1-9 10-10', 'none',3),
  school:p('M5 25 32 7l27 18M10 22v34h44V22',gold)+p('M26 56V39h12v17',white)+c(32,24,6,white)+p('M16 34h3m26 0h3'),
  assessment:r(9,9,36,47,4,white)+r(18,5,18,9,2,blue)+p('M17 24h17M17 32h9M17 40h5')+c(41,40,12,green)+p('M50 49l9 9','none',5),
  ages:personSmall(16,32,green)+person(40,20,blue)+p('M8 19h14M32 7h16','none',2.5),
  plan:r(6,8,52,48,7,white)+c(21,22,7,gold)+p('M36 22h14M14 39l6 6 10-14m6 9h14'),
  chat:cloud+p('M18 20h29m-29 9h17')
 };
 const map={'🔑':'key','📁':'folder','📄':'sheet','🧦':'sock','🚌':'bus','🧩':'puzzle','⚽':'ball','🥣':'bowl','🛁':'bath','📦':'box','🛋':'rest','🧥':'coat','🛝':'slide','🗣':'talk','🙋':'help','🤝':'help','⏸':'rest','🌿':'rest','✅':'done','⏳':'time','👍':'yes','👎':'no','➕':'more','✋':'stop','🚽':'toilet','🥤':'drink','💧':'drink','🍎':'eat','🍽':'eat','🤕':'hurt','🤫':'quiet','🔇':'quiet','🤗':'hug','🌳':'outside','🫧':'space','↔':'space','🎧':'headphones','🏠':'home','✏':'pencil','📖':'book','🎒':'bag','👟':'shoes','🎮':'screen','📱':'screen','📺':'screen','🧸':'toy','🧺':'basket','🪥':'brush','🌙':'night','🎵':'song','👕':'shirt','🛏':'bed','🚗':'car','🧼':'wash','🥪':'snack','❓':'ask','💬':'talk','😊':'happy','😢':'sad','❤':'love','👂':'listen','🕓':'later','🔄':'different','👀':'see','🪑':'near'};
 // Additional actions for the task and routine pickers. Keep the communication board order intact.
 Object.assign(navigation,{
  cut:c(15,45,8,green)+c(35,49,8,blue)+p('M19 38 50 9 35 32 21 40ZM31 42 12 7 29 24 35 41Z',white)+c(28,31,2,ink),
  glue:r(17,23,30,34,6,white)+r(23,15,18,8,2,blue)+p('M26 15 29 5h6l3 10Z',gold)+p('M32 29q-8 10-7 14a7 7 0 0 0 14 0q1-4-7-14Z',peach),
  ruler:p('M4 43 44 3 60 19 20 59Z',gold)+p('m12 35 7 7m1-15 4 4m4-12 7 7m1-15 4 4'),
  maths:r(11,5,42,54,5,green)+r(17,11,30,12,2,white)+p('M19 34h10m-5-5v10m12-5h9M20 45l8 8m0-8-8 8m16-6h9m-9 5h9'),
  checkWork:r(10,5,42,54,5,white)+p('M19 18h24M19 27h20')+p('M20 41l8 8 16-17','none',5),
  bin:p('M14 20h36l-4 37H18Z',blue)+r(9,13,46,7,3,green)+p('M25 13V7h14v6M25 29l1 19m6-19v19m7-19-1 19'),
  stretch:c(32,12,7,peach)+p('M23 24Q32 19 41 24l-2 16H25Z',green)+p('M23 25 12 18l-6-9m35 16 11-7 6-9M28 40 17 57m19-17 11 17','none',4),
  tidy:r(6,30,52,28,4,blue)+p('M7 30 15 22h34l8 8M32 5v30m-8-8 8 9 8-9')+r(23,43,18,7,2,white),
  circleIt:r(10,5,44,54,4,white)+p('M19 16h26M19 32h8m9 0h9M19 48h23')+'<ellipse cx="23" cy="32" rx="12" ry="10" fill="none" stroke="#b95626" stroke-width="3"/>'
 });
 Object.assign(map,{'✂':'cut','🧴':'glue','📏':'ruler','🧮':'maths','☑':'checkWork','🗑':'bin','🙆':'stretch','📥':'tidy','⭕':'circleIt'});
 // One picture vocabulary for lists, communication boards and printable routines.
 const devices=[
  ['📲','tablet','Tablet / iPad','Tableta / iPad'],
  ['📱','phone','Phone','Teléfono'],
  ['💻','computer','Computer','Computadora'],
  ['📺','screen','TV','Televisión'],
  ['🎮','game','Video game','Videojuego']
 ];
 const deviceName=(emoji,es)=>devices.find(row=>row[0]===emoji)?.[es?3:2];
 shapes.tablet=r(4,10,56,44,6,blue)+r(10,16,40,32,2,white)+c(55,32,1.2,ink)+p('M25 23v18l14-9Z',green,2.5);
 shapes.phone=r(16,4,32,56,6,green)+r(20,11,24,38,2,white)+c(32,54,1.2,ink)+p('M27 18h11m-11 7h7','none',2.5);
 shapes.computer=r(10,9,44,33,3,blue)+r(15,14,34,23,1,white)+p('M10 42 4 53h56l-6-11Z',blue)+p('M27 48h10');
 shapes.game=p('M22 16H42Q53 12 56 29l3 13c2 11-7 13-13 6l-6-8H24l-6 8C12 55 3 53 5 42l3-13q3-17 14-13Z',green)+p('M15 28h12m-6-6v12')+c(41,30,3,white)+c(48,24,3,gold);
 for(const [emoji,k] of devices)map[emoji]=k;
 const cardKeys='help rest done time yes no more stop toilet drink eat hurt quiet hug play outside'.split(' ');
 const key=g=>map[String(g).replace(/\uFE0F/g,'')];
 function svg(k){
  if(!Object.hasOwn(shapes,k)&&!Object.hasOwn(navigation,k))return '';
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="ac-symbol" data-picture="'+k+'" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+(shapes[k]||navigation[k])+'</svg>'
 }
 function put(n,k){
  if(!n||(!Object.hasOwn(shapes,k)&&!Object.hasOwn(navigation,k)))return;
  n.innerHTML=svg(k);n.dataset.acSymbol=k;
 }
 // An emoji may mean something different in an existing activity picker.
 const activity=g=>['👍','🤝','🍽️','🍽'].includes(g)?'':g==='🧩'?'play':key(g);
 window.familySymbols={devices,deviceName,svg,key,put,activity,cardKeys,keys:Object.keys(shapes)};
})();
