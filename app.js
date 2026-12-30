/* Album of the Week — app.js (v8)
   Plain JavaScript, no build step. Data: catalogue.csv + quiz-artists.csv. */
(function(){
"use strict";
const FAM = {rock:"Rock",indie:"Indie / Alt",punk:"Punk / New Wave",metal:"Metal",pop:"Pop",electronic:"Electronic",ambient:"Ambient",hiphop:"Hip hop",rnb:"R&B / Soul",funk:"Funk / Disco",jazz:"Jazz",blues:"Blues",folk:"Folk / Songwriter",country:"Country / Americana",celtic:"Irish / Celtic",classical:"Classical / Score",reggae:"Reggae / Dub",latin:"Latin / Brazil",world:"African / World"};
const RX = Object.fromEntries(Object.entries({"rock": "\\b(rock|grunge|britpop|shoegaze|psych|psychedelic rock|garage|krautrock|prog|progressive rock|symphonic prog|space rock|stoner rock|post-rock|math rock|aor|boogie rock|glam|jam band|neo-prog|avant-prog|zeuhl|canterbury|madchester|baggy|merseybeat|beat music|freakbeat|mod|power pop|pub rock|paisley underground|rockabilly|rock & roll|surf|heavy psych|post-grunge|anatolian rock|afro-rock|deutschrock|andalusian rock|noise rock|blackgaze|slowcore|rock opera|jangle pop|c86|no wave)\\b", "indie": "\\b(indie|alternative|alt|lo-fi|dream pop|slowcore|twee|jangle|noise pop|bedroom pop|shoegaze|chillwave|hypnagogic|neo-psychedelia|c86|emo|midwest emo|post-punk revival|garage rock revival|riot grrrl|indietronica|ethereal wave)\\b", "punk": "\\b(punk|post-punk|emo|hardcore|post-hardcore|2 tone|ska punk|pop punk|screamo|riot grrrl|powerviolence|grindcore|no wave|coldwave|new wave|art punk|dance-punk|melodic hardcore|cowpunk|psychobilly|mathcore|metalcore|synth punk|garage punk|surf punk|glam punk|emo-pop)\\b", "metal": "\\b(metal|metalcore|doom|sludge|djent|thrash|nwobhm|grindcore|mathcore|powerviolence|black 'n' roll|post-metal|nu metal|speed metal|stoner metal)\\b", "pop": "\\b(pop|europop|k-pop|sophisti-pop|new romantic|synthpop|electropop|dance-pop|girl group|brill building|sunshine pop|traditional pop|adult contemporary|show tunes|soft rock|yacht rock|bubblegum|teen pop|hi-nrg|futurepop|christmas music|musical parody|satire|a cappella)\\b", "electronic": "\\b(electronic|electronica|electro|house|techno|edm|trance|dubstep|drum and bass|jungle|idm|synth|synthpop|garage|uk garage|future garage|trip hop|breakbeat|big beat|uk funky|downtempo|glitch|footwork|juke|ebm|industrial|electro-industrial|wonky|uk bass|deconstructed club|bubblegum bass|vaporwave|witch house|chillstep|bleep|weightless|acid|rave|minimal synth|minimal wave|coldwave|indietronica|folktronica|electroclash|synthwave|darkwave|plunderphonics|mashup|hardcore breaks|purple sound|sequencer|electroacoustic|tape music|musique concrete|balearic|nu-disco|italo-disco|electro-disco|space disco|outsider house|jazzstep|drill and bass|latin electronic|glitch hop|trap \\[edm\\]|electrotango|progressive electronic|berlin school|ambient house|ambient techno|dub techno|turntable music|chillout|microhouse|hard dance|future bass|trancestep|hyperpop|digicore|dariacore|crank wave|slushwave|epic collage|noise)\\b", "ambient": "\\b(ambient|drone|new age|dark ambient|tribal ambient|ambient pop|ambient dub|ambient house|ambient techno|ambient trance|weightless|kirtan|post-minimalism|ethereal wave)\\b", "hiphop": "\\b(hip hop|rap|trap|grime|drill|boom bap|g-funk|cloud rap|horrorcore|dirty south|hip house|disco rap|jazz rap|pop rap|glitch hop|turntablism|drumless|rage)\\b", "rnb": "\\b(r&b|rnb|soul|neo-soul|motown|quiet storm|gospel|rhythm & blues|new jack swing|philly soul|deep soul|smooth soul|pop soul|southern soul|chicago soul|blue eyed soul|country soul|psychedelic soul|spirituals|doo-wop|new orleans r&b)\\b", "funk": "\\b(funk|disco|boogie|p-funk|synth funk|funktronica|jazz-funk|funk rock|funk metal|go-go|nu-disco|electro-disco|space disco|italo-disco)\\b", "jazz": "\\b(jazz|bebop|bop|hard bop|post-bop|swing|big band|third stream|dixieland|stride|fusion|jazz-rock|cool jazz|modal|free jazz|spiritual jazz|ecm|vocal jazz|standards|soul jazz|nu jazz|acid jazz|smooth jazz|chamber jazz|dark jazz|samba-jazz|afro-jazz|ethio-jazz|jazzstep)\\b", "blues": "\\b(blues|punk blues|boogie)\\b", "folk": "\\b(folk|singer/songwriter|singer-songwriter|acoustic|chamber folk|freak folk|avant-folk|liedermacher|american primitivism|folk baroque|close harmony|cowboy|spoken word|poetry|beat poetry|dub poetry|chanson|nouvelle chanson|nueva cancion|hymns|canzone d.autore)\\b", "country": "\\b(country|americana|bluegrass|outlaw|nashville|bakersfield|alt-country|progressive country|gothic country|cowboy|tex-mex|zydeco|cowpunk)\\b", "celtic": "\\b(irish|celtic|scottish|gaelic)\\b", "classical": "\\b(classical|orchestral|baroque music|opera|minimalism|post-minimalism|modern classical|neoclassical|chamber music|film score|serialism|electroacoustic|indeterminacy|television music|kirtan|film soundtrack|spaghetti western)\\b", "reggae": "\\b(reggae|dub|ska|dancehall|rocksteady|ragga|deejay|2 tone|dub poetry|third wave ska|calypso|caribbean)\\b", "latin": "\\b(latin|reggaeton|salsa|bossa nova|samba|samba-rock|mpb|cumbia|tropicalia|brazilian|flamenco|rumba|tango|mambo|son cubano|bolero|guaguanco|merengue|afro-cuban|vanguarda paulista|nueva cancion|mexican|latin rock|latin pop|neoperreo|guajira)\\b", "world": "\\b(afrobeat|afrobeats|afro|highlife|world|mali|ethio|african|amapiano|mande|songhai|tishoumaren|wassoulou|mbalax|juju|apala|kwaito|mbube|nguni|tradi-modern|morna|qawwali|hindustani|rai|arabic|moorish|bulgarian|slack-key|tizita|regional music|chanson|french pop|french hip hop|neue deutsche|francaise|espanola|harte)\\b"}).map(([k,v])=>[k,new RegExp(v)]));
const MOJI = {"Jï¿½jï¿½":"Jùjú","Tropicï¿½lia":"Tropicália","Guaguancï¿½":"Guaguancó","Nouvelle chanson franï¿½aise":"Nouvelle chanson française","Musique concrï¿½te":"Musique concrète","Pop Raï¿½":"Pop Raï","Chanson ï¿½ texte":"Chanson à texte","Nueva canciï¿½n espaï¿½ola":"Nueva canción española","Raï¿½":"Raï","Neue Deutsche Hï¿½rte":"Neue Deutsche Härte","Nueva canciï¿½n latinoamericana":"Nueva canción latinoamericana"};
const VERSION="8.1.0";
const SWAPS=2, DIFFS=2, RANK_MIN=3, SPIN_MIN=80, SPIN_DAYS=28, REG_PLAYS=10, REG_DAYS=3;
const ascii=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const gnorm=g=>ascii(g).toLowerCase().trim();
const RXG=Object.fromEntries(Object.entries(RX).map(([k,r])=>[k,new RegExp(r.source,"g")]));
const FAMK=Object.keys(FAM);
// Weight genre families by position: the first listed genre leads, and within a compound genre the
// head word leads ("Ambient Pop" is pop with an ambient lean; "Country Soul" is soul with a country lean).
function famWeights(genres){const w={};(genres||[]).forEach((g,i)=>{const s=gnorm(g);const pos={};
  for(const k in RXG){const r=RXG[k];r.lastIndex=0;let m,last=-1;while((m=r.exec(s))){last=m.index+m[0].length;if(!m[0].length)r.lastIndex++;}if(last>=0)pos[k]=last;}
  if(pos.rock!=null&&pos.classical!=null)delete pos.classical; // "Rock Opera" is rock
  const ks=Object.keys(pos);if(!ks.length)return;let head=Math.max(...ks.map(k=>pos[k]));let hk=ks.filter(k=>pos[k]===head);
  // scene words lead over a generic head: "Indie Pop", "Indie Folk", "Twee Pop" belong with indie
  if(pos.indie!=null&&INDIE_SCENE.test(s)&&hk.some(k=>["pop","folk","rock","electronic"].includes(k)))hk=["indie"];
  // "Ambient Dub", "Dub Techno" are electronic music, not reggae
  if(hk.includes("reggae")&&(pos.ambient!=null||pos.electronic!=null))hk=[pos.ambient!=null?"ambient":"electronic"];
  const gw=i===0?1:i===1?.6:.4;
  ks.forEach(k=>w[k]=Math.max(w[k]||0,gw*(hk.includes(k)?1:.5)));});return w;}
const INDIE_SCENE=/\b(indie|twee|jangle|lo-fi|dream pop|bedroom pop|noise pop|hypnagogic|chillwave|c86|shoegaze|garage rock revival|post-punk revival|indietronica)\b/;
const tagsFrom=w=>Object.keys(w).sort((a,b)=>w[b]-w[a]||FAMK.indexOf(a)-FAMK.indexOf(b));
const twOf=w=>{const t=Object.values(w).reduce((a,b)=>a+b,0)||1;const o={};for(const k in w)o[k]=w[k]/t;return o;};
function familiesOf(g){const s=gnorm(g);const out=[];for(const k in RX)if(RX[k].test(s))out.push(k);return out;}
const norm=s=>ascii(s).toLowerCase().replace(/&/g," and ").replace(/\b(the|and)\b/g," ").replace(/[^a-z0-9]+/g," ").trim();
const famLabel=k=>FAM[k]||k;
function listJoin(a){a=a.filter(Boolean);return a.length<2?(a[0]||""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];}

// ---------- artist identity: aliases, joint credits, guests ----------
const ALIAS={"prince revolution":"prince","prince new power generation":"prince","bob marley wailers":"bob marley","wailers":"bob marley",
 "tupac":"2pac","tupac shakur":"2pac","makaveli":"2pac","ye":"kanye west","snoop doggy dogg":"snoop dogg","biggie":"notorious b i g","biggie smalls":"notorious b i g",
 "jimi hendrix experience":"jimi hendrix","nick cave bad seeds":"nick cave","tom petty heartbreakers":"tom petty","bruce springsteen e street band":"bruce springsteen",
 "elvis costello attractions":"elvis costello","velvet underground nico":"velvet underground","siouxsie banshees":"siouxsie","bob seger silver bullet band":"bob seger",
 "huey lewis news":"huey lewis","dave brubeck quartet":"dave brubeck","john coltrane quartet":"john coltrane","miles davis quintet":"miles davis","sly family stone":"sly stone",
 "sly stone":"sly stone","florence machine":"florence machine","marina diamonds":"marina","bon iver":"bon iver"};
const canon=s=>{const n=norm(String(s||"").replace(/\s+(feat\.?|featuring|ft\.?|with)\s+.*$/i,""));return ALIAS[n]||n;};
let KNOWN=new Set();
function artistIds(a){const full=canon(a);const ids=new Set([full]);
 const primary=String(a||"").replace(/\s+(feat\.?|featuring|ft\.?|with)\s+.*$/i,"");
 const parts=primary.split(/\s*(?:&|\/|,|\band\b|\bx\b|\bvs\.?)\s*/i).map(canon).filter(p=>p.length>1&&p!==full);
 // a joint credit only counts when each part is itself a known artist (so "Earth, Wind & Fire" isn't split)
 if(parts.length>1&&parts.every(p=>KNOWN.has(p)))parts.forEach(p=>ids.add(p));
 return [...ids];}
const ED=/\b(deluxe|remaster(ed)?|edition|expanded|anniversary|bonus|mono|stereo|version|reissue|special|collector'?s?|legacy|super|live bonus|\d{4} mix)\b/i;
function normAlbum(s){s=ascii(s);s=s.replace(/[\(\[][^\)\]]*[\)\]]/g,m=>ED.test(m)?"":m).replace(/\s[-–:]\s[^-–:]*$/,m=>ED.test(m)?"":m);return norm(s);}
const looseOf=(artist,album)=>canon(artist)+"|"+normAlbum(album);

// ---------- state ----------
const KEY="aotw-v7",CATKEY="aotw-cat-v2",ARTKEY="aotw-art-v1";
const DEF=()=>({v:7,start:{done:false,artists:[],albums:[],genres:[],avoid:[],roam:"balanced",at:null},quiz:{done:false,sliders:{},answers:{},shown:[]},
 imp:{counts:{},genres:{},saved:{},hist:{},sources:[]},avoid:{},heard:{},heardArtists:{},favs:[],albums:[],weeks:{},
 adventure:"balanced",weekOffset:0,service:"spotify",flowTest:"quick",
 ladder:{elo:{},games:{},recent:[],duels:0,draws:0,snap:null},allt:{elo:{},games:{},recent:[],duels:0,draws:0,snap:null},spin:{snooze:{},never:{}},
 stats:{heardUsed:0,diffUsed:0,swapsUsed:0},metrics:{ttfa:null},seenInstallTip:false});
let S;
function loadState(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY)||"null");}catch(e){}
 if(!d)d=migrateV6();S=Object.assign(DEF(),d||{});
 ["start","quiz","imp","ladder","allt","spin","stats","metrics"].forEach(k=>S[k]=Object.assign(DEF()[k],S[k]||{}));}
function migrateV6(){try{const o=JSON.parse(localStorage.getItem("aotw-v6")||"null");if(!o)return null;const d=DEF();
 ["quiz","avoid","heard","heardArtists","favs","adventure","weekOffset","ladder"].forEach(k=>{if(o[k]!=null)d[k]=o[k];});
 d.ladder=Object.assign(DEF().ladder,o.ladder||{},{snap:null});
 const hist=(o.imp&&o.imp.sources||[]).some(s=>s.kind==="history");
 if(o.imp){d.imp.counts=o.imp.counts||{};d.imp.genres=o.imp.genres||{};d.imp.sources=o.imp.sources||[];
  Object.entries(o.imp.artists||{}).forEach(([a,n])=>{if(hist)d.imp.hist[a]={plays:n,days:[]};else d.imp.saved[a]=n;});}
 Object.values(o.weeks||{}).forEach(w=>{const add=(e,extra)=>{if(!e)return;d.albums.push(Object.assign(stripPick(e),{id:uid(),week:w.week,extra,mode:e.mode||"taste",rating:e.rating,note1:e.notes||"",note2:"",ratedAt:e.ratedAt||new Date().toISOString(),finished:!!e.locked,finishedAt:e.lockedAt||null,spin:null}));};
  if(w.main)add(w.main.entry,false);(w.bonus||[]).forEach(e=>add(e,true));if(w.extra)add(w.extra.entry,true);});
 d.start.done=!!(d.quiz.done||d.imp.sources.length||d.favs.length||d.albums.length);
 return d;}catch(e){return null;}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let saveT=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){clearTimeout(saveT);saveT=setTimeout(()=>toast("Couldn't save: this device's storage is full"),50);}}
function stripPick(p){return {key:p.key,loose:p.loose||looseOf(p.artist,p.album),artist:p.artist,album:p.album,year:p.year,genres:p.genres||[],tags:p.tags||[],sp:p.sp||"",am:p.am||"",rt:p.rt||null};}
const keyOf=(artist,album,year)=>norm(artist)+"|"+norm(album)+"|"+(year||"");
// ---------- DOM helpers ----------
const $=id=>document.getElementById(id);
function el(tag,props,kids){const n=document.createElement(tag);if(props)for(const k in props){const v=props[k];if(v==null||v===false)continue;if(k==="class")n.className=v;else if(k==="text")n.textContent=v;else n.setAttribute(k,v===true?"":v);}(kids||[]).forEach(c=>{if(c!=null&&c!==false)n.append(c);});return n;}
function btn(text,cls,fn,extra){const b=el("button",Object.assign({type:"button",class:"btn "+(cls||"")},extra||{}));b.textContent=text;if(fn)b.addEventListener("click",fn);return b;}
function toast(text,gold,action){const t=el("div",{class:"toast"+(gold?" gold":""),role:"status"},[el("span",{text})]);
 if(action){const a=el("button",{type:"button",class:"act",text:action.label});a.addEventListener("click",()=>{action.fn();t.remove();});t.append(a);}
 $("toasts").append(t);setTimeout(()=>{t.classList.add("out");setTimeout(()=>t.remove(),320);},action?5200:2600);}
