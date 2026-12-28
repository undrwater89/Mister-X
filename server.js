/* Phantom von Zürich – Spielserver. Ohne Zusatzpakete: node server.js */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const HTML=fs.readFileSync(path.join(__dirname,'index.html'));
const MAP={"W":2700,"H":2946,"N":[["Hauptbahnhof",1443,1445],["Central",1525,1473],["Löwenplatz",1396,1499],["Paradeplatz",1425,1675],["Bürkliplatz",1458,1766],["Bellevue",1545,1749],["Stadelhofen",1606,1772],["Lindenhof",1466,1581],["Rathaus",1508,1621],["Neumarkt",1589,1587],["Kunsthaus",1622,1655],["ETH / Uni",1605,1459],["Haldenegg",1533,1391],["Stauffacher",1240,1570],["Kaserne",1288,1465],["Helvetiaplatz",1186,1499],["Stampfenbachplatz",1500,1373],["Limmatplatz",1286,1251],["Langstrasse",1207,1393],["Escher-Wyss-Platz",1107,1074],["Hardbrücke",1005,1234],["Albisriederplatz",876,1433],["Enge",1284,1835],["Selnau",1286,1604],["Wiedikon",1142,1627],["Schmiede Wiedikon",1047,1661],["Goldbrunnenplatz",943,1658],["Triemli",586,1718],["Albisrieden",382,1541],["Altstetten",463,1054],["Lindenplatz",407,1160],["Letzigrund",746,1348],["Farbhof",274,1066],["Binz",1028,1872],["Sihlcity",1101,2011],["Uetliberg",438,2179],["Rieterpark",1284,1932],["Wollishofen",1315,2313],["Brunau",1180,2191],["Leimbach",1034,2720],["Mythenquai",1340,2051],["Morgental",1255,2410],["Rote Fabrik",1369,2444],["Zürichhorn",1668,2137],["Kreuzplatz",1718,1812],["Hottingerplatz",1724,1681],["Römerhof",1838,1721],["Klusplatz",1957,1838],["Dolder",2092,1567],["Zoo",2056,1336],["Fluntern",1821,1485],["Irchel",1620,892],["Rigiblick",1705,1174],["Schaffhauserplatz",1421,1052],["Bucheggplatz",1317,858],["Milchbuck",1481,875],["Rigiplatz",1608,1214],["Wipkingen",1244,1000],["Höngg",663,755],["Hönggerberg",823,564],["Werdinsel",420,801],["Frankental",320,656],["Affoltern",818,208],["Glaubten",1039,408],["Oerlikon",1525,485],["Hallenstadion",1666,499],["Seebach",1608,245],["Schwamendingen",2062,681],["Stettbach",2528,889],["Waldgarten",1778,707],["Burgwies",2062,2008],["Rehalp",2276,2208],["Tiefenbrunnen",1851,2225],["Höschgasse",1720,2008],["Hegibachplatz",1844,1903],["Witikon",2345,2000],["Toni-Areal",901,1089],["Hardturm",762,989],["Hardplatz",955,1315],["Lochergut",1013,1513],["Rosengartenstrasse",1166,974],["Beckenhof",1455,1266],["Kronenstrasse",1431,1147],["Platte",1690,1524],["Susenbergstrasse",1987,1424],["Bad Allenmoos",1404,644],["Berninaplatz",1599,709],["Leutschenbach",1664,395],["Auzelg",2003,325],["Probstei",2345,806],["Balgrist",2122,2106],["Feldeggstrasse",1679,1937],["Rentenanstalt",1351,1855],["Landiwiese",1335,2208],["Albisgüetli",893,2146],["Hubertus",659,1457],["Letzipark",607,1201],["Tüffenwies",573,871],["Birchstrasse",1366,441],["Manegg",1054,2580],["Wollishoferplatz",1257,2565]],"E":[[0,1,"t"],[0,2,"t"],[0,7,"t"],[0,12,"t"],[0,16,"t"],[0,17,"t"],[1,7,"t"],[1,8,"t"],[1,9,"t"],[1,11,"t"],[1,12,"t"],[2,7,"t"],[2,13,"t"],[2,14,"t"],[2,23,"t"],[3,4,"t"],[3,5,"t"],[3,7,"t"],[3,8,"t"],[3,22,"t"],[3,23,"t"],[4,5,"t"],[4,92,"t"],[5,6,"t"],[5,8,"t"],[5,10,"t"],[6,10,"t"],[6,44,"t"],[6,45,"t"],[6,91,"t"],[7,8,"t"],[7,23,"t"],[8,9,"t"],[8,10,"t"],[9,10,"t"],[9,11,"t"],[9,83,"t"],[10,44,"t"],[10,45,"t"],[10,83,"t"],[11,12,"t"],[11,83,"t"],[12,16,"t"],[12,56,"t"],[13,14,"t"],[13,15,"t"],[13,23,"t"],[13,24,"t"],[14,15,"t"],[14,17,"t"],[14,18,"t"],[14,23,"t"],[14,81,"t"],[15,18,"t"],[15,24,"t"],[15,78,"t"],[15,79,"t"],[16,56,"t"],[16,81,"t"],[17,18,"t"],[17,19,"t"],[17,20,"t"],[17,57,"t"],[17,81,"t"],[17,82,"t"],[18,20,"t"],[18,78,"t"],[19,20,"t"],[19,57,"t"],[19,76,"t"],[19,80,"t"],[20,76,"t"],[20,78,"t"],[21,26,"t"],[21,31,"t"],[21,78,"t"],[21,79,"t"],[21,95,"t"],[22,23,"t"],[22,24,"t"],[22,25,"t"],[22,33,"t"],[22,36,"t"],[22,92,"t"],[23,92,"t"],[24,25,"t"],[24,79,"t"],[25,26,"t"],[25,33,"t"],[25,79,"t"],[26,27,"t"],[26,33,"t"],[26,79,"t"],[26,95,"t"],[27,28,"t"],[27,95,"t"],[28,95,"t"],[29,30,"t"],[29,32,"t"],[29,60,"t"],[29,77,"t"],[29,96,"t"],[29,97,"t"],[30,32,"t"],[30,96,"t"],[31,76,"t"],[31,77,"t"],[31,78,"t"],[31,95,"t"],[31,96,"t"],[32,60,"t"],[33,34,"t"],[33,36,"t"],[33,94,"t"],[34,36,"t"],[34,38,"t"],[34,40,"t"],[34,94,"t"],[36,40,"t"],[36,92,"t"],[37,38,"t"],[37,41,"t"],[37,42,"t"],[37,93,"t"],[38,40,"t"],[38,41,"t"],[38,93,"t"],[38,94,"t"],[39,99,"t"],[39,100,"t"],[40,93,"t"],[41,42,"t"],[41,99,"t"],[41,100,"t"],[42,100,"t"],[44,45,"t"],[44,46,"t"],[44,74,"t"],[44,91,"t"],[45,46,"t"],[45,50,"t"],[45,83,"t"],[46,47,"t"],[46,48,"t"],[46,50,"t"],[46,74,"t"],[47,48,"t"],[47,70,"t"],[47,74,"t"],[48,84,"t"],[49,84,"t"],[50,52,"t"],[50,56,"t"],[50,83,"t"],[50,84,"t"],[51,52,"t"],[51,53,"t"],[51,55,"t"],[51,56,"t"],[51,69,"t"],[51,86,"t"],[52,56,"t"],[52,83,"t"],[52,84,"t"],[53,54,"t"],[53,55,"t"],[53,57,"t"],[53,82,"t"],[54,55,"t"],[54,57,"t"],[54,80,"t"],[54,85,"t"],[55,85,"t"],[55,86,"t"],[56,81,"t"],[56,82,"t"],[57,80,"t"],[58,59,"t"],[58,77,"t"],[58,97,"t"],[59,62,"t"],[59,63,"t"],[60,61,"t"],[60,97,"t"],[62,63,"t"],[63,98,"t"],[64,65,"t"],[64,66,"t"],[64,85,"t"],[64,86,"t"],[64,87,"t"],[64,98,"t"],[65,69,"t"],[65,86,"t"],[65,87,"t"],[65,88,"t"],[66,87,"t"],[66,98,"t"],[67,69,"t"],[67,88,"t"],[67,89,"t"],[68,89,"t"],[69,86,"t"],[70,72,"t"],[70,74,"t"],[70,75,"t"],[70,90,"t"],[71,75,"t"],[71,90,"t"],[72,73,"t"],[72,74,"t"],[72,90,"t"],[73,74,"t"],[73,91,"t"],[74,91,"t"],[75,90,"t"],[76,77,"t"],[76,96,"t"],[77,96,"t"],[77,97,"t"],[78,79,"t"],[81,82,"t"],[85,86,"t"],[85,98,"t"],[87,88,"t"],[95,96,"t"],[99,100,"t"],[27,35,"t"],[33,35,"t"],[35,39,"t"],[35,94,"t"],[47,75,"t"],[49,68,"t"],[43,72,"t"],[31,32,"b"],[15,31,"b"],[13,15,"b"],[3,13,"b"],[3,5,"b"],[5,73,"b"],[72,73,"b"],[21,28,"b"],[13,21,"b"],[2,13,"b"],[1,2,"b"],[1,9,"b"],[9,45,"b"],[45,47,"b"],[29,77,"b"],[19,77,"b"],[17,19,"b"],[0,17,"b"],[0,8,"b"],[5,8,"b"],[37,40,"b"],[22,40,"b"],[3,22,"b"],[0,3,"b"],[0,16,"b"],[16,55,"b"],[55,67,"b"],[67,68,"b"],[26,27,"b"],[24,26,"b"],[13,24,"b"],[5,10,"b"],[10,11,"b"],[11,52,"b"],[51,52,"b"],[51,64,"b"],[71,74,"b"],[44,74,"b"],[6,44,"b"],[4,6,"b"],[53,54,"b"],[54,64,"b"],[64,66,"b"],[58,61,"b"],[19,58,"b"],[22,34,"b"],[33,34,"b"],[0,53,"b"],[11,50,"b"],[49,50,"b"],[47,74,"b"],[47,75,"b"],[54,55,"b"],[54,59,"b"],[58,59,"b"],[59,62,"b"],[62,63,"b"],[63,64,"b"],[34,41,"b"],[25,34,"b"],[21,25,"b"],[20,21,"b"],[20,57,"b"],[54,57,"b"],[39,41,"b"],[41,42,"b"],[46,48,"b"],[44,46,"b"],[28,30,"b"],[29,30,"b"],[20,29,"s"],[0,20,"s"],[0,6,"s"],[6,72,"s"],[6,68,"s"],[0,64,"s"],[64,66,"s"],[62,64,"s"],[20,64,"s"],[0,24,"s"],[22,24,"s"],[22,37,"s"],[0,23,"s"],[23,34,"s"],[34,39,"s"],[23,33,"s"],[27,33,"s"],[27,35,"s"],[0,4,"x"],[4,43,"x"],[37,43,"x"],[4,37,"x"],[28,95,"b"],[21,95,"b"],[21,79,"b"],[15,79,"b"],[13,79,"b"],[29,96,"b"],[31,96,"b"],[61,97,"b"],[29,97,"b"],[77,97,"b"],[20,78,"b"],[21,78,"b"],[78,79,"b"],[19,80,"b"],[54,80,"b"],[57,80,"b"],[53,57,"b"],[0,81,"b"],[81,82,"b"],[53,82,"b"],[17,81,"b"],[1,11,"b"],[11,83,"b"],[50,83,"b"],[50,84,"b"],[49,84,"b"],[10,83,"b"],[48,84,"b"],[54,85,"b"],[64,85,"b"],[55,86,"b"],[64,86,"b"],[51,86,"b"],[65,86,"b"],[55,85,"b"],[65,87,"b"],[87,88,"b"],[64,87,"b"],[66,87,"b"],[67,88,"b"],[67,89,"b"],[68,89,"b"],[70,74,"b"],[70,90,"b"],[71,90,"b"],[72,90,"b"],[5,91,"b"],[73,91,"b"],[44,91,"b"],[4,92,"b"],[92,93,"b"],[37,93,"b"],[22,92,"b"],[36,93,"b"],[41,100,"b"],[39,100,"b"],[39,99,"b"],[41,99,"b"],[34,94,"b"],[33,94,"b"],[63,98,"b"],[64,98,"b"],[54,98,"b"],[27,95,"b"],[26,95,"b"],[16,81,"b"],[17,82,"b"],[20,76,"b"],[76,97,"b"],[20,31,"b"],[17,20,"b"],[24,33,"b"],[40,93,"b"],[45,83,"b"],[45,46,"b"],[49,68,"b"],[74,90,"b"],[19,54,"b"],[62,98,"b"],[58,80,"b"],[21,31,"b"],[25,33,"b"],[15,18,"b"],[17,18,"b"],[8,9,"b"],[9,11,"b"],[67,86,"b"],[60,97,"b"],[45,48,"b"],[34,99,"s"],[39,99,"s"],[23,99,"s"],[4,93,"x"],[43,93,"x"]]};
/* Spiel-Engine: reine Logik, ohne Oberfläche. t=Taxi b=Tram/Bus s=S-Bahn x=Schiff (nur Black Ticket) */
const REVEAL=[3,8,13,18,22],ROUNDS=22;
const adj=MAP.N.map(()=>[]);
MAP.E.forEach(([a,b,t])=>{adj[a].push([b,t]);adj[b].push([a,t])});
const DIST=MAP.N.map((_,s)=>{const d=Array(MAP.N.length).fill(99);d[s]=0;const q=[s];for(const u of q)for(const[v,t]of adj[u])if(t!=='x'&&d[v]>d[u]+1){d[v]=d[u]+1;q.push(v)}return d});
const rnd=n=>Math.floor(Math.random()*n);
function newGame(nd,humanX,humanD,few){
  const pos=[];while(pos.length<nd+1){const p=rnd(MAP.N.length);if(pos.every(q=>DIST[p][q]>=(pos.length===nd?3:2)))pos.push(p)}
  const x=pos.pop();
  return{v:2,few:!!few,nd,humanX,humanD,round:0,turn:-1,x,seen:null,log:[],tk:pos.map(()=>(few?{t:8,b:6,s:3}:{t:10,b:8,s:4})),d:pos,xt:{t:4,b:3,s:3,k:nd,2:2},dbl:0,
    poss:MAP.N.map((_,i)=>i).filter(i=>!pos.includes(i)),hist:[x],win:null};
}
/* Züge: [ziel, ticket]. ticket k = Black */
function xMoves(g){const o=[];for(const[v,t]of adj[g.x]){if(g.d.includes(v))continue;if(t!=='x'&&g.xt[t]>0)o.push([v,t]);if(g.xt.k>0&&!o.some(m=>m[0]===v&&m[1]==='k'))o.push([v,'k'])}return o}
function dMoves(g,i){return adj[g.d[i]].filter(([v,t])=>t!=='x'&&g.tk[i][t]>0&&!g.d.includes(v))}
function spread(poss,tk,occ){const s=new Set();for(const p of poss)for(const[v,t]of adj[p])if((tk==='k'||t===tk)&&!occ.includes(v))s.add(v);return[...s]}
function moveX(g,to,tk){
  g.xt[tk]--;g.x=to;g.round++;g.poss=spread(g.poss,tk,g.d);
  const rev=REVEAL.includes(g.round);if(rev){g.seen=to;g.poss=[to]}
  g.log.push({tk,at:rev?to:null,d:g.dbl>0});g.hist.push(to);
  if(g.dbl===2&&g.round<ROUNDS&&xMoves(g).length){g.dbl=1;return}
  g.dbl=0;g.turn=0;skipD(g);
}
function skipD(g){
  while(g.turn<g.nd&&!dMoves(g,g.turn).length)g.turn++;
  if(g.turn>=g.nd){
    g.turn=-1;
    if(g.round>=ROUNDS)g.win=['x','Alle Runden überstanden.'];
    else if(g.d.every((_,i)=>!dMoves(g,i).length))g.win=['x','Kein Detektiv kann mehr fahren.'];
    else if(!xMoves(g).length)g.win=['d','Das Phantom ist eingekreist.'];
  }
}
function moveD(g,to,tk){
  const i=g.turn;g.tk[i][tk]--;g.xt[tk]++;g.d[i]=to;
  if(to===g.x){g.win=['d','Gefasst: '+MAP.N[to][0]+'.'];return}
  g.poss=g.poss.filter(p=>p!==to);g.turn++;skipD(g);
}
/* Computer-Detektiv: kennt nur g.poss, nie g.x */
function aiD(g){
  const i=g.turn,ms=dMoves(g,i);let best=null,bs=1e9;
  const P=g.poss,seenBy=g.d.filter((_,j)=>j!==i);
  for(const[v,t]of ms){
    let s=P.includes(v)?-3/P.length*2:0,a=0,b=0;
    for(const p of P){const o=DIST[p][v];a+=o;b+=Math.min(o,...seenBy.map(q=>DIST[p][q]))}
    s+=a/P.length*.55+b/P.length;
    if(g.round<REVEAL[0])s-=adj[v].length*.12;
    s+=({t:0,b:.05,s:.15})[t]*(5/(1+g.tk[i][t]))+Math.random()*.12;
    if(s<bs){bs=s;best=[v,t]}
  }
  return best;
}
function xScore(g,v,poss){
  const ds=g.d.map((q,i)=>DIST[v][q]).sort((a,b)=>a-b);
  const threat=g.d.filter((q,i)=>adj[q].some(([w,t])=>w===v&&t!=='x'&&g.tk[i][t]>0)).length;
  const known=1/Math.max(1,poss.length);
  return -threat*(3+9*known)+Math.min(ds[0],4)*1.3+ds.slice(0,3).reduce((a,b)=>a+Math.min(b,5),0)*.25+Math.min(poss.length,18)*.11+new Set(adj[v].map(e=>e[0]).filter(w=>!g.d.includes(w))).size*.2;
}
/* liefert [ziel, ticket, doppelzug?] */
function aiX(g){
  let best=null,bs=-1e9;const next=REVEAL.includes(g.round+1);
  for(const[v,t]of xMoves(g)){
    const poss=next?[v]:spread(g.poss,t,g.d);
    let s=xScore(g,v,poss)-(t==='k'?(g.round<REVEAL[0]||next?4:1.6):0)+Math.random()*.7;
    if(s>bs){bs=s;best=[v,t]}
  }
  const danger=g.d.filter((q,i)=>DIST[best[0]][q]<=1).length;
  const dbl=!g.dbl&&g.xt[2]>0&&g.round>=REVEAL[0]&&g.round<ROUNDS-1&&(danger>0&&(next||g.poss.length<8));
  return[best[0],best[1],dbl];
}

