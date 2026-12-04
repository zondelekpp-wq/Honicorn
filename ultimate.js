/* Honicorn – ULTIMATE OPTION for the Problem Crusher (rage-o-meter 9–10). © 2026 Piotr Żondełek. All rights reserved. */
'use strict';
const ULT_TX={
en:{btn:"☢️ ULTIMATE OPTION",hold:"Hold for 3 seconds…",early:"Too soon! Hold it longer 😤",shout1:"DON'T DO IT…",shout2:"…DO IT!!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"Grandma with a Slipper",n_whale:"Whale of Justice",n_hotline:"Exile to the Hotline",n_avengers:"The Destruction Avengers",
 sorry:"Sorry, got a bit carried away 😳",sneeze:"A-CHOO!",mercy:"Mercy!!!",slap:"SLAP!",grannyBye:"And don't let me see you here again!",whaleSorry:"Oops… sorry",
 important:"Your call is important to us.",queue:"You are number {n} in the queue",thanks:"Thank you for your patience! 🙂",tiny:"okay, okay, I'm leaving…",flick:"Flick it away! 👆",tapHint:"Tap to help Grandma! 👆",
 nice:["That was a level-10 problem. Now it's level zero.","You earned that ultimate option. Breathe out.","Even legends need the big button sometimes.","Epic. Your shoulders can drop now.","The problem has been officially cancelled."],
 mean:["A 10? For THAT? I had to call in backup.","You needed a whale. A WHALE. Think about that.","Honestly, Grandma did all the work.","The ultimate option for a tiny problem. Very you.","Next time get angry at something bigger."]},
pl:{btn:"☢️ OPCJA OSTATECZNA",hold:"Przytrzymaj 3 sekundy…",early:"Za wcześnie! Trzymaj dłużej 😤",shout1:"NIE RÓB TEGO…",shout2:"…ZRÓB TO!!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"Babcia z kapciem",n_whale:"Wieloryb Sprawiedliwości",n_hotline:"Zesłanie na infolinię",n_avengers:"Avengersi Zniszczenia",
 sorry:"Przepraszam, poniosło mnie 😳",sneeze:"A-PSIK!",mercy:"Litości!!!",slap:"PAC!",grannyBye:"I żebym cię tu więcej nie widziała!",whaleSorry:"Ups… przepraszam",
 important:"Twoje zgłoszenie jest dla nas ważne.",queue:"Jesteś {n}. w kolejce",thanks:"Dziękujemy za cierpliwość! 🙂",tiny:"dobra, dobra, już idę…",flick:"Prztyknij go! 👆",tapHint:"Stukaj, pomóż babci! 👆",
 nice:["To był problem na 10. Teraz jest na zero.","Należała ci się ta opcja ostateczna. Wydech.","Nawet legendy czasem potrzebują wielkiego guzika.","Epicko. Ramiona mogą już opaść.","Problem został oficjalnie odwołany."],
 mean:["Dziesiątka? Za TO? Trzeba było wzywać posiłki.","Potrzebny był wieloryb. WIELORYB. Pomyśl o tym.","Szczerze? Całą robotę odwaliła babcia.","Opcja ostateczna na taki problemik. Typowe.","Następnym razem wkurz się na coś większego."]},
de:{btn:"☢️ LETZTE OPTION",hold:"3 Sekunden gedrückt halten…",early:"Zu früh! Länger halten 😤",shout1:"TU ES NICHT…",shout2:"…TU ES!!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"Oma mit Pantoffel",n_whale:"Wal der Gerechtigkeit",n_hotline:"Verbannung in die Hotline",n_avengers:"Die Zerstörungs-Avengers",
 sorry:"Sorry, bin etwas ausgerastet 😳",sneeze:"HATSCHI!",mercy:"Gnade!!!",slap:"PATSCH!",grannyBye:"Und lass dich hier nie wieder blicken!",whaleSorry:"Ups… Entschuldigung",
 important:"Ihr Anliegen ist uns wichtig.",queue:"Sie sind Nummer {n} in der Warteschlange",thanks:"Vielen Dank für Ihre Geduld! 🙂",tiny:"schon gut, schon gut, ich geh ja…",flick:"Schnipp es weg! 👆",tapHint:"Tippen – hilf der Oma! 👆",
 nice:["Das war ein Zehner-Problem. Jetzt ist es null.","Diese letzte Option hast du dir verdient. Ausatmen.","Auch Legenden brauchen mal den großen Knopf.","Episch. Die Schultern dürfen jetzt sinken.","Das Problem wurde offiziell abgesagt."],
 mean:["Eine 10? Dafür? Da musste Verstärkung her.","Du hast einen Wal gebraucht. Einen WAL. Denk mal drüber nach.","Ehrlich, die Oma hat die ganze Arbeit gemacht.","Letzte Option für so ein Problemchen. Typisch.","Nächstes Mal ärger dich über was Größeres."]},
es:{btn:"☢️ OPCIÓN DEFINITIVA",hold:"Mantén pulsado 3 segundos…",early:"¡Demasiado pronto! Mantén más 😤",shout1:"NO LO HAGAS…",shout2:"…¡¡¡HAZLO!!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"La abuela con la chancla",n_whale:"La Ballena de la Justicia",n_hotline:"Exilio a la línea de atención",n_avengers:"Los Vengadores de la Destrucción",
 sorry:"Perdón, se me fue un poco 😳",sneeze:"¡ACHÍS!",mercy:"¡¡¡Piedad!!!",slap:"¡ZAS!",grannyBye:"¡Y que no te vuelva a ver por aquí!",whaleSorry:"Ups… perdón",
 important:"Su llamada es importante para nosotros.",queue:"Usted es el número {n} en la cola",thanks:"¡Gracias por su paciencia! 🙂",tiny:"vale, vale, ya me voy…",flick:"¡Dale un capirotazo! 👆",tapHint:"¡Toca para ayudar a la abuela! 👆",
 nice:["Era un problema de 10. Ahora es de cero.","Te ganaste la opción definitiva. Exhala.","Hasta las leyendas necesitan el botón grande.","Épico. Ya puedes bajar los hombros.","El problema ha sido cancelado oficialmente."],
 mean:["¿Un 10? ¿Por ESO? Hubo que llamar refuerzos.","Necesitaste una ballena. UNA BALLENA. Piénsalo.","Sinceramente, la abuela hizo todo el trabajo.","Opción definitiva para un problemita. Muy tú.","La próxima vez enfádate con algo más grande."]},
fr:{btn:"☢️ OPTION ULTIME",hold:"Maintiens 3 secondes…",early:"Trop tôt ! Maintiens plus longtemps 😤",shout1:"NE FAIS PAS ÇA…",shout2:"…FAIS-LE !!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"Mamie à la pantoufle",n_whale:"La Baleine de la Justice",n_hotline:"Exil au service client",n_avengers:"Les Avengers de la Destruction",
 sorry:"Pardon, ça m'a un peu échappé 😳",sneeze:"ATCHOUM !",mercy:"Pitié !!!",slap:"PAF !",grannyBye:"Et que je ne te revoie plus ici !",whaleSorry:"Oups… pardon",
 important:"Votre appel est important pour nous.",queue:"Vous êtes le numéro {n} dans la file",thanks:"Merci de votre patience ! 🙂",tiny:"bon, bon, je m'en vais…",flick:"Une pichenette ! 👆",tapHint:"Tape pour aider Mamie ! 👆",
 nice:["C'était un problème à 10. Maintenant c'est zéro.","Tu as mérité l'option ultime. Expire.","Même les légendes ont besoin du gros bouton.","Épique. Tes épaules peuvent redescendre.","Le problème a été officiellement annulé."],
 mean:["Un 10 ? Pour ÇA ? Il a fallu appeler des renforts.","Il t'a fallu une baleine. UNE BALEINE. Réfléchis-y.","Franchement, Mamie a fait tout le boulot.","L'option ultime pour un petit problème. Tellement toi.","La prochaine fois, énerve-toi contre un truc plus gros."]},
zh:{btn:"☢️ 终极选项",hold:"按住 3 秒……",early:"太早了！再按久一点 😤",shout1:"别这么做……",shout2:"……干吧！！！",
 n_honicorn:"超级 HONICORN",n_granny:"拿拖鞋的奶奶",n_whale:"正义鲸鱼",n_hotline:"发配客服热线",n_avengers:"毁灭复仇者联盟",
 sorry:"不好意思，有点激动了 😳",sneeze:"阿嚏！",mercy:"饶命啊！！！",slap:"啪！",grannyBye:"别让我再在这儿看见你！",whaleSorry:"哎呀……对不起",
 important:"您的来电对我们非常重要。",queue:"您是队列中的第 {n} 位",thanks:"感谢您的耐心等待！🙂",tiny:"好啦好啦，我走就是了……",flick:"把它弹飞！👆",tapHint:"点屏幕帮奶奶！👆",
 nice:["这是个 10 分的问题，现在是 0 分了。","这个终极选项是你应得的。呼气。","传奇人物有时也需要大按钮。","太史诗了。肩膀可以放松了。","这个问题已被正式取消。"],
 mean:["10 分？就为了这个？还得叫援兵。","你居然需要一头鲸鱼。鲸鱼！好好想想吧。","说实话，活儿全是奶奶干的。","小问题也用终极选项，真像你。","下次找个大点的东西生气吧。"]},
uk:{btn:"☢️ ОСТАТОЧНИЙ ВАРІАНТ",hold:"Утримуй 3 секунди…",early:"Зарано! Тримай довше 😤",shout1:"НЕ РОБИ ЦЬОГО…",shout2:"…ЗРОБИ ЦЕ!!!",
 n_honicorn:"HONICORN УЛЬТРА",n_granny:"Бабуся з капцем",n_whale:"Кит Справедливості",n_hotline:"Заслання на гарячу лінію",n_avengers:"Месники Руйнування",
 sorry:"Вибач, мене трохи понесло 😳",sneeze:"АПЧХИ!",mercy:"Змилуйтеся!!!",slap:"ЛЯП!",grannyBye:"І щоб я тебе тут більше не бачила!",whaleSorry:"Ой… вибачте",
 important:"Ваш дзвінок дуже важливий для нас.",queue:"Ваш номер у черзі: {n}",thanks:"Дякуємо за терпіння! 🙂",tiny:"добре, добре, вже йду…",flick:"Клацни його! 👆",tapHint:"Тисни, допоможи бабусі! 👆",
 nice:["Це була проблема на 10. Тепер вона на нулі.","Цей остаточний варіант був тобі потрібен. Видих.","Навіть легендам інколи потрібна велика кнопка.","Епічно. Плечі вже можна опустити.","Проблему офіційно скасовано."],
 mean:["10? Через ЦЕ? Довелося кликати підкріплення.","Тобі знадобився кит. КИТ. Подумай про це.","Чесно, всю роботу зробила бабуся.","Остаточний варіант для такої дрібниці. Дуже в твоєму стилі.","Наступного разу злись на щось більше."]},
lv:{btn:"☢️ GALĒJĀ IESPĒJA",hold:"Turi nospiestu 3 sekundes…",early:"Par agru! Turi ilgāk 😤",shout1:"NEDARI TO…",shout2:"…DARI TO!!!",
 n_honicorn:"HONICORN ULTRA",n_granny:"Vecmāmiņa ar čību",n_whale:"Taisnības valis",n_hotline:"Izsūtīšana uz uzziņu tālruni",n_avengers:"Iznīcināšanas Atriebēji",
 sorry:"Piedod, mazliet aizrāvos 😳",sneeze:"APČI!",mercy:"Žēlastību!!!",slap:"PLIKŠ!",grannyBye:"Un lai es tevi te vairs neredzu!",whaleSorry:"Ups… atvainojos",
 important:"Jūsu zvans mums ir svarīgs.",queue:"Jūs esat {n}. rindā",thanks:"Paldies par pacietību! 🙂",tiny:"labi, labi, jau eju…",flick:"Aizsit to prom! 👆",tapHint:"Pieskaries, palīdzi vecmāmiņai! 👆",
 nice:["Tā bija problēma uz 10. Tagad tā ir uz nulles.","Šī galējā iespēja tev pienācās. Izelpo.","Pat leģendām dažreiz vajag lielo pogu.","Episki. Pleci tagad var atslābt.","Problēma ir oficiāli atcelta."],
 mean:["Desmit? Par TO? Vajadzēja saukt papildspēkus.","Tev vajadzēja vali. VALI. Padomā par to.","Godīgi, visu darbu izdarīja vecmāmiņa.","Galējā iespēja tik sīkai problēmai. Tipiski tev.","Nākamreiz dusmojies uz kaut ko lielāku."]}
};

