/* De tuin: alles wordt berekend uit de schermmaat, zodat hij op gsm en laptop past. */
const SEIZOEN={
winter:{n:'Winter',lucht:['#A9C9DE','#F3E7D2'],gras:'#A9A86A',gras2:'#BDB67C',gras3:'#8E9157',wild:['#CDB57E','#B99E66','#A08A58'],wolk:'#FFFFFF',licht:'#FFE3A3'},
lente:{n:'Lente',lucht:['#7CC3EE','#E9F5E6'],gras:'#86BE4E',gras2:'#9FD05F',gras3:'#6BA53E',wild:['#79B244','#95C95A','#5F9A3A'],wolk:'#FFFFFF',licht:'#FFF0B0'},
zomer:{n:'Zomer',lucht:['#3F9DE6','#CDEBFA'],gras:'#B5B957',gras2:'#D2C677',gras3:'#8FA545',wild:['#D6B774','#C49C5E','#8FA84A'],wolk:'#FFFFFF',licht:'#FFE680'},
herfst:{n:'Herfst',lucht:['#8FB9D6','#F8DDB4'],gras:'#97A84E',gras2:'#AEB65E',gras3:'#7C8C40',wild:['#C79A50','#AD7F40','#8B8B46'],wolk:'#FFF6E8',licht:'#FFD489'}};
const seizoenVan=m=>m===11||m<2?'winter':m<5?'lente':m<8?'zomer':'herfst';
function dobbel(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const f1=n=>(+n).toFixed(1);

function bouwTuin(W,S,sz,gezien){
 const P=SEIZOEN[sz],wi=sz==='winter',le=sz==='lente',zo=sz==='zomer',he=sz==='herfst',r=dobbel(7);
 const breed=W/S>1.05, cx=W*(breed?.53:.5), Wf=W*(breed?.56:.7), Wb=breed?Math.min(W*.175,S*.34):W*.3, Yb=S*(breed?.655:.64);
 const sf=Wf/2.5,sb=Wb/2.5,u=breed?Math.min(W/1280,S/720):W/390; // u = algemene lijnmaat
 const s=t=>1/((1-t)/sb+t/sf), Y=t=>Yb+(s(t)-sb)/(sf-sb)*(S-Yb);
 const pt=(x,t,h=0)=>[cx+x*2.5*s(t),Y(t)-h*s(t)], p=(x,t,h=0)=>pt(x,t,h).map(f1).join(',');
 const ink=INK,leven=[],o=[],lw=k=>f1(k*Math.max(.8,u*.95));
 const poly=(a,fill,st=ink,w=2.6)=>`<path d="M${a.join(' L')}Z" fill="${fill}" stroke="${st}" stroke-width="${lw(w)}" stroke-linejoin="round"/>`;
 const lijn=(d,st,w,x='')=>`<path d="${d}" fill="none" stroke="${st}" stroke-width="${lw(w)}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
 const add=x=>o.push(x);
 const muurT=Yb-2.45*sb;                                   // bovenkant achtermuur
 /* lucht */
 add(`<defs><linearGradient id="lu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.lucht[0]}"/><stop offset=".62" stop-color="${P.lucht[1]}"/></linearGradient></defs><rect width="${W}" height="${S}" fill="url(#lu)"/>`);
 add(`<g id="zon"><circle r="${f1(34*u)}" fill="${P.licht}" opacity=".45"/><circle r="${f1(22*u)}" fill="#FFF3C4"/></g>`);
 const wolk=(x,y,k,d)=>`<g class="wolk" style="--d:${d}s"><path transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k*u)})" d="M-58,12 Q-72,10 -66,-4 Q-60,-16 -44,-12 Q-38,-36 -12,-32 Q4,-48 24,-32 Q46,-34 48,-14 Q68,-14 66,2 Q64,12 52,12Z" fill="${P.wolk}" opacity="${wi?.75:.95}"/></g>`;
 add(breed?wolk(W*.66,S*.3,1,90)+wolk(W*.87,S*.22,1.3,120)+wolk(W*.08,S*.24,.9,100):wolk(W*.84,S*.2,.72,90)+wolk(W*.62,S*.3,.6,120));
 /* huizenrij */
 const hy=muurT+(breed?46:22)*u, hh=(breed?S*.165:S*.125), hz=[];
 const rij=[['#8A8F98','#C99B7C',1.1,0,1],['#E0693B','#B98566',1,1,0],['#6E7480','#B98566',1.1,0,1],['#E0693B','#C79D80',1.1,1,0],['#767C88','#F3F0EA',1.2,0,1],
  ['#D9603A','#EFC79A',.9,0,0],['#59606C','#FBFAF6',1.25,2,0],['#59606C','#FBFAF6',1.2,1,0],['#E0693B','#E9B684',1.1,0,1],['#7E848E','#F7F4EE',1.3,1,1],['#D9603A','#C98F6C',1,0,1]];
 const hB=breed?W*.092:W*.135,x0=breed?-W*.01:-W*.22;let hx=x0;
 rij.forEach(([dk,mr,b,pan,raam],i)=>{const w=hB*b,j=(i*37%17)/17,top=hy-hh*(1+.22*j+(i>8?.16:0)),goot=top+hh*.42,st='#4B4A52';
  hz.push(`<path d="M${f1(hx)},${f1(goot)} L${f1(hx+w*.09)},${f1(top)} L${f1(hx+w*1.02)},${f1(top)} L${f1(hx+w)},${f1(goot)}Z" fill="${dk}" stroke="${st}" stroke-width="${lw(1.7)}" stroke-linejoin="round"/><rect x="${f1(hx)}" y="${f1(goot)}" width="${f1(w)}" height="${f1(hh*2)}" fill="${mr}" stroke="${st}" stroke-width="${lw(1.7)}"/>`);
  if(pan)hz.push(`<path d="M${f1(hx+w*.2)},${f1(top+hh*.07)} h${f1(w*.62)} l${f1(-w*.04)},${f1(hh*.27)} h${f1(-w*.62)}Z" fill="#22304D" stroke="#8FA4C4" stroke-width="${lw(.8)}"/><path d="M${f1(hx+w*.18)},${f1(top+hh*.2)} h${f1(w*.62)} M${f1(hx+w*.4)},${f1(top+hh*.07)} l${f1(-w*.04)},${f1(hh*.27)} M${f1(hx+w*.6)},${f1(top+hh*.07)} l${f1(-w*.04)},${f1(hh*.27)}" stroke="#8FA4C4" stroke-width="${lw(.8)}" fill="none"/>`);
  else hz.push(`<rect x="${f1(hx+w*.45)}" y="${f1(top+hh*.13)}" width="${f1(w*.2)}" height="${f1(hh*.15)}" fill="#CFE3EE" stroke="${st}" stroke-width="${lw(1.2)}"/>`);
  for(const q of[.16,.58])hz.push(`<rect class="raam${(i*7+q*100|0)%3?" aan":""}" x="${f1(hx+w*q)}" y="${f1(goot+hh*.14)}" width="${f1(w*.24)}" height="${f1(hh*.28)}" fill="#DCE9EF" stroke="${st}" stroke-width="${lw(1.3)}"/>`);
  if(raam)hz.push(`<rect x="${f1(hx+w*.82)}" y="${f1(top-hh*.15)}" width="${f1(w*.13)}" height="${f1(hh*.24)}" fill="#B5694A" stroke="${st}" stroke-width="${lw(1.4)}"/>`);
  hx+=w});
 add(`<g>${hz.join('')}</g>`);
 /* metalen schouw */
 const sx=breed?W*.735:W*.745,st0=breed?Math.max(S*.19,hy-hh*2):hy-hh*2;
 leven.push(wi||he?`<g class="rook" transform="translate(${f1(sx)} ${f1(st0)}) scale(${f1(u)})"><circle r="6" fill="#fff"/><circle r="6" fill="#fff"/><circle r="6" fill="#fff"/></g>`:'');add(`<path d="M${f1(sx-14*u)},${f1(hy)} V${f1(st0+hh*.5)} M${f1(sx-14*u)},${f1(hy-hh)} L${f1(sx)},${f1(hy-hh*1.2)}" stroke="#8C9299" stroke-width="${lw(1.8)}" fill="none"/><rect x="${f1(sx-4*u)}" y="${f1(st0)}" width="${f1(8*u)}" height="${f1(hy-st0)}" fill="#C9CFD4" stroke="#4B4A52" stroke-width="${lw(1.6)}"/><path d="M${f1(sx-8*u)},${f1(st0)} h${f1(16*u)}" stroke="#4B4A52" stroke-width="${lw(3.4)}" stroke-linecap="round"/>`);
 const grens=o.length; // alles hiervoor ligt achter de hoge vliegers, alles hierna ervoor
 /* grote wilg bij de buren, links achteraan */
 const wx=breed?W*.335:W*.27, wb=Yb-1.2*sb, wt=breed?S*.03:S*.175, wh=wb-wt, ww=breed?W*.19:W*.36, wilgplek=[];let stamplek=null;
 {let best=9;const tak=[[],[],[],[],[]],blad=[];const R=dobbel(21);
  const groei=(x,y,a,l,d)=>{const k=(R()-.5)*.34,x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l,mx=(x+x2)/2+Math.cos(a)*l*k*.5,my=(y+y2)/2+Math.sin(a)*l*k*.5;
   tak[Math.min(4,d)].push(`M${f1(x)},${f1(y)}Q${f1(mx)},${f1(my)} ${f1(x2)},${f1(y2)}`);
   if(d>=2&&d<=3)wilgplek.push([x2,y2]);if(d===1&&Math.abs(a)<best){best=Math.abs(a);stamplek=[(x+x2)/2,(y+y2)/2,a]}
   if(d>=3)blad.push([x2,y2]);
   if(d>=6||y2<wt+wh*.02)return;
   const n=d<1?6:d<5?(R()<.45?3:2):2;
   for(let i=0;i<n;i++){const q=n===1?0:(i/(n-1)-.5);groei(x2,y2,a*(d<2?.95:.8)+q*(d<1?1.75:.72)+(R()-.5)*.26,l*(d<1?1.35-Math.abs(q)*.35:.72+R()*.12),d+1)}};
  groei(wx,wb+wh*.1,.02,wh*.21,0);
  const br=[12,6.4,3.8,2.2,1.15].map(q=>q*(breed?1:.8));
  add('<g class="wilg">'+lijn(`M${f1(wx)},${f1(wb+wh*.3)} L${f1(wx)},${f1(wb+wh*.06)}`,ink,br[0]+5)+(wi?[0,1,2]:[0,1]).map(i=>lijn(tak[i].join(''),ink,br[i]+3.4)).join('')+lijn(`M${f1(wx)},${f1(wb+wh*.3)} L${f1(wx)},${f1(wb+wh*.06)}`,'#8A7358',br[0])
   +(wi?[4,3,2,1,0]:[1,0]).map(i=>lijn(tak[i].join(''),wi?['#8A7358','#8A7358','#93794F','#A98B4C','#C2A050'][i]:['#8A7358','#7A654C','#76654A','#7C7448','#7C8448'][i],br[i])).join('')+'</g>');
  if(!wi){const kl=le?['#A9D36A','#C6E58A','#8BBF55']:zo?['#7FA65C','#B4CBA0','#5E8A49']:['#D2AC45','#EBCB69','#B28A35'];
   const bol=[[.02,-.5,.24],[-.34,-.34,.27],[.36,-.36,.27],[-.62,-.02,.28],[.64,-.04,.27],[0,-.12,.36],[-.8,.34,.25],[.8,.32,.25],[-.36,.18,.32],[.38,.16,.32],[-.62,.62,.27],[.62,.62,.27],[0,.42,.36],[-.24,.74,.28],[.28,.76,.28]];
   const c=(q,e=0,k=1,dx=0,dy=0)=>`<ellipse cx="${f1(wx+(q[0]+dx)*ww)}" cy="${f1(wt+wh*(.5+(q[1]+dy)*.62))}" rx="${f1(q[2]*ww*1.15*k+e)}" ry="${f1(q[2]*wh*.56*k+e)}"/>`;
   const los=[],los2=[];for(let i=0;i<(breed?330:200);i++){const a=R()*6.283,q=Math.sqrt(R());let x=Math.cos(a)*q*.94,y=Math.sin(a)*q*.82+.06;const X=wx+x*ww,Yy=wt+wh*(.5+y*.62),h=-1.57+x*.9+(R()-.5)*.9,l=(8+R()*6)*u*.9,dx=Math.cos(h)*l,dy=Math.sin(h)*l,nx=-Math.sin(h)*l*.2,ny=Math.cos(h)*l*.2;(R()<.6?los:los2).push(`M${f1(X)},${f1(Yy)}q${f1(dx/2+nx)},${f1(dy/2+ny)} ${f1(dx)},${f1(dy)}q${f1(-dx/2-nx)},${f1(-dy/2-ny)} ${f1(-dx)},${f1(-dy)}Z`)}
   add(`<g class="wilg kroon" ><g fill="${ink}">${bol.map(q=>c(q,2.6*u)).join('')}</g><g fill="${kl[0]}">${bol.map(q=>c(q)).join('')}</g>${bol.map(q=>`<g fill="${kl[2]}">${c(q)}</g><g fill="${kl[0]}">${c(q,0,.9,-.02,-.05)}</g>`).join('')}<path d="${los.join('')}" fill="${kl[1]}"/><path d="${los2.join('')}" fill="${kl[2]}"/></g>`)}
 }
 /* achtermuur in baksteen */
 const ml=pt(-1,0),mr=pt(1,0),bs=['#C8674A','#B9583D','#D67A58'];
 {const b=[];const rh=sb*.17,n=Math.ceil(2.45*sb/rh);for(let i=1;i<n;i++)b.push(`M${f1(ml[0])},${f1(Yb-i*rh)}H${f1(mr[0])}`);
  for(let i=0;i<n;i++)for(let x=ml[0]+(i%2?rh:rh*2);x<mr[0];x+=rh*2.6)if(r()<.34)b.push(`M${f1(x)},${f1(Yb-i*rh)}v${f1(-rh)}`);
  add(`<rect x="${f1(ml[0])}" y="${f1(muurT)}" width="${f1(mr[0]-ml[0])}" height="${f1(2.45*sb)}" fill="${bs[0]}" stroke="${ink}" stroke-width="${lw(2.6)}"/><path d="${b.join('')}" stroke="${bs[1]}" stroke-width="${lw(1)}" fill="none"/>
  <rect x="${f1(ml[0]-3*u)}" y="${f1(muurT-5*u)}" width="${f1(mr[0]-ml[0]+6*u)}" height="${f1(7*u)}" rx="2" fill="#D9CFC0" stroke="${ink}" stroke-width="${lw(2.2)}"/>`);}
 /* grasmat */
 add(`<path d="M${p(-1,0)} L${p(1,0)} L${p(1,1.02)} L${p(-1,1.02)}Z" fill="${P.gras}" stroke="${ink}" stroke-width="${lw(2.6)}"/>`);
 add(`<path d="M${p(-.02,.12)} Q${p(.05,.35)} ${p(-.12,.6)} T${p(-.3,1)} L${p(.5,1)} Q${p(.36,.7)} ${p(.42,.45)} T${p(.36,.14)}Z" fill="${P.gras2}"/>`);
 {const R=dobbel(31),q=[[],[]];for(let i=0;i<130;i++){const x=-.95+1.9*R(),t=.1+R()*.86,[X,Z]=pt(x,t),g=s(t)*.07;q[i%2].push(`M${f1(X)},${f1(Z)}l${f1(-g*.5)},${f1(-g)}M${f1(X+g*.4)},${f1(Z)}l${f1(g*.3)},${f1(-g*1.2)}`)}
  add(lijn(q[0].join(''),P.gras3,1.5)+lijn(q[1].join(''),wi?'#CFC48C':zo?'#E5D88E':'#C3E07E',1.4));
  if(he||wi){const b=[[],[]];for(let i=0;i<(he?70:16);i++){const x=-.9+1.5*R(),t=.12+R()*.8,[X,Z]=pt(x,t),g=s(t)*.05;b[i%2].push(`M${f1(X-g)},${f1(Z)}Q${f1(X)},${f1(Z-g)} ${f1(X+g)},${f1(Z-g*.2)}Q${f1(X)},${f1(Z+g*.7)} ${f1(X-g)},${f1(Z)}Z`)}add(`<path d="${b[0].join('')}" fill="${he?'#E0B44A':'#A98655'}"/><path d="${b[1].join('')}" fill="${he?'#C9693A':'#8F6E45'}"/>`)}
  if(le){for(let i=0;i<34;i++){const [X,Z]=pt(-.6+1.2*R(),.15+R()*.75);add(`<circle cx="${f1(X)}" cy="${f1(Z)}" r="${f1(2.6*u)}" fill="#fff"/><circle cx="${f1(X)}" cy="${f1(Z)}" r="${f1(1.1*u)}" fill="#F4C430"/>`)}}}
 /* zonneterras */
 {const a=[p(-.99,.01),p(.26,.01),p(.3,.17),p(-.99,.17)],h=.16;add(poly([p(-.99,.17,h),p(.3,.17,h),p(.3,.17),p(-.99,.17)],wi?'#7C6552':'#9A714F'));
  add(poly([p(-.99,.01,h),p(.26,.01,h),p(.3,.17,h),p(-.99,.17,h)],wi?'#A38B74':'#C79A6E'));let d='';for(let i=1;i<6;i++)d+=`M${p(-.99,.01+.16*i/6,h)} L${p(.26+.04*i/6,.01+.16*i/6,h)}`;add(lijn(d,wi?'#7C6552':'#9A714F',1.3));}
 /* vogelhuisjes: een per soort, met een kopje als je hem gezien hebt */
 const huis=[];{const links=-.93,rechts=.36,k=[8,7,7],kl=['#F2B630','#E5573F','#4C9BD6','#6DB35A','#F4EBD8','#E98AA4','#8C6BC0'];let i=0;
  k.forEach((n,rij)=>{for(let j=0;j<n;j++,i++){const v=VOGELS[i];if(!v)break;const x=links+(rechts-links)*((j+.5)/n),h=2.12-rij*.66+(i*13%5-2)*.035,[X,Z]=pt(x,0,h),g=sb*.185,c=kl[(i*3+rij)%7];huis.push([X,Z]);
   add(`<path d="M${f1(X-g)},${f1(Z-g*.7)} V${f1(Z+g*1.1)} H${f1(X+g)} V${f1(Z-g*.7)} L${f1(X)},${f1(Z-g*1.5)}Z" fill="${c}" stroke="${ink}" stroke-width="${lw(1.7)}" stroke-linejoin="round"/><path d="M${f1(X-g*1.35)},${f1(Z-g*.5)} L${f1(X)},${f1(Z-g*1.6)} L${f1(X+g*1.35)},${f1(Z-g*.5)}" fill="none" stroke="${ink}" stroke-width="${lw(3)}" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${f1(X)}" cy="${f1(Z+g*.1)}" r="${f1(g*.5)}" fill="${gezien(v.id)?'#FFF3B0':'#2A211B'}" ${gezien(v.id)?`stroke="${ink}" stroke-width="${lw(1.3)}"`:''}/>${gezien(v.id)?`<circle cx="${f1(X)}" cy="${f1(Z+g*.16)}" r="${f1(g*.27)}" fill="${ink}"/>`:''}`)}})}
 /* wilde wingerd over muur en huisjes: groen, vuurrood of kale ranken; de vliegopeningen blijven vrij */
 {const R=dobbel(5),c=le?['#86BF4E','#A9D86C','#6DA63F']:zo?['#4A943B','#76BC4E','#39782F']:['#C4342B','#E4572E','#9E2430'],ra=[],fijn=[],bl=[[],[],[]],g0=sb*.2;
  const vrij=(X,Z,m)=>huis.every(q=>Math.hypot(q[0]-X,q[1]+g0*.1-Z)>m);
  for(const x0 of[-.98,-.82,-.66,-.47,-.3,-.12,.06,.24,.4,.97]){let [x,y]=pt(x0,0);let d=`M${f1(x)},${f1(y)}`;while(y>muurT-3*u){const st=sb*.14,nx=x+(R()-.5)*st*1.3;y-=st;d+=`Q${f1(x+(R()-.5)*st)},${f1(y+st*.5)} ${f1(nx)},${f1(y)}`;if(R()<.55){const l=(R()-.5)*sb*.62;fijn.push(`M${f1(nx)},${f1(y)}q${f1(l*.4)},${f1(-sb*.12)} ${f1(l)},${f1(-sb*(.05+R()*.14))}`)}x=nx}ra.push(d)}
  add(lijn(ra.join(''),wi?'#4A3226':'#5E4130',wi?1.9:1.6)+lijn(fijn.join(''),wi?'#6B4A38':'#5E4130',1.1));
  if(!wi){const n=le?190:300;for(let i=0;i<n;i++){const rand=i<n*.34,x=-1.01+1.44*R(),h=rand?2.62-R()*.3:.35+R()*2.2;if(x>.4&&!rand&&R()<.6)continue;const [X,Z]=pt(x,0,h),g=sb*(.062+R()*.04);if(!vrij(X,Z,g0*.5+g*.95))continue;
    const a=(R()-.5)*.9,co=Math.cos(a),si=Math.sin(a),q=[[0,1.15],[-.5,.45],[-1.1,.35],[-.75,-.35],[-.8,-.95],[0,-.6],[.8,-.95],[.75,-.35],[1.1,.35],[.5,.45]].map(([p1,p2])=>`${f1(X+(p1*co-p2*si)*g)},${f1(Z+(p1*si+p2*co)*g)}`);bl[i%3].push(`M${q.join('L')}Z`)}
   for(let i=0;i<46;i++){const [X,Z]=pt(.43+.6*R(),0,2.62-R()*(R()<.5?.2:.5)),g=sb*(.06+R()*.035);bl[i%3].push(`M${f1(X)},${f1(Z+g*1.1)}L${f1(X-g*1.1)},${f1(Z+g*.3)}L${f1(X-g*.75)},${f1(Z-g*.9)}L${f1(X)},${f1(Z-g*.5)}L${f1(X+g*.75)},${f1(Z-g*.9)}L${f1(X+g*1.1)},${f1(Z+g*.3)}Z`)}
   add(bl.map((q,i)=>`<path d="${q.join('')}" fill="${c[i]}" stroke="${he?'#5E1A1A':'#26421C'}" stroke-width="${lw(.9)}" stroke-linejoin="round"/>`).join(''))}}
 /* tuinkast rechts tegen de muur */
 {const a=.45,b=.95,h=1.95,[x1,y1]=pt(a,.03,h),[x2,y2]=pt(b,.03);add(`<rect x="${f1(x1)}" y="${f1(y1)}" width="${f1(x2-x1)}" height="${f1(y2-y1)}" fill="#E3D6BC" stroke="${ink}" stroke-width="${lw(2.6)}"/>`);const w=x2-x1,hh2=y2-y1;
  add(lijn(`M${f1(x1+w/2)},${f1(y1+hh2*.06)}V${f1(y2)}M${f1(x1)},${f1(y1+hh2*.5)}H${f1(x2)}`,ink,1.6)+[.1,.6].map(q=>[.16,.28,.6,.76].map(z=>`<rect x="${f1(x1+w*q)}" y="${f1(y1+hh2*z)}" width="${f1(w*.3)}" height="${f1(hh2*.07)}" rx="1.5" fill="#CDBD9E"/>`).join('')).join('')+`<path d="M${f1(x1-w*.06)},${f1(y1+hh2*.05)} Q${f1(x1+w/2)},${f1(y1-hh2*.1)} ${f1(x2+w*.06)},${f1(y1+hh2*.05)}Z" fill="#3E8E7C" stroke="${ink}" stroke-width="${lw(2.4)}" stroke-linejoin="round"/>`)}
 /* schuttingen */
 const schut=(z,H,plank,naad,paal,tot)=>{const n=breed?8:6;for(let i=0;i<n;i++){const a=i/n*tot,b=(i+1)/n*tot;add(poly([p(z,a,H),p(z,b,H),p(z,b,.22),p(z,a,.22)],plank[i%plank.length],ink,1.6));let d='';for(let k=1;k<7;k++){const h=.22+(H-.22)*k/7;d+=`M${p(z,a,h)} L${p(z,b,h)}`}add(lijn(d,naad,1.5));add(poly([p(z,a,.22),p(z,b,.22),p(z,b),p(z,a)],'#CFC7B8',ink,1.5))}
  for(let i=1;i<=n;i++){const t=i/n*tot,[X,Z]=pt(z,t,H+.05),[,Z2]=pt(z,t),w=s(t)*(breed?.05:.034);add(`<path d="M${f1(X-w)},${f1(Z+w*.5)} L${f1(X)},${f1(Z)} L${f1(X+w)},${f1(Z+w*.5)} V${f1(Z2)} H${f1(X-w)}Z" fill="${paal}" stroke="${ink}" stroke-width="${lw(1.8)}" stroke-linejoin="round"/>`)}};
 schut(-1,1.85,['#6E5E50','#645547','#75655A'],'#463A30','#D8CFBD',.86);
 add(poly([p(-1,.86,2.15),p(-1,1.1,2.15),p(-1,1.1),p(-1,.86)],'#A79B8C',ink,2.4));{let d='';for(let k=1;k<9;k++)d+=`M${p(-1,.86,2.15*k/9)} L${p(-1,1.1,2.15*k/9)}`;add(lijn(d,'#857868',1.6));add(lijn(`M${p(-1,.86,2.19)} L${p(-1,1.1,2.19)}`,ink,7)+lijn(`M${p(-1,.86,2.19)} L${p(-1,1.1,2.19)}`,'#C3B8A8',3.6))}
 schut(1,1.85,['#9C9680','#938C76','#A59F8A'],'#6D6754','#D8CFBD',.8);
 add(poly([p(1,.8,2.5),p(1,1.1,2.5),p(1,1.1),p(1,.8)],'#BCBBB6',ink,2.6));add(lijn(`M${p(1,.84,1.9)} L${p(1,.87,1.2)} M${p(1,.92,2.2)} L${p(1,.94,1.5)}`,'#A3A29D',3));add(poly([p(.94,.79,2.62),p(.94,1.1,2.62),p(1,1.1,2.5),p(1,.79,2.5)],'#8F8F8B',ink,2.4));
 /* planten op volgorde van diepte */
 const pol=(x,t,h,n,kl,w,seed,spreid=.5)=>{const R=dobbel(seed),[X,Z]=pt(x,t),k=s(t),q=kl.map(()=>[]);for(let i=0;i<n;i++){const a=(R()-.5)*2*spreid,l=h*k*(.6+R()*.45),bx=X+(R()-.5)*w*k;q[i%kl.length].push(`M${f1(bx)},${f1(Z+R()*k*.05)}q${f1(a*l*.2)},${f1(-l*.6)} ${f1(a*l)},${f1(-l)}`)}return q.map((d,i)=>lijn(d.join(''),kl[i],breed?2.1:1.7)).join('')};
 /* ooievaarsbek */
 const bek2=(bx,bt,gr,seed)=>{const R=dobbel(seed),[X,Z]=pt(bx,bt),k=s(bt)*gr,c=wi?['#8A7F4A','#A9573F','#6F7A42']:le?['#6BAF4A','#8CCB5E','#55953C']:zo?['#5A9A42','#7DB656','#477F36']:['#B8863C','#C9553A','#7F8C40'],n=wi?20:44;for(let i=0;i<n;i++){const a=R()*3.14,q=Math.sqrt(R()),x=X+Math.cos(a)*q*k*.62,y=Z-Math.sin(a)*q*k*(wi?.2:.46),g=k*.085;add(`<path d="M${f1(x)},${f1(y+g)} L${f1(x-g)},${f1(y+g*.2)} L${f1(x-g*.8)},${f1(y-g*.7)} L${f1(x-g*.2)},${f1(y-g*.3)} L${f1(x)},${f1(y-g*1.1)} L${f1(x+g*.3)},${f1(y-g*.3)} L${f1(x+g*.9)},${f1(y-g*.6)} L${f1(x+g)},${f1(y+g*.3)}Z" fill="${c[i%3]}" stroke="#2E4320" stroke-width="${lw(1)}" stroke-linejoin="round"/>`)}
  if(le||zo)for(let i=0;i<15;i++){const a=R()*3.14,x=X+Math.cos(a)*k*.56*R(),y=Z-Math.sin(a)*k*(.3+R()*.26),g=k*.034;add([0,72,144,216,288].map(z=>`<circle cx="${f1(x+Math.cos(z/57.3)*g)}" cy="${f1(y+Math.sin(z/57.3)*g)}" r="${f1(g*.75)}" fill="#E86AA6"/>`).join('')+`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(g*.5)}" fill="#fff"/>`)}};
 /* varen, links naast de kast */
 {const R=dobbel(44),[X,Z]=pt(.37,.07),k=s(.07),c=wi?['#A9733E','#8A5C33']:le?['#8CCB4E','#6DB03C']:zo?['#4F9A3A','#3C7F30']:['#B59A3E','#9A7030'];
  [-1.25,1.2,-.85,.8,-.5,.45,-.15,.12].forEach((a,i)=>{const l=k*(.62+R()*.14)*(wi?.8:1),val=wi?.55:.28,x2=X+Math.sin(a)*l*.85,y2=Z-Math.cos(a)*l+Math.abs(a)*l*val,qx=X+Math.sin(a)*l*.4,qy=Z-Math.cos(a*.6)*l*.85;let L='',Q='';const n=9;for(let j=1;j<=n;j++){const f=j/(n+.4),v=1-f,x=v*v*X+2*v*f*qx+f*f*x2,y=v*v*Z+2*v*f*qy+f*f*y2,tx=2*v*(qx-X)+2*f*(x2-qx),ty=2*v*(qy-Z)+2*f*(y2-qy),m=Math.hypot(tx,ty)||1,nx=-ty/m,ny=tx/m,h=k*.14*(1.05-f*.85);for(const z of[1,-1]){const ex=x+nx*h*z+tx/m*h*.5,ey=y+ny*h*z+ty/m*h*.5;L+=`M${f1(x-tx/m*h*.2)},${f1(y-ty/m*h*.2)}L${f1(ex)},${f1(ey)}L${f1(x+tx/m*h*.35)},${f1(y+ty/m*h*.35)}Z`}}
   add(`<path d="${L}" fill="${c[i%2]}" stroke="${wi?'#5A3A1E':'#26421C'}" stroke-width="${lw(.8)}" stroke-linejoin="round"/>`+lijn(`M${f1(X)},${f1(Z)}Q${f1(qx)},${f1(qy)} ${f1(x2)},${f1(y2)}`,wi?'#5A3A1E':'#2F5A28',1.4))})}
 /* hazelaar voor de kast: katjes in de winter, noten in de herfst */
 const hazel=[];{const R=dobbel(63),t=.11,[X,Z]=pt(.71,t),k=s(t),dik=[],dun=[],top=[];
  [-.62,-.36,-.14,.06,.28,.52].forEach((a,i)=>{const l=k*(1.35+R()*.4),bx=X+a*k*.16,mx=bx+Math.sin(a*.5)*l*.55,my=Z-l*.55,x2=bx+Math.sin(a)*l*.8,y2=Z-l;dik.push(`M${f1(bx)},${f1(Z)}Q${f1(mx)},${f1(my)} ${f1(x2)},${f1(y2)}`);top.push([x2,y2]);if(i%2)hazel.push([x2,y2]);
   for(const f of[.42,.6,.78]){const v=1-f,x=v*v*bx+2*v*f*mx+f*f*x2,y=v*v*Z+2*v*f*my+f*f*y2,z=(R()<.5?-1:1),q=k*(.2+R()*.16);dun.push(`M${f1(x)},${f1(y)}q${f1(z*q*.4)},${f1(-q*.5)} ${f1(z*q)},${f1(-q*.8)}`);top.push([x+z*q,y-q*.8])}});
  add(lijn(dik.join(''),ink,breed?5.6:4)+lijn(dun.join(''),ink,breed?3.2:2.4)+lijn(dik.join(''),'#9A7A58',breed?2.8:2)+lijn(dun.join(''),'#9A7A58',breed?1.3:1));
  if(wi)add(top.map(([x,y],i)=>[0,1].slice(0,i%3?2:1).map(j=>`<ellipse cx="${f1(x+(j?k*.05:-k*.02))}" cy="${f1(y+k*.075)}" rx="${f1(k*.02)}" ry="${f1(k*.07)}" fill="#D9C04E" stroke="#7A6420" stroke-width="${lw(.9)}"/>`).join('')).join(''));
  else{const c=le?['#9AD45A','#B7E57A']:zo?['#5FA544','#82C35B']:['#E3B93C','#C9913A'],q=[[],[]];top.forEach(([x,y],i)=>{for(let j=0;j<(le?3:he?3:5);j++){const a=x+(R()-.5)*k*.34,b=y+(R()-.4)*k*.34,g=k*(.07+R()*.025);q[(i+j)%2].push(`M${f1(a)},${f1(b-g*.8)}C${f1(a+g*1.2)},${f1(b-g*1.1)} ${f1(a+g*1.2)},${f1(b+g*.5)} ${f1(a)},${f1(b+g*1.25)}C${f1(a-g*1.2)},${f1(b+g*.5)} ${f1(a-g*1.2)},${f1(b-g*1.1)} ${f1(a)},${f1(b-g*.8)}Z`)}});
   add(q.map((d,i)=>`<path d="${d.join('')}" fill="${c[i]}" stroke="#33501F" stroke-width="${lw(1)}"/>`).join(''));
   if(he)add(top.filter((_,i)=>i%3===0).map(([x,y])=>`<circle cx="${f1(x)}" cy="${f1(y+k*.1)}" r="${f1(k*.045)}" fill="#B5763A" stroke="${ink}" stroke-width="${lw(1.2)}"/><path d="M${f1(x-k*.045)},${f1(y+k*.09)}q${f1(k*.045)},${f1(-k*.07)} ${f1(k*.09)},0" fill="#A9B84A" stroke="${ink}" stroke-width="${lw(1)}"/>`).join(''))}}
 /* nog ooievaarsbek, voor de kast */
 bek2(.5,.17,.8,37);
 /* compost in een open bak van gestapelde planken, zonder deksel */
 {const a=.56,b=.97,t1=.21,t2=.35,H=.78,n=5,hout=wi?['#A58A6C','#957A5E']:['#B8905F','#A67F51'];
  add(poly([p(a,t1),p(b,t1),p(b,t1,H),p(a,t1,H)],'#5B4630',ink,1.8)+poly([p(b,t1),p(b,t2),p(b,t2,H),p(b,t1,H)],'#6B5338',ink,1.8));
  const [x1,y1]=pt(a,t2,H*.8),[x2,y2]=pt(b,t2,H*.8),[,y3]=pt(a,t1,H*.8),k=s(.28),m=(x1+x2)/2;
  add(`<path d="M${p(a,t2,H*.5)} L${p(a+.02,t1,H*.9)} Q${f1(m)},${f1(y3-k*(breed?.62:.4))} ${p(b-.02,t1,H*.9)} L${p(b,t2,H*.5)}Z" fill="#6A4B33" stroke="${ink}" stroke-width="${lw(1.8)}" stroke-linejoin="round"/>`);
  const R=dobbel(3),kl=['#8FA84A','#E0B04A','#C9744A','#4A3323','#E9DDC3'];for(let i=0;i<22;i++){const f=R(),v=R(),X=pt(a+.04+(b-a-.08)*f,t1+(t2-t1)*v)[0],Y0=pt(a,t1+(t2-t1)*v,H*.9)[1]-Math.sin(f*Math.PI)*k*(breed?.16:.1);add(`<ellipse cx="${f1(X)}" cy="${f1(Y0)}" rx="${f1(k*.06)}" ry="${f1(k*.03)}" fill="${kl[i%5]}" transform="rotate(${i*50} ${f1(X)} ${f1(Y0)})"/>`)}
  for(let i=0;i<n;i++){const h1=H*i/n,h2=H*(i+.84)/n;add(poly([p(a,t1-.012,h1),p(a,t2+.014,h1),p(a,t2+.014,h2),p(a,t1-.012,h2)],'#80633F',ink,1.5))}
  for(let i=0;i<n;i++){const h1=H*(i+.06)/n,h2=H*(i+.92)/n,o2=.018;add(poly([p(a-o2,t2,h1),p(b+.0,t2,h1),p(b+.0,t2,h2),p(a-o2,t2,h2)],hout[i%2],ink,1.9));const [q1,r1]=pt(a+.05+(i*37%20)/100,t2,(h1+h2)/2);add(lijn(`M${f1(q1)},${f1(r1)}h${f1(k*.34)}`,'#7C5F40',1.1))}
  for(const x of[a+.03,b-.04]){const [X,Z]=pt(x,t2);for(let i=0;i<n;i++)add(`<circle cx="${f1(X)}" cy="${f1(Z-H*(i+.49)/n*s(t2))}" r="${f1(1.5*u)}" fill="${ink}"/>`)}
  if(wi||he)leven.push(`<g class="damp" transform="translate(${f1(m)} ${f1(y3-k*.3)}) scale(${f1(u*(breed?1.1:.75))})">${[-9,2,12].map(x=>`<path d="M${x},0 q-6,-8 0,-16 q6,-8 0,-16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`)}
 /* houtwal van dode takken voor de compostbak, half zo hoog als de bak */
 {const R=dobbel(91),a=.5,b=.965,t=.405,H=.4,k=s(t),[x1,y1]=pt(a,t),[x2]=pt(b,t),br=x2-x1,kl=wi?['#8D735A','#A88D70','#74604C']:['#95704A','#B48C60','#785839'],paal=q=>{const X=x1+br*q,w=k*.032;return `<path d="M${f1(X-w)},${f1(y1+k*.03)}V${f1(y1-k*H*1.12)}L${f1(X)},${f1(y1-k*H*1.2)}L${f1(X+w)},${f1(y1-k*H*1.12)}V${f1(y1+k*.03)}Z" fill="#B99B74" stroke="${ink}" stroke-width="${lw(1.6)}" stroke-linejoin="round"/>`};
  add(`<ellipse cx="${f1(x1+br/2)}" cy="${f1(y1+k*.02)}" rx="${f1(br*.54)}" ry="${f1(k*.06)}" fill="${P.gras3}"/>`+paal(.2)+paal(.8));
  const n=7;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const y=y1-k*H*(i+.35)/n,l=br*(.4+R()*.16),x=x1+br*(j/3)-br*.05+R()*br*.06,h=(R()-.5)*k*.07,d=`M${f1(x)},${f1(y)}q${f1(l*.5)},${f1(h-k*.02)} ${f1(Math.min(l,x2+br*.04-x))},${f1(h)}`,w=(breed?5.6:4)*(.75+R()*.5);add(lijn(d,ink,w+2.4)+lijn(d,kl[(i+j*2)%3],w))}
  const tw=[];for(let i=0;i<7;i++){const x=x1+br*(.06+.88*R()),y=y1-k*H*(.55+R()*.4),z=R()<.5?-1:1;tw.push(`M${f1(x)},${f1(y)}l${f1(z*k*(.05+R()*.06))},${f1(-k*(.06+R()*.07))}`)}add(lijn(tw.join(''),ink,breed?3.4:2.6)+lijn(tw.join(''),kl[1],breed?1.5:1.1));
  add(paal(.04)+paal(.5)+paal(.96))}
 /* piepklein vijgenboompje */
 {const t=.27,[X,Z]=pt(-.72,t),k=s(t),H=k*.5;add(lijn(`M${f1(X)},${f1(Z)}L${f1(X)},${f1(Z-H)}M${f1(X)},${f1(Z-H*.45)}l${f1(-k*.13)},${f1(-k*.15)}M${f1(X)},${f1(Z-H*.6)}l${f1(k*.13)},${f1(-k*.13)}`,ink,breed?6:4.4)+lijn(`M${f1(X)},${f1(Z)}L${f1(X)},${f1(Z-H)}M${f1(X)},${f1(Z-H*.45)}l${f1(-k*.13)},${f1(-k*.15)}M${f1(X)},${f1(Z-H*.6)}l${f1(k*.13)},${f1(-k*.13)}`,'#B3A48C',breed?3:2.2));
  const blad=(x,y,g,a)=>`<path transform="translate(${f1(x)} ${f1(y)}) rotate(${a}) scale(${f1(g)})" d="M0,0 C-3,-1 -8,1 -9,-4 C-9,-7 -5,-7 -4,-8 C-7,-11 -7,-16 -4,-16 C-2,-16 -2,-13 -1.6,-12 C-2,-17 -1.6,-21 0,-21 C1.6,-21 2,-17 1.6,-12 C2,-13 2,-16 4,-16 C7,-16 7,-11 4,-8 C5,-7 9,-7 9,-4 C8,1 3,-1 0,0Z" fill="${le?'#8CC957':zo?'#4E9340':'#C9B04A'}" stroke="${ink}" stroke-width="${f1(lw(1.6)/g)}" stroke-linejoin="round"/>`,g=k*.0125*(le?.75:1);
  if(!wi)add([[0,-H,0],[-k*.13,-H*.45-k*.15,-38],[k*.13,-H*.6-k*.13,40],[0,-H*.8,-72],[0,-H*.75,76]].slice(0,he?3:5).map(([x,y,a])=>blad(X+x,Z+y,g,a)).join(''))}
 /* appelboom in het midden: bloesem, vrucht en valfruit volgen het seizoen */
 const AX=.06,AT=.46,boom=[];{const R=dobbel(12),t=AT,[X,Z]=pt(AX,t),k=s(t),dik=[],dun=[],tp=[];const tak=(x,y,a,l,d)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l;(d<2?dik:dun).push(`M${f1(x)},${f1(y)}Q${f1(x+Math.sin(a)*l*.5+(R()-.5)*l*.2)},${f1(y-Math.cos(a)*l*.5)} ${f1(x2)},${f1(y2)}`);if(d>=1)tp.push([x2,y2]);if(d>=1&&d<3)boom.push([x2,y2]);if(d>3)return;const n=d<1?4:2;for(let i=0;i<n;i++)tak(x2,y2,a+((i/(n-1))-.5)*(d<1?1.9:1.1)+(R()-.5)*.3,l*(d<1?.5:.72),d+1)};
  const st=.8*k;add(`<ellipse cx="${f1(X)}" cy="${f1(Z)}" rx="${f1(k*.34)}" ry="${f1(k*.08)}" fill="${P.gras3}"/>`);tak(X,Z-st*.02,.03,st,0);
  add(lijn(dik.join(''),ink,breed?8.4:6)+lijn(dun.join(''),ink,breed?4.6:3.2)+lijn(dik.join(''),'#8B6B4C',breed?4.6:3)+lijn(dun.join(''),'#8B6B4C',breed?2:1.4));
  if(!wi){const c=le?['#A9D95F','#CDEB8E']:zo?['#5E9E44','#8CC25C']:['#E2A63A','#D8703A'];const q=[[],[]];tp.forEach(([x,y],i)=>{for(let j=0;j<(he?4:zo?8:5);j++){const X2=x+(R()-.5)*k*.26,Y2=y+(R()-.5)*k*.22,g=k*.055,a=R()*6;q[(i+j)%2].push(`M${f1(X2)},${f1(Y2)}q${f1(g*Math.cos(a)+g*.6)},${f1(g*Math.sin(a)-g*.6)} ${f1(2*g*Math.cos(a))},${f1(2*g*Math.sin(a))}q${f1(-g*Math.cos(a)-g*.6)},${f1(-g*Math.sin(a)+g*.6)} ${f1(-2*g*Math.cos(a))},${f1(-2*g*Math.sin(a))}Z`)}});add(q.map((d,i)=>`<path d="${d.join('')}" fill="${c[i]}" stroke="#33501F" stroke-width="${lw(.8)}"/>`).join(''))}}
 {const R=dobbel(19),k=s(AT),q=boom.filter((b,i)=>i%2===0),[AXp,AZp]=pt(AX,AT);
  const appel=(x,y,g,c,bl=1)=>`<path d="M${f1(x)},${f1(y-g*.8)}c${f1(g*.5)},${f1(-g*.5)} ${f1(g*1.25)},${f1(-g*.1)} ${f1(g*1.05)},${f1(g*.75)}c${f1(-g*.15)},${f1(g*.85)} ${f1(-g*.75)},${f1(g*1.1)} ${f1(-g*1.05)},${f1(g*.9)}c${f1(-g*.3)},${f1(g*.2)} ${f1(-g*.9)},${f1(-g*.05)} ${f1(-g*1.05)},${f1(-g*.9)}c${f1(-g*.2)},${f1(-g*.85)} ${f1(g*.55)},${f1(-g*1.25)} ${f1(g*1.05)},${f1(-g*.75)}Z" fill="${c}" stroke="${ink}" stroke-width="${lw(1.4)}"/><path d="M${f1(x)},${f1(y-g*.7)}q${f1(g*.1)},${f1(-g*.5)} ${f1(g*.4)},${f1(-g*.8)}" fill="none" stroke="${ink}" stroke-width="${lw(1.4)}" stroke-linecap="round"/>${bl?`<circle cx="${f1(x-g*.4)}" cy="${f1(y-g*.1)}" r="${f1(g*.22)}" fill="#fff" opacity=".8"/>`:''}`;
  const g=k*.062;
  if(le)boom.forEach(([x,y])=>{for(let i=0;i<3;i++){const X=x+(R()-.5)*k*.3,Y2=y+(R()-.5)*k*.24,h=k*.026;add([0,72,144,216,288].map(a=>`<circle cx="${f1(X+Math.cos(a/57.3)*h)}" cy="${f1(Y2+Math.sin(a/57.3)*h)}" r="${f1(h*.85)}" fill="${i%2?'#FFFFFF':'#FBD3DE'}" stroke="#D98CA4" stroke-width="${lw(.6)}"/>`).join('')+`<circle cx="${f1(X)}" cy="${f1(Y2)}" r="${f1(h*.5)}" fill="#F2C230"/>`)}});
  if(zo||he)boom.forEach(([x,y],i)=>{if(i%(he?1:2)===0)add(appel(x+(R()-.5)*k*.16,y+g*1.3,g*(zo?.8:1),zo?['#B9D24A','#CFDD62'][i%2]:['#D8322B','#E5573F'][i%2]))});
  if(wi)q.slice(0,2).forEach(([x,y])=>add(appel(x,y+g*1.2,g*.75,'#8C4A2C',0)));
  if(he||wi)[[-.42,.05],[-.2,.16],[.3,.1],[.5,.02],[.1,.22]].slice(0,he?5:3).forEach(([x,y],i)=>add(appel(AXp+x*k,AZp+y*k,g*.95,he?['#D8322B','#E5873F'][i%2]:['#A8512E','#B9703A'][i%2],he)))}
 /* wild gras links */
 [[-.8,.36],[-.6,.42],[-.84,.5],[-.62,.56],[-.36,.52],[-.8,.64],[-.18,.5]].forEach(([x,t],i)=>add(pol(x,t,wi?.36:.52,breed?26:18,P.wild,.55,60+i,.45)));
 /* geel bloeiende plant */
 if(zo||he){add(pol(-.3,.6,.6,10,['#5F8A3A','#7FA84A'],.2,90,.4));const R=dobbel(8),[X,Z]=pt(-.3,.6,.55),k=s(.6);for(let i=0;i<16;i++)add(`<circle cx="${f1(X+(R()-.5)*k*.46)}" cy="${f1(Z+(R()-.5)*k*.24)}" r="${f1(k*.034)}" fill="#F7C61E" stroke="#A87A10" stroke-width="${lw(.8)}"/>`)}
 /* netels rechts */
 {const R=dobbel(17);for(const [x,t] of[[.93,.46],[.9,.53],[.94,.6],[.84,.63]]){const k=s(t);if(wi){add(pol(x,t,.6,7,['#8A6F4E','#A58C66'],.4,Math.round(x*100),.25));continue}
   for(let i=0;i<5;i++){const [X,Z]=pt(x+(R()-.5)*.16,t),l=k*(.62+R()*.36)*(le?.75:1),a=(R()-.5)*.24,c=he?'#8E9A44':i%2?'#4C8A3C':'#3C7833';let d='';for(let j=1;j<6;j++){const q=j/6,g=k*.17*(1.15-q*.7),x1=X+a*l*q,y1=Z-l*q;d+=`M${f1(x1)},${f1(y1)}q${f1(-g*.5)},${f1(-g*.5)} ${f1(-g)},${f1(g*.1)}q${f1(g*.5)},${f1(g*.25)} ${f1(g)},${f1(-g*.1)}q${f1(g*.5)},${f1(-g*.5)} ${f1(g)},${f1(g*.1)}q${f1(-g*.5)},${f1(g*.25)} ${f1(-g)},${f1(-g*.1)}Z`}
    add(lijn(`M${f1(X)},${f1(Z)}L${f1(X+a*l)},${f1(Z-l)}`,'#2F5A28',2)+`<path d="${d}" fill="${c}" stroke="#23401C" stroke-width="${lw(1)}" stroke-linejoin="round"/>`)}}}
 bek2(.72,.71,1,29);
 /* vijvertje in de cementkuip */
 const vijver=pt(-.45,.74);{const [X,Z]=vijver,k=s(.74)*.42;add(`<path d="M${f1(X-k)},${f1(Z)} L${f1(X-k*.86)},${f1(Z+k*.34)} Q${f1(X)},${f1(Z+k*.66)} ${f1(X+k*.86)},${f1(Z+k*.34)} L${f1(X+k)},${f1(Z)}Z" fill="#2E3036" stroke="${ink}" stroke-width="${lw(2.4)}"/><ellipse cx="${f1(X)}" cy="${f1(Z)}" rx="${f1(k)}" ry="${f1(k*.34)}" fill="#44474F" stroke="${ink}" stroke-width="${lw(2.4)}"/><ellipse cx="${f1(X)}" cy="${f1(Z+k*.04)}" rx="${f1(k*.86)}" ry="${f1(k*.25)}" fill="${wi?'#8FB4C4':'#4FA0B8'}"/><path class="rimpel" d="M${f1(X-k*.5)},${f1(Z+k*.04)} q${f1(k*.2)},${f1(-k*.07)} ${f1(k*.4)},0 M${f1(X)},${f1(Z+k*.14)} q${f1(k*.2)},${f1(-k*.07)} ${f1(k*.44)},0" fill="none" stroke="#fff" stroke-width="${lw(1.8)}" stroke-linecap="round"/>`);
  if(wi)add(lijn(`M${f1(X-k*.3)},${f1(Z)} l${f1(-k*.1)},${f1(-k*.6)} l${f1(-k*.24)},${f1(k*.14)} M${f1(X-k*.14)},${f1(Z)} l${f1(k*.04)},${f1(-k*.75)}`,'#9A7D52',2.6));
  else [[-.45,1.1,-.14],[-.25,1.5,-.03],[-.08,1.25,.1],[-.36,.8,-.3]].forEach(([x,h,a])=>{const x1=X+x*k,x2=x1+a*k,y2=Z-h*k*(le?.7:1),g=k*.2;add(lijn(`M${f1(x1)},${f1(Z)}L${f1(x2)},${f1(y2)}`,'#2F5A28',2.6)+`<path d="M${f1(x2)},${f1(y2-g*1.9)} Q${f1(x2+g*1.2)},${f1(y2-g*.2)} ${f1(x2+g*.7)},${f1(y2+g*.7)} L${f1(x2)},${f1(y2+g*.2)} L${f1(x2-g*.7)},${f1(y2+g*.7)} Q${f1(x2-g*1.2)},${f1(y2-g*.2)} ${f1(x2)},${f1(y2-g*1.9)}Z" fill="${he?'#B5A044':'#5FA944'}" stroke="${ink}" stroke-width="${lw(1.8)}" stroke-linejoin="round"/>`)});}
 add(pol(-.66,.8,wi?.28:.42,16,P.wild,.4,71,.5)+pol(-.2,.8,wi?.2:.3,12,P.wild,.4,72,.5));
 /* lavendel vooraan, links en rechts */
 const lav=(x0,x1,hoog,seed,n)=>{const R=dobbel(seed),st=[[],[]],aar=[[],[]],ba=S+6*u,bl=[];
  const top=f=>hoog*(.45+.55*Math.sin(Math.PI*Math.min(1,Math.max(0,f))*.92+.1));
  let d=`M${f1(x0)},${f1(ba)}`;for(let i=0;i<=12;i++){const f=i/12;d+=` L${f1(x0+(x1-x0)*f)},${f1(ba-top(f)*.6)}`}d+=` L${f1(x1)},${f1(ba)}Z`;
  bl.push(`<path d="${d}" fill="${wi?'#8B9478':le?'#86A56A':zo?'#7C9668':'#8E9670'}"/>`);
  for(let i=0;i<n;i++){const f=R(),x=x0+(x1-x0)*f,l=top(f)*(.72+R()*.45),a=(f-.5)*.5+(R()-.5)*.25,x2=x+a*l*.6,y2=ba-l;st[i%2].push(`M${f1(x-a*l*.2)},${f1(ba)}Q${f1(x)},${f1(ba-l*.6)} ${f1(x2)},${f1(y2)}`);
   if(R()<(wi?.4:le?.3:1)){const g=(2.5+R()*.9)*u*(breed?1:.8),h=g*(wi?4:6);aar[R()<.5?0:1].push(`M${f1(x2)},${f1(y2-h)}q${f1(g)},${f1(h*.3)} ${f1(g*.8)},${f1(h)}h${f1(-g*1.6)}q${f1(-g*.2)},${f1(-h*.7)} ${f1(g*.8)},${f1(-h)}Z`)}}
  const c=wi?['#A58F6C','#8E7A5E']:le?['#A8C48C','#8FB070']:zo?['#8A63C9','#A583DD']:['#8C7A9C','#A5927C'];
  return bl.join('')+lijn(st[0].join(''),wi?'#6F7A60':'#5E7F4C',1.7)+lijn(st[1].join(''),wi?'#A7AF92':'#A3BE86',1.6)+aar.map((q,i)=>`<path d="${q.join('')}" fill="${c[i]}" stroke="${zo?'#4B2F86':'#5C4D3C'}" stroke-width="${lw(.8)}"/>`).join('')};
 const lh=breed?S*.2:S*.135;
 add(`<g class="lav">${lav(breed?-W*.02:-W*.05,breed?W*.31:W*.36,lh,50,breed?170:80)}${lav(breed?W*.71:W*.66,breed?W*1.02:W*1.05,lh*.95,51,breed?160:74)}</g>`);
 add(lav(breed?W*.3:W*.33,breed?W*.73:W*.7,lh*.34,52,breed?90:40));

 /* zitplaatsen */
 const plek=[];const z=(soort,x,t,h=0,k=1)=>{const [X,Z]=pt(x,t,h);plek.push({soort,x:X,y:Z,d:k*(.8+.45*(s(t)-sb)/(sf-sb)),t})};
 for(const [x,t] of[[-.1,.3],[-.12,.52],[.26,.52],[.42,.68],[-.3,.36],[.02,.76],[.3,.82],[.36,.28],[.36,.4],[-.5,.5],[.3,.62],[-.08,.86]])z('gras',x,t);
 for(const t of[.06,.2,.36,.52])z('schutL',-1,t,1.88);
 for(const t of[.1,.24,.4,.55])z('schutR',1,t,1.88);
 for(const x of[-.8,-.45,-.1,.25])z('muur',x,0,2.52,.95);
 z('kast',.6,.03,1.93,.95);z('kast',.82,.03,1.91,.95);z('houtwal',.6,.405,.44);z('houtwal',.86,.405,.44);z('compost',.62,.35,.8);z('compost',.84,.35,.8);hazel.forEach(b=>plek.push({soort:'hazelaar',x:b[0],y:b[1],d:.85,t:.11}));
 z('laag',-.55,.34);z('laag',.56,.5);z('laag',.5,.6);z('laag',-.16,.66);
 z('terras',-.5,.12,.16,.95);z('terras',-.05,.13,.16,.95);
 plek.push({soort:'vijver',x:vijver[0]+s(.74)*.4,y:vijver[1]+1,d:1,t:.74});
 [1,5,7].forEach(i=>{const b=boom[i%boom.length];b&&plek.push({soort:'boom',x:b[0],y:b[1],d:.95,t:AT})});
 if(wi&&stamplek)plek.push({soort:'stam',x:stamplek[0]-(breed?4:3)*u,y:stamplek[1],d:.85,t:0,stam:stamplek[2]*57.3});else{const [X,Z]=pt(AX,AT,.55);plek.push({soort:'stam',x:X-(breed?3:2)*u,y:Z,d:.9,t:.4,stam:2})}
 {const g=wilgplek.filter(q=>q[0]>W*(breed?.04:.07)&&q[0]<W*.93&&q[1]>wt+20*u&&q[1]<muurT-14*u);for(let i=0;i<7&&g.length;i++){const q=g[Math.floor((i+.5)/7*g.length)];plek.push({soort:'wilg',x:q[0],y:q[1],d:.85,t:0})}}
 plek.push({soort:'lavendel',x:W*(breed?.2:.2),y:S-lh*.74,d:1.1,t:.99},{soort:'lavendel',x:W*(breed?.82:.82),y:S-lh*.7,d:1.1,t:.99});
 [3,9,15].forEach(i=>huis[i]&&plek.push({soort:'huisje',x:huis[i][0],y:huis[i][1]-sb*.3,d:.8,t:0}));
 if(he){const R=dobbel(77);leven.push(`<g class="val">${Array.from({length:9},(_,i)=>{const x=W*(.06+.5*R()),y=S*(.25+R()*.25),g=5*u;return `<g transform="translate(${f1(x)} ${f1(y)})"><path style="--d:${f1(7+R()*6)}s;--w:${f1(-R()*12)}s;--h:${f1(S*.8-y)}px" d="M${-g},0Q0,${-g} ${g},0Q0,${g} ${-g},0Z" fill="${i%3?'#E0B44A':'#C9693A'}" stroke="#6B4A20" stroke-width="1"/></g>`}).join('')}</g>`)}
 const mx=breed?44:34;
 return{leven:leven.join(''),achter:o.slice(0,grens).join(''),svg:o.slice(grens).join(''),plek:plek.filter(q=>q.x>mx&&q.x<W-mx),muur:{x:ml[0],y:muurT,w:(mr[0]-ml[0])*.7,h:2.2*sb},u,breed,top:wt,dak:hy-hh};
}
/* zonsopgang en -ondergang */
function zonuren(d){const rad=Math.PI/180,n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1+.5),
 ev=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),
 de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),
 ha=Math.acos(Math.cos(90.833*rad)/(Math.cos(51.03*rad)*Math.cos(de))-Math.tan(51.03*rad)*Math.tan(de))/rad,
 m=z=>new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())+(720-4*(4.48+z*ha)-ev)*6e4);return{op:m(1),onder:m(-1)}}