const rooms=new Map(),AI_MS=+process.env.AI_MS||1300,OFF=20000,ABC='ABCDEFGHJKLMNPQRSTUVWXYZ';
class Bad extends Error{constructor(m,s=400){super(m);this.s=s}}
const clean=n=>String(n||'').replace(/\s+/g,' ').trim().slice(0,16)||'Gast';
const seatNow=r=>r.g.turn<0?'x':'d'+r.g.turn;
const owner=(r,s)=>r.p.find(p=>p.id===r.seats[s]);
const valid=(r,s)=>s==='x'||(/^d[0-4]$/.test(s)&&+s[1]<r.n);
function person(r,name){if(r.p.length>=12)throw new Bad('Das Spiel ist voll.');const p={id:++r.ids,tok:crypto.randomBytes(16).toString('hex'),name:clean(name),at:Date.now()};r.p.push(p);r.rev++;return p}
/* Was dieser Spieler sehen darf. Der Standort des Phantoms geht nur an das Phantom selbst. */
function view(r,p){
  const now=Date.now(),v={code:r.code,rev:r.rev,me:p.id,host:r.p[0].id,n:r.n,few:!!r.few,seats:r.seats,auto:Object.keys(r.auto),
    players:r.p.map(q=>({id:q.id,name:q.name,off:now-q.at>OFF})),g:null};
  if(r.g){const{x,hist,...pub}=r.g;v.g=(r.g.win||r.seats.x===p.id)?r.g:pub}
  return v;
}
function step(r){ // nach jedem Zug: Ende prüfen, sonst allenfalls Computer ziehen lassen
  clearTimeout(r.timer);const g=r.g;if(!g||g.win)return;
  if(g.turn<0&&!xMoves(g).length){g.win=['d','Das Phantom ist eingekreist.'];r.rev++;return}
  const s=seatNow(r);
  if(!owner(r,s)||r.auto[s])r.timer=setTimeout(()=>{
    if(s==='x'){const[v,t,d]=aiX(g);if(d){g.xt[2]--;g.dbl=2}moveX(g,v,t)}else moveD(g,...aiD(g));
    r.rev++;step(r)},AI_MS);
}
const api={
  new(b){if(rooms.size>=500)throw new Bad('Gerade laufen zu viele Spiele.',503);let c;do c=Array.from({length:5},()=>ABC[crypto.randomInt(ABC.length)]).join('');while(rooms.has(c));
    const r={code:c,n:3,seats:{},auto:{},p:[],ids:0,rev:1,g:null,at:Date.now()};rooms.set(c,r);const p=person(r,b.name);r.seats.x=p.id;return{tok:p.tok,...view(r,p)}},
  join(b,r){const p=person(r,b.name);if(!r.g){const f=['x','d0','d1','d2','d3','d4'].find(s=>valid(r,s)&&!r.seats[s]);if(f)r.seats[f]=p.id}return{tok:p.tok,...view(r,p)}},
  state(b,r,p){return view(r,p)},
  seat(b,r,p){if(r.g)throw new Bad('Das Spiel läuft schon.');const s=String(b.seat);if(!valid(r,s))throw new Bad('Platz gibt es nicht.');
    if(r.seats[s]===p.id)delete r.seats[s];else if(r.seats[s])throw new Bad('Dieser Platz ist schon besetzt.');
    else{for(const k in r.seats)if(r.seats[k]===p.id&&(s==='x'||k==='x'))delete r.seats[k];r.seats[s]=p.id}r.rev++;return view(r,p)},
  size(b,r,p){host(r,p);if(r.g)throw new Bad('Das Spiel läuft schon.');const n=+b.n;if(![2,3,4,5].includes(n))throw new Bad('Ungültige Anzahl.');r.n=n;for(const k in r.seats)if(!valid(r,k))delete r.seats[k];r.rev++;return view(r,p)},
  few(b,r,p){host(r,p);if(r.g)throw new Bad('Das Spiel läuft schon.');r.few=!r.few;r.rev++;return view(r,p)},
  start(b,r,p){host(r,p);if(r.g&&!r.g.win)throw new Bad('Das Spiel läuft schon.');r.g=newGame(r.n,true,true,r.few);r.auto={};r.rev++;step(r);return view(r,p)},
  lobby(b,r,p){host(r,p);clearTimeout(r.timer);r.g=null;r.auto={};r.rev++;return view(r,p)},
  move(b,r,p){const g=r.g;if(!g||g.win)throw new Bad('Es läuft kein Spiel.');if(b.rev!==r.rev)throw new Bad('Das Spiel ist schon weiter.',409);const s=seatNow(r);if(r.seats[s]!==p.id)throw new Bad('Du bist nicht dran.');
    const to=b.to,tk=b.tk;if(!(g.turn<0?xMoves(g):dMoves(g,g.turn)).some(m=>m[0]===to&&m[1]===tk))throw new Bad('Dieser Zug geht nicht.');
    if(g.turn<0){if(b.dbl===true&&!g.dbl&&g.xt[2]>0&&g.round<ROUNDS-1){g.xt[2]--;g.dbl=2}moveX(g,to,tk)}else moveD(g,to,tk);r.rev++;step(r);return view(r,p)},
  auto(b,r,p){if(!r.g||r.g.win)throw new Bad('Es läuft kein Spiel.');const s=seatNow(r),o=owner(r,s);if(o&&Date.now()-o.at>OFF){r.auto[s]=1;r.rev++;step(r)}return view(r,p)}
};
function host(r,p){if(r.p[0]!==p)throw new Bad('Das kann nur, wer das Spiel eröffnet hat.')}
function run(name,b){
  if(!Object.hasOwn(api,name))throw new Bad('Unbekannt.',404);
  if(name==='new')return api.new(b);
  const r=rooms.get(String(b.code||'').toUpperCase());if(!r)throw new Bad('Dieses Spiel gibt es nicht (mehr).',404);
  r.at=Date.now();if(name==='join')return api.join(b,r);
  const p=r.p.find(q=>q.tok===b.tok);if(!p)throw new Bad('Du bist nicht in diesem Spiel.',404);
  if(Date.now()-p.at>OFF)r.rev++;p.at=Date.now();
  for(const s in r.auto)if(r.seats[s]===p.id){delete r.auto[s];r.rev++;if(r.g&&!r.g.win&&seatNow(r)===s)clearTimeout(r.timer)}
  return api[name](b,r,p);
}
setInterval(()=>{for(const[c,r]of rooms)if(Date.now()-r.at>6*36e5){clearTimeout(r.timer);rooms.delete(c)}},6e5).unref();
http.createServer((q,a)=>{
  const send=(s,o)=>{a.writeHead(s,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});a.end(JSON.stringify(o))};
  const u=q.url.split('?')[0];
  if(q.method==='GET'&&u==='/api/ping')return send(200,{phantom:1});
  if(q.method==='GET'&&u==='/'){a.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'});return a.end(HTML)}
  if(q.method!=='POST'||!u.startsWith('/api/'))return send(404,{error:'Nicht gefunden.'});
  let t='';q.setEncoding('utf8');q.on('data',d=>{t+=d;if(t.length>2000)q.destroy()});
  q.on('end',()=>{try{let b;try{b=JSON.parse(t)}catch{}if(!b||typeof b!=='object')throw new Bad('Ungültige Anfrage.');send(200,run(u.slice(5),b))}catch(e){if(!(e instanceof Bad))console.error(e);send(e.s||500,{error:e instanceof Bad?e.message:'Serverfehler.'})}});
}).listen(process.env.PORT||3000,()=>console.log('Phantom läuft auf Port '+(process.env.PORT||3000)));