function busy(b,fn){b.disabled=true;const txt=b.textContent;b.replaceChildren(el("span",{class:"spin"}),document.createTextNode(txt));setTimeout(fn,320);}
function flash(b,text,reset){b.disabled=false;b.classList.add("ok");b.textContent="✓ "+text;setTimeout(()=>{b.classList.remove("ok");b.textContent=reset;},1600);}
function pulse(n){if(!n)return;n.classList.remove("pulse");void n.offsetWidth;n.classList.add("pulse");setTimeout(()=>n.classList.remove("pulse"),800);}
const spotifyURL=p=>"https://open.spotify.com/search/"+encodeURIComponent(p.artist+" "+p.album);
const yr=p=>p.year?" · "+p.year:"";

// ---------- catalogue ----------
let CAT=[],CATSRC="",BYART={},QA=[],QASET=new Set();
function buildCat(rows,label){const seen=new Set();const out=[];
 KNOWN=new Set(rows.map(r=>canon(r[0])).filter(Boolean));QA.forEach(x=>KNOWN.add(canon(x.artist)));
 rows.forEach((r,i)=>{const artist=String(r[0]||"").trim(),album=String(r[1]||"").trim();if(!artist||!album)return;
  const year=parseInt(r[2],10)||null;
  const genres=String(r[3]||"").split(",").map(g=>{g=g.trim();return MOJI[g]||g;}).filter(Boolean);
  const loose=looseOf(artist,album);if(seen.has(loose))return;seen.add(loose);
  const rt=parseFloat(r[6]);
  out.push({key:loose+"|"+(year||""),loose,idx:i,artist,album,year,genres,gl:genres.map(gnorm),...(()=>{const fw=famWeights(genres);return {tags:tagsFrom(fw),tw:twOf(fw)};})(),ids:artistIds(artist),s:norm(artist+" "+album),
   sp:/^https:\/\/open\.spotify\.com\/album\//.test(r[4]||"")?r[4].trim():"",am:/^https:\/\/music\.apple\.com\//.test(r[5]||"")?r[5].trim():"",rt:rt>0&&rt<400?Math.round(rt):null});});
 CAT=out;CATSRC=label;BYART={};CAT.forEach(a=>a.ids.forEach(p=>{(BYART[p]=BYART[p]||[]).push(a);}));}
function rowsFromCSV(text){const rows=parseCSV(text);if(rows.length<2)return null;
 const h=rows[0].map(x=>x.trim().toLowerCase());const ix=(...n)=>h.findIndex(x=>n.some(y=>x===y||x.startsWith(y)));
 const ia=ix("artist"),ib=ix("album"),ig=ix("genre"),iy=ix("year"),isp=ix("spotify"),iam=ix("apple"),irt=ix("runtime","length","duration");
 if(ia<0||ib<0)return null;const g=(r,i)=>i>=0?(r[i]||""):"";
 return rows.slice(1).map(r=>[r[ia],r[ib],g(r,iy),g(r,ig),g(r,isp),g(r,iam),g(r,irt)]);}
async function loadCat(){let c=null;try{c=JSON.parse(localStorage.getItem(CATKEY)||"null");}catch(e){}
 if(c&&Array.isArray(c.rows)&&c.rows.length){buildCat(c.rows,c.label);return;}
 const res=await fetch("catalogue.csv");if(!res.ok)throw new Error("catalogue "+res.status);
 buildCat(rowsFromCSV(await res.text())||[],"Built-in catalogue");}
async function loadQuizArtists(){try{const res=await fetch("quiz-artists.csv");if(!res.ok)throw 0;
 const rows=parseCSV(await res.text());const h=rows[0].map(x=>x.trim().toLowerCase());
 const i=n=>h.indexOf(n);const iI=i("include"),iA=i("artist"),iK=i("known for"),iG=i("group"),iGK=i("group key");
 QA=rows.slice(1).filter(r=>iI<0||/^(y|yes|true|1)$/i.test((r[iI]||"").trim())).map(r=>({artist:(r[iA]||"").trim(),known:(r[iK]||"").trim(),group:(r[iG]||"").trim(),gk:(r[iGK]||"").trim()})).filter(x=>x.artist);}
 catch(e){QA=[];}QASET=new Set(QA.map(x=>canon(x.artist)));}
function artistAlbums(name){return BYART[canon(name)]||[];}
function artistTaste(name,fallback){const fams={},gl={};const albums=artistAlbums(name);
 albums.forEach(a=>{for(const t in a.tw)fams[t]=(fams[t]||0)+a.tw[t];a.gl.forEach(g=>gl[g]=(gl[g]||0)+1);});
 if(!albums.length&&fallback&&FAM[fallback])fams[fallback]=1;
 const tot=Object.values(fams).reduce((s,x)=>s+x,0)||1;for(const k in fams)fams[k]/=tot;
 return {fams,gl,albums};}
const qaFor=name=>QA.find(x=>canon(x.artist)===canon(name))||{artist:name,gk:""};
// ---------- weeks ----------
function isoWeek(d){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y+"-W"+String(w).padStart(2,"0");}
const nowDate=()=>new Date(Date.now()+S.weekOffset*7*864e5);
const curWeek=()=>isoWeek(nowDate());
function mondayOf(wk){const [y,w]=wk.split("-W").map(Number);const j4=new Date(Date.UTC(y,0,4));const d=j4.getUTCDay()||7;const m=new Date(j4);m.setUTCDate(j4.getUTCDate()-d+1+(w-1)*7);return m;}
function weekLabel(wk){const m=mondayOf(wk),s=new Date(m);s.setUTCDate(m.getUTCDate()+6);const f=d=>d.toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"});return "Week "+Number(wk.split("-W")[1])+" · "+f(m)+" – "+f(s);}
const nextWeekKey=wk=>{const m=mondayOf(wk);m.setUTCDate(m.getUTCDate()+7);return isoWeek(new Date(m.getUTCFullYear(),m.getUTCMonth(),m.getUTCDate()));};

// ---------- CSV ----------
function parseCSV(text){const rows=[];let row=[],f="",q=false;text=String(text).replace(/^\uFEFF/,"");
 for(let i=0;i<text.length;i++){const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===","){row.push(f);f="";}
  else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(f);rows.push(row);row=[];f="";}
  else f+=c;}
 if(f!==""||row.length){row.push(f);rows.push(row);}
 return rows.filter(r=>r.some(x=>x.trim()!==""));}

async function readZip(buf){const dv=new DataView(buf);const u8=new Uint8Array(buf);let eocd=-1;
 for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}}
 if(eocd<0)throw new Error("not a ZIP file");
 const n=dv.getUint16(eocd+10,true);let p=dv.getUint32(eocd+16,true);const out=[];const dec=new TextDecoder();
 for(let i=0;i<n;i++){if(dv.getUint32(p,true)!==0x02014b50)break;
  const method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
  const name=dec.decode(u8.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;
  if(!/\.json$/i.test(name)||!/(streaming_?history|yourlibrary|playlist)/i.test(name)||/video/i.test(name))continue;
  const lnl=dv.getUint16(off+26,true),lxl=dv.getUint16(off+28,true);const start=off+30+lnl+lxl;const raw=u8.subarray(start,start+csize);
  let text;
  if(method===0)text=dec.decode(raw);
  else if(method===8){if(typeof DecompressionStream==="undefined")throw new Error("this browser can't unzip files. Unzip it first and choose the JSON files");
   const ds=new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));text=await new Response(ds).text();}
  else continue;
  out.push({name,text});}
 return out;}

// ---------- imports: saved music = taste hint; listening history = real evidence ----------
function emptyImp(kind,label){return {counts:{},genres:{},saved:{},hist:{},tracks:0,kind,label};}
function famsFor(artist,genreList,res,w){let fams=[];
 if(genreList&&genreList.length)genreList.forEach(g=>{const k=gnorm(g);res.genres[k]=(res.genres[k]||0)+w;fams.push(...familiesOf(g));});
 if(!fams.length)artistAlbums(artist).forEach(a=>{fams.push(...a.tags);a.gl.forEach(g=>res.genres[g]=(res.genres[g]||0)+w*0.5);});
 if(fams.length){const share=w/fams.length;fams.forEach(k=>res.counts[k]=(res.counts[k]||0)+share);}}
function importCSV(text,label){const res=emptyImp("saved",label);const rows=parseCSV(text);if(rows.length<2)return res;
 const h=rows[0].map(x=>x.trim().toLowerCase());
 const ia=h.findIndex(x=>["artist name(s)","artist name","artist","artists","artistname"].includes(x));
 const ig=h.findIndex(x=>["genres","artist genres","genre"].includes(x));
 if(ia<0)return res;
 rows.slice(1).forEach(r=>{const primary=(r[ia]||"").split(/\s*[,;]\s*/)[0].trim();if(!primary)return;res.tracks++; // guests ignored
  res.saved[primary]=(res.saved[primary]||0)+1;famsFor(primary,ig>=0&&r[ig]?r[ig].split(",").map(g=>g.trim()):null,res,0.5);});
 return res;}
function importJSON(data,label,res){res=res||emptyImp("history",label);
 const visit=o=>{if(!o||typeof o!=="object")return;
  if(Array.isArray(o)){o.forEach(visit);return;}
  const artist=o.master_metadata_album_artist_name||o.artistName||(typeof o.artist==="string"?o.artist:null);
  if(artist){const ms=o.ms_played!=null?o.ms_played:o.msPlayed;
   if(ms==null){res.tracks++;res.saved[artist]=(res.saved[artist]||0)+1;famsFor(artist,null,res,0.5);if(res.kind==="history"&&!Object.keys(res.hist).length)res.kind="saved";}
   else if(ms>=30000){res.kind="history";res.tracks++;const day=String(o.ts||o.endTime||"").slice(0,10);
    const h=res.hist[artist]=res.hist[artist]||{plays:0,days:[]};h.plays++;if(day&&h.days.length<REG_DAYS+2&&!h.days.includes(day))h.days.push(day);famsFor(artist,null,res,1);}
   return;}
  for(const k in o){const v=o[k];if(v&&typeof v==="object")visit(v);}};
 visit(data);return res;}
async function readImportFiles(files){const arr=[...files];if(!arr.length)return;const results=[];
 for(const f of arr){try{
  if(/\.csv$/i.test(f.name)||f.type.includes("csv"))results.push(importCSV(await f.text(),f.name));
  else if(/\.json$/i.test(f.name))results.push(importJSON(JSON.parse(await f.text()),f.name));
  else if(/\.zip$/i.test(f.name)||f.type.includes("zip")){const parts=await readZip(await f.arrayBuffer());
   if(!parts.length){toast("No Spotify listening files found in "+f.name);continue;}
   const res=emptyImp("history",f.name);parts.forEach(x=>{try{importJSON(JSON.parse(x.text),f.name,res);}catch(e){}});results.push(res);}
  else toast("Skipped "+f.name+": use .csv, .json or .zip");}
  catch(e){toast("Couldn't read "+f.name+(e&&e.message?": "+e.message:""));}}
 results.filter(r=>r.tracks).forEach(applyImport);
 if(results.length&&!results.some(r=>r.tracks))toast("No artists found. CSVs need an 'Artist Name(s)' column.");}
function applyImport(res){const I=S.imp;
 for(const k in res.counts)I.counts[k]=(I.counts[k]||0)+res.counts[k];
 for(const g in res.genres)I.genres[g]=(I.genres[g]||0)+res.genres[g];
 for(const a in res.saved)I.saved[a]=(I.saved[a]||0)+res.saved[a];
 for(const a in res.hist){const h=I.hist[a]=I.hist[a]||{plays:0,days:[]};h.plays+=res.hist[a].plays;res.hist[a].days.forEach(d=>{if(h.days.length<REG_DAYS+2&&!h.days.includes(d))h.days.push(d);});}
 const regular=Object.keys(res.hist).filter(a=>isRegular(I.hist[a])).length;
 I.sources.push({label:res.label,kind:res.kind,tracks:res.tracks,artists:Object.keys(res.kind==="history"?res.hist:res.saved).length,regular,at:new Date().toISOString()});
 refreshPick();recompute();save();renderAll();
 toast(res.kind==="history"?`Loaded ${res.tracks.toLocaleString()} plays. ${regular} artist${regular===1?"":"s"} you play regularly won't be suggested.`:`Loaded ${res.tracks.toLocaleString()} saved tracks as a taste hint.`);}
function clearImports(){S.imp=DEF().imp;refreshPick();recompute();save();renderAll();toast("Imports cleared");}
const isRegular=h=>!!h&&h.plays>=REG_PLAYS&&(h.days.length?h.days.length>=REG_DAYS:h.plays>=REG_PLAYS*2);
function refreshPick(){const w=S.weeks[curWeek()];if(w&&w.cur&&!entryFor(w.cur)&&!w.swaps&&!w.diffs&&!w.prev.length){w.cur=null;}}

// ---------- taste profile ----------
const SLIDERS=[["rock","Rock",["rock"]],["indie","Indie & alternative",["indie"]],["heavy","Punk & metal",["punk","metal"]],["pop","Pop",["pop"]],["electronic","Electronic & dance",["electronic"]],["hiphop","Hip hop & rap",["hiphop"]],["soul","R&B, soul & funk",["rnb","funk"]],["jazz","Jazz & blues",["jazz","blues"]],["folk","folk & country",["folk","country","celtic"]],["world","Reggae, Latin & world",["reggae","latin","world"]],["calm","Classical & ambient",["classical","ambient"]]];
const SLV=["Never","Rarely","Sometimes","Often","Love it"];
const GK2SL={};SLIDERS.forEach(([id,,f])=>f.forEach(k=>GK2SL[k]=id));
const lower1=s=>s.replace(/^[A-Z][a-z]/,m=>m.toLowerCase());
const normVec=v=>{const t=Object.values(v).reduce((s,x)=>s+Math.max(0,x),0);const o={};if(t)for(const k in v)o[k]=Math.max(0,v[k])/t;return o;};
function avoidFams(){const s=new Set();(S.start.avoid||[]).forEach(id=>{const x=SLIDERS.find(y=>y[0]===id);if(x)x[2].forEach(f=>s.add(f));});
 if(S.quiz.done)SLIDERS.forEach(([id,,f])=>{if(+(S.quiz.sliders[id]??2)===0)f.forEach(k=>s.add(k));});return s;}
function startVec(){const st=S.start;if(!st.done)return {};
 // genres you chose lead (60%); the artists you picked share the rest evenly, so no single artist defines everything
 const g={},a={};st.genres.forEach(id=>{const s=SLIDERS.find(x=>x[0]===id);if(s)s[2].forEach(f=>g[f]=(g[f]||0)+1/s[2].length);});
 st.artists.forEach(n=>{const t=artistTaste(n,qaFor(n).gk);for(const k in t.fams)a[k]=(a[k]||0)+t.fams[k]/st.artists.length;});
 const G=normVec(g),A=normVec(a),hg=Object.keys(G).length,ha=Object.keys(A).length;const wg=hg&&ha?.6:hg?1:0,wa=hg&&ha?.4:ha?1:0;
 const v={};for(const k in G)v[k]=(v[k]||0)+G[k]*wg;for(const k in A)v[k]=(v[k]||0)+A[k]*wa;return v;}
function quizVec(){const v={};if(!S.quiz.done)return v;
 SLIDERS.forEach(([id,,fams])=>{const val=+(S.quiz.sliders[id]??2);fams.forEach(f=>v[f]=(v[f]||0)+val*val/fams.length);});
 const tot=Object.values(v).reduce((a,b)=>a+b,0)||1;for(const k in v)v[k]=v[k]/tot*4;
 for(const [name,ans] of Object.entries(S.quiz.answers)){const w={love:1.6,like:0.8,aware:0.25,nope:-0.6}[ans];if(!w)continue;
  const t=artistTaste(name,qaFor(name).gk);for(const k in t.fams)v[k]=(v[k]||0)+w*t.fams[k];}
 return normVec(v);}
