/* De vogels: feiten en tekening.
   maanden: 0 = niet hier, 1 = minder te zien in de tuin, 2 = goed te zien (jan t/m dec) */
const JAAR=[2,2,2,2,2,2,2,2,2,2,2,2];
const VOGELS=[
{id:'huismus',n:'Huismus',la:'Passer domesticus',cm:'14 tot 16 cm',L:15,kleur:'#F4B183',m:JAAR,
 eet:'Vooral zaden, ook knoppen, bessen en brood. De jongen krijgen insecten.',
 tuin:'Altijd in een luidruchtig groepje, dicht bij een struik om in weg te duiken.',
 herken:'Bruin met een dikke snavel. Het mannetje heeft een grijze pet en een zwarte bef.',
 waar:'Overal waar mensen wonen, maar hij gaat achteruit. In januari 2026 nog altijd in de top 3 van de Vlaamse tuin.',
 leuk:'Trekt nooit weg. Hij blijft in dezelfde buurt.'},
{id:'koolmees',n:'Koolmees',la:'Parus major',cm:'13 tot 15 cm',L:14,kleur:'#7FB3E6',m:JAAR,
 eet:'Rupsen en insecten in de zomer. Zaden, beukennootjes en vetbollen in de winter.',
 tuin:'Hangt in takken en aan nestkastjes. Hij past door een opening van 32 mm.',
 herken:'Zwarte kop, witte wangen en een zwarte das over een gele buik.',
 waar:'Heel Vlaanderen: tuinen, parken en bossen. In januari 2026 bij de drie meest getelde tuinvogels.',
 leuk:'In de stad zingt hij hoger, om boven het lawaai uit te komen.'},
{id:'pimpelmees',n:'Pimpelmees',la:'Cyanistes caeruleus',cm:'10 tot 12 cm',L:11.5,kleur:'#FFD23F',m:JAAR,
 eet:'Insecten, rupsen, spinnen en bladluizen. In de winter zaden, pinda\u2019s en vetbollen.',
 tuin:'Zoekt hoog in de boom, op de dunste takjes. Een nestkast met een gat van 28 mm is genoeg.',
 herken:'Blauw petje, witte kop met een donkere streep door het oog, gele buik.',
 waar:'Heel Vlaanderen: tuinen, parken en bossen. In de winter van 2026 waren er extra veel, door een grote toestroom uit het noordoosten.',
 leuk:'Weegt nog geen 10 gram.'},
{id:'merel',n:'Merel',la:'Turdus merula',cm:'23 tot 29 cm',L:25,kleur:'#F5A623',m:[2,2,2,2,2,2,2,1,1,2,2,2],
 eet:'Wormen, insecten en bodemdiertjes. In herfst en winter ook bessen en fruit.',
 tuin:'Zoekt in het gras, tussen dode bladeren en bij valappels. In augustus en september zie je hem het minst, want dan ruit hij.',
 herken:'Het mannetje is zwart met een oranjegele snavel. Het vrouwtje is bruin.',
 waar:'Heel Vlaanderen, overal waar gras, struiken en bomen samenkomen. Het usutuvirus maakte hem in veel tuinen zeldzamer.',
 leuk:'Zonnebaadt graag plat op de grond, met open vleugels.'},
{id:'vink',n:'Vink',la:'Fringilla coelebs',cm:'ongeveer 15 cm',L:15,kleur:'#8FC3D9',m:JAAR,
 eet:'Zaden en beukennootjes. In het broedseizoen vooral insecten.',
 tuin:'Raapt zaadjes van de grond, vaak onder een boom. Bij vorst komen er meer naar de tuin.',
 herken:'Twee witte vleugelstrepen. Het mannetje heeft een grijsblauwe pet en een roze borst.',
 waar:'Heel Vlaanderen: bossen, parken en tuinen. In oktober trekken grote groepen uit het noorden over.',
 leuk:'Een vink zingt niet, hij slaat. Dat heet de vinkenslag.'},
{id:'houtduif',n:'Houtduif',ook:'ook bosduif genoemd, het is dezelfde vogel',la:'Columba palumbus',cm:'38 tot 43 cm',L:41,kleur:'#A7D3A0',m:JAAR,
 eet:'Zaden, peulvruchten, jong blad en bessen.',
 tuin:'Stapt rustig over het gras of zit zwaar op de schutting. Vliegt op met veel vleugelgeklapper.',
 herken:'Groot en grijs, met een witte vlek in de hals en een witte streep op de vleugel.',
 waar:'Heel Vlaanderen, van akker tot stadstuin. Tussen 2007 en 2025 steeg het aantal met zo\u2019n 12 procent.',
 leuk:'Zijn ogen staan zo ver opzij dat hij bijna helemaal rond zich kijkt.'},
{id:'tortel',n:'Turkse tortel',ook:'de tortelduif van de tuin',la:'Streptopelia decaocto',cm:'31 tot 34 cm',L:32,kleur:'#E79C8B',m:JAAR,
 eet:'Graan, zaden en bessen.',
 tuin:'Vaak met twee, op de muur of de schutting. Blijft het hele jaar in de buurt.',
 herken:'Zandkleurig en slank, met een zwart bandje in de nek. Koert in drie tellen: roe-koe-koe.',
 waar:'Dorpen en steden in heel Vlaanderen, maar sinds 2007 met een derde gedaald. Pas rond 1950 vanuit het zuidoosten tot hier geraakt.',
 leuk:'De zomertortel, de andere tortelduif, is in Vlaanderen sterk bedreigd. Die zie je bijna nooit in een tuin.'},
{id:'roodborst',n:'Roodborst',la:'Erithacus rubecula',cm:'ongeveer 14 cm',L:14,kleur:'#B9D7C2',m:JAAR,
 eet:'Insecten, spinnetjes en bessen. In de winter ook zaden.',
 tuin:'Wacht op een lage zitplaats en wipt dan even naar de grond. Verdraagt geen tweede roodborst in de buurt.',
 herken:'Oranje gezicht en borst, grote donkere ogen, dunne pootjes.',
 waar:'Heel Vlaanderen, en met zo\u2019n 70 procent toegenomen tussen 2007 en 2024. Vanaf oktober komen er vogels uit het noorden bij.',
 leuk:'De roodborst van vandaag kan dus een Scandinaaf zijn.'},
{id:'ekster',n:'Ekster',la:'Pica pica',cm:'ongeveer 45 cm, staart inbegrepen',L:45,kleur:'#7CC6B5',m:JAAR,
 eet:'Alles: insecten, zaden, bessen, etensresten, dode dieren en soms jonge vogels.',
 tuin:'Wipt met grote passen over het gras en houdt alles in het oog. Van januari tot maart soms in groepjes.',
 herken:'Zwart en wit met een heel lange staart. In de zon glanst hij blauw en groen.',
 waar:'Bijna overal in Vlaanderen. Blijft het hele jaar.',
 leuk:'Bouwt een groot rond nest van takken en modder, hoog in een boom.'},
{id:'kauw',n:'Kauw',la:'Coloeus monedula',cm:'30 tot 34 cm',L:32,kleur:'#F7C873',m:JAAR,
 eet:'Alles: insecten, zaden, knoppen en etensresten.',
 tuin:'Komt zelden alleen. Zit graag op daken en schoorstenen.',
 herken:'Kleine zwarte kraai met een grijze nek en een opvallend licht oog.',
 waar:'Heel Vlaanderen, en in opmars: het aantal verdubbelde ongeveer tussen 2007 en 2024.',
 leuk:'Een koppel blijft een leven lang samen.'},
{id:'spreeuw',n:'Spreeuw',la:'Sturnus vulgaris',cm:'ongeveer 21 cm',L:21,kleur:'#9C8BD9',m:[2,2,2,2,2,1,1,1,2,2,2,2],
 eet:'Insecten, wormen en emelten uit het gras. Later op het jaar ook bessen en fruit.',
 tuin:'Komt in een bende, stapt over het gras en prikt overal gaatjes.',
 herken:'Zwart met paarsgroene glans. In de winter vol witte stippen, in de lente met een gele snavel.',
 waar:'Heel Vlaanderen, graag dicht bij mensen en weiden. Tussen 2007 en 2024 ging hij met een kwart achteruit.',
 leuk:'Doet de geluiden van andere dieren na.'},
{id:'winterkoning',n:'Winterkoning',ook:'het winterkoninkje',la:'Troglodytes troglodytes',cm:'9 tot 10 cm',L:9.5,kleur:'#C9E0A5',m:JAAR,
 eet:'Spinnetjes, kleine insecten en larven.',
 tuin:'Sluipt laag bij de grond, tussen compost, klimplant en kast. Je hoort hem eerder dan je hem ziet.',
 herken:'Een bruin bolletje met een opgewipt staartje.',
 waar:'Heel Vlaanderen, tot in de stad als er genoeg groen is.',
 leuk:'Het mannetje bouwt verschillende nesten. Het vrouwtje kiest er een uit.'},
{id:'heggenmus',n:'Heggenmus',la:'Prunella modularis',cm:'ongeveer 14 cm',L:14,kleur:'#9DB8D9',m:JAAR,
 eet:'Insecten, spinnen en bodemdiertjes. In de winter kleine zaden.',
 tuin:'Scharrelt als een muisje over de grond, onder struiken en langs de rand. Trekt nerveus met de vleugels.',
 herken:'Lijkt op een mus, maar met een loodgrijze kop en borst en een fijn snaveltje.',
 waar:'Heel Vlaanderen waar struiken staan. Tussen 2007 en 2024 ging hij met ruim een kwart achteruit.',
 leuk:'Geen mus, wel een stiekemerd: koppels met drie komen voor.'},
{id:'kraai',n:'Zwarte kraai',la:'Corvus corone',cm:'ongeveer 47 cm',L:46,kleur:'#F28C5A',m:JAAR,
 eet:'Alles: insecten, zaden, noten, aas en zwerfvuil.',
 tuin:'Vliegt meestal over. Landt alleen als het rustig is.',
 herken:'Helemaal zwart: ook de snavel, ook het oog. Groter en egaler dan een kauw.',
 waar:'Heel Vlaanderen. Een koppel houdt het hele jaar hetzelfde gebied.',
 leuk:'Gebruikt soms gereedschap om aan eten te geraken.'},
{id:'staartmees',n:'Staartmees',la:'Aegithalos caudatus',cm:'ongeveer 14 cm, meer dan de helft is staart',L:14,kleur:'#F2A7B5',m:[2,2,1,1,1,1,2,2,2,2,2,2],
 eet:'Vooral kleine insecten en spinnetjes van de twijgen.',
 tuin:'Komt met de hele familie tegelijk, keert de takken om en is weer weg. In het broedseizoen zelden in de tuin.',
 herken:'Een pluizig bolletje op een lange steel, zwart, wit en roze.',
 waar:'Heel Vlaanderen, waar bomen en struiken staan.',
 leuk:'In december en januari zwerven ze in grote groepen rond.'},
{id:'gaai',n:'Gaai',ook:'de Vlaamse gaai',la:'Garrulus glandarius',cm:'ongeveer 34 cm',L:34,kleur:'#8CB4E8',m:[2,2,2,1,1,1,1,2,2,2,2,2],
 eet:'Eikels, noten, insecten en soms eieren.',
 tuin:'Schuw. Komt buiten het broedseizoen vaker langs en krijst luid als er iets scheelt.',
 herken:'Rozebruin met een felblauw vleugelvlekje en een zwarte snor.',
 waar:'Heel Vlaanderen, vooral waar bomen zijn. Het aantal blijft al jaren stabiel.',
 leuk:'Verstopt eikels voor de winter. Wat hij vergeet, kan een eik worden.'},
{id:'specht',n:'Grote bonte specht',la:'Dendrocopos major',cm:'ongeveer 23 cm',L:23,kleur:'#F0D9A8',m:[2,2,2,1,1,1,1,1,2,2,2,2],
 eet:'Insecten en larven uit het hout. In de winter zaden, noten en vetbollen.',
 tuin:'Klimt rechtop tegen de stam. De meeste bezoeken zijn tussen oktober en nieuwjaar.',
 herken:'Zwart en wit met een rode onderbuik. Het mannetje heeft ook een rode nekvlek.',
 waar:'Overal waar bomen staan, en met bijna 60 procent toegenomen tussen 2007 en 2024.',
 leuk:'Roffelt vroeg in de lente op een tak. Dat is geen honger, maar grensbewaking.'},
{id:'tjiftjaf',n:'Tjiftjaf',la:'Phylloscopus collybita',cm:'ongeveer 11 cm',L:11,kleur:'#E8C1DA',m:[0,0,2,2,2,2,2,2,2,1,0,0],
 eet:'Insecten en spinnetjes uit het gebladerte.',
 tuin:'Komt in maart en vertrekt in oktober. Heel af en toe blijft er een overwinteren.',
 herken:'Klein en groenbruin. Let op zijn liedje, want dat is gewoon zijn naam: tjif, tjaf, tjif.',
 waar:'Heel Vlaanderen in lente en zomer, bij bomen met struiken eronder.',
 leuk:'Nestelt vlak boven de grond en zingt hoog in de boom.'},
{id:'gierzwaluw',n:'Gierzwaluw',la:'Apus apus',cm:'ongeveer 18 cm, spanwijdte 42 cm',L:30,kleur:'#FFE08A',m:[0,0,0,1,2,2,2,1,0,0,0,0],
 eet:'Vliegende insecten en zwevende spinnetjes.',
 tuin:'Landt nooit in je tuin. Kijk omhoog: van eind april tot begin augustus scheert hij over de daken.',
 herken:'Een donkere sikkel die gierend voorbijschiet.',
 waar:'Broedt in steden en dorpen onder daken. Overwintert in Afrika.',
 leuk:'Eet, paart en slaapt in de lucht. Hij landt alleen om te broeden.'},
{id:'meeuw',n:'Meeuw',ook:'in de stad vaak een kokmeeuw, zoals deze',la:'Chroicocephalus ridibundus',cm:'ongeveer 37\u00a0cm',L:37,kleur:'#9CD0EA',m:[2,2,2,1,1,1,1,2,2,2,2,2],
 eet:'Wormen, insecten, visjes en wat mensen laten slingeren.',
 tuin:'Landt bijna nooit in een tuin. Kijk omhoog: ze trekken hoog over de daken, vaak met meer tegelijk.',
 herken:'Wit en lichtgrijs met zwarte vleugelpunten. In de zomer een chocoladebruine kop, in de winter een witte kop met een donker vlekje achter het oog.',
 waar:'Heel Vlaanderen, van de kust tot midden in de stad. In de winter komen er vogels uit Noord- en Oost-Europa bij.',
 leuk:'Is hij opvallend groot, met een gele snavel? Dan is het een zilvermeeuw of een kleine mantelmeeuw.'},
{id:'ooievaar',n:'Ooievaar',ook:'de overvlieger van Planckendael',la:'Ciconia ciconia',cm:'95 tot 110 cm, spanwijdte ongeveer 2 meter',L:100,kleur:'#F5A08C',m:[1,2,2,2,2,2,2,2,1,1,1,1],
 eet:'Regenwormen, slakken, sprinkhanen, kevers, kikkers en muizen.',
 tuin:'Zweeft hoog over, bijna zonder vleugelslag. Wie in Mechelen woont, kijkt best af en toe omhoog.',
 herken:'Wit met zwarte slagpennen, rode snavel en rode poten. Hij vliegt met gestrekte hals, een reiger trekt zijn hals in.',
 waar:'Broedt vooral rond Planckendael in Muizen, het Zwin en Damme. De kolonie van Planckendael telt zo\u2019n 200 vogels.',
 leuk:'In september vertrekt het grootste deel naar het zuiden, maar enkele tientallen blijven gewoon in Planckendael. De eerste trekkers zijn in januari al terug.'},
{id:'zanglijster',n:'Zanglijster',ook:'de lijster van tuin en park',la:'Turdus philomelos',cm:'20 tot 23 cm',L:22,kleur:'#B8CDE0',m:[1,1,2,2,2,2,2,1,1,2,1,1],
 eet:'Regenwormen, insecten en slakken. Ook bessen en afgevallen appels.',
 tuin:'Rent en hipt over het gras, maar blijft schuw. Bij onraad duikt hij weg in dichte struiken.',
 herken:'Bruin van boven, licht van onder, met donkere vlekjes als pijlpunten. Hij zingt elk deuntje een paar keer na elkaar.',
 waar:'Broedt in heel Vlaanderen, in tuinen, parken en bossen. In de winter zie je hem weinig: in januari 2025 zat hij in 3 op de 100 getelde tuinen. Begin deze eeuw waren dat er nog 20.',
 leuk:'Slaat slakkenhuisjes stuk op een vaste steen. Die plek heet zijn smidse.'}
];
const V=Object.fromEntries(VOGELS.map(v=>[v.id,v]));

