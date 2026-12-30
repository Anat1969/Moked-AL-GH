// המנוע: לחיצה אחת בונה תוצר מהפניות שעל המפה, בלי שדות ובלי בינה. הכול נשאר בדפדפן
let wLib=store.get('moked-al-lib',[]),wDraft=null,wSeed=0;
const ALLW=()=>[...WORKS,...wLib,...(wDraft?[wDraft]:[])];
const calcAt=R=>{const r=R0;R0=R;rowsD=null;const c=calc();R0=r;rowsD=null;return c};
const wSrc=()=>D().demo?'הדוגמה המומצאת':`הקובץ "${D().name}"`;
// נתוני המפה לתרשים: מטרים יחסית לפינת השטח, ועד 500 נקודות
function mapData(c,extra={}){const xs=c.P.map(p=>p.x),ys=c.P.map(p=>p.y),x0=Math.min(...xs)-R0,y0=Math.min(...ys)-R0,ix=Object.fromEntries(depts().map((d,i)=>[d[0],i])),st=Math.ceil(c.P.length/500);
 return{bw:Math.max(...xs)+R0-x0,bh:Math.max(...ys)+R0-y0,r:R0,pts:c.P.filter((_,i)=>i%st===0).map(p=>[Math.round(p.x-x0),Math.round(p.y-y0),ix[p.d]]),hot:c.hot.map(h=>[Math.round(h.x-x0),Math.round(h.y-y0)]),x0,y0,...extra}}