function favVec(){const v={};S.favs.forEach(f=>(f.tags||[]).forEach(t=>v[t]=(v[t]||0)+1/f.tags.length));return normVec(v);}
let PV=null,GW=null,PVF=null;
function recompute(){learn();
 const parts=[startVec(),quizVec(),normVec(S.imp.counts),favVec()].filter(v=>Object.keys(v).length);
 const base={};parts.forEach(p=>{for(const k in p)base[k]=(base[k]||0)+p[k]/parts.length;});
 PV={};for(const k in FAM)PV[k]=Math.max(0,(base[k]||0)+(parts.length?(S.learned[k]||0):0));
 PVF={};for(const k in PV)PVF[k]=Math.sqrt(PV[k]);
 const g={};const add=(k,x)=>{g[k]=(g[k]||0)+x;};
 const imax=Math.max(1,...Object.values(S.imp.genres));Object.entries(S.imp.genres).forEach(([k,x])=>add(k,x/imax));
 likedArtists().forEach(({name,w})=>{const t=artistTaste(name);for(const k in t.gl)add(k,w*.5*Math.min(1,t.gl[k]/2));});
 S.favs.forEach(f=>(f.gl||(f.genres||[]).map(gnorm)).forEach(k=>add(k,.5)));
 S.albums.forEach(e=>{if(e.rating>=75){const gs=e.genres||[];gs.forEach(x=>add(gnorm(x),Math.min(.3,.3*(e.rating-60)/40)/Math.max(1,gs.length)));}});
 Object.values(S.heard).forEach(h=>{if(h.stars>=4)(h.genres||[]).forEach(x=>add(gnorm(x),.15*(h.stars-3)));});
 const gm=Math.max(2.5,...Object.values(g));GW={};Object.entries(g).sort((a,b)=>b[1]-a[1]).slice(0,120).forEach(([k,x])=>GW[k]=x/gm);}
function learn(){const L={};const add=(tags,d,genres)=>{const w=genres&&genres.length?twOf(famWeights(genres)):null;if(w&&Object.keys(w).length){for(const t in w)L[t]=(L[t]||0)+d*w[t];return;}if(!tags||!tags.length)return;tags.forEach(t=>L[t]=(L[t]||0)+d/tags.length);};
 S.albums.forEach(p=>{if(p.rating!=null)add(p.tags,(p.rating-50)/50*0.05,p.genres);if(p.spin)add(p.tags,{better:.03,held:.01,faded:-.03}[p.spin.verdict]||0,p.genres);});
 Object.values(S.heard).forEach(h=>{if(h.stars)add(h.tags,(h.stars-3)/2*0.04,h.genres);});
 S.learned=L;}
function hasTaste(){if(!PV)recompute();return Object.values(PV).some(x=>x>0);}
// who you like (shapes taste AND is never suggested)
function likedArtists(){const m=new Map();const put=(name,w,src)=>{const k=canon(name);if(!m.has(k)||m.get(k).w<w)m.set(k,{name,w,src});};
 S.start.artists.forEach(a=>put(a,1.2,"start"));
 Object.entries(S.quiz.answers).forEach(([a,ans])=>{if(ans==="love")put(a,1.2,"quiz");else if(ans==="like")put(a,.6,"quiz");});
 S.favs.forEach(f=>put(f.artist,.5,"fav"));
 return [...m.values()];}
function regularArtists(){return Object.entries(S.imp.hist).filter(([,h])=>isRegular(h)).map(([a])=>a);}
// Exclusions: only what you've told us, or clearly play. Recognising a name or a guest credit doesn't count.
function blockedIds(){const s=new Set();const add=n=>artistIds(n).forEach(x=>s.add(x));
 likedArtists().forEach(a=>add(a.name));Object.keys(S.avoid).forEach(add); // "I've heard this" excludes only that album (via usedLoose), never the artist
 Object.entries(S.quiz.answers).forEach(([a,ans])=>{if(ans==="nope")add(a);});regularArtists().forEach(add);return s;}
function usedLoose(){const u=new Set();S.albums.forEach(e=>u.add(e.loose));Object.values(S.heard).forEach(h=>u.add(looseOf(h.artist,h.album)));S.favs.forEach(f=>u.add(looseOf(f.artist,f.album)));
 const w=S.weeks[curWeek()];if(w){(w.prev||[]).forEach(p=>u.add(p.loose));if(w.cur)u.add(w.cur.loose);}return u;}

// ---------- matching ----------
function albumVec(a){return a.tw||{};}
function cos(a,b){let d=0,na=0,nb=0;for(const k in FAM){const x=a[k]||0,y=b[k]||0;d+=x*y;na+=x*x;nb+=y*y;}return na&&nb?d/Math.sqrt(na*nb):0;}
function subMatch(a){if(!a.gl.length)return 0;let s=0;a.gl.forEach(g=>{s+=GW[g]||0;});return Math.min(1,s/a.gl.length*1.5);}
const similarity=a=>0.65*cos(PVF,albumVec(a))+0.35*subMatch(a);
function pool(){if(!PV)recompute();const used=usedLoose(),blocked=blockedIds();
 return CAT.filter(a=>!used.has(a.loose)&&!a.ids.some(p=>blocked.has(p))).map(a=>({a,sim:similarity(a)}));}
const WIDTH={comfortable:25,balanced:60,adventurous:120},SPREAD={comfortable:1,balanced:.7,adventurous:.5};
// chance that a weekly pick steps into a neighbouring genre (always labelled as such)
const EXPLORE={comfortable:.08,balanced:.15,adventurous:.28};
const NEAR={rock:["blues","folk","punk","metal"],indie:["electronic","folk","punk","pop"],punk:["rock","indie","metal"],metal:["rock","punk"],
 pop:["rnb","electronic","funk","indie"],electronic:["ambient","indie","hiphop","funk"],ambient:["electronic","classical","folk"],
 hiphop:["rnb","funk","jazz","electronic"],rnb:["funk","hiphop","jazz","pop"],funk:["rnb","jazz","latin","hiphop"],
 jazz:["blues","funk","latin","classical"],blues:["rock","jazz","country","rnb"],folk:["country","celtic","indie","blues"],
 country:["folk","blues","rock"],celtic:["folk","country"],classical:["ambient","jazz"],reggae:["world","latin","hiphop"],
 latin:["world","jazz","reggae","funk"],world:["latin","reggae","jazz","folk"]};
function wpick(arr,wf){const tot=arr.reduce((s,x)=>s+wf(x),0);let r=Math.random()*tot;for(const x of arr){r-=wf(x);if(r<=0)return x;}return arr[arr.length-1];}
function weekShown(){const w=S.weeks[curWeek()];return w?(w.prev||[]).concat(w.cur?[w.cur]:[]):[];}
function draw(mode){const AV=avoidFams();const c=pool().filter(x=>!AV.has(x.a.tags[0]));if(!c.length)return null;const shown=weekShown();let pick,lane=null;
 if(mode==="taste"){
  const recent=S.albums.slice(-4);const laneOf=e=>e.lane||(e.tags||[])[0];
  const pen=k=>Math.pow(.3,shown.filter(o=>laneOf(o)===k).length)*Math.pow(.55,recent.filter(e=>laneOf(e)===k).length);
  const prim=(x,k)=>x.a.tags[0]===k;
  const tasteLanes=FAMK.filter(k=>!AV.has(k)&&PV[k]>0.04);
  // occasionally step next door: a neighbouring genre you don't yet listen to much
  const near=[];tasteLanes.filter(k=>PV[k]>=.07).forEach(k=>(NEAR[k]||[]).forEach(n=>{if(!AV.has(n)&&PV[n]<.06&&!near.some(z=>z.k===n))near.push({k:n,from:k});}));
  const nearOK=near.filter(z=>c.filter(x=>prim(x,z.k)).length>=6);
  if(nearOK.length&&Math.random()<(EXPLORE[S.adventure]??.15)){const z=wpick(nearOK,z=>PV[z.from]*pen(z.k)+.001);
   const fromW=t=>tasteLanes.reduce((s,k)=>s+(x=>x)(PV[k]*((t.tw||{})[k]||0)),0);
   const N=CAT.length||1;const access=x=>Math.pow(1-x.a.idx/N,1.5)+(x.a.ids.some(i=>QASET.has(i))?.5:0);
   const cand=c.filter(x=>prim(x,z.k)).map(x=>Object.assign(x,{score:x.sim+fromW(x.a)*2+access(x)*.6})).sort((x,y)=>y.score-x.score).slice(0,25);
   pick=wpick(cand,x=>x.score*x.score+.001);lane=z.k;
   const p=Object.assign(stripPick(pick.a),{lane,mode,explore:true,from:z.from,sim:+pick.sim.toFixed(2)});
   p.why={text:`A step outside your usual: ${famLabel(z.k)} sits next to ${famLabel(z.from)}, which your taste leans towards.`+knowClause(p),anc:null};return p;}
  const lanes=tasteLanes.map(k=>({k,w:Math.pow(PV[k],SPREAD[S.adventure]||.7)*pen(k)})).filter(l=>c.some(x=>prim(x,l.k)));
  if(lanes.length)lane=wpick(lanes,l=>l.w).k;
  // thin pool: widen the genre match, never the exclusions
  let cand=lane?c.filter(x=>prim(x,lane)):[];
  if(cand.length<12&&lane)cand=c.filter(x=>(x.a.tw[lane]||0)>=.3);
  if(cand.length<12){cand=c.filter(x=>tasteLanes.includes(x.a.tags[0]));lane=null;}
  if(cand.length<12){cand=c;lane=null;}
  // spread across sub-genres: this week's picks count fully, recent albums partly
  const shownG=shown.map(o=>new Set((o.genres||[]).map(gnorm)));const recentG=recent.map(e=>new Set((e.genres||[]).map(gnorm)));
  const aware=new Set(Object.entries(S.quiz.answers).filter(([,v])=>v==="aware").map(([a])=>canon(a)));
  // an anchor (a rating, favourite or artist) that drove a recent pick sits out for a while
  const recentAnc=new Set(S.albums.slice(-6).map(e=>e.anc).concat(shown.map(o=>o.anc||(o.why&&o.why.anc))).filter(Boolean));
  const ancG=new Set(anchors().filter(a=>!recentAnc.has(a.id)).flatMap(a=>a.gl).filter(g=>!BROAD.has(g)));
  cand.forEach(x=>{const ov=shownG.filter(g=>x.a.gl.some(z=>g.has(z))).length;const ro=recentG.filter(g=>x.a.gl.some(z=>g.has(z)&&!BROAD.has(z))).length;
   x.score=x.sim*Math.pow(.55,ov)*Math.pow(.75,ro)*(x.a.ids.some(i=>aware.has(i))?1.3:1)*(x.a.gl.some(g=>ancG.has(g))?1.25:1);});
  cand.sort((x,y)=>y.score-x.score);pick=wpick(cand.slice(0,WIDTH[S.adventure]||60),x=>x.score*x.score+.001);
  if(!lane)lane=pick.a.tags[0]||null;}
 else{ // an accessible way into a genre you rarely listen to
  const ranked=Object.keys(FAM).sort((a,b)=>PV[a]-PV[b]);const top=ranked.slice(-2);
  const low=ranked.filter(k=>!AV.has(k)).slice(0,Math.ceil(ranked.length/2)).filter(k=>!shown.some(o=>o.lane===k));
  const N=CAT.length||1;const access=x=>Math.pow(1-x.a.idx/N,1.5)+(x.a.ids.some(i=>QASET.has(i))?.6:0)+.02;
  const lanesOK=low.filter(k=>c.some(x=>x.a.tags[0]===k&&!x.a.tags.some(t=>top.includes(t))));
  if(lanesOK.length){lane=lanesOK[Math.floor(Math.random()*lanesOK.length)];
   const cand=c.filter(x=>x.a.tags[0]===lane&&!x.a.tags.some(t=>top.includes(t))).sort((x,y)=>access(y)-access(x)).slice(0,30);
   pick=wpick(cand,x=>access(x)*access(x));}
  else{const far=c.sort((x,y)=>x.sim-y.sim).slice(0,200).sort((x,y)=>access(y)-access(x)).slice(0,40);pick=wpick(far,access);lane=pick.a.tags[0]||null;}}
 const a=pick.a;const p=Object.assign(stripPick(a),{lane,mode,sim:+pick.sim.toFixed(2)});
 p.why=mode==="taste"?tasteReason(p,shown.map(o=>o.why&&o.why.anc).concat(S.albums.slice(-6).map(e=>e.anc)).filter(Boolean)):diffReason(p);return p;}

// ---------- "Why this pick?" — the signal that actually drove the choice ----------
const BROAD=new Set(["pop","rock","pop rock","alternative rock","indie rock","electronic","hip hop","singer-songwriter","singer/songwriter","soul","jazz","folk","country","r&b","contemporary r&b","dance-pop","adult contemporary","soft rock","hard rock","art rock","indie pop","alternative","experimental","blues","funk","psychedelic rock"]);
function anchors(){const out=[];
 S.favs.forEach(f=>out.push({id:"f:"+f.loose,text:`${f.album} by ${f.artist} is one of your favourites`,gl:f.gl||(f.genres||[]).map(gnorm),w:1.6}));
 S.start.artists.forEach(a=>{const t=artistTaste(a);out.push({id:"s:"+a,text:`you told us you love ${a}`,gl:Object.keys(t.gl),w:1.5,artist:true});});
 Object.entries(S.quiz.answers).forEach(([a,ans])=>{if(ans!=="love"&&ans!=="like")return;const t=artistTaste(a);out.push({id:"q:"+a,text:`you told us you ${ans} ${a}`,gl:Object.keys(t.gl),w:ans==="love"?1.4:1.1,artist:true});});
 S.albums.filter(e=>e.rating>=75).forEach(e=>out.push({id:"r:"+e.loose,text:`you gave ${e.album} by ${e.artist} ${e.rating}/100`,gl:(e.genres||[]).map(gnorm),w:1+e.rating/100}));
 Object.values(S.heard).forEach(h=>{if(h.stars>=4)out.push({id:"h:"+h.album,text:`you rated ${h.album} by ${h.artist} ${h.stars}/5`,gl:(h.genres||[]).map(gnorm),w:h.stars===5?1.4:1.1});});
 regularArtists().slice(0,40).forEach(a=>{const t=artistTaste(a);out.push({id:"i:"+a,text:`${a} is one of the artists you play most`,gl:Object.keys(t.gl),w:1.2,artist:true});});
 Object.entries(S.imp.saved).sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([a])=>{const t=artistTaste(a);out.push({id:"v:"+a,text:`${a} appears in the music you've saved`,gl:Object.keys(t.gl),w:.8,artist:true});});
 return out;}
function tasteReason(p,usedIds){const used={};usedIds.forEach(x=>used[x]=(used[x]||0)+1);let best=null,bs=0;
 const specific=(p.genres||[]).filter(g=>!BROAD.has(gnorm(g)));
 anchors().forEach(a=>{const shared=specific.filter(g=>a.gl.includes(gnorm(g)));if(!shared.length)return;const s=shared.length*a.w*Math.pow(.2,used[a.id]||0);if(s>bs){bs=s;best={a,shared};}});
 let text,anc=null;
 if(best){const g=listJoin(best.shared.slice(0,2));text=best.a.artist?`Because ${best.a.text}, and this is ${g} too.`:`Because ${best.a.text}. Both are ${g}.`;anc=best.a.id;}
 else text=laneReason(p.lane);
 return {text:text+knowClause(p),anc};}
function laneReason(k){if(!k)return "Matched to your overall taste.";const sl=GK2SL[k];const s=SLIDERS.find(x=>x[0]===sl);const label=s?lower1(s[1]):famLabel(k);
 if(S.start.genres.includes(sl))return `Because you picked ${label} as a favourite genre.`;
 const v=S.quiz.done?+(S.quiz.sliders[sl]??2):0;if(v>=3)return `Because you said you ${v===4?"love":"often listen to"} ${label}.`;
 const fan=likedArtists().find(a=>{const f=artistTaste(a.name,qaFor(a.name).gk).fams;return Object.keys(f).sort((x,y)=>f[y]-f[x])[0]===k;});
 if(fan)return `From ${famLabel(k)}, the area ${fan.name} sits in.`;
 const tot=Object.values(S.imp.counts).reduce((a,b)=>a+b,0);if(tot&&(S.imp.counts[k]||0)/tot>.08)return `Because ${famLabel(k)} features strongly in the music you imported.`;
 const r=S.albums.filter(e=>e.finished&&e.rating>=70&&(e.genres&&e.genres.length?tagsFrom(famWeights(e.genres))[0]:(e.tags||[])[0])===k).sort((a,b)=>b.rating-a.rating)[0];
 if(r)return `Because you gave ${r.album} by ${r.artist} ${r.rating}/100, and this is ${famLabel(k)} too.`;
 const hd=Object.values(S.heard).find(h=>h.stars>=4&&(h.genres&&h.genres.length?tagsFrom(famWeights(h.genres))[0]:(h.tags||[])[0])===k);
 if(hd)return `Because you rated ${hd.album} by ${hd.artist} ${hd.stars}/5, and this is ${famLabel(k)} too.`;
 return `From ${famLabel(k)}, which your taste profile leans towards.`;}