const ULT=(()=>{
  const T=k=>{const l=ULT_TX[S.lang]||ULT_TX.en;return l[k]!=null?l[k]:ULT_TX.en[k]};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const tf=o=>`translate(${o.x}px,${o.y}px) rotate(${o.r}deg) scale(${o.sx},${o.sy})`;
  /* moves an element between transform states and remembers where it is */
  function mover(el,init={}){let s={x:0,y:0,r:0,sx:1,sy:1,o:1,...init};if(init.s!=null){s.sx=s.sy=init.s}delete s.s;el.style.transform=tf(s);
    return{get:()=>({...s}),set(n){Object.assign(s,n);if(n.s!=null){s.sx=s.sy=n.s}delete s.s;el.style.transform=tf(s)},
      to(n,dur,ease='ease-in-out'){const a={...s},b={...s,...n};if(n.s!=null){b.sx=b.sy=n.s}delete b.s;s=b;
        return el.animate([{transform:tf(a),opacity:a.o},{transform:tf(b),opacity:b.o}],{duration:dur,easing:ease,fill:'forwards'}).finished}}}
  function el(st,html,size,cls){const e=document.createElement('div');e.className='prop'+(cls?' '+cls:'');e.innerHTML=html;e.style.left='0';e.style.top='0';if(size)e.style.fontSize=size+'px';st.appendChild(e);return e}
  function bub(st,txt,x,y){const b=document.createElement('div');b.className='bubble';b.textContent=txt;b.style.left=Math.max(4,Math.min(x,st.clientWidth-200))+'px';b.style.top=Math.max(4,y)+'px';st.appendChild(b);
    b.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:260});return b}
  function shake(st,p=8,d=450){st.animate([{transform:'translate(0,0)'},{transform:`translate(${-p}px,${p*.6}px)`},{transform:`translate(${p}px,${-p*.7}px)`},{transform:`translate(${-p*.6}px,${p*.4}px)`},{transform:'translate(0,0)'}],{duration:d})}
  function burst(st,x,y,emojis,n,dist=[60,170],size=[16,30],dur=1300){for(let i=0;i<n;i++){const p=el(st,pick(emojis),rnd(size[0],size[1]));const a=rnd(0,6.283),d=rnd(dist[0],dist[1]);
      p.animate([{transform:`translate(${x-12}px,${y-12}px) scale(.3)`,opacity:1},{transform:`translate(${x-12+Math.cos(a)*d}px,${y-12+Math.sin(a)*d}px) scale(1) rotate(${rnd(-300,300)}deg)`,opacity:0}],{duration:rnd(dur*.7,dur*1.2),easing:'ease-out',fill:'forwards'}).finished.then(()=>p.remove(),()=>{})}}
  function frags(st,x,y,n,cols){for(let i=0;i<n;i++){const p=document.createElement('i');p.className='frag';p.style.background=pick(cols);p.style.left=x+'px';p.style.top=y+'px';const s=rnd(4,10);p.style.width=p.style.height=s+'px';st.appendChild(p);
      const a=rnd(0,6.283),d=rnd(50,Math.min(st.clientWidth,st.clientHeight)*.6);p.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+rnd(20,80)}px) rotate(${rnd(-400,400)}deg)`,opacity:0}],{duration:rnd(900,1800),easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'})}}
  function word(st,txt,x,y,size=32){const w=el(st,txt,null,'boomTxt');w.style.fontSize=size+'px';w.style.left=(x-size)+'px';w.style.top=(y-size*.7)+'px';
    w.animate([{transform:'scale(.2) rotate(-15deg)',opacity:0},{transform:'scale(1.25) rotate(6deg)',opacity:1,offset:.3},{transform:'scale(1) rotate(-4deg)',opacity:1,offset:.75},{transform:'scale(1.1)',opacity:0}],{duration:900,fill:'forwards'}).finished.then(()=>w.remove(),()=>{})}
  async function banner(st,txt,ms,small){const b=document.createElement('div');b.className='ultBanner'+(small?' small':'');b.textContent=txt;st.appendChild(b);
    await b.animate([{transform:'scale(.2) rotate(-8deg)',opacity:0},{transform:'scale(1.15) rotate(3deg)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.8},{transform:'scale(1.3)',opacity:0}],{duration:ms,fill:'forwards'}).finished;b.remove()}
  /* rainbow laser from (x1,y1) to (x2,y2) */
  async function laser(st,x1,y1,x2,y2,ms){const L=document.createElement('div');L.className='ultLaser';L.style.left=x1+'px';L.style.top=y1+'px';L.style.width=Math.hypot(x2-x1,y2-y1)+'px';const ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;st.appendChild(L);
    X.laser(ms/1000);buzz([30,20,30,20,30,20,200]);
    L.animate([{transform:`rotate(${ang}deg) scaleX(0)`},{transform:`rotate(${ang}deg) scaleX(1)`}],{duration:180,fill:'forwards'});
    L.animate([{filter:'brightness(1) hue-rotate(0deg)',height:'12px'},{filter:'brightness(1.6) hue-rotate(180deg)',height:'20px'}],{duration:90,iterations:Math.ceil(ms/90),direction:'alternate'});
    await wait(ms);await L.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).finished;L.remove()}
  /* extra sounds, built on the app's own sound engine */
  const X={
    slap(){noise(.08,{type:'highpass',f:1800,g:1.5,rev:.25});tone(260,90,.12,{type:'triangle',g:.5})},
    whistle(d){tone(1500,240,d,{g:.12,rev:.3})},
    squeak(){tone(1400,2300,.1,{type:'square',g:.05});tone(1900,1300,.12,{type:'square',g:.05,delay:.13});tone(1500,2600,.14,{type:'square',g:.05,delay:.3})},
    sneeze(){noise(.35,{type:'bandpass',f:900,f2:2600,q:1.2,g:.35,att:.25});noise(.4,{type:'highpass',f:2200,g:1.2,delay:.38,rev:.35});tone(500,160,.25,{type:'sawtooth',g:.12,delay:.38})},
    laser(d){tone(1900,260,d,{type:'sawtooth',g:.1,rev:.4});tone(700,2600,d,{type:'square',g:.04});for(let i=0;i<d*12;i++)tone(rnd(2500,5000),rnd(2000,4000),.05,{g:.03,delay:i/12,pan:rnd(-1,1)})},
    powerup(){for(let i=0;i<12;i++)tone(180+i*85,220+i*95,.12,{type:'square',g:.05,delay:i*.09,rev:.3})},
    boop(){tone(320,200,.25,{g:.2,rev:.4})},
    ding(){[1318,1760].forEach((f,i)=>tone(f,f,.6,{g:.07,rev:.5,delay:i*.12}))},
    holdMusic(rep){const m=[523,659,784,659,587,698,880,698,523,659,784,1047,988,784,659,587];let d=0;for(let r=0;r<rep;r++)m.forEach(f=>{tone(f,f,.26,{type:'triangle',g:.06,rev:.35,delay:d});tone(f/2,f/2,.26,{type:'sine',g:.04,delay:d});d+=.28});return d}
  };
  const FIN=['honicorn','granny','whale','hotline','avengers'];let bag=[],last='';
  function next(){if(!bag.length){bag=shuffle([...FIN]);if(bag[bag.length-1]===last)bag.unshift(bag.pop())}last=bag.pop();return last}
  function unlocked(){return session.before!=null&&session.before>8}

  /* ---------- the golden hold-to-unlock button ---------- */
  function addButton(dest,go){if(!unlocked())return;const st=dest.parentElement;
    const b=document.createElement('button');b.className='btn ultBtn';b.innerHTML=`<span class="ultFill"></span><span class="ultLbl">${T('btn')}</span><span class="ultSub">${T('hold')}</span>`;dest.appendChild(b);
    const fill=b.querySelector('.ultFill');let holding=false,t0=0,raf=0,pip=0,shout=null;
    function frame(now){if(!holding)return;const q=Math.min(1,(now-t0)/3000);fill.style.width=(q*100)+'%';const s=1+q*9;st.style.transform=`translate(${rnd(-s,s)}px,${rnd(-s,s)}px)`;
      if(now-pip>Math.max(55,230-q*175)){pip=now;tone(170+q*950,190+q*1000,.08,{type:'square',g:.035+q*.05});buzz(12+q*30)}
      if(q>.12&&!shout){shout=document.createElement('div');shout.className='bubble ultShout';shout.textContent='🦄 '+T('shout1');st.appendChild(shout)}
      if(q>=1){holding=false;st.style.transform='';if(shout)shout.remove();shout=null;b.disabled=true;go();return}
      raf=requestAnimationFrame(frame)}
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(holding||b.disabled)return;poke();holding=true;t0=performance.now();pip=0;try{b.setPointerCapture(e.pointerId)}catch(_){}raf=requestAnimationFrame(frame)});
    const up=()=>{if(!holding)return;holding=false;cancelAnimationFrame(raf);st.style.transform='';fill.style.width='0';if(shout){shout.remove();shout=null}toast(T('early'));SFX.burp()};
    ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,up));
    b.addEventListener('contextmenu',e=>e.preventDefault())}

  /* ---------- the finales ---------- */
  const FX={
  /* 1. Honicorn grows into a giant, fires a rainbow laser, sneezes confetti, apologises */
  async honicorn(c,short){const {st,W,H,bx,by,B}=c;const base=Math.min(90,W*.22);const u=el(st,'🦄',base);u.style.transformOrigin='100% 100%';u.style.zIndex=4;
    const U=mover(u,{x:W+20,y:H-base-24});await U.to({x:W-base-18},short?350:600,'ease-out');
    const big=short?1.6:Math.min(2.5,(W*.55)/base);X.powerup();
    const fire=[];if(!short)for(let i=0;i<7;i++){const f=el(st,'🔥',rnd(22,34));fire.push(f);f.style.zIndex=3;const fx=W-base-18+base*(1-big)+rnd(0,base*big*.8),fy=H-24-base*big+rnd(-10,base*big*.5);
      f.animate([{transform:`translate(${fx}px,${fy}px) scale(.2)`,opacity:0},{transform:`translate(${fx}px,${fy-10}px) scale(1.2)`,opacity:1},{transform:`translate(${fx}px,${fy}px) scale(.9)`,opacity:.9}],{duration:500,delay:300+i*90,fill:'forwards',direction:'normal'})}
    await U.to({s:big},short?400:1100,'cubic-bezier(.3,1.6,.6,1)');shake(st,short?4:7);buzz([60,40,60]);
    const r=u.getBoundingClientRect(),sr=st.getBoundingClientRect();const hx=r.left-sr.left+r.width*.14,hy=r.top-sr.top+r.height*.16;
    const bp=B.get();const tx=bx+bp.x,ty=by+bp.y;
    const sh=ball.animate([{transform:tf({...bp,x:bp.x-3})},{transform:tf({...bp,x:bp.x+3})}],{duration:60,iterations:30});
    ball.animate([{filter:'hue-rotate(0deg) brightness(1)'},{filter:'hue-rotate(360deg) brightness(2.2)'}],{duration:short?700:1500,fill:'forwards'});
    await laser(st,hx,hy,tx,ty,short?700:1500);sh.cancel();
    if(short)return;
    flash();SFX.bigboom();ball.remove();frags(st,tx,ty,60,['#ff5470','#ff9f1c','#ffd23f','#9bd35a','#2ec5e0','#a77bf3','#fff']);burst(st,tx,ty,['✨','🌟','✨','💖'],22,[50,180]);
    await wait(1100);
    const sb=bub(st,T('sneeze'),hx-40,hy-50);X.sneeze();await wait(380);shake(st,5);U.to({r:-8},120).then(()=>U.to({r:0},200));
    burst(st,hx,hy,['🎉','🎊','✨','🌈'],26,[70,220],[18,32],1600);frags(st,hx,hy,50,['#ff5470','#ffd23f','#2ec5e0','#a77bf3','#9bd35a']);
    await wait(900);sb.remove();fire.forEach(f=>f.animate([{opacity:.9},{opacity:0}],{duration:400,fill:'forwards'}));
    await U.to({s:1},700,'ease-in-out');const ub=U.get();const so=bub(st,T('sorry'),ub.x-150,ub.y-40);X.boop();await wait(2000);so.remove();
    await U.to({x:W+40},800,'ease-in');u.remove();fire.forEach(f=>f.remove());await wait(300)},

  /* 2. Grandma chases the problem with a slipper – user taps to slap */
  async granny(c,short){const {st,W,H,bx,by,B}=c;const gs=Math.min(78,W*.2);
    const g=el(st,`<span style="position:relative;display:inline-block">👵<span class="ultSlip">🩴</span></span>`,gs);g.style.zIndex=4;const G=mover(g,{x:-gs-40,y:by-gs*.6});const slip=g.querySelector('.ultSlip');
    const face=document.createElement('div');face.className='ultFace';face.textContent='😱';ball.appendChild(face);
    const gpos=(ox,oy)=>{const ax=bx+ox,ay=by+oy;let x=ax-gs-50;if(x<-6)x=ax+40;return{x:Math.min(W-gs,x),y:ay-gs*.6}};
    async function slap(n){const p=B.get();const s=short?Math.min(p.sx,p.sy)*.85:Math.max(.35,1-n*.09);
      slip.animate([{transform:'rotate(-70deg)'},{transform:'rotate(50deg)'},{transform:'rotate(0)'}],{duration:220});
      await wait(110);X.slap();buzz(50);word(st,T('slap'),bx+p.x,by+p.y-50,short?26:32);
      await B.to({sx:s*1.35,sy:s*.6,r:p.r+rnd(-20,20)},70,'ease-out');await B.to({s},150,'ease-out');
      if(!short&&(n===0||n%3===2)){const pp=B.get();const m=bub(st,T('mercy'),bx+pp.x-40,by+pp.y-95);X.squeak();setTimeout(()=>m.remove(),900)}}
    if(short){const p=gpos(0,0);await G.to(p,400,'ease-out');await slap(0);await slap(1);await G.to({x:-gs-60},350,'ease-in');g.remove();face.remove();return}
    const hint=document.createElement('div');hint.className='stageMsg';hint.textContent=T('tapHint');st.appendChild(hint);
    let taps=0;const onTap=e=>{e.preventDefault();taps++;poke()};st.addEventListener('pointerdown',onTap);
    let hits=0,lastHit=performance.now();const t0=performance.now();
    await G.to(gpos(0,0),500,'ease-out');
    while(hits<8&&performance.now()-t0<11000){
      const ox=rnd(-(W/2-60),W/2-60),oy=rnd(-(by-55),Math.max(-(by-55),H-by-120));
      const mv=B.to({x:ox,y:oy,r:rnd(-30,30)},380,'ease-out');G.to(gpos(ox,oy),520,'ease-in-out');await mv;await wait(170);
      if(taps>0||performance.now()-lastHit>1150){taps=Math.max(0,taps-1);await slap(hits);hits++;lastHit=performance.now()}}
    st.removeEventListener('pointerdown',onTap);hint.remove();face.textContent='😵';
    const p=B.get();X.slap();word(st,T('slap'),bx+p.x,by+p.y-50,40);shake(st,6);buzz(120);
    await B.to({sx:1.9,sy:.12,r:0,y:p.y+30},180,'ease-in');face.remove();
    await wait(400);const gp=G.get();const bb=bub(st,T('grannyBye'),gp.x,gp.y-48);X.boop();await wait(2200);bb.remove();
    await G.to({x:-gs-60,r:-6},1100,'ease-in');g.remove();await B.to({o:0},500);await wait(200)},

  /* 3. A giant whale falls from the sky and turns the problem into a pancake */
  async whale(c,short){const {st,W,H,bx,by,B}=c;const ws=short?Math.min(W*.45,150):Math.min(W*.62,230);const p=B.get();const cx=bx+p.x,cy=by+p.y;
    const sh=document.createElement('div');sh.className='ultShadow';sh.style.left=cx+'px';sh.style.top=(cy+44)+'px';st.appendChild(sh);
    const face=document.createElement('div');face.className='ultFace';face.textContent='😨';ball.appendChild(face);
    const w=el(st,'🐋',ws);w.style.zIndex=4;const Wm=mover(w,{x:cx-ws/2,y:-ws*1.3});const fall=short?800:1500;
    sh.animate([{transform:'scale(.1)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:fall,fill:'forwards'});X.whistle(fall/1000);
    await Wm.to({x:cx-ws/2,y:cy-ws*.78},fall,'cubic-bezier(.55,0,1,.45)');
    SFX.bigboom();SFX.thud();buzz([200,60,200]);flash();shake(st,short?6:12,short?350:600);face.remove();sh.remove();
    if(short){await B.to({sx:1.5,sy:.3},90);await Wm.to({y:-ws*1.4,r:-15},600,'ease-in');w.remove();await B.to({s:.33,r:0},200,'cubic-bezier(.3,1.6,.6,1)');return}
    ball.remove();burst(st,cx,cy+30,['💦','💦','💧'],18,[60,170],[16,26]);
    const pk=el(st,'🥞',80);pk.style.zIndex=3;pk.animate([{transform:`translate(${cx-40}px,${cy-10}px) scale(1.9,.2)`},{transform:`translate(${cx-40}px,${cy-10}px) scale(1.2,.8)`,offset:.6},{transform:`translate(${cx-40}px,${cy-10}px) scale(1)`}],{duration:700,fill:'forwards'});
    await Wm.to({sx:1.15,sy:.8},140,'ease-out');await Wm.to({s:1},260,'cubic-bezier(.3,1.6,.6,1)');await wait(500);
    const wp=Wm.get();const sb=bub(st,T('whaleSorry'),wp.x+ws*.2,wp.y-36);X.boop();await wait(1600);sb.remove();
    for(let i=0;i<4;i++){const cl=el(st,'☁️',rnd(40,64));cl.style.zIndex=5;const y=rnd(-10,H*.15),fromL=i%2===0;cl.animate([{transform:`translate(${fromL?-90:W+20}px,${y}px)`},{transform:`translate(${fromL?rnd(0,W*.4):rnd(W*.4,W-70)}px,${y}px)`}],{duration:1600,easing:'ease-out',fill:'forwards'})}
    for(let i=0;i<6;i++)tone(400+i*110,420+i*120,.15,{type:'triangle',g:.05,delay:i*.2,rev:.4});
    await Wm.to({y:-ws*1.6,r:-14},2300,'ease-in');w.remove();
    const bt=el(st,'🧈',30);bt.style.zIndex=4;await bt.animate([{transform:`translate(${cx-15}px,-40px)`},{transform:`translate(${cx-15}px,${cy-14}px)`}],{duration:600,easing:'ease-in',fill:'forwards'}).finished;SFX.chime(1320);burst(st,cx,cy,['✨'],8,[30,80]);await wait(900)},

  /* 4. The problem is put on hold forever: hold music, cobwebs, dust */
  async hotline(c,short){const {st,W,H,bx,by,B}=c;let n=9845832;const fmt=v=>v.toLocaleString(SPEECH[S.lang]||'en-US');
    const [pre,post]=T('queue').split('{n}');const pan=document.createElement('div');pan.className='ultPanel';pan.innerHTML=`📞 ${T('important')}<br>${pre}<b></b>${post||''}`;st.appendChild(pan);const nb=pan.querySelector('b');nb.textContent=fmt(n);
    pan.animate([{transform:'translateY(-120px)'},{transform:'translateY(0)'}],{duration:400,easing:'ease-out'});
    await B.to({y:46},400);const hs=el(st,'🎧',44);hs.style.zIndex=4;hs.style.transform=`translate(${bx-22}px,${by+46-74}px)`;
    const dur=X.holdMusic(2)*1000;const t0=performance.now();
    const cnt=setInterval(()=>{n--;nb.textContent=fmt(n);nb.animate([{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:200})},900);
    const cal=setInterval(()=>{const cp=el(st,'📅',26);cp.style.zIndex=3;cp.animate([{transform:`translate(${bx-13}px,${by+20}px) rotate(0)`,opacity:1},{transform:`translate(${bx+rnd(-120,120)}px,${by-90}px) rotate(${rnd(-200,200)}deg)`,opacity:0}],{duration:1300,easing:'ease-out',fill:'forwards'}).finished.then(()=>cp.remove(),()=>{})},650);
    ball.animate([{filter:'grayscale(0) brightness(1)'},{filter:'grayscale(1) brightness(.75)'}],{duration:dur,fill:'forwards'});
    const webs=[[4,pan.offsetHeight+16,''],[W-60,pan.offsetHeight+16,'scaleX(-1)'],[4,H-70,'scaleY(-1)'],[W-60,H-70,'scale(-1,-1)']];
    for(let i=0;i<webs.length;i++){await wait(dur/6);const [x,y,f]=webs[i];const wb=el(st,'🕸️',52);wb.style.zIndex=2;wb.animate([{transform:`translate(${x}px,${y}px) ${f} scale(0)`,opacity:0},{transform:`translate(${x}px,${y}px) ${f} scale(1)`,opacity:.85}],{duration:700,fill:'forwards'})}
    const zz=bub(st,'💤',bx+30,by-20);
    await wait(Math.max(0,dur-(performance.now()-t0)));clearInterval(cnt);clearInterval(cal);zz.remove();
    hs.remove();SFX.sand();await B.to({sx:1.3,sy:.05,y:86,o:.6},900,'ease-in');burst(st,bx,by+80,['💨','💨','🌫️'],10,[30,110],[20,34],1400);
    frags(st,bx,by+80,40,['#8a8178','#a99f86','#6b645c','#cfc6b0']);await B.to({o:0},300);
    pan.innerHTML=T('thanks');SFX.chime(988);await wait(1800)},

  /* 5. Everyone at once: goat, rocket, grandma, whale, Honicorn – then flick the tiny problem away */
  async avengers(c){const {st,W,H,bx,by,B}=c;
    // goat
    const gt=el(st,'🐐',70);gt.style.zIndex=4;const Gt=mover(gt,{x:W+10,y:by-40});await Gt.to({x:bx+30},380,'ease-out');SFX.nom();buzz(40);word(st,'NOM!',bx+20,by-60,26);
    await B.to({s:.82},150);Gt.to({x:W+20},300,'ease-in').then(()=>gt.remove());await wait(150);
    // rocket
    const rk=el(st,'🚀',56);rk.style.zIndex=4;const Rk=mover(rk,{x:-60,y:H-40,r:0});SFX.whoosh();await Rk.to({x:bx-28,y:by-28},420,'ease-in');
    SFX.boom();flash();buzz([60,30,120]);frags(st,bx,by,30,[P.a1,P.a3,'#fff','#ff5a36']);word(st,'BOOM!',bx,by-40,30);Rk.to({x:W+80,y:-120},350,'ease-in').then(()=>rk.remove());await B.to({s:.64,r:40},200);
    // grandma
    await FX.granny(c,true);
    // whale
    await FX.whale(c,true);
    // Honicorn
    await FX.honicorn(c,true);flash();SFX.bigboom();
    st.querySelectorAll('.prop').forEach(p=>{if(p.textContent.includes('🦄'))p.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'})});
    await B.to({s:.14,r:0,x:0,y:0},500,'cubic-bezier(.3,1.6,.6,1)');ball.style.filter='none';
    await wait(300);const tb=bub(st,T('tiny'),bx-60,by-50);X.squeak();await wait(1300);
    const hint=document.createElement('div');hint.className='stageMsg';hint.textContent=T('flick');st.appendChild(hint);
    await new Promise(res=>{let tm;const done=e=>{if(e)e.preventDefault();st.removeEventListener('pointerdown',done);clearTimeout(tm);res()};tm=setTimeout(done,6000);st.addEventListener('pointerdown',done)});
    hint.remove();tb.remove();SFX.pop();buzz(30);await B.to({x:W*.7,y:-H,r:1080},700,'ease-in');X.ding();burst(st,W-30,20,['✨','⭐'],10,[20,70]);await wait(900)}
  };

  async function run(ball,st){const W=st.clientWidth,H=st.clientHeight,bx=W/2,by=H*.4;const B=mover(ball);const c={st,ball,W,H,bx,by,B};
    flash();SFX.bigboom();buzz([100,50,300]);shake(st,10,600);await banner(st,T('shout2'),1100);
    const f=next();await banner(st,'☢️ '+T('n_'+f),1500,true);
    await FX[f](c);
    st.querySelectorAll('.prop,.bubble,.ultLaser,.ultShadow').forEach(e=>e.remove());
    if(S.comments){const mode=S.mean?'mean':'nice';showCom(pick(T(mode)),mode);lastCom=Date.now()}}
  // finales use the module-level `ball` reference set by run()
  let ball=null;
  const runPublic=(b,st)=>{ball=b;return run(b,st)};

  /* styles */
  const css=document.createElement('style');css.textContent=`