const FORGE={
ktava(c,v){const i=v%c.hot.length,h=c.hot[i],ts=[...new Set(h.rows.map(r=>r.t).filter(Boolean))].slice(0,3),pct=Math.round(c.inn/c.P.length*100);
 const m=mapData(c),hh=1.7*R0,hw=hh*600/190,cx=h.x-m.x0,cy=h.y-m.y0,sh=p=>[Math.round(p[0]-cx+hw),Math.round(p[1]-cy+hh),p[2]];
 return{min:1,art:'map',ad:{wide:1,pick:i,r:R0,bw:2*hw,bh:2*hh,pts:m.pts.filter(p=>Math.abs(p[0]-cx)<hw&&Math.abs(p[1]-cy)<hh).map(sh),hot:m.hot.map(sh)},title:`פינה ${i+1}: ==${h.rows.length} פניות, ${h.k} אגפים==`,sub:`מתוך ${wSrc()}: ${c.P.length} פניות של ${c.nd} אגפים.`,body:[
 ['fact',`בקובץ **${c.P.length}** פניות של **${c.nd}** אגפים. ${c.hot.length===1?'פינה אחת מחזיקה':`**${c.hot.length}** פינות מחזיקות`} **${pct}%** מהן.`],
 ['fact',`בפינה ${i+1}, ברדיוס של ${R0} מטר, נרשמו **${h.rows.length}** פניות. ${count(h).map(([d,n])=>`${d}: ${n}`).join(', ')}.`],
 ...(ts.length?[['fact',`בין הפניות: ${ts.join(', ')}.`]]:[]),
 ['interp',test(c)[0]+'.'],['q',`${h.k} אגפים.\nפינה אחת.\nסיור אחד?`],
 ['hyp','ייתכן שלפניות האלה סיבה אחת. בודקים בסיור משותף אחד, ורושמים מה נמצא.']],
 tip:`${h.k} אגפים נפגשים בפינה אחת`,ask:'האם הפניות בפינה נפתחו יחד, או הצטברו לאט?',cap:'הסביבה של הפינה. העיגול המודגש: הפינה שבכתבה.'}},
maamar(c){const rows=[100,150,250,400].map(R=>{const x=R===R0?c:calcAt(R);return[R,x.hot.length,x.P.length?Math.round(x.inn/x.P.length*100):0]}),ns=rows.map(r=>r[1]),lo=Math.min(...ns),hi=Math.max(...ns),stable=hi-lo<=1,real=(c.ge+1)/(ROUNDS+1)<=.05,sure=real?stable?3:2:1,
 ge=c.ge===0?`אף אחת מ-${ROUNDS} ההזזות לא יצרה כל כך הרבה מפגשים`:c.ge===1?`רק אחת מ-${ROUNDS} ההזזות יצרה לפחות אותו מספר מפגשים`:`${c.ge} מ-${ROUNDS} ההזזות יצרו לפחות אותו מספר מפגשים`;
 return{min:2,art:'radius',sure,ad:{rows,r0:R0},title:`${c.hot.length===1?'פינה אחת':c.hot.length+' פינות'} ב-${R0} מטר: ==ממצא, או הגדרה==?`,sub:`מתוך ${wSrc()}: ${c.P.length} פניות של ${c.nd} אגפים.`,body:[
 [null,'**השאלה:** האם המפגשים בקובץ הזה אמיתיים, ועד כמה הם תלויים במרחק שבחרנו?'],
 ['fact',`ב-**${R0}** מטר נמצאו **${c.hot.length}** פינות, ובהן **${Math.round(c.inn/c.P.length*100)}%** מהפניות.`],
 ['fact',`במבחן ההזזה, ${ge}. הממוצע בהזזות: **${Math.round(c.exp)}** מפגשים, מול **${c.obs}** בפועל.`],
 ['fact',lo===hi?`בכל ארבעת המרחקים נמצא אותו מספר פינות: **${lo}**.`:`כשמשנים את המרחק, מספר הפינות נע בין **${lo}** ל-**${hi}**.`],
 ['interp',stable?'התמונה יציבה. המרחק כמעט לא משנה את מספר הפינות.':'התמונה לא יציבה. המרחק שבוחרים משנה את מספר הפינות.'],
 ['interp',real?stable?'**ההכרעה:** המפגשים אינם מקריים, ואפשר לתכנן לפיהם סיור.':'**ההכרעה:** המפגשים אינם מקריים, אבל גבולות הפינות תלויים במרחק. קובעים אותו לפי מה שצוות מספיק בעצירה אחת.':'**ההכרעה:** אי אפשר לשלול מקרה. לא מתכננים סיור משותף לפי המפה הזאת בלבד.'],
 ['hyp',`**מידת הוודאות: ${SH.SURE[sure]}.** המבחן בודק את כל הקובץ יחד, ולא מסביר למה האגפים נפגשים.${D().demo?' והנתונים כאן מומצאים.':''}`]],
 tip:real?'המפגשים בקובץ אינם מקריים':'אי אפשר לשלול שזה מקרה',ask:'מה משותף לפינות: תקלה אחת, או רחוב סואן?',cap:'אורך הפס: כמה מהפניות נכנסו לפינה. המספר: כמה פינות נמצאו. בצהוב: המרחק שנבחר.'}},
masa(c,v){const m=mapData(c),S=2*R0,nx=Math.max(1,Math.ceil(m.bw/S)),ny=Math.max(1,Math.ceil(m.bh/S)),full=new Set(c.P.map(p=>Math.floor((p.x-m.x0)/S)+','+Math.floor((p.y-m.y0)/S))),E=[];
 for(let a=0;a<nx;a++)for(let b=0;b<ny;b++)if(!full.has(a+','+b))E.push([(a+.5)*S,(b+.5)*S]);
 const h=m.hot[0],dl=depts().filter(d=>!off.has(d[0])),last=dl[dl.length-1],pct=Math.round(E.length/(nx*ny)*100);E.sort((p,q)=>Math.hypot(p[0]-h[0],p[1]-h[1])-Math.hypot(q[0]-h[0],q[1]-h[1]));
 return{min:1,art:'map',ad:{...m,void:E.length?E[v%Math.min(E.length,4)]:null},title:`==${pct}% מהמפה== בלי אף פנייה`,sub:`מתוך ${wSrc()}: איפה לא פנו.`,body:[
 ['fact',`כשמחלקים את השטח שבקובץ למשבצות של ${S} מטר, **${pct}%** מהן בלי אף פנייה.`],
 ['fact',`האגף עם הכי מעט פניות: ${last[0]}, עם **${last[1]}** מתוך ${c.P.length}.`],
 ['interp','ההנחה הרגילה: איפה שאין פניות, אין בעיות.'],
 ['interp','אבל הקובץ מודד מי פנה. משבצת ריקה יכולה להיות רחוב תקין, שטח פתוח, או רחוב שהפסיק לפנות.'],
 ['q','המפה מלאה\nבמי שדיבר.\nהשאר לבן.'],
 ['hyp','אולי כדאי לבחור משבצת ריקה אחת, ליד פינה עמוסה, ולבקר בה. כך בודקים אם השקט הוא סדר או ייאוש.']],
 tip:'משבצת ריקה איננה משבצת תקינה',ask:'מה מבדיל בין המשבצת הריקה לפינה העמוסה שלידה?',cap:'העיגול המקווקו: משבצת ריקה, הקרובה לפינה העמוסה ביותר.'}},
yetzira(c,v){const i=v%c.hot.length,h=c.hot[i],seen=new Set(),R=h.rows.filter(r=>!seen.has(r.d)&&seen.add(r.d)).slice(0,3),nm=r=>r.t?`«${r.t}»`:`פנייה של ${r.d}`,ix=Object.fromEntries(depts().map((d,j)=>[d[0],j]));
 return{min:1,art:'corner',ad:{ds:R.map(r=>ix[r.d])},title:`ישיבה ב==פינה ${i+1}==`,sub:'מה אם הפניות של הפינה היו יושבות לישיבה אחת?',body:[
 ['fact',`הבסיס: בפינה ${i+1} נרשמו ${h.rows.length} פניות של ${h.k} אגפים.`],
 ['imag',`${nm(R[0])} פתחה את הישיבה. היא ביקשה לציין שהיא רשומה אצל ${R[0].d}.`],
 ['imag',`${nm(R[1])} אמרה שהיא מחכה באותה פינה, ברשימה אחרת.`],
 ...(R[2]?[['imag',`${nm(R[2])} שאלה אם מישהו ראה פעם את שלושתן יחד.`]]:[]),
 ['q','הוחלט:\nצוות אחד,\nבבוקר אחד.'],
 ['interp','מה זה מאיר: לכל פנייה יש מספר ואגף. לפינה אין.']],
 tip:'לפינה אין מספר פנייה',ask:`לבדוק: לפתוח פנייה אחת לפינה ${i+1}, ולראות מי לוקח אותה.`,cap:'הפניות של הפינה, בעיגול אחד.'}}};