/* ---------- tekening ---------- */
const INK='#161616';
function glad(p){ // gesloten vloeiende lijn door punten
  const n=p.length;let d=`M${p[0][0]},${p[0][1]}`;
  for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];
    d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]},${c[1]}`}
  return d+'Z'}
const VORM={
 lijster:{p:[[43,-64],[38,-75],[26,-82],[10,-76],[-8,-61],[-28,-44],[-46,-29],[-43,-18],[-26,-11],[-2,-8],[22,-15],[38,-33],[42,-50]],oog:[31,-67],bek:[43,-62],w:[[18,-49],[0,-54],[-28,-38],[-56,-17],[-26,-17],[4,-23],[18,-35]],s:[-40,-24]},
 mees:{p:[[34,-56],[28,-71],[12,-78],[-6,-71],[-18,-55],[-31,-38],[-40,-24],[-35,-15],[-18,-8],[6,-6],[26,-14],[36,-30],[37,-46]],oog:[20,-59],bek:[36,-54],w:[[10,-46],[-6,-50],[-26,-36],[-48,-16],[-22,-16],[2,-20],[12,-32]],s:[-35,-21]},
 duif:{p:[[40,-76],[35,-87],[24,-91],[13,-84],[5,-69],[-12,-57],[-38,-40],[-60,-25],[-55,-15],[-34,-9],[-4,-6],[26,-12],[43,-30],[42,-50],[37,-64]],oog:[30,-79],bek:[40,-75],w:[[18,-50],[0,-56],[-34,-42],[-72,-19],[-36,-17],[0,-21],[18,-34]],s:[-54,-21]},
 kraai:{p:[[45,-71],[38,-83],[24,-89],[7,-82],[-10,-66],[-32,-48],[-56,-31],[-52,-19],[-30,-11],[-4,-8],[24,-15],[40,-32],[44,-52]],oog:[31,-73],bek:[44,-68],w:[[18,-52],[-2,-58],[-34,-42],[-74,-18],[-34,-18],[2,-24],[18,-37]],s:[-48,-25]}
};
const bek=(v,l,h,k,krom=0)=>{const [x,y]=VORM[v].bek;return `<path d="M${x-5},${y-h} Q${x+l*.6},${y-h*.8} ${x+l},${y+h*.3+krom} Q${x+l*.5},${y+h*.9} ${x-4},${y+h}Z" fill="${k}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>`};
const E=(x,y,rx,ry,f,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const PP=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const LL=(d,k,w)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// per soort: vorm, kleuren, vlekken onder en over de vleugel, staart [lengte, breedte, hoek], snavel, poot, oog
function soort(id,maand){
 const lente=maand>=1&&maand<=6;
 switch(id){
 case'merel':return{v:'lijster',c:'#26262B',w:'#1C1C20',wl:'#4C4C55',st:[52,15,24,'#1C1C20'],b:['lijster',19,5.5,'#F59A1B'],p:'#6B4A2E',ring:'#F5B32A'};
 case'koolmees':return{rk:'#767B8C',v:'mees',c:'#F6D02F',w:'#6E8DA8',wl:'#46627B',st:[38,13,26,'#5B7A94'],b:['mees',11,4,'#2A2A2E'],p:'#6F7C88',
   vl:PP('M-6,-74 L-50,-20 L-20,-30 L12,-46Z','#7F9B3C')+PP('M46,-84 L-14,-84 L-12,-62 Q4,-58 12,-42 Q24,-38 44,-42Z','#1E1F24')+E(15,-51,15,10,'#fff',-10)+LL('M30,-42 Q28,-20 6,-5','#1E1F24',9),
   wo:LL('M-2,-44 L-12,-26','#fff',4.5),oogwit:1};
 case'pimpelmees':return{v:'mees',c:'#F9D948',w:'#3F86CF',wl:'#265A94',st:[34,12,26,'#3F86CF'],b:['mees',8,4,'#3A3F48'],p:'#54708A',
   vl:PP('M-6,-74 L-50,-20 L-20,-30 L10,-46Z','#8DAF5A')+PP('M46,-84 L-14,-84 L-13,-58 Q6,-40 22,-44 L44,-46Z','#fff')+PP('M34,-70 Q14,-66 -14,-64 L-14,-90 L40,-90Z','#3F8FE0')+LL('M38,-57 L20,-59 L-8,-58','#1E2A4A',5)+LL('M36,-46 Q24,-40 8,-46 Q-2,-50 -8,-58','#1E2A4A',6),
   wo:LL('M-2,-44 L-12,-26','#fff',4.5)};
 case'houtduif':return{v:'duif',c:'#97A5B8',w:'#8492A6',wl:'#5D6B80',st:[50,20,18,'#7F8DA1','#2A2D35'],b:['duif',13,4.5,'#F0A13C'],p:'#D9606A',
   vl:PP('M50,-66 L12,-60 Q22,-30 6,-2 L50,-4Z','#CF9FA6')+PP('M4,-76 L34,-66 L36,-58 L8,-62Z','#6FA38C')+PP('M2,-68 L24,-62 L20,-50 L2,-54Z','#fff'),
   wo:LL('M16,-32 Q-8,-18 -34,-18','#fff',6)+PP('M-46,-32 L-74,-18 L-44,-17Z','#3A4150'),iris:'#F4E27A'};
 case'tortel':return{v:'duif',c:'#DCCAB4',w:'#C8B298',wl:'#9C8468',st:[58,17,18,'#C8B298','#F3EBDD'],b:['duif',12,3.8,'#33312F'],p:'#C9495A',
   vl:PP('M50,-66 L14,-60 Q24,-30 6,-2 L50,-4Z','#E6CFC6')+LL('M2,-70 L21,-63','#fff',9)+LL('M1,-69 L22,-62','#1E1E22',5.5),
   wo:PP('M-40,-36 L-74,-18 L-38,-17Z','#7A6A5A'),iris:'#A3202E'};
 case'spreeuw':{const st=lente?
   [[-2,-12],[-16,-14]]:[[28,-76],[16,-74],[6,-66],[34,-50],[26,-46],[36,-38],[16,-56],[28,-30],[18,-20],[6,-14],[-8,-11],[10,-70],[22,-60],[20,-36],[-24,-13]];
   return{rk:'#8C84A0',v:'lijster',c:'#2E2740',w:'#3B3042',wl:'#8A6E58',st:[26,13,22,'#3B3042'],b:['lijster',21,4.5,lente?'#F6C32E':'#4A4148'],p:'#C9705E',
   vl:PP('M48,-60 L4,-76 L8,-50 L42,-40Z','#3E6B5C')+PP('M44,-44 L14,-48 L0,-4 L40,-4Z','#4A3A72')+st.map(q=>E(q[0],q[1],2.6,2,'#F1E7D2')).join(''),
   wo:lente?'':[[4,-42],[-10,-44],[-16,-32],[-30,-32],[0,-30],[-34,-22]].map(q=>E(q[0],q[1],2.8,2,'#E9D3AE')).join('')}}
 case'ekster':return{rk:'#767B8C',v:'kraai',c:'#1D1F26',w:'#22459A',wl:'#0F1F4A',st:[104,16,14,'#1F5E57'],b:['kraai',20,6.5,'#1D1D20'],p:'#1D1D20',
   vl:PP('M52,-28 Q20,-34 0,-26 L-50,-22 L-44,0 L52,0Z','#fff'),
   wo:PP('M20,-54 Q0,-64 -24,-50 Q-18,-36 4,-33 Q18,-36 20,-54Z','#fff')};
 case'kraai':return{rk:'#767B8C',v:'kraai',c:'#23242B',w:'#191A20',wl:'#474A58',st:[42,22,20,'#191A20'],b:['kraai',26,8.5,'#17171B',2],p:'#17171B'};
 case'kauw':return{v:'kraai',c:'#3A3C46',w:'#26272F',wl:'#5B5E6D',st:[38,18,20,'#26272F'],b:['kraai',15,6.5,'#17171B'],p:'#17171B',
   vl:PP('M14,-92 L-20,-64 L8,-44 Q22,-56 16,-74Z','#A3A9B6')+PP('M50,-76 L30,-92 L14,-88 Q18,-76 40,-74Z','#1C1D24'),iris:'#EAF3F7'};
 case'huismus':return{v:'mees',c:'#D3C7B5',w:'#A8683A',wl:'#5F3517',st:[36,14,26,'#6E4A2E'],b:['mees',14,6.5,'#2B2724'],p:'#B27A5C',
   vl:PP('M-4,-74 L-50,-20 L-20,-28 L10,-46Z','#A8683A')+PP('M40,-64 Q16,-66 -8,-64 L-10,-92 L40,-92Z','#8E939B')+PP('M14,-64 Q0,-62 -2,-44 L-24,-50 L-12,-76Z','#8A4A22')+PP('M44,-54 L24,-58 L22,-48 Q18,-34 28,-26 L44,-34Z','#211E1D'),
   wo:LL('M0,-44 L-8,-32','#fff',5)+LL('M-12,-36 L-34,-22 M-14,-29 L-30,-20','#5F3517',3.4)};
 case'heggenmus':return{v:'mees',c:'#8A98A8',w:'#93623C',wl:'#4E2F18',st:[36,12,26,'#7A5232'],b:['mees',13,3.4,'#2A2624'],p:'#C07A4E',
   vl:PP('M-8,-72 L-50,-20 L-18,-28 L8,-46Z','#93623C')+PP('M30,-2 L-40,-2 L-34,-20 Q0,-22 20,-16Z','#CFC6BA')+PP('M22,-72 Q8,-84 -14,-66 L-12,-58 Q4,-66 20,-68Z','#8B6A50')+LL('M2,-56 L-6,-52 M4,-50 L-4,-46','#6C4A30',3),
   wo:LL('M0,-42 L-24,-28 M-2,-34 L-28,-22 M2,-27 L-18,-19','#4E2F18',3.6)};
 case'winterkoning':return{v:'mees',c:'#B5794A',w:'#8E5229',wl:'#5B3013',st:[26,12,-58,'#8E5229'],b:['mees',17,3.2,'#5A3A24'],p:'#A5714C',
   vl:PP('M-4,-84 L-50,-20 L-18,-26 L12,-48 L30,-66 L20,-84Z','#9A5C30')+LL('M30,-67 Q12,-70 -6,-60','#F1DDBB',5)+LL('M8,-12 L20,-18 M-8,-11 L4,-14','#7C4722',3),
   wo:LL('M4,-42 L-2,-24 M-6,-42 L-12,-22 M-16,-36 L-21,-20 M-26,-30 L-30,-18','#5B3013',3.4)};
 case'roodborst':return{v:'mees',c:'#F1EADC',w:'#8F7A54',wl:'#5F4E30',st:[34,12,26,'#7F6B48'],b:['mees',11,3.4,'#2A2624'],p:'#6A4A38',
   vl:PP('M36,-86 L-16,-84 L-50,-18 L-16,-24 L12,-46 Q6,-66 26,-72Z','#96815A')+PP('M46,-70 L26,-73 Q4,-66 10,-46 Q10,-28 26,-20 L46,-26Z','#EC672B')+LL('M26,-74 Q1,-67 7,-45 Q7,-28 24,-18','#A9B4BE',4.5),groot:1};
 case'vink':return{v:'mees',c:'#D8937C',w:'#34343C',wl:'#17171B',st:[44,13,26,'#34343C'],b:['mees',13,5,'#6C7C92'],p:'#A07460',
   vl:PP('M-6,-72 L-50,-20 L-18,-28 L8,-46Z','#95603F')+PP('M42,-66 Q18,-68 4,-58 Q-2,-52 -8,-50 L-26,-54 L-6,-92 L40,-92Z','#7C97B4')+PP('M-40,-2 L14,-2 L0,-14 L-36,-18Z','#F3E6DC'),
   wo:LL('M8,-43 L-6,-42 M2,-31 L-14,-24','#fff',6.5)};
 case'staartmees':return{v:'mees',c:'#FAF4EE',w:'#3A3438',wl:'#17171B',st:[96,10,20,'#26262B'],b:['mees',7,4,'#26262B'],p:'#4A3A38',
   vl:PP('M-8,-66 L-46,-22 L-20,-28 L4,-46Z','#D98C97')+PP('M26,-78 L-12,-76 Q-22,-60 -20,-48 L-6,-50 Q2,-64 28,-70Z','#26262B')+PP('M-40,-4 L2,-4 L-12,-16 L-38,-20Z','#EBB3B8'),
   wo:LL('M-4,-34 L-32,-20','#fff',4.5)};
 case'gaai':return{v:'kraai',c:'#D0A189',w:'#2A2A31',wl:'#0F0F12',st:[46,18,18,'#24242A'],b:['kraai',17,6.5,'#26262B'],p:'#A5745C',
   vl:PP('M-60,-34 L-60,-8 L-26,-10 L-34,-30Z','#fff')+LL('M14,-85 L18,-80 M22,-88 L26,-82 M32,-86 L34,-80','#4A332C',3.2)+PP('M47,-66 L32,-62 Q28,-52 38,-52 L47,-54Z','#1D1D20'),
   wo:PP('M20,-54 Q2,-60 -8,-54 L-2,-30 Q14,-32 20,-54Z','#C08E76')+PP('M2,-34 L-8,-52 L-26,-44 L-18,-26Z','#3F8FE6')+LL('M-4,-46 L2,-36 M-12,-49 L-6,-34 M-20,-46 L-13,-30','#123A7A',2.6)+LL('M-24,-27 L-42,-23','#fff',6),iris:'#D5E6F2'};
 case'specht':return{v:'lijster',c:'#FAF3E6',w:'#1E1E24',wl:'#46464F',st:[40,14,30,'#1E1E24'],b:['lijster',24,5,'#54565E'],p:'#6C7078',
   vl:PP('M46,-74 L26,-86 L4,-80 L-50,-30 L-20,-30 L10,-56 Q16,-74 40,-72Z','#1E1E24')+PP('M14,-83 L3,-78 L-4,-66 L10,-66Z','#E02E2A')+LL('M44,-56 Q26,-54 14,-46 M16,-58 L12,-44 Q14,-38 22,-34','#1E1E24',6)+PP('M-48,-2 L6,-2 L-8,-14 L-40,-24Z','#E02E2A'),
   wo:PP('M14,-49 Q2,-52 -8,-46 L-18,-30 L-4,-27 Q12,-34 14,-49Z','#fff')+LL('M-24,-29 L-30,-21 M-34,-25 L-40,-19','#fff',4)};
 case'tjiftjaf':return{v:'mees',c:'#E4DFBE',w:'#86875A',wl:'#55562F',st:[34,11,26,'#7B7C50'],b:['mees',11,3,'#3A342C'],p:'#2E2A28',
   vl:PP('M40,-86 L-16,-84 L-50,-18 L-18,-26 L8,-46 L34,-54 L44,-62Z','#9A9B69')+LL('M32,-65 Q14,-67 0,-62','#EFE9C6',4)+LL('M34,-57 L8,-58','#5C5C3C',3)};
 case'zanglijster':return{v:'lijster',c:'#FBF3E0',w:'#97714A',wl:'#664729',st:[40,14,24,'#8A6642'],b:['lijster',16,4.8,'#5A4632'],p:'#D3A083',
   vl:PP('M50,-60 Q30,-56 18,-36 L22,-22 L50,-34Z','#F3DDB0')+PP('M48,-70 L26,-90 L4,-80 L-50,-30 L-18,-28 L14,-52 Q28,-62 48,-64Z','#97714A')
    +[[35,-48],[28,-43],[37,-39],[30,-34],[22,-35],[34,-27],[26,-26],[18,-25],[27,-18],[19,-16],[10,-18],[11,-11],[2,-14],[-6,-11]].map(([x,y])=>PP(`M${x},${y-3.6}L${x+2.9},${y+2.4}L${x-2.9},${y+2.4}Z`,'#4A3422')).join(''),
   wo:LL('M4,-44 L-6,-40 M0,-35 L-10,-31','#E2BE8A',3.4)+LL('M-16,-32 L-38,-22 M-14,-26 L-32,-20','#664729',3)};
 }
}
let uid=0;
function gierzwaluw(){return `<g class="lijf"><g stroke="var(--rand,#FFFDF6)" stroke-width="10" stroke-linejoin="round" fill="none"><path d="M46,-40 Q20,-56 -20,-46 L-62,-56 L-48,-40 L-60,-26 L-18,-33 Q22,-26 46,-40Z"/></g>
<g class="vl v"><path d="M14,-46 Q0,-100 -66,-122 Q-34,-84 -22,-44Z" fill="#4A4039" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
<path d="M46,-40 Q20,-56 -20,-46 L-62,-56 L-48,-40 L-60,-26 L-18,-33 Q22,-26 46,-40Z" fill="#3B322C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M40,-38 Q28,-32 16,-34 Q26,-42 40,-38Z" fill="#CDBFAE"/><circle cx="32" cy="-44" r="3" fill="#fff"/><circle cx="32.6" cy="-44" r="1.9" fill="#000"/>
<g class="vl n"><path d="M12,-38 Q-2,20 -62,48 Q-32,0 -24,-36Z" fill="#54483F" stroke="${INK}" stroke-width="4" stroke-linejoin="round" class="onder"/></g></g>`}
/* vogels die je alleen hoog in de lucht ziet, met gespreide vleugels */
const LUCHT={gierzwaluw:'sikkel',meeuw:'sikkel traag',ooievaar:'sikkel zweef'};
function zwever(lijf,vleugel,extra,ver,na){const u='z'+(++uid),sp='transform="matrix(1 0 0 -1 0 -80)"',vl=k=>`<g class="vl ${k}"><g ${k==='n'?sp:''}><path d="${vleugel}" fill="none" stroke="var(--rand,#FFFDF6)" stroke-width="10" stroke-linejoin="round"/><path d="${vleugel}" fill="${extra.kl}"/><clipPath id="${u+k}"><path d="${vleugel}"/></clipPath><g clip-path="url(#${u+k})">${extra.vlek}</g><path d="${vleugel}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g></g>`;
 return `<g class="lijf">${vl('v')}${vl('n')}${ver}<path d="${lijf}" fill="none" stroke="var(--rand,#FFFDF6)" stroke-width="10"/><path d="${lijf}" fill="#FBFAF5" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${na}</g>`}
function ooievaar(){const poot='M-52,-43 L-112,-47 M-52,-37 L-110,-35',bek='M60,-50 L114,-41 L60,-41Z';
 return zwever(glad([[64,-46],[55,-53],[42,-49],[24,-50],[2,-56],[-28,-52],[-60,-44],[-60,-36],[-28,-28],[2,-25],[24,-32],[42,-40],[56,-39]]),
  'M20,-46 C28,-86 22,-124 10,-160 L0,-172 L-6,-158 L-17,-166 L-22,-150 L-33,-154 L-36,-138 C-40,-108 -36,-78 -28,-46Z',{kl:'#FBFAF5',vlek:PP('M-2,-40 L4,-118 L16,-140 L14,-190 L-60,-190 L-60,-40Z','#1F2026')},
  `<path d="${poot}" stroke="var(--rand,#FFFDF6)" stroke-width="13" stroke-linecap="round"/><path d="${poot}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${poot}" stroke="#DD4632" stroke-width="3.6" stroke-linecap="round"/><path d="${bek}" fill="#DD4632" stroke="var(--rand,#FFFDF6)" stroke-width="10" stroke-linejoin="round"/><path d="${bek}" fill="#DD4632" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
  `<circle cx="55" cy="-47" r="3" fill="${INK}"/>`)}
function meeuw(maand){const zomer=maand>=2&&maand<=6,bek='M48,-45 L66,-39 L48,-36Z',lijf=glad([[51,-42],[44,-50],[32,-52],[10,-54],[-18,-49],[-48,-46],[-50,-34],[-18,-31],[10,-27],[32,-30],[46,-34]]),u='m'+(++uid);
 return zwever(lijf,'M20,-46 C30,-78 14,-112 -38,-150 C-30,-118 -26,-82 -24,-46Z',{kl:'#BCC8D4',vlek:LL('M22,-50 C30,-80 14,-112 -38,-150','#fff',13)+PP('M-8,-128 L-28,-112 L-50,-160Z','#1F2026')},
  `<path d="${bek}" fill="#B8352C" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>`,
  `<clipPath id="${u}"><path d="${lijf}"/></clipPath><g clip-path="url(#${u})">${zomer?PP('M30,-60 Q24,-40 34,-22 L60,-22 L60,-60Z','#4E3426'):E(27,-43,4,5.5,'#4A4A52')}</g><path d="${lijf}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="39" cy="-44" r="${zomer?4.4:3}" fill="${zomer?'#fff':INK}"/><circle cx="39.4" cy="-44" r="2.6" fill="#000"/>`)}
/* tekent een vogel, gezicht naar rechts, poten op 0,0 */
function teken(id,maand){
 if(id==='gierzwaluw')return gierzwaluw();if(id==='ooievaar')return ooievaar();if(id==='meeuw')return meeuw(maand);
 const s=soort(id,maand),f=VORM[s.v],d=glad(f.p),wd=glad(f.w),u='c'+(++uid),[ox,oy]=f.oog,[sx,sy]=f.s;
 const [tl,tb,ta,tk,te]=s.st,staart=`M0,${-tb/2} L${-tl},${-tb*.62} Q${-tl-4},0 ${-tl},${tb*.62} L0,${tb/2}Z`;
 const r=s.groot?6.2:5.2,[bx,by]=f.bek;
 const bk=s.b,bd=(()=>{const [,l,h,,kr=0]=bk;return `M${bx-5},${by-h} Q${bx+l*.6},${by-h*.8} ${bx+l},${by+h*.3+kr} Q${bx+l*.5},${by+h*.9} ${bx-4},${by+h}Z`})();
 return `<g class="poten"><path d="M-4,-24 L-1,-1 M9,-25 L11,-1" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/><path d="M-9,0 L8,0 M3,0 L20,0" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/><path d="M-4,-24 L-1,-1 M9,-25 L11,-1 M-8,0 L7,0 M4,0 L19,0" stroke="${s.p}" stroke-width="2.8" stroke-linecap="round"/></g>
<g class="lijf"><g transform="translate(0 -13)"><g stroke="var(--rand,#FFFDF6)" stroke-width="13" fill="none" stroke-linejoin="round"><path d="${d}"/><path d="${bd}" stroke-width="10"/><g transform="translate(${sx} ${sy}) rotate(${-ta})"><path d="${staart}"/></g></g>
<g class="vl v"><path d="M16,-50 C10,-92 -14,-118 -46,-130 C-40,-100 -44,-72 -24,-44Z" fill="${s.wl}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/></g>
<g transform="translate(${sx} ${sy}) rotate(${-ta})"><g class="staart"><path d="${staart}" fill="${tk}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${te?`<path d="M${-tl+14},${-tb*.5} L${-tl+2},${-tb*.5} L${-tl+2},${tb*.5} L${-tl+14},${tb*.5}Z" fill="${te}"/>`:''}</g></g>
<path d="${bd}" fill="${bk[3]}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="${d}" fill="${s.c}" stroke="${INK}" stroke-width="5"/><clipPath id="${u}"><path d="${d}"/></clipPath><g clip-path="url(#${u})">${s.vl||''}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="4.2"/>
<g class="dicht"><path d="${wd}" fill="${s.w}" stroke="${INK}" stroke-width="3.6"/><clipPath id="${u}w"><path d="${wd}"/></clipPath><g clip-path="url(#${u}w)">${s.wo||LL('M-2,-32 L-34,-23 M-4,-40 L-30,-31',s.wl,3)}</g></g>
<g class="vl n"><path d="M12,-46 C2,-90 -24,-112 -60,-122 C-52,-94 -54,-66 -30,-40Z" fill="${s.w}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-4,-58 C-14,-82 -30,-96 -46,-104" fill="none" stroke="${s.wl}" stroke-width="3.5" stroke-linecap="round"/></g>
<g class="oog">${s.ring?`<circle cx="${ox}" cy="${oy}" r="${r+1.6}" fill="${s.ring}"/>`:s.iris?`<circle cx="${ox}" cy="${oy}" r="${r+1.2}" fill="${s.iris}" stroke="${INK}" stroke-width="1.6"/>`:`<circle cx="${ox}" cy="${oy}" r="${r+1}" fill="${s.rk||'#fff'}" opacity="${s.groot?0:.9}"/>`}<circle cx="${ox+.4}" cy="${oy}" r="${s.iris?r*.55:r*.86}" fill="#0c0c0e"/><circle cx="${ox+1.8}" cy="${oy-1.9}" r="1.5" fill="#fff"/></g>
<path class="toe" d="M${ox-6},${oy} Q${ox},${oy+5} ${ox+6},${oy}" fill="none" stroke="${s.ring||(['kraai','ekster','kauw','spreeuw','staartmees','koolmees'].includes(id)?'#fff':INK)}" stroke-width="3" stroke-linecap="round"/></g></g>`}
