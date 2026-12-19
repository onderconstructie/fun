{
const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nu=new Date(),maandNu=nu.getMonth(),echtSz=seizoenVan(maandNu);
const dagId=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const MND=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const uur=d=>new Intl.DateTimeFormat('nl-BE',{timeZone:'Europe/Brussels',hour:'numeric',minute:'2-digit'}).format(d).replace(':','.');
const MIDDEN={winter:0,lente:3,zomer:6,herfst:9}; // maand die een gekozen seizoen voorstelt
let sz=echtSz,nacht=false;
const maand=()=>sz===echtSz?maandNu:MIDDEN[sz];

/* ---------- tellingen: op het toestel, en in de databank als de pagina er een heeft ---------- */
const SL='wie-zit-daar.v1';let log={},db=null,pad='',geraakt=new Set();
try{log=JSON.parse(localStorage.getItem(SL))||{}}catch(e){}
const lokaal=()=>{try{localStorage.setItem(SL,JSON.stringify(log))}catch(e){}};
const bezig={};
async function stuur(dag){if(!db)return;if(bezig[dag]){bezig[dag]=2;return}bezig[dag]=1;
 try{await db.doc(pad+'/'+dag).set({dag,vogels:log[dag]||{}})}catch(e){}
 const n=bezig[dag];bezig[dag]=0;if(n===2)stuur(dag)}
(async()=>{try{if(!window.claude||!claude.use)return;const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;
 const p='data/users/'+id,snap=await d.collection(p).get();db=d;pad=p;const daar=new Set();
 snap.docs.forEach(x=>{const q=x.data();if(!q||!/^\d{4}-\d\d-\d\d$/.test(q.dag))return;daar.add(q.dag);if(geraakt.has(q.dag))return;const v={};for(const k in q.vogels||{})if(q.vogels[k]>0)v[k]=Math.min(99,q.vogels[k]|0);log[q.dag]=v});
 if(!(snap.metadata&&snap.metadata.fromCache))Object.keys(log).forEach(k=>{if(!daar.has(k)||geraakt.has(k))stuur(k)});
 lokaal();ververs();if(open&&fiche.classList.contains('open'))toonTel()}catch(e){}})();
const vandaag=id=>(log[dagId()]||{})[id]||0;
const dagen=id=>Object.values(log).filter(d=>d[id]>0).length;
const gezien=id=>dagen(id)>0;
function zet(id,n){n=Math.max(0,Math.min(99,n));const d=dagId();log[d]=log[d]||{};if(n)log[d][id]=n;else delete log[d][id];geraakt.add(d);lokaal();stuur(d);ververs()}

/* ---------- decor ---------- */
let T,W,S;
const achter=$('achter'),hoog=$('hoog'),decor=$('decor'),laag=$('vogels'),root=$('app');
function bouw(){const r=$('tuin').getBoundingClientRect();W=Math.round(r.width);S=Math.round(r.height);if(W<50||S<50)return;
 T=bouwTuin(W,S,sz,gezien);decor.setAttribute('viewBox',`0 0 ${W} ${S}`);decor.innerHTML=T.svg;for(const a of[achter,hoog])a.setAttribute('viewBox',`0 0 ${W} ${S}`);achter.innerHTML=T.achter;$('leven').setAttribute('viewBox',`0 0 ${W} ${S}`);$('leven').innerHTML=T.leven;laag.setAttribute('viewBox',`0 0 ${W} ${S}`);
 const z=zonuren(new Date()),f=Math.max(.08,Math.min(.92,(Date.now()-z.op)/(z.onder-z.op))),q=donker()?.35:f,h=Math.sin(q*Math.PI)*({winter:.4,lente:.75,zomer:1,herfst:.65}[sz]);
 achter.querySelector('#zon').setAttribute('transform',T.breed?`translate(${W*(.07+.5*q)} ${S*(.26-.17*h)})`:`translate(${W*(.6+.3*q)} ${S*(.235-.06*h)})`);
 const m=$('maan');m.setAttribute('viewBox',`0 0 ${W} ${S}`);const R=dobbel(4);let st='';for(let i=0;i<46;i++)st+=`<circle cx="${f1(R()*W)}" cy="${f1(R()*T.dak*.96)}" r="${f1(.8+R()*1.3)}" fill="#fff" opacity="${f1(.4+R()*.6)}"/>`;
 const mx=T.breed?W*.525:W*.84,my=T.breed?S*.1:S*.175,mr=T.breed?26:22;m.innerHTML=st+`<circle cx="${mx}" cy="${my}" r="${mr}" fill="#FFF6D2"/><circle cx="${mx-mr*.3}" cy="${my-mr*.15}" r="${mr*.2}" fill="#E6DBAF"/><circle cx="${mx+mr*.34}" cy="${my+mr*.3}" r="${mr*.14}" fill="#E6DBAF"/>`;
 document.documentElement.style.background=SEIZOEN[sz].lucht[0];document.querySelector('meta[name=theme-color]').content=SEIZOEN[sz].lucht[0]}
const donker=()=>{const z=zonuren(new Date()),t=Date.now();return t<z.op-18e5||t>+z.onder+18e5};

/* ---------- vogels die leven ---------- */
const MAAT={merel:1,koolmees:.8,pimpelmees:.73,houtduif:1.25,tortel:1.08,spreeuw:.92,ekster:1.1,kraai:1.32,kauw:1.1,huismus:.82,heggenmus:.79,winterkoning:.68,roodborst:.8,vink:.82,staartmees:.68,gaai:1.12,specht:.92,tjiftjaf:.7,gierzwaluw:.8,zanglijster:.95,meeuw:.66,ooievaar:.88};
const WOONT={merel:['gras','compost','gras'],koolmees:['boom','huisje','wilg','hazelaar'],pimpelmees:['boom','wilg','huisje','hazelaar'],houtduif:['schutL','gras','schutR'],tortel:['muur','schutR','schutL'],spreeuw:['gras','kast','gras'],ekster:['gras','muur','wilg'],kraai:['wilg','gras'],kauw:['muur','wilg'],huismus:['lavendel','schutR','laag','schutL'],heggenmus:['laag','gras'],winterkoning:['houtwal','compost','laag','kast'],roodborst:['vijver','houtwal','laag','terras','compost'],vink:['gras','terras','boom'],staartmees:['wilg','boom','hazelaar'],gaai:['gras','schutL','wilg'],specht:['stam'],tjiftjaf:['wilg','boom','hazelaar'],zanglijster:['gras','laag','houtwal']};
const GROND=['gras','terras','laag','compost'],SLAAP=['wilg','hazelaar','boom','huisje','muur','kast','schutL','schutR','stam','lavendel'];
const toeval=a=>a[Math.floor(Math.random()*a.length)],tss=(a,b)=>a+Math.random()*(b-a);
let B=[],rij=[],volgt=0,over=4200,eersteKeer=1;
const basis=()=>T.breed?Math.max(.4,.72*T.u):.47*Math.pow(Math.max(1,W/390),.7);
const hier=()=>VOGELS.filter(v=>v.m[maand()]>0&&!LUCHT[v.id]).map(v=>v.id);
const bezet=()=>new Set(B.map(b=>b.plek));
function kies(id,nietZelfde,alleen){const z=bezet();for(const s of [...WOONT[id]].sort(()=>Math.random()-.4)){if(alleen&&!alleen.includes(s))continue;const p=T.plek.filter(q=>q.soort===s&&!z.has(q)&&q!==nietZelfde&&!B.some(b=>b.plek&&Math.hypot(b.plek.x-q.x,b.plek.y-q.y)<(T.breed?58:40)));if(p.length)return toeval(p)}return null}
function ergens(){const z=bezet(),p=T.plek.filter(q=>SLAAP.includes(q.soort)&&q.soort!=='stam'&&!z.has(q)&&!B.some(b=>b.plek&&Math.hypot(b.plek.x-q.x,b.plek.y-q.y)<44));return p.length?toeval(p):null}
function maak(id){const g=document.createElementNS('http://www.w3.org/2000/svg','g'),k=MAAT[id]*basis(),r=Math.max(24,62*k);
 g.setAttribute('class','vogel zit'+(LUCHT[id]?' '+LUCHT[id]:''));g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',V[id].n);
 g.innerHTML=`<circle class="raak" cy="${f1(-34*k)}" r="${f1(r)}"/><g class="k"><ellipse class="schaduw" cy="2" rx="36" ry="6"/>${teken(id,maand())}</g>`;
 const b={id,el:g,k:g.querySelector('.k'),m:k,x:0,y:0,d:1,kijk:Math.random()<.5?-1:1,rot:0,t:0,wacht:tss(600,2600),plek:null,stand:'zit'};
 g.style.setProperty('--f',(.11+.12*MAAT[id]).toFixed(2)+'s');
 g.addEventListener('click',()=>toon(id,b));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toon(id,b)}});
 (LUCHT[id]?hoog:laag).appendChild(g);B.push(b);return b}
