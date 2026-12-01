import*as f from"node:fs";
const e=a=>({e:a}),I=a=>a&&a.e,v0=e("#VALUE!"),na=e("#N/A"),dv=e("#DIV/0!"),nm2=e("#NUM!"),rf=e("#REF!"),nm3=e("#NAME?"),F=a=>isFinite(a)?a:nm2,W=a=>I(a)?a:Math.trunc(a),ia=a=>W(N(ev(a)));
const N=a=>{if(typeof a!="string")return a===+a?a:I(a)?a:a==null?0:a?1:0;let m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(a);return m?m[3]?+m[1]/100:+m[1]:v0};
const T=a=>typeof a=="string"?a:a==null?"":I(a)?a:a===!!a?a?"TRUE":"FALSE":`${+a.toPrecision(15)}`;
const G=a=>a===!!a?a:I(a)?a:a==null?false:a===+a?!!a:(a=a.toUpperCase())=="TRUE"?true:a!="FALSE"?v0:false;
const K=a=>a===+a?0:typeof a=="string"?1:2;
function O(a,b){if(a==null)a=z(b);if(b==null)b=z(a);if(K(a)!==K(b))return K(a)<K(b)?-1:1;if(K(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const U=864e5,cv=s=>[s.charCodeAt(0)-64,+s.slice(1)],z=v=>v===+v?0:typeof v=="string"?"":false,W2=(f,l,h)=>(a,...r)=>a.length>=l&&a.length<=h?f(a,...r):v0;
let ts,i,M,fs;
const g=v=>ts[i]&&ts[i][0]==3&&(v?ts[i][1]==v:1);
const TR=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function tk(s){ts=[...s.matchAll(TR)].map(m=>m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[1,m[3].replace(/\$/g,"")]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);i=0}
function pc(){let a;if(g("-")){i++;a=[5,"*",[0,-1],pc()]}else if(g("+")){i++;a=pc()}else{let t=ts[i++];if(t[0]==0)a=[0,t[1]];else if(t[0]==1){let s=t[1].split(":"),b=cv(s[0]);if(s.length==1)a=[1,b[0],b[1]];else{let c=cv(s[1]);a=[1,b[0]<c[0]?b[0]:c[0],b[1]<c[1]?b[1]:c[1],b[0]>c[0]?b[0]:c[0],b[1]>c[1]?b[1]:c[1]]}}else if(t[0]==2){if(g("(")){i++;let w=[];while(!g(")")){w.push(lv(4));if(g(","))i++;else break}if(!g(")"))throw 0;i++;a=[4,t[1],w]}else if(t[1]=="TRUE"||t[1]=="FALSE")a=[0,t[1]=="TRUE"];else a=[3,t[1]]}else if(t[0]==3&&t[1]=="("){a=lv(4);if(!g(")"))throw 0;i++}else throw 0}while(g("%")){i++;a=[5,"/",a,[0,100]]}return a}
function lv(d){let a=d?lv(d-1):pc();while(g()&&["^","*/","+-","&","<><=>=>="][d].includes(ts[i][1])){let p=ts[i++][1];a=[5,p,a,d?lv(d-1):pc()]}return a}
function V(c,r){let x=M[r*32+c];if(!x)return null;if(x.v!=null)return x.v;return x.v=ev(x.a)??0}
const rc=n=>n[0]==1?[n[1],n[2],n[3]||n[1],n[4]||n[2]]:null;
function cs(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
function ns(a){let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cs(q)){if(I(v))return v;if(v===+v)o.push(v)}}else{let v=N(ev(n));if(I(v))return v;o.push(v)}}return o}
function lk(v,l,t){let w=K(v),k=-1;for(let j=0;j<l.length;j++){let x=l[j];if(x==null||I(x)||K(x)!==w)continue;let o=O(x,v);if(t==0){if(o==0)return j}else if(t==1?o<=0:o>=0)k=j;else break}return k}
const sd=W2((a,l)=>{let t=T(ev(a[0]));if(I(t))return t;let n=a.length==2?ia(a[1]):1;if(I(n))return n;if(n<0)return v0;return l?t.slice(0,n):n==0?"":t.slice(-n)},1,2);
const pt=W2((a,k)=>{let n=N(ev(a[0]));if(I(n))return n;n=Math.floor(n);if(n<61||n>2958465)return nm2;let s=new Date((n-25569)*U).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k]},1,1);
function hz(a,m){let x=ns(a);if(I(x))return x;if(m<2){let s=0;for(let v of x)s+=v;return m?x.length?F(s/x.length):dv:F(s)}let r=x.length?x[0]:0;for(let v of x)if(m==2?v<r:v>r)r=v;return r}
const Q={SUM:a=>hz(a,0),AVERAGE:a=>hz(a,1),MIN:a=>hz(a,2),MAX:a=>hz(a,3),
COUNT:a=>{let n=0;for(let u of a){let q=rc(u);if(q){for(let v of cs(q))n+=v===+v}else{let v=ev(u);n+=v!=null&&!I(N(v))}}return n},
IF:W2(a=>{let c=G(ev(a[0]));if(I(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},2,3),
VLOOKUP:W2(a=>{let v=ev(a[0]);if(I(v))return v;if(v==null)return na;let q=rc(a[1]);if(!q)return v0;let c=ia(a[2]);if(I(c))return c;let p=a.length==4?G(ev(a[3])):true;if(I(p))return p;if(c<1)return v0;if(c>q[2]-q[0]+1)return rf;let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return na;return V(q[0]+c-1,q[1]+k)},3,4),
INDEX:W2(a=>{let q=rc(a[0]);if(!q)return v0;let r=ia(a[1]);if(I(r))return r;let c=1;if(a.length==3){c=ia(a[2]);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return v0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return rf;return V(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:W2(a=>{let v=ev(a[0]);if(I(v))return v;if(v==null)return na;let q=rc(a[1]);if(!q)return v0;let t=1;if(a.length==3){t=ia(a[2]);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return na;let k=lk(v,cs(q),t);return k<0?na:k+1},2,3),
CONCAT:a=>{let s="";for(let u of a){let q=rc(u);for(let v of q?cs(q):[ev(u)]){let t=T(v);if(I(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:W2(a=>{let t=T(ev(a[0]));return I(t)?t:t.length},1,1),
DATE:W2(a=>{let p=a.map(ia);let y=p.find(I);if(y)return y;if(p[0]<1900||p[0]>9999)return nm2;let s=Date.UTC(p[0],p[1]-1,p[2])/U+25569;return s<61||s>2958465?nm2:s},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const H=[n=>n[1],n=>n.length>3?v0:V(n[1],n[2]),0,n=>nm3,n=>Q[n[1]]?Q[n[1]](n[2]):nm3,n=>{let a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=="&"){let s=T(a),t=T(b);return I(s)?s:I(t)?t:s+t}if("=<>".includes(o[0])){if(I(a))return a;if(I(b))return b;let d=O(a,b);return o=="="?d==0:o=="<>"?d!=0:o=="<"?d<0:o==">"?d>0:o=="<="?d<=0:d>=0}let x=N(a),y=N(b);if(I(x))return x;if(I(y))return y;return o=="+"?F(x+y):o=="-"?F(x-y):o=="*"?F(x*y):o=="/"?y==0?dv:F(x/y):x==0&&y==0?nm2:x==0&&y<0?dv:(p=>isNaN(p)?nm2:F(p))(Math.pow(x,y))}];
const ev=n=>H[n[0]](n);
function nm(n,d){if(n[0]==1){if(n.length>3){for(let g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.add(g)}else{let g=M[n[2]*32+n[1]];if(g&&g.f)d.add(g)}}else if(n[0]>3){let c=n[0]==5?[n[2],n[3]]:n[2];for(let a of c)nm(a,d)}}
const fm=v=>I(v)?v.e:v===!!v?v?"TRUE":"FALSE":typeof v=="string"?'"'+v+'"':v+"";
function solve(t){M=[];fs=[];for(let line of t.split("\n"))if(line){let[ref,ct]=line.split("\t"),[c,r]=cv(ref),f=ct[0]=="=",o={s:ref,c,r,f};if(f)o.a=(tk(ct.slice(1)),lv(4));else o.v=ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:ct&&!isNaN(+ct)?+ct:ct;M[r*32+c]=o;if(f)fs.push(o)}
for(let o of fs)nm(o.a,o.d=new Set());
for(let o of fs){let st=[...o.d],sn=[];while(st.length){let x=st.pop();if(x===o){o.v=e("#CIRC!");break}if(!sn.includes(x)){sn.push(x);st.push(...x.d)}}}
return fs.map(o=>o.s+"\t"+fm(V(o.c,o.r))+"\n").join("")}
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
for(let id of f.readdirSync(IN)){try{let t=f.readFileSync(IN+"/"+id+"/workbook.txt","utf8");f.mkdirSync(OU+"/"+id);f.writeFileSync(OU+"/"+id+"/values.txt",solve(t))}catch{}}
