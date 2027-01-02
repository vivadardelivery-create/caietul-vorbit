{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let fl='';for(let i=0;i<150;i++){const x=(i*83)%1200,y=258+(i*37)%70;fl+=`<circle cx="${x}" cy="${y}" r="${3+y/90}"/>`}$('fl').innerHTML=fl;

const TY={erbicid:'Erbicid',fungicid:'Fungicid',insecticid:'Insecticid',acaricid:'Acaricid'};
const CU=[['porumb','Porumb'],['grau(?!nt)|griu','Grâu'],['rapit','Rapiță'],['floarea|floare','Floarea-soarelui'],['orzoaic','Orzoaică'],['orz','Orz'],['ovaz','Ovăz'],['secar','Secară'],['triticale','Triticale'],['sorg','Sorg'],['soia|soie','Soia'],['mazare|mazarea','Mazăre'],['fasole','Fasole'],['lucern','Lucernă'],['cartof','Cartofi'],['sfecl','Sfeclă'],['vita(?=$| de)|vie$|via$|vii$|viile|vitei|struguri','Viță-de-vie'],['livad|livez','Livadă'],['meri$|merii|marul$','Meri'],['pruni','Pruni'],['ciresi','Cireși'],['visini','Vișini'],['peri$|perii','Peri'],['piersic','Piersici'],['caisi','Caiși'],['nuci$|nucii','Nuci'],['rosii|tomate','Roșii'],['ardei','Ardei'],['castravet','Castraveți'],['ceapa|cepei','Ceapă'],['gogosar','Gogoșari'],['salata|salate','Salată'],['spanac','Spanac'],['dovle','Dovlecei'],['ridich','Ridichi'],['telina','Țelină'],['marar','Mărar'],['patrunjel','Pătrunjel'],['conopid','Conopidă'],['broccoli','Broccoli'],['usturoi','Usturoi'],['varza|verzei','Varză'],['morcov','Morcovi'],['vinete','Vinete'],['pepen','Pepeni'],['capsun','Căpșuni'],['pajist|faneat|pasune','Pajiște']].map(([r,n])=>[new RegExp('^(?:'+r+')'),n]);
const cultOf=w=>(CU.find(c=>c[0].test(w))||[])[1];
const Q={prod:'Ce produs ai folosit?',nume:'Cum se numește? Uită-te pe bidon.',doza:'Cât ai dat la hectar?',unit:'Litri sau kilograme?',total:'La hectar sau în total?',cult:'Ce cultură ai stropit?',ha:'Pe câte hectare?',parc:'Pe ce parcelă ai stropit?',data:'Când ai stropit?',fix:'Ce schimbăm?',cat:'Cât produs ai pus?',totals:'În total, la pompă sau la hectar?',pompa:'Câți litri are pompa?',sol:'Câți litri de apă ai folosit în total?',mp:'Pe câți metri pătrați?',solar:'În care solar?',agent:'Pentru ce ai stropit?'};
/* in solar aceleasi intrebari se pun cu alte cuvinte */
const QS={doza:'cat',total:'totals',ha:'mp',parc:'solar'};const qkey=(k,d)=>d&&d.s&&QS[k]||k;
let MOD='',SOL=false;const SRE=/\b(?:solar(?:ul|ului|ii|iul|iile|e)?|ser[aei]|mp|metri|metrii)\b/;
const AG=[['mana(?! dreapta| stanga)|manei','mană'],['fainare|fainarea|fainarii','făinare'],['paianjen(?:ul|ului|i|ii|ilor)?(?: rosu| rosii)?','păianjen'],['musculita(?: alba)?|musculitei(?: albe)?','musculiță albă'],['tuta(?: absoluta)?|molia tomatelor','Tuta absoluta'],['afide|afidele|afidelor|paduchi|paduchii|paduchilor','afide'],['trips|tripsi|tripsii|tripsilor|tripsului','tripși'],['putregai(?:ul|ului)?(?: cenusiu)?|botrytis','putregai cenușiu'],['patar(?:e|ea|ii)(?: cafenie| neagra| bruna)?|alternarioz\\w*','pătarea frunzelor'],['nematozi|nematozii|nematozilor','nematozi'],['omizi|omizile|omida|omizilor','omizi'],['gandac(?:ul|ului|i|ii)?(?: de colorado| din colorado)?','gândac'],['buruieni|buruienile|buruiana|buruienilor','buruieni'],['rapan(?:ul)?','rapăn'],['rugina|ruginii','rugină'],['septorioz\\w*','septorioză'],['fuzarioz\\w*','fuzarioză'],['coropisnit\\w*','coropișnițe'],['melci|melcii|melcilor|limacsi','melci']].map(([r,n])=>[new RegExp('(?:\\b(?:contra|impotriva|pentru|de|la|si)\\s+)*(?<!cu )\\b(?:'+r+')\\b'),n]);
const fmt=n=>n.toLocaleString('ro-RO',{maximumFractionDigits:2});
const dstr=d=>d.toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'});
const day=k=>{const d=new Date();d.setDate(d.getDate()-k);return dstr(d)};
const N='(\\d+(?:\\.\\d+)?)',U='(?:de )?(litri|litru|l|kilograme|kilogram|kile|kil|kg|grame|gram|g|mililitri|mililitru|ml)\\b',HA='(?:hectare|hectarele|hectar|hectarul|ha)\\b';
const unit=u=>/^l/.test(u)?'l':/^k/.test(u)?'kg':/^m/.test(u)?'ml':'g';
const uname=(q,u)=>q>=1000&&(u==='ml'||u==='g')?uname(q/1000,u==='ml'?'l':'kg'):fmt(q)+' '+(u==='l'?(q===1?'litru':'litri'):u);
const cap=s=>s.replace(/(^|\s)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ De (?=\S)/g,' de ');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* pune inapoi diacriticele asa cum le-a auzit telefonul */
let DIA={};const learn=raw=>{DIA={};for(const w of raw.toLowerCase().split(/[^\p{L}]+/u))if(w)DIA[norm(w)]=w};const dia=s=>s.replace(/[a-z]+/g,w=>DIA[w]||w);

const W1={zero:0,unu:1,una:1,doi:2,doua:2,trei:3,patru:4,cinci:5,sase:6,sapte:7,opt:8,noua:9,zece:10,unsprezece:11,doisprezece:12,douasprezece:12,treisprezece:13,paisprezece:14,cincisprezece:15,saisprezece:16,saptesprezece:17,optsprezece:18,nouasprezece:19},W10={douazeci:20,treizeci:30,patruzeci:40,cincizeci:50,saizeci:60,saptezeci:70,optzeci:80,nouazeci:90};
function nums(t){
  t=t.replace(/\b([1-9]\d{0,2})\.(\d{3})\b/g,'$1$2').replace(/\b([1-9]\d{0,2}) (000)\b/g,'$1$2').replace(/\bo mie\b/g,'unu mie');
  t=t.replace(/\b(?:un|o)(?= (?:suta|litru|hectar|kil|kg|jumat|gram|mililitru|sfert))/g,'unu');
  const a=t.split(' '),r=[];
  for(let i=0;i<a.length;){
    let v=null,j=i,big=0;const w=()=>a[j];
    if(/^mi[ae]$/.test(w())){big=1000;j++}
    else if(a[j+1]&&/^mii|mie$/.test(a[j+1])&&(w() in W1||/^\d{1,3}$/.test(w()))){big=1000*(w() in W1?W1[w()]:+w());j+=2}
    else if(w() in W10&&a[j+1]==='de'&&a[j+2]==='mii'){big=1000*W10[w()];j+=3}
    if((w() in W1)&&/^sut[ae]$/.test(a[j+1]||'')){v=W1[w()]*100;j+=2}
    else if(w()==='suta'){v=100;j++}
    if(w() in W10){v=(v||0)+W10[w()];j++;if(w()==='si'&&W1[a[j+1]]<10&&a[j+1]!=='zero'){v+=W1[a[j+1]];j+=2}}
    else if(w() in W1){v=(v||0)+W1[w()];j++}
    if(big&&v===null&&/^\d{1,3}$/.test(w()||'')){v=+w();j++}
    if(v===null&&!big){r.push(a[i++]);continue}
    r.push((v||0)+big);i=j;
  }
  return r.join(' ').replace(/(\d+) (?:virgula|punct) (\d+)/g,'$1.$2').replace(/(\d+) si (?:1 )?(?:jumatate|jumate)\b/g,(m,n)=>+n+.5)
    .replace(new RegExp(N+' ((?:de )?(?:litri|litru|l|kilograme|kilogram|kile|kil|kg|hectare|hectar|ha)) (?:si )?(?:1 )?(?:jumatate|jumate)\\b(?! de)','g'),(m,n,u)=>(+n+.5)+' '+u)
    .replace(/\b(?:1 )?(?:jumatate|jumate|juma) (?:de )?/g,'0.5 ').replace(/\b(?:1 )?sfert (?:de )?/g,'0.25 ');
}
const STOP=new Set('solar solarul solarului solariul sera solarii metri mp pompa vermorel atomizor pe la in azi ieri alaltaieri astazi cu am si de pentru dimineata aseara seara contra impotriva din ora acum ca sa parcela sola tarlaua lotul stropit dat hectar hectare'.split(' '));
const DROP=new Set('1 niste un o solutie solutia substanta produs produsul produsului numele cheama numeste se este e ala asta cu am folosit dat pus aplicat erbicid erbicidul fungicid fungicidul insecticid insecticidul acaricid acaricidul ceva de cred'.split(' '));
const VB=new Set('a au e era m mi apoi dupa mai nu gata asta aia atat'.split(' '));
function nameIn(s){
  const W=s.trim().split(/\s+/),o=[];let i=0,rest='';
  for(;i<W.length;i++){const w=W[i];
    if(!o.length&&DROP.has(w))continue;
    if(w==='de'&&o.length){const x=W[i+1]||'';if(!/^[a-z]{3}/.test(x)||STOP.has(x)||(cultOf(x)&&!/^(ulei|extract|zeama)/.test(o[0])))break;o.push(w,x);i++;continue}
    if(w==='si'&&o.length&&!VB.has(W[i+1])){rest=nameIn(W.slice(i+1).join(' '));break}
    if(!w||w==='|'||STOP.has(w)||cultOf(w))break;
    o.push(w);if(o.length>=5)break}
  const n=o.join(' ');if(!/[a-z]{3}/.test(n))return'';
  return cap(dia(n)).replace(/\b(sg|ec|wg|sc|od|wp|sl)\b/gi,x=>x.toUpperCase())+(rest?' + '+rest:'')
}
function parse(raw,ask){
  learn(raw);raw=raw.replace(/m²|\bm2\b/gi,' mp ');
  let t=' '+raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)[,.](\d)/g,'$1.$2').replace(/[^a-z0-9.,\/ ]/g,' ').replace(/[,;]|\.(?!\d)/g,' | ').replace(/(\d)([a-z])/g,'$1 $2').replace(/\s+/g,' ').trim()+' ';
  t=nums(t.trim());const all=t,o={};let m;
  o.skip=/\bnu (?:mai )?(?:stiu|conteaza|retin|tin minte)\b|\bsari\b|\bfara nume\b/.test(t);
  o.yes=/^(?:da|corect|e corect|e bine|este bine|asa e|ok|okay|gata|salveaza|exact|perfect|bine)\b/.test(t);o.no=!o.skip&&/^(?:nu|gresit|nu e|stai)\b/.test(t);
  const eat=(re,f)=>{const x=t.match(re);if(!x)return false;if(f(x)===false)return false;t=t.slice(0,x.index)+' | '+(x.mid||'')+' | '+t.slice(x.index+x[0].length);return true};
  // zi si ora
  const MO=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'],WD=['duminica','luni','marti','miercuri','joi','vineri','sambata'];
  eat(new RegExp('(?:pe |in )?\\b(\\d{1,2}) ('+MO.join('|')+')\\b'),x=>{if(+x[1]<1||+x[1]>31)return false;const n=new Date(),d=new Date(n.getFullYear(),MO.indexOf(x[2]),+x[1]);if(d>n)d.setFullYear(n.getFullYear()-1);o.data=dstr(d)})
  ||eat(/\bacum (\d{1,2}) (?:de )?zile\b/,x=>{o.data=day(+x[1])})||eat(/\balaltaieri\b/,()=>{o.data=day(2)})||eat(/\b(?:ieri|aseara)(?: dimineata| seara)?\b/,()=>{o.data=day(1)})||eat(/\b(?:azi|astazi|acum)(?: dimineata)?\b/,()=>{o.data=day(0)})
  ||eat(new RegExp('\\b('+WD.join('|')+')\\b'),x=>{const k=(new Date().getDay()-WD.indexOf(x[1])+7)%7||7;o.data=day(k)});
  eat(/(?:la |pe la )?\bora (\d{1,2})(?:[:. ](\d{2}))?\b/,x=>{if(+x[1]>23||+(x[2]||0)>59)return false;o.ora=x[1].padStart(2,'0')+':'+(x[2]||'00')})||eat(/\bla (\d{1,2}) (?:dimineata|seara)\b/,x=>{const h=+x[1]+(/seara/.test(x[0])&&+x[1]<12?12:0);if(h<24)o.ora=String(h).padStart(2,'0')+':00'});
  // parcela
  if(SOL)eat(/\b(solarul|solariul|solar|sera)(?: (?:numarul|numaru|nr) ?| )(\d+)\b(?! (?:de )?(?:m|metri|mp|litri|l|ml|g|kg|grame|mililitri|pompe|pompa|vermorele)\b)/,x=>{o.parc=(x[1]==='sera'?'Sera ':'Solarul ')+x[2]})||eat(/\b(solarul|solariul|sera) (?!(?:are|e|este|avea|meu|cu) )([a-z ]{3,30}?)(?= \||$| cu | am | la | pe | \d)/,x=>{const W=x[2].split(' '),k=W.findIndex(w=>cultOf(w)),n=(k<0?W:W.slice(0,k)).join(' ').replace(/ ?\b(?:de|cu|din|si)$/,'').trim();x.mid=k<0?'':W.slice(k).join(' ');if(n.length>2)o.parc=(x[1]==='sera'?'Sera ':'Solarul ')+dia(n)});
  eat(/\b(?:parcela|sola|tarlaua|tarla|lotul)(?: (?:numarul|numaru|nr) ?| )(\d+)\b/,x=>{o.parc='Parcela '+x[1]})||eat(/\b(?:parcela|sola|tarlaua|lotul) ([a-z ]{3,30}?)(?= \||$| cu | am | \d)/,x=>{o.parc='Parcela '+dia(x[1].trim())});
  // boli si daunatori
  for(const[re,n]of AG){if(eat(re,()=>{})){o.ag=o.ag?o.ag+', '+n:n}}
  // pompa si apa
  if(ask==='pompa'||ask==='sol'){m=t.match(new RegExp(N+' (?:de )?(?:pompe|pompa|vermorele|rezervoare)\\b'));if(m)o.pompe=+m[1];else if(m=t.match(new RegExp(N)))o[ask==='pompa'?'apaN':'sol']=+m[1]||undefined;for(const k in o)if(o[k]===undefined)delete o[k];return o}
  eat(new RegExp('(?:am facut |am dat |cu )?'+N+' (?:de )?(?:pompe|vermorele|rezervoare)\\b'),x=>{o.pompe=+x[1]});
  // metri patrati, lungime pe latime
  const PM='(?:de )?(?:metri patrati|metrii patrati|metri|metrii|mp)\\b';let mie=0;
  eat(new RegExp('(?:la|pe) (?:fiecare )?'+N+' '+PM),x=>{if(!(+x[1]===1000&&/\bmia de metri/.test(norm(raw))))return false;mie=1;x.mid='la hectar'});
  if(SOL)eat(new RegExp('\\b'+N+' (?:(?:de )?metri )?(?:pe|x|ori) '+N+'(?: '+PM+')?'),x=>{if((!/metri/.test(x[0])&&ask!=='ha')||+x[1]>300||+x[2]>300)return false;o.ha=x[1]*x[2]/1e4});
  let mpin=0;if(!o.ha)eat(new RegExp('(?:(?:la|pe) )?'+N+' '+PM),x=>{if(!(+x[1]>=10))return false;o.ha=+x[1]/1e4;mpin=1});
  // cantitate
  const amt=(q,u,per)=>{if(!(+q>0))return false;o.q=+q;o.u=unit(u);o.per=per};
  eat(new RegExp(N+' '+U+'([a-z ]{0,30}?) (?:la|in) '+N+' (?:de )?(?:litri|litru|l) (?:de )?apa\\b'),x=>{if(amt(x[1],x[2],'apa')===false)return false;o.apa=+x[4];x.mid=x[3]});
  eat(new RegExp('(?:cu |in |la )?'+N+' (?:de )?(?:litri|litru|l) (?:de )?apa( (?:la|pe) (?:1 )?'+HA+')?'),x=>{if(!x[2])o.sol=+x[1]});
  if(!o.per)eat(new RegExp(N+' '+U+'([a-z ]{0,30}?) (?:la|in|pe) (?:fiecare |o |1 )?(?:pompa|vermorel\\w*|atomizor\\w*|rezervor\\w*)(?: (?:de|are) '+N+' ?(?:litri|l)?)?'),x=>{if(amt(x[1],x[2],'apa')===false)return false;x.mid=x[3];if(x[4])o.apa=+x[4]});
  eat(new RegExp('\\b(?:pompa|vermorel\\w*|atomizor\\w*) (?:de|are) '+N+' ?(?:litri|l)?\\b'),x=>{o.apaN=+x[1]});
  if(!o.per)eat(new RegExp(N+' '+U+'((?: [a-z0-9]+){0,5}?) ?(?:la|pe|\\/|pentru) ?(?:1 |fiecare )?(?:hectar|ha)\\b'),x=>{if(/ (?:la|pe) /.test(x[3]+' '))return false;x.mid=x[3];return amt(x[1],x[2],'ha')})
   ||eat(new RegExp('(?:la|pe) (?:1 )?(?:hectar|ha)\\b([a-z ]{0,16}?) '+N+' '+U),x=>amt(x[2],x[3],'ha'))
   ||eat(new RegExp(N+' '+U+'((?: [a-z0-9]+){0,5}?) (?:la|pe|pentru) (?:toate )?(?:cele |alea )?'+N+' (?:de )?'+HA),x=>{x.mid=x[3];o.ha=+x[4];return amt(x[1],x[2],'total')})
   ||eat(new RegExp(N+' '+U),x=>amt(x[1],x[2],ask==='doza'&&!SOL?'ha':/\b(?:in|cu) total|in tot\b/.test(all)?'total':''));
  if(mie&&o.q){o.q*=10;o.per='ha'}
  if(!o.q&&ask==='doza'&&(m=t.match(new RegExp('^'+N+'$'))))o.bare=+m[1];
  if(ask==='unit'&&(m=all.match(/\b(litri|litru|kilograme|kilogram|kile|kg|grame|mililitri|ml)\b/))&&!o.q)o.unit=unit(m[1]);
  if(ask==='total'&&!o.q)o.which=/pomp|vermorel|atomiz|rezervor/.test(all)?'apa':/total|\btot\b|toat/.test(all)?'total':/hectar/.test(all)?'ha':'';
  // suprafata
  eat(new RegExp(N+' (?:de )?'+HA),x=>{if(!(+x[1]>0))return false;o.ha=+x[1]})||eat(new RegExp(N+' (?:de )?ari\\b'),x=>{o.ha=+x[1]/100})||eat(/\b(?:un|1) hectar\b/,()=>{o.ha=1});
  if(!o.ha&&ask==='ha'&&(m=t.match(new RegExp(N)))&&(!SOL||+m[1]>=20))o.ha=(SOL?+m[1]/1e4:+m[1])||undefined;
  // cultura
  t=t.replace(/\b((?:ulei|extract)(?:ul)? de) [a-z]+/g,(m,a)=>{o.oil=m;return a+' #'});
  for(const w of t.split(/\s+/)){const c=cultOf(w);if(c&&(!o.cult||o.no))o.cult=c}
  // produs
  if(o.oil){t=t.replace(/\b(?:ulei|extract)(?:ul)? de #/,o.oil);delete o.oil}
  for(const k in TY)if(all.includes(k))o.tip=TY[k];
  if(ask!=='parc'&&ask!=='cult'&&ask!=='agent'){
    const P=[/\bde nume ([^|]+)/,/\b(?:erbicid|fungicid|insecticid|acaricid)(?:ul|ului)? ([^|]+)/,/\bcu ([^|]+)/,/\|\s*de ([a-z][^|]*)/,/\bam (?:mai )?(?:dat|pus|folosit|aplicat|bagat)(?: cu)? ([^|]+)/];
    for(const re of P){for(const x of t.matchAll(new RegExp(re.source,'g'))){const n=nameIn(x[1]);if(n){o.nume=n;break}}if(o.nume)break}
  }
  if(!o.nume&&o.q&&(!ask||ask==='prod')&&(m=t.match(/^([a-z][^|]*)/))&&!/^(?:buna|salut|pai|deci|cam|vreo|am|m|ma|da|nu|uite|asculta|zi|noroc|alo|eu|noi|scrie|noteaza|trece|pune)\b/.test(t))o.nume=nameIn(m[1]);
  for(const k of Object.keys(o))if(o[k]===undefined||o[k]==='')delete o[k];
  return o;
}
const has=o=>['nume','tip','q','bare','unit','which','cult','ha','parc','data','ora','ag','sol','apaN','pompe'].some(k=>k in o);
/* un pas de discutie: primeste ciorna, intrebarea curenta si textul; intoarce ce raspunde */
function step(d,ask,raw){
  SOL=d?!!d.s:MOD==='solar'||(MOD!=='camp'||/\bsolar|\bsera\b/.test(norm(raw)))&&SRE.test(norm(raw).replace(/m²|\bm2\b/g,'mp'));
  const o=parse(raw,ask),clean=raw.replace(/[.!?]+$/,'').trim();
  if(d&&ask==='ok'&&o.yes&&!has(o))return{save:d};
  if(d&&o.no&&(!has(o)))return{d,ask:'fix'};
  d={...(d||{data:day(0),...(SOL?{s:1}:{})})};
  if(o.skip&&ask==='nume'){d.prod=(d.tip||'Produs')+' (nume nespus)'}
  else if(o.skip&&ask==='prod'){d.tip=d.tip||'Produs';d.prod='Produs (nume nespus)'}
  else if(d.s&&ask==='parc'&&/\bunul\b|\bun singur\b/.test(norm(raw)))d.parc='Solarul meu';
  else if(o.skip&&ask==='parc')d.parc=d.s?'solar nespus':'parcelă nespusă';
  else if(o.skip&&ask==='agent')d.ag='-';
  else if(o.skip&&ask==='sol')d.sol=0;
  else if(o.skip&&ask==='pompa'){d.apa=0;d.sol=0}
  else if(o.skip&&/^(?:doza|unit|total)$/.test(ask)){d.noq=1;for(const k of FIX.doza)if(k!=='noq')delete d[k]}
  else if(o.skip&&ask==='ha'){d.ha=0;d.noha=1}
  else if(o.skip&&ask==='cult')d.cult='Cultură nespusă';
  else{
    if(ask==='nume'||ask==='prod'){if(!o.nume&&!o.q&&!o.ha&&!o.cult&&!o.tip&&!o.data){const n=nameIn(norm(clean).replace(/[^a-z0-9 -]/g,' '));if(n&&!o.no&&!o.yes)o.nume=n}}
    if(ask==='cult'&&!o.cult&&!has(o)&&!o.no&&!o.yes&&/\p{L}{3}/u.test(clean))o.cult=cap(clean.replace(/^(?:la|pe|de|un|o)\s+/i,'').slice(0,30));
    if(ask==='parc'&&!/\d/.test(o.parc||'')&&!o.no&&!o.yes&&!o.q&&!o.data){const P=d.s?(/\bser[ae]\b/.test(norm(raw))?'Sera ':'Solarul '):'Parcela ';const n=clean.replace(/^(?:pe\s+|[iî]n\s+)?(?:(?:parcela|sola|tarlaua|lotul|solarul|solariul|solar|sera)(?=\s|$))?\s*/iu,'').slice(0,40),k=nums(norm(n)).replace(/^(?:numarul|numaru|nr) /,'');if(n){o.parc=P+(/^\d+$/.test(k)?k:n);delete o.cult;delete o.ha}}
    if(ask==='agent'&&!o.ag&&!o.no&&!o.yes&&!o.q&&/\p{L}{3}/u.test(clean))o.ag=clean.toLowerCase().replace(/^(?:(?:am stropit|contra|împotriva|impotriva|pentru|de|la)\s+)+/,'').slice(0,40);
    if(d.q&&!d.per&&/^\s*(?:la|pe) hectar/i.test(raw))o.which='ha';
    if(!has(o))return{d,ask:ask||'prod',miss:1};
    if(o.tip)d.tip=o.tip;
    if(o.nume)d.prod=o.nume+(d.tip&&d.tip!=='Produs'&&!o.nume.toLowerCase().includes(d.tip.toLowerCase())?` (${d.tip.toLowerCase()})`:'');
    if('q'in o||'bare'in o)delete d.noq;if(o.ha)delete d.noha;
    if('q'in o){d.q=o.q;d.u=o.u;d.per=o.per||'';d.apa=o.apa;delete d.sol;delete d.bare}
    if(o.apaN)d.apa=o.apaN;
    if('sol'in o)d.sol=o.sol;
    if(o.pompe)d.pompe=o.pompe;
    if(o.ag)d.ag=o.ag;
    if('bare'in o)d.bare=o.bare;
    if(o.unit&&d.bare){d.q=d.bare;d.u=o.unit;d.per=d.s?'':'ha';delete d.bare}
    if(o.which)d.per=o.which;
    else if(d.q&&!d.per&&/\b(?:la|pe) hectar/i.test(raw)&&!('q'in o))d.per='ha';
    for(const k of['cult','ha','parc','data','ora'])if(o[k])d[k]=o[k];
  }
  if(d.per==='apa'&&d.pompe&&d.apa){d.sol=d.pompe*d.apa;delete d.pompe}
  return{d,ask:next(d)};
}
const next=d=>!d.prod?(d.tip?'nume':'prod'):d.noq?next2(d):d.bare?'unit':!d.q?'doza':!d.per?'total':d.per==='apa'&&d.apa===undefined?'pompa':d.per==='apa'&&d.s&&d.sol===undefined?'sol':next2(d);
const next2=d=>!d.cult?'cult':!d.ha&&!d.noha?'ha':!d.parc?'parc':d.s&&!d.ag?'agent':'ok';
function dose(d){if(d.noq)return'cantitate nespusă';if(!d.q||!d.per)return d.q?uname(d.q,d.u):'';if(d.per==='apa')return uname(d.q,d.u)+(d.apa?' la '+fmt(d.apa)+' litri de apă':' la pompă')+(d.sol&&d.apa?', '+fmt(d.sol)+' litri de apă în total':'');if(d.per==='ha')return uname(d.q,d.u)+' la hectar';return uname(d.q,d.u)+' în total'+(d.ha?', adică '+uname(Math.round(d.q/d.ha*100)/100,d.u)+' la hectar':'')}
const area=(ha,s)=>!ha?'suprafață nespusă':s?fmt(Math.round(ha*1e4))+' mp':fmt(ha)+(ha===1?' hectar':' hectare');
/* cantitatea totala folosita si doza la hectar, pentru registrul oficial */
const used=d=>!d||!d.q?0:d.per==='total'?d.q:d.per==='ha'?d.q*(d.ha||0):d.per==='apa'&&d.apa&&d.sol?d.q*d.sol/d.apa:0;

const EXS={camp:['Am stropit 3 hectare de porumb cu Erbicid Lan, 2 litri la hectar, pe parcela 5','Am dat ieri la grâu fungicid','Am pus 10 litri de Erbicid Lan pe 5 hectare de rapiță'],solar:['Am stropit roșiile din solarul 2 cu Fungicid Brumar, 80 ml în total, pe 1000 de metri, de mană','Am dat ieri la castraveți Fungicid Brumar, 20 ml la pompa de 10 litri','Am stropit ardeii cu Insecticid Brazdă contra afidelor']};
let S={log:[],d:null,ask:'',rows:[],ex:0,form:{}};
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('caiet.'+k);localStorage.setItem('caiet.'+k,v)}catch{return null}};
try{const v=JSON.parse(store('rows')||'[]');if(Array.isArray(v))S.rows=v.filter(x=>x&&x.prod&&x.doza&&x.cult&&Number.isFinite(x.ha)&&x.data).map(x=>({...x,parc:typeof x.parc==='number'?'Parcela '+x.parc:String(x.parc||'')}))}catch{}
/* Contor: numara doar pasi (deschis, microfon, proba...), o data pe telefon. Nu trimite niciun cuvant din ce spune omul. */
const CNT='https://abacus.jasoncameron.dev/hit/caietul-vorbit-ro/',DONE={};
const count=k=>{
  if(DONE[k]||store('n.'+k)||store('eu')==='1'||navigator.webdriver&&!window.TESTC||!/github\.io$/.test(location.hostname)&&!window.TESTC)return;
  DONE[k]=1;const m=/^(?:foaia|whatsapp|exemplu)$/.test(k)?'':'-'+(MOD||'nespus'),go=u=>fetch(CNT+u,{keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'});
  try{go(k+m).then(x=>{if(!x.ok)throw 0;store('n.'+k,'1');if(k==='deschis'||k==='gata')return go('zi-'+new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'})+'-'+k)}).catch(()=>{DONE[k]=0})}catch{}};
const HELLO=()=>MOD==='solar'?'Bună! Ce ai stropit în solar?':MOD?'Bună! Ce ai stropit?':'Bună! Unde lucrezi, la câmp sau în solar?';
{const u=/[?&](solar|camp)\b/.exec(location.search),v=u?u[1]:store('mod');if(v==='solar'||v==='camp'){MOD=v;store('mod',v)}}
/* Cine vine din Facebook in Chrome a fost deja numarat acolo. */
{const u=/[?&]mic=([df])/.exec(location.search);if(u){DONE.deschis=1;store('n.deschis','1');if(u[1]==='f'){DONE.mic=1;store('n.mic','1')}}}
count('deschis');
function setMode(m,keep){MOD=m;store('mod',m);if(!keep){S.d=null;S.edit=false;S.ask='';S.log=[];S.ex=0;hush()}try{history.replaceState(null,'','?'+m)}catch{}draw()}

const say=(t,me,k)=>S.log.push({t,me,k});
const HELP={prod:'Nu am înțeles. Spune numele produsului.',nume:'Nu am înțeles. Spune numele de pe bidon sau apasă „Nu știu”.',doza:'Nu am înțeles. Spune, de exemplu: 2 litri la hectar. Sau apasă „Nu știu” și completezi tu pe foaie.',unit:'Nu am înțeles. Alege mai jos.',total:'Nu am înțeles. Alege mai jos.',cult:'Nu am înțeles. Spune, de exemplu: porumb.',ha:'Nu am înțeles. Spune un număr, de exemplu: 3 hectare. Sau apasă „Nu știu” și completezi tu pe foaie.',parc:'Nu am înțeles. Spune parcela sau apasă „Nu știu”.',data:'Nu am înțeles. Spune, de exemplu: ieri.',cat:'Nu am înțeles. Spune, de exemplu: 50 de mililitri. Sau apasă „Nu știu” și completezi tu pe foaie.',totals:'Nu am înțeles. Alege mai jos.',pompa:'Nu am înțeles. Spune, de exemplu: 16 litri.',sol:'Nu am înțeles. Spune, de exemplu: 60 de litri.',mp:'Nu am înțeles. Spune, de exemplu: o mie de metri. Sau apasă „Nu știu” și completezi tu pe foaie.',solar:'Nu am înțeles. Spune, de exemplu: solarul 2.',agent:'Nu am înțeles. Spune, de exemplu: mană.',ok:'Nu am înțeles. E bine ce am scris? Apasă DA sau NU.',fix:'Nu am înțeles. Alege mai jos ce schimbăm.'};
function ask(k){S.ask=k;const d=S.d;say(k==='ok'?`Am înțeles așa:\n${d.prod}\n${dose(d)}\n${d.cult}, ${area(d.ha,d.s)}\n${cap1(d.parc)}\n${d.ag&&d.ag!=='-'?'Pentru: '+d.ag+'\n':''}${d.data}${d.ora?', ora '+d.ora:''}\n\nE bine?`:Q[qkey(k,d)],0,qkey(k,d));draw(1)}
const cap1=t=>t.charAt(0).toUpperCase()+t.slice(1);
function send(raw){
  raw=raw.trim().slice(0,300);if(!raw)return;say(raw,1);
  /* dupa salvare, „am zis ca...” sau „nu, ...” corecteaza ultimul rand scris */
  if(!S.d&&S.rows[0]?.d&&/^(?:nu\b|n-am zis|gresit|ti-am (?:zis|spus)|(?:eu )?am (?:zis|spus))/.test(norm(raw))){S.d={...S.rows[0].d};S.ask='ok';S.edit=true}
  if(!MOD&&!S.d){const w=norm(raw).replace(/[^a-z ]/g,'').trim();if(/^(?:(?:la|in|pe) )?(?:camp|solar|solarii|sera)$/.test(w))return setMode(/camp/.test(w)?'camp':'solar')}
  const x=step(S.d,S.ask,raw);
  if(!MOD&&x.d){MOD=x.d.s?'solar':'camp';store('mod',MOD)}
  if(x.save){const d=x.save;if(S.own)count('gata');if(S.edit){S.rows.shift();S.edit=false}S.rows.unshift({d,prod:d.prod,doza:dose(d),parc:d.parc,cult:d.cult,ha:d.ha,data:d.data,ora:d.ora,s:d.s,ag:d.ag});S.d=null;S.ask='';say('Gata, am scris în caiet.\nDacă ceva e greșit, spune: „nu” sau „am zis că…”.',0,'gata');draw(1);return showBook(1)}
  if(x.miss){say(S.ask?HELP[qkey(S.ask,S.d)]:MOD==='solar'?'Nu am înțeles. Spune, de exemplu: am stropit roșiile cu… și numele produsului.':'Nu am înțeles. Spune, de exemplu: am stropit 3 hectare de porumb cu erbicid, 2 litri la hectar.',0,'nu');return draw(1)}
  S.d=x.d;ask(x.ask);
}
const FIX={prod:['prod','tip'],doza:['q','u','per','apa','bare','sol','pompe','noq'],agent:['ag'],cult:['cult'],ha:['ha','noha'],parc:['parc'],data:[]};
const btn=(t,v,c='')=>`<button type="button" class="${c}" data-v="${v}">${t}</button>`;
function draw(talk){
  $('log').innerHTML=[{t:HELLO()},...S.log].map(m=>`<div class="m${m.me?' me':''}">${esc(m.t)}</div>`).join('');
  $('log').scrollTop=1e6;
  const sl=!!S.d?.s,L=a=>a.map(x=>btn(x,x)).join('');
  const B={ok:()=>btn('DA, e bine','Da','yes')+btn('NU, schimbă','Nu','nay'),nume:()=>btn('Nu știu','Nu știu'),prod:()=>btn('Nu știu','Nu știu'),doza:()=>btn('Nu știu','Nu știu'),ha:()=>btn('Nu știu','Nu știu'),parc:()=>(sl?btn('Am doar unul','Am doar unul'):'')+btn('Nu știu','Nu știu'),agent:()=>L(['Mană','Făinare','Păianjen','Musculiță albă','Tuta','Afide','Nu știu']),pompa:()=>L(['10 litri','12 litri','16 litri','20 litri','Nu știu']),sol:()=>btn('Nu știu','Nu știu'),total:()=>sl?L(['În total','La pompă','La hectar','Nu știu']):btn('La hectar','La hectar')+btn('În total','În total')+btn('Nu știu','Nu știu'),unit:()=>['Litri','Mililitri','Kilograme','Grame'].map(x=>btn(x,x)).join(''),cult:()=>sl?L(['Roșii','Castraveți','Ardei','Vinete','Salată']):['Porumb','Grâu','Rapiță','Floarea-soarelui'].map(x=>btn(x,x)).join(''),data:()=>['Azi','Ieri','Alaltăieri'].map(x=>btn(x,x)).join(''),fix:()=>[['prod','Produsul'],['doza','Cantitatea'],['cult','Cultura'],['ha',sl?'Metrii':'Hectarele'],['parc',sl?'Solarul':'Parcela'],...(sl?[['agent','Pentru ce']]:[]),['data','Ziua']].map(x=>`<button type="button" data-k="${x[0]}">${x[1]}</button>`).join('')};
  $('try').innerHTML=!MOD&&!S.d?'<button type="button" class="pick" data-mode="camp">Câmp</button><button type="button" class="pick" data-mode="solar">Solar</button>':B[S.ask]&&S.d?B[S.ask]():'';
  document.body.dataset.m=MOD||'camp';escSync();$('modes').hidden=!MOD;for(const b of $('modes').children)b.setAttribute('aria-pressed',b.dataset.mode===MOD);
  $('try').style.display=$('try').innerHTML?'':'none';
  const d=S.d,c=(l,v)=>`<dt>${l}</dt><dd class="${v?'':'no'}">${v?esc(v):'lipsește'}</dd>`;
  $('draft').innerHTML=d?`<h3 style="margin-bottom:8px">Se scrie acum</h3><dl>${c('Produs',d.prod||(d.tip?d.tip+' (care?)':''))+c('Cât',d.bare?fmt(d.bare)+' (ce?)':dose(d))+c('Cultură',d.cult)+c('Suprafață',(d.ha||d.noha)&&area(d.ha,d.s))+c('Unde',d.parc)+(d.s||d.ag?c('Pentru',d.ag==='-'?'nespus':d.ag):'')+c('Când',d.data+(d.ora?', ora '+d.ora:''))}</dl>`:S.rows.length?'':'<p>Caietul e gol. Apasă microfonul și spune ce ai stropit, apoi apasă DA.</p>';
  $('rows').innerHTML=S.rows.map((r,i)=>`<div class="row"><div><b>${esc(r.prod)}, ${esc(r.doza)}</b><br>${esc(r.cult)}, ${area(r.ha,r.s)}${r.parc?', '+esc(r.parc):''}${r.ag&&r.ag!=='-'?'<br>Pentru: '+esc(r.ag):''}<br><span class="small">${esc(r.data)}${r.ora?', ora '+esc(r.ora):''}</span></div><button type="button" data-del="${i}" aria-label="Șterge rândul ${i+1}">Șterge</button></div>`).join('');
  for(const a of document.querySelectorAll('.wa.gata'))a.hidden=!S.rows.length;
  $('cnt').textContent=S.rows.length===1?'1 scris':S.rows.length+' scrise';
  store('rows',JSON.stringify(S.rows));
  $('open').querySelector('span').textContent=S.rows.length?`Vezi caietul (${S.rows.length})`:'Vezi caietul';
  $('vb').textContent=voce?'Vocea: pornită':'Vocea: oprită';$('vb').setAttribute('aria-pressed',voce);
  if(talk)speak(S.log.at(-1).k);
}

/* Voce: pe site propriu ascultă direct; în ferestre fără acces la microfon deschide tastatura. */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let direct=!!SR&&!window.claude&&location.protocol!=='file:',rec=null,voce=store('voce')!=='0';
/* Ferestrele din Facebook, Instagram, TikTok nu dau mereu voie la microfon: trimitem omul in browser. */
const INAPP=/; wv\)|FBAN|FBAV|FB_IAB|Instagram|musical_ly|BytedanceWebview/.test(navigator.userAgent);
/* Aici recunoasterea vocii nu exista: microfonul devine un link adevarat, apasat de om, care deschide Chrome. */
const DROID=/Android/.test(navigator.userAgent),ESC=INAPP||(!SR&&DROID&&!window.claude);
const escUrl=w=>location.host+location.pathname+'?'+(MOD?MOD+'&':'')+'mic='+w;
const escHref=w=>'intent://'+escUrl(w)+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent('https://'+escUrl(w))+';end';
function escHelp(){hush();$('esc').hidden=false;$('esc').scrollIntoView({block:'center'})}
function escSync(){if(!ESC)return;for(const a of document.querySelectorAll('a.esc,#chrome'))a.href=DROID?escHref(a.id==='chrome'?'d':'f'):'#'}
if(ESC){$('inapp').hidden=false;
  for(const id of['mic','heromic']){const m=$(id),a=document.createElement('a');a.className='esc';a.setAttribute('aria-label','Deschide în Chrome ca să poți vorbi');m.parentNode.insertBefore(a,m);a.appendChild(m);m.tabIndex=-1;m.style.pointerEvents='none'}
  $('say').textContent=DROID?'Apasă. Se deschide în Chrome și poți vorbi.':'Aici microfonul e blocat';
  if(!DROID){$('chrome').hidden=true;$('inapp').querySelector('p').textContent='Ca să meargă microfonul, apasă cele trei puncte și alege „Deschide în browser”.'}
  document.addEventListener('click',e=>{const l=e.target.closest('a.esc,#chrome');if(!l)return;if(l.id!=='chrome')count('mic');if(!DROID){e.preventDefault();return escHelp()}
    setTimeout(()=>{if(!document.hidden)escHelp()},1500)});
  $('esckb').addEventListener('click',()=>{$('esc').hidden=true;status('Vorbește de la tastatură');keyboard(true)})}
else if(/[?&]mic\b/.test(location.search))addEventListener('load',()=>setTimeout(()=>$('mic').scrollIntoView({block:'center'}),150));
let mute=0;
const status=t=>$('say').textContent=t;
let au=null;
function hush(){if(au){au.pause();au=null}}
function speak(k){hush();if(!voce||!k)return;au=new Audio('voce/'+k+'.mp3');au.play().catch(()=>{})}
function keyboard(voice){$('f').hidden=false;$('hint').innerHTML=voice?`Apasă în căsuța de mai jos, apoi pe microfonul mic ${document.querySelector('.mic').outerHTML} de pe tastatura telefonului și vorbește. La final, apasă Trimite.`:'Scrie cum ai vorbi, apoi apasă Trimite.';$('msg').focus()}
function listen(){
  if(rec){rec.stop();return}
  count('mic');
  if(!direct){status('Vorbește de la tastatură');keyboard(true);return}
  hush();let got='',bad='';
  rec=new SR();rec.lang='ro-RO';rec.interimResults=true;rec.maxAlternatives=4;
  rec.onstart=()=>{$('mic').classList.add('on');status('Te ascult. Vorbește acum.')};
  rec.onresult=e=>{const R=[...e.results];got=R.length===1&&R[0].isFinal?[...R[0]].map(a=>a.transcript).sort((a,b)=>Object.keys(parse(b,S.ask)).length-Object.keys(parse(a,S.ask)).length)[0]:R.map(r=>r[0].transcript).join(' ');status('„'+got+'”')};
  rec.onerror=e=>bad=e.error;
  rec.onend=()=>{rec=null;$('mic').classList.remove('on');
    if(got.trim()){mute=0;status('Apasă și vorbește');S.own=true;count('proba');send(got)}
    else if(/not-allowed|service|audio-capture|language|network/.test(bad)){direct=false;status('Microfonul e blocat aici. Folosește tastatura.');keyboard(true)}
    else if(++mute>1){mute=0;status('Tot nu te aud. Încearcă de la tastatură.');keyboard(true)}
    else status('Nu am auzit nimic. Mai apasă o dată.')};
  try{rec.start()}catch{rec=null;direct=false;keyboard(true)}
}
function showBook(fresh){$('caiet').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});$('caiet').focus({preventScroll:true});if(fresh)$('rows').firstElementChild?.classList.add('fresh')}
$('open').addEventListener('click',()=>showBook());
$('back').addEventListener('click',()=>$('mic').scrollIntoView({behavior:'smooth',block:'center'}));
$('vb').addEventListener('click',()=>{voce=!voce;store('voce',voce?'1':'0');hush();draw()});
$('mic').addEventListener('click',listen);
$('heromic').addEventListener('click',()=>{listen();$('demo').querySelector('.pad').scrollIntoView({block:'center'})});
$('wr').addEventListener('click',()=>keyboard(false));
$('ex').addEventListener('click',()=>{S.d=null;S.edit=false;S.ask='';S.own=false;count('exemplu');{const X=EXS[MOD||'camp'];send(X[S.ex++%X.length])}});
$('try').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.mode)return setMode(b.dataset.mode);if(b.dataset.k){const k=b.dataset.k;for(const f of FIX[k])delete S.d[f];say(b.textContent,1);ask(k)}else send(b.dataset.v)});
$('f').addEventListener('submit',e=>{e.preventDefault();const v=$('msg').value;$('msg').value='';$('msg').blur();if(v.trim()){$('f').hidden=true;status('Apasă și vorbește');S.own=true;count('proba')}send(v)});
$('rows').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){S.rows.splice(+b.dataset.del,1);if(S.edit&&+b.dataset.del===0)S.edit=false;$('note').textContent='Rând șters.';draw()}});
$('reset').addEventListener('click',()=>{S={...S,edit:false,log:[],d:null,ask:'',rows:[],ex:0};$('note').textContent='';draw()});
$('copy').addEventListener('click',async()=>{
  if(!S.rows.length){$('note').textContent='Caietul e gol. Apasă întâi DA la un rând.';return}
  const t=[['Produs','Cantitate','Parcelă','Cultură','Suprafață (ha)','Data','Ora','Pentru'],...S.rows.map(r=>[r.prod,r.doza,r.parc||'',r.cult,r.ha?fmt(r.ha):'',r.data,r.ora||'',r.ag&&r.ag!=='-'?r.ag:''])].map(r=>r.join('\t')).join('\n');
  try{await navigator.clipboard.writeText(t);$('note').textContent='Copiat. Îl poți lipi într-un tabel.'}catch{$('note').textContent='Telefonul nu a permis copierea.'}});