function diffReason(p){return {text:`Something different: A friendly way into ${famLabel(p.lane)}, which you rarely listen to.`+knowClause(p),anc:null};}
function knowClause(p){const ans=Object.entries(S.quiz.answers).find(([a])=>canon(a)===canon(p.artist));const v=ans&&ans[1];
 return v==="aware"?` You said you know ${p.artist} but haven't explored them, so this is a good place to start.`:v==="unknown"?` You said you don't really know ${p.artist}.`:"";}

// ---------- progress (quiet): momentum up front, points/levels/badges tucked into Settings ----------
const DAY=864e5;
function inLast(days){const now=nowDate().getTime();return S.albums.filter(e=>e.rating!=null&&now-new Date(e.finishedAt||e.ratedAt).getTime()<=days*DAY);}
function momentumText(){const n=inLast(28).length;const tot=S.albums.filter(e=>e.rating!=null).length;
 if(!tot)return "Your first album is waiting";return `${n} album${n===1?"":"s"} in the last 4 weeks`;}
function basePts(e){if(e.rating==null)return 0;let p=10;const n=(e.note1||"").trim().length;if(n>=20)p+=5;if(n>=150)p+=5;if((e.note2||"").trim().length>=20)p+=5;if(e.finished)p+=5;return p;}
function tally(){const list=S.albums.filter(e=>e.rating!=null);const r=list.map(e=>e.rating);
 const times=list.map(e=>new Date(e.finishedAt||e.ratedAt).getTime()).sort((a,b)=>a-b);let win=0;for(let i=0;i<times.length;i++){let j=i;while(j<times.length&&times[j]-times[i]<=28*DAY)j++;win=Math.max(win,j-i);}
 const fin=list.filter(e=>e.finished);
 return {pts:list.reduce((s,e)=>s+basePts(e),0),list,n:fin.length,win,weeks:new Set(list.map(e=>e.week)).size,
  notes20:list.filter(e=>(e.note1||"").trim().length>=20).length,notes150:list.filter(e=>(e.note1||"").trim().length>=150).length,
  second:list.filter(e=>(e.note2||"").trim().length>=20).length,diff:fin.filter(e=>e.mode==="diff").length,extra:fin.filter(e=>e.extra).length,
  fams:new Set(list.flatMap(e=>e.tags||[])).size,decades:new Set(list.filter(e=>e.year).map(e=>Math.floor(e.year/10))).size,
  max:r.length?Math.max(...r):null,min:r.length?Math.min(...r):null,avg:r.length?r.reduce((a,b)=>a+b,0)/r.length:null,
  pre1960:list.some(e=>e.year&&e.year<1960),post2020:list.some(e=>e.year&&e.year>=2020),fifty:list.some(e=>e.rating===50),
  words:list.reduce((s,e)=>s+((e.note1||"")+" "+(e.note2||"")).trim().split(/\s+/).filter(Boolean).length,0),
  spins:list.filter(e=>e.spin).length,tier:rankTier()};}
const LEVEL_NAMES=["Casual Listener","Radio Dialler","Shuffle Player","Side A Listener","Liner Note Reader","Crate Digger","Record Fair Regular","B-Side Hunter","Deep Cut Finder","Selector","Mixtape Maker","Gatefold Collector","Listening Party Host","Session Player","Tastemaker","Scene Reporter","Fanzine Editor","Late-Night DJ","Album Club Chair","Curator","Sleeve Note Writer","Remaster Engineer","Box Set Owner","Import Bin Raider","Connoisseur","Archivist","Producer's Ear","Studio Insider","Critic's Pick","Oracle","Hall of Famer","Golden Ear","Platinum Ear","Discographer","Sound Historian","Canon Keeper","Grand Selector","Legend of the Racks","Musical Sage","Album of the Week Immortal"];
const LEVELS=LEVEL_NAMES.map((n,i)=>[i===0?0:Math.round((6*i*i+24*i)/10)*10,n]);
function levelOf(pts){let i=0;LEVELS.forEach((l,j)=>{if(pts>=l[0])i=j;});return i;}
const BADGES=[];function B(group,id,ico,name,desc,test){BADGES.push({group,id,ico,name,desc,test});}
[[1,"🎧","First spin"],[3,"💿","Hat-trick"],[5,"📀","Five deep"],[10,"🔟","Double figures"],[15,"📻","Regular"],[20,"🗂️","Collector"],[25,"🎚️","Quarter century"],[30,"📼","Thirty"],[40,"🎛️","Forty strong"],[50,"🏛️","Archivist"],[75,"🧱","Wall of sound"],[100,"💯","Centurion"],[150,"📚","Library"],[200,"🗄️","The stacks"],[250,"🏟️","Stadium filler"],[300,"🌌","Deep space"],[400,"🗿","Monument"],[500,"👑","Five hundred club"]].forEach(([n,i,nm])=>B("Albums finished","n"+n,i,nm,`Finish ${n} album${n>1?"s":""}`,t=>t.n>=n));
[[1,"✏️","First words"],[5,"📝","Diarist"],[10,"🗞️","Columnist"],[25,"📰","Reviewer"],[50,"🖋️","Critic"],[100,"🏆","Pulitzer pending"]].forEach(([n,i,nm])=>B("Writing","w"+n,i,nm,`Write a first impression on ${n} album${n>1?"s":""}`,t=>t.notes20>=n));
[[1,"✒️","Liner notes"],[5,"📓","Long reads"],[10,"📖","Essayist"],[25,"📜","Longform"],[50,"🧾","Magnum opus"]].forEach(([n,i,nm])=>B("Writing","l"+n,i,nm,`Write 150+ characters on ${n} album${n>1?"s":""}`,t=>t.notes150>=n));
[[1,"🔁","Second thoughts"],[5,"🪞","Reconsidered"],[25,"🧠","Slow burner"]].forEach(([n,i,nm])=>B("Writing","s2"+n,i,nm,`Add a second-listen note to ${n} album${n>1?"s":""}`,t=>t.second>=n));
[[1000,"🔤","A thousand words"],[10000,"📚","Ten thousand words"]].forEach(([n,i,nm])=>B("Writing","words"+n,i,nm,`Write ${n.toLocaleString()} words in total`,t=>t.words>=n));
[[1,"🧭","Explorer"],[5,"🌍","Globetrotter"],[10,"🛰️","Far out"],[25,"🚀","Outer limits"],[50,"🪐","New worlds"]].forEach(([n,i,nm])=>B("Something different","d"+n,i,nm,`Finish ${n} “something different” pick${n>1?"s":""}`,t=>t.diff>=n));
[[1,"➕","Encore"],[5,"🔂","One more"],[10,"🎟️","Season ticket"],[25,"🌙","All-nighter"],[50,"♾️","Insatiable"],[100,"🌀","Bottomless crate"]].forEach(([n,i,nm])=>B("Listening to another","x"+n,i,nm,`Finish ${n} extra album${n>1?"s":""} after your weekly one`,t=>t.extra>=n));
B("Momentum","m4","🔥","Month of music","4 albums within 4 weeks",t=>t.win>=4);B("Momentum","m8","⚡","Deep dive","8 albums within 4 weeks",t=>t.win>=8);
[[4,"✨","Settling in"],[12,"🌦️","A season of albums"],[26,"🌗","Half a year"],[52,"🌍","Full orbit"]].forEach(([n,i,nm])=>B("Momentum","wk"+n,i,nm,`Listen in ${n} different weeks (they don't need to be in a row)`,t=>t.weeks>=n));
[[3,"🎨","Mixed palette"],[6,"🌈","Genre hopper"],[10,"🗺️","Cartographer"],[14,"🧬","Omnivore"],[19,"🌐","Everything, everywhere"]].forEach(([n,i,nm])=>B("Range","f"+n,i,nm,`Rate albums from ${n} genre groups`,t=>t.fams>=n));
[[3,"⏳","Time traveller"],[5,"🕰️","Through the decades"],[7,"🏺","Living history"]].forEach(([n,i,nm])=>B("Range","dec"+n,i,nm,`Rate albums from ${n} decades`,t=>t.decades>=n));
B("Range","pre60","🎷","Old soul","Rate an album from before 1960",t=>t.pre1960);B("Range","post20","🆕","Fresh pressing","Rate an album from 2020 or later",t=>t.post2020);
B("Verdicts","love","💛","Love at first listen","Score an album 90+",t=>t.max>=90);B("Verdicts","perfect","🌟","Perfect score","Score an album 100",t=>t.max===100);
B("Verdicts","honest","🪨","Tough crowd","Score an album 30 or less",t=>t.min!=null&&t.min<=30);B("Verdicts","brutal","🧊","Ice cold","Score an album 10 or less",t=>t.min!=null&&t.min<=10);
B("Verdicts","fence","⚖️","Fence sitter","Score an album exactly 50",t=>t.fifty);B("Verdicts","good","🥂","Good taste","Average 70+ across 10 albums",t=>t.list.length>=10&&t.avg>=70);
B("Discovery","start","🧩","Off the mark","Pick your starting artists or genres",()=>S.start.done);B("Discovery","quiz","🎛️","Fine-tuned","Complete Refine my taste",()=>S.quiz.done);
B("Discovery","heard","👂","Been there","Use “I've heard this”",()=>S.stats.heardUsed>0);B("Discovery","import","📥","Data driven","Import from Spotify",()=>S.imp.sources.length>0);
B("Discovery","fav5","❤️","Hall of favourites","Add 5 favourite albums",()=>S.favs.length>=5);B("Discovery","fav20","💞","Desert island","Add 20 favourite albums",()=>S.favs.length>=20);
[[1,"🔄","Second spin"],[5,"📀","Repeat listener"],[25,"💿","Heavy rotation"]].forEach(([n,i,nm])=>B("Second Spin","sp"+n,i,nm,`Answer ${n} Second Spin${n>1?"s":""}`,t=>t.spins>=n));
[[1,"🥊","First bout"],[25,"🏅","Contender"],[100,"🏆","Champion"],[250,"🥇","Undisputed"],[500,"🎖️","Commissioner"]].forEach(([n,i,nm])=>B("Ranking","duel"+n,i,nm,`Settle ${n} head-to-head${n>1?"s":""}`,()=>S.ladder.duels>=n));
[[10,"🔝","Top 10"],[25,"📶","Top 25"],[50,"📈","Top 50"],[100,"🏔️","Top 100"]].forEach(([n,i,nm])=>B("Ranking","tier"+n,i,nm,`Rank ${n} albums`,t=>t.tier>=n));
function earned(t){return BADGES.filter(b=>{try{return b.test(t);}catch(e){return false;}}).map(b=>b.id);}
// ---------- album covers: MusicBrainz → Cover Art Archive → Apple → Deezer → gradient ----------
let ART={};try{ART=JSON.parse(localStorage.getItem(ARTKEY)||"{}");}catch(e){ART={};}
const artPending=new Map();let mbChain=Promise.resolve(),jsonpN=0;
function saveArt(){try{localStorage.setItem(ARTKEY,JSON.stringify(ART));}catch(e){ART={};}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function mbQueue(fn){const p=mbChain.then(fn);mbChain=p.catch(()=>{}).then(()=>sleep(1100));return p;}
function jsonp(url,timeout){return new Promise((res,rej)=>{const cb="__aotw"+(++jsonpN);const s=document.createElement("script");
 const t=setTimeout(()=>{clean();rej(new Error("timeout"));},timeout||8000);
 function clean(){clearTimeout(t);delete window[cb];s.remove();}
 window[cb]=d=>{clean();res(d);};s.onerror=()=>{clean();rej(new Error("jsonp"));};
 s.src=url+(url.includes("?")?"&":"?")+"callback="+cb;document.head.append(s);});}
function probe(url){return new Promise(res=>{const i=new Image();const t=setTimeout(()=>res(false),9000);i.onload=()=>{clearTimeout(t);res(i.naturalWidth>1);};i.onerror=()=>{clearTimeout(t);res(false);};i.src=url;});}
const lucQ=s=>String(s).replace(/[+\-&|!(){}\[\]^"~*?:\\\/]/g," ");
async function viaMB(p){const q=`releasegroup:"${lucQ(p.album)}" AND artist:"${lucQ(p.artist)}"`;
 const d=await mbQueue(()=>fetch("https://musicbrainz.org/ws/2/release-group/?fmt=json&limit=5&query="+encodeURIComponent(q)).then(r=>r.ok?r.json():null));
 const rg=(d&&d["release-groups"]||[]).find(x=>(x.score||0)>=85);if(!rg)return null;
 const url=`https://coverartarchive.org/release-group/${rg.id}/front-250`;return (await probe(url))?url:null;}
async function viaApple(p){const d=await jsonp("https://itunes.apple.com/search?entity=album&limit=8&term="+encodeURIComponent(p.artist+" "+p.album));
 const a=norm(p.artist),b=norm(p.album);
 const hit=(d&&d.results||[]).find(r=>norm(r.artistName).includes(a.split(" ")[0])&&(norm(r.collectionName).startsWith(b)||b.startsWith(norm(r.collectionName))));
 return hit&&hit.artworkUrl100?hit.artworkUrl100.replace(/100x100bb/,"600x600bb"):null;}
async function viaDeezer(p){const d=await jsonp("https://api.deezer.com/search/album?output=jsonp&limit=8&q="+encodeURIComponent(`artist:"${p.artist}" album:"${p.album}"`));
 const a=norm(p.artist),b=norm(p.album);
 const hit=(d&&d.data||[]).find(r=>r.artist&&norm(r.artist.name).includes(a.split(" ")[0])&&norm(r.title).startsWith(b.slice(0,12)));
 return hit?(hit.cover_xl||hit.cover_big):null;}
function coverURL(p){const k=keyOf(p.artist,p.album,"");if(k in ART)return Promise.resolve(ART[k]);
 if(artPending.has(k))return artPending.get(k);
 const job=(async()=>{for(const f of [viaMB,viaApple,viaDeezer]){try{const u=await f(p);if(u)return u;}catch(e){}}return "";})()
  .then(u=>{if(u||navigator.onLine!==false){ART[k]=u;saveArt();}artPending.delete(k);return u;});
 artPending.set(k,job);return job;}
const HUE={rock:350,indie:20,punk:0,metal:260,pop:320,electronic:190,ambient:210,hiphop:40,rnb:290,funk:30,jazz:230,blues:220,folk:90,country:45,celtic:140,classical:250,reggae:120,latin:15,world:60};
function cover(p,cls){const t=p.tags||[];const h1=HUE[t[0]]??200,h2=HUE[t[1]]??(h1+40);
 const d=el("div",{class:"cover "+(cls||""),"aria-hidden":"true"});d.style.background=`linear-gradient(135deg,hsl(${h1} 45% 36%),hsl(${h2} 50% 18%))`;
 d.append(el("span",{text:p.album}));
 coverURL(p).then(u=>{if(!u)return;const img=el("img",{alt:"",decoding:"async",referrerpolicy:"no-referrer"});
  img.onload=()=>img.classList.add("on");img.onerror=()=>img.remove();img.src=u;d.append(img);});
 return d;}

// ---------- listening links: verified first, labelled search fallback ----------
const SVC={spotify:"Spotify",apple:"Apple Music"};
function svcLink(p,svc){const v=svc==="apple"?p.am:p.sp;
 if(v)return {url:v,verified:true};
 const q=encodeURIComponent(p.artist+" "+p.album);
 return {url:svc==="apple"?"https://music.apple.com/search?term="+q:"https://open.spotify.com/search/"+q,verified:false};}
function listenBlock(p,cls){const svc=S.service||"spotify",other=svc==="apple"?"spotify":"apple";const L=svcLink(p,svc),O=svcLink(p,other);
 const main=el("a",{class:"btn "+(cls||""),href:L.url,target:"_blank",rel:"noopener",text:L.verified?`▶ Play on ${SVC[svc]}`:`Search ${SVC[svc]}`});
 const sub=el("div",{class:"hint",style:"margin:6px 0 0"},[document.createTextNode(L.verified?"":"Search link: choose this album from the results. "),
  el("a",{href:O.url,target:"_blank",rel:"noopener",text:(O.verified?"Open in ":"Search ")+SVC[other]})]);
 return el("div",{},[main,sub]);}
const meta=p=>p.artist+yr(p)+(p.rt?` · ${p.rt} min`:"");

// ---------- this week ----------
function thisWeek(){const wk=curWeek();let w=S.weeks[wk];if(!w){w=S.weeks[wk]={week:wk,cur:null,prev:[],swaps:0,diffs:0};}
 if(!w.cur&&!S.albums.some(e=>e.week===wk)){w.cur=draw("taste");save();}return w;}
const entryFor=(p,wk)=>p&&S.albums.find(e=>e.loose===p.loose&&e.week===(wk||curWeek()));
let animNext=false;
function renderHeader(){$("momentum").textContent=momentumText();}
function renderWeek(){const card=$("pickCard"),rc=$("rateCard"),after=$("afterArea"),top=$("weekTop");
 [card,rc,after,top].forEach(n=>n.replaceChildren());renderSpin();
 if(isIOS()&&!isStandalone()&&!S.seenInstallTip&&S.start.done)top.append(el("div",{class:"card banner"},[el("span",{class:"muted",text:"Add this app to your Home Screen: tap Share, then “Add to Home Screen”."}),btn("Got it","ghost small",()=>{S.seenInstallTip=true;save();top.replaceChildren();})]));
 if(!hasTaste()){rc.classList.add("hidden");card.classList.remove("hidden");
  const begin=()=>S.flowTest==="quiz"?openQuiz():openStart();
  card.append(el("h2",{text:"Welcome"}),el("p",{class:"title",text:"One new album, every week."}),
   el("p",{class:"lead",text:"Tell us what you like and you'll get one album a week from thousands of must-listens, chosen for you but not more of the same."}),
   el("ol",{class:"welcome",style:"margin:4px 0 18px;padding-left:20px;color:var(--muted);line-height:1.6"},[el("li",{text:"Pick a few genres and artists you like. It takes about a minute."}),
    el("li",{text:"Listen to your album, then score it out of 100 and add notes if you want."}),
    el("li",{text:"Build a shelf and a ranking of what you've discovered."})]),
   el("div",{class:"row"},[btn("Find my first album","gold",begin)]),
   el("p",{class:"hint",text:"Everything stays on this device. Nothing to sign up for."}));return;}
 const w=thisWeek();const wk=w.week;
 const done=S.albums.filter(e=>e.week===wk&&e.finished);
 if(!w.cur){card.classList.add("hidden");rc.classList.add("hidden");
  after.append(finishedCard(w,done));return;}
 card.classList.remove("hidden");rc.classList.remove("hidden");
 const p=w.cur,e=entryFor(p);
 const label=done.length?`Another one · ${weekLabel(wk).split(" · ")[0]}`:weekLabel(wk);
 const why=el("p",{class:"why"+(p.explore?" explore":"")},[el("span",{class:"q",text:p.mode==="diff"?"Something different":p.explore?"A step outside your usual":"Why this pick?"}),document.createTextNode((p.why&&p.why.text||"").replace(/^(Something different|A step outside your usual): /,""))]);
 const info=el("div",{class:animNext?"swap-in":""},[el("p",{class:"title",text:p.album}),el("p",{class:"artist",text:meta(p)}),why,listenBlock(p)]);
 card.append(el("h2",{text:label}),el("div",{class:"pick"},[cover(p,animNext?"swap-in":""),info]));
 if(!e){ // ways out, only until you've scored it
  const actions=el("div",{class:"ways"});
  const swap=btn(w.swaps<SWAPS?`Swap (${SWAPS-w.swaps} left)`:"No swaps left","ghost small",function(){busy(this,()=>replacePick(w,"taste","swap"));});if(w.swaps>=SWAPS)swap.disabled=true;
  const heard=btn("I've heard this","ghost small",()=>{actions.replaceWith(askHeard(p,stars=>markHeard(w,p,stars),()=>{card.querySelector(".heard-ask").replaceWith(actions);heard.focus();}));});
  const diff=btn(w.diffs<DIFFS?"Try something different":"No more different picks","ghost small",function(){busy(this,()=>replacePick(w,"diff","diff"));});if(w.diffs>=DIFFS)diff.disabled=true;
  actions.append(swap,heard,diff);
  if(w.prev.length){const back=el("button",{type:"button",class:"linkish",text:"← Back to previous pick"});back.addEventListener("click",()=>{const last=w.prev.pop();w.prev.push(w.cur);w.prev=w.prev.filter(x=>x.loose!==last.loose);w.cur=last;save();animNext=true;renderWeek();});actions.append(back);}
  card.append(actions);}
 renderRate(w,p,e,rc);animNext=false;}
function replacePick(w,mode,kind){const n=draw(mode);if(!n){toast("No more albums to suggest. Try widening matches in Settings.");renderWeek();return;}
 w.prev.push(w.cur);w.cur=n;if(kind==="swap"){w.swaps++;S.stats.swapsUsed++;}else if(kind==="diff"){w.diffs++;S.stats.diffUsed++;}save();animNext=true;renderWeek();}
function finishedCard(w,done){const c=el("div",{class:"card"});
 c.append(el("h2",{text:weekLabel(w.week)}),el("p",{class:"title",style:"font-size:22px",text:done.length>1?`${done.length} albums finished this week`:"This week's album is finished"}));
 done.forEach(e=>c.append(el("div",{class:"row",style:"margin:10px 0"},[cover(e,"thumb"),el("div",{style:"flex:1;min-width:0"},[el("div",{class:"serif",style:"font-weight:600",text:e.album}),el("div",{class:"muted",text:e.artist})]),el("span",{class:"hscore",text:String(e.rating)})])));
 c.append(el("p",{class:"muted",text:"Your next pick arrives on Monday. Want to keep going in the meantime?"}),
  el("div",{class:"row"},[btn("Listen to another","",()=>{w.cur=draw("taste");w.swaps=0;w.diffs=0;w.prev=[];save();animNext=true;renderWeek();pulse($("pickCard"));}),btn("See your shelf","ghost",()=>show("albums"))]));
 return c;}
const STAR_WORDS=["","Not for me","Not really","It's fine","Really like it","Love it"];
function askHeard(p,onDone,onCancel){
 const box=el("div",{class:"heard-ask",role:"group","aria-label":`How much do you like ${p.album}?`});
 const label=el("div",{class:"muted",style:"min-height:20px;margin-top:6px;font-size:13px",text:"1 = not for me · 5 = love it","aria-live":"polite"});
 const seg=el("div",{class:"seg",style:"grid-template-columns:repeat(5,1fr);margin-top:8px"});let picked=false;
 for(let n=1;n<=5;n++){const b=el("button",{type:"button","data-v":n===5?"love":String(n),"aria-pressed":"false","aria-label":`${n} out of 5: ${STAR_WORDS[n]}`,text:String(n),style:"font-size:15px"});
  const hint=()=>{if(!picked)label.textContent=`${n}: ${STAR_WORDS[n]}`;};b.addEventListener("mouseenter",hint);b.addEventListener("focus",hint);
  b.addEventListener("click",()=>{if(picked)return;picked=true;b.setAttribute("aria-pressed","true");label.textContent=`${n}/5 · ${STAR_WORDS[n]}. Saving…`;setTimeout(()=>onDone(n),250);});seg.append(b);}
 const skip=btn("Don't rate","ghost small",()=>{if(picked)return;picked=true;onDone(null);});
 const cancel=btn("Cancel","ghost small",()=>onCancel());cancel.style.borderColor="transparent";
 box.append(el("div",{style:"font-weight:600;font-size:14px",text:"Nice. How much do you like it?"}),seg,label,el("div",{class:"row",style:"margin-top:8px"},[skip,cancel]));
 box.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();onCancel();}else if(/^[1-5]$/.test(e.key)){e.preventDefault();seg.children[+e.key-1].click();}});
 setTimeout(()=>seg.firstChild&&seg.firstChild.focus({preventScroll:true}),30);return box;}
