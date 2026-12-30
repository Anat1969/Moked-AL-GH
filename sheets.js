// תוצרים: כל תוצר הוא לוח A4 אחד. הורדה של תוצר, של קבוצה (סוג) או של הכול
const SH={W:794,H:1123,MAX:{ktava:19,maamar:22,masa:30,yetzira:30},AW:{ktava:[100,82,66],maamar:[100,80],masa:[100,80],yetzira:[84,70,58]},LV:{fact:'עובדה',interp:'פרשנות',hyp:'השערה',imag:'דמיון'},
 ASK:{ktava:'שאלה פתוחה',maamar:'מה עוד לא ידוע',masa:'השאלה החדשה',yetzira:'לאן זה מוביל'},SURE:['','נמוכה','בינונית','גבוהה']};
const INK='#17191C',YEL='#FFE45C',GRY='#B9BBBE',PUR='#5B3A8C';
const kix=k=>Object.keys(KINDS).indexOf(k),kmark=(k,s=16)=>`<svg class="km" width="${s}" height="${s}" viewBox="0 0 16 16" aria-hidden="true">${mark(kix(k),8,8,5.5,INK)}</svg>`;
const mk=s=>rich(s).replace(/<mark>(.+?)<\/mark>/g,(_,t)=>t.split(' ').map((x,i,a)=>`<mark>${x}${i<a.length-1?' ':''}</mark>`).join('')),plain=s=>s.replace(/==|\*\*/g,''),wget=id=>ALLW().find(w=>w.id===id),wnum=w=>WORKS.filter(x=>x.kind===w.kind).indexOf(w)+1;
const ghost=(i,x,y,r)=>mark(i,x,y,r,`none" stroke="${GRY}" stroke-width="1.6`);
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