const teken1=b=>{b.el.setAttribute('transform',`translate(${f1(b.x)} ${f1(b.y)})`);const k=b.m*b.d;b.k.setAttribute('transform',`scale(${(k*b.kijk).toFixed(3)} ${k.toFixed(3)}) rotate(${f1(b.rot)})`)};
const kl=(b,s)=>{b.stand=s;b.el.setAttribute('class','vogel '+s+(LUCHT[b.id]?' '+LUCHT[b.id]:''))};
function zit(b,p){b.plek=p;b.x=p.x;b.y=p.y;b.d=p.d;b.rot=0;if(p.stam!=null&&p.soort==='stam'){b.kijk=1;b.rot=-66+p.stam}kl(b,nacht?'slaap':'zit');b.wacht=tss(500,1800);volgorde();teken1(b)}
function volgorde(){B.filter(b=>!LUCHT[b.id]).sort((a,b)=>(a.stand==='vliegt')-(b.stand==='vliegt')||a.y-b.y).forEach((b,i)=>{if(laag.children[i]!==b.el&&document.activeElement!==b.el)laag.insertBefore(b.el,laag.children[i]||null)})}
function vlieg(b,x,y,d,na,boog=1){if(RM){na();return}const ax=b.x,ay=b.y,ds=Math.hypot(x-ax,y-ay);b.plek=null;b.kijk=x>=ax?1:-1;kl(b,'vliegt');
 b.vl={ax,ay,x,y,ad:b.d,d,cx:(ax+x)/2,cy:Math.max(ruim(b.id),Math.min(ay,y)-(boog?ds*.22*boog+14:0)),t:0,T:Math.max(650,ds*(T.breed?2.1:3.4)*(b.sn||1)),na};teken1(b);volgorde()}