function markHeard(w,p,stars){S.heard[p.loose]={artist:p.artist,album:p.album,year:p.year,genres:p.genres||[],tags:p.tags||[],stars:stars||null,at:new Date().toISOString()};
 S.stats.heardUsed++;recompute();
 const n=draw(p.mode||"taste");const old=w.cur;w.cur=n||null;save();animNext=true;renderWeek();renderTaste();
 toast(stars?`${stars}/5 noted for your taste. Here's another.`:"Swapped. Here's another.",false,{label:"Undo",fn:()=>{delete S.heard[p.loose];recompute();w.cur=old;save();animNext=true;renderWeek();renderTaste();}});}

// ---------- scoring & finishing (nothing is locked; everything stays editable) ----------
function verdictText(v){return v>=95?"Masterpiece":v>=90?"An all-timer":v>=75?"Really good":v>=60?"Solid":v>=45?"Mixed feelings":v>=25?"Not for me":"Hard pass";}
function scoreWidget(val){const wrap=el("div",{});const s=el("div",{class:"score"});let touched=val!=null;
 const rng=el("input",{type:"range",min:"0",max:"100",step:"1","aria-label":"Score out of 100"});
 const out=el("span",{class:"val","aria-live":"polite"});const verdict=el("div",{class:"verdict"});
 const set=(v,show)=>{v=Math.min(100,Math.max(0,Math.round(v)));rng.value=v;out.textContent=show?v:"–";verdict.textContent=show?verdictText(v):"Slide to score it out of 100";};
 rng.addEventListener("input",()=>{touched=true;set(+rng.value,true);});
 set(val==null?50:val,val!=null);s.append(rng,out);wrap.append(s,verdict);return {wrap,get:()=>touched?+rng.value:null};}
function noteBox(v,ph,label){const t=el("textarea",{"aria-label":label,placeholder:ph});t.value=v||"";return t;}
function renderRate(w,p,e,rc){
 const sc=scoreWidget(e?e.rating:null);
 const n1=noteBox(e?e.note1:"","First impression (optional): standout tracks, would you return to it?","First impression");
 const n2=noteBox(e?e.note2:"","Second listen (optional): has it grown on you?","Second-listen note");
 const second=el("details",{class:"ex",style:"margin-top:8px"},[el("summary",{text:"Add a second-listen note"}),el("div",{style:"margin-top:8px"},[n2])]);if(e&&e.note2)second.open=true;
 const save1=btn(e?"Save changes":"Save score","",function(){const b=this;const r=sc.get();if(r==null){toast("Slide to give it a score first");return;}
  busy(b,()=>{const first=!e;saveEntry(w,p,r,n1.value.trim(),n2.value.trim());if(first){renderAll();toast(`Saved · ${r}/100`);pulse($("rateCard"));}else{flash(b,"Saved","Save changes");renderAlbums();}});});
 const row=el("div",{class:"row"},[save1]);
 if(e)row.append(btn("Finish this album","gold",function(){const r=sc.get();busy(this,()=>{saveEntry(w,p,r==null?e.rating:r,n1.value.trim(),n2.value.trim());const x=entryFor(p);x.finished=true;x.finishedAt=new Date().toISOString();w.cur=null;w.prev=[];recompute();save();renderAll();toast(`Finished · ${x.album} is on your shelf`);});}));
 rc.append(...[el("h2",{text:"Your score"}),sc.wrap,n1,e?second:null,row,el("p",{class:"locknote",text:e?"Finishing adds it to your shelf. You can still edit it any time in My Albums.":"Save a score whenever you're ready. Notes are optional."})].filter(Boolean));}
function saveEntry(w,p,rating,note1,note2){let e=entryFor(p,w.week);
 if(!e){e=Object.assign(stripPick(p),{id:uid(),week:w.week,extra:S.albums.some(x=>x.week===w.week&&x.finished),mode:p.mode||"taste",lane:p.lane||null,anc:p.why&&p.why.anc||null,explore:!!p.explore,why:p.why&&p.why.text,rating,note1,note2,ratedAt:new Date().toISOString(),finished:false,finishedAt:null,spin:null});S.albums.push(e);}
 else{e.rating=rating;e.note1=note1;e.note2=note2;}e.editedAt=new Date().toISOString();recompute();save();renderHeader();return e;}

// ---------- The Second Spin ----------
function spinDue(){const now=nowDate().getTime();
 return S.albums.filter(e=>e.finished&&e.rating>=SPIN_MIN&&!e.spin&&!S.spin.never[e.id]&&(S.spin.snooze[e.id]||0)<=now&&now-new Date(e.finishedAt||e.ratedAt).getTime()>=SPIN_DAYS*DAY)
  .sort((a,b)=>(a.finishedAt||"").localeCompare(b.finishedAt||""))[0]||null;}
function renderSpin(){const box=$("spinArea");box.replaceChildren();if(!S.start.done&&!hasTaste())return;const e=spinDue();if(!e)return;
 const weeks=Math.max(4,Math.round((nowDate().getTime()-new Date(e.finishedAt||e.ratedAt).getTime())/(7*DAY)));
 const c=el("div",{class:"card spin"});let verdict=null;
 const opts=el("div",{class:"seg",style:"grid-template-columns:repeat(3,1fr);margin-top:10px"});
 const V=[["better","Even better"],["held","Held up"],["faded","Not as good"]];
 const note=noteBox("","Anything you noticed this time? (optional)","Second spin note");note.style.minHeight="70px";
 const newScore=el("details",{class:"ex"},[el("summary",{text:"Update the score (optional)"})]);const sc=scoreWidget(null);newScore.append(el("div",{style:"margin-top:6px"},[sc.wrap]));
 const saveB=btn("Save","",()=>{if(!verdict){toast("Pick how it held up first");return;}
  e.spin={at:new Date().toISOString(),verdict,note:note.value.trim(),was:e.rating};const r=sc.get();if(r!=null)e.rating=r;if(e.spin.note&&!e.note2)e.note2=e.spin.note;
  const d={better:40,held:0,faded:-40}[verdict];if(S.ladder.elo[e.loose]!=null||d)S.ladder.elo[e.loose]=eloOf(e)+d;recompute();save();
  // reveal the original only now
  c.replaceChildren(el("h2",{text:"Second Spin"}),el("p",{class:"title",style:"font-size:20px",text:e.album}),
   el("p",{class:"muted",text:`Today: ${V.find(v=>v[0]===verdict)[1]}${r!=null?` · ${r}/100`:""}`}),
   el("p",{class:"muted",style:"margin-bottom:4px",text:`First time (${weeks} weeks ago): ${e.spin.was}/100`}),
   e.note1?el("blockquote",{class:"orig",text:e.note1}):el("p",{class:"muted",text:"You didn't leave a note first time."}),
   el("p",{class:"hint",text:verdict==="held"?"Its place in your ranking stays put.":verdict==="better"?"It moves up your ranking.":"It slips down your ranking."}),
   btn("Done","ghost small",()=>{renderSpin();renderAlbums();}));renderAlbums();});
 V.forEach(([v,l])=>{const b=el("button",{type:"button","aria-pressed":"false",text:l});b.addEventListener("click",()=>{verdict=v;opts.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));});opts.append(b);});
 c.append(el("div",{class:"between"},[el("h2",{style:"margin:0",text:"Second Spin"}),el("span",{class:"pill",text:"Optional"})]),
  el("div",{class:"row",style:"margin:12px 0 4px;align-items:flex-start"},[cover(e,"thumb"),el("div",{style:"flex:1;min-width:0"},[el("div",{class:"serif",style:"font-weight:600;font-size:17px",text:e.album}),el("div",{class:"muted",text:meta(e)})])]),
  el("p",{style:"margin:8px 0",text:`You loved this ${weeks} weeks ago. Give it another listen. How does it hold up?`}),listenBlock(e,"ghost small"),
  opts,el("div",{style:"margin-top:10px"},[note]),newScore,
  el("div",{class:"row",style:"margin-top:10px"},[saveB,btn("Not now","ghost small",()=>{S.spin.snooze[e.id]=nowDate().getTime()+7*DAY;save();renderSpin();toast("We'll ask again next week");}),btn("Don't ask for this one","ghost small",()=>{S.spin.never[e.id]=1;save();renderSpin();})]));
 box.append(c);}

// ---------- My Albums: shelf (always) + ranking (after 3 finished discoveries) ----------
let albumsView="shelf",shelfSort="score";
function renderAlbums(){const box=$("albumsArea");if(!box)return;box.replaceChildren();
 const seg=el("div",{class:"modes",role:"group","aria-label":"View"});
 [["shelf","Shelf"],["rank","Rank"]].forEach(([k,l])=>{const b=el("button",{type:"button","aria-pressed":String(albumsView===k),text:l});b.addEventListener("click",()=>{albumsView=k;renderAlbums();});seg.append(b);});
 box.append(seg);albumsView==="shelf"?renderShelf(box):renderRank(box);}
