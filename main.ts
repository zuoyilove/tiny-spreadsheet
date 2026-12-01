import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const VD={e:'#DIV/0!'},VV={e:'#VALUE!'},VR={e:'#REF!'},VA={e:'#N/A'},VU={e:'#NUM!'},VC={e:'#CIRC!'},VM={e:'#NAME?'};
const isE=v=>v&&v.e,fin=x=>isFinite(x)?x:VU;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let M,U;
const N=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(M=NT.exec(v))?M[2]?+M[1]/100:+M[1]:VV;
const S=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(U=v.toUpperCase())==='TRUE'?true:U==='FALSE'?false:VV;
const K=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];
const bl=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=K(a),y=K(b);return x[0]-y[0]||(x[1]>y[1])-(x[1]<y[1])};
function P(s,q){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const L=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^'],[]];
const ex=p=>{let a=p>3?pc():ex(p+1);while(L[p].includes(t[i]?.[5]))a=['b',t[i++][5],a,ex(p+1)];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const z=x[3].replaceAll('$','').split(':'),p=at(z[0]),w=z[1]?at(z[1]):p,g=['g',Math.min(p[0],w[0]),Math.min(p[1],w[1]),Math.max(p[0],w[0]),Math.max(p[1],w[1])];q.push(g);return g}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];for(i++;!o(')');o(',')&&i++)a.push(ex(0));i++;return['f',w,a]}
const e=ex(0);i++;return e};
const un=()=>'-+'.includes(t[i]?.[5])?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;o('%');i++)a=['p',a];return a};
const r=ex(0);return r}
function wb(text){
const cells={},fs=[];
for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,n]=at(r),x={c,r:n,f:r};
if(s[0]==='='){x.a=P(s.slice(1),x.q=[]);fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[n*32+c]=x}
for(const f of fs)f.d=fs.filter(h=>f.q.some(g=>h.c>=g[1]&&h.c<=g[3]&&h.r>=g[2]&&h.r<=g[4]));
const cy=new Set();
for(const f of fs){const s=new Set([f]),k=[...f.d];while(k.length){const w=k.pop();if(w===f){cy.add(f);break}if(!s.has(w)){s.add(w);k.push(...w.d)}}}
const gv=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(cy.has(x))return VC;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const cs=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(gv(c,r));return o};
const wh=v=>isE(v)?v:Math.trunc(v),wn=a=>wh(N(ev(a)));
const ag=a=>{const o=[];for(const n of a){if(n[0]==='g'){for(const v of cs(n)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(isE(v))return v;o.push(v)}}let s=0,m=o[0]||0,M=o[0]||0;for(const v of o){s+=v;if(v<m)m=v;if(v>M)M=v}return[s,m,M,o.length]};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||K(x)[0]!==K(v)[0])continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{const t=S(ev(a[0]));if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return VV;return l?t.slice(0,n):t.slice(t.length-n)};
const pt=(a,k)=>{if(a.length!==1)return VV;let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return VU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const A=(f,l,h)=>a=>a.length<l||a.length>h?VV:f(a);
const G=(a,k)=>{const r=ag(a);return isE(r)?r:k?k===1?r[3]?fin(r[0]/r[3]):VD:r[k-1]:fin(r[0])};
const FN={__proto__:null,
SUM:a=>G(a,0),AVERAGE:a=>G(a,1),MIN:a=>G(a,2),MAX:a=>G(a,3),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of cs(x))if(typeof v=='number')n++}else{const v=ev(x);n+=v===+v||v===true||v===false||(typeof v=='string'&&!isE(N(v)))?1:0}}return n},
IF:A(a=>{const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:A(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return VA;const q=a[1];if(q[0]!=='g')return VV;const c=wn(a[2]);if(isE(c))return c;const p=a.length===4?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return VV;if(c>q[3]-q[1]+1)return VR;const k=lk(v,cs([,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?VA:gv(q[1]+c-1,q[2]+k)},3,4),
INDEX:A(a=>{const q=a[0];if(q[0]!=='g')return VV;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return VR;return gv(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:A(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return VA;const q=a[1];if(q[0]!=='g')return VV;let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return VA;const k=lk(v,cs(q),t);return k<0?VA:k+1},2,3),
CONCAT:a=>{let s='';for(const n of a){for(const v of n[0]==='g'?cs(n):[ev(n)]){const t=S(v);if(isE(t))return t;s+=t}}return s},
LEFT:A(a=>sd(a,1),1,2),RIGHT:A(a=>sd(a,0),1,2),
LEN:A(a=>{const t=S(ev(a[0]));return isE(t)?t:t.length},1,1),
DATE:A(a=>{const p=a.map(wn),e=p.find(isE);if(e)return e;const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return VU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?VU:s},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=S(a);if(isE(s))return s;const t=S(b);return isE(t)?t:s+t}if('<=>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:(o*(op[0]==='<'?-1:1))>=(op[1]?0:1)}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;if(op==='/')return y===0?VD:fin(x/y);if(op==='^'){if(!x)return y?y<0?VD:0:VU;const p=x**y;return p!==p?VU:fin(p)}return fin(op==='+'?x+y:op==='-'?x-y:x*y)}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[1]===n[3]&&n[2]===n[4]?gv(n[1],n[2]):VV;if(k==='w')return VM;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:x?-x:0}if(k==='p'){const x=N(ev(n[1]));return isE(x)?x:x/100}if(k==='f'){const f=FN[n[1]];return f?f(n[2]):VM}return bn(n[1],ev(n[2]),ev(n[3]))}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return fs.map(f=>f.f+'\t'+fv(gv(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;try{fs.mkdirSync(p)}catch{};fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