/* Foaia cu coloanele din Anexa 2 la HG 325/2025. Ce nu s-a spus ramane gol, pentru completat de mana. */
const LN=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'];
const iso=t=>{const m=/(\d+) (\S+) (\d{4})/.exec(t)||[];return m[3]?[m[3],String(LN.indexOf(m[2])+1).padStart(2,'0'),m[1].padStart(2,'0')]:['','','']};
const mine=()=>S.rows.filter(r=>!!r.s===(MOD==='solar')).map((r,i)=>[iso(r.data).join('')+String(9999-i),r]).sort((a,b)=>a[0]<b[0]?-1:1).map(x=>x[1]);
const q4=(q,u)=>q?(u==='ml'||u==='g'?q/1000:q).toLocaleString('ro-RO',{maximumFractionDigits:4})+' '+(u==='ml'||u==='l'?'l':'kg'):'';
const used1=d=>!d||d.noq?'':d.per==='total'&&d.ha?uname(Math.round(d.q/d.ha*100)/100,d.u)+' la hectar':d.per==='apa'?uname(d.q,d.u)+(d.apa?' la '+fmt(d.apa)+' litri de apă':' la pompă'):dose(d);
function sheet(){
  const W=[0,1,2].map(i=>$('w'+i).value.trim()),R=mine(),dots='...............................................',e=(n=1)=>'<td></td>'.repeat(n);
  $('paper').innerHTML=`<p>........................................, data ...........................</p><p>Nr. ......................................</p><p>Persoana juridică/PFA/II/IF/PF: ${esc(W[0])||dots}</p><p>Sediul (comuna, judeţul): ${esc(W[1])||dots}</p><p>Ferma (nume/număr, adresă): ${esc(W[2])||dots}</p>
  <h4>REGISTRU<br>de evidenţă a tratamentelor cu produse de protecţie a plantelor</h4>
  <table><colgroup>${[9.5,11.5,8.5,9.5,11.5,14,7.5,8,10,8.5,9].map(w=>`<col style="width:${w}%">`).join('')}</colgroup><thead><tr><th rowspan="2">Data efectuării tratamentului (ziua, luna, anul)</th><th rowspan="2">Cultura şi locul unde este situat terenul</th><th rowspan="2">Timpul aplicării/ Fenofaza culturii</th><th colspan="5">Tratamentul efectuat</th><th rowspan="2">Numele şi prenumele persoanei responsabile de efectuarea tratamentului, semnătura</th><th rowspan="2">Data începerii recoltării produsului agricol</th><th rowspan="2">Nr. şi data documentului prin care s-a dat în consum populaţiei</th></tr><tr><th>Agentul de dăunare: boli/ dăunători/ buruieni</th><th>Denumire ppp folosit</th><th>Doza omologată/ Doza folosită</th><th>Suprafaţa (ha)</th><th>Cantităţi utilizate (kg, l)</th></tr></thead><tbody>${R.map(r=>`<tr><td>${iso(r.data).reverse().join('.')}</td><td>${/nespus/.test(r.cult)?'':esc(r.cult)}${r.parc&&!/nespus/.test(r.parc)?', '+esc(r.parc):''}</td><td>${r.ora?'ora '+esc(r.ora):''}</td><td>${r.ag&&r.ag!=='-'?esc(r.ag):''}</td><td>${/nume nespus/.test(r.prod)?'':esc(r.prod)}</td><td>............ /<br>${esc(r.d?used1(r.d):r.doza)}</td><td>${r.ha?r.ha.toLocaleString('ro-RO',{maximumFractionDigits:4}):''}</td><td>${r.d?q4(used(r.d),r.d.u):''}</td><td>${esc(W[0])}</td><td></td><td></td></tr>`).join('')}${('<tr>'+e(11)+'</tr>').repeat(Math.max(2,7-R.length))}</tbody></table>
  <div class="foot"><div>Semnătura solicitantului<br>.......................................</div><div>Avizat<br>Oficiul Fitosanitar<br>.......................................</div></div>
  <small>Scris cu Caietul Vorbit, aplicație de probă. Verifică fiecare rând înainte să semnezi. Coloanele sunt cele din Anexa nr. 2 la HG nr. 325/2025.</small>`;
}
$('print').addEventListener('click',()=>{
  const n=mine().length;if(!n){$('note').textContent=S.rows.length?`Nu ai nimic scris la „${MOD==='solar'?'Solar':'Câmp'}”.`:'Caietul e gol. Apasă întâi DA la un rând.';return}
  $('shint').textContent=(n===1?'Ai un rând scris':'Ai '+n+' rânduri scrise')+` la „${MOD==='solar'?'Solar':'Câmp'}”. Ce lipsește completezi de mână pe hârtie.`;
  let w=[];try{w=JSON.parse(store('cine')||'[]')||[]}catch{}for(const i of[0,1,2])$('w'+i).value=w[i]||'';
  count('foaia');$('pmsg').textContent='';hush();sheet();$('sheet').hidden=false;document.body.classList.add('print');document.body.style.overflow='hidden';$('sheet').scrollTop=0;$('doprint').focus({preventScroll:true})});
for(const i of[0,1,2])$('w'+i).addEventListener('input',()=>{store('cine',JSON.stringify([0,1,2].map(k=>$('w'+k).value)));sheet()});
const closeSheet=()=>{$('sheet').hidden=true;document.body.classList.remove('print');document.body.style.overflow='';$('print').focus()};
$('closes').addEventListener('click',closeSheet);$('sheet').addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('doprint').addEventListener('click',()=>{if(!window.print||INAPP){$('pmsg').textContent='De aici telefonul nu poate printa. Apasă cele trei puncte de sus și alege „Deschide în Chrome”.';return}window.print()});
for(const a of document.querySelectorAll('a.wa'))a.addEventListener('click',()=>count('whatsapp'));
$('modes').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b&&b.dataset.mode!==MOD)setMode(b.dataset.mode)});
draw();
}