function renderShelf(box){const list=S.albums.filter(e=>e.rating!=null);
 const c=el("div",{class:"card"});
 if(!list.length){c.append(el("p",{class:"muted",style:"margin:0",text:"Albums you score will appear here, best first."}));box.append(c);return;}
 const sorter=el("select",{"aria-label":"Sort"},[el("option",{value:"score",text:"Highest score"}),el("option",{value:"recent",text:"Most recent"})]);sorter.value=shelfSort;
 sorter.addEventListener("change",()=>{shelfSort=sorter.value;renderAlbums();});
 c.append(el("div",{class:"between",style:"margin-bottom:6px"},[el("h2",{style:"margin:0",text:`Your shelf · ${list.length}`}),sorter]));
 list.slice().sort(shelfSort==="score"?(a,b)=>b.rating-a.rating:(a,b)=>(b.editedAt||b.ratedAt).localeCompare(a.editedAt||a.ratedAt)).forEach(e=>c.append(shelfRow(e)));
 box.append(c);}
function shelfRow(e){const d=el("details",{class:"hist"});
 const bits=[e.finished?null:"In progress",e.mode==="diff"?"Something different":null,e.spin?{better:"Second spin: even better",held:"Second spin: held up",faded:"Second spin: not as good"}[e.spin.verdict]:null].filter(Boolean).join(" · ");
 d.append(el("summary",{},[el("div",{class:"l"},[cover(e,"thumb"),el("div",{},[el("div",{class:"serif",text:e.album}),el("div",{class:"muted",text:meta(e)+(bits?" · "+bits:"")})])]),el("span",{class:"hscore",text:String(e.rating)})]));
 const body=el("div",{style:"margin-top:12px"});let built=false;
 d.addEventListener("toggle",()=>{if(!d.open||built)return;built=true;
  const sc=scoreWidget(e.rating);const n1=noteBox(e.note1,"First impression","First impression");const n2=noteBox(e.note2,"Second listen","Second-listen note");
  const b=btn("Save changes","small",function(){const bb=this;busy(bb,()=>{const r=sc.get();if(r!=null)e.rating=r;e.note1=n1.value.trim();e.note2=n2.value.trim();e.editedAt=new Date().toISOString();recompute();save();
   d.querySelector(".hscore").textContent=e.rating;renderHeader();if(e.week===curWeek())renderWeek();flash(bb,"Saved","Save changes");toast("Saved · "+e.album);});});
  const row=el("div",{class:"row"},[b,listenBlock(e,"ghost small")]);
  if(!e.finished)row.append(btn("Finish this album","gold small",()=>{e.finished=true;e.finishedAt=new Date().toISOString();const w=S.weeks[e.week];if(w&&w.cur&&w.cur.loose===e.loose){w.cur=null;w.prev=[];}save();renderAll();toast("Finished · "+e.album);}));
  body.append(...[sc.wrap,el("label",{class:"hint",text:"First impression"}),n1,el("label",{class:"hint",text:"Second listen"}),n2,
   e.spin&&e.spin.note?el("p",{class:"hint",text:"Second Spin note: "+e.spin.note}):null,e.why?el("p",{class:"hint",text:"Picked because: "+e.why}):null,row].filter(Boolean));});
 d.append(body);return d;}

// Ranking: Discoveries only. Close or under-compared pairs; provisional until there's enough evidence.
const rankItems=()=>{const m=new Map();S.albums.filter(e=>e.finished&&e.rating!=null).forEach(e=>{if(!m.has(e.loose))m.set(e.loose,e);});return [...m.values()];};
function eloOf(e,L=S.ladder){const v=L.elo[e.loose];return v!=null?v:(e.seed!=null?e.seed:1500+((e.rating??50)-50)*6);}
const tierFor=c=>c>=100?100:c>=50?50:c>=25?25:10;
function rankTier(){const n=rankItems().length;return n>=RANK_MIN?tierFor(n):0;}
function pickPair(items,L=S.ladder,crossOnly=null){if(items.length<2)return null;const g=k=>L.games[k]||0;
 const byGames=items.slice().sort((a,b)=>g(a.loose)-g(b.loose)||Math.random()-.5);const A=byGames[Math.floor(Math.random()*Math.min(3,byGames.length))];
 const recent=new Set(L.recent);const pk=(x,y)=>[x,y].sort().join("~");
 let c=items.filter(x=>x.loose!==A.loose&&(!crossOnly||crossOnly(A,x))).map(x=>({x,d:Math.abs(eloOf(x,L)-eloOf(A,L))+g(x.loose)*15+Math.random()*30})).sort((a,b)=>a.d-b.d);
 if(!c.length)return null;
 const fresh=c.filter(o=>!recent.has(pk(A.loose,o.x.loose)));if(fresh.length)c=fresh;
 const B=c[Math.floor(Math.random()*Math.min(3,c.length))].x;return Math.random()<.5?[A,B]:[B,A];}
function duel(a,b,res,L=S.ladder){const ea=eloOf(a,L),eb=eloOf(b,L);const exp=1/(1+Math.pow(10,(eb-ea)/400));const k=x=>(L.games[x.loose]||0)<6?48:28;
 L.elo[a.loose]=Math.round(ea+k(a)*(res-exp));L.elo[b.loose]=Math.round(eb+k(b)*((1-res)-(1-exp)));
 [a,b].forEach(x=>L.games[x.loose]=(L.games[x.loose]||0)+1);
 L.recent.push([a.loose,b.loose].sort().join("~"));L.recent=L.recent.slice(-30);L.duels++;if(res===.5)L.draws++;save();}
// ---------- All-timers: your best discoveries against albums you already knew ----------
const ALLT_N=10,ALLT_MIN=3;
function heardBefore(){const m=new Map();const disc=new Set(S.albums.map(e=>e.loose));
 Object.values(S.heard).forEach(h=>{const k=looseOf(h.artist,h.album);if(disc.has(k))return;const r=h.stars?h.stars*20:60;
  m.set(k,{loose:k,artist:h.artist,album:h.album,year:h.year,genres:h.genres||[],tags:h.tags||[],side:"h",stars:h.stars||null,seed:1500+(r-50)*6});});
 S.favs.forEach(f=>{if(disc.has(f.loose))return;const x=m.get(f.loose);if(x){x.fav=true;x.seed=Math.max(x.seed,1500+30*6);return;}
  m.set(f.loose,{loose:f.loose,artist:f.artist,album:f.album,year:f.year,genres:f.genres||[],tags:f.tags||[],side:"h",fav:true,seed:1500+30*6});});
 return [...m.values()];}
function alltItems(){const L=S.allt;
 const disc=rankItems().map(e=>({e,elo:eloOf(e)})).sort((a,b)=>b.elo-a.elo).slice(0,ALLT_N)
  .map(({e,elo})=>({loose:e.loose,artist:e.artist,album:e.album,year:e.year,genres:e.genres,tags:e.tags,side:"d",rating:e.rating,seed:elo}));
 const heard=heardBefore().sort((a,b)=>eloOf(b,L)-eloOf(a,L)).slice(0,ALLT_N);
 return {disc,heard,all:disc.concat(heard)};}
function alltPair(P){const L=S.allt;
 // mostly head-to-heads across the divide; sometimes settle the order within "heard before"
 const within=P.heard.length>=2&&Math.random()<.25;
 return (within&&pickPair(P.heard,L))||pickPair(P.all,L,(a,b)=>a.side!==b.side);}
const today=()=>nowDate().toISOString().slice(0,10);
let rankView="disc";
function renderRank(box){
 if(rankItems().length>=RANK_MIN){const seg=el("div",{class:"modes sub",role:"group","aria-label":"Ranking"});
  [["disc","Discoveries"],["allt","All-timers"]].forEach(([k,l])=>{const b=el("button",{type:"button","aria-pressed":String(rankView===k),text:l});b.addEventListener("click",()=>{rankView=k;renderAlbums();});seg.append(b);});
  box.append(seg);if(rankView==="allt")return renderAllt(box);}
 renderDisc(box);}
function renderDisc(box){const items=rankItems();
 if(items.length<RANK_MIN){box.append(el("div",{class:"card locked-ladder"},[el("p",{class:"title",style:"font-size:22px",text:"Rank your discoveries"}),
  el("p",{class:"lead",style:"margin:8px auto",text:`A score on first listen and how you feel weeks later aren't the same thing. After ${RANK_MIN} finished albums, you can start choosing between pairs to build a ranking that reflects what you actually go back to.`}),
  el("div",{class:"meter"},[Object.assign(el("i"),{style:`width:${items.length/RANK_MIN*100}%`})]),el("p",{class:"muted",text:`${items.length} of ${RANK_MIN} finished`})]));return;}
 const dc=el("div",{class:"card"},[el("h2",{text:"Which would you rather play again?"})]);const pair=pickPair(items);
 if(pair){const [a,b]=pair;
  const side=(x,res)=>{const s=el("button",{type:"button",class:"side","aria-label":`${x.album} by ${x.artist}`},[cover(x),el("b",{text:x.album}),el("small",{text:x.artist+yr(x)})]);
   s.addEventListener("click",()=>{if(dc._busy)return;dc._busy=true;s.classList.add("win");duel(a,b,res);setTimeout(()=>renderAlbums(),350);});return s;};
  dc.append(el("div",{class:"duel"},[side(a,1),el("span",{class:"vs",text:"or"}),side(b,0)]),
   el("div",{class:"row",style:"margin-top:12px;justify-content:center"},[btn("Too close","ghost small",()=>{duel(a,b,.5);renderAlbums();}),btn("Skip","ghost small",()=>{S.ladder.recent.push([a.loose,b.loose].sort().join("~"));save();renderAlbums();})]));}
 box.append(dc);
 const ranked=items.map(x=>Object.assign({},x,{elo:eloOf(x)})).sort((a,b)=>b.elo-a.elo);
 const minGames=Math.min(...items.map(x=>S.ladder.games[x.loose]||0));const provisional=minGames<3||S.ladder.duels<items.length*1.5;
 if(!S.ladder.snap||S.ladder.snap.day!==today()){const r={};ranked.forEach((x,i)=>r[x.loose]=i+1);S.ladder.snap={day:today(),ranks:r};save();}
 const tier=tierFor(items.length),N=Math.min(tier,items.length),next=[25,50,100].find(x=>x>tier);
 const rc=el("div",{class:"card"},[el("div",{class:"between"},[el("h2",{style:"margin:0",text:`Your Top ${tier}`}),provisional?el("span",{class:"pill",title:"Rankings settle as you compare more pairs",text:"Provisional"}):el("span",{class:"pill ok",text:"Settled"})]),
  el("p",{class:"hint",text:`${S.ladder.duels} comparison${S.ladder.duels===1?"":"s"} so far`+(next?` · Top ${next} opens at ${next} albums`:"")+(provisional?". Rankings settle as you compare more pairs.":".")})]);
 const ol=el("ol",{class:"rank"});
 ranked.slice(0,N).forEach((x,i)=>{const was=S.ladder.snap.ranks[x.loose];const mv=was?was-(i+1):null;
  ol.append(el("li",{},[el("span",{class:"n",text:String(i+1)}),cover(x,"thumb"),el("div",{class:"t"},[el("div",{class:"serif",text:x.album}),el("div",{class:"muted",text:`${x.artist} · ${x.rating}/100`})]),
   el("span",{class:"mv "+(mv>0?"up":mv<0?"down":""),text:mv==null?"new":mv>0?"▲"+mv:mv<0?"▼"+(-mv):"–"})]));});
 rc.append(ol);box.append(rc);}
function alltAdd(box){const c=el("div",{class:"card"},[el("h2",{text:"Add albums you already love"}),el("p",{class:"hint",style:"margin-top:-6px",text:"They join the \"heard before\" side and your favourites, and won't be suggested to you."})]);
 const input=el("input",{type:"search",class:"field",placeholder:"Search for an album or artist",autocomplete:"off","aria-label":"Search for an album you already love"});const res=el("div",{});let t=null;
 input.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{res.replaceChildren();const q=norm(input.value);if(q.length<2)return;
  const hits=CAT.filter(a=>norm(a.album).includes(q)||norm(a.artist).includes(q)).sort((a,b)=>(norm(b.album).startsWith(q)-norm(a.album).startsWith(q))||a.idx-b.idx).slice(0,6);
  if(!hits.length){res.append(el("p",{class:"hint",text:"Not in the catalogue yet."}));return;}
  const bx=el("div",{class:"results"});hits.forEach(a=>{const have=S.favs.some(f=>f.loose===a.loose)||!!S.heard[a.loose];const disc=S.albums.some(e=>e.loose===a.loose);
   const b=el("button",{type:"button"},[el("span",{style:"flex:1",text:`${a.album} · ${a.artist}`}),el("span",{class:"muted",text:disc?"A discovery":have?"Added":"Add"})]);if(have||disc)b.disabled=true;
   b.addEventListener("click",()=>{S.favs.push(Object.assign(stripPick(a),{gl:a.gl}));recompute();save();toast(`Added ${a.album}`);renderAlbums();});bx.append(b);});res.append(bx);},120);});
 c.append(input,res);box.append(c);}
function renderAllt(box){const P=alltItems(),L=S.allt;
 if(P.heard.length<ALLT_MIN){box.append(el("div",{class:"card locked-ladder"},[el("p",{class:"title",style:"font-size:22px",text:"All-timers"}),
  el("p",{class:"lead",style:"margin:8px auto",text:`Put your best discoveries up against albums you already knew. You need ${ALLT_MIN} on the "heard before" side: tap "I've heard this" on a weekly pick, add favourites, or search below.`}),
  el("div",{class:"meter"},[Object.assign(el("i"),{style:`width:${P.heard.length/ALLT_MIN*100}%`})]),el("p",{class:"muted",text:`${P.heard.length} of ${ALLT_MIN} added`})]));alltAdd(box);return;}
 const dc=el("div",{class:"card"},[el("h2",{text:"Which would you rather play again?"})]);const pair=alltPair(P);
 const tag=x=>el("span",{class:"side-tag "+x.side,text:x.side==="d"?"Discovery":"Heard before"});
 if(pair){const [a,b]=pair;
  const side=(x,res)=>{const s=el("button",{type:"button",class:"side","aria-label":`${x.album} by ${x.artist}, ${x.side==="d"?"discovery":"heard before"}`},[cover(x),tag(x),el("b",{text:x.album}),el("small",{text:x.artist+yr(x)})]);
   s.addEventListener("click",()=>{if(dc._busy)return;dc._busy=true;s.classList.add("win");duel(a,b,res,L);setTimeout(()=>renderAlbums(),350);});return s;};
  dc.append(el("div",{class:"duel"},[side(a,1),el("span",{class:"vs",text:"or"}),side(b,0)]),
   el("div",{class:"row",style:"margin-top:12px;justify-content:center"},[btn("Too close","ghost small",()=>{duel(a,b,.5,L);renderAlbums();}),btn("Skip","ghost small",()=>{L.recent.push([a.loose,b.loose].sort().join("~"));save();renderAlbums();})]));}
 box.append(dc);
 const ranked=P.all.map(x=>Object.assign({},x,{elo:eloOf(x,L)})).sort((a,b)=>b.elo-a.elo);
 const top=ranked.slice(0,ALLT_N),dIn=top.filter(x=>x.side==="d").length,hIn=top.length-dIn;
 const minGames=Math.min(...P.all.map(x=>L.games[x.loose]||0));const provisional=minGames<2||L.duels<P.all.length*1.5;
 if(!L.snap||L.snap.day!==today()){const r={};ranked.forEach((x,i)=>r[x.loose]=i+1);L.snap={day:today(),ranks:r};save();}
 const score=el("div",{class:"tally"},[el("div",{},[el("span",{class:"big",text:String(dIn)}),el("span",{class:"muted",text:dIn===1?"discovery":"discoveries"})]),el("div",{},[el("span",{class:"big",text:String(hIn)}),el("span",{class:"muted",text:"heard before"})])]);
 const rc=el("div",{class:"card"},[el("div",{class:"between"},[el("h2",{style:"margin:0",text:`Your all-time top ${Math.min(ALLT_N,top.length)}`}),provisional?el("span",{class:"pill",title:"Settles as you compare more pairs",text:"Provisional"}):el("span",{class:"pill ok",text:"Settled"})]),
  el("p",{class:"hint",text:`Your top ${P.disc.length} discoveries against your top ${P.heard.length} heard before. ${L.duels} comparison${L.duels===1?"":"s"} so far. This doesn't affect your Discoveries ranking.`}),score]);
 const ol=el("ol",{class:"rank"});
 top.forEach((x,i)=>{const was=L.snap.ranks[x.loose];const mv=was?was-(i+1):null;
  ol.append(el("li",{},[el("span",{class:"n",text:String(i+1)}),cover(x,"thumb"),el("div",{class:"t"},[el("div",{class:"serif",text:x.album}),el("div",{class:"muted"},[tag(x),document.createTextNode(x.artist)])]),
   el("span",{class:"mv "+(mv>0?"up":mv<0?"down":""),text:mv==null?"new":mv>0?"▲"+mv:mv<0?"▼"+(-mv):"–"})]));});
 rc.append(ol);box.append(rc);alltAdd(box);}