.ultBtn{grid-column:1/-1;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:2px;background:linear-gradient(135deg,#ffd23f,#ff9f1c 55%,#ff5470)!important;color:#2a1200!important;border:0!important;font-weight:900;letter-spacing:.5px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:ultPulse 1s ease-in-out infinite}
.ultFill{position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(255,255,255,.55);pointer-events:none}
.ultLbl,.ultSub{position:relative;pointer-events:none}.ultSub{font-size:12px;font-weight:600;opacity:.8}
@keyframes ultPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,210,63,.7);transform:scale(1)}50%{box-shadow:0 0 22px 6px rgba(255,159,28,.6);transform:scale(1.03)}}
.ultShout{left:50%!important;top:14px;transform:translateX(-50%);font-size:18px}
.ultBanner{position:absolute;left:8px;right:8px;top:36%;text-align:center;font-size:clamp(28px,9vw,46px);font-weight:900;line-height:1.1;color:#ffe066;text-shadow:0 0 18px #ff5a36,0 3px 0 #b3261e;z-index:8;pointer-events:none}
.ultBanner.small{font-size:clamp(22px,6.5vw,32px)}
.ultLaser{position:absolute;height:14px;margin-top:-7px;transform-origin:0 50%;border-radius:8px;background:linear-gradient(90deg,#ff5470,#ff9f1c,#ffd23f,#9bd35a,#2ec5e0,#a77bf3);box-shadow:0 0 18px 4px rgba(255,255,255,.75);z-index:5;pointer-events:none}
.ultShadow{position:absolute;width:170px;height:26px;margin:-13px 0 0 -85px;border-radius:50%;background:rgba(0,0,0,.45);z-index:1;pointer-events:none}
.ultPanel{position:absolute;left:10px;right:10px;top:10px;padding:10px;border-radius:16px;background:rgba(0,0,0,.4);text-align:center;z-index:6;font-weight:700;font-size:15px;line-height:1.4}
.ultPanel b{display:inline-block;font-size:24px;color:var(--a3);font-variant-numeric:tabular-nums}
.ultFace{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:44px;line-height:1;z-index:2;pointer-events:none}
.ultSlip{position:absolute;right:-.45em;top:-.15em;font-size:.55em;display:inline-block;transform-origin:20% 90%}
`;document.head.appendChild(css);

  return{addButton,run:runPublic,unlocked}})();
