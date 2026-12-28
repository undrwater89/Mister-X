/* Phantom von Zürich – Spielserver. Ohne Zusatzpakete: node server.js */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const HTML=fs.readFileSync(path.join(__dirname,'index.html'));
const MAP={"W":1090,"H":1164,"N":[["Hauptbahnhof",570,533],["Central",628,580],["Löwenplatz",518,586],["Paradeplatz",546,726],["Bürkliplatz",549,799],["Bellevue",615,762],["Stadelhofen",686,789],["Lindenhof",545,654],["Rathaus",612,689],["Neumarkt",672,642],["Kunsthaus",682,717],["ETH / Uni",704,576],["Haldenegg",641,508],["Stauffacher",446,634],["Kaserne",448,560],["Helvetiaplatz",380,593],["Stampfenbachplatz",586,459],["Limmatplatz",469,453],["Langstrasse",399,505],["Escher-Wyss-Platz",389,382],["Hardbrücke",338,462],["Albisriederplatz",277,565],["Enge",473,787],["Selnau",474,701],["Wiedikon",378,665],["Schmiede Wiedikon",337,726],["Goldbrunnenplatz",280,679],["Triemli",175,717],["Albisrieden",102,618],["Altstetten",147,406],["Lindenplatz",114,474],["Letzigrund",232,504],["Farbhof",70,415],["Binz",344,798],["Sihlcity",391,862],["Uetliberg",150,910],["Rieterpark",467,860],["Wollishofen",518,978],["Brunau",433,938],["Leimbach",396,1089],["Mythenquai",537,888],["Morgental",467,1034],["Rote Fabrik",542,1047],["Zürichhorn",684,933],["Kreuzplatz",759,768],["Hottingerplatz",751,687],["Römerhof",825,702],["Klusplatz",834,774],["Dolder",884,626],["Zoo",878,490],["Fluntern",790,559],["Irchel",661,303],["Rigiblick",732,409],["Schaffhauserplatz",563,361],["Bucheggplatz",502,280],["Milchbuck",584,278],["Rigiplatz",654,426],["Wipkingen",458,344],["Höngg",221,276],["Hönggerberg",302,203],["Werdinsel",140,315],["Frankental",121,245],["Affoltern",319,78],["Glaubten",429,123],["Oerlikon",604,150],["Hallenstadion",681,167],["Seebach",634,60],["Schwamendingen",840,238],["Stettbach",1015,344],["Waldgarten",743,236],["Burgwies",865,840],["Rehalp",914,917],["Tiefenbrunnen",764,959],["Höschgasse",693,861],["Hegibachplatz",789,834],["Witikon",995,819],["Toni-Areal",302,398],["Hardturm",244,351]],"E":[[0,1,"t"],[0,2,"t"],[0,12,"t"],[0,16,"t"],[0,17,"t"],[1,7,"t"],[1,8,"t"],[1,9,"t"],[1,11,"t"],[1,12,"t"],[2,7,"t"],[2,13,"t"],[2,14,"t"],[3,4,"t"],[3,5,"t"],[3,7,"t"],[3,8,"t"],[3,22,"t"],[3,23,"t"],[4,5,"t"],[4,22,"t"],[4,36,"t"],[5,6,"t"],[5,8,"t"],[5,10,"t"],[6,10,"t"],[6,44,"t"],[6,73,"t"],[7,8,"t"],[7,13,"t"],[7,23,"t"],[8,9,"t"],[8,10,"t"],[9,10,"t"],[9,11,"t"],[9,45,"t"],[10,44,"t"],[10,45,"t"],[11,12,"t"],[11,50,"t"],[12,16,"t"],[12,56,"t"],[13,14,"t"],[13,15,"t"],[13,23,"t"],[13,24,"t"],[14,15,"t"],[14,17,"t"],[14,18,"t"],[15,18,"t"],[15,21,"t"],[15,24,"t"],[16,17,"t"],[16,53,"t"],[16,56,"t"],[17,18,"t"],[17,19,"t"],[17,53,"t"],[17,57,"t"],[18,19,"t"],[18,20,"t"],[18,21,"t"],[19,20,"t"],[19,57,"t"],[19,76,"t"],[20,21,"t"],[20,31,"t"],[20,76,"t"],[21,26,"t"],[21,28,"t"],[21,31,"t"],[22,23,"t"],[22,25,"t"],[22,33,"t"],[22,36,"t"],[23,24,"t"],[24,25,"t"],[24,26,"t"],[25,26,"t"],[25,33,"t"],[26,27,"t"],[27,28,"t"],[28,30,"t"],[28,31,"t"],[29,30,"t"],[29,31,"t"],[29,32,"t"],[29,60,"t"],[29,77,"t"],[30,31,"t"],[30,32,"t"],[31,76,"t"],[32,60,"t"],[33,34,"t"],[34,36,"t"],[34,38,"t"],[36,38,"t"],[36,40,"t"],[37,38,"t"],[37,40,"t"],[37,41,"t"],[37,42,"t"],[38,40,"t"],[38,41,"t"],[39,41,"t"],[41,42,"t"],[43,72,"t"],[43,73,"t"],[44,45,"t"],[44,46,"t"],[44,47,"t"],[44,74,"t"],[45,46,"t"],[45,50,"t"],[46,47,"t"],[46,48,"t"],[46,50,"t"],[47,70,"t"],[47,74,"t"],[48,49,"t"],[48,50,"t"],[49,50,"t"],[49,52,"t"],[50,52,"t"],[51,52,"t"],[51,53,"t"],[51,55,"t"],[51,56,"t"],[51,65,"t"],[51,69,"t"],[52,56,"t"],[53,54,"t"],[53,55,"t"],[53,56,"t"],[53,57,"t"],[54,55,"t"],[54,57,"t"],[54,63,"t"],[55,64,"t"],[55,65,"t"],[58,59,"t"],[58,60,"t"],[58,61,"t"],[58,77,"t"],[59,62,"t"],[59,63,"t"],[60,61,"t"],[60,77,"t"],[62,63,"t"],[63,64,"t"],[64,65,"t"],[64,66,"t"],[65,66,"t"],[65,69,"t"],[67,69,"t"],[70,71,"t"],[70,74,"t"],[70,75,"t"],[71,72,"t"],[71,75,"t"],[72,74,"t"],[73,74,"t"],[76,77,"t"],[27,35,"t"],[33,35,"t"],[35,39,"t"],[47,75,"t"],[67,68,"t"],[49,68,"t"],[31,32,"b"],[15,31,"b"],[13,15,"b"],[3,13,"b"],[3,5,"b"],[5,73,"b"],[72,73,"b"],[21,28,"b"],[13,21,"b"],[2,13,"b"],[1,2,"b"],[1,9,"b"],[9,45,"b"],[45,47,"b"],[29,77,"b"],[19,77,"b"],[17,19,"b"],[0,17,"b"],[0,8,"b"],[5,8,"b"],[37,40,"b"],[22,40,"b"],[3,22,"b"],[0,3,"b"],[0,16,"b"],[16,55,"b"],[55,67,"b"],[67,68,"b"],[26,27,"b"],[24,26,"b"],[13,24,"b"],[5,10,"b"],[10,11,"b"],[11,52,"b"],[51,52,"b"],[51,64,"b"],[71,74,"b"],[44,74,"b"],[6,44,"b"],[4,6,"b"],[53,54,"b"],[54,64,"b"],[64,66,"b"],[58,61,"b"],[19,58,"b"],[22,34,"b"],[33,34,"b"],[0,53,"b"],[11,50,"b"],[49,50,"b"],[47,74,"b"],[47,75,"b"],[54,55,"b"],[54,59,"b"],[58,59,"b"],[59,62,"b"],[62,63,"b"],[63,64,"b"],[34,41,"b"],[25,34,"b"],[21,25,"b"],[20,21,"b"],[20,57,"b"],[54,57,"b"],[39,41,"b"],[41,42,"b"],[46,48,"b"],[44,46,"b"],[28,30,"b"],[29,30,"b"],[20,29,"s"],[0,20,"s"],[0,6,"s"],[6,72,"s"],[6,68,"s"],[0,64,"s"],[64,66,"s"],[62,64,"s"],[20,64,"s"],[0,24,"s"],[22,24,"s"],[22,37,"s"],[0,23,"s"],[23,34,"s"],[34,39,"s"],[23,33,"s"],[27,33,"s"],[27,35,"s"],[0,4,"x"],[4,43,"x"],[37,43,"x"],[4,37,"x"]],"lake":[[554,810],[548,818],[545,823],[543,828],[541,834],[548,847],[554,861],[558,875],[561,889],[558,908],[554,926],[549,942],[546,957],[550,972],[556,989],[562,1008],[567,1025],[569,1036],[570,1046],[571,1056],[572,1065],[578,1087],[584,1110],[589,1132],[595,1154],[605,1169],[614,1184],[624,1199],[633,1214],[705,1211],[775,1206],[844,1200],[910,1192],[897,1172],[885,1151],[871,1130],[858,1108],[845,1093],[832,1079],[819,1063],[806,1048],[791,1036],[777,1024],[762,1011],[747,999],[742,990],[738,982],[734,973],[729,966],[723,962],[715,961],[708,959],[700,956],[689,955],[678,952],[667,948],[655,944],[655,928],[655,909],[655,889],[656,870],[654,855],[652,839],[648,824],[643,808],[634,801],[624,793],[615,785],[607,778],[598,784],[585,795],[569,806],[554,810]],"limmat":[[589,804],[585,793],[582,780],[582,763],[583,741],[586,711],[586,683],[586,654],[598,623],[603,599],[601,575],[604,550],[608,528],[591,508],[575,492],[561,477],[550,463],[531,450],[513,438],[496,426],[479,413],[460,398],[443,384],[426,369],[410,355],[386,352],[363,350],[341,347],[319,344],[293,335],[268,326],[245,318],[225,312],[201,319],[179,326],[156,332],[134,338],[115,331],[97,324],[78,317],[60,310],[37,308],[15,306],[-7,303],[-29,301]],"sihl":[[550,463],[540,479],[527,494],[513,511],[499,527],[486,546],[472,566],[467,589],[465,615],[463,644],[449,676],[440,702],[433,722],[427,742],[421,762],[414,781],[407,801],[400,823],[393,844],[389,864],[387,884],[394,902],[401,919],[405,935],[408,952],[409,978],[410,1004],[411,1029],[412,1053],[405,1076],[397,1098],[390,1121],[382,1143],[376,1165],[370,1187],[364,1208],[358,1229]],"woods":[[[115,773],[136,794],[158,815],[180,835],[204,856],[211,880],[217,904],[224,927],[231,949],[249,973],[267,997],[285,1019],[304,1041],[308,1071],[312,1099],[316,1128],[320,1155],[250,1147],[183,1139],[119,1130],[58,1120],[46,1043],[36,962],[25,876],[17,787],[41,783],[65,780],[90,777],[115,773]],[[778,391],[794,369],[809,347],[824,327],[839,306],[872,322],[904,339],[935,355],[965,371],[985,415],[1005,459],[1023,504],[1040,549],[1031,586],[1020,625],[1008,664],[995,703],[976,695],[956,686],[936,677],[914,668],[895,641],[877,612],[859,582],[839,551],[825,509],[811,467],[795,428],[778,391]],[[330,219],[347,207],[365,195],[382,183],[400,172],[426,177],[453,182],[480,188],[508,194],[496,209],[484,225],[471,241],[458,257],[429,259],[401,262],[373,265],[346,268],[342,256],[338,244],[334,231],[330,219]],[[114,151],[146,147],[179,142],[212,137],[246,133],[250,144],[253,155],[257,167],[261,179],[238,187],[215,195],[193,203],[172,211],[157,196],[143,181],[129,166],[114,151]]]};
/* Spiel-Engine: reine Logik, ohne Oberfläche. t=Taxi b=Tram/Bus s=S-Bahn x=Schiff (nur Black Ticket) */
const REVEAL=[3,8,13,18,22],ROUNDS=22;
const adj=MAP.N.map(()=>[]);
MAP.E.forEach(([a,b,t])=>{adj[a].push([b,t]);adj[b].push([a,t])});
const DIST=MAP.N.map((_,s)=>{const d=Array(MAP.N.length).fill(99);d[s]=0;const q=[s];for(const u of q)for(const[v,t]of adj[u])if(t!=='x'&&d[v]>d[u]+1){d[v]=d[u]+1;q.push(v)}return d});
const rnd=n=>Math.floor(Math.random()*n);
function newGame(nd,humanX,humanD,few){
  const pos=[];while(pos.length<nd+1){const p=rnd(MAP.N.length);if(pos.every(q=>DIST[p][q]>=(pos.length===nd?3:2)))pos.push(p)}
  const x=pos.pop();
  return{v:1,few:!!few,nd,humanX,humanD,round:0,turn:-1,x,seen:null,log:[],tk:pos.map(()=>(few?{t:8,b:6,s:3}:{t:10,b:8,s:4})),d:pos,xt:{t:4,b:3,s:3,k:nd,2:2},dbl:0,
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