// ---------- quick start (main route) ----------
let QST=null,openedAt=0;
function openStart(){QST={artists:S.start.artists.slice(),albums:S.start.albums.slice(),genres:S.start.genres.slice(),avoid:(S.start.avoid||[]).slice(),roam:S.start.done?(S.start.roam||S.adventure):"balanced"};openedAt=Date.now();
 const q=$("start");q.classList.remove("hidden");document.body.style.overflow="hidden";renderStart();q.scrollTop=0;}
function closeStart(){$("start").classList.add("hidden");document.body.style.overflow="";QST=null;}
let artistIndex=null;
function searchIndex(){if(artistIndex)return artistIndex;const m=new Map();
 QA.forEach(x=>m.set(canon(x.artist),{type:"artist",artist:x.artist,boost:2}));
 CAT.forEach(a=>{const k=canon(a.artist);if(!m.has(k))m.set(k,{type:"artist",artist:a.artist,boost:0});});
 artistIndex=[...m.values()].map(x=>Object.assign(x,{s:norm(x.artist)}));return artistIndex;}
function startSearch(q){q=norm(q);if(q.length<2)return [];
 const arts=searchIndex().filter(x=>x.s.includes(q)).sort((a,b)=>(b.s.startsWith(q)+b.boost)-(a.s.startsWith(q)+a.boost)).slice(0,5);
 const albs=CAT.filter(a=>norm(a.album).includes(q)).sort((a,b)=>a.idx-b.idx).slice(0,4).map(a=>({type:"album",artist:a.artist,album:a.album,a}));
 return arts.concat(albs).slice(0,8);}
const ROAM=[["comfortable","Stay close","Mostly your genres. Rare steps next door."],["balanced","A good mix","Your genres, plus the occasional neighbour."],["adventurous","Surprise me","More steps into neighbouring genres."]];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// a balanced sample of well-known artists: every genre group gets a look-in, avoided groups are left out
function artistGrid(exclude){const ex=new Set((exclude||[]).map(canon));const by={};
 QA.forEach(x=>{const sl=GK2SL[x.gk];if(!sl||QST.avoid.includes(sl))return;(by[sl]=by[sl]||[]).push(x);});
 const out=[];const ids=shuffle(Object.keys(by));
 ids.forEach(sl=>{const fresh=shuffle(by[sl].filter(x=>!ex.has(canon(x.artist))));const pool=fresh.length>=2?fresh:shuffle(by[sl]);out.push(...pool.slice(0,by[sl].length>=10?2:1));});
 return shuffle(out).slice(0,18).map(x=>x.artist);}
function renderStart(){const q=$("start");const keepY=q.scrollTop;q.replaceChildren();const wrap=el("div",{class:"wrap"});q.append(wrap);
 if(!QST.grid)QST.grid=artistGrid(QST.artists);
 const nA=QST.artists.length;
 wrap.append(el("div",{class:"between"},[el("h1",{id:"startTitle",class:"serif",text:"Let's find your first album"}),btn("Not now","ghost small",closeStart)]),
  el("p",{class:"lead",text:"Three quick questions, about a minute. You can change everything later."}));
 const head=(n,t,h)=>el("div",{class:"qhead"},[el("span",{class:"qnum",text:String(n)}),el("div",{},[el("h2",{style:"margin:0",text:t}),h?el("p",{class:"hint",style:"margin:2px 0 0",text:h}):null].filter(Boolean))]);
 // 1. genres: enjoy (2–4) + optional avoid
 const c1=el("div",{class:"card"},[head(1,"Genres you enjoy",`Pick 2 to 4. ${QST.genres.length} chosen.`)]);
 const g=el("div",{class:"gchips",style:"margin-top:12px"});
 SLIDERS.forEach(([id,label])=>{const on=QST.genres.includes(id);const b=el("button",{type:"button",class:"gchip","aria-pressed":String(on),text:(on?"✓ ":"")+label});
  b.addEventListener("click",()=>{if(on)QST.genres=QST.genres.filter(x=>x!==id);else{if(QST.genres.length>=4){toast("Four is the maximum. Remove one first.");return;}QST.genres.push(id);QST.avoid=QST.avoid.filter(x=>x!==id);}renderStart();});g.append(b);});
 const av=el("div",{class:"gchips",style:"margin-top:8px"});
 SLIDERS.filter(([id])=>!QST.genres.includes(id)).forEach(([id,label])=>{const on=QST.avoid.includes(id);const b=el("button",{type:"button",class:"gchip avoid","aria-pressed":String(on),text:(on?"✕ ":"")+label});
  b.addEventListener("click",()=>{QST.avoid=on?QST.avoid.filter(x=>x!==id):QST.avoid.concat(id);if(!on)QST.grid=null;renderStart();});av.append(b);});
 c1.append(g,el("p",{class:"hint",style:"margin:16px 0 0",text:"Any you'd rather avoid? Optional. These won't be suggested."}),av);
 // 2. artists: pick 2 or 3 from well-known names (or search)
 const c2=el("div",{class:"card"},[head(2,"Artists you like",`Pick 2 or 3. ${nA} chosen. They shape your taste and won't be suggested to you.`)]);
 const grid=el("div",{class:"agrid2"});
 const names=[...new Set(QST.artists.concat(QST.grid))];
 names.forEach(a=>{const on=QST.artists.some(x=>canon(x)===canon(a));const k=qaFor(a);
  const b=el("button",{type:"button",class:"atile","aria-pressed":String(on)},[el("b",{text:(on?"✓ ":"")+a}),k.known?el("small",{text:k.known}):el("small",{text:"Your pick"})]);
  b.addEventListener("click",()=>{if(on)QST.artists=QST.artists.filter(x=>canon(x)!==canon(a));else{if(QST.artists.length>=3){toast("Three is the maximum. Remove one first.");return;}QST.artists.push(a);}renderStart();});grid.append(b);});
 const more=btn("Show different artists","ghost small",()=>{QST.grid=artistGrid(QST.artists.concat(QST.grid));renderStart();});
 const input=el("input",{type:"search",class:"field",placeholder:"Not listed? Search for an artist or album",autocomplete:"off","aria-label":"Search artists or albums"});
 const res=el("div",{});let t=null;
 input.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{res.replaceChildren();const hits=startSearch(input.value);if(!hits.length){if(norm(input.value).length>=2)res.append(el("p",{class:"hint",text:"Not in our catalogue yet. Try another."}));return;}
  const box=el("div",{class:"results"});hits.forEach(h=>{const b=el("button",{type:"button"},[el("span",{style:"flex:1",text:h.type==="album"?`${h.album} · ${h.artist}`:h.artist}),el("span",{class:"muted",text:h.type==="album"?"Album":"Artist"})]);
   b.addEventListener("click",()=>{if(h.type==="album"){if(QST.albums.length>=3){toast("Three albums is the maximum.");return;}if(!QST.albums.some(x=>x.loose===h.a.loose))QST.albums.push(Object.assign(stripPick(h.a),{gl:h.a.gl}));}
    else{if(QST.artists.length>=3){toast("Three artists is the maximum. Remove one first.");return;}if(!QST.artists.some(a=>canon(a)===canon(h.artist)))QST.artists.push(h.artist);}renderStart();});box.append(b);});res.append(box);},120);});
 const chips=el("div",{style:"margin-top:10px"});
 QST.albums.forEach((a,i)=>{const x=el("button",{type:"button","aria-label":"Remove "+a.album,text:"×"});x.addEventListener("click",()=>{QST.albums.splice(i,1);renderStart();});chips.append(el("span",{class:"chip"},[document.createTextNode(`${a.album} · ${a.artist}`),x]));});
 c2.append(grid,el("div",{class:"row",style:"margin-top:10px"},[more]),el("div",{style:"margin-top:14px"},[input]),res,chips);
 if(QST.albums.length)c2.append(el("p",{class:"hint",text:"Albums you add count as favourites."}));
 // 3. how far to roam
 const c3=el("div",{class:"card"},[head(3,"How far should we roam?","Picks come from your taste. This sets how often one steps into a neighbouring genre, and it's always labelled when it does.")]);
 const r=el("div",{class:"roam",role:"radiogroup","aria-label":"How far should we roam?"});
 ROAM.forEach(([k,l,d])=>{const b=el("button",{type:"button",role:"radio","aria-checked":String(QST.roam===k)},[el("b",{text:l}),el("span",{text:d})]);b.addEventListener("click",()=>{QST.roam=k;renderStart();});r.append(b);});
 c3.append(r);
 wrap.append(c1,c2,c3);
 const needG=QST.genres.length<2,needA=nA<2;const ready=!needG&&!needA;
 const go=btn(ready?"Show my first album":needG?"Pick at least 2 genres":"Pick at least 2 artists","gold",finishStart);if(!ready)go.disabled=true;
 const full=el("button",{type:"button",class:"linkish",text:"Prefer the full taste quiz?"});full.addEventListener("click",()=>{closeStart();openQuiz();});
 q.append(el("div",{class:"qbar"},[el("div",{class:"in"},[full,go])]));q.scrollTop=keepY;}
function finishStart(){if(QST.genres.length<2||QST.artists.length<2)return;const firstTime=!S.start.done;
 S.start={done:true,artists:QST.artists,albums:QST.albums.map(a=>({artist:a.artist,album:a.album,loose:a.loose})),genres:QST.genres,avoid:QST.avoid,roam:QST.roam,at:new Date().toISOString()};
 S.adventure=QST.roam;
 QST.albums.forEach(a=>{if(!S.favs.some(f=>f.loose===a.loose))S.favs.push(Object.assign({},a,{gl:(a.genres||[]).map(gnorm)}));});
 if(firstTime){S.metrics.ttfa=Math.round((Date.now()-openedAt)/1000);S.metrics.flow="quick";}
 const w=S.weeks[curWeek()];if(w&&!S.albums.some(e=>e.week===w.week)){w.cur=null;w.prev=[];w.swaps=0;w.diffs=0;}
 recompute();save();closeStart();renderAll();show("week");pulse($("pickCard"));}

// ---------- Refine my taste: the full quiz ----------
const ANS={love:"Love them",like:"Like them",nope:"Not for me",aware:"Know them, haven't explored",unknown:"Don't know"};
let QS=null;
function quizPool(){return QA.length?QA:[];}
function chooseArtists(n){const P=quizPool().filter(x=>!QS.shown.includes(x.artist));const out=[];
 const byG={};P.forEach(x=>(byG[x.gk]=byG[x.gk]||[]).push(x));
 while(out.length<n){const gs=Object.keys(byG).filter(g=>byG[g].length);if(!gs.length)break;
  const ws=gs.map(g=>{const v=+(QS.sliders[GK2SL[g]]??2);return v*v+0.6;});const tot=ws.reduce((a,b)=>a+b,0);let r=Math.random()*tot,gi=0;
  for(;gi<gs.length;gi++){r-=ws[gi];if(r<=0)break;}const arr=byG[gs[Math.min(gi,gs.length-1)]];out.push(arr.splice(Math.floor(Math.random()*arr.length),1)[0]);}
 return out;}
function openQuiz(){QS={step:1,sliders:Object.assign({},S.quiz.sliders),answers:Object.assign({},S.quiz.answers),shown:[]};openedAt=openedAt||Date.now();
 SLIDERS.forEach(([id])=>{if(QS.sliders[id]==null)QS.sliders[id]=S.start.genres.includes(id)?4:2;});
 const q=$("quiz");q.classList.remove("hidden");document.body.style.overflow="hidden";renderQuiz();q.scrollTop=0;}