// תרשים לכל תוצר: [רוחב, גובה, SVG בלי טקסט, תוויות HTML [עיגון, x, y, טקסט]]. הטקסט ב-HTML כדי שהגופן יישמר גם ב-PDF
const ART={
pump(){const r=rnd(7);let s=`<circle cx="300" cy="95" r="74" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="1.5"/>`;
 for(let i=0;i<34;i++){const a=r()*6.283,d=66*Math.sqrt(r());s+=`<circle cx="${(300+Math.cos(a)*d*1.15).toFixed(1)}" cy="${(95+Math.sin(a)*d*.9).toFixed(1)}" r="3.4" fill="${INK}"/>`}
 for(let i=0;i<20;i++){const x=20+r()*560,y=12+r()*166;if(Math.hypot(x-300,y-95)>92)s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${INK}"/>`}
 return[600,190,s+`<rect x="293" y="88" width="14" height="14" fill="#8A3B12" stroke="#fff" stroke-width="2"/>`,[]]},
poisson(){const o=[229,211,93,35,7,1],e=[226.7,211.4,98.5,30.6,7.1,1.6],k=118/229,L=[];let s=`<path d="M20 150H580" stroke="${INK}" stroke-width="1.5"/>`;
 o.forEach((v,i)=>{const x=548-i*92;s+=`<rect x="${x-32}" y="${150-v*k}" width="30" height="${v*k}" fill="${INK}"/><rect x="${x+2}" y="${150-e[i]*k}" width="30" height="${e[i]*k}" fill="${GRY}"/>`;L.push(['c',x-17,150-v*k-10,v],['c',x,165,i<5?i:'5+'])});
 L.push(['c',300,183,'מספר הפגיעות במשבצת']);return[600,190,s,L]},
cos(){const w=430,e=w*94.6/111.3;return[600,190,`<rect x="${560-w}" y="42" width="${w}" height="26" fill="${INK}"/><rect x="${560-e}" y="118" width="${e}" height="26" fill="${INK}"/><rect x="${560-w}" y="118" width="${w-e}" height="26" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>`,
 [['r',560,28,'מעלה צפונה: 111 ק״מ'],['r',560,104,'מעלה מזרחה: 95 ק״מ'],['c',560-(w+e)/2,160,'18% שנוספו']]]},
shift(){const P=[[0,136,62],[1,166,72],[2,148,98]],M=[[-78,8],[80,-18],[12,36]],o=[[3,52,40],[0,250,112],[1,40,118]];
 return[300,300,`<circle cx="150" cy="78" r="52" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="1.5"/>${P.map(p=>mark(p[0],p[1],p[2],10,COL[p[0]])).join('')}${o.map(p=>mark(p[0],p[1],p[2],7,COL[p[0]])).join('')}<path d="M10 150H290" stroke="${GRY}"/>
 <circle cx="150" cy="228" r="52" fill="none" stroke="${GRY}" stroke-width="1.5" stroke-dasharray="5 4"/>${P.map((p,i)=>mark(p[0],p[1]+M[i][0],p[2]+150+M[i][1],10,COL[p[0]])).join('')}`,[['r',292,14,'בפועל'],['r',292,166,'אחרי הזזה']]]},
radius(w){const D=w?.ad?.rows||[[100,7,46],[150,5,54],[250,4,64],[400,6,86]],r0=w?.ad?.r0||250,L=[];let s='';D.forEach(([m,n,p],i)=>{const y=38+i*68;if(m===r0)s+=`<rect x="4" y="${y-24}" width="292" height="56" fill="${YEL}" fill-opacity=".6"/>`;
 s+=`<rect x="90" y="${y}" width="200" height="20" fill="#E4E4E0"/><rect x="${290-p*2}" y="${y}" width="${p*2}" height="20" fill="${INK}"/>`;L.push(['r',290,y-11,`${m} מ׳: ${p}% מהפניות`],['l',10,y+10,n===1?'פינה אחת':`${n} פינות`])});return[300,300,s,L]},
visits(){const K=[4,3,4,3],X=[258,186,114,42],L=[['r',294,16,'14 ביקורים נפרדים'],['r',294,172,'4 עצירות משותפות']];let s='';
 K.forEach((k,j)=>{for(let i=0;i<k;i++)s+=mark(i,X[j]+(i%2?12:-12),70+(i<2?-12:12),8,COL[i]);s+=`<path d="M${X[j]} 112V178" stroke="${GRY}" stroke-width="1.5"/><circle cx="${X[j]}" cy="222" r="27" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>`;L.push(['c',X[j],222,j+1])});return[300,300,s,L]},
void(){const r=rnd(23);let s='';for(let i=0;i<120;i++){const x=14+r()*272,y=14+r()*332,d=Math.floor(r()*4);if(((x-135)/88)**2+((y-195)/72)**2>1.25)s+=mark(d,x,y,5.5,COL[d])}
 return[300,360,s+`<ellipse cx="135" cy="195" rx="80" ry="64" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`,[['c',135,195,'אין פניות']]]},
near(){const pair=y=>`<path d="M124 ${y}H176" stroke="${INK}" stroke-width="2" stroke-dasharray="${y>180?'2 5':'0'}" opacity="${y>180?0:1}"/>${mark(0,120,y,12,COL[0])}${mark(1,180,y,12,COL[1])}`;
 return[300,360,`<circle cx="150" cy="92" r="64" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="1.5"/>${pair(92)}<circle cx="150" cy="258" r="64" fill="none" stroke="${GRY}" stroke-width="1.5" stroke-dasharray="5 4"/>${pair(258)}`,
 [['c',150,176,'קרובים, ויש סיבה משותפת'],['c',150,342,'קרובים, ואין']]]},
matrix(){const X=[236,150,64],Y=[82,152,222,292];return[300,360,`<rect x="116" y="44" width="68" height="290" fill="${YEL}" fill-opacity=".6"/>${Y.map((y,i)=>X.map(x=>mark(i,x,y,13,COL[i])).join('')).join('')}<rect x="28" y="124" width="244" height="56" fill="none" stroke="${INK}" stroke-width="1.5"/>`,
 [['c',150,26,'פינה'],['r',272,112,'אגף']]]},
corner(w){const r=rnd(3);let s='';for(let i=0;i<16;i++){const x=20+r()*560,y=16+r()*268;if(Math.hypot(x-300,y-150)>135)s+=ghost(i%4,x,y,8)}
 return[600,300,s+`<circle cx="300" cy="150" r="108" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="3"/>${(w?.ad?.ds||[0,1,2]).map((d,i)=>mark(d,[258,342,300][i],[124,130,198][i],25,COL[Math.min(d,COL.length-1)])).join('')}`,[]]},
letter(){const c=(x,P)=>`<circle cx="${x}" cy="150" r="74" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="1.5"/>${P.map(p=>mark(p[0],x+p[1],150+p[2],11,COL[p[0]])).join('')}`;
 return[600,300,c(108,[[0,-22,-18],[1,20,-8],[2,-4,26]])+c(492,[[1,-20,-20],[2,22,-6],[3,-2,24],[0,24,30]])+`<rect x="252" y="118" width="96" height="64" fill="#fff" stroke="${PUR}" stroke-width="2" stroke-dasharray="6 4"/><path d="M252 118L300 156L348 118" fill="none" stroke="${PUR}" stroke-width="2" stroke-dasharray="6 4"/>`,[]]},
drift(){const A=[[130,66],[270,196],[410,92]],B=[[200,112],[360,150],[500,58]];let s='';
 A.forEach(([x,y])=>s+=`<path d="M${x} ${y}H${x+96}" stroke="${GRY}" stroke-width="1.5"/>`+ghost(0,x,y,13)+mark(0,x+96,y,13,COL[0]));
 B.forEach(([x,y])=>s+=`<path d="M${x} ${y}V${y+78}" stroke="${GRY}" stroke-width="1.5"/>`+ghost(1,x,y,13)+mark(1,x,y+78,13,COL[1]));
 return[600,300,s+`<circle cx="92" cy="226" r="46" fill="${YEL}" fill-opacity=".6" stroke="${INK}" stroke-width="1.5"/>${mark(2,92,228,15,COL[2])}`,[]]}};
function artHTML(w){const[W,H,s,L]=ART[w.art](w);return`<figure class="sh-art"><div class="art" style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(w.cap)}">${s}</svg>${L.map(([a,x,y,t])=>`<span class="al ${a}" style="${a==='r'?`right:${(100-x/W*100).toFixed(2)}%`:`left:${(x/W*100).toFixed(2)}%`};top:${(y/H*100).toFixed(2)}%">${esc(t)}</span>`).join('')}</div><figcaption>${esc(w.cap)}</figcaption></figure>`}

// בלוקים רצופים באותה רמת ידע מקבלים תווית אחת ופס אחד
function blocks(list){let h='',prev;for(const[l,t]of list){if(l==='q'){h+=(prev!==undefined?'</div>':'')+`<blockquote class="sh-q">${rich(t)}</blockquote>`;prev=undefined;continue}
 if(l!==prev)h+=(prev!==undefined?'</div>':'')+`<div class="b ${l||''}">${l?`<span class="lv">${SH.LV[l]}</span>`:''}`;h+=sent(t);prev=l}return h+(prev!==undefined?'</div>':'')}
function sheetHTML(w,a4=true){const K=KINDS[w.kind],fr=w.from&&wget(w.from),B=w.body,noQ=B.filter(b=>b[0]!=='q'),qs=B.filter(b=>b[0]==='q'),cut=B.findIndex(b=>b[0]!=='fact'),
 sure=w.sure?`<div class="sh-sure"><span>מידת הוודאות</span><div>${[1,2,3].map(i=>`<i class="${i<=w.sure?'on':''}"></i>`).join('')}</div><b>${SH.SURE[w.sure]}</b></div>`:'',
 wide=w.kind==='ktava'||w.kind==='yetzira'||!a4;let body=blocks(B),side='';
 const qi=B.findIndex(b=>b[0]==='q');if(a4&&w.kind==='ktava'){body=blocks(B.slice(0,cut));side=blocks(B.slice(cut))}else if(a4&&w.kind==='yetzira'){body=blocks(B.slice(0,qi));side=blocks(B.slice(qi))}else if(a4&&w.kind==='maamar'){side=artHTML(w)+sure}else if(a4&&w.kind==='masa'){body=blocks(noQ);side=blocks(qs)+artHTML(w)}else if(!a4)body+=sure;
 return`<section class="sheet ${a4?'a4':'flow'} k-${w.kind}" data-id="${w.id}" lang="he" dir="rtl">
<div class="sh-top"><b>${kmark(w.kind)}${K.type}${w.mine?'':' '+wnum(w)}</b><span>${K.verb}</span><span>${K.mech}</span><span>${w.min===1?'דקת קריאה':w.min+' דקות קריאה'}</span>${fr?`<span>התפתח מ${KINDS[fr.kind].type}: ${esc(plain(fr.title))}</span>`:''}<span class="sh-no">${w.mine?esc(w.src):String(WORKS.indexOf(w)+1).padStart(2,'0')+'/'+WORKS.length}</span></div>
<h1>${mk(w.title)}</h1><p class="sh-sub">${esc(w.sub)}</p>
<div class="sh-main">${wide?artHTML(w):''}<div class="sh-body">${body}</div>${side?`<div class="sh-side">${side}</div>`:''}</div>
<div class="sh-foot"><div class="sh-tip"><span>תובנה</span><p>${mk('=='+w.tip+'==')}</p></div><div class="sh-ask"><span>${SH.ASK[w.kind]}</span><p>${esc(w.ask)}</p></div>
<p class="sh-src">${esc(w.end)}</p><div class="sh-leg">${Object.entries(SH.LV).map(([k,v])=>`<span class="b ${k}">${v}</span>`).join('')}<span class="sh-app">מוקד־על · moked-al-gh.vercel.app</span></div></div></section>`}
// הגופן גדל עד שהעמוד מלא, ולא גולש
function fit(el){const k=el.className.match(/k-(\w+)/)[1],ok=f=>{el.style.setProperty('--fs',f+'px');return el.scrollHeight<=el.clientHeight+1};
 for(let f=SH.MAX[k];f>=10;f-=.5)for(const a of SH.AW[k]){el.style.setProperty('--aw',a+'%');if(ok(f))return}}

let wFmt=store.get('moked-al-fmt','pdf'),wBusy=false;
const FMT={pdf:'PDF',html:'קובץ לעריכה',print:'הדפסה'};
const pageIco=n=>`<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">${[...Array(n)].map((_,i)=>`<rect x="${(n-1-i)*5+1.5}" y="${i*2+1.5}" width="13" height="${17-(n-1)*2}" fill="#fff" stroke="currentColor" stroke-width="1.2"/>`).join('')}</svg>`;
function worksPage(m,cur){if(cur==='new'&&(!wDraft||wDraft.key!==wKey())&&!forge(wDraft?.kind)){m.innerHTML=note()+`<div class="lead"><h1>אין עדיין פינות לכתוב עליהן</h1><p>משנים במפה את המרחק או את מספר האגפים, וחוזרים.</p></div><div class="row"><a class="btn go" href="#/map">למפה</a><a class="btn" href="#/works">לתוצרים</a></div>`;return}
 const w=wget(cur)||WORKS[0],K=KINDS[w.kind],kids=WORKS.filter(x=>x.from===w.id),fr=w.from&&wget(w.from),a4=innerWidth>820,nk=ALLW().filter(x=>x.kind===w.kind).length,
 lk=x=>`<a href="#/works/${x.id}">${kmark(x.kind,14)}${KINDS[x.kind].type}: ${esc(plain(x.title))}</a>`;
 m.innerHTML=`<div class="wk"><aside class="wk-list" aria-label="כל התוצרים"><div class="wk-make"><h3>${D().demo?'מהדוגמה':'מהנתונים שלך'}</h3><button class="go" data-a="wmake">ליצור תוצר</button><div class="row">${Object.entries(KINDS).map(([k,v])=>`<button data-a="wmake" data-k="${k}" aria-label="ליצור ${v.type}">${kmark(k,14)}${v.type}</button>`).join('')}</div>${wLib.length?`<p class="mute small">הספרייה שלי</p>${wLib.map(x=>`<a href="#/works/${x.id}" ${x===w?'aria-current="page"':''}>${kmark(x.kind,14)}${esc(plain(x.title))}</a>`).join('')}`:''}</div>${Object.entries(KINDS).map(([k,v])=>`<div><h3>${kmark(k)}${v.type} <span class="mute">${v.verb}</span></h3>${WORKS.filter(x=>x.kind===k).map(x=>`<a href="#/works/${x.id}" ${x===w?'aria-current="page"':''}>${esc(plain(x.title))}</a>`).join('')}</div>`).join('')}</aside>
<div class="wk-stage"><div class="wk-fit${a4?'':' free'}">${sheetHTML(w,a4)}</div></div>
<aside class="wk-side"><div class="f"><h2>הורדה</h2><div class="row" role="group" aria-label="באיזו צורה">${Object.entries(FMT).map(([k,v])=>`<button data-a="wfmt" data-f="${k}" aria-pressed="${k===wFmt}">${v}</button>`).join('')}</div>
<button class="wk-dl" data-a="wout" data-s="one">${pageIco(1)}<span><b>התוצר הזה</b><small>עמוד אחד</small></span></button>
<button class="wk-dl" data-a="wout" data-s="kind">${pageIco(3)}<span><b>${nk} ${K.many}</b><small>${nk} עמודים, קובץ אחד</small></span></button>
<button class="wk-dl go" data-a="wout" data-s="all">${pageIco(4)}<span><b>כל ${ALLW().length} התוצרים</b><small>${ALLW().length} עמודים, קובץ אחד</small></span></button>
<p class="mute small" id="wst" role="status">${wFmt==='html'?'קובץ שנפתח בדפדפן. לוחצים על טקסט, מתקנים, ומדפיסים.':wFmt==='print'?'בחלון ההדפסה אפשר גם לשמור כ-PDF.':'כל תוצר הוא עמוד A4 אחד.'}</p></div>
${w.mine?`<div class="f"><h2>${w.id==='new'?'נוצר עכשיו':'בספרייה שלי'}</h2><p class="mute small">${w.id==='new'?'נבנה מהפניות שעל המפה. לא נשמר עדיין.':'נשמר בדפדפן הזה בלבד.'}</p><div class="row">${w.id==='new'?'<button class="go" data-a="wkeep">לשמור בספרייה</button><button data-a="wmake">תוצר אחר</button>':`<button data-a="wdel" data-id="${w.id}">למחוק מהספרייה</button>`}</div></div>`:''}<div class="f wk-chain" ${w.mine?'hidden':''}><h2>השרשרת</h2>${fr?`<p class="mute small">התפתח מ</p>${lk(fr)}`:''}${kids.length?`<p class="mute small">התפתחו ממנו</p>${kids.map(lk).join('')}`:''}${!fr&&!kids.length?'<p class="mute">תוצר עצמאי.</p>':''}</div></aside></div>`;
 const el=$('.sheet',m);if(!a4)return;const go=()=>{if(!el.isConnected)return removeEventListener('resize',go);const s=Math.min(1,$('.wk-stage').clientWidth/SH.W);$('.wk-fit').style.setProperty('--s',s);fit(el)};
 go();document.fonts?.ready.then(go);addEventListener('resize',go)}

const libs={};const lib=src=>libs[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];no(new Error(src))};document.head.append(s)});
async function wOut(scope){if(wBusy)return;const cur=wget(location.hash.split('/')[2])||WORKS[0],list=scope==='one'?[cur]:scope==='kind'?ALLW().filter(x=>x.kind===cur.kind):ALLW(),
 name='moked-al-'+(scope==='one'?cur.id+(/\d$/.test(cur.id)?'':'-1'):scope==='kind'?KINDS[cur.kind].file:'kol-hatotzarim'),say=t=>{const e=$('#wst');if(e)e.textContent=t};
 wBusy=true;$$('.wk-dl').forEach(b=>b.disabled=true);$('#wout')?.remove();const out=document.createElement('div');out.id='wout';out.innerHTML=list.map(x=>sheetHTML(x)).join('');document.body.append(out);
 try{await document.fonts?.ready;$$('.sheet',out).forEach(fit);
  if(wFmt==='print'){document.body.classList.add('printing');const t=document.title;document.title=name;await new Promise(r=>setTimeout(r,60));print();document.title=t;document.body.classList.remove('printing');say('נשלח להדפסה.')}
  else if(wFmt==='html'){const css=await(await fetch('./sheets.css')).text();
   download(name+'.html',`<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title><link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600&family=IBM+Plex+Sans+Hebrew:wght@300;500;600&family=Chivo:wght@300;500&family=Frank+Ruhl+Libre:wght@400&display=swap" rel="stylesheet"><style>${css}body{margin:0;background:#E9E9E5}.sheet{margin:24px auto;box-shadow:0 8px 28px rgba(0,0,0,.15)}.sheet:focus-within{outline:2px solid #1F4E79}@media print{body{background:#fff}.sheet{margin:0;box-shadow:none;outline:0}}</style></head><body contenteditable="true" spellcheck="false">${out.innerHTML}</body></html>`,'text/html;charset=utf-8');say('הקובץ ירד. פותחים אותו בדפדפן ועורכים.')}
  else{say('מכין את הקובץ...');await Promise.all([lib('./lib/html2canvas.min.js'),lib('./lib/jspdf.umd.min.js')]);const pdf=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),S=$$('.sheet',out);
   for(let i=0;i<S.length;i++){say(`מכין עמוד ${i+1} מתוך ${S.length}`);const c=await html2canvas(S[i],{scale:2,backgroundColor:'#fff',logging:false});if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,210,297)}
   pdf.save(name+'.pdf');say(S.length===1?'הקובץ ירד: עמוד אחד.':`הקובץ ירד: ${S.length} עמודים.`)}
 }catch(e){console.error(e);say('ההורדה לא הצליחה. אפשר לנסות "הדפסה" ולשמור כ-PDF.')}
 out.remove();wBusy=false;$$('.wk-dl').forEach(b=>b.disabled=false)}