const boven=()=>{const h=document.querySelector('header').getBoundingClientRect(),t=$('tuin').getBoundingClientRect();return h.height&&h.top<t.top+t.height/2?h.bottom-t.top:0};
const ruim=id=>{const h=boven();return h?h+(id==='ooievaar'?150:132)*MAAT[id]*basis()*.95+14:LUCHT[id]?Math.max(40,175*MAAT[id]*basis()*.8+6):40};
const weg=b=>{b.el.remove();B=B.filter(q=>q!==b)};
function kom(id,direct){const p=nacht?kies(id,null,SLAAP)||ergens():kies(id);if(!p)return null;const b=maak(id);if(direct||RM){zit(b,p);return b}
 b.d=.8;b.plek=p;const l=Math.random()<.5;b.x=l?-70:W+70;b.y=Math.max(ruim(id),tss(S*.12,S*.4));vlieg(b,p.x,p.y,p.d,()=>zit(b,p));b.plek=p;return b}
function ga(b){vlieg(b,b.x<W/2?-110:W+110,Math.max(ruim(b.id),tss(S*.02,S*.3)),.8,()=>weg(b))}
const hoeveel=()=>T.breed?10:8;
/* de gewoonste Vlaamse tuinvogels komen het vaakst, naar de top 10 van het Vogelweekend */
const VAAK={huismus:4,koolmees:4,vink:3,pimpelmees:3.5,houtduif:3,kauw:2.5,merel:4,tortel:2.5,ekster:2.5,spreeuw:2.5,roodborst:3.5,winterkoning:1.6,heggenmus:1.6},ZELDEN={zanglijster:.5,gaai:.5,specht:.5,staartmees:.6};
const loten=a=>a.map(i=>[Math.pow(Math.random(),1/(VAAK[i]||1)),i]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
function schud(){const z=new Set(B.map(b=>b.id));rij=loten(hier().filter(i=>!z.has(i)&&(!ZELDEN[i]||Math.random()<ZELDEN[i]))).reverse()}
function bevolk(){B.forEach(b=>b.el.remove());B=[];const er=hier(),eerst=[...new Set(['merel','koolmees','huismus','roodborst',...loten(er.filter(i=>!ZELDEN[i]))])];
 const n=hoeveel();eerst.slice(0,n).forEach(i=>kom(i,true));if(B.length<n){schud();while(B.length<n&&rij.length)kom(rij.pop(),true)}
 const m=B.find(b=>b.id==='merel');if(m&&m.plek&&GROND.includes(m.plek.soort)&&!nacht){kl(m,'pik');m.wacht=3800}schud()}
function doe(b){ // kleine dingen die een vogel doet terwijl hij zit
 const s=b.plek&&b.plek.soort,g=GROND.includes(s)||s==='vijver',r=Math.random();
 if(s==='stam'){if(b.stand==='klop'){kl(b,'zit');b.wacht=tss(900,2200)}else{kl(b,'klop');b.wacht=tss(500,1100)}return}
 if(b.stand==='pik'||b.stand==='wip zit'){kl(b,'zit');b.wacht=tss(500,1600);return}
 if(g&&r<.5){kl(b,'pik');b.wacht=tss(1000,2400)}
 else if(g&&r<.82&&s!=='vijver'){const st=(T.breed?20:14)*b.m*2.4*(Math.random()<.5?-1:1),x=Math.max(b.plek.x-46,Math.min(b.plek.x+46,b.x+st*tss(1,2.6)));b.kijk=x>=b.x?1:-1;b.hup={ax:b.x,x,t:0,n:Math.max(1,Math.round(Math.abs(x-b.x)/(T.breed?15:10)))};b.wacht=b.hup.n*210+tss(200,900)}
 else if(r<.92){b.kijk*=-1;b.wacht=tss(900,2600)}
 else{kl(b,'wip zit');b.wacht=1050}
 teken1(b)}
function regie(){if(nacht||document.hidden)return;const vrij=B.filter(b=>b.stand!=='vliegt'&&b!==vast);if(!vrij.length)return;
 if(B.filter(b=>b.stand==='vliegt').length>1)return;const b=toeval(vrij);
 if(B.length<hoeveel()){if(!rij.length)schud();const i=rij.pop();if(i)kom(i);return}
 if(Math.random()<.45){const p=kies(b.id,b.plek);if(p){vlieg(b,p.x,p.y,p.d,()=>zit(b,p));b.plek=p;return}}
 ga(b)}
let laatst='';
function voorbij(welk){ // overvliegers
 const op=hier().filter(i=>['kraai','kauw','houtduif','spreeuw','ekster'].includes(i)&&!B.some(b=>b.id===i)),m=i=>V[i].m[maand()],pot=[...op,...op];for(const [i,k] of[['gierzwaluw',5],['meeuw',3],['ooievaar',2]])for(let j=0;j<k*m(i);j++)pot.push(i);
 let id=welk||toeval(pot);if(id===laatst&&!welk)id=toeval(pot);laatst=id;if(!id)return;const hoog=id==='meeuw'||id==='ooievaar',n=id==='gierzwaluw'?3:hoog?1+Math.floor(Math.random()*3):id==='kauw'||id==='spreeuw'?2:1,l=Math.random()<.5,vrij=ruim(id),y=Math.max(vrij,hoog?tss(T.breed?S*.1:S*.16,T.breed?S*.16:S*.2):tss(T.breed?S*.2:S*.22,T.breed?S*.3:S*.34));
 for(let i=0;i<n;i++){const b=maak(id);b.d=.8;b.gast=1;b.x=l?-80-i*(hoog?84:62):W+80+i*(hoog?84:62);b.y=y+(i%2?26:0)+i*7;b.sn=id==='gierzwaluw'?.75:id==='ooievaar'?3.1:id==='meeuw'?2.2:1.5;vlieg(b,l?W+130:-130,Math.max(vrij,b.y+tss(-34,24)),.8,()=>weg(b),hoog?0:.1)}}
function naarBed(){B.slice().forEach(b=>{if(b.stand==='vliegt')return;if(b.plek&&SLAAP.includes(b.plek.soort)){kl(b,'slaap');return}const p=kies(b.id,b.plek,SLAAP);if(p){vlieg(b,p.x,p.y,p.d,()=>zit(b,p));b.plek=p}else ga(b)})}
let vast=null,vorig=0;
function tik(t){const dt=Math.min(50,t-vorig||16);vorig=t;
 for(const b of B.slice()){
  if(b.vl){const f=b.vl;f.t+=dt;let q=Math.min(1,f.t/f.T);q=b.gast?q:q<.5?2*q*q*(.6+.4*q*2)+q*.2*(1-2*q):1-Math.pow(1-q,2)*2*(.9);q=Math.max(0,Math.min(1,q));const u=1-q,x=u*u*f.ax+2*u*q*f.cx+q*q*f.x,y=u*u*f.ay+2*u*q*f.cy+q*q*f.y,hk=Math.atan2(y-b.y,Math.abs(x-b.x)+.6)*57.3;
   b.rot+=((LUCHT[b.id]?0:22)+Math.max(-32,Math.min(30,hk*.6))-b.rot)*.18;b.x=x;b.y=y;b.d=f.ad+(f.d-f.ad)*q;teken1(b);if(f.t>=f.T){b.vl=null;f.na()}continue}
  if(b.hup){const h=b.hup;h.t+=dt/(h.n*210);const q=Math.min(1,h.t),n=q*h.n;b.x=h.ax+(h.x-h.ax)*(Math.floor(n)+Math.min(1,(n%1)*1.5))/h.n;if(q>=1)b.x=h.x;b.y=b.plek?b.plek.y-Math.abs(Math.sin(Math.min(1,(n%1)*1.5)*Math.PI))*11*b.m*2:b.y;if(q>=1){b.hup=null;if(b.plek)b.y=b.plek.y}teken1(b)}
  if(!nacht&&(b.wacht-=dt)<0&&!b.hup)doe(b)}
 if((volgt-=dt)<0){volgt=tss(2600,5200);regie()}
 if((over-=dt)<0){over=tss(8000,15000);if(!nacht&&!document.hidden)voorbij(eersteKeer?'ooievaar':0),eersteKeer=0}
 requestAnimationFrame(tik)}
function zetNacht(n){nacht=n;root.classList.toggle('nacht',n);$('knNacht').setAttribute('aria-label',n?'Maak het dag':'Maak het nacht');
 $('icNacht').setAttribute('d',n?'M12 8a4 4 0 1 0 .01 0M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6L6 6M18 18l1.4 1.4M4.6 19.4L6 18M18 6l1.4-1.4':'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z');
 if(n)naarBed();else B.forEach((b,i)=>{if(b.stand==='slaap'){kl(b,'zit');b.wacht=tss(300,1800)}if(!SLAAP.includes(WOONT[b.id]?.[0])&&b.plek)setTimeout(()=>{if(nacht||b.vl||!B.includes(b)||!b.plek)return;const p=kies(b.id,b.plek,[...GROND,'vijver'])||(!WOONT[b.id].includes(b.plek.soort)&&kies(b.id,b.plek));if(p){vlieg(b,p.x,p.y,p.d,()=>{zit(b,p);if(GROND.includes(p.soort)){kl(b,'pik');b.wacht=2600}});b.plek=p}},400+i*260)});volgt=4200;kopregel()}
function kopregel(){const z=zonuren(new Date());$('dag').textContent=nacht?'sst, ze slapen':sz===echtSz?`tik op een vogel`:`zo is het in de ${sz}`;
 $('dag').title=`${nu.getDate()} ${MND[maandNu]}. Zon op om ${uur(z.op)}, onder om ${uur(z.onder)}`}
function kiesSz(s){sz=s;document.querySelectorAll('#sz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));bouw();bevolk();kopregel()}

/* ---------- fiche ---------- */
const fiche=$('fiche'),muur=$('muur');let open=null,terug=null;
const kruis='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
const beeld=(id,h='')=>{const gz=LUCHT[id],lang=id==='ekster'||id==='staartmees';return `<svg viewBox="${id==='ooievaar'?'-230 -185 460 290':id==='meeuw'?'-190 -165 380 250':gz?'-150 -135 300 200':lang?'-185 -128 320 166':'-150 -124 300 150'}" aria-hidden="true" class="${gz?'vliegt '+gz:'zit'}">${gz?'':`<path d="M-600,0H600V90H-600Z" fill="#161616" opacity=".13"/><path d="M-600,0H600" stroke="#161616" stroke-width="3"/>`}${teken(id,maand())}</svg>`};
function wanneer(v){const m=v.m;if(!m.includes(0))return m.includes(1)?'Het hele jaar, maar niet altijd even zichtbaar':'Het hele jaar';let a=m.findIndex((x,i)=>x&&!m[(i+11)%12]),z=a;while(m[(z+1)%12])z=(z+1)%12;return `Van ${MND[a]} tot ${MND[z]}`}
function toon(id,b){sluitMuur();open=id;vast=b||null;terug=document.activeElement;const v=V[id],nuM=maand();
 $('ficheIn').innerHTML=`<div class="kop" style="--k:${v.kleur}">${beeld(id)}<button class="sluit" aria-label="Sluit">${kruis}</button><button class="pijl l" aria-label="Vorige vogel"><svg class="ico" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button class="pijl r" aria-label="Volgende vogel"><svg class="ico" viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button></div>
 <div class="tekst" style="--k:${v.kleur}"><h2>${v.n}</h2><p class="la">${v.la}, ${v.cm}${v.ook?`<br>${v.ook}`:''}</p>
 <div class="tel"><div class="telkop"><p id="telT"></p><span class="aantal" id="aantal"></span></div><div class="raamwerk"><button class="pm" id="min" aria-label="Een minder">\u2212</button><div class="draad" id="draad" role="slider" tabindex="0" aria-label="Aantal ${v.n} vandaag gezien" aria-valuemin="0" aria-valuemax="99">${'<i></i>'.repeat(10)}</div><button class="pm" id="plus" aria-label="Een meer">+</button></div></div>
 <dl><dt>Dit eet hij</dt><dd>${v.eet}</dd><dt>Zo doet hij in de tuin</dt><dd>${v.tuin}</dd><dt>Zo herken je hem</dt><dd>${v.herken}</dd>
 <dt>Wanneer zie je hem</dt><dd>${wanneer(v)}<div class="mnd" role="img" aria-label="${wanneer(v)}">${v.m.map((x,i)=>`<span class="m${x}${i===nuM?' nu':''}"><b></b>${i===nuM?`<em>${'JFMAMJJASOND'[i]}</em>`:'JFMAMJJASOND'[i]}</span>`).join('')}</div></dd>
 <dt>Waar komt hij voor</dt><dd>${v.waar}</dd><dt>Leuk om te weten</dt><dd>${v.leuk}</dd></dl></div>`;
 const q=s=>$('ficheIn').querySelector(s),i=VOGELS.indexOf(v);
 q('.sluit').onclick=sluit;q('.pijl.l').onclick=()=>toon(VOGELS[(i+VOGELS.length-1)%VOGELS.length].id);q('.pijl.r').onclick=()=>toon(VOGELS[(i+1)%VOGELS.length].id);
 $('min').onclick=()=>{zet(id,vandaag(id)-1);toonTel()};$('plus').onclick=()=>{zet(id,vandaag(id)+1);toonTel()};
 const d=$('draad'),kr=[...d.children];
 d.onclick=e=>{const r=d.getBoundingClientRect(),x=e.clientX-r.left;let best=0,m=1e9;kr.forEach((k,j)=>{const c=k.getBoundingClientRect(),a=Math.abs(c.left+c.width/2-r.left-x);if(a<m){m=a;best=j}});const n=Math.min(10,vandaag(id));zet(id,best<n?best:best+1);toonTel()};
 d.onkeydown=e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();e.stopPropagation();zet(id,vandaag(id)+s);toonTel()}};
 toonTel();$('ficheIn').scrollTop=0;fiche.classList.add('open');$('ficheIn').focus({preventScroll:true})}
function toonTel(){if(!open||!$('draad'))return;const n=vandaag(open),g=dagen(open),c=Math.min(10,n);[...$('draad').children].forEach((k,i)=>{k.classList.toggle('aan',i<c);k.style.left=i<c?`${i*8.1}%`:`${100-(10-i)*8.1}%`});
 $('draad').setAttribute('aria-valuenow',n);$('aantal').textContent=n;$('min').disabled=!n;$('min').style.opacity=n?1:.35;
 $('telT').textContent=n?(g>1?`Vandaag geteld. Al op ${g} dagen gezien.`:'Geteld. Zijn huisje op de muur is bewoond.'):g?`Al op ${g===1?'één dag':g+' dagen'} gezien. Vandaag ook?`:'Zie je hem in het echt? Schuif een kraal.'}
function sluit(){fiche.classList.remove('open');open=null;vast=null;if(terug&&terug.isConnected&&terug.focus)terug.focus({preventScroll:true})}

/* ---------- vogelmuur ---------- */
const HK=['#F2B630','#E5573F','#4C9BD6','#6DB35A','#F4EBD8','#E98AA4','#8C6BC0'];
function huisje(v,i){const g=gezien(v.id),c=HK[(i*3+(i>6)+(i>13))%7],gz=LUCHT[v.id],mees=gz?null:VORM[soort(v.id,maand()).v].oog;
 return `<svg viewBox="0 0 100 112" aria-hidden="true"><path d="M16,40V106H84V40L50,10Z" fill="${c}" stroke="#161616" stroke-width="4" stroke-linejoin="round"/><path d="M16,84H84" stroke="#161616" stroke-width="2" opacity=".25"/><clipPath id="h${i}"><path d="M0,0H100V66a27,25 0 0 1 -23,-5 A27,27 0 0 1 23,61 Z M23,60a27,27 0 0 0 54,0a27,27 0 0 0 -54,0"/></clipPath><circle cx="50" cy="60" r="26" fill="${g?'#3A2C22':'#2A211B'}" stroke="#161616" stroke-width="4"/>${g?`<clipPath id="r${i}"><circle cx="50" cy="60" r="24"/></clipPath><g clip-path="url(#r${i})"><g style="--rand:transparent" class="${gz?'':'zit'}" transform="translate(${v.id==='ooievaar'?-8:v.id==='meeuw'?16:gz?12:50-mees[0]*.74} ${v.id==='ooievaar'?104:v.id==='meeuw'?97:gz?107:58-(mees[1]-13)*.74}) scale(${v.id==='ooievaar'?.95:v.id==='meeuw'?.86:gz?1.12:.74})">${teken(v.id,maand())}</g></g><circle cx="50" cy="60" r="26" fill="none" stroke="#161616" stroke-width="4"/>`:''}<path d="M6,42L50,6L94,42" fill="none" stroke="#161616" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M6,42L50,6L94,42" fill="none" stroke="#7A5A40" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`}
/* een geschrapte soort kan nog in oude tellingen zitten: bewaren, niet tonen */
const ken=d=>Object.entries(d||{}).filter(([k])=>V[k]);
const zin=d=>ken(d).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${n} ${V[k].n.toLowerCase()}`).join(', ');
const datum=k=>{const [j,m,d]=k.split('-').map(Number);return k===dagId()?'vandaag':`${d} ${MND[m-1]}${j!==nu.getFullYear()?' '+j:''}`};
function vulMuur(){const n=VOGELS.filter(v=>gezien(v.id)).length,dg=Object.keys(log).filter(k=>ken(log[k]).length).sort().reverse(),tot=ken(log[dagId()]).reduce((a,b)=>a+b[1],0);
 $('muurIn').innerHTML=`<div class="bord"><button class="sluit" aria-label="Sluit">${kruis}</button><h2>${n?`${n} van ${VOGELS.length} huisjes bewoond`:'Je muur staat nog leeg'}</h2><p>${n?'Elke soort die je in het echt ziet, trekt in. Tik op een huisje voor de fiche.':'Zie je een vogel in je echte tuin? Tik op zijn huisje en schuif een kraal. Dan trekt hij in.'}</p></div>
 <div class="huizen">${VOGELS.map((v,i)=>{const t=vandaag(v.id),weg=!v.m[maandNu],k=weg?[1,2,3,4,5,6,7,8,9,10,11].map(j=>(maandNu+j)%12).find(j=>v.m[j]):0;return `<button class="huis" data-id="${v.id}" aria-label="${v.n}${gezien(v.id)?', gezien':', nog niet gezien'}">${t?`<em>${t}</em>`:''}${huisje(v,i)}<span>${v.n}${weg?`<small>komt in ${MND[k]}</small>`:''}</span></button>`}).join('')}</div>
 <div class="bord"><h2 style="font-size:26px">Telboek</h2>${dg.length?`<ul class="dagboek">${dg.slice(0,21).map(k=>`<li><b>${datum(k)}</b>${zin(log[k])}</li>`).join('')}</ul>`:'<p>Hier komt wat je per dag telt.</p>'}${tot?`<div class="rijtje"><button class="knop" id="kopie">Kopieer vandaag</button></div>`:''}
 <p class="klein">Tel hoeveel je er tegelijk ziet. Zo tel je dezelfde merel geen twee keer.</p>
 ${db?'':'<p class="klein">Je tellingen blijven op dit toestel. Wis je de gegevens van je browser, dan zijn ze weg.</p>'}
 <p class="klein">Belangrijkste bronnen: <a href="https://www.vlaanderen.be/inbo/rapporten/abv-trends-2007-2025/soort/houtduif.html" target="_blank" rel="noopener">INBO, broedvogeltrends</a>, <a href="https://www.vogelbescherming.nl/docs/4a343241-0a30-400e-867f-c7621f396f66.pdf" target="_blank" rel="noopener">Vogelbescherming</a>, <a href="https://www.ivn.nl/app/uploads/sites/200/2022/10/vawa_vogels_tuinvogelperikelen.pdf" target="_blank" rel="noopener">IVN, tuinvogels</a>, <a href="https://www.zooplanckendael.be/files/preview/ooievaar-1-79f6717b06.pdf" target="_blank" rel="noopener">ZOO Planckendael</a>, <a href="https://www.natuurpunt.be/system/files/publications/2025-03/HetGroteVogelweekend_Rapport_2025.pdf" target="_blank" rel="noopener">Natuurpunt, Vogelweekend 2025</a> en <a href="https://www.vrt.be/vrtnws/nl/2026/01/26/vogeltelweekend-natuurpunt-resultaten/" target="_blank" rel="noopener">VRT, Vogeltelweekend 2026</a>.</p></div>`;
 $('muurIn').querySelector('.sluit').onclick=sluitMuur;$('muurIn').querySelectorAll('.huis').forEach(h=>h.onclick=()=>toon(h.dataset.id));
 if($('kopie'))$('kopie').onclick=async e=>{const t=`Vogels in mijn tuin, ${nu.getDate()} ${MND[nu.getMonth()]} ${nu.getFullYear()}\n`+ken(log[dagId()]).map(([k,n])=>`${n} x ${V[k].n}`).join('\n');try{await navigator.clipboard.writeText(t);e.target.textContent='Gekopieerd'}catch(_){e.target.textContent='Kopiëren lukt hier niet'}}}
function toonMuur(){fiche.classList.remove('open');open=null;vulMuur();muur.classList.add('open');$('muurIn').scrollTop=0;$('muurIn').focus({preventScroll:true})}
function sluitMuur(){muur.classList.remove('open')}
let stand=-1;
function ververs(){const n=VOGELS.filter(v=>gezien(v.id)).length;$('stand').textContent=`${n} van ${VOGELS.length} gezien`;if(n!==stand){stand=n;if(T){bouw();muurklik()}}if(muur.classList.contains('open'))vulMuur()}
/* de muur in de tuin is ook een knop */
let mk=null;
function muurklik(){if(mk)mk.remove();mk=document.createElementNS('http://www.w3.org/2000/svg','rect');const m=T.muur;mk.id='muurknop';for(const k of['x','y'])mk.setAttribute(k,f1(m[k]));mk.setAttribute('width',f1(m.w));mk.setAttribute('height',f1(m.h));mk.setAttribute('rx',8);mk.setAttribute('role','button');mk.setAttribute('tabindex','0');mk.setAttribute('aria-label','Open de vogelmuur');mk.onclick=toonMuur;mk.onkeydown=e=>{if(e.key==='Enter'){toonMuur()}};decor.appendChild(mk);laag.style.pointerEvents='none'}
document.head.insertAdjacentHTML('beforeend','<style>.vogel{pointer-events:auto}</style>');

document.querySelectorAll('#sz button').forEach(b=>b.onclick=()=>{kiesSz(b.dataset.s);muurklik()});
$('knMuur').onclick=toonMuur;$('knNacht').onclick=()=>zetNacht(!nacht);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(open)sluit();else sluitMuur()}if(open&&e.target.id!=='draad'){if(e.key==='ArrowRight')fiche.querySelector('.pijl.r').click();if(e.key==='ArrowLeft')fiche.querySelector('.pijl.l').click()}});
$('tuin').addEventListener('click',e=>{if(open&&!e.target.closest('.vogel')&&e.target.id!=='muurknop')sluit()});
let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{const r=$('tuin').getBoundingClientRect();if(Math.abs(r.width-W)>2||Math.abs(r.height-S)>60){bouw();muurklik();bevolk()}},160)}).observe($('tuin'));

/* begin: is het buiten donker, dan wordt het hier even ochtend */
if(donker()&&!RM){nacht=true;root.classList.add('nacht')}
kiesSz(echtSz);muurklik();ververs();
if(nacht)setTimeout(()=>zetNacht(false),2400);
requestAnimationFrame(tik);
if(location.hostname==='localhost')self.__test={toon,toonMuur,zetNacht,voorbij,kiesSz,zet,get B(){return B}};
}