function closeQuiz(){$("quiz").classList.add("hidden");document.body.style.overflow="";QS=null;}
function renderQuiz(){const q=$("quiz");q.replaceChildren();const wrap=el("div",{class:"wrap"});q.append(wrap);
 wrap.append(el("div",{class:"between"},[el("h1",{id:"quizTitle",class:"serif",text:"Refine my taste"}),btn("Not now","ghost small",closeQuiz)]),
  el("div",{class:"steps","aria-hidden":"true"},[el("i",{class:"on"}),el("i",{class:QS.step>=2?"on":""})]));
 const bin=el("div",{class:"in"});
 if(QS.step===1){
  wrap.append(el("p",{class:"lead",text:"Step 1 of 2. How much do you listen to each of these? Rough is fine."}));
  const c=el("div",{class:"card sliders"});
  SLIDERS.forEach(([id,label])=>{const inp=el("input",{type:"range",min:"0",max:"4",step:"1",id:"sl-"+id,value:String(QS.sliders[id]),"aria-valuetext":SLV[QS.sliders[id]]});
   const out=el("output",{for:"sl-"+id,text:SLV[QS.sliders[id]]});
   inp.addEventListener("input",()=>{QS.sliders[id]=+inp.value;out.textContent=SLV[+inp.value];inp.setAttribute("aria-valuetext",SLV[+inp.value]);});
   c.append(el("div",{class:"sl"},[el("label",{for:"sl-"+id,text:label}),inp,out]));});
  wrap.append(c);
  bin.append(el("span",{class:"muted",text:"Next: about 20 well-known artists"}),btn("Next →","",()=>{QS.step=2;if(!QS.list){QS.list=chooseArtists(20);QS.shown=QS.list.map(x=>x.artist);}renderQuiz();$("quiz").scrollTop=0;}));}
 else{
  wrap.append(el("p",{class:"lead",text:"Step 2 of 2. How do you feel about these artists? There are no wrong answers."}),
   el("div",{class:"card",style:"padding:14px 18px"},[el("div",{class:"muted",style:"font-size:13px;line-height:1.7"},[
    el("b",{text:"Love / Like"}),document.createTextNode(": you listen to them. They shape your picks and are never suggested back to you."),el("br"),
    el("b",{text:"Know them, haven't explored"}),document.createTextNode(": you know who they are but haven't really dug in. They stay on the table, and we may suggest a good place to start."),el("br"),
    el("b",{text:"Not for me"}),document.createTextNode(": never suggested."),el("br"),
    el("b",{text:"Don't know"}),document.createTextNode(": no effect at all.")])]));
  const grid=el("div",{class:"agrid"});const count=el("span",{class:"muted","aria-live":"polite"});
  const upd=()=>{const n=QS.list.filter(x=>QS.answers[x.artist]).length;count.textContent=`${n} of ${QS.list.length} answered`;};
  QS.list.forEach(x=>{const card=el("div",{class:"acard"+(QS.answers[x.artist]?" answered":"")});
   const fake={artist:x.artist,album:x.known||x.artist,tags:[x.gk]};
   const seg=el("div",{class:"seg seg6",role:"group","aria-label":"How you feel about "+x.artist});
   [["love","Love"],["like","Like"],["nope","Not for me"],["aware","Know them, haven't explored"],["unknown","Don't know"]].forEach(([v,l])=>{const b=el("button",{type:"button","data-v":v,"aria-pressed":String(QS.answers[x.artist]===v),text:l,title:ANS[v]});
    b.addEventListener("click",()=>{if(QS.answers[x.artist]===v)delete QS.answers[x.artist];else QS.answers[x.artist]=v;
     seg.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",String(QS.answers[x.artist]===o.dataset.v)));card.classList.toggle("answered",!!QS.answers[x.artist]);upd();});seg.append(b);});
   card.append(el("div",{class:"top"},[x.known?cover(fake):el("div",{class:"cover"}),el("div",{},[el("b",{text:x.artist}),el("small",{text:(x.known?"Known for "+x.known:"")+(x.group?(x.known?" · ":"")+x.group:"")})])]),seg);grid.append(card);});
  wrap.append(grid);
  const more=btn("Show 10 more artists","ghost small",()=>{const add=chooseArtists(10);if(!add.length){toast("That's every artist in the quiz");return;}QS.list=QS.list.concat(add);QS.shown=QS.list.map(x=>x.artist);renderQuiz();});
  wrap.append(el("div",{class:"row",style:"margin-top:16px;justify-content:center"},[more]));upd();
  bin.append(el("div",{class:"row"},[btn("← Back","ghost small",()=>{QS.step=1;renderQuiz();}),count]),btn("Save my taste","gold",finishQuiz));}
 q.append(el("div",{class:"qbar"},[bin]));}
function finishQuiz(){const liked=Object.values(QS.answers).filter(a=>a==="love"||a==="like").length;
 if(!Object.values(QS.sliders).some(v=>v>0)&&!liked){toast("Move at least one slider or pick an artist you like");return;}
 const firstTime=!S.start.done;
 S.quiz={done:true,sliders:QS.sliders,answers:QS.answers,shown:QS.shown,at:new Date().toISOString()};
 if(firstTime){S.start.done=true;S.metrics.ttfa=Math.round((Date.now()-openedAt)/1000);S.metrics.flow="quiz";}
 const w=S.weeks[curWeek()];if(w&&!S.albums.some(e=>e.week===w.week)&&!w.swaps&&!w.diffs){w.cur=null;w.prev=[];}
 recompute();save();closeQuiz();renderAll();show("week");toast("Taste updated. New picks will reflect it.");}

// ---------- My Taste ----------
function chipList(box,items,empty,onRemove){box.replaceChildren();if(!items.length){box.append(el("p",{class:"muted",style:"margin:0",text:empty}));return;}
 items.forEach(it=>{const kids=[document.createTextNode(it.label)];if(onRemove){const x=el("button",{type:"button","aria-label":"Remove "+it.label,text:"×"});x.addEventListener("click",()=>onRemove(it));kids.push(x);}box.append(el("span",{class:"chip"},kids));});}
function renderTaste(){if(!PV)recompute();
 const st=$("startSummary");st.replaceChildren();
 const bits=[...S.start.artists,...S.start.albums.map(a=>`${a.album} (${a.artist})`),...S.start.genres.map(id=>(SLIDERS.find(s=>s[0]===id)||[])[1])].filter(Boolean);
 const avoidTxt=(S.start.avoid||[]).map(id=>(SLIDERS.find(s=>s[0]===id)||[])[1]).filter(Boolean);
 st.append(el("p",{class:"muted",style:"margin-top:0",text:S.start.done?(bits.length?"You started with: "+bits.join(", ")+"."+(avoidTxt.length?" Avoiding: "+avoidTxt.join(", ")+".":""):"You started with the full taste quiz."):"Not set up yet."}),
  el("p",{class:"muted",text:S.quiz.done?"Refined with the full quiz. You can change your answers any time.":"Want better picks? The full quiz takes about two minutes: genre sliders plus about 20 well-known artists."}),
  el("div",{class:"row"},[btn(S.quiz.done?"Refine my taste again":"Refine my taste","",openQuiz),btn("Change starting picks","ghost",openStart)]));
 renderFavs();
 const box=$("profile");box.replaceChildren();const tot=Object.values(PV).reduce((a,b)=>a+b,0);
 Object.keys(FAM).sort((x,y)=>PV[y]-PV[x]).filter(k=>PV[k]>0).forEach(k=>{const pct=tot?Math.round(PV[k]/tot*100):0;if(!pct)return;
  const b=el("div",{class:"bar"});const i=el("i");i.style.width=pct+"%";b.append(i);box.append(el("div",{},[el("span",{text:FAM[k]}),b,el("span",{class:"muted",text:pct+"%"})]));});
 const src=[S.start.done?"your starting picks":"",S.quiz.done?"the full quiz":"",S.imp.sources.length?"your Spotify imports":"",S.favs.length?"your favourites":"",S.albums.length?"your scores":"",Object.values(S.heard).some(h=>h.stars)?"albums you've heard":""].filter(Boolean);
 $("profileNote").textContent=src.length?`Built from ${listJoin(src)}.`:"No profile yet.";
 chipList($("artists"),likedArtists().map(a=>({label:a.name,name:a.name,src:a.src})),"None yet.",it=>{if(it.src==="start")S.start.artists=S.start.artists.filter(a=>a!==it.name);else if(it.src==="quiz")delete S.quiz.answers[it.name];else{toast("Remove it from Favourite albums instead");return;}recompute();save();renderTaste();toast(it.name+" can be suggested again");});
 const nope=Object.entries(S.quiz.answers).filter(([,v])=>v==="nope").map(([a])=>a).concat(Object.keys(S.avoid));
 chipList($("avoidList"),nope.map(a=>({label:a})),"None.",it=>{if(S.quiz.answers[it.label]==="nope")delete S.quiz.answers[it.label];delete S.avoid[it.label];recompute();save();renderTaste();toast(it.label+" can be suggested again");});
 chipList($("awareList"),Object.entries(S.quiz.answers).filter(([,v])=>v==="aware").map(([a])=>({label:a})),"None. Artists you mark “Know them, haven't explored” in the quiz show here. They can still be suggested.",null);
 chipList($("heardList"),Object.entries(S.heard).map(([k,h])=>({k,h,label:`${h.album} · ${h.artist}`+(h.stars?` · ${h.stars}/5`:"")})),"None yet. Tap “I've heard this” on a pick to swap it for free.",it=>{delete S.heard[it.k];if(!Object.values(S.heard).some(o=>o.artist===it.h.artist))delete S.heardArtists[it.h.artist];recompute();save();renderTaste();toast(it.h.artist+" can be suggested again");});
 const reg=regularArtists();$("regularNote").textContent=reg.length?`${reg.length} artists you play regularly (from your imported listening history) are also never suggested.`:"";}
function renderFavs(){const fl=$("favList");fl.replaceChildren();
 if(!S.favs.length){fl.append(el("p",{class:"muted",text:"No favourites yet."}));return;}
 S.favs.forEach((f,i)=>{const x=btn("Remove","ghost small",()=>{S.favs.splice(i,1);recompute();save();renderTaste();toast("Removed "+f.album);});
  fl.append(el("div",{class:"row",style:"margin:6px 0"},[cover(f,"thumb"),el("div",{style:"flex:1;min-width:0"},[el("div",{class:"serif",style:"font-weight:600",text:f.album}),el("div",{class:"muted",text:f.artist+yr(f)})]),x]));});}
function addFav(a){if(S.favs.some(f=>f.loose===a.loose)){toast("Already a favourite");return;}
 S.favs.push(Object.assign(stripPick(a),{gl:(a.genres||[]).map(gnorm)}));recompute();save();renderTaste();toast("Added "+a.album);}
let deferredPrompt=null;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;renderInstall();});
window.addEventListener("appinstalled",()=>{deferredPrompt=null;renderInstall();toast("Installed ✓",true);});
function renderInstall(){const b=$("installBody");if(!b)return;b.replaceChildren();
 if(isStandalone()){b.append(el("p",{class:"muted",style:"margin:0",text:"✓ You're using the installed app."}));return;}
 if(deferredPrompt){b.append(el("p",{class:"muted",style:"margin-top:0",text:"Install it for a full-screen app with its own icon. It works offline too."}),btn("Install app","",async()=>{deferredPrompt.prompt();const r=await deferredPrompt.userChoice;deferredPrompt=null;renderInstall();if(r.outcome==="accepted")toast("Installing…",true);}));return;}
 if(isIOS()){b.append(el("ol",{class:"muted",style:"margin:0;padding-left:20px"},[el("li",{text:"Open this page in Safari."}),el("li",{text:"Tap the Share button."}),el("li",{text:"Choose “Add to Home Screen”, then Add."})]));return;}
 b.append(el("p",{class:"muted",style:"margin:0",text:location.protocol==="https:"||location.hostname==="localhost"?"In Chrome or Edge, use the install icon in the address bar or the menu → “Install app”.":"Installing needs the app to be hosted on an https:// address."}));}

// ---------- settings ----------
function renderSettings(){$("adventure").value=S.adventure;$("service").value=S.service||"spotify";$("flowTest").value=S.flowTest||"quick";
 $("catInfo").textContent=`${CATSRC}: ${CAT.length.toLocaleString()} albums (${CAT.filter(a=>a.sp||a.am).length.toLocaleString()} with verified listening links). Quiz bank: ${QA.length} artists.`;
 $("weekInfo").textContent="Current week: "+curWeek()+(S.weekOffset?` (shifted ${S.weekOffset} week${S.weekOffset>1?"s":""} ahead for testing)`:"")+` · v${VERSION}`;
 $("ttfa").textContent=S.metrics.ttfa!=null?`Time from opening setup to first album: ${S.metrics.ttfa}s (${S.metrics.flow==="quiz"?"full quiz":"quick start"}).`:"No onboarding timing recorded yet.";
 const src=$("sources");src.replaceChildren();
 if(S.imp.sources.length){src.append(el("div",{class:"between"},[el("b",{text:"Imported"}),btn("Clear imports","ghost small",()=>{if(confirm("Remove all imported Spotify data? Your scores stay."))clearImports();})]));
  S.imp.sources.forEach(s=>src.append(el("div",{class:"muted",text:s.kind==="history"?`${s.label} · ${s.tracks.toLocaleString()} plays · ${s.regular||0} regular artists excluded`:`${s.label} · ${s.tracks.toLocaleString()} saved tracks · taste hint only`})));}
 // quiet progress
 const t=tally();const li=levelOf(t.pts);
 $("progStats").textContent=`${t.pts.toLocaleString()} points · Level ${li+1} of ${LEVELS.length}: ${LEVELS[li][1]} · ${t.n} finished · ${earned(t).length} of ${BADGES.length} badges`;
 $("levels").replaceChildren(...LEVELS.map((l,i)=>el("div",{class:i===li?"cur":i<li?"got":"",text:`${i+1}. ${l[1]} · ${l[0].toLocaleString()}`})));
 const got=new Set(earned(t));const groups=[...new Set(BADGES.map(b=>b.group))];
 $("badges").replaceChildren(...groups.flatMap(g=>[el("div",{class:"bgroup",text:g}),el("div",{class:"badges"},BADGES.filter(b=>b.group===g).map(b=>el("div",{class:"badge"+(got.has(b.id)?" got":"")},[el("div",{class:"ico",text:b.ico}),el("b",{text:b.name}),el("span",{class:"muted",style:"font-size:12px",text:b.desc})])))]));
 renderInstall();}

// ---------- render & navigation ----------
function renderAll(){renderHeader();renderWeek();renderAlbums();renderTaste();renderSettings();}
const TABS=["week","albums","taste","settings"];let lastTab="week";
function show(t){if(t!=="settings")lastTab=t;
 document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t?"true":"false"));
 $("gearBtn").setAttribute("aria-pressed",String(t==="settings"));
 TABS.forEach(x=>{const s=$("tab-"+x);const on=x===t;s.classList.toggle("hidden",!on);if(on){s.classList.remove("section");void s.offsetWidth;s.classList.add("section");}});
 if(t==="albums")renderAlbums();if(t==="settings")renderSettings();window.scrollTo({top:0,behavior:"smooth"});}
function bind(){
 document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>show(b.dataset.tab)));
 $("gearBtn").addEventListener("click",()=>show($("tab-settings").classList.contains("hidden")?"settings":lastTab));
 $("settingsBack").addEventListener("click",()=>show(lastTab));
 $("file").addEventListener("change",e=>{readImportFiles(e.target.files);e.target.value="";});
 const drop=$("drop");
 drop.addEventListener("dragover",e=>{e.preventDefault();drop.classList.add("over");});
 drop.addEventListener("dragleave",()=>drop.classList.remove("over"));
 drop.addEventListener("drop",e=>{e.preventDefault();drop.classList.remove("over");readImportFiles(e.dataTransfer.files);});
 $("demo").addEventListener("click",()=>applyImport(importCSV("Track URI,Track Name,Artist Name(s),Album Name,Release Date,Genres\nx1,Song A,Arctic Monkeys,AM,2013,\"garage rock,modern rock,permanent wave,rock,sheffield indie\"\nx2,Song B,Arctic Monkeys,Favourite Worst Nightmare,2007,\"garage rock,modern rock,rock,sheffield indie\"\nx3,Song C,The Strokes,Is This It,2001,\"alternative rock,garage rock,modern rock,rock\"\nx4,Song D,Oasis,(What's the Story) Morning Glory?,1995,\"beatlesque,britpop,madchester,rock\"\nx5,Song E,The 1975,The 1975,2013,\"pop,indie pop,modern alternative rock\"\nx6,Song F,Fleetwood Mac,Rumours,1977,\"album rock,classic rock,rock,soft rock\"\nx7,Song G,Radiohead,In Rainbows,2007,\"alternative rock,art rock,melancholia,permanent wave,rock\"","Sample data")));
 const fs=$("favSearch"),fr=$("favResults");let ft=null;
 fs.addEventListener("input",()=>{clearTimeout(ft);ft=setTimeout(()=>{const q=norm(fs.value);fr.replaceChildren();if(q.length<2)return;
  const hits=CAT.filter(a=>a.s.includes(q)).slice(0,8);
  if(!hits.length){fr.append(el("p",{class:"muted",text:"No match. Add it by hand below."}));return;}
  const box=el("div",{class:"results"});hits.forEach(a=>{const b=el("button",{type:"button"},[el("span",{style:"flex:1",text:`${a.album} · ${a.artist}${yr(a)}`}),el("span",{class:"muted",text:"+ Add"})]);b.addEventListener("click",()=>{addFav(a);fs.value="";fr.replaceChildren();fs.focus();});box.append(b);});fr.append(box);},120);});
 $("favForm").addEventListener("submit",e=>{e.preventDefault();const artist=$("favArtist").value.trim(),album=$("favAlbum").value.trim();if(!artist||!album)return;
  addFav({loose:looseOf(artist,album),artist,album,year:null,genres:[],tags:Object.keys(artistTaste(artist).fams)});$("favArtist").value="";$("favAlbum").value="";});
 $("adventure").addEventListener("change",e=>{S.adventure=e.target.value;save();toast("Saved. Applies to your next swap");});
 $("service").addEventListener("change",e=>{S.service=e.target.value;save();renderWeek();toast("Listening links will open "+SVC[S.service]);});
 $("flowTest").addEventListener("change",e=>{S.flowTest=e.target.value;save();toast("Saved for the next onboarding run");});
 $("rerunStart").addEventListener("click",()=>{S.flowTest==="quiz"?openQuiz():openStart();});
 $("catFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{
  const data=rowsFromCSV(t);if(!data){toast("Couldn't find Artist and Album columns");return;}buildCat(data,f.name);artistIndex=null;
  try{localStorage.setItem(CATKEY,JSON.stringify({label:f.name,rows:data}));toast(`Loaded ${CAT.length.toLocaleString()} albums`);}catch(err){toast("Loaded for this session only (storage full)");}
  recompute();renderAll();});e.target.value="";});
 $("catReset").addEventListener("click",async()=>{try{localStorage.removeItem(CATKEY);}catch(e){}await loadCat();artistIndex=null;recompute();renderAll();toast("Using the built-in catalogue");});
 $("skipWeek").addEventListener("click",()=>{S.weekOffset++;save();renderAll();show("week");toast("Jumped to "+weekLabel(curWeek()));});
 $("resetWeek").addEventListener("click",()=>{S.weekOffset=0;save();renderAll();toast("Back to the real date");});
 $("wipe").addEventListener("click",()=>{if(confirm("Delete your taste, picks, scores, notes and rankings?")){S=DEF();save();recompute();renderAll();show("week");toast("All data deleted");}});
 $("exportBtn").addEventListener("click",()=>{const b=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});const u=URL.createObjectURL(b);const a=el("a",{href:u,download:`album-of-the-week-backup-${today()}.json`});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);toast("Backup downloaded");});
 $("importBackup").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d||typeof d.weeks!=="object")throw 0;
  if(d.v===7){S=Object.assign(DEF(),d);["start","quiz","imp","ladder","allt","spin","stats","metrics"].forEach(k=>S[k]=Object.assign(DEF()[k],S[k]||{}));}
  else{localStorage.setItem("aotw-v6",t);localStorage.removeItem(KEY);loadState();}
  recompute();save();renderAll();toast("Backup restored");}catch(err){toast("That file isn't a valid backup");}});e.target.value="";});
 document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(QS)closeQuiz();else if(QST)closeStart();});}

async function init(){loadState();bind();
 if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 try{await loadQuizArtists();await loadCat();}
 catch(e){$("pickCard").replaceChildren(el("h2",{text:"Can't load the catalogue"}),el("p",{text:location.protocol==="file:"?"This app needs to be opened from a web address, not straight from a file. See README.md for a one-line way to run it locally.":"Check your connection and reload."}));return;}
 recompute();renderAll();
} // first-time visitors stay on the welcome screen until they choose to start
window.__aotw={get S(){return S;},get PV(){return PV;},famWeights,draw,recompute,tally,spinDue,blockedIds,looseOf,artistIds,normAlbum,pool,openStart,avoidFams,markHeard,stripPick,save,alltItems,get CAT(){return CAT;},curWeek};
init();
})();