function forge(kind){const c=calc();if(!c.hot.length)return wDraft=null;const ks=Object.keys(KINDS);wSeed++;kind=KINDS[kind]?kind:ks[(ks.indexOf(wDraft?.kind)+1+Math.floor(Math.random()*3))%4];
 const w=FORGE[kind](c,wSeed);return wDraft={id:'new',key:wKey(),kind,mine:1,src:D().demo?'מהדוגמה':'מהנתונים שלך',end:`${kind==='yetzira'?'דמיון, מתוך':'מחושב מתוך'} ${wSrc()}, במרחק מפגש של ${R0} מטר ובמפגש של ${D0} אגפים.${kind==='yetzira'?' התיאורים שבמירכאות לקוחים מהקובץ.':''}`,...w}}
const wKey=()=>[R0,D0,[...off].join('|'),D().name,D().rows.length].join('~');
const libSave=()=>store.set('moked-al-lib',wLib);
Object.assign(ART,{map(w){const a=w.ad,[W,H]=a.wide?[600,190]:[300,360],k=Math.min((W-(a.wide?0:16))/a.bw,(H-(a.wide?0:16))/a.bh),X=x=>(W-a.bw*k)/2+x*k,Y=y=>H-(H-a.bh*k)/2-y*k,r=a.wide?6:a.pts.length>300?2.6:4.4,L=[];
 let s=a.hot.map((h,i)=>`<circle cx="${X(h[0]).toFixed(1)}" cy="${Y(h[1]).toFixed(1)}" r="${(a.r*k).toFixed(1)}" fill="${YEL}" fill-opacity="${i===a.pick?.9:.45}" stroke="${INK}" stroke-width="${i===a.pick?3:1}"/>`).join('')+a.pts.map(p=>mark(p[2],+X(p[0]).toFixed(1),+Y(p[1]).toFixed(1),r,COL[Math.min(p[2],COL.length-1)])).join('');
 if(a.void){s+=`<circle cx="${X(a.void[0]).toFixed(1)}" cy="${Y(a.void[1]).toFixed(1)}" r="${Math.max(16,a.r*k).toFixed(1)}" fill="#fff" fill-opacity=".85" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`;L.push(['c',X(a.void[0]),Y(a.void[1]),'אין פניות'])}
 return[W,H,s,L]}});
