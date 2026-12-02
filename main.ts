import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:P='/output'}=process.env;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const e=v=>v&&v.e,j=v=>typeof v=='number';
const[V,Z,J,Q,U,K,M]='#VALUE! #DIV/0! #REF! #N/A #NUM! #CIRC! #NAME?'.split(' ').map(c=>({e:c}));
const N=v=>{if(v==null)return 0;if(j(v))return v;if(e(v))return v;if(typeof v=='boolean')return+v;v=v.trim();const p=v.endsWith('%');v=p?v.slice(0,-1).trim():v;if(/^$|[^\d.eE+-]/.test(v))return V;const n=Number(v);return isFinite(n)?p?n/100:n:V;};
const T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'||e(v)?v:v==null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v=v.toUpperCase()]??V;
const k=v=>j(v)?0:typeof v=='string'?1:2;
const O=(a,b)=>{a=a??[0,'',false][k(b)];b=b??[0,'',false][k(a)];const x=k(a)-k(b);if(x)return x<0?-1:1;if(k(a)==1){a=a.toLowerCase(),b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
function parse(s){const t=[];let m,i=0,S=[],G=[];TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const pr=()=>{if(op('+'))return i++,pr();if(op('-'))return['n',t[i++][5],pr()];const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1)];
if(x[3]){const s=x[3].replaceAll('$','').split(':'),p=at(s[0]),q=s[1]?at(s[1]):p,r=[p[0],p[1],q[0],q[1]];(q===p?S:G).push(r);return['g',r,q===p];}
if(x[4]){const w=x[4];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['l',M];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
const y=cm();i++;return y;};
const pc=()=>{let a=pr();while(op('%')){i++;a=['n','%',a];}return a;};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'<=<>=');
return[cm(),S,G];}
function wb(text){const C=[],fr=[];
for(const line of text.split('\n').filter(l=>l)){const p=line.split('\t'),s=p[1],cr=at(p[0]),x={c:cr[0],r:cr[1]};
if(s[0]=='='){x.ast=parse(s.slice(1));fr.push(p[0]);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s&&s!==''?+s:s;
C[cr[1]*32+cr[0]]=x;}
const fc=C.filter(x=>x.ast);
const cy=new Set();
for(const f of fc){const s=[f],v=new Set([f]);let c=0;const ad=y=>{if(y===f)c=1;else if(!v.has(y))v.add(y)&&s.push(y);};while(s.length){const x=s.pop();for(const q of x.ast[1]){const y=C[q[1]*32+q[0]];y&&y.ast&&ad(y);}for(const q of x.ast[2])for(const y of fc)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])ad(y);}if(c)cy.add(f);}
const g=(c,r)=>{const x=C[r*32+c];if(!x||!x.ast)return x?x.v:null;if(cy.has(x))return K;return x.v??=ev(x.ast[0])??0;};
const rc=n=>n[0]=='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(e(v))return v;if(j(v))o.push(v);}}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||e(x)||k(x)!==k(v))continue;const o=O(x,v);if(t==0){if(o==0)return j;}else if(o<=0)f=j;else break;}return f;};
const sd=(a,l)=>{const t=T(ev(a[0]));if(e(t))return t;const n=a[1]?N(ev(a[1])):1;return n<0?V:l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{const n=N(ev(a[0]));const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1);};
const ex=(a,h)=>{const x=nm(a);if(x.e)return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const cn=v=>j(v)||typeof v=='boolean'||typeof v=='string'&&!e(N(v));
const F={SUM:a=>{const x=nm(a);if(x.e)return x;let s=0;for(const v of x)s+=v;return s;},AVERAGE:a=>{const x=nm(a);if(x.e)return x;let s=0;for(const v of x)s+=v;return x.length?s/x.length:Z;},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(j(v))n++;}else if(cn(ev(x)))n++;}return n;},
IF:a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const q=rc(a[1]);const c=N(ev(a[2]));if(c>q[2]-q[0]+1)return J;const k=lk(ev(a[0]),al([q[0],q[1],q[0],q[3]]),a[3]?B(ev(a[3]))?1:0:1);return k<0?Q:g(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);let y=N(ev(a[1])),c=1;if(e(y))return y;if(a[2])c=N(ev(a[2]));if(y<1||y>q[3]-q[1]+1||c>q[2]-q[0]+1)return y<1?V:J;return g(q[0]+c-1,q[1]+y-1);},
MATCH:a=>{const q=rc(a[1]);const k=lk(ev(a[0]),al(q),a[2]?N(ev(a[2])):1);return k<0?Q:k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{const[y,m,d]=a.map(n=>N(ev(n)));if(y<1900||y>9999)return U;return Date.UTC(y,m-1,d)/864e5+25569;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(op,a,b)=>{if(op=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t;}
if(op>='<'&&op<'^'){if(e(a))return a;if(e(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;
const z={'+':x+y,'-':x-y,'*':x*y}[op];if(z!=null)return z;if(op=='/')return y==0?Z:x/y;
if(x==0&&y==0)return U;if(x==0&&y<0)return Z;const p=x**y;return p!=p?U:p;};
function ev(n){const t=n[0];if(t=='l')return n[1];if(t=='g')return n[2]?g(n[1][0],n[1][1]):V;
if(t=='n'){const v=N(ev(n[2]));return e(v)?v:n[1]=='-'?-v:v/100;}
if(t=='f'){const f=F[n[1]];return f?f(n[2]):M;}
return bn(n[1],ev(n[2]),ev(n[3]));}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return[fr.map(r=>r+'\t'+fm(g(...at(r)))+'\n').join(''),fr];}
function vf(o,rs){return o.split('\n').length-1!==rs.length||Buffer.byteLength(o)>65536||!/^([A-Z]\d+\t.*\n)*$/.test(o)?1:0;}
for(const id of fs.readdirSync(I).sort()){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),[o,fr]=wb(t);
fs.mkdirSync(P+'/'+id,{recursive:true});fs.writeFileSync(P+'/'+id+'/values.txt',o);
if(wb(t)[0]!==o||vf(o,fr))process.exit(1);}
