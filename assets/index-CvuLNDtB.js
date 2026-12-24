(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ml=["Runner","Tops","Shorts","Shoes","Jewels"],Ui=[[],[["Wave","#00bac3",0],["Peach","#ff5268",0],["Lemon","#ffbd09",12],["Sky","#2870f5",16],["Lilac","#9851fa",22],["Berry","#f82e96",25]],[["Ocean","#152850",0],["Summer","#278bf7",0],["Cherry","#bd2443",10],["Mint","#0cc89e",12],["Iris","#6438b9",18],["Night","#232532",20]],[["Rocket","#ff5037",0],["Ice","#40d6ff",0],["Lime","#8adb1c",14],["Candy","#f853a2",20],["Storm","#6947ff",24],["Gold","#ffb313",30]],[["None","#bcd4e8",0],["Sapphire","#238cff",12],["Emerald","#0cda8f",15],["Ruby","#ff275b",18],["Amethyst","#b450ff",24],["Diamond","#75faff",32]]],Br=["#eba575","#ffcd9e","#bd7449","#82462e"],ca=["#63311c","#211519","#f2bb54","#b94518","#883baf"],vl=["Ponytail","Crop","Curls","Buns"],sr=()=>({girl:!0,skin:0,hair:0,style:0,items:[0,0,0,0,0],bank:12,owned:[],best:0,wins:0,races:0});function co(i,e,t){return Ui[e][t][2]===0||i.owned.includes(e+"-"+t)}function xl(i,e,t){if(!co(i,e,t)){const n=Ui[e][t][2];if(i.bank<n)return!1;i.bank-=n,i.owned.push(e+"-"+t)}return i.items[e]=t,!0}const ja=2.15,$a=[[0,1,-1,0,1,-1,1,0,-1,1],[0,-1,0,1,-1,1,-1,0,1,-1],[0,1,-1,1,0,-1,1,-1,0,1],[0,-1,1,0,-1,1,0,-1,1,-1]];class Il{distance=0;elapsed=0;x=0;lane=0;lean=0;charge=0;boost=0;boosts=0;gems=0;chain=0;longest=0;pickedAt=-10;speed=0;stride=0;foes=[0,0];next=0;course=[];length;practice;variant;constructor(e,t=0){this.practice=e,this.variant=t,this.length=e?75:180,(e?[0,1,0,-1]:$a[t%$a.length]).forEach((s,r)=>{for(let o=0;o<3;o++)this.course.push({lane:s,z:9+r*17+o*3.45})})}get done(){return this.distance>=this.length}get rank(){return 1+this.foes.filter(e=>e>this.distance).length}get prize(){return this.practice?3:[0,20,12,7][this.rank]}get wind(){return Math.min(1,this.boost*3,(ja-this.boost)*4)}steer(e){this.lane=Math.max(-1,Math.min(1,this.lane+e))}sprint(){this.charge===3&&this.boost<=0&&!this.done&&(this.charge=0,this.boost=ja,this.boosts++)}step(e){if(this.done||e<=0)return;const t=Math.min(1,.3+this.elapsed*1.2);this.speed=((this.practice?4.3:5.5)+this.wind*2.9)*t;const n=Math.min(e,(this.length-this.distance)/this.speed);this.elapsed+=n,this.boost=Math.max(0,this.boost-n),this.distance=Math.min(this.length,this.distance+this.speed*n),this.stride+=n*(1.48+this.speed*.066);const s=this.lane*1.55-this.x,r=Math.min(Math.abs(s)*9,5.9)*Math.sign(s);if(this.x+=r*n,this.lean+=(r/5.9-this.lean)*(1-Math.exp(-n*10)),!this.practice){const a=this.variant%2,A=this.elapsed>22?1:0;this.foes[a]+=n*t*(6.14+.4*Math.cos(this.elapsed*.81)+.76*A),this.foes[1-a]+=n*t*(5.89+.49*Math.sin(this.elapsed*.74)+.42*(this.elapsed<5?1:0))}const o=this.course[this.next];o&&this.distance>=o.z&&(this.next++,Math.abs(o.lane*1.55-this.x)<.8?(this.gems++,this.pickedAt=this.elapsed,this.charge=Math.min(3,this.charge+1),this.chain++,this.longest=Math.max(this.longest,this.chain)):this.chain=0)}}function Pl(i,e){e.done&&(i.bank+=e.gems+e.prize,e.practice||(i.races++,e.rank===1&&i.wins++,(!i.best||e.elapsed<i.best)&&(i.best=e.elapsed)))}const la="185",Sl=0,eA=1,bl=2,fs=1,_l=2,As=3,Vn=0,Ht=1,dn=2,bn=0,Ri=1,tA=2,nA=3,iA=4,yl=5,si=100,Tl=101,Ll=102,Ul=103,Rl=104,Fl=200,Nl=201,Ol=202,Hl=203,lo=204,fo=205,kl=206,Gl=207,Yl=208,zl=209,Jl=210,Kl=211,Vl=212,Xl=213,Wl=214,ho=0,go=1,uo=2,ki=3,po=4,wo=5,Co=6,Bo=7,uc=0,Zl=1,ql=2,wn=0,dc=1,pc=2,wc=3,Cc=4,Bc=5,Dc=6,mc=7,Qc=300,li=301,Gi=302,vr=303,xr=304,Dr=306,lr=1e3,Pn=1001,Do=1002,Pt=1003,jl=1004,Ss=1005,Tt=1006,Ir=1007,ai=1008,zt=1009,Ec=1010,Mc=1011,ps=1012,fa=1013,Dn=1014,nn=1015,yn=1016,ha=1017,ga=1018,ws=1020,vc=35902,xc=35899,Ic=1021,Pc=1022,sn=1023,Tn=1026,Ai=1027,ua=1028,da=1029,fi=1030,pa=1031,wa=1033,rr=33776,or=33777,ar=33778,Ar=33779,mo=35840,Qo=35841,Eo=35842,Mo=35843,vo=36196,xo=37492,Io=37496,Po=37488,So=37489,fr=37490,bo=37491,_o=37808,yo=37809,To=37810,Lo=37811,Uo=37812,Ro=37813,Fo=37814,No=37815,Oo=37816,Ho=37817,ko=37818,Go=37819,Yo=37820,zo=37821,Jo=36492,Ko=36494,Vo=36495,Xo=36283,Wo=36284,hr=36285,Zo=36286,$l=3200,qo=0,ef=1,zn="",Xt="srgb",gr="srgb-linear",ur="linear",We="srgb",Ci=7680,sA=519,tf=512,nf=513,sf=514,Ca=515,rf=516,of=517,Ba=518,af=519,rA=35044,oA="300 es",pn=2e3,Cs=2001;function Af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){const i=dr("canvas");return i.style.display="block",i}const aA={};function AA(...i){const e="THREE."+i.shift();console.log(e,...i)}function Sc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=Sc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Sc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fi(...i){const e=i.join(" ");e in aA||(aA[e]=!0,Pe(...i))}function lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ff={[ho]:go,[uo]:Co,[po]:Bo,[ki]:wo,[go]:ho,[Co]:uo,[Bo]:po,[wo]:ki};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const _t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pr=Math.PI/180,jo=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[i&255]+_t[i>>8&255]+_t[i>>16&255]+_t[i>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function Fe(i,e,t){return Math.max(e,Math.min(t,i))}function hf(i,e){return(i%e+e)%e}function Sr(i,e,t){return(1-t)*i+t*e}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Na=class Na{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Na.prototype.isVector2=!0;let pe=Na;class Vi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],Q=r[o+3];if(h!==Q||A!==f||c!==d||l!==p){let u=A*f+c*d+l*p+h*Q;u<0&&(f=-f,d=-d,p=-p,Q=-Q,u=-u);let g=1-a;if(u<.9995){const m=Math.acos(u),E=Math.sin(m);g=Math.sin(g*m)/E,a=Math.sin(a*m)/E,A=A*g+f*a,c=c*g+d*a,l=l*g+p*a,h=h*g+Q*a}else{A=A*g+f*a,c=c*g+d*a,l=l*g+p*a,h=h*g+Q*a;const m=1/Math.sqrt(A*A+c*c+l*l+h*h);A*=m,c*=m,l*=m,h*=m}}e[t]=A,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],A=n[s+1],c=n[s+2],l=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+l*h+A*d-c*f,e[t+1]=A*p+l*f+c*h-a*d,e[t+2]=c*p+l*d+a*f-A*h,e[t+3]=l*p-a*h-A*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(s/2),h=a(r/2),f=A(n/2),d=A(s/2),p=A(r/2);switch(o){case"XYZ":this._x=f*l*h+c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h-f*d*p;break;case"YXZ":this._x=f*l*h+c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h+f*d*p;break;case"ZXY":this._x=f*l*h-c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h-f*d*p;break;case"ZYX":this._x=f*l*h-c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h+f*d*p;break;case"YZX":this._x=f*l*h+c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h-f*d*p;break;case"XZY":this._x=f*l*h-c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h+f*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],c=t[2],l=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(l-A)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(A+l)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*A,this._y=s*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-s*a,this._w=o*l-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-t;if(a<.9995){const c=Math.acos(a),l=Math.sin(c);A=Math.sin(A*c)/l,t=Math.sin(t*c)/l,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Oa=class Oa{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cA.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+A*c+o*h-a*l,this.y=n+A*l+a*c-r*h,this.z=s+A*h+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oa.prototype.isVector3=!0;let _=Oa;const br=new _,cA=new Vi,Ha=class Ha{constructor(e,t,n,s,r,o,a,A,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c)}set(e,t,n,s,r,o,a,A,c){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],h=n[7],f=n[2],d=n[5],p=n[8],Q=s[0],u=s[3],g=s[6],m=s[1],E=s[4],B=s[7],I=s[2],M=s[5],S=s[8];return r[0]=o*Q+a*m+A*I,r[3]=o*u+a*E+A*M,r[6]=o*g+a*B+A*S,r[1]=c*Q+l*m+h*I,r[4]=c*u+l*E+h*M,r[7]=c*g+l*B+h*S,r[2]=f*Q+d*m+p*I,r[5]=f*u+d*E+p*M,r[8]=f*g+d*B+p*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*A+s*r*c-s*o*A}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],h=l*o-a*c,f=a*A-l*r,d=c*r-o*A,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const Q=1/p;return e[0]=h*Q,e[1]=(s*c-l*n)*Q,e[2]=(a*n-s*o)*Q,e[3]=f*Q,e[4]=(l*t-s*A)*Q,e[5]=(s*r-a*t)*Q,e[6]=d*Q,e[7]=(n*A-c*t)*Q,e[8]=(o*t-n*r)*Q,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+e,-s*c,s*A,-s*(-c*o+A*a)+a+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_r.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ha.prototype.isMatrix3=!0;let be=Ha;const _r=new be,lA=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fA=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){const i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=_n(s.r),s.g=_n(s.g),s.b=_n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:lA,fromXYZ:fA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:We,toXYZ:lA,fromXYZ:fA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Oe=gf();function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=dr("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_n(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_n(t[n]/255)*255):t[n]=_n(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let df=0;class Da{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yr(s[o].image)):r.push(yr(s[o]))}else r=yr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let pf=0;const Tr=new _;class Lt extends gi{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=Pn,s=Pn,r=Tt,o=ai,a=sn,A=zt,c=Lt.DEFAULT_ANISOTROPY,l=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ki(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Tr).x}get height(){return this.source.getSize(Tr).y}get depth(){return this.source.getSize(Tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Qc;Lt.DEFAULT_ANISOTROPY=1;const ka=class ka{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const A=e.elements,c=A[0],l=A[4],h=A[8],f=A[1],d=A[5],p=A[9],Q=A[2],u=A[6],g=A[10];if(Math.abs(l-f)<.01&&Math.abs(h-Q)<.01&&Math.abs(p-u)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+Q)<.1&&Math.abs(p+u)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,B=(d+1)/2,I=(g+1)/2,M=(l+f)/4,S=(h+Q)/4,C=(p+u)/4;return E>B&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=S/n):B>I?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=M/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=S/r,s=C/r),this.set(n,s,r,t),this}let m=Math.sqrt((u-p)*(u-p)+(h-Q)*(h-Q)+(f-l)*(f-l));return Math.abs(m)<.001&&(m=1),this.x=(u-p)/m,this.y=(h-Q)/m,this.z=(f-l)/m,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ka.prototype.isVector4=!0;let rt=ka;class wf extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Lt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Da(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends wf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class bc extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cf extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cr=class Cr{constructor(e,t,n,s,r,o,a,A,c,l,h,f,d,p,Q,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c,l,h,f,d,p,Q,u)}set(e,t,n,s,r,o,a,A,c,l,h,f,d,p,Q,u){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=A,g[2]=c,g[6]=l,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=Q,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*l,d=o*h,p=a*l,Q=a*h;t[0]=A*l,t[4]=-A*h,t[8]=c,t[1]=d+p*c,t[5]=f-Q*c,t[9]=-a*A,t[2]=Q-f*c,t[6]=p+d*c,t[10]=o*A}else if(e.order==="YXZ"){const f=A*l,d=A*h,p=c*l,Q=c*h;t[0]=f+Q*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=d*a-p,t[6]=Q+f*a,t[10]=o*A}else if(e.order==="ZXY"){const f=A*l,d=A*h,p=c*l,Q=c*h;t[0]=f-Q*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*l,t[9]=Q-f*a,t[2]=-o*c,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){const f=o*l,d=o*h,p=a*l,Q=a*h;t[0]=A*l,t[4]=p*c-d,t[8]=f*c+Q,t[1]=A*h,t[5]=Q*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){const f=o*A,d=o*c,p=a*A,Q=a*c;t[0]=A*l,t[4]=Q-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=d*h+p,t[10]=f-Q*h}else if(e.order==="XZY"){const f=o*A,d=o*c,p=a*A,Q=a*c;t[0]=A*l,t[4]=-h,t[8]=c*l,t[1]=f*h+Q,t[5]=o*l,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*l,t[10]=Q*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,Df)}lookAt(e,t,n){const s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Fn.crossVectors(n,Gt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Fn.crossVectors(n,Gt)),Fn.normalize(),bs.crossVectors(Gt,Fn),s[0]=Fn.x,s[4]=bs.x,s[8]=Gt.x,s[1]=Fn.y,s[5]=bs.y,s[9]=Gt.y,s[2]=Fn.z,s[6]=bs.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],h=n[5],f=n[9],d=n[13],p=n[2],Q=n[6],u=n[10],g=n[14],m=n[3],E=n[7],B=n[11],I=n[15],M=s[0],S=s[4],C=s[8],v=s[12],P=s[1],b=s[5],T=s[9],Y=s[13],z=s[2],F=s[6],K=s[10],N=s[14],X=s[3],$=s[7],le=s[11],ue=s[15];return r[0]=o*M+a*P+A*z+c*X,r[4]=o*S+a*b+A*F+c*$,r[8]=o*C+a*T+A*K+c*le,r[12]=o*v+a*Y+A*N+c*ue,r[1]=l*M+h*P+f*z+d*X,r[5]=l*S+h*b+f*F+d*$,r[9]=l*C+h*T+f*K+d*le,r[13]=l*v+h*Y+f*N+d*ue,r[2]=p*M+Q*P+u*z+g*X,r[6]=p*S+Q*b+u*F+g*$,r[10]=p*C+Q*T+u*K+g*le,r[14]=p*v+Q*Y+u*N+g*ue,r[3]=m*M+E*P+B*z+I*X,r[7]=m*S+E*b+B*F+I*$,r[11]=m*C+E*T+B*K+I*le,r[15]=m*v+E*Y+B*N+I*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],c=e[13],l=e[2],h=e[6],f=e[10],d=e[14],p=e[3],Q=e[7],u=e[11],g=e[15],m=A*d-c*f,E=a*d-c*h,B=a*f-A*h,I=o*d-c*l,M=o*f-A*l,S=o*h-a*l;return t*(Q*m-u*E+g*B)-n*(p*m-u*I+g*M)+s*(p*E-Q*I+g*S)-r*(p*B-Q*M+u*S)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],A=e[2],c=e[6],l=e[10];return t*(o*l-a*c)-n*(r*l-a*A)+s*(r*c-o*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],h=e[9],f=e[10],d=e[11],p=e[12],Q=e[13],u=e[14],g=e[15],m=t*a-n*o,E=t*A-s*o,B=t*c-r*o,I=n*A-s*a,M=n*c-r*a,S=s*c-r*A,C=l*Q-h*p,v=l*u-f*p,P=l*g-d*p,b=h*u-f*Q,T=h*g-d*Q,Y=f*g-d*u,z=m*Y-E*T+B*b+I*P-M*v+S*C;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/z;return e[0]=(a*Y-A*T+c*b)*F,e[1]=(s*T-n*Y-r*b)*F,e[2]=(Q*S-u*M+g*I)*F,e[3]=(f*M-h*S-d*I)*F,e[4]=(A*P-o*Y-c*v)*F,e[5]=(t*Y-s*P+r*v)*F,e[6]=(u*B-p*S-g*E)*F,e[7]=(l*S-f*B+d*E)*F,e[8]=(o*T-a*P+c*C)*F,e[9]=(n*P-t*T-r*C)*F,e[10]=(p*M-Q*B+g*m)*F,e[11]=(h*B-l*M-d*m)*F,e[12]=(a*v-o*b-A*C)*F,e[13]=(t*b-n*v+s*C)*F,e[14]=(Q*E-p*I-u*m)*F,e[15]=(l*I-h*E+f*m)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,l*a+n,l*A-s*o,0,c*A-s*a,l*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,c=r+r,l=o+o,h=a+a,f=r*c,d=r*l,p=r*h,Q=o*l,u=o*h,g=a*h,m=A*c,E=A*l,B=A*h,I=n.x,M=n.y,S=n.z;return s[0]=(1-(Q+g))*I,s[1]=(d+B)*I,s[2]=(p-E)*I,s[3]=0,s[4]=(d-B)*M,s[5]=(1-(f+g))*M,s[6]=(u+m)*M,s[7]=0,s[8]=(p+E)*S,s[9]=(u-m)*S,s[10]=(1-(f+Q))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Di.set(s[0],s[1],s[2]).length();const a=Di.set(s[4],s[5],s[6]).length(),A=Di.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qt.copy(this);const c=1/o,l=1/a,h=1/A;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=l,qt.elements[5]*=l,qt.elements[6]*=l,qt.elements[8]*=h,qt.elements[9]*=h,qt.elements[10]*=h,t.setFromRotationMatrix(qt),n.x=o,n.y=a,n.z=A,this}makePerspective(e,t,n,s,r,o,a=pn,A=!1){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,Q;if(A)p=r/(o-r),Q=o*r/(o-r);else if(a===pn)p=-(o+r)/(o-r),Q=-2*o*r/(o-r);else if(a===Cs)p=-o/(o-r),Q=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=Q,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pn,A=!1){const c=this.elements,l=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,Q;if(A)p=1/(o-r),Q=o/(o-r);else if(a===pn)p=-2/(o-r),Q=-(o+r)/(o-r);else if(a===Cs)p=-1/(o-r),Q=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=Q,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cr.prototype.isMatrix4=!0;let nt=Cr;const Di=new _,qt=new nt,Bf=new _(0,0,0),Df=new _(1,1,1),Fn=new _,bs=new _,Gt=new _,hA=new nt,gA=new Vi;class Xn{constructor(e=0,t=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],l=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gA.setFromEuler(this),this.setFromQuaternion(gA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const uA=new _,mi=new Vi,En=new nt,_s=new _,ji=new _,Qf=new _,Ef=new Vi,dA=new _(1,0,0),pA=new _(0,1,0),wA=new _(0,0,1),CA={type:"added"},Mf={type:"removed"},Qi={type:"childadded",child:null},Lr={type:"childremoved",child:null};class vt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new _,t=new Xn,n=new Vi,s=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new be}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(dA,e)}rotateY(e){return this.rotateOnAxis(pA,e)}rotateZ(e){return this.rotateOnAxis(wA,e)}translateOnAxis(e,t){return uA.copy(e).applyQuaternion(this.quaternion),this.position.add(uA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dA,e)}translateY(e){return this.translateOnAxis(pA,e)}translateZ(e){return this.translateOnAxis(wA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_s.copy(e):_s.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ji,_s,this.up):En.lookAt(_s,ji,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(En),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(CA),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mf),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(CA),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){const h=A[c];r(e.shapes,h)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){const a=o(e.geometries),A=o(e.materials),c=o(e.textures),l=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const A=[];for(const c in a){const l=a[c];delete l.metadata,A.push(l)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new _(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Sn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vf={type:"move"};class Ur{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,A=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const Q of e.hand.values()){const u=t.getJointPose(Q,n),g=this._getHandJoint(c,Q);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}const l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=l.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Rr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Oe.workingColorSpace){if(e=hf(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rr(o,r,e+1/3),this.g=Rr(o,r,e),this.b=Rr(o,r,e-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=_c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Oe.workingToColorSpace(yt.copy(this),e),Math.round(Fe(yt.r*255,0,255))*65536+Math.round(Fe(yt.g*255,0,255))*256+Math.round(Fe(yt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.workingToColorSpace(yt.copy(this),t);const n=yt.r,s=yt.g,r=yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let A,c;const l=(a+o)/2;if(a===o)A=0,c=0;else{const h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return e.h=A,e.s=c,e.l=l,e}getRGB(e,t=Oe.workingColorSpace){return Oe.workingToColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=Xt){Oe.workingToColorSpace(yt.copy(this),e);const t=yt.r,n=yt.g,s=yt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(ys);const n=Sr(Nn.h,ys.h,t),s=Sr(Nn.s,ys.s,t),r=Sr(Nn.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yt=new Le;Le.NAMES=_c;class Qa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xf extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jt=new _,Mn=new _,Fr=new _,vn=new _,Ei=new _,Mi=new _,BA=new _,Nr=new _,Or=new _,Hr=new _,kr=new rt,Gr=new rt,Yr=new rt;class tn{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jt.subVectors(s,t),Mn.subVectors(n,t),Fr.subVectors(e,t);const o=jt.dot(jt),a=jt.dot(Mn),A=jt.dot(Fr),c=Mn.dot(Mn),l=Mn.dot(Fr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*A-a*l)*f,p=(o*l-a*A)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,vn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,vn.x),A.addScaledVector(o,vn.y),A.addScaledVector(a,vn.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return kr.setScalar(0),Gr.setScalar(0),Yr.setScalar(0),kr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,n),Yr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kr,r.x),o.addScaledVector(Gr,r.y),o.addScaledVector(Yr,r.z),o}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),Mn.subVectors(e,t),jt.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),jt.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return tn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ei.subVectors(s,n),Mi.subVectors(r,n),Nr.subVectors(e,n);const A=Ei.dot(Nr),c=Mi.dot(Nr);if(A<=0&&c<=0)return t.copy(n);Or.subVectors(e,s);const l=Ei.dot(Or),h=Mi.dot(Or);if(l>=0&&h<=l)return t.copy(s);const f=A*h-l*c;if(f<=0&&A>=0&&l<=0)return o=A/(A-l),t.copy(n).addScaledVector(Ei,o);Hr.subVectors(e,r);const d=Ei.dot(Hr),p=Mi.dot(Hr);if(p>=0&&d<=p)return t.copy(r);const Q=d*c-A*p;if(Q<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Mi,a);const u=l*p-d*h;if(u<=0&&h-l>=0&&d-p>=0)return BA.subVectors(r,s),a=(h-l)/(h-l+(d-p)),t.copy(s).addScaledVector(BA,a);const g=1/(u+Q+f);return o=Q*g,a=f*g,t.copy(n).addScaledVector(Ei,o).addScaledVector(Mi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(r,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),Ls.subVectors(this.max,$i),vi.subVectors(e.a,$i),xi.subVectors(e.b,$i),Ii.subVectors(e.c,$i),On.subVectors(xi,vi),Hn.subVectors(Ii,xi),qn.subVectors(vi,Ii);let t=[0,-On.z,On.y,0,-Hn.z,Hn.y,0,-qn.z,qn.y,On.z,0,-On.x,Hn.z,0,-Hn.x,qn.z,0,-qn.x,-On.y,On.x,0,-Hn.y,Hn.x,0,-qn.y,qn.x,0];return!zr(t,vi,xi,Ii,Ls)||(t=[1,0,0,0,1,0,0,0,1],!zr(t,vi,xi,Ii,Ls))?!1:(Us.crossVectors(On,Hn),t=[Us.x,Us.y,Us.z],zr(t,vi,xi,Ii,Ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xn=[new _,new _,new _,new _,new _,new _,new _,new _],$t=new _,Ts=new ui,vi=new _,xi=new _,Ii=new _,On=new _,Hn=new _,qn=new _,$i=new _,Ls=new _,Us=new _,jn=new _;function zr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);const a=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),A=e.dot(jn),c=t.dot(jn),l=n.dot(jn);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}const pt=new _,Rs=new pe;let If=0;class Zt extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:If++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rA,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rA&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ea extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yc extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ve extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Pf=new ui,es=new _,Jr=new _;class Ms{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);const t=es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(Jr)),this.expandByPoint(es.copy(e.center).sub(Jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sf=0;const Vt=new nt,Kr=new vt,Pi=new _,Yt=new ui,ts=new ui,Mt=new _;class St extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?yc:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,n){return Vt.makeTranslation(e,t,n),this.applyMatrix4(Vt),this}scale(e,t,n){return Vt.makeScale(e,t,n),this.applyMatrix4(Vt),this}lookAt(e){return Kr.lookAt(e),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Yt.min,ts.min),Yt.expandByPoint(Mt),Mt.addVectors(Yt.max,ts.max),Yt.expandByPoint(Mt)):(Yt.expandByPoint(ts.min),Yt.expandByPoint(ts.max))}Yt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)Mt.fromBufferAttribute(a,c),A&&(Pi.fromBufferAttribute(e,c),Mt.add(Pi)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],A=[];for(let C=0;C<n.count;C++)a[C]=new _,A[C]=new _;const c=new _,l=new _,h=new _,f=new pe,d=new pe,p=new pe,Q=new _,u=new _;function g(C,v,P){c.fromBufferAttribute(n,C),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,P),l.sub(c),h.sub(c),d.sub(f),p.sub(f);const b=1/(d.x*p.y-p.x*d.y);isFinite(b)&&(Q.copy(l).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(b),u.copy(h).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(b),a[C].add(Q),a[v].add(Q),a[P].add(Q),A[C].add(u),A[v].add(u),A[P].add(u))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let C=0,v=m.length;C<v;++C){const P=m[C],b=P.start,T=P.count;for(let Y=b,z=b+T;Y<z;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const E=new _,B=new _,I=new _,M=new _;function S(C){I.fromBufferAttribute(s,C),M.copy(I);const v=a[C];E.copy(v),E.sub(I.multiplyScalar(I.dot(v))).normalize(),B.crossVectors(M,v);const b=B.dot(A[C])<0?-1:1;o.setXYZW(C,E.x,E.y,E.z,b)}for(let C=0,v=m.length;C<v;++C){const P=m[C],b=P.start,T=P.count;for(let Y=b,z=b+T;Y<z;Y+=3)S(e.getX(Y+0)),S(e.getX(Y+1)),S(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new _,r=new _,o=new _,a=new _,A=new _,c=new _,l=new _,h=new _;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),Q=e.getX(f+1),u=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,Q),o.fromBufferAttribute(t,u),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,p),A.fromBufferAttribute(n,Q),c.fromBufferAttribute(n,u),a.add(l),A.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(Q,A.x,A.y,A.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,A){const c=a.array,l=a.itemSize,h=a.normalized,f=new c.constructor(A.length*l);let d=0,p=0;for(let Q=0,u=A.length;Q<u;Q++){a.isInterleavedBufferAttribute?d=A[Q]*a.data.stride+a.offset:d=A[Q]*l;for(let g=0;g<l;g++)f[p++]=c[d++]}return new Zt(f,l,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,s=this.attributes;for(const a in s){const A=s[a],c=e(A,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const A=[],c=r[a];for(let l=0,h=c.length;l<h;l++){const f=c[l],d=e(f,n);A.push(d)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,A=o.length;a<A;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const A=this.parameters;for(const c in A)A[c]!==void 0&&(e[c]=A[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const A in n){const c=n[A];e.data.attributes[A]=c.toJSON(e.data)}const s={};let r=!1;for(const A in this.morphAttributes){const c=this.morphAttributes[A],l=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];l.push(d.toJSON(e.data))}l.length>0&&(s[A]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(t))}const r=e.morphAttributes;for(const c in r){const l=[],h=r[c];for(let f=0,d=h.length;f<d;f++)l.push(h[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,l=o.length;c<l;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let bf=0;class vs extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Ri,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=fo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const A=r[a];delete A.metadata,o.push(A)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new _,Vr=new _,Fs=new _,kn=new _,Xr=new _,Ns=new _,Wr=new _;class Tc{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vr.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Vr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fs),a=kn.dot(this.direction),A=-kn.dot(Fs),c=kn.lengthSq(),l=Math.abs(1-o*o);let h,f,d,p;if(l>0)if(h=o*A-a,f=o*a-A,p=r*l,h>=0)if(f>=-p)if(f<=p){const Q=1/l;h*=Q,f*=Q,d=h*(h+o*f+2*a)+f*(o*h+f+2*A)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*A)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*A)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-A),r),d=-h*h+f*(f+2*A)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-A),r),d=f*(f+2*A)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-A),r),d=-h*h+f*(f+2*A)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vr).addScaledVector(Fs,f),d}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A;const c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,A=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,A=(e.min.z-f.z)*h),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){Xr.subVectors(t,e),Ns.subVectors(n,e),Wr.crossVectors(Xr,Ns);let o=this.direction.dot(Wr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const A=a*this.direction.dot(Ns.crossVectors(kn,Ns));if(A<0)return null;const c=a*this.direction.dot(Xr.cross(kn));if(c<0||A+c>o)return null;const l=-a*kn.dot(Wr);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hs extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const DA=new nt,$n=new Tc,Os=new Ms,mA=new _,Hs=new _,ks=new _,Gs=new _,Zr=new _,Ys=new _,QA=new _,zs=new _;class wt extends vt{constructor(e=new St,t=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ys.set(0,0,0);for(let A=0,c=r.length;A<c;A++){const l=a[A],h=r[A];l!==0&&(Zr.fromBufferAttribute(h,e),o?Ys.addScaledVector(Zr,l):Ys.addScaledVector(Zr.sub(t),l))}t.add(Ys)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(Os.containsPoint($n.origin)===!1&&($n.intersectSphere(Os,mA)===null||$n.origin.distanceToSquared(mA)>(e.far-e.near)**2))&&(DA.copy(r).invert(),$n.copy(e.ray).applyMatrix4(DA),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,Q=f.length;p<Q;p++){const u=f[p],g=o[u.materialIndex],m=Math.max(u.start,d.start),E=Math.min(a.count,Math.min(u.start+u.count,d.start+d.count));for(let B=m,I=E;B<I;B+=3){const M=a.getX(B),S=a.getX(B+1),C=a.getX(B+2);s=Js(this,g,e,n,c,l,h,M,S,C),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),Q=Math.min(a.count,d.start+d.count);for(let u=p,g=Q;u<g;u+=3){const m=a.getX(u),E=a.getX(u+1),B=a.getX(u+2);s=Js(this,o,e,n,c,l,h,m,E,B),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let p=0,Q=f.length;p<Q;p++){const u=f[p],g=o[u.materialIndex],m=Math.max(u.start,d.start),E=Math.min(A.count,Math.min(u.start+u.count,d.start+d.count));for(let B=m,I=E;B<I;B+=3){const M=B,S=B+1,C=B+2;s=Js(this,g,e,n,c,l,h,M,S,C),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),Q=Math.min(A.count,d.start+d.count);for(let u=p,g=Q;u<g;u+=3){const m=u,E=u+1,B=u+2;s=Js(this,o,e,n,c,l,h,m,E,B),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}}function _f(i,e,t,n,s,r,o,a){let A;if(e.side===Ht?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===Vn,a),A===null)return null;zs.copy(a),zs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zs);return c<t.near||c>t.far?null:{distance:c,point:zs.clone(),object:i}}function Js(i,e,t,n,s,r,o,a,A,c){i.getVertexPosition(a,Hs),i.getVertexPosition(A,ks),i.getVertexPosition(c,Gs);const l=_f(i,e,t,n,Hs,ks,Gs,QA);if(l){const h=new _;tn.getBarycoord(QA,Hs,ks,Gs,h),s&&(l.uv=tn.getInterpolatedAttribute(s,a,A,c,h,new pe)),r&&(l.uv1=tn.getInterpolatedAttribute(r,a,A,c,h,new pe)),o&&(l.normal=tn.getInterpolatedAttribute(o,a,A,c,h,new _),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:A,c,normal:new _,materialIndex:0};tn.getNormal(Hs,ks,Gs,f.normal),l.face=f,l.barycoord=h}return l}class Lc extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,A,c=Pt,l=Pt,h,f){super(null,o,a,A,c,l,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class EA extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Si=new nt,MA=new nt,Ks=[],vA=new ui,yf=new nt,ns=new wt,is=new Ms;class Uc extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new EA(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),vA.copy(e.boundingBox).applyMatrix4(Si),this.boundingBox.union(vA)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),is.copy(e.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),e.ray.intersectsSphere(is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Si),MA.multiplyMatrices(n,Si),ns.matrixWorld=MA,ns.raycast(e,Ks);for(let o=0,a=Ks.length;o<a;o++){const A=Ks[o];A.instanceId=r,A.object=this,t.push(A)}Ks.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new EA(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,ua,nn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qr=new _,Tf=new _,Lf=new be;class ii{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qr.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(qr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Lf.getNormalMatrix(e),s=this.coplanarPoint(qr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Ms,Uf=new pe(.5,.5),Vs=new _;class Ma{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],c=r[3],l=r[4],h=r[5],f=r[6],d=r[7],p=r[8],Q=r[9],u=r[10],g=r[11],m=r[12],E=r[13],B=r[14],I=r[15];if(s[0].setComponents(c-o,d-l,g-p,I-m).normalize(),s[1].setComponents(c+o,d+l,g+p,I+m).normalize(),s[2].setComponents(c+a,d+h,g+Q,I+E).normalize(),s[3].setComponents(c-a,d-h,g-Q,I-E).normalize(),n)s[4].setComponents(A,f,u,B).normalize(),s[5].setComponents(c-A,d-f,g-u,I-B).normalize();else if(s[4].setComponents(c-A,d-f,g-u,I-B).normalize(),t===pn)s[5].setComponents(c+A,d+f,g+u,I+B).normalize();else if(t===Cs)s[5].setComponents(A,f,u,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Uf.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Vs.x=s.normal.x>0?e.max.x:e.min.x,Vs.y=s.normal.y>0?e.max.y:e.min.y,Vs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rc extends Lt{constructor(e=[],t=li,n,s,r,o,a,A,c,l){super(e,t,n,s,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $o extends Lt{constructor(e,t,n,s,r,o,a,A,c){super(e,t,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yi extends Lt{constructor(e,t,n=Dn,s,r,o,a=Pt,A=Pt,c,l=Tn,h=1){if(l!==Tn&&l!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Rf extends Yi{constructor(e,t=Dn,n=li,s,r,o=Pt,a=Pt,A,c=Tn){const l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,s,r,o,a,A,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fc extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const A=[],c=[],l=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2));function p(Q,u,g,m,E,B,I,M,S,C,v){const P=B/S,b=I/C,T=B/2,Y=I/2,z=M/2,F=S+1,K=C+1;let N=0,X=0;const $=new _;for(let le=0;le<K;le++){const ue=le*b-Y;for(let Ce=0;Ce<F;Ce++){const ze=Ce*P-T;$[Q]=ze*m,$[u]=ue*E,$[g]=z,c.push($.x,$.y,$.z),$[Q]=0,$[u]=0,$[g]=M>0?1:-1,l.push($.x,$.y,$.z),h.push(Ce/S),h.push(1-le/C),N+=1}}for(let le=0;le<C;le++)for(let ue=0;ue<S;ue++){const Ce=f+ue+F*le,ze=f+ue+F*(le+1),at=f+(ue+1)+F*(le+1),Je=f+(ue+1)+F*le;A.push(Ce,ze,Je),A.push(ze,at,Je),X+=6}a.addGroup(d,X,v),d+=X,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class va extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],f=[],d=[];let p=0;const Q=[],u=n/2;let g=0;m(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function m(){const B=new _,I=new _;let M=0;const S=(t-e)/n;for(let C=0;C<=r;C++){const v=[],P=C/r,b=P*(t-e)+e;for(let T=0;T<=s;T++){const Y=T/s,z=Y*A+a,F=Math.sin(z),K=Math.cos(z);I.x=b*F,I.y=-P*n+u,I.z=b*K,h.push(I.x,I.y,I.z),B.set(F,S,K).normalize(),f.push(B.x,B.y,B.z),d.push(Y,1-P),v.push(p++)}Q.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){const P=Q[v][C],b=Q[v+1][C],T=Q[v+1][C+1],Y=Q[v][C+1];(e>0||v!==0)&&(l.push(P,b,Y),M+=3),(t>0||v!==r-1)&&(l.push(b,T,Y),M+=3)}c.addGroup(g,M,0),g+=M}function E(B){const I=p,M=new pe,S=new _;let C=0;const v=B===!0?e:t,P=B===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,u*P,0),f.push(0,P,0),d.push(.5,.5),p++;const b=p;for(let T=0;T<=s;T++){const z=T/s*A+a,F=Math.cos(z),K=Math.sin(z);S.x=v*K,S.y=u*P,S.z=v*F,h.push(S.x,S.y,S.z),f.push(0,P,0),M.x=F*.5+.5,M.y=K*.5*P+.5,d.push(M.x,M.y),p++}for(let T=0;T<s;T++){const Y=I+T,z=b+T;B===!0?l.push(z,z+1,Y):l.push(z+1,z,Y),C+=3}c.addGroup(g,C,B===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xa extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const E=new _,B=new _,I=new _;for(let M=0;M<t.length;M+=3)d(t[M+0],E),d(t[M+1],B),d(t[M+2],I),A(E,B,I,m)}function A(m,E,B,I){const M=I+1,S=[];for(let C=0;C<=M;C++){S[C]=[];const v=m.clone().lerp(B,C/M),P=E.clone().lerp(B,C/M),b=M-C;for(let T=0;T<=b;T++)T===0&&C===M?S[C][T]=v:S[C][T]=v.clone().lerp(P,T/b)}for(let C=0;C<M;C++)for(let v=0;v<2*(M-C)-1;v++){const P=Math.floor(v/2);v%2===0?(f(S[C][P+1]),f(S[C+1][P]),f(S[C][P])):(f(S[C][P+1]),f(S[C+1][P+1]),f(S[C+1][P]))}}function c(m){const E=new _;for(let B=0;B<r.length;B+=3)E.x=r[B+0],E.y=r[B+1],E.z=r[B+2],E.normalize().multiplyScalar(m),r[B+0]=E.x,r[B+1]=E.y,r[B+2]=E.z}function l(){const m=new _;for(let E=0;E<r.length;E+=3){m.x=r[E+0],m.y=r[E+1],m.z=r[E+2];const B=u(m)/2/Math.PI+.5,I=g(m)/Math.PI+.5;o.push(B,1-I)}p(),h()}function h(){for(let m=0;m<o.length;m+=6){const E=o[m+0],B=o[m+2],I=o[m+4],M=Math.max(E,B,I),S=Math.min(E,B,I);M>.9&&S<.1&&(E<.2&&(o[m+0]+=1),B<.2&&(o[m+2]+=1),I<.2&&(o[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function d(m,E){const B=m*3;E.x=e[B+0],E.y=e[B+1],E.z=e[B+2]}function p(){const m=new _,E=new _,B=new _,I=new _,M=new pe,S=new pe,C=new pe;for(let v=0,P=0;v<r.length;v+=9,P+=6){m.set(r[v+0],r[v+1],r[v+2]),E.set(r[v+3],r[v+4],r[v+5]),B.set(r[v+6],r[v+7],r[v+8]),M.set(o[P+0],o[P+1]),S.set(o[P+2],o[P+3]),C.set(o[P+4],o[P+5]),I.copy(m).add(E).add(B).divideScalar(3);const b=u(I);Q(M,P+0,m,b),Q(S,P+2,E,b),Q(C,P+4,B,b)}}function Q(m,E,B,I){I<0&&m.x===1&&(o[E]=m.x-1),B.x===0&&B.z===0&&(o[E]=I/2/Math.PI+.5)}function u(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.vertices,e.indices,e.radius,e.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),A=t||(o.isVector2?new pe:new _);return A.copy(a).sub(o).normalize(),A}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new _,s=[],r=[],o=[],a=new _,A=new nt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(A.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Fe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(A.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ia extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=A-this.aX,d=c-this.aY;A=f*l-d*h+this.aX,c=f*h+d*l+this.aY}return n.set(A,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ff extends Ia{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pa(){let i=0,e=0,t=0,n=0;function s(r,o,a,A){i=r,e=a,t=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,h){let f=(o-r)/c-(a-r)/(c+l)+(a-o)/l,d=(a-o)/l-(A-o)/(l+h)+(A-a)/h;f*=l,d*=l,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const xA=new _,IA=new _,jr=new Pa,$r=new Pa,eo=new Pa;class Nc extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(IA.subVectors(s[0],s[1]).add(s[0]),c=IA);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(xA.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=xA),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),Q=Math.pow(h.distanceToSquared(f),d),u=Math.pow(f.distanceToSquared(l),d);Q<1e-4&&(Q=1),p<1e-4&&(p=Q),u<1e-4&&(u=Q),jr.initNonuniformCatmullRom(c.x,h.x,f.x,l.x,p,Q,u),$r.initNonuniformCatmullRom(c.y,h.y,f.y,l.y,p,Q,u),eo.initNonuniformCatmullRom(c.z,h.z,f.z,l.z,p,Q,u)}else this.curveType==="catmullrom"&&(jr.initCatmullRom(c.x,h.x,f.x,l.x,this.tension),$r.initCatmullRom(c.y,h.y,f.y,l.y,this.tension),eo.initCatmullRom(c.z,h.z,f.z,l.z,this.tension));return n.set(jr.calc(A),$r.calc(A),eo.calc(A)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function PA(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,A=i*a;return(2*t-2*n+r+o)*A+(-3*t+3*n-2*r-o)*a+r*i+t}function Nf(i,e){const t=1-i;return t*t*e}function Of(i,e){return 2*(1-i)*i*e}function Hf(i,e){return i*i*e}function gs(i,e,t,n){return Nf(i,e)+Of(i,t)+Hf(i,n)}function kf(i,e){const t=1-i;return t*t*t*e}function Gf(i,e){const t=1-i;return 3*t*t*i*e}function Yf(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function us(i,e,t,n,s){return kf(i,e)+Gf(i,t)+Yf(i,n)+zf(i,s)}class Oc extends Qn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(e,s.x,r.x,o.x,a.x),us(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jf extends Qn{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(e,s.x,r.x,o.x,a.x),us(e,s.y,r.y,o.y,a.y),us(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hc extends Qn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends Qn{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kc extends Qn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(e,s.x,r.x,o.x),gs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends Qn{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(e,s.x,r.x,o.x),gs(e,s.y,r.y,o.y),gs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yc extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(PA(a,A.x,c.x,l.x,h.x),PA(a,A.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var ea=Object.freeze({__proto__:null,ArcCurve:Ff,CatmullRomCurve3:Nc,CubicBezierCurve:Oc,CubicBezierCurve3:Jf,EllipseCurve:Ia,LineCurve:Hc,LineCurve3:Kf,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Gc,SplineCurve:Yc});class Vf extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,A=o.getPoints(a);for(let c=0;c<A.length;c++){const l=A[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ea[s.type]().fromJSON(s))}return this}}class SA extends Vf{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hc(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new kc(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Oc(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Yc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+a,t+A,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,A){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,A),this}absellipse(e,t,n,s,r,o,a,A){const c=new Ia(e,t,n,s,r,o,a,A);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class zc extends SA{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new SA().fromJSON(s))}return this}}function Xf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Jc(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,A,c;if(n&&(r=$f(i,e,r,t)),i.length>80*t){a=i[0],A=i[1];let l=a,h=A;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<A&&(A=p),d>l&&(l=d),p>h&&(h=p)}c=Math.max(l-a,h-A),c=c!==0?32767/c:0}return Bs(r,o,t,a,A,c,0),o}function Jc(i,e,t,n,s){let r;if(s===lh(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=bA(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bA(o/n|0,i[o],i[o+1],r);return r&&zi(r,r.next)&&(ms(r),r=r.next),r}function hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zi(t,t.next)||ot(t.prev,t,t.next)===0)){if(ms(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sh(i,n,s,r);let a=i;for(;i.prev!==i.next;){const A=i.prev,c=i.next;if(r?Zf(i,n,s,r):Wf(i)){e.push(A.i,i.i,c.i),ms(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qf(hi(i),e),Bs(i,e,t,n,s,r,2)):o===2&&jf(i,e,t,n,s,r):Bs(hi(i),e,t,n,s,r,1);break}}}function Wf(i){const e=i.prev,t=i,n=i.next;if(ot(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,A=t.y,c=n.y,l=Math.min(s,r,o),h=Math.min(a,A,c),f=Math.max(s,r,o),d=Math.max(a,A,c);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=f&&p.y>=h&&p.y<=d&&cs(s,a,r,A,o,c,p.x,p.y)&&ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zf(i,e,t,n){const s=i.prev,r=i,o=i.next;if(ot(s,r,o)>=0)return!1;const a=s.x,A=r.x,c=o.x,l=s.y,h=r.y,f=o.y,d=Math.min(a,A,c),p=Math.min(l,h,f),Q=Math.max(a,A,c),u=Math.max(l,h,f),g=ta(d,p,e,t,n),m=ta(Q,u,e,t,n);let E=i.prevZ,B=i.nextZ;for(;E&&E.z>=g&&B&&B.z<=m;){if(E.x>=d&&E.x<=Q&&E.y>=p&&E.y<=u&&E!==s&&E!==o&&cs(a,l,A,h,c,f,E.x,E.y)&&ot(E.prev,E,E.next)>=0||(E=E.prevZ,B.x>=d&&B.x<=Q&&B.y>=p&&B.y<=u&&B!==s&&B!==o&&cs(a,l,A,h,c,f,B.x,B.y)&&ot(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=Q&&E.y>=p&&E.y<=u&&E!==s&&E!==o&&cs(a,l,A,h,c,f,E.x,E.y)&&ot(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;B&&B.z<=m;){if(B.x>=d&&B.x<=Q&&B.y>=p&&B.y<=u&&B!==s&&B!==o&&cs(a,l,A,h,c,f,B.x,B.y)&&ot(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function qf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!zi(n,s)&&Vc(n,t,t.next,s)&&Ds(n,s)&&Ds(s,n)&&(e.push(n.i,t.i,s.i),ms(t),ms(t.next),t=i=s),t=t.next}while(t!==i);return hi(t)}function jf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ah(o,a)){let A=Xc(o,a);o=hi(o,o.next),A=hi(A,A.next),Bs(o,e,t,n,s,r,0),Bs(A,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $f(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,A=r<o-1?e[r+1]*n:i.length,c=Jc(i,a,A,n,!1);c===c.next&&(c.steiner=!0),s.push(oh(c))}s.sort(eh);for(let r=0;r<s.length;r++)t=th(s[r],t);return t}function eh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function th(i,e){const t=nh(i,e);if(!t)return e;const n=Xc(t,i);return hi(n,n.next),hi(t,t.next)}function nh(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(zi(i,t))return t;do{if(zi(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,A=o.x,c=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=A&&n!==t.x&&Kc(s<c?n:r,s,A,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Ds(t,i)&&(h<l||h===l&&(t.x>o.x||t.x===o.x&&ih(o,t)))&&(o=t,l=h)}t=t.next}while(t!==a);return o}function ih(i,e){return ot(i.prev,i,e.prev)<0&&ot(e.next,i,i.next)<0}function sh(i,e,t,n){let s=i;do s.z===0&&(s.z=ta(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rh(s)}function rh(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let A=t;for(;a>0||A>0&&o;)a!==0&&(A===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ta(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function oh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kc(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function cs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Kc(i,e,t,n,s,r,o,a)}function ah(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ah(i,e)&&(Ds(i,e)&&Ds(e,i)&&ch(i,e)&&(ot(i.prev,i,e.prev)||ot(i,e.prev,e))||zi(i,e)&&ot(i.prev,i,i.next)>0&&ot(e.prev,e,e.next)>0)}function ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zi(i,e){return i.x===e.x&&i.y===e.y}function Vc(i,e,t,n){const s=Ws(ot(i,e,t)),r=Ws(ot(i,e,n)),o=Ws(ot(t,n,i)),a=Ws(ot(t,n,e));return!!(s!==r&&o!==a||s===0&&Xs(i,t,e)||r===0&&Xs(i,n,e)||o===0&&Xs(t,i,n)||a===0&&Xs(t,e,n))}function Xs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ws(i){return i>0?1:i<0?-1:0}function Ah(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ds(i,e){return ot(i.prev,i,i.next)<0?ot(i,e,i.next)>=0&&ot(i,i.prev,e)>=0:ot(i,e,i.prev)<0||ot(i,i.next,e)<0}function ch(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xc(i,e){const t=na(i.i,i.x,i.y),n=na(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bA(i,e,t,n){const s=na(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ms(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function na(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lh(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class fh{static triangulate(e,t,n=2){return Xf(e,t,n)}}class ds{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ds.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];_A(e),yA(n,e);let o=e.length;t.forEach(_A);for(let A=0;A<t.length;A++)s.push(o),o+=t[A].length,yA(n,t[A]);const a=fh.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}}function _A(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yA(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Qs extends xa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qs(e.radius,e.detail)}}class Wn extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),c=a+1,l=A+1,h=e/a,f=t/A,d=[],p=[],Q=[],u=[];for(let g=0;g<l;g++){const m=g*f-o;for(let E=0;E<c;E++){const B=E*h-r;p.push(B,-m,0),Q.push(0,0,1),u.push(E/a),u.push(1-g/A)}}for(let g=0;g<A;g++)for(let m=0;m<a;m++){const E=m+c*g,B=m+c*(g+1),I=m+1+c*(g+1),M=m+1+c*g;d.push(E,B,M),d.push(B,I,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(Q,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sa extends St{constructor(e=new zc([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,A=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,A,l),a+=A,A=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(l){const h=s.length/3,f=l.extractPoints(t);let d=f.shape;const p=f.holes;ds.isClockWise(d)===!1&&(d=d.reverse());for(let u=0,g=p.length;u<g;u++){const m=p[u];ds.isClockWise(m)===!0&&(p[u]=m.reverse())}const Q=ds.triangulateShape(d,p);for(let u=0,g=p.length;u<g;u++){const m=p[u];d=d.concat(m)}for(let u=0,g=d.length;u<g;u++){const m=d[u];s.push(m.x,m.y,0),r.push(0,0,1),o.push(m.x,m.y)}for(let u=0,g=Q.length;u<g;u++){const m=Q[u],E=m[0]+h,B=m[1]+h,I=m[2]+h;n.push(E,B,I),A+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return hh(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Sa(n,e.curveSegments)}}function hh(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Wi extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const A=Math.min(o+a,Math.PI);let c=0;const l=[],h=new _,f=new _,d=[],p=[],Q=[],u=[];for(let g=0;g<=n;g++){const m=[],E=g/n,B=o+E*a,I=e*Math.cos(B),M=Math.sqrt(e*e-I*I);let S=0;g===0&&o===0?S=.5/t:g===n&&A===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const v=C/t,P=s+v*r;h.x=-M*Math.cos(P),h.y=I,h.z=M*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),Q.push(f.x,f.y,f.z),u.push(v+S,1-E),m.push(c++)}l.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const E=l[g][m+1],B=l[g][m],I=l[g+1][m],M=l[g+1][m+1];(g!==0||o>0)&&d.push(E,B,M),(g!==n-1||A<Math.PI)&&d.push(B,I,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(Q,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ba extends St{constructor(e=new Gc(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new _,A=new _,c=new pe;let l=new _;const h=[],f=[],d=[],p=[];Q(),this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function Q(){for(let E=0;E<t;E++)u(E);u(r===!1?t:0),m(),g()}function u(E){l=e.getPointAt(E/t,l);const B=o.normals[E],I=o.binormals[E];for(let M=0;M<=s;M++){const S=M/s*Math.PI*2,C=Math.sin(S),v=-Math.cos(S);A.x=v*B.x+C*I.x,A.y=v*B.y+C*I.y,A.z=v*B.z+C*I.z,A.normalize(),f.push(A.x,A.y,A.z),a.x=l.x+n*A.x,a.y=l.y+n*A.y,a.z=l.z+n*A.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let B=1;B<=s;B++){const I=(s+1)*(E-1)+(B-1),M=(s+1)*E+(B-1),S=(s+1)*E+B,C=(s+1)*(E-1)+B;p.push(I,M,C),p.push(M,S,C)}}function m(){for(let E=0;E<=t;E++)for(let B=0;B<=s;B++)c.x=E/t,c.y=B/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ba(new ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(TA(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(TA(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ut(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const s in n)e[s]=n[s]}return e}function TA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const uh={clone:Ji,merge:Ut};var dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ph=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=ph,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=gh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new _().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wh extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xs extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ch extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$l,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bh extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zc extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Dh extends Zc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const to=new nt,LA=new _,UA=new _;class mh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=zt,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;LA.setFromMatrixPosition(e.matrixWorld),t.position.copy(LA),UA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(UA),t.updateMatrixWorld(),to.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Cs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zs=new _,qs=new Vi,fn=new _;class qc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zs,qs,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zs,qs,fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zs,qs,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zs,qs,fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new _,RA=new pe,FA=new pe;class Wt extends qc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,RA,FA),t.subVectors(FA,RA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class _a extends qc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qh extends mh{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eh extends Zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const bi=-90,_i=1;class Mh extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wt(bi,_i,e,t);s.layers=this.layers,this.add(s);const r=new Wt(bi,_i,e,t);r.layers=this.layers,this.add(r);const o=new Wt(bi,_i,e,t);o.layers=this.layers,this.add(o);const a=new Wt(bi,_i,e,t);a.layers=this.layers,this.add(a);const A=new Wt(bi,_i,e,t);A.layers=this.layers,this.add(A);const c=new Wt(bi,_i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(const c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,A,c,l]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const Q=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=Q,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vh extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const NA=new nt;class xh{constructor(e,t,n=0,s=1/0){this.ray=new Tc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return NA.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(NA),this}intersectObject(e,t=!0,n=[]){return ia(e,this,n,t),n.sort(OA),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ia(e[s],this,n,t);return n.sort(OA),n}}function OA(i,e){return i.distance-e.distance}function ia(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ia(r[o],e,t,!0)}}const Ga=class Ga{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ga.prototype.isMatrix2=!0;let HA=Ga;function kA(i,e,t,n){const s=Ih(n);switch(t){case Ic:return i*e;case ua:return i*e/s.components*s.byteLength;case da:return i*e/s.components*s.byteLength;case fi:return i*e*2/s.components*s.byteLength;case pa:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case rr:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ar:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case mo:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case vo:case xo:case Po:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case fr:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Ko:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hr:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ih(i){switch(i){case zt:case Ec:return{byteLength:1,components:1};case ps:case Mc:case yn:return{byteLength:2,components:1};case ha:case ga:return{byteLength:2,components:4};case Dn:case fa:case nn:return{byteLength:4,components:1};case vc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:la}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=la);function jc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ph(i){const e=new WeakMap;function t(a,A){const c=a.array,l=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(A,f),i.bufferData(A,c,l),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,A,c){const l=A.array,h=A.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,l);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],Q=h[d];Q.start<=p.start+p.count+1?p.count=Math.max(p.count,Q.start+Q.count-p.start):(++f,h[f]=Q)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const Q=h[d];i.bufferSubData(c,Q.start*l.BYTES_PER_ELEMENT,l,Q.start,Q.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const A=e.get(a);A&&(i.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:s,remove:r,update:o}}var Sh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Th=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$h=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Og=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,su=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ou=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,au=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Au=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Su=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ru=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ju=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ku=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ju=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$u=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ed=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,td=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,id=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,od=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ad=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ad=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ue={alphahash_fragment:Sh,alphahash_pars_fragment:bh,alphamap_fragment:_h,alphamap_pars_fragment:yh,alphatest_fragment:Th,alphatest_pars_fragment:Lh,aomap_fragment:Uh,aomap_pars_fragment:Rh,batching_pars_vertex:Fh,batching_vertex:Nh,begin_vertex:Oh,beginnormal_vertex:Hh,bsdfs:kh,iridescence_fragment:Gh,bumpmap_pars_fragment:Yh,clipping_planes_fragment:zh,clipping_planes_pars_fragment:Jh,clipping_planes_pars_vertex:Kh,clipping_planes_vertex:Vh,color_fragment:Xh,color_pars_fragment:Wh,color_pars_vertex:Zh,color_vertex:qh,common:jh,cube_uv_reflection_fragment:$h,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:Ag,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:mg,envmap_vertex:fg,fog_vertex:hg,fog_pars_vertex:gg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:wg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Dg,lights_toon_fragment:Qg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Mg,lights_phong_pars_fragment:vg,lights_physical_fragment:xg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Ug,map_fragment:Rg,map_pars_fragment:Fg,map_particle_fragment:Ng,map_particle_pars_fragment:Og,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:kg,morphinstance_vertex:Gg,morphcolor_vertex:Yg,morphnormal_vertex:zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:Vg,normal_fragment_maps:Xg,normal_pars_fragment:Wg,normal_pars_vertex:Zg,normal_vertex:qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:eu,clearcoat_pars_fragment:tu,iridescence_pars_fragment:nu,opaque_fragment:iu,packing:su,premultiplied_alpha_fragment:ru,project_vertex:ou,dithering_fragment:au,dithering_pars_fragment:Au,roughnessmap_fragment:cu,roughnessmap_pars_fragment:lu,shadowmap_pars_fragment:fu,shadowmap_pars_vertex:hu,shadowmap_vertex:gu,shadowmask_pars_fragment:uu,skinbase_vertex:du,skinning_pars_vertex:pu,skinning_vertex:wu,skinnormal_vertex:Cu,specularmap_fragment:Bu,specularmap_pars_fragment:Du,tonemapping_fragment:mu,tonemapping_pars_fragment:Qu,transmission_fragment:Eu,transmission_pars_fragment:Mu,uv_pars_fragment:vu,uv_pars_vertex:xu,uv_vertex:Iu,worldpos_vertex:Pu,background_vert:Su,background_frag:bu,backgroundCube_vert:_u,backgroundCube_frag:yu,cube_vert:Tu,cube_frag:Lu,depth_vert:Uu,depth_frag:Ru,distance_vert:Fu,distance_frag:Nu,equirect_vert:Ou,equirect_frag:Hu,linedashed_vert:ku,linedashed_frag:Gu,meshbasic_vert:Yu,meshbasic_frag:zu,meshlambert_vert:Ju,meshlambert_frag:Ku,meshmatcap_vert:Vu,meshmatcap_frag:Xu,meshnormal_vert:Wu,meshnormal_frag:Zu,meshphong_vert:qu,meshphong_frag:ju,meshphysical_vert:$u,meshphysical_frag:ed,meshtoon_vert:td,meshtoon_frag:nd,points_vert:id,points_frag:sd,shadow_vert:rd,shadow_frag:od,sprite_vert:ad,sprite_frag:Ad},ce={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new _},probesMax:{value:new _},probesResolution:{value:new _}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},gn={basic:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Ut([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Ut([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Ut([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Ut([ce.points,ce.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Ut([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Ut([ce.common,ce.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Ut([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Ut([ce.sprite,ce.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:Ut([ce.common,ce.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:Ut([ce.lights,ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};gn.physical={uniforms:Ut([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const js={r:0,b:0,g:0},cd=new nt,$c=new be;$c.set(-1,0,0,0,1,0,0,0,1);function ld(i,e,t,n,s,r){const o=new Le(0);let a=s===!0?0:1,A,c,l=null,h=0,f=null;function d(m){let E=m.isScene===!0?m.background:null;if(E&&E.isTexture){const B=m.backgroundBlurriness>0;E=e.get(E,B)}return E}function p(m){let E=!1;const B=d(m);B===null?u(o,a):B&&B.isColor&&(u(B,1),E=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function Q(m,E){const B=d(E);B&&(B.isCubeTexture||B.mapping===Dr)?(c===void 0&&(c=new wt(new Xi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ji(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=B,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cd.makeRotationFromEuler(E.backgroundRotation)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($c),c.material.toneMapped=Oe.getTransfer(B.colorSpace)!==We,(l!==B||h!==B.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=B,h=B.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):B&&B.isTexture&&(A===void 0&&(A=new wt(new Wn(2,2),new mn({name:"BackgroundMaterial",uniforms:Ji(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=B,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.toneMapped=Oe.getTransfer(B.colorSpace)!==We,B.matrixAutoUpdate===!0&&B.updateMatrix(),A.material.uniforms.uvTransform.value.copy(B.matrix),(l!==B||h!==B.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,l=B,h=B.version,f=i.toneMapping),A.layers.enableAll(),m.unshift(A,A.geometry,A.material,0,0,null))}function u(m,E){m.getRGB(js,Wc(i)),t.buffers.color.setClear(js.r,js.g,js.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,E=1){o.set(m),a=E,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,u(o,a)},render:p,addToRenderList:Q,dispose:g}}function fd(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,T,Y,z,F){let K=!1;const N=h(b,z,Y,T);r!==N&&(r=N,c(r.object)),K=d(b,z,Y,F),K&&p(b,z,Y,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,B(b,T,Y,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function A(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function h(b,T,Y,z){const F=z.wireframe===!0;let K=n[T.id];K===void 0&&(K={},n[T.id]=K);const N=b.isInstancedMesh===!0?b.id:0;let X=K[N];X===void 0&&(X={},K[N]=X);let $=X[Y.id];$===void 0&&($={},X[Y.id]=$);let le=$[F];return le===void 0&&(le=f(A()),$[F]=le),le}function f(b){const T=[],Y=[],z=[];for(let F=0;F<t;F++)T[F]=0,Y[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:Y,attributeDivisors:z,object:b,attributes:{},index:null}}function d(b,T,Y,z){const F=r.attributes,K=T.attributes;let N=0;const X=Y.getAttributes();for(const $ in X)if(X[$].location>=0){const ue=F[$];let Ce=K[$];if(Ce===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Ce=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Ce=b.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function p(b,T,Y,z){const F={},K=T.attributes;let N=0;const X=Y.getAttributes();for(const $ in X)if(X[$].location>=0){let ue=K[$];ue===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));const Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),F[$]=Ce,N++}r.attributes=F,r.attributesNum=N,r.index=z}function Q(){const b=r.newAttributes;for(let T=0,Y=b.length;T<Y;T++)b[T]=0}function u(b){g(b,0)}function g(b,T){const Y=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;Y[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),F[b]!==T&&(i.vertexAttribDivisor(b,T),F[b]=T)}function m(){const b=r.newAttributes,T=r.enabledAttributes;for(let Y=0,z=T.length;Y<z;Y++)T[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),T[Y]=0)}function E(b,T,Y,z,F,K,N){N===!0?i.vertexAttribIPointer(b,T,Y,F,K):i.vertexAttribPointer(b,T,Y,z,F,K)}function B(b,T,Y,z){Q();const F=z.attributes,K=Y.getAttributes(),N=T.defaultAttributeValues;for(const X in K){const $=K[X];if($.location>=0){let le=F[X];if(le===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),le!==void 0){const ue=le.normalized,Ce=le.itemSize,ze=e.get(le);if(ze===void 0)continue;const at=ze.buffer,Je=ze.type,q=ze.bytesPerElement,ie=Je===i.INT||Je===i.UNSIGNED_INT||le.gpuType===fa;if(le.isInterleavedBufferAttribute){const ee=le.data,Se=ee.stride,_e=le.offset;if(ee.isInstancedInterleavedBuffer){for(let xe=0;xe<$.locationSize;xe++)g($.location+xe,ee.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let xe=0;xe<$.locationSize;xe++)u($.location+xe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let xe=0;xe<$.locationSize;xe++)E($.location+xe,Ce/$.locationSize,Je,ue,Se*q,(_e+Ce/$.locationSize*xe)*q,ie)}else{if(le.isInstancedBufferAttribute){for(let ee=0;ee<$.locationSize;ee++)g($.location+ee,le.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ee=0;ee<$.locationSize;ee++)u($.location+ee);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ee=0;ee<$.locationSize;ee++)E($.location+ee,Ce/$.locationSize,Je,ue,Ce*q,Ce/$.locationSize*ee*q,ie)}}else if(N!==void 0){const ue=N[X];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv($.location,ue);break;case 3:i.vertexAttrib3fv($.location,ue);break;case 4:i.vertexAttrib4fv($.location,ue);break;default:i.vertexAttrib1fv($.location,ue)}}}}m()}function I(){v();for(const b in n){const T=n[b];for(const Y in T){const z=T[Y];for(const F in z){const K=z[F];for(const N in K)l(K[N].object),delete K[N];delete z[F]}}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const T=n[b.id];for(const Y in T){const z=T[Y];for(const F in z){const K=z[F];for(const N in K)l(K[N].object),delete K[N];delete z[F]}}delete n[b.id]}function S(b){for(const T in n){const Y=n[T];for(const z in Y){const F=Y[z];if(F[b.id]===void 0)continue;const K=F[b.id];for(const N in K)l(K[N].object),delete K[N];delete F[b.id]}}}function C(b){for(const T in n){const Y=n[T],z=b.isInstancedMesh===!0?b.id:0,F=Y[z];if(F!==void 0){for(const K in F){const N=F[K];for(const X in N)l(N[X].object),delete N[X];delete F[K]}delete Y[z],Object.keys(Y).length===0&&delete n[T]}}}function v(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:C,releaseStatesOfProgram:S,initAttributes:Q,enableAttribute:u,disableUnusedAttributes:m}}function hd(i,e,t){let n;function s(A){n=A}function r(A,c){i.drawArrays(n,A,c),t.update(c,n,1)}function o(A,c,l){l!==0&&(i.drawArraysInstanced(n,A,c,l),t.update(c,n,l))}function a(A,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,c,0,l);let f=0;for(let d=0;d<l;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==sn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const C=S===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==zt&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==nn&&!C)}function A(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=A(c);l!==c&&(Pe("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Q=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:Q,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:m,maxVaryings:E,maxFragmentUniforms:B,maxSamples:I,samples:M}}function ud(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ii,a=new be,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=l(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,Q=h.clipIntersection,u=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!u)r?l(null):c();else{const m=r?0:n,E=m*4;let B=g.clippingState||null;A.value=B,B=l(p,f,E,d);for(let I=0;I!==E;++I)B[I]=t[I];g.clippingState=B,this.numIntersection=Q?this.numPlanes:0,this.numPlanes+=m}};function c(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,f,d,p){const Q=h!==null?h.length:0;let u=null;if(Q!==0){if(u=A.value,p!==!0||u===null){const g=d+Q*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(u===null||u.length<g)&&(u=new Float32Array(g));for(let E=0,B=d;E!==Q;++E,B+=4)o.copy(h[E]).applyMatrix4(m,a),o.normal.toArray(u,B),u[B+3]=o.constant}A.value=u,A.needsUpdate=!0}return e.numPlanes=Q,e.numIntersection=0,u}}const Jn=4,GA=[.125,.215,.35,.446,.526,.582],ri=20,dd=256,ss=new _a,YA=new Le;let no=null,io=0,so=0,ro=!1;const pd=new _;class zA{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=pd}=r;no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,s,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=VA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=KA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,e.scissorTest=!1,yi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===li||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:yn,format:sn,colorSpace:gr,depthBuffer:!1},s=JA(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=JA(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wd(r)),this._blurMaterial=Bd(r,e,t),this._ggxMaterial=Cd(r,e,t)}return s}_compileMaterial(e){const t=new wt(new St,e);this._renderer.compile(t,ss)}_sceneToCubeUV(e,t,n,s,r){const A=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(YA),h.toneMapping=wn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wt(new Xi,new hs({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1})));const Q=this._backgroundBox,u=Q.material;let g=!1;const m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(YA),g=!0);for(let E=0;E<6;E++){const B=E%3;B===0?(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+l[E],r.y,r.z)):B===1?(A.up.set(0,0,c[E]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+l[E],r.z)):(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+l[E]));const I=this._cubeSize;yi(s,B*I,E>2?I:0,I,I),h.setRenderTarget(s),g&&h.render(Q,A),h.render(e,A)}h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===li||e.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=VA()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=KA());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const A=this._cubeSize;yi(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,ss)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const A=o.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-l*l),f=0+c*1.25,d=h*f,{_lodMax:p}=this,Q=this._sizeLods[n],u=3*Q*(n>p-Jn?n-p+Jn:0),g=4*(this._cubeSize-Q);A.envMap.value=e.texture,A.roughness.value=d,A.mipInt.value=p-t,yi(r,u,g,3*Q,2*Q),s.setRenderTarget(r),s.render(a,ss),A.envMap.value=r.texture,A.roughness.value=0,A.mipInt.value=p-n,yi(e,u,g,3*Q,2*Q),s.setRenderTarget(e),s.render(a,ss)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ke("blur direction must be either latitudinal or longitudinal!");const l=3,h=this._lodMeshes[s];h.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ri-1),Q=r/p,u=isFinite(r)?1+Math.floor(l*Q):ri;u>ri&&Pe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${ri}`);const g=[];let m=0;for(let S=0;S<ri;++S){const C=S/Q,v=Math.exp(-C*C/2);g.push(v),S===0?m+=v:S<u&&(m+=2*v)}for(let S=0;S<g.length;S++)g[S]=g[S]/m;f.envMap.value=e.texture,f.samples.value=u,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=p,f.mipInt.value=E-n;const B=this._sizeLods[s],I=3*B*(s>E-Jn?s-E+Jn:0),M=4*(this._cubeSize-B);yi(t,I,M,3*B,2*B),A.setRenderTarget(t),A.render(h,ss)}}function wd(i){const e=[],t=[],n=[];let s=i;const r=i-Jn+1+GA.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let A=1/a;o>i-Jn?A=GA[o-i+Jn-1]:o===0&&(A=0),t.push(A);const c=1/(a-2),l=-c,h=1+c,f=[l,l,h,l,h,h,l,l,h,h,l,h],d=6,p=6,Q=3,u=2,g=1,m=new Float32Array(Q*p*d),E=new Float32Array(u*p*d),B=new Float32Array(g*p*d);for(let M=0;M<d;M++){const S=M%3*2/3-1,C=M>2?0:-1,v=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];m.set(v,Q*p*M),E.set(f,u*p*M);const P=[M,M,M,M,M,M];B.set(P,g*p*M)}const I=new St;I.setAttribute("position",new Zt(m,Q)),I.setAttribute("uv",new Zt(E,u)),I.setAttribute("faceIndex",new Zt(B,g)),n.push(new wt(I,null)),s>Jn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function JA(i,e,t){const n=new Cn(i,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cd(i,e,t){return new mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dd,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Bd(i,e,t){const n=new Float32Array(ri),s=new _(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function KA(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function VA(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function mr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class el extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:bn});r.uniforms.tEquirect.value=t;const o=new wt(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=Tt),new Mh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}function Dd(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===vr||d===xr)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const Q=new el(p.height);return Q.fromEquirectangularTexture(i,f),e.set(f,Q),f.addEventListener("dispose",c),a(Q.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const d=f.mapping,p=d===vr||d===xr,Q=d===li||d===Gi;if(p||Q){let u=t.get(f);const g=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new zA(i)),u=p?n.fromEquirectangular(f,u):n.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),u.texture;if(u!==void 0)return u.texture;{const m=f.image;return p&&m&&m.height>0||Q&&m&&A(m)?(n===null&&(n=new zA(i)),u=p?n.fromEquirectangular(f):n.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),f.addEventListener("dispose",l),u.texture):null}}}return f}function a(f,d){return d===vr?f.mapping=li:d===xr&&(f.mapping=Gi),f}function A(f){let d=0;const p=6;for(let Q=0;Q<p;Q++)f[Q]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function md(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Qd(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function A(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,p=h.attributes.position;let Q=0;if(p===void 0)return;if(d!==null){const m=d.array;Q=d.version;for(let E=0,B=m.length;E<B;E+=3){const I=m[E+0],M=m[E+1],S=m[E+2];f.push(I,M,M,S,S,I)}}else{const m=p.array;Q=p.version;for(let E=0,B=m.length/3-1;E<B;E+=3){const I=E+0,M=E+1,S=E+2;f.push(I,M,M,S,S,I)}}const u=new(p.count>=65535?yc:Ea)(f,1);u.version=Q;const g=r.get(h);g&&e.remove(g),r.set(h,u)}function l(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:A,getWireframeAttribute:l}}function Ed(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function A(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function l(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let Q=0;for(let u=0;u<d;u++)Q+=f[u];t.update(Q,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function Md(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vd(i,e,t){const n=new WeakMap,s=new rt;function r(o,a,A){const c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let P=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",P)};var d=P;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,Q=a.morphAttributes.normal!==void 0,u=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let B=0;p===!0&&(B=1),Q===!0&&(B=2),u===!0&&(B=3);let I=a.attributes.position.count*B,M=1;I>e.maxTextureSize&&(M=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const S=new Float32Array(I*M*4*h),C=new bc(S,I,M,h);C.type=nn,C.needsUpdate=!0;const v=B*4;for(let b=0;b<h;b++){const T=g[b],Y=m[b],z=E[b],F=I*M*4*b;for(let K=0;K<T.count;K++){const N=K*v;p===!0&&(s.fromBufferAttribute(T,K),S[F+N+0]=s.x,S[F+N+1]=s.y,S[F+N+2]=s.z,S[F+N+3]=0),Q===!0&&(s.fromBufferAttribute(Y,K),S[F+N+4]=s.x,S[F+N+5]=s.y,S[F+N+6]=s.z,S[F+N+7]=0),u===!0&&(s.fromBufferAttribute(z,K),S[F+N+8]=s.x,S[F+N+9]=s.y,S[F+N+10]=s.z,S[F+N+11]=z.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new pe(I,M)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let u=0;u<c.length;u++)p+=c[u];const Q=a.morphTargetsRelative?1:1-p;A.getUniforms().setValue(i,"morphTargetBaseInfluence",Q),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xd(i,e,t,n,s){let r=new WeakMap;function o(c){const l=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function a(){r=new WeakMap}function A(c){const l=c.target;l.removeEventListener("dispose",A),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const Id={[dc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function Pd(i,e,t,n,s,r){const o=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Yi(e,t):void 0}),a=new Cn(e,t,{type:yn,depthBuffer:!1,stencilBuffer:!1}),A=new St;A.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Ve([0,2,0,0,2,0],2));const c=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new wt(A,c),h=new _a(-1,1,1,-1,0,1);let f=null,d=null,p=!1,Q,u=null,g=[],m=!1;this.setSize=function(E,B){o.setSize(E,B),a.setSize(E,B);for(let I=0;I<g.length;I++){const M=g[I];M.setSize&&M.setSize(E,B)}},this.setEffects=function(E){g=E,m=g.length>0&&g[0].isRenderPass===!0;const B=o.width,I=o.height;for(let M=0;M<g.length;M++){const S=g[M];S.setSize&&S.setSize(B,I)}},this.begin=function(E,B){if(p||E.toneMapping===wn&&g.length===0)return!1;if(u=B,B!==null){const I=B.width,M=B.height;(o.width!==I||o.height!==M)&&this.setSize(I,M)}return m===!1&&E.setRenderTarget(o),Q=E.toneMapping,E.toneMapping=wn,!0},this.hasRenderPass=function(){return m},this.end=function(E,B){E.toneMapping=Q,p=!0;let I=o,M=a;for(let S=0;S<g.length;S++){const C=g[S];if(C.enabled!==!1&&(C.render(E,M,I,B),C.needsSwap!==!1)){const v=I;I=M,M=v}}if(f!==E.outputColorSpace||d!==E.toneMapping){f=E.outputColorSpace,d=E.toneMapping,c.defines={},Oe.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const S=Id[d];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(u),E.render(l,h),u=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),A.dispose(),c.dispose()}}const tl=new Lt,sa=new Yi(1,1),nl=new bc,il=new Cf,sl=new Rc,XA=[],WA=[],ZA=new Float32Array(16),qA=new Float32Array(9),jA=new Float32Array(4);function Zi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=XA[s];if(r===void 0&&(r=new Float32Array(s),XA[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qr(i,e){let t=WA[e];t===void 0&&(t=new Int32Array(e),WA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function _d(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function yd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Td(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;jA.set(n),i.uniformMatrix2fv(this.addr,!1,jA),Qt(t,n)}}function Ld(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;qA.set(n),i.uniformMatrix3fv(this.addr,!1,qA),Qt(t,n)}}function Ud(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;ZA.set(n),i.uniformMatrix4fv(this.addr,!1,ZA),Qt(t,n)}}function Rd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Nd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Od(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Hd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Gd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Yd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function zd(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sa.compareFunction=t.isReversedDepthBuffer()?Ba:Ca,r=sa):r=tl,t.setTexture2D(e||r,s)}function Jd(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||il,s)}function Kd(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sl,s)}function Vd(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nl,s)}function Xd(i){switch(i){case 5126:return Sd;case 35664:return bd;case 35665:return _d;case 35666:return yd;case 35674:return Td;case 35675:return Ld;case 35676:return Ud;case 5124:case 35670:return Rd;case 35667:case 35671:return Fd;case 35668:case 35672:return Nd;case 35669:case 35673:return Od;case 5125:return Hd;case 36294:return kd;case 36295:return Gd;case 36296:return Yd;case 35678:case 36198:case 36298:case 36306:case 35682:return zd;case 35679:case 36299:case 36307:return Jd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return Vd}}function Wd(i,e){i.uniform1fv(this.addr,e)}function Zd(i,e){const t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function qd(i,e){const t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function jd(i,e){const t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function $d(i,e){const t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ep(i,e){const t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tp(i,e){const t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function np(i,e){i.uniform1iv(this.addr,e)}function ip(i,e){i.uniform2iv(this.addr,e)}function sp(i,e){i.uniform3iv(this.addr,e)}function rp(i,e){i.uniform4iv(this.addr,e)}function op(i,e){i.uniform1uiv(this.addr,e)}function ap(i,e){i.uniform2uiv(this.addr,e)}function Ap(i,e){i.uniform3uiv(this.addr,e)}function cp(i,e){i.uniform4uiv(this.addr,e)}function lp(i,e,t){const n=this.cache,s=e.length,r=Qr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sa:o=tl;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function fp(i,e,t){const n=this.cache,s=e.length,r=Qr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||il,r[o])}function hp(i,e,t){const n=this.cache,s=e.length,r=Qr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sl,r[o])}function gp(i,e,t){const n=this.cache,s=e.length,r=Qr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nl,r[o])}function up(i){switch(i){case 5126:return Wd;case 35664:return Zd;case 35665:return qd;case 35666:return jd;case 35674:return $d;case 35675:return ep;case 35676:return tp;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return sp;case 35669:case 35673:return rp;case 5125:return op;case 36294:return ap;case 36295:return Ap;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return gp}}class dp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xd(t.type)}}class pp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=up(t.type)}}class wp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function $A(i,e){i.seq.push(e),i.map[e.id]=e}function Cp(i,e,t){const n=i.name,s=n.length;for(oo.lastIndex=0;;){const r=oo.exec(n),o=oo.lastIndex;let a=r[1];const A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){$A(t,c===void 0?new dp(a,i,e):new pp(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wp(a),$A(t,h)),t=h}}}class cr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),A=e.getUniformLocation(t,a.name);Cp(a,A,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Bp=37297;let Dp=0;function mp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const tc=new be;function Qp(i){Oe._getMatrix(tc,Oe.workingColorSpace,i);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(Oe.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mp(i.getShaderSource(e),a)}else return r}function Ep(i,e){const t=Qp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Mp={[dc]:"Linear",[pc]:"Reinhard",[wc]:"Cineon",[Cc]:"ACESFilmic",[Dc]:"AgX",[mc]:"Neutral",[Bc]:"Custom"};function vp(i,e){const t=Mp[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new _;function xp(){Oe.getLuminanceCoefficients($s);const i=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ip(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Pp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ls(i){return i!==""}function ic(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ra(i){return i.replace(bp,yp)}const _p=new Map;function yp(i,e){let t=Ue[e];if(t===void 0){const n=_p.get(e);if(n!==void 0)t=Ue[n],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ra(t)}const Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(Tp,Lp)}function Lp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Up={[fs]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function Rp(i){return Up[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fp={[li]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE",[Dr]:"ENVMAP_TYPE_CUBE_UV"};function Np(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Fp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Op={[Gi]:"ENVMAP_MODE_REFRACTION"};function Hp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Op[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kp={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Zl]:"ENVMAP_BLENDING_MIX",[ql]:"ENVMAP_BLENDING_ADD"};function Gp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kp[i.combine]||"ENVMAP_BLENDING_NONE"}function Yp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zp(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const A=Rp(t),c=Np(t),l=Hp(t),h=Gp(t),f=Yp(t),d=Ip(t),p=Pp(r),Q=s.createProgram();let u,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ls).join(`
`),u.length>0&&(u+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ls).join(`
`),g.length>0&&(g+=`
`)):(u=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),g=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==wn?vp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Ep("linearToOutputTexel",t.outputColorSpace),xp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),o=ra(o),o=ic(o,t),o=sc(o,t),a=ra(a),a=ic(a,t),a=sc(a,t),o=rc(o),a=rc(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,u=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,g=["#define varying in",t.glslVersion===oA?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const E=m+u+o,B=m+g+a,I=ec(s,s.VERTEX_SHADER,E),M=ec(s,s.FRAGMENT_SHADER,B);s.attachShader(Q,I),s.attachShader(Q,M),t.index0AttributeName!==void 0?s.bindAttribLocation(Q,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(Q,0,"position"),s.linkProgram(Q);function S(b){if(i.debug.checkShaderErrors){const T=s.getProgramInfoLog(Q)||"",Y=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(M)||"",F=T.trim(),K=Y.trim(),N=z.trim();let X=!0,$=!0;if(s.getProgramParameter(Q,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,Q,I,M);else{const le=nc(s,I,"vertex"),ue=nc(s,M,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(Q,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+le+`
`+ue)}else F!==""?Pe("WebGLProgram: Program Info Log:",F):(K===""||N==="")&&($=!1);$&&(b.diagnostics={runnable:X,programLog:F,vertexShader:{log:K,prefix:u},fragmentShader:{log:N,prefix:g}})}s.deleteShader(I),s.deleteShader(M),C=new cr(s,Q),v=Sp(s,Q)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(Q,Bp)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(Q),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dp++,this.cacheKey=e,this.usedTimes=1,this.program=Q,this.vertexShader=I,this.fragmentShader=M,this}let Jp=0;class Kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vp(e),t.set(e,n)),n}}class Vp{constructor(e){this.id=Jp++,this.code=e,this.usedTimes=0}}function Xp(i){return i===fi||i===fr||i===hr}function Wp(i,e,t,n,s,r){const o=new ma,a=new Kp,A=new Set,c=[],l=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(C){return A.add(C),C===0?"uv":`uv${C}`}function Q(C,v,P,b,T,Y){const z=b.fog,F=T.geometry,K=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?b.environment:null,N=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,X=e.get(C.envMap||K,N),$=X&&X.mapping===Dr?X.image.height:null,le=d[C.type];C.precision!==null&&(f=n.getMaxPrecision(C.precision),f!==C.precision&&Pe("WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));const ue=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ce=ue!==void 0?ue.length:0;let ze=0;F.morphAttributes.position!==void 0&&(ze=1),F.morphAttributes.normal!==void 0&&(ze=2),F.morphAttributes.color!==void 0&&(ze=3);let at,Je,q,ie;if(le){const Be=gn[le];at=Be.vertexShader,Je=Be.fragmentShader}else{at=C.vertexShader,Je=C.fragmentShader;const Be=a.getVertexShaderStage(C),ct=a.getFragmentShaderStage(C);a.update(C,Be,ct),q=Be.id,ie=ct.id}const ee=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),_e=T.isInstancedMesh===!0,xe=T.isBatchedMesh===!0,ft=!!C.map,Ne=!!C.matcap,je=!!X,Ke=!!C.aoMap,Ge=!!C.lightMap,ut=!!C.bumpMap&&C.wireframe===!1,Ct=!!C.normalMap,Et=!!C.displacementMap,xt=!!C.emissiveMap,At=!!C.metalnessMap,dt=!!C.roughnessMap,L=C.anisotropy>0,Nt=C.clearcoat>0,Xe=C.dispersion>0,x=C.iridescence>0,w=C.sheen>0,R=C.transmission>0,k=L&&!!C.anisotropyMap,J=Nt&&!!C.clearcoatMap,te=Nt&&!!C.clearcoatNormalMap,se=Nt&&!!C.clearcoatRoughnessMap,V=x&&!!C.iridescenceMap,Z=x&&!!C.iridescenceThicknessMap,re=w&&!!C.sheenColorMap,Qe=w&&!!C.sheenRoughnessMap,Ae=!!C.specularMap,oe=!!C.specularColorMap,ve=!!C.specularIntensityMap,Ie=R&&!!C.transmissionMap,ye=R&&!!C.thicknessMap,y=!!C.gradientMap,ne=!!C.alphaMap,W=C.alphaTest>0,ae=!!C.alphaHash,ge=!!C.extensions;let j=wn;C.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(j=i.toneMapping);const me={shaderID:le,shaderType:C.type,shaderName:C.name,vertexShader:at,fragmentShader:Je,defines:C.defines,customVertexShaderID:q,customFragmentShaderID:ie,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:xe,batchingColor:xe&&T._colorsTexture!==null,instancing:_e,instancingColor:_e&&T.instanceColor!==null,instancingMorph:_e&&T.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!C.alphaToCoverage,map:ft,matcap:Ne,envMap:je,envMapMode:je&&X.mapping,envMapCubeUVHeight:$,aoMap:Ke,lightMap:Ge,bumpMap:ut,normalMap:Ct,displacementMap:Et,emissiveMap:xt,normalMapObjectSpace:Ct&&C.normalMapType===ef,normalMapTangentSpace:Ct&&C.normalMapType===qo,packedNormalMap:Ct&&C.normalMapType===qo&&Xp(C.normalMap.format),metalnessMap:At,roughnessMap:dt,anisotropy:L,anisotropyMap:k,clearcoat:Nt,clearcoatMap:J,clearcoatNormalMap:te,clearcoatRoughnessMap:se,dispersion:Xe,iridescence:x,iridescenceMap:V,iridescenceThicknessMap:Z,sheen:w,sheenColorMap:re,sheenRoughnessMap:Qe,specularMap:Ae,specularColorMap:oe,specularIntensityMap:ve,transmission:R,transmissionMap:Ie,thicknessMap:ye,gradientMap:y,opaque:C.transparent===!1&&C.blending===Ri&&C.alphaToCoverage===!1,alphaMap:ne,alphaTest:W,alphaHash:ae,combine:C.combine,mapUv:ft&&p(C.map.channel),aoMapUv:Ke&&p(C.aoMap.channel),lightMapUv:Ge&&p(C.lightMap.channel),bumpMapUv:ut&&p(C.bumpMap.channel),normalMapUv:Ct&&p(C.normalMap.channel),displacementMapUv:Et&&p(C.displacementMap.channel),emissiveMapUv:xt&&p(C.emissiveMap.channel),metalnessMapUv:At&&p(C.metalnessMap.channel),roughnessMapUv:dt&&p(C.roughnessMap.channel),anisotropyMapUv:k&&p(C.anisotropyMap.channel),clearcoatMapUv:J&&p(C.clearcoatMap.channel),clearcoatNormalMapUv:te&&p(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&p(C.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&p(C.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(C.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(C.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&p(C.sheenRoughnessMap.channel),specularMapUv:Ae&&p(C.specularMap.channel),specularColorMapUv:oe&&p(C.specularColorMap.channel),specularIntensityMapUv:ve&&p(C.specularIntensityMap.channel),transmissionMapUv:Ie&&p(C.transmissionMap.channel),thicknessMapUv:ye&&p(C.thicknessMap.channel),alphaMapUv:ne&&p(C.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ct||L),vertexNormals:!!F.attributes.normal,vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(ft||ne),fog:!!z,useFog:C.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:C.wireframe===!1&&(C.flatShading===!0||F.attributes.normal===void 0&&Ct===!1&&(C.isMeshLambertMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isMeshPhysicalMaterial)),sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:ze,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:ft&&C.map.isVideoTexture===!0&&Oe.getTransfer(C.map.colorSpace)===We,decodeVideoTextureEmissive:xt&&C.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(C.emissiveMap.colorSpace)===We,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===dn,flipSided:C.side===Ht,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ge&&C.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&C.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return me.vertexUv1s=A.has(1),me.vertexUv2s=A.has(2),me.vertexUv3s=A.has(3),A.clear(),me}function u(C){const v=[];if(C.shaderID?v.push(C.shaderID):(v.push(C.customVertexShaderID),v.push(C.customFragmentShaderID)),C.defines!==void 0)for(const P in C.defines)v.push(P),v.push(C.defines[P]);return C.isRawShaderMaterial===!1&&(g(v,C),m(v,C),v.push(i.outputColorSpace)),v.push(C.customProgramCacheKey),v.join()}function g(C,v){C.push(v.precision),C.push(v.outputColorSpace),C.push(v.envMapMode),C.push(v.envMapCubeUVHeight),C.push(v.mapUv),C.push(v.alphaMapUv),C.push(v.lightMapUv),C.push(v.aoMapUv),C.push(v.bumpMapUv),C.push(v.normalMapUv),C.push(v.displacementMapUv),C.push(v.emissiveMapUv),C.push(v.metalnessMapUv),C.push(v.roughnessMapUv),C.push(v.anisotropyMapUv),C.push(v.clearcoatMapUv),C.push(v.clearcoatNormalMapUv),C.push(v.clearcoatRoughnessMapUv),C.push(v.iridescenceMapUv),C.push(v.iridescenceThicknessMapUv),C.push(v.sheenColorMapUv),C.push(v.sheenRoughnessMapUv),C.push(v.specularMapUv),C.push(v.specularColorMapUv),C.push(v.specularIntensityMapUv),C.push(v.transmissionMapUv),C.push(v.thicknessMapUv),C.push(v.combine),C.push(v.fogExp2),C.push(v.sizeAttenuation),C.push(v.morphTargetsCount),C.push(v.morphAttributeCount),C.push(v.numDirLights),C.push(v.numPointLights),C.push(v.numSpotLights),C.push(v.numSpotLightMaps),C.push(v.numHemiLights),C.push(v.numRectAreaLights),C.push(v.numDirLightShadows),C.push(v.numPointLightShadows),C.push(v.numSpotLightShadows),C.push(v.numSpotLightShadowsWithMaps),C.push(v.numLightProbes),C.push(v.shadowMapType),C.push(v.toneMapping),C.push(v.numClippingPlanes),C.push(v.numClipIntersection),C.push(v.depthPacking)}function m(C,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),C.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),C.push(o.mask)}function E(C){const v=d[C.type];let P;if(v){const b=gn[v];P=uh.clone(b.uniforms)}else P=C.uniforms;return P}function B(C,v){let P=l.get(v);return P!==void 0?++P.usedTimes:(P=new zp(i,v,C,s),c.push(P),l.set(v,P)),P}function I(C){if(--C.usedTimes===0){const v=c.indexOf(C);c[v]=c[c.length-1],c.pop(),l.delete(C.cacheKey),C.destroy()}}function M(C){a.remove(C)}function S(){a.dispose()}return{getParameters:Q,getProgramCacheKey:u,getUniforms:E,acquireProgram:B,releaseProgram:I,releaseShaderCache:M,programs:c,dispose:S}}function Zp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ac(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,Q,u,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:Q,renderOrder:f.renderOrder,z:u,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.materialVariant=o(f),m.groupOrder=Q,m.renderOrder=f.renderOrder,m.z=u,m.group=g),e++,m}function A(f,d,p,Q,u,g){const m=a(f,d,p,Q,u,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function c(f,d,p,Q,u,g){const m=a(f,d,p,Q,u,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,d,p){t.length>1&&t.sort(f||qp),n.length>1&&n.sort(d||ac),s.length>1&&s.sort(d||ac),p&&(t.reverse(),n.reverse(),s.reverse())}function h(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:c,finish:h,sort:l}}function jp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ac,i.set(n,[o])):s>=r.length?(o=new Ac,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $p(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new Le};break;case"SpotLight":t={position:new _,direction:new _,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function ew(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let tw=0;function nw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iw(i){const e=new $p,t=ew(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);const s=new _,r=new nt,o=new nt;function a(c){let l=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,p=0,Q=0,u=0,g=0,m=0,E=0,B=0,I=0,M=0,S=0;c.sort(nw);for(let v=0,P=c.length;v<P;v++){const b=c[v],T=b.color,Y=b.intensity,z=b.distance;let F=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===fi?F=b.shadow.map.texture:F=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)l+=T.r*Y,h+=T.g*Y,f+=T.b*Y;else if(b.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(b.sh.coefficients[K],Y);S++}else if(b.isDirectionalLight){const K=e.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const N=b.shadow,X=t.get(b);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=b.shadow.matrix,m++}n.directional[d]=K,d++}else if(b.isSpotLight){const K=e.get(b);K.position.setFromMatrixPosition(b.matrixWorld),K.color.copy(T).multiplyScalar(Y),K.distance=z,K.coneCos=Math.cos(b.angle),K.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),K.decay=b.decay,n.spot[Q]=K;const N=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,N.updateMatrices(b),b.castShadow&&M++),n.spotLightMatrix[Q]=N.matrix,b.castShadow){const X=t.get(b);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.spotShadow[Q]=X,n.spotShadowMap[Q]=F,B++}Q++}else if(b.isRectAreaLight){const K=e.get(b);K.color.copy(T).multiplyScalar(Y),K.halfWidth.set(b.width*.5,0,0),K.halfHeight.set(0,b.height*.5,0),n.rectArea[u]=K,u++}else if(b.isPointLight){const K=e.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),K.distance=b.distance,K.decay=b.decay,b.castShadow){const N=b.shadow,X=t.get(b);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,X.shadowCameraNear=N.camera.near,X.shadowCameraFar=N.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=b.shadow.matrix,E++}n.point[p]=K,p++}else if(b.isHemisphereLight){const K=e.get(b);K.skyColor.copy(b.color).multiplyScalar(Y),K.groundColor.copy(b.groundColor).multiplyScalar(Y),n.hemi[g]=K,g++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==Q||C.rectAreaLength!==u||C.hemiLength!==g||C.numDirectionalShadows!==m||C.numPointShadows!==E||C.numSpotShadows!==B||C.numSpotMaps!==I||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=Q,n.rectArea.length=u,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=B,n.spotShadowMap.length=B,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=B+I-M,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,C.directionalLength=d,C.pointLength=p,C.spotLength=Q,C.rectAreaLength=u,C.hemiLength=g,C.numDirectionalShadows=m,C.numPointShadows=E,C.numSpotShadows=B,C.numSpotMaps=I,C.numLightProbes=S,n.version=tw++)}function A(c,l){let h=0,f=0,d=0,p=0,Q=0;const u=l.matrixWorldInverse;for(let g=0,m=c.length;g<m;g++){const E=c[g];if(E.isDirectionalLight){const B=n.directional[h];B.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(u),h++}else if(E.isSpotLight){const B=n.spot[d];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(u),B.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(u),d++}else if(E.isRectAreaLight){const B=n.rectArea[p];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(u),o.identity(),r.copy(E.matrixWorld),r.premultiply(u),o.extractRotation(r),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){const B=n.point[f];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(u),f++}else if(E.isHemisphereLight){const B=n.hemi[Q];B.direction.setFromMatrixPosition(E.matrixWorld),B.direction.transformDirection(u),Q++}}}return{setup:a,setupView:A,state:n}}function cc(i){const e=new iw(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){t.push(f)}function a(f){n.push(f)}function A(f){s.push(f)}function c(){e.setup(t)}function l(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:A}}function sw(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new cc(i),e.set(s,[a])):r>=o.length?(a=new cc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ow=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aw=[new _(1,0,0),new _(-1,0,0),new _(0,1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1)],Aw=[new _(0,-1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1),new _(0,-1,0),new _(0,-1,0)],lc=new nt,rs=new _,ao=new _;function cw(i,e,t){let n=new Ma;const s=new pe,r=new pe,o=new rt,a=new Ch,A=new Bh,c={},l=t.maxTextureSize,h={[Vn]:Ht,[Ht]:Vn,[dn]:dn},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:rw,fragmentShader:ow}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new St;p.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const Q=new wt(p,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let g=this.type;this.render=function(M,S,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===_l&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fs);const v=i.getRenderTarget(),P=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),T=i.state;T.setBlending(bn),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const Y=g!==this.type;Y&&S.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=M.length;z<F;z++){const K=M[z],N=K.shadow;if(N===void 0){Pe("WebGLShadowMap:",K,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const X=N.getFrameExtents();s.multiply(X),r.copy(N.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/X.x),s.x=r.x*X.x,N.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/X.y),s.y=r.y*X.y,N.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=$,N.map===null||Y===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===As){if(K.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Cn(s.x,s.y,{format:fi,type:yn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),N.map.texture.name=K.name+".shadowMap",N.map.depthTexture=new Yi(s.x,s.y,nn),N.map.depthTexture.name=K.name+".shadowMapDepth",N.map.depthTexture.format=Tn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pt,N.map.depthTexture.magFilter=Pt}else K.isPointLight?(N.map=new el(s.x),N.map.depthTexture=new Rf(s.x,Dn)):(N.map=new Cn(s.x,s.y),N.map.depthTexture=new Yi(s.x,s.y,Dn)),N.map.depthTexture.name=K.name+".shadowMap",N.map.depthTexture.format=Tn,this.type===fs?(N.map.depthTexture.compareFunction=$?Ba:Ca,N.map.depthTexture.minFilter=Tt,N.map.depthTexture.magFilter=Tt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pt,N.map.depthTexture.magFilter=Pt);N.camera.updateProjectionMatrix()}const le=N.map.isWebGLCubeRenderTarget?6:1;for(let ue=0;ue<le;ue++){if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(N.map),i.clear());const Ce=N.getViewport(ue);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),T.viewport(o)}if(K.isPointLight){const Ce=N.camera,ze=N.matrix,at=K.distance||Ce.far;at!==Ce.far&&(Ce.far=at,Ce.updateProjectionMatrix()),rs.setFromMatrixPosition(K.matrixWorld),Ce.position.copy(rs),ao.copy(Ce.position),ao.add(aw[ue]),Ce.up.copy(Aw[ue]),Ce.lookAt(ao),Ce.updateMatrixWorld(),ze.makeTranslation(-rs.x,-rs.y,-rs.z),lc.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),N._frustum.setFromProjectionMatrix(lc,Ce.coordinateSystem,Ce.reversedDepth)}else N.updateMatrices(K);n=N.getFrustum(),B(S,C,N.camera,K,this.type)}N.isPointLightShadow!==!0&&this.type===As&&m(N,C),N.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(v,P,b)};function m(M,S){const C=e.update(Q);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Cn(s.x,s.y,{format:fi,type:yn})),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,Q,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,C,d,Q,null)}function E(M,S,C,v){let P=null;const b=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)P=b;else if(P=C.isPointLight===!0?A:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const T=P.uuid,Y=S.uuid;let z=c[T];z===void 0&&(z={},c[T]=z);let F=z[Y];F===void 0&&(F=P.clone(),z[Y]=F,S.addEventListener("dispose",I)),P=F}if(P.visible=S.visible,P.wireframe=S.wireframe,v===As?P.side=S.shadowSide!==null?S.shadowSide:S.side:P.side=S.shadowSide!==null?S.shadowSide:h[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,C.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const T=i.properties.get(P);T.light=C}return P}function B(M,S,C,v,P){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===As)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const Y=e.update(M),z=M.material;if(Array.isArray(z)){const F=Y.groups;for(let K=0,N=F.length;K<N;K++){const X=F[K],$=z[X.materialIndex];if($&&$.visible){const le=E(M,$,v,P);M.onBeforeShadow(i,M,S,C,Y,le,X),i.renderBufferDirect(C,null,Y,le,M,X),M.onAfterShadow(i,M,S,C,Y,le,X)}}}else if(z.visible){const F=E(M,z,v,P);M.onBeforeShadow(i,M,S,C,Y,F,null),i.renderBufferDirect(C,null,Y,F,M,null),M.onAfterShadow(i,M,S,C,Y,F,null)}}const T=M.children;for(let Y=0,z=T.length;Y<z;Y++)B(T[Y],S,C,v,P)}function I(M){M.target.removeEventListener("dispose",I);for(const C in c){const v=c[C],P=M.target.uuid;P in v&&(v[P].dispose(),delete v[P])}}}function lw(i,e){function t(){let y=!1;const ne=new rt;let W=null;const ae=new rt(0,0,0,0);return{setMask:function(ge){W!==ge&&!y&&(i.colorMask(ge,ge,ge,ge),W=ge)},setLocked:function(ge){y=ge},setClear:function(ge,j,me,Be,ct){ct===!0&&(ge*=Be,j*=Be,me*=Be),ne.set(ge,j,me,Be),ae.equals(ne)===!1&&(i.clearColor(ge,j,me,Be),ae.copy(ne))},reset:function(){y=!1,W=null,ae.set(-1,0,0,0)}}}function n(){let y=!1,ne=!1,W=null,ae=null,ge=null;return{setReversed:function(j){if(ne!==j){const me=e.get("EXT_clip_control");j?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),ne=j;const Be=ge;ge=null,this.setClear(Be)}},getReversed:function(){return ne},setTest:function(j){j?ee(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(j){W!==j&&!y&&(i.depthMask(j),W=j)},setFunc:function(j){if(ne&&(j=ff[j]),ae!==j){switch(j){case ho:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=j}},setLocked:function(j){y=j},setClear:function(j){ge!==j&&(ge=j,ne&&(j=1-j),i.clearDepth(j))},reset:function(){y=!1,W=null,ae=null,ge=null,ne=!1}}}function s(){let y=!1,ne=null,W=null,ae=null,ge=null,j=null,me=null,Be=null,ct=null;return{setTest:function(it){y||(it?ee(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(it){ne!==it&&!y&&(i.stencilMask(it),ne=it)},setFunc:function(it,An,cn){(W!==it||ae!==An||ge!==cn)&&(i.stencilFunc(it,An,cn),W=it,ae=An,ge=cn)},setOp:function(it,An,cn){(j!==it||me!==An||Be!==cn)&&(i.stencilOp(it,An,cn),j=it,me=An,Be=cn)},setLocked:function(it){y=it},setClear:function(it){ct!==it&&(i.clearStencil(it),ct=it)},reset:function(){y=!1,ne=null,W=null,ae=null,ge=null,j=null,me=null,Be=null,ct=null}}}const r=new t,o=new n,a=new s,A=new WeakMap,c=new WeakMap;let l={},h={},f={},d=new WeakMap,p=[],Q=null,u=!1,g=null,m=null,E=null,B=null,I=null,M=null,S=null,C=new Le(0,0,0),v=0,P=!1,b=null,T=null,Y=null,z=null,F=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,X=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),N=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),N=X>=2);let le=null,ue={};const Ce=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),at=new rt().fromArray(Ce),Je=new rt().fromArray(ze);function q(y,ne,W,ae){const ge=new Uint8Array(4),j=i.createTexture();i.bindTexture(y,j),i.texParameteri(y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<W;me++)y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ne+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return j}const ie={};ie[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(ki),ut(!1),Ct(eA),ee(i.CULL_FACE),Ke(bn);function ee(y){l[y]!==!0&&(i.enable(y),l[y]=!0)}function Se(y){l[y]!==!1&&(i.disable(y),l[y]=!1)}function _e(y,ne){return f[y]!==ne?(i.bindFramebuffer(y,ne),f[y]=ne,y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function xe(y,ne){let W=p,ae=!1;if(y){W=d.get(ne),W===void 0&&(W=[],d.set(ne,W));const ge=y.textures;if(W.length!==ge.length||W[0]!==i.COLOR_ATTACHMENT0){for(let j=0,me=ge.length;j<me;j++)W[j]=i.COLOR_ATTACHMENT0+j;W.length=ge.length,ae=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ae=!0);ae&&i.drawBuffers(W)}function ft(y){return Q!==y?(i.useProgram(y),Q=y,!0):!1}const Ne={[si]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[Ll]:i.FUNC_REVERSE_SUBTRACT};Ne[Ul]=i.MIN,Ne[Rl]=i.MAX;const je={[Fl]:i.ZERO,[Nl]:i.ONE,[Ol]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Yl]:i.DST_COLOR,[kl]:i.DST_ALPHA,[Hl]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[zl]:i.ONE_MINUS_DST_COLOR,[Gl]:i.ONE_MINUS_DST_ALPHA,[Kl]:i.CONSTANT_COLOR,[Vl]:i.ONE_MINUS_CONSTANT_COLOR,[Xl]:i.CONSTANT_ALPHA,[Wl]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(y,ne,W,ae,ge,j,me,Be,ct,it){if(y===bn){u===!0&&(Se(i.BLEND),u=!1);return}if(u===!1&&(ee(i.BLEND),u=!0),y!==yl){if(y!==g||it!==P){if((m!==si||I!==si)&&(i.blendEquation(i.FUNC_ADD),m=si,I=si),it)switch(y){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tA:i.blendFunc(i.ONE,i.ONE);break;case nA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",y);break}else switch(y){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nA:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iA:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",y);break}E=null,B=null,M=null,S=null,C.set(0,0,0),v=0,g=y,P=it}return}ge=ge||ne,j=j||W,me=me||ae,(ne!==m||ge!==I)&&(i.blendEquationSeparate(Ne[ne],Ne[ge]),m=ne,I=ge),(W!==E||ae!==B||j!==M||me!==S)&&(i.blendFuncSeparate(je[W],je[ae],je[j],je[me]),E=W,B=ae,M=j,S=me),(Be.equals(C)===!1||ct!==v)&&(i.blendColor(Be.r,Be.g,Be.b,ct),C.copy(Be),v=ct),g=y,P=!1}function Ge(y,ne){y.side===dn?Se(i.CULL_FACE):ee(i.CULL_FACE);let W=y.side===Ht;ne&&(W=!W),ut(W),y.blending===Ri&&y.transparent===!1?Ke(bn):Ke(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),o.setFunc(y.depthFunc),o.setTest(y.depthTest),o.setMask(y.depthWrite),r.setMask(y.colorWrite);const ae=y.stencilWrite;a.setTest(ae),ae&&(a.setMask(y.stencilWriteMask),a.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),a.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),xt(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(y){b!==y&&(y?i.frontFace(i.CW):i.frontFace(i.CCW),b=y)}function Ct(y){y!==Sl?(ee(i.CULL_FACE),y!==T&&(y===eA?i.cullFace(i.BACK):y===bl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),T=y}function Et(y){y!==Y&&(N&&i.lineWidth(y),Y=y)}function xt(y,ne,W){y?(ee(i.POLYGON_OFFSET_FILL),(z!==ne||F!==W)&&(z=ne,F=W,o.getReversed()&&(ne=-ne),i.polygonOffset(ne,W))):Se(i.POLYGON_OFFSET_FILL)}function At(y){y?ee(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function dt(y){y===void 0&&(y=i.TEXTURE0+K-1),le!==y&&(i.activeTexture(y),le=y)}function L(y,ne,W){W===void 0&&(le===null?W=i.TEXTURE0+K-1:W=le);let ae=ue[W];ae===void 0&&(ae={type:void 0,texture:void 0},ue[W]=ae),(ae.type!==y||ae.texture!==ne)&&(le!==W&&(i.activeTexture(W),le=W),i.bindTexture(y,ne||ie[y]),ae.type=y,ae.texture=ne)}function Nt(){const y=ue[le];y!==void 0&&y.type!==void 0&&(i.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(y){ke("WebGLState:",y)}}function x(){try{i.compressedTexImage3D(...arguments)}catch(y){ke("WebGLState:",y)}}function w(){try{i.texSubImage2D(...arguments)}catch(y){ke("WebGLState:",y)}}function R(){try{i.texSubImage3D(...arguments)}catch(y){ke("WebGLState:",y)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(y){ke("WebGLState:",y)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(y){ke("WebGLState:",y)}}function te(){try{i.texStorage2D(...arguments)}catch(y){ke("WebGLState:",y)}}function se(){try{i.texStorage3D(...arguments)}catch(y){ke("WebGLState:",y)}}function V(){try{i.texImage2D(...arguments)}catch(y){ke("WebGLState:",y)}}function Z(){try{i.texImage3D(...arguments)}catch(y){ke("WebGLState:",y)}}function re(y){return h[y]!==void 0?h[y]:i.getParameter(y)}function Qe(y,ne){h[y]!==ne&&(i.pixelStorei(y,ne),h[y]=ne)}function Ae(y){at.equals(y)===!1&&(i.scissor(y.x,y.y,y.z,y.w),at.copy(y))}function oe(y){Je.equals(y)===!1&&(i.viewport(y.x,y.y,y.z,y.w),Je.copy(y))}function ve(y,ne){let W=c.get(ne);W===void 0&&(W=new WeakMap,c.set(ne,W));let ae=W.get(y);ae===void 0&&(ae=i.getUniformBlockIndex(ne,y.name),W.set(y,ae))}function Ie(y,ne){const ae=c.get(ne).get(y);A.get(ne)!==ae&&(i.uniformBlockBinding(ne,ae,y.__bindingPointIndex),A.set(ne,ae))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},h={},le=null,ue={},f={},d=new WeakMap,p=[],Q=null,u=!1,g=null,m=null,E=null,B=null,I=null,M=null,S=null,C=new Le(0,0,0),v=0,P=!1,b=null,T=null,Y=null,z=null,F=null,at.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Se,bindFramebuffer:_e,drawBuffers:xe,useProgram:ft,setBlending:Ke,setMaterial:Ge,setFlipSided:ut,setCullFace:Ct,setLineWidth:Et,setPolygonOffset:xt,setScissorTest:At,activeTexture:dt,bindTexture:L,unbindTexture:Nt,compressedTexImage2D:Xe,compressedTexImage3D:x,texImage2D:V,texImage3D:Z,pixelStorei:Qe,getParameter:re,updateUBOMapping:ve,uniformBlockBinding:Ie,texStorage2D:te,texStorage3D:se,texSubImage2D:w,texSubImage3D:R,compressedTexSubImage2D:k,compressedTexSubImage3D:J,scissor:Ae,viewport:oe,reset:ye}}function fw(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,l=new WeakMap,h=new Set;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function Q(x,w){return p?new OffscreenCanvas(x,w):dr("canvas")}function u(x,w,R){let k=1;const J=Xe(x);if((J.width>R||J.height>R)&&(k=R/Math.max(J.width,J.height)),k<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const te=Math.floor(k*J.width),se=Math.floor(k*J.height);f===void 0&&(f=Q(te,se));const V=w?Q(te,se):f;return V.width=te,V.height=se,V.getContext("2d").drawImage(x,0,0,te,se),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+te+"x"+se+")."),V}else return"data"in x&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),x;return x}function g(x){return x.generateMipmaps}function m(x){i.generateMipmap(x)}function E(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(x,w,R,k,J,te=!1){if(x!==null){if(i[x]!==void 0)return i[x];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let se;k&&(se=e.get("EXT_texture_norm16"),se||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=w;if(w===i.RED&&(R===i.FLOAT&&(V=i.R32F),R===i.HALF_FLOAT&&(V=i.R16F),R===i.UNSIGNED_BYTE&&(V=i.R8),R===i.UNSIGNED_SHORT&&se&&(V=se.R16_EXT),R===i.SHORT&&se&&(V=se.R16_SNORM_EXT)),w===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.R8UI),R===i.UNSIGNED_SHORT&&(V=i.R16UI),R===i.UNSIGNED_INT&&(V=i.R32UI),R===i.BYTE&&(V=i.R8I),R===i.SHORT&&(V=i.R16I),R===i.INT&&(V=i.R32I)),w===i.RG&&(R===i.FLOAT&&(V=i.RG32F),R===i.HALF_FLOAT&&(V=i.RG16F),R===i.UNSIGNED_BYTE&&(V=i.RG8),R===i.UNSIGNED_SHORT&&se&&(V=se.RG16_EXT),R===i.SHORT&&se&&(V=se.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RG8UI),R===i.UNSIGNED_SHORT&&(V=i.RG16UI),R===i.UNSIGNED_INT&&(V=i.RG32UI),R===i.BYTE&&(V=i.RG8I),R===i.SHORT&&(V=i.RG16I),R===i.INT&&(V=i.RG32I)),w===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RGB8UI),R===i.UNSIGNED_SHORT&&(V=i.RGB16UI),R===i.UNSIGNED_INT&&(V=i.RGB32UI),R===i.BYTE&&(V=i.RGB8I),R===i.SHORT&&(V=i.RGB16I),R===i.INT&&(V=i.RGB32I)),w===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),R===i.UNSIGNED_INT&&(V=i.RGBA32UI),R===i.BYTE&&(V=i.RGBA8I),R===i.SHORT&&(V=i.RGBA16I),R===i.INT&&(V=i.RGBA32I)),w===i.RGB&&(R===i.UNSIGNED_SHORT&&se&&(V=se.RGB16_EXT),R===i.SHORT&&se&&(V=se.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),w===i.RGBA){const Z=te?ur:Oe.getTransfer(J);R===i.FLOAT&&(V=i.RGBA32F),R===i.HALF_FLOAT&&(V=i.RGBA16F),R===i.UNSIGNED_BYTE&&(V=Z===We?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&se&&(V=se.RGBA16_EXT),R===i.SHORT&&se&&(V=se.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function I(x,w){let R;return x?w===null||w===Dn||w===ws?R=i.DEPTH24_STENCIL8:w===nn?R=i.DEPTH32F_STENCIL8:w===ps&&(R=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===ws?R=i.DEPTH_COMPONENT24:w===nn?R=i.DEPTH_COMPONENT32F:w===ps&&(R=i.DEPTH_COMPONENT16),R}function M(x,w){return g(x)===!0||x.isFramebufferTexture&&x.minFilter!==Pt&&x.minFilter!==Tt?Math.log2(Math.max(w.width,w.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?w.mipmaps.length:1}function S(x){const w=x.target;w.removeEventListener("dispose",S),v(w),w.isVideoTexture&&l.delete(w),w.isHTMLTexture&&h.delete(w)}function C(x){const w=x.target;w.removeEventListener("dispose",C),b(w)}function v(x){const w=n.get(x);if(w.__webglInit===void 0)return;const R=x.source,k=d.get(R);if(k){const J=k[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(x),Object.keys(k).length===0&&d.delete(R)}n.remove(x)}function P(x){const w=n.get(x);i.deleteTexture(w.__webglTexture);const R=x.source,k=d.get(R);delete k[w.__cacheKey],o.memory.textures--}function b(x){const w=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(w.__webglFramebuffer[k]))for(let J=0;J<w.__webglFramebuffer[k].length;J++)i.deleteFramebuffer(w.__webglFramebuffer[k][J]);else i.deleteFramebuffer(w.__webglFramebuffer[k]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[k])}else{if(Array.isArray(w.__webglFramebuffer))for(let k=0;k<w.__webglFramebuffer.length;k++)i.deleteFramebuffer(w.__webglFramebuffer[k]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let k=0;k<w.__webglColorRenderbuffer.length;k++)w.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[k]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const R=x.textures;for(let k=0,J=R.length;k<J;k++){const te=n.get(R[k]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(R[k])}n.remove(x)}let T=0;function Y(){T=0}function z(){return T}function F(x){T=x}function K(){const x=T;return x>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),T+=1,x}function N(x){const w=[];return w.push(x.wrapS),w.push(x.wrapT),w.push(x.wrapR||0),w.push(x.magFilter),w.push(x.minFilter),w.push(x.anisotropy),w.push(x.internalFormat),w.push(x.format),w.push(x.type),w.push(x.generateMipmaps),w.push(x.premultiplyAlpha),w.push(x.flipY),w.push(x.unpackAlignment),w.push(x.colorSpace),w.join()}function X(x,w){const R=n.get(x);if(x.isVideoTexture&&L(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&R.__version!==x.version){const k=x.image;if(k===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(R,x,w);return}}else x.isExternalTexture&&(R.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+w)}function $(x,w){const R=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&R.__version!==x.version){Se(R,x,w);return}else x.isExternalTexture&&(R.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+w)}function le(x,w){const R=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&R.__version!==x.version){Se(R,x,w);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+w)}function ue(x,w){const R=n.get(x);if(x.isCubeDepthTexture!==!0&&x.version>0&&R.__version!==x.version){_e(R,x,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+w)}const Ce={[lr]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ze={[Pt]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},at={[tf]:i.NEVER,[af]:i.ALWAYS,[nf]:i.LESS,[Ca]:i.LEQUAL,[sf]:i.EQUAL,[Ba]:i.GEQUAL,[rf]:i.GREATER,[of]:i.NOTEQUAL};function Je(x,w){if(w.type===nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Tt||w.magFilter===Ir||w.magFilter===Ss||w.magFilter===ai||w.minFilter===Tt||w.minFilter===Ir||w.minFilter===Ss||w.minFilter===ai)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,ze[w.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,ze[w.minFilter]),w.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pt||w.minFilter!==Ss&&w.minFilter!==ai||w.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(x,w){let R=!1;x.__webglInit===void 0&&(x.__webglInit=!0,w.addEventListener("dispose",S));const k=w.source;let J=d.get(k);J===void 0&&(J={},d.set(k,J));const te=N(w);if(te!==x.__cacheKey){J[te]===void 0&&(J[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),J[te].usedTimes++;const se=J[x.__cacheKey];se!==void 0&&(J[x.__cacheKey].usedTimes--,se.usedTimes===0&&P(w)),x.__cacheKey=te,x.__webglTexture=J[te].texture}return R}function ie(x,w,R){return Math.floor(Math.floor(x/R)/w)}function ee(x,w,R,k){const te=x.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,R,k,w.data);else{te.sort((Qe,Ae)=>Qe.start-Ae.start);let se=0;for(let Qe=1;Qe<te.length;Qe++){const Ae=te[se],oe=te[Qe],ve=Ae.start+Ae.count,Ie=ie(oe.start,w.width,4),ye=ie(Ae.start,w.width,4);oe.start<=ve+1&&Ie===ye&&ie(oe.start+oe.count-1,w.width,4)===Ie?Ae.count=Math.max(Ae.count,oe.start+oe.count-Ae.start):(++se,te[se]=oe)}te.length=se+1;const V=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Qe=0,Ae=te.length;Qe<Ae;Qe++){const oe=te[Qe],ve=Math.floor(oe.start/4),Ie=Math.ceil(oe.count/4),ye=ve%w.width,y=Math.floor(ve/w.width),ne=Ie,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,y),t.texSubImage2D(i.TEXTURE_2D,0,ye,y,ne,W,R,k,w.data)}x.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function Se(x,w,R){let k=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(k=i.TEXTURE_3D);const J=q(x,w),te=w.source;t.bindTexture(k,x.__webglTexture,i.TEXTURE0+R);const se=n.get(te);if(te.version!==se.__version||J===!0){if(t.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const W=Oe.getPrimaries(Oe.workingColorSpace),ae=w.colorSpace===zn?null:Oe.getPrimaries(w.colorSpace),ge=w.colorSpace===zn||W===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=u(w.image,!1,s.maxTextureSize);Z=Nt(w,Z);const re=r.convert(w.format,w.colorSpace),Qe=r.convert(w.type);let Ae=B(w.internalFormat,re,Qe,w.normalized,w.colorSpace,w.isVideoTexture);Je(k,w);let oe;const ve=w.mipmaps,Ie=w.isVideoTexture!==!0,ye=se.__version===void 0||J===!0,y=te.dataReady,ne=M(w,Z);if(w.isDepthTexture)Ae=I(w.format===Ai,w.type),ye&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Ae,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,Ae,Z.width,Z.height,0,re,Qe,null));else if(w.isDataTexture)if(ve.length>0){Ie&&ye&&t.texStorage2D(i.TEXTURE_2D,ne,Ae,ve[0].width,ve[0].height);for(let W=0,ae=ve.length;W<ae;W++)oe=ve[W],Ie?y&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,re,Qe,oe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,oe.width,oe.height,0,re,Qe,oe.data);w.generateMipmaps=!1}else Ie?(ye&&t.texStorage2D(i.TEXTURE_2D,ne,Ae,Z.width,Z.height),y&&ee(w,Z,re,Qe)):t.texImage2D(i.TEXTURE_2D,0,Ae,Z.width,Z.height,0,re,Qe,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ie&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Ae,ve[0].width,ve[0].height,Z.depth);for(let W=0,ae=ve.length;W<ae;W++)if(oe=ve[W],w.format!==sn)if(re!==null)if(Ie){if(y)if(w.layerUpdates.size>0){const ge=kA(oe.width,oe.height,w.format,w.type);for(const j of w.layerUpdates){const me=oe.data.subarray(j*ge/oe.data.BYTES_PER_ELEMENT,(j+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,j,oe.width,oe.height,1,re,me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,Z.depth,re,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ae,oe.width,oe.height,Z.depth,0,oe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,Z.depth,re,Qe,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ae,oe.width,oe.height,Z.depth,0,re,Qe,oe.data)}else{Ie&&ye&&t.texStorage2D(i.TEXTURE_2D,ne,Ae,ve[0].width,ve[0].height);for(let W=0,ae=ve.length;W<ae;W++)oe=ve[W],w.format!==sn?re!==null?Ie?y&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,re,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ae,oe.width,oe.height,0,oe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?y&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,re,Qe,oe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,oe.width,oe.height,0,re,Qe,oe.data)}else if(w.isDataArrayTexture)if(Ie){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Ae,Z.width,Z.height,Z.depth),y)if(w.layerUpdates.size>0){const W=kA(Z.width,Z.height,w.format,w.type);for(const ae of w.layerUpdates){const ge=Z.data.subarray(ae*W/Z.data.BYTES_PER_ELEMENT,(ae+1)*W/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,Z.width,Z.height,1,re,Qe,ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,re,Qe,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,Z.width,Z.height,Z.depth,0,re,Qe,Z.data);else if(w.isData3DTexture)Ie?(ye&&t.texStorage3D(i.TEXTURE_3D,ne,Ae,Z.width,Z.height,Z.depth),y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,re,Qe,Z.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,Z.width,Z.height,Z.depth,0,re,Qe,Z.data);else if(w.isFramebufferTexture){if(ye)if(Ie)t.texStorage2D(i.TEXTURE_2D,ne,Ae,Z.width,Z.height);else{let W=Z.width,ae=Z.height;for(let ge=0;ge<ne;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ae,W,ae,0,re,Qe,null),W>>=1,ae>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const W=i.canvas;if(W.hasAttribute("layoutsubtree")||W.setAttribute("layoutsubtree","true"),Z.parentNode!==W){W.appendChild(Z),h.add(w),W.onpaint=ae=>{const ge=ae.changedElements;for(const j of h)ge.includes(j.image)&&(j.needsUpdate=!0)},W.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{const ge=i.RGBA,j=i.RGBA,me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,j,me,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ie&&ye){const W=Xe(ve[0]);t.texStorage2D(i.TEXTURE_2D,ne,Ae,W.width,W.height)}for(let W=0,ae=ve.length;W<ae;W++)oe=ve[W],Ie?y&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,re,Qe,oe):t.texImage2D(i.TEXTURE_2D,W,Ae,re,Qe,oe);w.generateMipmaps=!1}else if(Ie){if(ye){const W=Xe(Z);t.texStorage2D(i.TEXTURE_2D,ne,Ae,W.width,W.height)}y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Qe,Z)}else t.texImage2D(i.TEXTURE_2D,0,Ae,re,Qe,Z);g(w)&&m(k),se.__version=te.version,w.onUpdate&&w.onUpdate(w)}x.__version=w.version}function _e(x,w,R){if(w.image.length!==6)return;const k=q(x,w),J=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+R);const te=n.get(J);if(J.version!==te.__version||k===!0){t.activeTexture(i.TEXTURE0+R);const se=Oe.getPrimaries(Oe.workingColorSpace),V=w.colorSpace===zn?null:Oe.getPrimaries(w.colorSpace),Z=w.colorSpace===zn||se===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const re=w.isCompressedTexture||w.image[0].isCompressedTexture,Qe=w.image[0]&&w.image[0].isDataTexture,Ae=[];for(let j=0;j<6;j++)!re&&!Qe?Ae[j]=u(w.image[j],!0,s.maxCubemapSize):Ae[j]=Qe?w.image[j].image:w.image[j],Ae[j]=Nt(w,Ae[j]);const oe=Ae[0],ve=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),ye=B(w.internalFormat,ve,Ie,w.normalized,w.colorSpace),y=w.isVideoTexture!==!0,ne=te.__version===void 0||k===!0,W=J.dataReady;let ae=M(w,oe);Je(i.TEXTURE_CUBE_MAP,w);let ge;if(re){y&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ye,oe.width,oe.height);for(let j=0;j<6;j++){ge=Ae[j].mipmaps;for(let me=0;me<ge.length;me++){const Be=ge[me];w.format!==sn?ve!==null?y?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,Be.width,Be.height,ve,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,ye,Be.width,Be.height,0,Be.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):y?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,Be.width,Be.height,ve,Ie,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,ye,Be.width,Be.height,0,ve,Ie,Be.data)}}}else{if(ge=w.mipmaps,y&&ne){ge.length>0&&ae++;const j=Xe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ye,j.width,j.height)}for(let j=0;j<6;j++)if(Qe){y?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae[j].width,Ae[j].height,ve,Ie,Ae[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ye,Ae[j].width,Ae[j].height,0,ve,Ie,Ae[j].data);for(let me=0;me<ge.length;me++){const ct=ge[me].image[j].image;y?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,ct.width,ct.height,ve,Ie,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,ye,ct.width,ct.height,0,ve,Ie,ct.data)}}else{y?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ve,Ie,Ae[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ye,ve,Ie,Ae[j]);for(let me=0;me<ge.length;me++){const Be=ge[me];y?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,ve,Ie,Be.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,ye,ve,Ie,Be.image[j])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),te.__version=J.version,w.onUpdate&&w.onUpdate(w)}x.__version=w.version}function xe(x,w,R,k,J,te){const se=r.convert(R.format,R.colorSpace),V=r.convert(R.type),Z=B(R.internalFormat,se,V,R.normalized,R.colorSpace),re=n.get(w),Qe=n.get(R);if(Qe.__renderTarget=w,!re.__hasExternalTextures){const Ae=Math.max(1,w.width>>te),oe=Math.max(1,w.height>>te);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,te,Z,Ae,oe,w.depth,0,se,V,null):t.texImage2D(J,te,Z,Ae,oe,0,se,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,J,Qe.__webglTexture,0,At(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,J,Qe.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(x,w,R){if(i.bindRenderbuffer(i.RENDERBUFFER,x),w.depthBuffer){const k=w.depthTexture,J=k&&k.isDepthTexture?k.type:null,te=I(w.stencilBuffer,J),se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),te,w.width,w.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,x)}else{const k=w.textures;for(let J=0;J<k.length;J++){const te=k[J],se=r.convert(te.format,te.colorSpace),V=r.convert(te.type),Z=B(te.internalFormat,se,V,te.normalized,te.colorSpace);dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),Z,w.width,w.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(x,w,R){const k=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(w.depthTexture);if(J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k){if(J.__webglInit===void 0&&(J.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Je(i.TEXTURE_CUBE_MAP,w.depthTexture);const re=r.convert(w.depthTexture.format),Qe=r.convert(w.depthTexture.type);let Ae;w.depthTexture.format===Tn?Ae=i.DEPTH_COMPONENT24:w.depthTexture.format===Ai&&(Ae=i.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ae,w.width,w.height,0,re,Qe,null)}}else X(w.depthTexture,0);const te=J.__webglTexture,se=At(w),V=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,Z=w.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Tn)dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,V,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Z,V,te,0);else if(w.depthTexture.format===Ai)dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,V,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Z,V,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(x){const w=n.get(x),R=x.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==x.depthTexture){const k=x.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),k){const J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,k.removeEventListener("dispose",J)};k.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=k}if(x.depthTexture&&!w.__autoAllocateDepthBuffer)if(R)for(let k=0;k<6;k++)Ne(w.__webglFramebuffer[k],x,k);else{const k=x.texture.mipmaps;k&&k.length>0?Ne(w.__webglFramebuffer[0],x,0):Ne(w.__webglFramebuffer,x,0)}else if(R){w.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[k]),w.__webglDepthbuffer[k]===void 0)w.__webglDepthbuffer[k]=i.createRenderbuffer(),ft(w.__webglDepthbuffer[k],x,!1);else{const J=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,te)}}else{const k=x.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ft(w.__webglDepthbuffer,x,!1);else{const J=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(x,w,R){const k=n.get(x);w!==void 0&&xe(k.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&je(x)}function Ge(x){const w=x.texture,R=n.get(x),k=n.get(w);x.addEventListener("dispose",C);const J=x.textures,te=x.isWebGLCubeRenderTarget===!0,se=J.length>1;if(se||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=w.version,o.memory.textures++),te){R.__webglFramebuffer=[];for(let V=0;V<6;V++)if(w.mipmaps&&w.mipmaps.length>0){R.__webglFramebuffer[V]=[];for(let Z=0;Z<w.mipmaps.length;Z++)R.__webglFramebuffer[V][Z]=i.createFramebuffer()}else R.__webglFramebuffer[V]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){R.__webglFramebuffer=[];for(let V=0;V<w.mipmaps.length;V++)R.__webglFramebuffer[V]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(se)for(let V=0,Z=J.length;V<Z;V++){const re=n.get(J[V]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&dt(x)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let V=0;V<J.length;V++){const Z=J[V];R.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[V]);const re=r.convert(Z.format,Z.colorSpace),Qe=r.convert(Z.type),Ae=B(Z.internalFormat,re,Qe,Z.normalized,Z.colorSpace,x.isXRRenderTarget===!0),oe=At(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Ae,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,R.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(R.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Je(i.TEXTURE_CUBE_MAP,w);for(let V=0;V<6;V++)if(w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)xe(R.__webglFramebuffer[V][Z],x,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Z);else xe(R.__webglFramebuffer[V],x,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);g(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let V=0,Z=J.length;V<Z;V++){const re=J[V],Qe=n.get(re);let Ae=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(Ae=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Qe.__webglTexture),Je(Ae,re),xe(R.__webglFramebuffer,x,re,i.COLOR_ATTACHMENT0+V,Ae,0),g(re)&&m(Ae)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(V=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,k.__webglTexture),Je(V,w),w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)xe(R.__webglFramebuffer[Z],x,w,i.COLOR_ATTACHMENT0,V,Z);else xe(R.__webglFramebuffer,x,w,i.COLOR_ATTACHMENT0,V,0);g(w)&&m(V),t.unbindTexture()}x.depthBuffer&&je(x)}function ut(x){const w=x.textures;for(let R=0,k=w.length;R<k;R++){const J=w[R];if(g(J)){const te=E(x),se=n.get(J).__webglTexture;t.bindTexture(te,se),m(te),t.unbindTexture()}}}const Ct=[],Et=[];function xt(x){if(x.samples>0){if(dt(x)===!1){const w=x.textures,R=x.width,k=x.height;let J=i.COLOR_BUFFER_BIT;const te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(x),V=w.length>1;if(V)for(let re=0;re<w.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);const Z=x.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<w.length;re++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const Qe=n.get(w[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,R,k,0,0,R,k,J,i.NEAREST),A===!0&&(Ct.length=0,Et.length=0,Ct.push(i.COLOR_ATTACHMENT0+re),x.depthBuffer&&x.resolveDepthBuffer===!1&&(Ct.push(te),Et.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let re=0;re<w.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const Qe=n.get(w[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&A){const w=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(x){return Math.min(s.maxSamples,x.samples)}function dt(x){const w=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function L(x){const w=o.render.frame;l.get(x)!==w&&(l.set(x,w),x.update())}function Nt(x,w){const R=x.colorSpace,k=x.format,J=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||R!==gr&&R!==zn&&(Oe.getTransfer(R)===We?(k!==sn||J!==zt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",R)),w}function Xe(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=z,this.setTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=Ke,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function hw(i,e){function t(n,s=zn){let r;const o=Oe.getTransfer(s);if(n===zt)return i.UNSIGNED_BYTE;if(n===ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Mc)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===fa)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===sn)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===ua)return i.RED;if(n===da)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===Ar)if(o===We)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===Qo||n===Eo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===Io||n===Po||n===So||n===fr||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Po)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===yo||n===To||n===Lo||n===Uo||n===Ro||n===Fo||n===No||n===Oo||n===Ho||n===ko||n===Go||n===Yo||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Wo||n===hr||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class dw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mn({vertexShader:gw,fragmentShader:uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pw extends gi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,h=null,f=null,d=null,p=null;const Q=typeof XRWebGLBinding<"u",u=new dw,g={},m=t.getContextAttributes();let E=null,B=null;const I=[],M=[],S=new pe;let C=null;const v=new Wt;v.viewport=new rt;const P=new Wt;P.viewport=new rt;const b=[v,P],T=new vh;let Y=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=I[q];return ie===void 0&&(ie=new Ur,I[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=I[q];return ie===void 0&&(ie=new Ur,I[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=I[q];return ie===void 0&&(ie=new Ur,I[q]=ie),ie.getHandSpace()};function F(q){const ie=M.indexOf(q.inputSource);if(ie===-1)return;const ee=I[ie];ee!==void 0&&(ee.update(q.inputSource,q.frame,c||o),ee.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",N);for(let q=0;q<I.length;q++){const ie=M[q];ie!==null&&(M[q]=null,I[q].disconnect(ie))}Y=null,z=null,u.reset();for(const q in g)delete g[q];e.setRenderTarget(E),d=null,f=null,h=null,s=null,B=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&Q&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",K),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),Q&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Se=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ai:Tn,Se=m.stencil?ws:Dn);const xe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),B=new Cn(f.textureWidth,f.textureHeight,{format:sn,type:zt,depthTexture:new Yi(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),B=new Cn(d.framebufferWidth,d.framebufferHeight,{format:sn,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function N(q){for(let ie=0;ie<q.removed.length;ie++){const ee=q.removed[ie],Se=M.indexOf(ee);Se>=0&&(M[Se]=null,I[Se].disconnect(ee))}for(let ie=0;ie<q.added.length;ie++){const ee=q.added[ie];let Se=M.indexOf(ee);if(Se===-1){for(let xe=0;xe<I.length;xe++)if(xe>=M.length){M.push(ee),Se=xe;break}else if(M[xe]===null){M[xe]=ee,Se=xe;break}if(Se===-1)break}const _e=I[Se];_e&&_e.connect(ee)}}const X=new _,$=new _;function le(q,ie,ee){X.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const Se=X.distanceTo($),_e=ie.projectionMatrix.elements,xe=ee.projectionMatrix.elements,ft=_e[14]/(_e[10]-1),Ne=_e[14]/(_e[10]+1),je=(_e[9]+1)/_e[5],Ke=(_e[9]-1)/_e[5],Ge=(_e[8]-1)/_e[0],ut=(xe[8]+1)/xe[0],Ct=ft*Ge,Et=ft*ut,xt=Se/(-Ge+ut),At=xt*-Ge;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(At),q.translateZ(xt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_e[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const dt=ft+xt,L=Ne+xt,Nt=Ct-At,Xe=Et+(Se-At),x=je*Ne/L*dt,w=Ke*Ne/L*dt;q.projectionMatrix.makePerspective(Nt,Xe,x,w,dt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ue(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ee=q.far;u.texture!==null&&(u.depthNear>0&&(ie=u.depthNear),u.depthFar>0&&(ee=u.depthFar)),T.near=P.near=v.near=ie,T.far=P.far=v.far=ee,(Y!==T.near||z!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),Y=T.near,z=T.far),T.layers.mask=q.layers.mask|6,v.layers.mask=T.layers.mask&-5,P.layers.mask=T.layers.mask&-3;const Se=q.parent,_e=T.cameras;ue(T,Se);for(let xe=0;xe<_e.length;xe++)ue(_e[xe],Se);_e.length===2?le(T,v,P):T.projectionMatrix.copy(v.projectionMatrix),Ce(q,T,Se)};function Ce(q,ie,ee){ee===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=jo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return A},this.setFoveation=function(q){A=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(T)},this.getCameraTexture=function(q){return g[q]};let ze=null;function at(q,ie){if(l=ie.getViewerPose(c||o),p=ie,l!==null){const ee=l.views;d!==null&&(e.setRenderTargetFramebuffer(B,d.framebuffer),e.setRenderTarget(B));let Se=!1;ee.length!==T.cameras.length&&(T.cameras.length=0,Se=!0);for(let Ne=0;Ne<ee.length;Ne++){const je=ee[Ne];let Ke=null;if(d!==null)Ke=d.getViewport(je);else{const ut=h.getViewSubImage(f,je);Ke=ut.viewport,Ne===0&&(e.setRenderTargetTextures(B,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(B))}let Ge=b[Ne];Ge===void 0&&(Ge=new Wt,Ge.layers.enable(Ne),Ge.viewport=new rt,b[Ne]=Ge),Ge.matrix.fromArray(je.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(je.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ne===0&&(T.matrix.copy(Ge.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Se===!0&&T.cameras.push(Ge)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&Q){h=n.getBinding();const Ne=h.getDepthInformation(ee[0]);Ne&&Ne.isValid&&Ne.texture&&u.init(Ne,s.renderState)}if(_e&&_e.includes("camera-access")&&Q){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<ee.length;Ne++){const je=ee[Ne].camera;if(je){let Ke=g[je];Ke||(Ke=new Fc,g[je]=Ke);const Ge=h.getCameraImage(je);Ke.sourceTexture=Ge}}}}for(let ee=0;ee<I.length;ee++){const Se=M[ee],_e=I[ee];Se!==null&&_e!==void 0&&_e.update(Se,ie,c||o)}ze&&ze(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}const Je=new jc;Je.setAnimationLoop(at),this.setAnimationLoop=function(q){ze=q},this.dispose=function(){}}}const ww=new nt,rl=new be;rl.set(-1,0,0,0,1,0,0,0,1);function Cw(i,e){function t(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Wc(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,m,E,B){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),h(u,g)):g.isMeshPhongMaterial?(r(u,g),l(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),f(u,g),g.isMeshPhysicalMaterial&&d(u,g,B)):g.isMeshMatcapMaterial?(r(u,g),p(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),Q(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(o(u,g),g.isLineDashedMaterial&&a(u,g)):g.isPointsMaterial?A(u,g,m,E):g.isSpriteMaterial?c(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,t(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===Ht&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,t(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===Ht&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,t(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,t(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);const m=e.get(g),E=m.envMap,B=m.envMapRotation;E&&(u.envMap.value=E,u.envMapRotation.value.setFromMatrix4(ww.makeRotationFromEuler(B)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(rl),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,u.aoMapTransform))}function o(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform))}function a(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function A(u,g,m,E){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*m,u.scale.value=E*.5,g.map&&(u.map.value=g.map,t(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function c(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function l(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function h(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function f(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function d(u,g,m){u.ior.value=g.ior,g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=m.texture,u.transmissionSamplerSize.value.set(m.width,m.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,u.specularIntensityMapTransform))}function p(u,g){g.matcap&&(u.matcap.value=g.matcap)}function Q(u,g){const m=e.get(g).light;u.referencePosition.value.setFromMatrixPosition(m.matrixWorld),u.nearDistance.value=m.shadow.camera.near,u.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bw(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(B,I){const M=I.program;n.uniformBlockBinding(B,M)}function c(B,I){let M=s[B.id];M===void 0&&(u(B),M=l(B),s[B.id]=M,B.addEventListener("dispose",m));const S=I.program;n.updateUBOMapping(B,S);const C=e.render.frame;r[B.id]!==C&&(f(B),r[B.id]=C)}function l(B){const I=h();B.__bindingPointIndex=I;const M=i.createBuffer(),S=B.__size,C=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,M),M}function h(){for(let B=0;B<a;B++)if(o.indexOf(B)===-1)return o.push(B),B;return ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(B){const I=s[B.id],M=B.uniforms,S=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let C=0,v=M.length;C<v;C++){const P=M[C];if(Array.isArray(P))for(let b=0,T=P.length;b<T;b++)d(P[b],C,b,S);else d(P,C,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(B,I,M,S){if(Q(B,I,M,S)===!0){const C=B.__offset,v=B.value;if(Array.isArray(v)){let P=0;for(let b=0;b<v.length;b++){const T=v[b],Y=g(T);p(T,B.__data,P),typeof T!="number"&&typeof T!="boolean"&&!T.isMatrix3&&!ArrayBuffer.isView(T)&&(P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(v,B.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,B.__data)}}function p(B,I,M){typeof B=="number"||typeof B=="boolean"?I[0]=B:B.isMatrix3?(I[0]=B.elements[0],I[1]=B.elements[1],I[2]=B.elements[2],I[3]=0,I[4]=B.elements[3],I[5]=B.elements[4],I[6]=B.elements[5],I[7]=0,I[8]=B.elements[6],I[9]=B.elements[7],I[10]=B.elements[8],I[11]=0):ArrayBuffer.isView(B)?I.set(new B.constructor(B.buffer,B.byteOffset,I.length)):B.toArray(I,M)}function Q(B,I,M,S){const C=B.value,v=I+"_"+M;if(S[v]===void 0)return typeof C=="number"||typeof C=="boolean"?S[v]=C:ArrayBuffer.isView(C)?S[v]=C.slice():S[v]=C.clone(),!0;{const P=S[v];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return S[v]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(P.equals(C)===!1)return P.copy(C),!0}}return!1}function u(B){const I=B.uniforms;let M=0;const S=16;for(let v=0,P=I.length;v<P;v++){const b=Array.isArray(I[v])?I[v]:[I[v]];for(let T=0,Y=b.length;T<Y;T++){const z=b[T],F=Array.isArray(z.value)?z.value:[z.value];for(let K=0,N=F.length;K<N;K++){const X=F[K],$=g(X),le=M%S,ue=le%$.boundary,Ce=le+ue;M+=ue,Ce!==0&&S-Ce<$.storage&&(M+=S-Ce),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=$.storage}}}const C=M%S;return C>0&&(M+=S-C),B.__size=M,B.__cache={},this}function g(B){const I={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(I.boundary=4,I.storage=4):B.isVector2?(I.boundary=8,I.storage=8):B.isVector3||B.isColor?(I.boundary=16,I.storage=12):B.isVector4?(I.boundary=16,I.storage=16):B.isMatrix3?(I.boundary=48,I.storage=48):B.isMatrix4?(I.boundary=64,I.storage=64):B.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(I.boundary=16,I.storage=B.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",B),I}function m(B){const I=B.target;I.removeEventListener("dispose",m);const M=o.indexOf(I.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function E(){for(const B in s)i.deleteBuffer(s[B]);o=[],s={},r={}}return{bind:A,update:c,dispose:E}}const Dw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hn=null;function mw(){return hn===null&&(hn=new Lc(Dw,16,16,fi,yn),hn.name="DFG_LUT",hn.minFilter=Tt,hn.magFilter=Tt,hn.wrapS=Pn,hn.wrapT=Pn,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}class Qw{constructor(e={}){const{canvas:t=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const Q=d,u=new Set([wa,pa,da]),g=new Set([zt,Dn,ps,ws,ha,ga]),m=new Uint32Array(4),E=new Int32Array(4),B=new _;let I=null,M=null;const S=[],C=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let b=!1,T=null,Y=null,z=null,F=null;this._outputColorSpace=Xt;let K=0,N=0,X=null,$=-1,le=null;const ue=new rt,Ce=new rt;let ze=null;const at=new Le(0);let Je=0,q=t.width,ie=t.height,ee=1,Se=null,_e=null;const xe=new rt(0,0,q,ie),ft=new rt(0,0,q,ie);let Ne=!1;const je=new Ma;let Ke=!1,Ge=!1;const ut=new nt,Ct=new _,Et=new rt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function dt(){return X===null?ee:1}let L=n;function Nt(D,U){return t.getContext(D,U)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${la}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",An,!1),L===null){const U="webgl2";if(L=Nt(U,D),L===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(D){throw ke("WebGLRenderer: "+D.message),D}let Xe,x,w,R,k,J,te,se,V,Z,re,Qe,Ae,oe,ve,Ie,ye,y,ne,W,ae,ge,j;function me(){Xe=new md(L),Xe.init(),ae=new hw(L,Xe),x=new gd(L,Xe,e,ae),w=new lw(L,Xe),x.reversedDepthBuffer&&f&&w.buffers.depth.setReversed(!0),Y=L.createFramebuffer(),z=L.createFramebuffer(),F=L.createFramebuffer(),R=new Md(L),k=new Zp,J=new fw(L,Xe,w,k,x,ae,R),te=new Dd(P),se=new Ph(L),ge=new fd(L,se),V=new Qd(L,se,R,ge),Z=new xd(L,V,se,ge,R),y=new vd(L,x,J),ve=new ud(k),re=new Wp(P,te,Xe,x,ge,ve),Qe=new Cw(P,k),Ae=new jp,oe=new sw(Xe),ye=new ld(P,te,w,Z,p,A),Ie=new cw(P,Z,x),j=new Bw(L,R,x,w),ne=new hd(L,Xe,R),W=new Ed(L,Xe,R),R.programs=re.programs,P.capabilities=x,P.extensions=Xe,P.properties=k,P.renderLists=Ae,P.shadowMap=Ie,P.state=w,P.info=R}me(),Q!==zt&&(v=new Pd(Q,t.width,t.height,a,s,r));const Be=new pw(P,L);this.xr=Be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const D=Xe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Xe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(D){D!==void 0&&(ee=D,this.setSize(q,ie,!1))},this.getSize=function(D){return D.set(q,ie)},this.setSize=function(D,U,G=!0){if(Be.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}q=D,ie=U,t.width=Math.floor(D*ee),t.height=Math.floor(U*ee),G===!0&&(t.style.width=D+"px",t.style.height=U+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,D,U)},this.getDrawingBufferSize=function(D){return D.set(q*ee,ie*ee).floor()},this.setDrawingBufferSize=function(D,U,G){q=D,ie=U,ee=G,t.width=Math.floor(D*G),t.height=Math.floor(U*G),this.setViewport(0,0,D,U)},this.setEffects=function(D){if(Q===zt){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let U=0;U<D.length;U++)if(D[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(ue)},this.getViewport=function(D){return D.copy(xe)},this.setViewport=function(D,U,G,O){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,U,G,O),w.viewport(ue.copy(xe).multiplyScalar(ee).round())},this.getScissor=function(D){return D.copy(ft)},this.setScissor=function(D,U,G,O){D.isVector4?ft.set(D.x,D.y,D.z,D.w):ft.set(D,U,G,O),w.scissor(Ce.copy(ft).multiplyScalar(ee).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(D){w.setScissorTest(Ne=D)},this.setOpaqueSort=function(D){Se=D},this.setTransparentSort=function(D){_e=D},this.getClearColor=function(D){return D.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(D=!0,U=!0,G=!0){let O=0;if(D){let H=!1;if(X!==null){const he=X.texture.format;H=u.has(he)}if(H){const he=X.texture.type,we=g.has(he),fe=ye.getClearColor(),De=ye.getClearAlpha(),Ee=fe.r,Te=fe.g,Re=fe.b;we?(m[0]=Ee,m[1]=Te,m[2]=Re,m[3]=De,L.clearBufferuiv(L.COLOR,0,m)):(E[0]=Ee,E[1]=Te,E[2]=Re,E[3]=De,L.clearBufferiv(L.COLOR,0,E))}else O|=L.COLOR_BUFFER_BIT}U&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),T=D},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",An,!1),ye.dispose(),Ae.dispose(),oe.dispose(),k.dispose(),te.dispose(),Z.dispose(),ge.dispose(),j.dispose(),re.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",za),Be.removeEventListener("sessionend",Ja),Zn.stop()};function ct(D){D.preventDefault(),AA("WebGLRenderer: Context Lost."),b=!0}function it(){AA("WebGLRenderer: Context Restored."),b=!1;const D=R.autoReset,U=Ie.enabled,G=Ie.autoUpdate,O=Ie.needsUpdate,H=Ie.type;me(),R.autoReset=D,Ie.enabled=U,Ie.autoUpdate=G,Ie.needsUpdate=O,Ie.type=H}function An(D){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function cn(D){const U=D.target;U.removeEventListener("dispose",cn),wl(U)}function wl(D){Cl(D),k.remove(D)}function Cl(D){const U=k.get(D).programs;U!==void 0&&(U.forEach(function(G){re.releaseProgram(G)}),D.isShaderMaterial&&re.releaseShaderCache(D))}this.renderBufferDirect=function(D,U,G,O,H,he){U===null&&(U=xt);const we=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=ml(D,U,G,O,H);w.setMaterial(O,we);let De=G.index,Ee=1;if(O.wireframe===!0){if(De=V.getWireframeAttribute(G),De===void 0)return;Ee=2}const Te=G.drawRange,Re=G.attributes.position;let Me=Te.start*Ee,qe=(Te.start+Te.count)*Ee;he!==null&&(Me=Math.max(Me,he.start*Ee),qe=Math.min(qe,(he.start+he.count)*Ee)),De!==null?(Me=Math.max(Me,0),qe=Math.min(qe,De.count)):Re!=null&&(Me=Math.max(Me,0),qe=Math.min(qe,Re.count));const ht=qe-Me;if(ht<0||ht===1/0)return;ge.setup(H,O,fe,G,De);let lt,$e=ne;if(De!==null&&(lt=se.get(De),$e=W,$e.setIndex(lt)),H.isMesh)O.wireframe===!0?(w.setLineWidth(O.wireframeLinewidth*dt()),$e.setMode(L.LINES)):$e.setMode(L.TRIANGLES);else if(H.isLine){let bt=O.linewidth;bt===void 0&&(bt=1),w.setLineWidth(bt*dt()),H.isLineSegments?$e.setMode(L.LINES):H.isLineLoop?$e.setMode(L.LINE_LOOP):$e.setMode(L.LINE_STRIP)}else H.isPoints?$e.setMode(L.POINTS):H.isSprite&&$e.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))$e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const bt=H._multiDrawStarts,de=H._multiDrawCounts,kt=H._multiDrawCount,Ye=De?se.get(De).bytesPerElement:1,Kt=k.get(O).currentProgram.getUniforms();for(let ln=0;ln<kt;ln++)Kt.setValue(L,"_gl_DrawID",ln),$e.render(bt[ln]/Ye,de[ln])}else if(H.isInstancedMesh)$e.renderInstances(Me,ht,H.count);else if(G.isInstancedBufferGeometry){const bt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,de=Math.min(G.instanceCount,bt);$e.renderInstances(Me,ht,de)}else $e.render(Me,ht)};function Ya(D,U,G){D.transparent===!0&&D.side===dn&&D.forceSinglePass===!1?(D.side=Ht,D.needsUpdate=!0,Ps(D,U,G),D.side=Vn,D.needsUpdate=!0,Ps(D,U,G),D.side=dn):Ps(D,U,G)}this.compile=function(D,U,G=null){G===null&&(G=D),M=oe.get(G),M.init(U),C.push(M),G.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),D!==G&&D.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights();const O=new Set;return D.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const he=H.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){const fe=he[we];Ya(fe,G,H),O.add(fe)}else Ya(he,G,H),O.add(he)}),M=C.pop(),O},this.compileAsync=function(D,U,G=null){const O=this.compile(D,U,G);return new Promise(H=>{function he(){if(O.forEach(function(we){k.get(we).currentProgram.isReady()&&O.delete(we)}),O.size===0){H(D);return}setTimeout(he,10)}Xe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Er=null;function Bl(D){Er&&Er(D)}function za(){Zn.stop()}function Ja(){Zn.start()}const Zn=new jc;Zn.setAnimationLoop(Bl),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(D){Er=D,Be.setAnimationLoop(D),D===null?Zn.stop():Zn.start()},Be.addEventListener("sessionstart",za),Be.addEventListener("sessionend",Ja),this.render=function(D,U){if(U!==void 0&&U.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T!==null&&T.renderStart(D,U);const G=Be.enabled===!0&&Be.isPresenting===!0,O=v!==null&&(X===null||G)&&v.begin(P,X);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(U),U=Be.getCamera()),D.isScene===!0&&D.onBeforeRender(P,D,U,X),M=oe.get(D,C.length),M.init(U),M.state.textureUnits=J.getTextureUnits(),C.push(M),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),je.setFromProjectionMatrix(ut,pn,U.reversedDepth),Ge=this.localClippingEnabled,Ke=ve.init(this.clippingPlanes,Ge),I=Ae.get(D,S.length),I.init(),S.push(I),Be.enabled===!0&&Be.isPresenting===!0){const we=P.xr.getDepthSensingMesh();we!==null&&Mr(we,U,-1/0,P.sortObjects)}Mr(D,U,0,P.sortObjects),I.finish(),P.sortObjects===!0&&I.sort(Se,_e,U.reversedDepth),At=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,At&&ye.addToRenderList(I,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&ve.beginShadows();const H=M.state.shadowsArray;if(Ie.render(H,D,U),Ke===!0&&ve.endShadows(),(O&&v.hasRenderPass())===!1){const we=I.opaque,fe=I.transmissive;if(M.setupLights(),U.isArrayCamera){const De=U.cameras;if(fe.length>0)for(let Ee=0,Te=De.length;Ee<Te;Ee++){const Re=De[Ee];Va(we,fe,D,Re)}At&&ye.render(D);for(let Ee=0,Te=De.length;Ee<Te;Ee++){const Re=De[Ee];Ka(I,D,Re,Re.viewport)}}else fe.length>0&&Va(we,fe,D,U),At&&ye.render(D),Ka(I,D,U)}X!==null&&N===0&&(J.updateMultisampleRenderTarget(X),J.updateRenderTargetMipmap(X)),O&&v.end(P),D.isScene===!0&&D.onAfterRender(P,D,U),ge.resetDefaultState(),$=-1,le=null,C.pop(),C.length>0?(M=C[C.length-1],J.setTextureUnits(M.state.textureUnits),Ke===!0&&ve.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?I=S[S.length-1]:I=null,T!==null&&T.renderEnd()};function Mr(D,U,G,O){if(D.visible===!1)return;if(D.layers.test(U.layers)){if(D.isGroup)G=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(U);else if(D.isLightProbeGrid)M.pushLightProbeGrid(D);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||je.intersectsSprite(D)){O&&Et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ut);const we=Z.update(D),fe=D.material;fe.visible&&I.push(D,we,fe,G,Et.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||je.intersectsObject(D))){const we=Z.update(D),fe=D.material;if(O&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Et.copy(D.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Et.copy(we.boundingSphere.center)),Et.applyMatrix4(D.matrixWorld).applyMatrix4(ut)),Array.isArray(fe)){const De=we.groups;for(let Ee=0,Te=De.length;Ee<Te;Ee++){const Re=De[Ee],Me=fe[Re.materialIndex];Me&&Me.visible&&I.push(D,we,Me,G,Et.z,Re)}}else fe.visible&&I.push(D,we,fe,G,Et.z,null)}}const he=D.children;for(let we=0,fe=he.length;we<fe;we++)Mr(he[we],U,G,O)}function Ka(D,U,G,O){const{opaque:H,transmissive:he,transparent:we}=D;M.setupLightsView(G),Ke===!0&&ve.setGlobalState(P.clippingPlanes,G),O&&w.viewport(ue.copy(O)),H.length>0&&Is(H,U,G),he.length>0&&Is(he,U,G),we.length>0&&Is(we,U,G),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Va(D,U,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){const Me=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new Cn(1,1,{generateMipmaps:!0,type:Me?yn:zt,minFilter:ai,samples:Math.max(4,x.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}const he=M.state.transmissionRenderTarget[O.id],we=O.viewport||ue;he.setSize(we.z*P.transmissionResolutionScale,we.w*P.transmissionResolutionScale);const fe=P.getRenderTarget(),De=P.getActiveCubeFace(),Ee=P.getActiveMipmapLevel();P.setRenderTarget(he),P.getClearColor(at),Je=P.getClearAlpha(),Je<1&&P.setClearColor(16777215,.5),P.clear(),At&&ye.render(G);const Te=P.toneMapping;P.toneMapping=wn;const Re=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),Ke===!0&&ve.setGlobalState(P.clippingPlanes,O),Is(D,G,O),J.updateMultisampleRenderTarget(he),J.updateRenderTargetMipmap(he),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let qe=0,ht=U.length;qe<ht;qe++){const lt=U[qe],{object:$e,geometry:bt,material:de,group:kt}=lt;if(de.side===dn&&$e.layers.test(O.layers)){const Ye=de.side;de.side=Ht,de.needsUpdate=!0,Xa($e,G,O,bt,de,kt),de.side=Ye,de.needsUpdate=!0,Me=!0}}Me===!0&&(J.updateMultisampleRenderTarget(he),J.updateRenderTargetMipmap(he))}P.setRenderTarget(fe,De,Ee),P.setClearColor(at,Je),Re!==void 0&&(O.viewport=Re),P.toneMapping=Te}function Is(D,U,G){const O=U.isScene===!0?U.overrideMaterial:null;for(let H=0,he=D.length;H<he;H++){const we=D[H],{object:fe,geometry:De,group:Ee}=we;let Te=we.material;Te.allowOverride===!0&&O!==null&&(Te=O),fe.layers.test(G.layers)&&Xa(fe,U,G,De,Te,Ee)}}function Xa(D,U,G,O,H,he){D.onBeforeRender(P,U,G,O,H,he),D.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),H.onBeforeRender(P,U,G,O,D,he),H.transparent===!0&&H.side===dn&&H.forceSinglePass===!1?(H.side=Ht,H.needsUpdate=!0,P.renderBufferDirect(G,U,O,H,D,he),H.side=Vn,H.needsUpdate=!0,P.renderBufferDirect(G,U,O,H,D,he),H.side=dn):P.renderBufferDirect(G,U,O,H,D,he),D.onAfterRender(P,U,G,O,H,he)}function Ps(D,U,G){U.isScene!==!0&&(U=xt);const O=k.get(D),H=M.state.lights,he=M.state.shadowsArray,we=H.state.version,fe=re.getParameters(D,H.state,he,U,G,M.state.lightProbeGridArray),De=re.getProgramCacheKey(fe);let Ee=O.programs;O.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?U.environment:null,O.fog=U.fog;const Te=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;O.envMap=te.get(D.envMap||O.environment,Te),O.envMapRotation=O.environment!==null&&D.envMap===null?U.environmentRotation:D.envMapRotation,Ee===void 0&&(D.addEventListener("dispose",cn),Ee=new Map,O.programs=Ee);let Re=Ee.get(De);if(Re!==void 0){if(O.currentProgram===Re&&O.lightsStateVersion===we)return Za(D,fe),Re}else fe.uniforms=re.getUniforms(D),T!==null&&D.isNodeMaterial&&T.build(D,G,fe),D.onBeforeCompile(fe,P),Re=re.acquireProgram(fe,De),Ee.set(De,Re),O.uniforms=fe.uniforms;const Me=O.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Me.clippingPlanes=ve.uniform),Za(D,fe),O.needsLights=El(D),O.lightsStateVersion=we,O.needsLights&&(Me.ambientLightColor.value=H.state.ambient,Me.lightProbe.value=H.state.probe,Me.directionalLights.value=H.state.directional,Me.directionalLightShadows.value=H.state.directionalShadow,Me.spotLights.value=H.state.spot,Me.spotLightShadows.value=H.state.spotShadow,Me.rectAreaLights.value=H.state.rectArea,Me.ltc_1.value=H.state.rectAreaLTC1,Me.ltc_2.value=H.state.rectAreaLTC2,Me.pointLights.value=H.state.point,Me.pointLightShadows.value=H.state.pointShadow,Me.hemisphereLights.value=H.state.hemi,Me.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Me.spotLightMatrix.value=H.state.spotLightMatrix,Me.spotLightMap.value=H.state.spotLightMap,Me.pointShadowMatrix.value=H.state.pointShadowMatrix),O.lightProbeGrid=M.state.lightProbeGridArray.length>0,O.currentProgram=Re,O.uniformsList=null,Re}function Wa(D){if(D.uniformsList===null){const U=D.currentProgram.getUniforms();D.uniformsList=cr.seqWithValue(U.seq,D.uniforms)}return D.uniformsList}function Za(D,U){const G=k.get(D);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Dl(D,U){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;B.setFromMatrixPosition(U.matrixWorld);for(let G=0,O=D.length;G<O;G++){const H=D[G];if(H.texture!==null&&H.boundingBox.containsPoint(B))return H}return null}function ml(D,U,G,O,H){U.isScene!==!0&&(U=xt),J.resetTextureUnits();const he=U.fog,we=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?U.environment:null,fe=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Oe.workingColorSpace,De=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ee=te.get(O.envMap||we,De),Te=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Re=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Me=!!G.morphAttributes.position,qe=!!G.morphAttributes.normal,ht=!!G.morphAttributes.color;let lt=wn;O.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(lt=P.toneMapping);const $e=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=$e!==void 0?$e.length:0,de=k.get(O),kt=M.state.lights;if(Ke===!0&&(Ge===!0||D!==le)){const st=D===le&&O.id===$;ve.setState(O,D,st)}let Ye=!1;O.version===de.__version?(de.needsLights&&de.lightsStateVersion!==kt.state.version||de.outputColorSpace!==fe||H.isBatchedMesh&&de.batching===!1||!H.isBatchedMesh&&de.batching===!0||H.isBatchedMesh&&de.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&de.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&de.instancing===!1||!H.isInstancedMesh&&de.instancing===!0||H.isSkinnedMesh&&de.skinning===!1||!H.isSkinnedMesh&&de.skinning===!0||H.isInstancedMesh&&de.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&de.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&de.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&de.instancingMorph===!1&&H.morphTexture!==null||de.envMap!==Ee||O.fog===!0&&de.fog!==he||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==ve.numPlanes||de.numIntersection!==ve.numIntersection)||de.vertexAlphas!==Te||de.vertexTangents!==Re||de.morphTargets!==Me||de.morphNormals!==qe||de.morphColors!==ht||de.toneMapping!==lt||de.morphTargetsCount!==bt||!!de.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,de.__version=O.version);let Kt=de.currentProgram;Ye===!0&&(Kt=Ps(O,U,H),T&&O.isNodeMaterial&&T.onUpdateProgram(O,Kt,de));let ln=!1,Ln=!1,pi=!1;const et=Kt.getUniforms(),gt=de.uniforms;if(w.useProgram(Kt.program)&&(ln=!0,Ln=!0,pi=!0),O.id!==$&&($=O.id,Ln=!0),de.needsLights){const st=Dl(M.state.lightProbeGridArray,H);de.lightProbeGrid!==st&&(de.lightProbeGrid=st,Ln=!0)}if(ln||le!==D){w.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),et.setValue(L,"projectionMatrix",D.projectionMatrix),et.setValue(L,"viewMatrix",D.matrixWorldInverse);const Rn=et.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,Ct.setFromMatrixPosition(D.matrixWorld)),x.logarithmicDepthBuffer&&et.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&et.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),le!==D&&(le=D,Ln=!0,pi=!0)}if(de.needsLights&&(kt.state.directionalShadowMap.length>0&&et.setValue(L,"directionalShadowMap",kt.state.directionalShadowMap,J),kt.state.spotShadowMap.length>0&&et.setValue(L,"spotShadowMap",kt.state.spotShadowMap,J),kt.state.pointShadowMap.length>0&&et.setValue(L,"pointShadowMap",kt.state.pointShadowMap,J)),H.isSkinnedMesh){et.setOptional(L,H,"bindMatrix"),et.setOptional(L,H,"bindMatrixInverse");const st=H.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),et.setValue(L,"boneTexture",st.boneTexture,J))}H.isBatchedMesh&&(et.setOptional(L,H,"batchingTexture"),et.setValue(L,"batchingTexture",H._matricesTexture,J),et.setOptional(L,H,"batchingIdTexture"),et.setValue(L,"batchingIdTexture",H._indirectTexture,J),et.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&et.setValue(L,"batchingColorTexture",H._colorsTexture,J));const Un=G.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&y.update(H,G,Kt),(Ln||de.receiveShadow!==H.receiveShadow)&&(de.receiveShadow=H.receiveShadow,et.setValue(L,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&U.environment!==null&&(gt.envMapIntensity.value=U.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=mw()),Ln){if(et.setValue(L,"toneMappingExposure",P.toneMappingExposure),de.needsLights&&Ql(gt,pi),he&&O.fog===!0&&Qe.refreshFogUniforms(gt,he),Qe.refreshMaterialUniforms(gt,O,ee,ie,M.state.transmissionRenderTarget[D.id]),de.needsLights&&de.lightProbeGrid){const st=de.lightProbeGrid;gt.probesSH.value=st.texture,gt.probesMin.value.copy(st.boundingBox.min),gt.probesMax.value.copy(st.boundingBox.max),gt.probesResolution.value.copy(st.resolution)}cr.upload(L,Wa(de),gt,J)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(cr.upload(L,Wa(de),gt,J),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&et.setValue(L,"center",H.center),et.setValue(L,"modelViewMatrix",H.modelViewMatrix),et.setValue(L,"normalMatrix",H.normalMatrix),et.setValue(L,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){const st=O.uniformsGroups;for(let Rn=0,wi=st.length;Rn<wi;Rn++){const qa=st[Rn];j.update(qa,Kt),j.bind(qa,Kt)}}return Kt}function Ql(D,U){D.ambientLightColor.needsUpdate=U,D.lightProbe.needsUpdate=U,D.directionalLights.needsUpdate=U,D.directionalLightShadows.needsUpdate=U,D.pointLights.needsUpdate=U,D.pointLightShadows.needsUpdate=U,D.spotLights.needsUpdate=U,D.spotLightShadows.needsUpdate=U,D.rectAreaLights.needsUpdate=U,D.hemisphereLights.needsUpdate=U}function El(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(D,U,G){const O=k.get(D);O.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),k.get(D.texture).__webglTexture=U,k.get(D.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,U){const G=k.get(D);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(D,U=0,G=0){X=D,K=U,N=G;let O=null,H=!1,he=!1;if(D){const fe=k.get(D);if(fe.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(L.FRAMEBUFFER,fe.__webglFramebuffer),ue.copy(D.viewport),Ce.copy(D.scissor),ze=D.scissorTest,w.viewport(ue),w.scissor(Ce),w.setScissorTest(ze),$=-1;return}else if(fe.__webglFramebuffer===void 0)J.setupRenderTarget(D);else if(fe.__hasExternalTextures)J.rebindTextures(D,k.get(D.texture).__webglTexture,k.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Te=D.depthTexture;if(fe.__boundDepthTexture!==Te){if(Te!==null&&k.has(Te)&&(D.width!==Te.image.width||D.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(D)}}const De=D.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(he=!0);const Ee=k.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ee[U])?O=Ee[U][G]:O=Ee[U],H=!0):D.samples>0&&J.useMultisampledRTT(D)===!1?O=k.get(D).__webglMultisampledFramebuffer:Array.isArray(Ee)?O=Ee[G]:O=Ee,ue.copy(D.viewport),Ce.copy(D.scissor),ze=D.scissorTest}else ue.copy(xe).multiplyScalar(ee).floor(),Ce.copy(ft).multiplyScalar(ee).floor(),ze=Ne;if(G!==0&&(O=Y),w.bindFramebuffer(L.FRAMEBUFFER,O)&&w.drawBuffers(D,O),w.viewport(ue),w.scissor(Ce),w.setScissorTest(ze),H){const fe=k.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,G)}else if(he){const fe=U;for(let De=0;De<D.textures.length;De++){const Ee=k.get(D.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Ee.__webglTexture,G,fe)}}else if(D!==null&&G!==0){const fe=k.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,G)}$=-1},this.readRenderTargetPixels=function(D,U,G,O,H,he,we,fe=0){if(!(D&&D.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=k.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){w.bindFramebuffer(L.FRAMEBUFFER,De);try{const Ee=D.textures[fe],Te=Ee.format,Re=Ee.type;if(D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe),!x.textureFormatReadable(Te)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!x.textureTypeReadable(Re)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=D.width-O&&G>=0&&G<=D.height-H&&L.readPixels(U,G,O,H,ae.convert(Te),ae.convert(Re),he)}finally{const Ee=X!==null?k.get(X).__webglFramebuffer:null;w.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(D,U,G,O,H,he,we,fe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=k.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De)if(U>=0&&U<=D.width-O&&G>=0&&G<=D.height-H){w.bindFramebuffer(L.FRAMEBUFFER,De);const Ee=D.textures[fe],Te=Ee.format,Re=Ee.type;if(D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe),!x.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!x.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(U,G,O,H,ae.convert(Te),ae.convert(Re),0);const qe=X!==null?k.get(X).__webglFramebuffer:null;w.bindFramebuffer(L.FRAMEBUFFER,qe);const ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lf(L,ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(Me),L.deleteSync(ht),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,U=null,G=0){const O=Math.pow(2,-G),H=Math.floor(D.image.width*O),he=Math.floor(D.image.height*O),we=U!==null?U.x:0,fe=U!==null?U.y:0;J.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,we,fe,H,he),w.unbindTexture()},this.copyTextureToTexture=function(D,U,G=null,O=null,H=0,he=0){let we,fe,De,Ee,Te,Re,Me,qe,ht;const lt=D.isCompressedTexture?D.mipmaps[he]:D.image;if(G!==null)we=G.max.x-G.min.x,fe=G.max.y-G.min.y,De=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,Te=G.min.y,Re=G.isBox3?G.min.z:0;else{const gt=Math.pow(2,-H);we=Math.floor(lt.width*gt),fe=Math.floor(lt.height*gt),D.isDataArrayTexture?De=lt.depth:D.isData3DTexture?De=Math.floor(lt.depth*gt):De=1,Ee=0,Te=0,Re=0}O!==null?(Me=O.x,qe=O.y,ht=O.z):(Me=0,qe=0,ht=0);const $e=ae.convert(U.format),bt=ae.convert(U.type);let de;U.isData3DTexture?(J.setTexture3D(U,0),de=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(J.setTexture2DArray(U,0),de=L.TEXTURE_2D_ARRAY):(J.setTexture2D(U,0),de=L.TEXTURE_2D),w.activeTexture(L.TEXTURE0),w.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const kt=w.getParameter(L.UNPACK_ROW_LENGTH),Ye=w.getParameter(L.UNPACK_IMAGE_HEIGHT),Kt=w.getParameter(L.UNPACK_SKIP_PIXELS),ln=w.getParameter(L.UNPACK_SKIP_ROWS),Ln=w.getParameter(L.UNPACK_SKIP_IMAGES);w.pixelStorei(L.UNPACK_ROW_LENGTH,lt.width),w.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt.height),w.pixelStorei(L.UNPACK_SKIP_PIXELS,Ee),w.pixelStorei(L.UNPACK_SKIP_ROWS,Te),w.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);const pi=D.isDataArrayTexture||D.isData3DTexture,et=U.isDataArrayTexture||U.isData3DTexture;if(D.isDepthTexture){const gt=k.get(D),Un=k.get(U),st=k.get(gt.__renderTarget),Rn=k.get(Un.__renderTarget);w.bindFramebuffer(L.READ_FRAMEBUFFER,st.__webglFramebuffer),w.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let wi=0;wi<De;wi++)pi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(D).__webglTexture,H,Re+wi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(U).__webglTexture,he,ht+wi)),L.blitFramebuffer(Ee,Te,we,fe,Me,qe,we,fe,L.DEPTH_BUFFER_BIT,L.NEAREST);w.bindFramebuffer(L.READ_FRAMEBUFFER,null),w.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||D.isRenderTargetTexture||k.has(D)){const gt=k.get(D),Un=k.get(U);w.bindFramebuffer(L.READ_FRAMEBUFFER,z),w.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let st=0;st<De;st++)pi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.__webglTexture,H,Re+st):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,H),et?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Un.__webglTexture,he,ht+st):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Un.__webglTexture,he),H!==0?L.blitFramebuffer(Ee,Te,we,fe,Me,qe,we,fe,L.COLOR_BUFFER_BIT,L.NEAREST):et?L.copyTexSubImage3D(de,he,Me,qe,ht+st,Ee,Te,we,fe):L.copyTexSubImage2D(de,he,Me,qe,Ee,Te,we,fe);w.bindFramebuffer(L.READ_FRAMEBUFFER,null),w.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else et?D.isDataTexture||D.isData3DTexture?L.texSubImage3D(de,he,Me,qe,ht,we,fe,De,$e,bt,lt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(de,he,Me,qe,ht,we,fe,De,$e,lt.data):L.texSubImage3D(de,he,Me,qe,ht,we,fe,De,$e,bt,lt):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,Me,qe,we,fe,$e,bt,lt.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,Me,qe,lt.width,lt.height,$e,lt.data):L.texSubImage2D(L.TEXTURE_2D,he,Me,qe,we,fe,$e,bt,lt);w.pixelStorei(L.UNPACK_ROW_LENGTH,kt),w.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ye),w.pixelStorei(L.UNPACK_SKIP_PIXELS,Kt),w.pixelStorei(L.UNPACK_SKIP_ROWS,ln),w.pixelStorei(L.UNPACK_SKIP_IMAGES,Ln),he===0&&U.generateMipmaps&&L.generateMipmap(de),w.unbindTexture()},this.initRenderTarget=function(D){k.get(D).__webglFramebuffer===void 0&&J.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?J.setTextureCube(D,0):D.isData3DTexture?J.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?J.setTexture2DArray(D,0):J.setTexture2D(D,0),w.unbindTexture()},this.resetState=function(){K=0,N=0,X=null,w.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Oe._getUnpackColorSpace()}}const Ew=new Wi(1,16,12),Mw=new Xi,Ao=new Map;function He(i,e,t,n,s,r,o,a,A=Ew){Ao.has(e)||Ao.set(e,new xs({color:e,roughness:.73}));const c=new wt(A,Ao.get(e));return c.position.set(t,n,s),c.scale.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function Bt(i,e,t,n,s,r,o,a){return He(i,e,t,n,s,r,o,a,Mw)}function Rt(i,e=0,t=0,n=0){const s=new Sn;return s.position.set(e,t,n),i.add(s),s}const ol=Math.PI*2,os=i=>Math.max(0,Math.min(1,i)),Kn=(i,e)=>"#"+new Le(i).multiplyScalar(e).getHexString();function on(i,e,t,n,s=6,r=10){return He(i,e,0,0,0,1,1,1,new ba(new Nc(t.map(o=>new _(...o))),r,n,s))}function Dt(i,e,t,n=28,s){const r=[],o=[],a=new _;t.forEach(([c,l,h,f=0,d=0],p)=>{for(let Q=0;Q<n;Q++){const u=ol*Q/n;if(a.set(d+l*Math.sin(u),c,f+h*Math.cos(u)),s?.(a,u,p),r.push(a.x,a.y,a.z),p){const g=(p-1)*n+Q,m=(p-1)*n+(Q+1)%n;o.push(g,m,g+n,g+n,m,m+n)}}});const A=new St;return A.setAttribute("position",new Ve(r,3)),A.setIndex(o),A.computeVertexNormals(),He(i,e,0,0,0,1,1,1,A)}const vw=new xs({roughness:.69,vertexColors:!0});function al(i){const e=i.children.filter(h=>h instanceof wt);for(const h of i.children)h instanceof Sn&&al(h);if(!e.length)return;let t=0;const n=[],s=[],r=[],o=[],a=new _,A=new be;for(const h of e){h.updateMatrix(),A.getNormalMatrix(h.matrix);const f=h.geometry,d=f.attributes.position,p=f.attributes.normal,Q=f.attributes.color,u=h.material.color;for(let m=0;m<d.count;m++)a.fromBufferAttribute(d,m).applyMatrix4(h.matrix),n.push(a.x,a.y,a.z),a.fromBufferAttribute(p,m).applyNormalMatrix(A),s.push(a.x,a.y,a.z),Q?r.push(Q.getX(m)*u.r,Q.getY(m)*u.g,Q.getZ(m)*u.b):r.push(u.r,u.g,u.b);const g=f.index;for(let m=0;m<(g?.count??d.count);m++)o.push(t+(g?g.getX(m):m));t+=d.count,i.remove(h)}const c=new St;c.setAttribute("position",new Ve(n,3)),c.setAttribute("normal",new Ve(s,3)),c.setAttribute("color",new Ve(r,3)),c.setIndex(o);const l=new wt(c,vw);l.castShadow=l.receiveShadow=!0,i.add(l)}const Ti=[[0,.305,.151,.09],[.055,.043,.147,0],[.115,-.248,.155,-.06],[.17,-.499,.241,-.4],[.215,-.635,.372,-.91],[.29,-.767,.59,-1.26],[.4,-.69,.829,-1.37],[.49,-.441,.843,-1.25],[.6,-.098,.739,-.98],[.71,.227,.539,-.55],[.81,.478,.354,-.11],[.875,.583,.252,.115],[.945,.51,.178,.16]],er=i=>i-Math.floor(i);function xw(i,e,t){const n=Ti.length,s=er(i);let r=0;for(;r<n-1&&s>=Ti[r+1][0];)r++;const o=Ti[(r+n-1)%n],a=Ti[r],A=Ti[(r+1)%n],c=Ti[(r+2)%n],l=er(A[0]-a[0]),h=(s-a[0])/l;function f(g){const m=(A[g]-o[g])*l/er(A[0]-o[0]),E=(c[g]-a[g])*l/er(c[0]-a[0]);return a[g]+(A[g]-a[g])*h*h*(3-2*h)+h*(1-h)*((1-h)*m-h*E)}const d=f(1),p=e/t-f(2),Q=Math.acos(Math.min(.999,Math.hypot(d,p))),u=Math.atan2(d,p)+Q;return{thigh:u,shin:-2*Q,ankle:f(3)-u+2*Q}}function Iw(i){return-.061*Math.cos((i-.082)*4*Math.PI)}const Pw="data:application/octet-stream;base64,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RwBDAEYAhAWDBUIAhAVCAEUASgBHAEYASgBGAEkAhQWEBUUAhQVFAEgAkwUmACMAkwUjAJgF8gXBBTAA8gUwAJcFlwUwAC0AlwUtAJUFlQWUBU4AlQVOAE8A8QW8BR0A8QUdAJEFkQUdABoAkQUaAI8FjwUaABcAjwUXAI4FjgUXABQAjgUUAI0FjQUUABEAjQURAIwFjAURAA4AjAUOAIsFoAULAAgAoAUIAIoFngUEAAUAngUFAJ8FnwUFADgAnwU4AJ0FigUIAAQAigUEAJ4FiAU7AD4AiAU+AIkFnQU4ADsAnQU7AIgFiwWgBVwAiwVcAFIAmwVBAEQAmwVEAJwFnAVEAEcAnAVHAJoFmgVHAEoAmgVKAIcFmQWbBWAAmQVgAGcAQQBlAGQAQQBkAEAAggWGBWYAggVmAD8AiQWZBWcAiQVnAF8AbABnAGAAbABgAGgAaABgAGEAaABhAGkAaQBhAGIAaQBiAGoAagBiAGMAagBjAGsAdgBxAG0AdgBtAHIAcwBuAG8AcwBvAHQAdABvAHAAdABwAHUAcgBtAG4AcgBuAHMAfAB2AHIAfAByAHgAeAByAHMAeABzAHkAeQBzAHQAeQB0AHoAegB0AHUAegB1AHsAggB8AHgAggB4AH4AdwB9AIEAdwCBAHsAfgB4AHkAfgB5AH8AfwB5AHoAfwB6AIAAgAB6AHsAgAB7AIEAiACCAH4AiAB+AIQAfQCDAIcAfQCHAIEAhAB+AH8AhAB/AIUAhQB/AIAAhQCAAIYAhgCAAIEAhgCBAIcATgCMAI0ATgCNAE8AjgBQAE8AjgBPAI0AxAXCBVAAxAVQAI4AigBMAEsAigBLAIkAkwBVAFQAkwBUAJIAlQBXAFYAlQBWAJQAkgBUAFMAkgBTAJEAlABWAFUAlABVAJMAkQBTAFIAkQBSAJAAmgBcAFsAmgBbAJkAmwBdAF4AmwBeAJwAmQBbAFkAmQBZAJcAmABaAF0AmABdAJsAnABeAF8AnABfAJ0AlwBZAFoAlwBaAJgAbACdAF8AbABfAGcAUgBcAJoAUgCaAJAAcQB2AKYAcQCmAKUAdgB8AKcAdgCnAKYAfACCAKgAfACoAKcAggCIAKkAggCpAKgAtACuAK8AtACvALUAsQCrAK4AsQCuALQAsgCsAKoAsgCqALAAswCtAKwAswCsALIAsACqAKsAsACrALEApQCmALUApQC1AK8AwgC6ALkAwgC5AMEAwQC5AJ4AwQCeALwAwwC7ALoAwwC6AMIAvACeAJ8AvACfAL0AvQCfAKAAvQCgAL4ArQCzAL4ArQC+AKAAzwCzALIAzwCyAM4AswDPANQAswDUAL4AzQCxALQAzQC0ANAA0AC0ALUA0AC1ANEA2ADCAMEA2ADBANcA1wDBALwA1wC8ANIA2QDDAMIA2QDCANgA0gC8AL0A0gC9ANMAzACwALEAzACxAM0AyQXHBcMAyQXDANkA0wC9AL4A0wC+ANQAzgCyALAAzgCwAMwApgCnANEApgDRALUApwCoAN0ApwDdANEAqACpANwAqADcAN0A4QDPAM4A4QDOAOAA4ADOAMwA4ADMAN4A3gDMAM0A3gDNAN8A5ADdANwA5ADcAOMA6QDQAOQA6QDkAOsA5QDeAN8A5QDfAOYA0ADRAN0A0ADdAOQA6ADhAOAA6ADgAOcA6wDkAOMA6wDjAOoA5wDgAN4A5wDeAOUA7ADpAOsA7ADrAO4A7gDrAOoA7gDqAO0AVgbyAPEAVgbxAFUGVQbxAO8AVQbvAFcGVwbvAPAAVwbwAFgGAgHZANgAAgHYAAEBAAHXANIAAAHSAP0AAQHYANcAAQHXAAAB/gDTANQA/gDUAP8AywXJBdkAywXZAAIB/QDSANMA/QDTAP4ABQH+AP8ABQH/AAYBBAH9AP4ABAH+AAUBBwEAAf0ABwH9AAQB4QD/ANQA4QDUAM8A4QDoAAYB4QAGAf8AWQYJAQoBWQYKAVoGVgb5ABABVgYQAVoGLwbyAAoBLwYKATgGXwZZBg8BXwYPAVADWQOyA7EDWQOxA1cDJgH2BWwDJgFsAyUBGAEWARcBGAEXARkBzgUYARkBzgUZAc0FxgDKABkBxgAZARcBzQUZAcoAzQXKAMgFIQG2BWwDIQFsAyIBIwHJAMgAIwHIACIByADHACEByAAhASIBtgUkASUBtgUlAWwD9gUjASIB9gUiAWwDxQDLALUFxQC1BRsBxwDGABcBxwAXASEBEgEqASsBEgErARMBUAFRAT4BUAE+AT8BLAExATIBLAEyAS0BKgEvATABKgEwASsBMwEuAS0BMwEtATIBMQE2ATcBMQE3ATIBLwE0ATUBLwE1ATABOAEzATIBOAEyATcBNgE7ATwBNgE8ATcBNAE5AToBNAE6ATUBPQE4ATcBPQE3ATwBTQFoAWcBTQFnAR0BHgFNAU4BHgFOAUABbQFHARIBbQESAWwBRAFBAUIBRAFCAUMBRQFEAUMBRQFDAUYBKgESAUcBKgFHAUgBLwEqAUgBLwFIAUkBNAEvAUkBNAFJAUoBOQE0AUoBOQFKAUsBHQE5AUsBHQFLAUwBTQEdAUwBTQFMAU4BHgFAAUUBHgFFAUYBPgFGAUMBPgFDAT8BPwFDAUIBPwFCAR8BpgWkBSgBpgUoASkBbAFvAR8BbAEfAUIBFQEWARgBFQEYAVIBzgUaAVMBzgVTAdAFGgEcAVQBGgFUAVMBZgEeAUYBZgFGAT4BswUDBgQGswUEBrQFOwFVAVYBOwFWATwBVwE9ATwBVwE8AVYBQAFYAVsBQAFbAUUBWAFAAU4BWAFOAWIBSgFfAWABSgFgAUsBRwFcAV0BRwFdAUgBWgFEAUUBWgFFAVsBSAFdAV4BSAFeAUkBbQFuAVwBbQFcAUcBSwFgAWEBSwFhAUwBWQFBAUQBWQFEAVoBYgFOAUwBYgFMAWEBSQFeAV8BSQFfAUoBuAVXAVYBuAVWAbcFeQF6AXABeQFwAWsBlQFzAXIBlQFyAZYBHQFnAToBHQE6ATkBaAFNAR4BaAEeAWYBQQFtAWwBQQFsAUIBEgETAW8BEgFvAWwBQQFZAW4BQQFuAW0BlAF1AXMBlAFzAZUBxwFqAWUBxwFlAcYBxga4BbcFxga3BccGYAGFAYYBYAGGAWEBfwFaAVsBfwFbAYABhwFiAWEBhwFhAYYBWAF9AYABWAGAAVsBXAGBAYIBXAGCAV0BXQGCAYMBXQGDAV4BfQFYAWIBfQFiAYcBiAFuAVkBiAFZAX4BXgGDAYQBXgGEAV8BbgGIAYEBbgGBAVwBXwGEAYUBXwGFAWABfgFZAVoBfgFaAX8BiwGIAX4BiwF+AYkBiQF+AX8BiQF/AYoBjgGLAYkBjgGJAYwBjAGJAYoBjAGKAY0BiwGCAYEBiwGBAYgBfwGAAX0BfwF9AYoBfQGHAY0BfQGNAYoBjQGHAYYBjQGGAYUBjAGNAYUBjAGFAYQBjgGMAYQBjgGEAYMBiwGOAYMBiwGDAYIBdQGPAZABdQGQAXMBcwGQAZEBcwGRAXIBawFwAZcBawGXAZgByAbHBrcFyAa3BboFmAGcAZ0BmAGdAZsBnAGeAZ8BnAGfAZ0B8gGgAaEB8gGhAfEBoAGiAaMBoAGjAaEBogGkAaUBogGlAaMBqQGmAacBqQGnAaoB9AGpAaoB9AGqAfUBrwGsAa0BrwGtAbABsgGvAbABsgGwAbMBtwG6AbkBtwG5AbgBvgG9AbwBvgG8AbUBqAGcAZgBqAGYAZcBngGcAagBngGoAasB8gGeAasB8gGrAfMBogGgAa4BogGuAbEBpAGiAbEBpAGxAbQBcQFpAZMBcQGTAZIB9gH3AboB9gG6AbcBtQG8AbsBtQG7AbYBlAGVAbgBlAG4AbkBZAFjAcgBZAHIAcIBzwa/AcABzwbAAdAG2Qb4AcEB2QbBAdEGyQb6BbkFyQa5BcoG3AbEBpoB3AaaAdIG+gH5AcUB+gHFAcsByQHDAcQByQHEAcoB+wH6AcsB+wHLAc4BzAHJAcoBzAHKAc0B/AH7Ac4B/AHOAdEBzwHMAc0BzwHNAdAB/QH8AdEB/QHRAdQB0gHPAdAB0gHQAdMB2gbWAcUB2gbFAdEGywHFAdYBywHWAdcBzgHLAdcBzgHXAdgB0QHOAdgB0QHYAdkB1AHRAdkB1AHZAdoB0gaaAb8B0ga/Ac8GwwHJAcgBwwHIAZkBwgHIAckBwgHJAcwBzAHPAcYBzAHGAcIBxwHGAc8BxwHPAdIB3QG3AbgB3QG4Ad4B2wG1AbYB2wG2AdwB/gH2AbcB/gG3Ad0BlQGWAd4BlQHeAbgB4AHkAd4B4AHeAZYB3QHeAeQB3QHkAeMB/gHdAeMB/gHjAf8B/wHiAdwB/wHcAf4B2wHcAeIB2wHiAeEBAAL/AeMBAALjAekB6QHjAeQB6QHkAeoBwAa/Bt8BwAbfAeUB4AHmAeoB4AHqAeQB5wHhAeIB5wHiAegBngHyAfEBngHxAZ8BrAH0AfUBrAH1Aa0BoAHyAfMBoAHzAa4BtgG7AfcBtgH3AfYB0AbAAfgB0Ab4AdkGygHEAfkBygH5AfoBzQHKAfoBzQH6AfsB0AHNAfsB0AH7AfwB0wHQAfwB0wH8Af0B3AG2AfYB3AH2Af4B4QEGAgcC4QEHAtsB6AHiAf8B6AH/AQACBgLhAecBBgLnAQUC1gEDAgIC1gECAtcB1wECAgoC1wEKAtgB2gbYBgMC2gYDAtYBBgIXAhgCBgIYAgcCvgG1AdsBvgHbAQcC2QEJAggC2QEIAtoB2AEKAgkC2AEJAtkBDgKyAbMBDgKzAQ8CCQIaAhkCCQIZAggCDAKkAbQBDAK0ARACAwIUAhMCAwITAgICEQK9Ab4BEQK+ARICFwIoAikCFwIpAhgCCgIbAhoCCgIaAgkCFwIGAgUCFwIFAhYCAgITAhsCAgIbAgoCEgK+AQcCEgIHAhgC2AbXBhQC2AYUAgMCpAEMAg0CpAENAqUBGgIrAioCGgIqAhkCEwIkAiwCEwIsAhsCGwIsAisCGwIrAhoCKAIXAhYCKAIWAicC1wbOBiUC1wYlAhQCIgIRAhICIgISAiMCHQIMAhACHQIQAiECDAIdAh4CDAIeAg0CFAIlAiQCFAIkAhMCOgIpAigCOgIoAjkCIwISAhgCIwIYAikCHwIOAg8CHwIPAiACNAIjAikCNAIpAjoCMAIfAiACMAIgAjECKwI8AjsCKwI7AioCJAI1Aj0CJAI9AiwCLAI9AjwCLAI8AisCOQIoAicCOQInAjgCzgbNBjYCzgY2AiUCMwIiAiMCMwIjAjQCLgIdAiECLgIhAjICHQIuAi8CHQIvAh4CJQI2AjUCJQI1AiQCOQJKAksCOQJLAjoCXAJLAkoCXAJKAlsCRQI0AjoCRQI6AksCQQIwAjECQQIxAkICPAJNAkwCPAJMAjsCNQJGAk4CNQJOAj0CPQJOAk0CPQJNAjwCSgI5AjgCSgI4AkkCzQbMBkcCzQZHAjYCRAIzAjQCRAI0AkUCPwIuAjICPwIyAkMCLgI/AkACLgJAAi8CngKkArUCngK1Aq8CNgJHAkYCNgJGAjUCUAI/AkMCUAJDAlQCPwJQAlECPwJRAkACjQKTAqQCjQKkAp4CRwJYAlcCRwJXAkYCWwJsAm0CWwJtAlwCVgJFAksCVgJLAlwCkwKNAnwCkwJ8AoICUgJBAkICUgJCAlMCTQJeAl0CTQJdAkwCggJ8AmsCggJrAnECRgJXAl8CRgJfAk4CTgJfAl4CTgJeAk0CWwJKAkkCWwJJAloCzAbLBlgCzAZYAkcCVQJEAkUCVQJFAlYCXgJvAm4CXgJuAl0CawJaAmACawJgAnECVwJoAnACVwJwAl8CXwJwAm8CXwJvAl4CbAJbAloCbAJaAmsCywbWBmkCywZpAlgCZgJVAlYCZgJWAmcCYQJQAlQCYQJUAmUCUAJhAmICUAJiAlECTwJgAloCTwJaAkkCWAJpAmgCWAJoAlcCfgJtAmwCfgJsAn0CZwJWAlwCZwJcAm0CSQI4Aj4CSQI+Ak8CYwJSAlMCYwJTAmQCeAJnAm0CeAJtAn4COAInAi0COAItAj4CdAJjAmQCdAJkAnUCbwKAAn8CbwJ/Am4CJwIWAhwCJwIcAi0CaAJ5AoECaAKBAnACcAKBAoACcAKAAm8CfQJsAmsCfQJrAnwC1gbVBnoC1gZ6AmkCdwJmAmcCdwJnAngCcgJhAmUCcgJlAnYCYQJyAnMCYQJzAmICFgIFAgsCFgILAhwCaQJ6AnkCaQJ5AmgCfgJ9Ao4CfgKOAo8CnwKgAo8CnwKPAo4CiQJ4An4CiQJ+Ao8CBQLnAe0BBQLtAQsChQJ0AnUChQJ1AoYCgAKRApACgAKQAn8C5wHoAe4B5wHuAe0BeQKKApICeQKSAoECgQKSApECgQKRAoACjgJ9AnwCjgJ8Ao0C1QbUBosC1QaLAnoCiAJ3AngCiAJ4AokCgwJyAnYCgwJ2AocCcgKDAoQCcgKEAnMCAQLuAegBAQLoAQACegKLAooCegKKAnkCkQKiAqECkQKhApACAALpAe8BAALvAQECigKbAqMCigKjApICkgKjAqICkgKiApECnwKOAo0CnwKNAp4C1AbTBpwC1AacAosCmQKIAokCmQKJApoClAKDAocClAKHApgCgwKUApUCgwKVAoQC6QHqAfAB6QHwAe8BiwKcApsCiwKbAooCsAKxAqACsAKgAp8CmgKJAo8CmgKPAqAC7AHwAeoB7AHqAeYBlgKFAoYClgKGApcCpQKUApgCpQKYAqkClAKlAqYClAKmApUCnAKtAqwCnAKsApsCqwKaAqACqwKgArECpwKWApcCpwKXAqgCogKzArICogKyAqECmwKsArQCmwK0AqMCowK0ArMCowKzAqICsAKfAp4CsAKeAq8C0wbeBq0C0watApwCqgKZApoCqgKaAqsCuwKqAqsCuwKrArwCwQLCArECwQKxArACrwK1AsYCrwLGAsACtgKlAqkCtgKpAroCpQK2ArcCpQK3AqYCrgKmArcCrgK3Ar8CvAKrArECvAKxAsICuAKnAqgCuAKoArkCswLEAsMCswLDArICrAK9AsUCrALFArQCtALFAsQCtALEArMCsAKvAsACsALAAsEC3gbdBr4C3ga+Aq0CvgK9AqwCvgKsAq0C3Qa/ArcC3Qa3ArYCuwK8ArYCuwK2AroCWAbwAPoAWAb6AGUG0wLlAd8B0wLfAdICyALVAnwByAJ8AXsBjwHZAtoCjwHaApABkgGTAacBkgGnAaYB2gLRApEB2gKRAZAB1gLXAuoC1gLqAugC5QJmA2cD5QJnA+QC7QLpAuwC7QLsAu4C7wLtAu4C7wLuAvAC8QLvAvAC8QLwAvIC8wLxAvIC8wLyAvQC9QLzAvQC9QL0AvYC+gL4AvkC+gL5AvsC/AL6AvsC/AL7Av0C/gL8Av0C/gL9Av8CAAP+Av8CAAP/AgEDAgMAAwEDAgMBAwMD5AJnA2gD5AJoA+MCxQMJAwgDxQMIA8QDCQMNAwwDCQMMAwgDDQMRAxADDQMQAwwDEQMWAxQDEQMUAxADFQPzAxMDFQMTAxgD/gIAAwYD/gIGAwUDDAMQAxIDDAMSAw4D5gJlA2YD5gJmA+UC+QBWBlUG+QBVBvgA6QLtAvsC6QL7AvkC7QLvAv0C7QL9AvsC7wLxAv8C7wL/Av0C8QLzAgED8QIBA/8C8wL1AgMD8wIDAwED7gIbAxwD7gIcA/AC9gIfAyAD9gIgA/cC9AIeAx8D9AIfA/YC8gIdAx4D8gIeA/QC8AIcAx0D8AIdA/ICGwMhAyIDGwMiAxwDHwMlAyYDHwMmAyADHAMiAyMDHAMjAx0DHQMjAyQDHQMkAx4DHgMkAyUDHgMlAx8DIQMnAygDIQMoAyIDJQMrAywDJQMsAyYDIgMoAykDIgMpAyMDIwMpAyoDIwMqAyQDJAMqAysDJAMrAyUDJwMtAy4DJwMuAygDKwMxAzIDKwMyAywDKAMuAy8DKAMvAykDKQMvAzADKQMwAyoDKgMwAzEDKgMxAysDLQMzAzQDLQM0Ay4DMQM3AzgDMQM4AzIDLgM0AzUDLgM1Ay8DLwM1AzYDLwM2AzADMAM2AzcDMAM3AzEDMwM5AzoDMwM6AzQDNwM9Az4DNwM+AzgDNAM6AzsDNAM7AzUDNQM7AzwDNQM8AzYDNgM8Az0DNgM9AzcD4AM/A0AD4ANAA+ED4QNAA0ED4QNBA+0D7QNBA0ID7QNCA+wD7ANCA0MD7ANDA+4DrwNHA+MGrwPjBv4D/gPjBuIG/gPiBuMDrQPfBkYDrQNGA64D1gPhBkgD1gNIA6sDrgNGA0cDrgNHA68DqwNIA0kDqwNJA6wDWwZcBkwDWwZMA00DXAZdBk8DXAZPA0wDtgO4A7kDtgO5A8IDZgZbBk0DZgZNA9IFjwOWA5cDjwOXA5ADXQZfBlADXQZQA08DVgO1A7IDVgOyA1kDuAO2A7UDuAO1A1YDlwOYA5EDlwORA5ADYAZhBmgDYAZoA2cD7gLsAl4D7gJeAxsDIQMbA14DIQNeA18DJwMhA18DJwNfA2ADLQMnA2ADLQNgA2EDMwMtA2EDMwNhA2IDOQMzA2IDOQNiA2MD2wDVAG4D2wBuA28DwwVXAJUAwwWVAMUFigCJAHADigBwA7cA0wVxA5YA0wWWAMUF0wW7AMMA0wXDAMcFcgO3AHADcgNwA3MDbgPVAHIDbgNyA3MDkACaAK0AkACtAKAAkwCSAJ4AkwCeALkAbABoAG0AbABtAHEAlQCUALoAlQC6ALsAmwCcAK8AmwCvAK4AaQBqAG8AaQBvAG4AlwCYAKsAlwCrAKoAkQCQAKAAkQCgAJ8AaABpAG4AaABuAG0AlACTALkAlAC5ALoAnACdAKUAnAClAK8AmACbAK4AmACuAKsAmgCZAKwAmgCsAK0AcQClAJ0AcQCdAGwAkgCRAJ8AkgCfAJ4AmQCXAKoAmQCqAKwAagBrAHAAagBwAG8A4wJoA3kD4wJ5A3gDYQZiBnkDYQZ5A2gDEAMUAxcDEAMXAxID1wLWAoAD1wKAA38DewN9A4MDewODA4IDgQN6A4IDgQOCA4MDZAODA30DZAN9A34DZAPnAoEDZAOBA4MDCwMPA4UDCwOFA4QDGgP0A/MDGgPzAxUDFgMRA/QDFgP0AxoDhAOFA4YDhAOGA4cDyQPIA3oDyQN6A4EDyQPKAwsDyQMLA4QDfAPhAmYDfANmA2UD8AOIAwQD8AMEA+8DBQMGA4oDBQOKA4kDzgPQA/gCzgP4AgQDzAPLA+wCzAPsAukCzwPOAwQDzwMEA4gDzAPNA+MCzAPjAngD0APNA/kC0AP5AvgCxwNeA+wCxwPsAssDqgNFA+EGqgPhBtYDUgNKA0UDUgNFA6oD0QXSBU0D0QVNA0QD4wPiBuAG4wPgBrADrANJA98GrAPfBq0DeAN5A04DeANOA0sDpgPpBuYGpgPmBqcD0QNfA14D0QNeA8cDiwaMBo0DiwaNA+UDkgf5A+oDkgfqA5EHkweTA/kDkwf5A5IHiAaJBmMDiAZjA2IDhwaIBmIDhwZiA2EDhgaHBmEDhgZhA2ADjQaGBmADjQZgA18D9QM5A2MD9QNjA/gDlwOeA58DlwOfA5gD6QPoA6ID6QOiA5sDlgOdA54DlgOeA5cDmQOgA6EDmQOhA5oD0wPUA50D0wOdA5YDmAOfA6ADmAOgA5kD9wbVA6QD9wakA/AG8wamA6cD8wanA/IG9AalA6YD9AamA/MG+AbkA6kD+AapA/UG8AakA6UD8AalA/QG8ganA6gD8gaoA/YG5gauA68D5gavA+UG7AbWA6sD7AarA+cG6QatA64D6QauA+YG6gasA60D6gatA+kG7QbjA7AD7QawA+sG5warA6wD5wasA+oG6wNbA1oD6wNaA+YDswNcA7EDswOxA7ID+AD2ALsD+AC7A7cDtAMRARABtAMQAfkAtAP5APgAtAP4ALcDAQT/A1cDAQRXA7EDmAOZA5IDmAOSA5EDmQOaA5MDmQOTA5IDZAb8APsAZAb7AGMGuwP2APcAuwP3ALwDZQb6APwAZQb8AGQGlwe0A7cDlwe3A5QHlweYBxEBlwcRAbQDkwOaA/0DkwP9A/kDwwPAA7YDwwO2A8IDwAPBA7UDwAO1A7YDlAe3A7sDlAe7A5UH6gLFA8QD6gLEA+gC+QP9A+kD+QPpA+oDhAOHA8gDhAPIA8kDgQPnAsoDgQPKA8kD5QLkAtAD5QLQA84DeAPiAssDeAPLA8wD5gLlAs4D5gLOA88D6QL5As0D6QLNA8wD5ALjAs0D5ALNA9ADXQPHA8sDXQPLA+ICjAPRA8cDjAPHA10DhQaNBl8DhQZfA9EDlQOcA9QDlQPUA9MD8QajA9UD8QbVA/cG6AaqA9YD6AbWA+wGwAPZA9gDwAPYA8EDwAPDA9oDwAPaA9kD6gPpA5sD6gObA5QDwQPYA9sDwQPbA7MDnAfdA94DnAfeA5oH+gPtA+wD+gPsAwAEWgNYA+cDWgPnA+YDngefB44DngeOA9ID9wNcA98D9wPfAwME5gDfAOkA5gDpAOwA3QO/A74D3QO+A94D/QP8A+gD/QPoA+kDXAOzA9sDXAPbA98DAgThA+0DAgTtA/oD7gb+A+MD7gbjA+0GwQOzA7IDwQOyA7UD4gPcA1sD4gNbA+sD9QPgA+ED9QPhAwIE+Qb7A+QD+QbkA/gGPwPgA+UDPwPlA40DAATsA+4DAATuA/YD9wPrA+YD9wPmAwEElQebB98DlQffA9sDzQDQAOkAzQDpAN8AcgGRAd8BcgHfAb8G0gLfAZEB0gKRAdECwAblAesBwAbrAcEG5QHTAtQC5QHUAusBewOCA9cCewPXAn8DggN6A+oCggPqAtcCxQPqAnoDxQN6A8gDyAOHAwkDyAMJA8UDDQMJA4cDDQOHA4YDCAMMAw4DCAMOAwoDxAMIAwoDxAMKA8YDxgMHA+gCxgPoAsQDBwPrAtYCBwPWAugCgAPWAusCgAPrAtwC9AWjBnYD9AV2A2cGlwZ+A30DlwZ9A5YGlgZ9A3sDlgZ7A5UGlQZ7A38DlQZ/A5QGlAZ/A4ADlAaAA5MGGgEbAbUFGgG1BRwB8gPwA+8D8gPvA/ED+AL6Au8D+ALvAwQD+gL8AvED+gLxA+8DhQMPAxMDhQMTA/MDhgOFA/MDhgPzA/QDEQMNA4YDEQOGA/QD8gPxAwUD8gMFA4kD/AL+AgUD/AIFA/EDnAOVA1QDnANUA1UD7wZTA6MD7wajA/EG1QPsBucG1QPnBqQDvwPdA+IAvwPiAL0DvQPiALwDvQO8A/cA4AP1A/gD4AP4A+UD5gPnA/8D5gP/AwEEOwP6AwAEOwMABDwD6wP3AwME6wMDBOIDmgOhA/wDmgP8A/0DOgMCBPoDOgP6AzsD5QavA/4D5Qb+A+4GOQP1AwIEOQMCBDoD9gaoA/sD9gb7A/kGPAMABPYDPAP2Az0DXAP3AwEEXAMBBLEDnAfiAwMEnAcDBKAHoAcDBN8DoAffA5sHdAgEBAUEdAgFBHMIdggPABIAdggSAHUIdwgMAA8AdwgPAHYIeAgJAAwAeAgMAHcIeQgGAAkAeQgJAHgIegg2AAEAeggBAHMIfAhIAEUAfAhFAHsIfwgdBBkEfwgZBH4IewhFAEIAewhCAIAIjQjABTUAjQg1AH0IgAhCAD8AgAg/AH4IgwgvADIAgwgyAIIIfwhmADwAfwg8AIQIhQgsAC8AhQgvAIMIhAg8ADkAhAg5AIYIhgg5ADYAhgg2AHoIiQghACQAiQgkAIgIjgi+BR4AjggeAIEIiwgYABsAiwgbAIoIdAgAAAYAdAgGAHkIjAgVABgAjAgYAIsIdQgSABUAdQgVAIwILAQSBBMELAQTBC0EKQQPBBAEKQQQBCoEJAQKBAsEJAQLBCUEHgQEBAYEHgQGBCAEMgQYBBcEMgQXBDEELQQTBBQELQQUBC4EJQQLBAwEJQQMBCYEIAQGBAcEIAQHBCEEHQQ3BDMEHQQzBBkENwQdBBgENwQYBDIE2AXWBRUE2AUVBC8EJgQMBA0EJgQNBCcEIQQHBAgEIQQIBCIENAQaBBkENAQZBDME1wXVBQ4E1wUOBCgEIgQIBAkEIgQJBCMENQQbBBoENQQaBDQEMAQWBAUEMAQFBB8EIwQJBAoEIwQKBCQEBAQeBB8EBAQfBAUENgQcBBsENgQbBDUEMQQXBBYEMQQWBDAESwQxBDAESwQwBEoERgQsBC0ERgQtBEcEQwQpBCoEQwQqBEQEPgQkBCUEPgQlBD8EOAQeBCAEOAQgBDoETAQyBDEETAQxBEsERwQtBC4ERwQuBEgEPwQlBCYEPwQmBEAEOgQgBCEEOgQhBDsENwRRBE0ENwRNBDMEUQQ3BDIEUQQyBEwE2gXYBS8E2gUvBEkEQAQmBCcEQAQnBEEEOwQhBCIEOwQiBDwETgQ0BDMETgQzBE0E2QXXBSgE2QUoBEIEPAQiBCMEPAQjBD0ETwQ1BDQETwQ0BE4ESgQwBB8ESgQfBDkEPQQjBCQEPQQkBD4EHgQ4BDkEHgQ5BB8EUAQ2BDUEUAQ1BE8EaQRPBE4EaQROBGgEZARKBDkEZAQ5BFMEVwQ9BD4EVwQ+BFgEOARSBFMEOARTBDkEagRQBE8EagRPBGkEZQRLBEoEZQRKBGQEYARGBEcEYARHBGEEXQRDBEQEXQREBF4EWAQ+BD8EWAQ/BFkEUgQ4BDoEUgQ6BFQEZgRMBEsEZgRLBGUEYQRHBEgEYQRIBGIEWQQ/BEAEWQRABFoEVAQ6BDsEVAQ7BFUEUQRrBGcEUQRnBE0EawRRBEwEawRMBGYE3AXaBUkE3AVJBGMEWgRABEEEWgRBBFsEVQQ7BDwEVQQ8BFYEaAROBE0EaARNBGcE2wXZBUIE2wVCBFwEVgQ8BD0EVgQ9BFcEbARSBFQEbARUBG4EgARmBGUEgARlBH8EewRhBGIEewRiBHwEcwRZBFoEcwRaBHQEbgRUBFUEbgRVBG8EawSFBIEEawSBBGcEhQRrBGYEhQRmBIAE3gXcBWME3gVjBH0EdARaBFsEdARbBHUEbwRVBFYEbwRWBHAEggRoBGcEggRnBIEE3QXbBVwE3QVcBHYEcARWBFcEcARXBHEEgwRpBGgEgwRoBIIEfgRkBFMEfgRTBG0EcQRXBFgEcQRYBHIEUgRsBG0EUgRtBFMEhARqBGkEhARpBIMEfwRlBGQEfwRkBH4EegRgBGEEegRhBHsEdwRdBF4EdwReBHgEcgRYBFkEcgRZBHMEbASGBIcEbASHBG0EngSEBIMEngSDBJ0EmQR/BH4EmQR+BJgElAR6BHsElAR7BJUEkQR3BHgEkQR4BJIEjARyBHMEjARzBI0EhgRsBG4EhgRuBIgEmgSABH8EmgR/BJkElQR7BHwElQR8BJYEjQRzBHQEjQR0BI4EiARuBG8EiARvBIkEhQSfBJsEhQSbBIEEnwSFBIAEnwSABJoE4AXeBX0E4AV9BJcEjgR0BHUEjgR1BI8EiQRvBHAEiQRwBIoEnASCBIEEnASBBJsE3wXdBXYE3wV2BJAEigRwBHEEigRxBIsEnQSDBIIEnQSCBJwEmAR+BG0EmARtBIcEiwRxBHIEiwRyBIwEpASKBIsEpASLBKUEiwSMBLEEiwSxBKUEjASNBKYEjASmBLEEjgSPBK4EjgSuBKcEuASeBJ0EuASdBLcE3wWQBKkE3wWpBOEFkQSSBKsEkQSrBKoElASVBKgElASoBK0EoASGBIgEoASIBKIElQSWBK8ElQSvBKgEmASzBLIEmASyBJkEpgSNBI4EpgSOBKcEnQScBKEEnQShBLcEnwS5BLUEnwS1BJsEnASbBLUEnAS1BKEE4gXgBZcE4gWXBLAEnwSaBKMEnwSjBLkEmgSZBLIEmgSyBKMEmASHBLYEmAS2BLMEoAS2BIcEoASHBIYEiASJBLQEiAS0BKIEiQSKBKQEiQSkBLQEkASRBKoEkASqBKkEdwSRBJAEdwSQBHYEXQR3BHYEXQR2BFwEXARCBEMEXARDBF0EpAS+BM4EpATOBLQEuQTTBM8EuQTPBLUEowS9BNMEowTTBLkE4gXkBckE4gXJBK8EqATCBMcEqATHBK0EswTNBMwEswTMBLIErgTIBMEErgTBBKcEogS8BLoEogS6BKAEsgTMBL0EsgS9BKME4QXjBcgE4QXIBK4EpQS/BL4EpQS+BKQEtATOBLwEtAS8BKIEtgTQBM0EtgTNBLMEoQS7BNEEoQTRBLcEqwTFBMQEqwTEBKoEsQTLBL8EsQS/BKUEtwTRBNIEtwTSBLgEtQTPBLsEtQS7BKEErwTJBMIErwTCBKgEpgTABMsEpgTLBLEEoAS6BNAEoATQBLYEqgTEBMMEqgTDBKkEpwTBBMAEpwTABKYE4wXlBeIE4wXiBMgEvwTZBNgEvwTYBL4EzQTnBOYEzQTmBMwE0QTrBOwE0QTsBNIEuwTVBOsEuwTrBNEExQTfBN4ExQTeBMQEywTlBNkEywTZBL8EugTUBOoEugTqBNAEzwTpBNUEzwTVBLsEyQTjBNwEyQTcBMIEwATaBOUEwATlBMsE0wTtBOkE0wTpBM8EvQTXBO0EvQTtBNMExATeBN0ExATdBMMEwQTbBNoEwQTaBMAEzgToBNYEzgTWBLwEzATmBNcEzATXBL0E5AXmBeME5AXjBMkEwgTcBOEEwgThBMcEyATiBNsEyATbBMEEvATWBNQEvATUBLoEvgTYBOgEvgToBM4E0ATqBOcE0ATnBM0E1QTvBAUF1QQFBesE3wT5BPgE3wT4BN4E5QT/BPME5QTzBNkE1ATuBAQF1AQEBeoE6QQDBe8E6QTvBNUE4wT9BPYE4wT2BNwE2gT0BP8E2gT/BOUE7QQHBQMF7QQDBekE1wTxBAcF1wQHBe0E3gT4BPcE3gT3BN0E2wT1BPQE2wT0BNoE6AQCBfAE6ATwBNYE5gQABfEE5gTxBNcE5gXoBf0E5gX9BOME3AT2BPsE3AT7BOEE4gT8BPUE4gT1BNsE1gTwBO4E1gTuBNQE2ATyBAIF2AQCBegE6gQEBQEF6gQBBecE5QXnBfwE5QX8BOIE2QTzBPIE2QTyBNgE5wQBBQAF5wQABeYE6wQFBQYF6wQGBewEpAYsBSsFpAYrBQgFGwUYBQwFGwUMBScFIwUQBaoGIwWqBusFqQbqBekFqQbpBagGKAULBQoFKAUKBSkF6gWpBhIF6gUSBSEFCwUoBS0FCwUtBaUGCAUrBSoFCAUqBQkFEQUiBR8FEQUfBRQFqAbpBSQFqAYkBQ8FrQbuBewFrQbsBasGDgUlBR0FDgUdBRYFEAUjBSIFEAUiBREFpQYtBSYFpQYmBQ0FFgUdBR4FFgUeBRUFLwWnBg8FLwUPBSQFGQUaBSUFGQUlBQ4FGAUbBSwFGAUsBaQG7gWtBhQF7gUUBR8FpwYvBS4FpwYuBaYGGgUZBQ0FGgUNBSYFFQUeBe0FFQXtBawGHAUXBRMFHAUTBSAFJwUMBaYGJwWmBi4F6wWqBhcF6wUXBRwFCQUqBSkFCQUpBQoFrAbtBSAFrAYgBRMF7gXuBPAE7gXwBOwF/AQnBS4F/AQuBfUELQX2BP0ELQX9BCYFAAUjBesFAAXrBfEE7AXwBAIF7AUCBSEF6AUaBSYF6AUmBf0ELwX0BPUELwX1BC4FKAX7BPYEKAX2BC0F8QTrBRwF8QQcBQcFBwUcBSAFBwUgBQMFGwXnBfcEGwX3BCwF9AQvBSQF9AQkBf8ELAX3BPgELAX4BCsF7QXvBAMF7QUDBSAF7gTuBR8F7gQfBQQF+wQoBSkF+wQpBfoE6QXzBP8E6QX/BCQFKwX4BPkEKwX5BCoFHgUFBe8EHgXvBO0F2gADAW8D2gBvA24DXgZOA3kDXgZ5A2IGSwOLA+ICSwPiAngDxADaAG4DxABuA3MDcwNwA3EDcwNxA8QAcAOJAJYAcAOWAHEDWACWAIkAWACJAEsAmAUjACAAmAUgAJAFHwAgACMAHwAjACIAdwUfACIAdwUiAHgFiQgPBA4EiQgOBIEIDwQpBCgEDwQoBA4EKQRDBEIEKQRCBCgEMAUxBYkDMAWJA4oDMQUyBfIDMQXyA4kDMgUzBfADMgXwA/IDMwU0BYgDMwWIA/ADNQU0BQsDNQULA8oDNQU2BeYCNQXmAs8DNwU2BecCNwXnAmQDNwU4BXwDNwV8A2UDmQY4BX4DmQZ+A5cGJgElAaQFJgGkBaYFpQWkBSUBpQUlASQBOwU6BdkCOwXZAo8BwgY7BY8BwgaPAXUBPQU8BZQBPQWUAbkBPgU9BbkBPgW5AboBPwU+BboBPwW6AfcBPwVABa0BPwWtAfUBQQVABbsBQQW7AbwBQgVBBbwBQgW8Ab0BQwVCBb0BQwW9ARECQwVEBSACQwUgAg8CRQVEBSICRQUiAjMCRgVFBTMCRgUzAkQCRgVHBVMCRgVTAkICRwVIBWQCRwVkAlMCSQVIBWYCSQVmAncCSgVJBXcCSgV3AogCSgVLBZcCSgWXAoYCSwVMBagCSwWoApcCTAVNBbkCTAW5AqgCTgVNBbsCTgW7AroCTgVPBacCTgWnArgCTwVQBZYCTwWWAqcCUQVQBZgCUQWYAocCUQVSBXQCUQV0AoUCUwVSBXYCUwV2AmUCVAVTBWUCVAVlAlQCVAVVBUECVAVBAlICVQVWBTACVQUwAkECVwVWBTICVwUyAiECWAVXBSECWAUhAhACWAVZBbIBWAWyAQ4CWgVZBbQBWgW0AbEBWwVaBbEBWwWxAa4BXAVbBa4BXAWuAfMBXAVdBakBXAWpAfQBXgVdBasBXgWrAagBXgVfBZIBXgWSAaYBwwZgBXsBwwZ7AXEBYAVhBcgCYAXIAnsBFQGiBaUFFQGlBSQBFQFSAakFFQGpBaIFGQMYAzEFGQMxBTAFGAMTAzIFGAMyBTEFEwMPAzMFEwMzBTIFDwMLAzQFDwM0BTMFzwOIAzQFzwM0BTUFygPnAjYFygM2BTUFZQPmAjYFZQM2BTcFZAN+AzgFZAM4BTcFFAFPAW8BFAFvARMB8wWpBVIB8wVSAdAF8wXQBVMB8wVTAacFfAHVAjoFfAE6BTsFaQF8ATsFaQE7BcIGpwGTATwFpwE8BT0FqgGnAT0FqgE9BT4F9QGqAT4F9QE+BT8F9wG7AUAF9wFABT8FsAGtAUAFsAFABUEFswGwAUEFswFBBUIFDwKzAUIFDwJCBUMFEQIiAkQFEQJEBUMFMQIgAkQFMQJEBUUFQgIxAkUFQgJFBUYFRAJVAkcFRAJHBUYFVQJmAkgFVQJIBUcFdQJkAkgFdQJIBUkFhgJ1AkkFhgJJBUoFiAKZAksFiAJLBUoFmQKqAkwFmQJMBUsFqgK7Ak0FqgJNBUwFuAK5Ak0FuAJNBU4FugKpAk8FugJPBU4FqQKYAlAFqQJQBU8FhQKWAlAFhQJQBVEFhwJ2AlIFhwJSBVEFYwJ0AlIFYwJSBVMFUgJjAlMFUgJTBVQFVAJDAlUFVAJVBVQFQwIyAlYFQwJWBVUFHwIwAlYFHwJWBVcFDgIfAlcFDgJXBVgFEAK0AVkFEAJZBVgFrwGyAVkFrwFZBVoFrAGvAVoFrAFaBVsF9AGsAVsF9AFbBVwF8wGrAV0F8wFdBVwFpgGpAV0FpgFdBV4FqAGXAV8FqAFfBV4FcAF6AWAFcAFgBcMGegHHAmEFegFhBWAFqAWnBVMBqAVTAVQBeAZ3BmMFeAZjBWIFdwZ2BmQFdwZkBWMFdgZ1BmUFdgZlBWQFdAZzBmcFdAZnBWYFcwZpA2gFcwZoBWcFaQOuBmkFaQNpBWgFrgZ5BmoFrgZqBWkFeQavBmsFeQZrBWoFrwawBmwFrwZsBWsFAgBuBW0FAgBtBQMABgAAAG4FBgBuBW8FCQAGAG8FCQBvBXAFDAAJAHAFDABwBXEFDwAMAHEFDwBxBXIFEgAPAHIFEgByBXMFFQASAHMFFQBzBXQFGAAVAHQFGAB0BXUFGwAYAHUFGwB1BXYFvgUbAHYFvgV2Be8FJAAhAHgFJAB4BXkFLwAsAHsFLwB7BXwFMgAvAHwFMgB8BX0FwAUyAH0FwAV9BfAFNwADAG0FNwBtBX8FOgA3AH8FOgB/BYAFPQA6AIAFPQCABYEFZAA9AIEFZACBBYYFQwBAAIIFQwCCBYMFRgBDAIMFRgCDBYQFSQBGAIQFSQCEBYUFQABkAIYFQACGBYIFHgB3BXgFHgB4BSEAWgCfBZ0FWgCdBV0AUwCMBYsFUwCLBVIAUACXBZUFUACVBU8ATACTBZgFTACYBUsAXACgBYoFXACKBVsAYQCcBZoFYQCaBWIAYgCaBYcFYgCHBWMADgALAKAFDgCgBYsFVQCOBY0FVQCNBVQAPgBlAJkFPgCZBYkFVgCPBY4FVgCOBVUASwCYBZAFSwCQBVgAwwXxBZEFwwWRBVcAYACbBZwFYACcBWEAWwCKBZ4FWwCeBVkAWQCeBZ8FWQCfBVoAZQBBAJsFZQCbBZkFXgCIBYkFXgCJBV8AVACNBYwFVACMBVMALQAqAJQFLQCUBZUFXQCdBYgFXQCIBV4AwgXyBZcFwgWXBVAAVwCRBY8FVwCPBVYAHwC9BbwFHwC8BSAAowWoBVQBowVUARwBtQX7BaMFtQWjBRwBrAWrBaoFrAWqBa0F1AW2ANYA1AXWAMoFowCuBbAFowCwBaIAxgV0A7YAxgW2ANQFowCiAMcAowDHAMgAUQFQAacFUQGnBagFpACvBa4FpACuBaMApACjAMgApADIAMkArQWqBXQDrQV0A8YFUQEgAWYBUQFmAT4BnwaiBmgGnwZoBkEGawVsBfQAawX0APUAagVrBfUAagX1APMAaQVqBfMAaQXzAMkCyQLKAmgFyQJoBWkFOgFnAbkFOgG5BfoF9wW5BWcB9wVnAWgB+AX5BWYB+AVmASABNQE6AVUBNQFVATsBMAE1ATsBMAE7ATYBKwEwATYBKwE2ATEBMQEsARMBMQETASsBEwEsAScBEwEnARQBJAG2BRYBJAEWARUBeQF4AccCeQHHAnoBLAEtASgBLAEoAScBKQEoAS0BKQEtAS4BdwXvBb0FdwW9BR8AfgXwBb8FfgW/BTQANAC/BcEFNADBBTMAlgUzAMEFlgXBBfIFkAUgALwFkAW8BfEFjwBRAMIFjwDCBcQF2gDEAMcF2gDHBckFAwHaAMkFAwHJBcsFGgHOBc0FGgHNBRsBGwHNBcgFGwHIBcUAygLLAmcFygJnBWgFywACBvsFywD7BbUFGAHOBdAFGAHQBVIBXgZmBtIFXgbSBU4DWADDBcUFWADFBZYAuwDTBcUFuwDFBZUAcQPTBccFcQPHBcQAaQasBa0FaQatBZ8GSwNOA9IFSwPSBdEFjgCNAEEGjgBBBmgGgggyAMAFggjABY0IiggbAL4Figi+BY4ILgQUBNYFLgTWBdgFJwQNBNUFJwTVBdcFSAQuBNgFSATYBdoFQQQnBNcFQQTXBdkFYgRIBNoFYgTaBdwFWwRBBNkFWwTZBdsFfARiBNwFfATcBd4FdQRbBNsFdQTbBd0FlgR8BN4FlgTeBeAFjwR1BN0FjwTdBd8FjwTfBeEFjwThBa4ErwSWBOAFrwTgBeIFsATKBOQFsATkBeIFqQTDBOMFqQTjBeEFwwTdBOUFwwTlBeMFygTkBOYFygTmBeQF5AT+BOgF5AToBeYF3QT3BOcF3QTnBeUFHQUGBQUFHQUFBR4FIwUABQEFIwUBBSIF6gXyBPME6gXzBOkF5wUbBScF5wUnBfwEKgX5BPoEKgX6BCkFJQX+BAYFJQUGBR0FGgXoBf4EGgX+BCUFywLMAmYFywJmBWcFHgC+Be8FHgDvBXcFNQDABfAFNQDwBX4FWACQBfEFWADxBcMFUQCWBfIFUQDyBcIF2wLdAtQC2wLUAtMCSwZpBp8GSwafBkEGzwVQAT8BzwU/AR8BtgUhARcBtgUXARYBHwFvAU8BHwFPAc8FugVVAToBugU6AfoFLAa5BngGLAZ4BmIF+AUgAaMF+AWjBfsFVQG6BbcFVQG3BVYB0wLSAtgC0wLYAtsC+wUCBrsF+wW7BfgF3gLYAtIC3gLSAtEC0QLaAmsD0QJrA94CagNrA9oCagPaAtkCJwEoAaQFJwGkBaUFFAEnAaUFFAGlBaIFogWpBU8BogVPARQBzwVPAakFzwWpBfMF8wWnBVAB8wVQAc8FoQC4AMsAoQDLAMUAIAFRAagFIAGoBaMFOQVqA9kCOQXZAjoFOgXVAv4FOgX+BTkF/wX+BdUC/wXVAsgCAAb/BcgCAAbIAmEFYQXHAgEGYQUBBgAGxwJ4AXIGxwJyBgEGAgazBbQFAga0BbsFsgb9BW0DsgZtA7EGAgbLALgAAga4ALMFdgPKBXsAdgN7AHUAZQVmBcwCZQXMAtAC0ALPAmQF0AJkBWUFowbUBcoFowbKBXYDzwLNAmMFzwJjBWQFzQLOAmIFzQJiBWMFogbGBdQFogbUBaMGIQY9Bj4GIQY+BgoGYgXOAi0GYgUtBiwGKgYpBiwGKgYsBi0GKQYqBicGKQYnBiYGJgYnBiQGJgYkBiMGIQYgBiMGIQYjBiQGCAYgBiEGCAYhBgoGmQaaBnwDmQZ8AzgFRgZDBhIGRgYSBg0GgwB9AK4FgwCuBa8FfQB3ALAFfQCwBa4FSgY/BgwGSgYMBgsGcQawBXcAcQZ3ANYARwYXBhgGRwYYBkYGPwZEBhQGPwYUBgwGSQYcBhUGSQYVBkIGRQYWBhcGRQYXBkcGQgYVBhYGQgYWBkUGSAZEBhkGSAYZBhoGTAZRBhsGTAYbBhgGSAYaBhwGSAYcBkkGFwZNBkwGFwZMBhgGFgZOBk0GFgZNBhcGtAa1BiAGtAYgBggGJAY8Bj0GJAY9BiEGtQa2BiMGtQYjBiAGtga3BiYGtgYmBiMGbwZxBtYAbwbWALYAtgB0A20GtgBtBm8Gtwa4BikGtwYpBiYGuAa5BiwGuAYsBikGOQY6BgwBOQYMAQ0BOgYzBgsBOgYLAQwBAQEAAQcBAQEHASsGAgEBASsGAgErBigGywUCASgGywUoBiUGJQYiBgMBJQYDAcsFIgYfBm8DIgZvAwMBHwayBdsAHwbbAG8DOwY5Bg0BOwYNAcwF/AAxBjAG/AAwBvsA+gAyBjEG+gAxBvwA7wAuBjQG7wA0BvAA8gAvBjUG8gA1BvEA8QA1Bi4G8QAuBu8A8AA0BjIG8AAyBvoACwEzBjYGCwE2BggBCAE2BjcGCAE3BgkBCQE3BjgGCQE4BgoBzAUOATwGzAU8BjsGDgF3Az0GDgE9BjwGdwPgAj4GdwM+Bj0GjABLBkEGjABBBo0ACgY+BkAGCgZABgkGGAYbBkMGGAZDBkYGHQYeBj8GHQY/BkoGDgZHBkYGDgZGBg0GHgYZBkQGHgZEBj8GEQZJBkIGEQZCBhAGDwZFBkcGDwZHBg4GEAZCBkUGEAZFBg8GEwYUBkQGEwZEBkgGEwZIBkkGEwZJBhEGFQZPBk4GFQZOBhYGawZtBnQDawZ0A6oFagZrBqoFagaqBasFoQUDBmoGoQVqBqsFoQUGBgQGoQUEBgMGSgYLBgUGSgYFBvwFHAZQBk8GHAZPBhUGGgZSBlAGGgZQBhwGGgYZBlMGGgZTBlIGkwaYBlEGkwZRBkwGGQYeBlQGGQZUBlMGmwaaBlMGmwZTBlQGQAY+BuACQAbgAt8C+ABVBlcG+ABXBvYA9gBXBlgG9gBYBvcADwFZBloGDwFaBhAB8gBWBloG8gBaBgoBCAEJAVkGCAFZBl8G9wBYBmUG9wBlBr0DDQEMAVwGDQFcBlsGDAELAV0GDAFdBlwGzAUNAVsGzAVbBmYGCwEIAV8GCwFfBl0G3wLgAmEG3wJhBmAG4AJ3A2IG4AJiBmEGvwNkBmMGvwNjBr4DvQNlBmQGvQNkBr8DDgFeBmIGDgFiBncDDgHMBWYGDgFmBl4GYAZnA2YDYAZmA+ECUAaXBpYGUAaWBk8GjgBoBvQFjgD0BcQFxAX0BWcGxAVnBo8ArQXGBaIGrQWiBp8GdwB7AMoFdwDKBdYACAYKBgkGCAYJBgcGbQP9BfwFbQP8BQUGAwazBbgAAwa4AGoGAQYFBgsGAQYLBgAGCwYMBv8FCwb/BQAGawZqBrgAawa4AKEAoQBsBm0GoQBtBmsGDAYUBv4FDAb+Bf8FFAYTBjkFFAY5Bf4FyAVsBqEAyAWhAMUAEwYRBmoDEwZqAzkFbAZuBm8GbAZvBm0GawNqAxEGawMRBhAGyAXKAG4GyAVuBmwGcAZuBsoAcAbKAMYAogBwBsYAogDGAMcAcAZxBm8GcAZvBm4GcQZwBqIAcQaiALAF3gJrAxAG3gIQBg8G2ALeAg8G2AIPBg4GDgYNBtsCDgbbAtgCDQYSBt0CDQbdAtsCsQZtA3IGsQZyBroGZgVlBXUGZgV1BnQGkQeQB3oGkQd6BnsGigZ8BnsGigZ7BosGiQZ9BnwGiQZ8BooGlgeTB30Glgd9Bn4GmQeWB34GmQd+Bn8GnQeZB38GnQd/BoAGoQedB4AGoQeABoEGngehB4EGngeBBoIGhQaEBoMGhQaDBoIGfgZ9BokGfgaJBogGewZ6BowGewaMBosGgQaABoYGgQaGBo0GggaBBo0GggaNBoUG+AOKBosG+AOLBuUDfwZ+BogGfwaIBocGgAZ/BocGgAaHBoYGYwOJBooGYwOKBvgD0QOMA4QG0QOEBoUGcgZtAwUGcgYFBgEGkAaOBo8GkAaPBpEGSgb8BZAGSgaQBh0GjgaQBvwFjgb8Bf0Fsga8Bo4GsgaOBv0FkAaRBpIGkAaSBh0GkgZUBh4GkgYeBh0GTwaWBpUGTwaVBk4GTgaVBpQGTgaUBk0GTQaUBpMGTQaTBkwGUgaZBpcGUgaXBlAGUgZTBpoGUgaaBpkGgAPcApgGgAOYBpMG4QJ8A5oG4QKaBpsGBwYJBp0GBwadBp4GoAahBvUFoAb1BbEFmwZUBpIGmwaSBpwGoQasBcAAoQbAAPUFmwacBkAGmwZABt8CoQWhBqAGoQWgBgYGrAWhBqEFrAWhBasFnAadBgkGnAYJBkAG4QKbBt8C4QLfAmAGkQadBpwGkQacBpIGaAaiBqMGaAajBvQFnQaRBo8GnQaPBp4GsQX1BdsAsQXbALIF1QDbAPUF1QD1BcAAwAB1A3IDwAByA9UAdQO/ALcAdQO3AHIDigC3AL8AigC/AIsAiwBNAEwAiwBMAIoAkwVMAE0AkwVNAJIFkgUnACYAkgUmAJMFJQAmACcAJQAnACgAeQUlACgAeQUoAHoFJwY7BjwGJwY8BiQGJwYqBjkGJwY5BjsGKgYtBjoGKgY6BjkGMwY6Bi0GMwYtBs4CNgYzBs4CNgbOAs0CNwY2Bs0CNwbNAs8COAY3Bs8COAbPAtACIgUBBQQFIgUEBR8F+QTfBOAE+QTgBPoE3wTFBMYE3wTGBOAErATGBMUErATFBKsEkwSsBKsEkwSrBJIEkgR4BHkEkgR5BJMEeAReBF8EeARfBHkEXgREBEUEXgRFBF8ERAQqBCsERAQrBEUEKgQQBBEEKgQRBCsEhwgRBBAEhwgQBIgIegUpACQAegUkAHkF0ALMAi8G0AIvBjgGNQYvBswCNQbMAssCLgY1BssCLgbLAsoCNAYuBsoCNAbKAskCyQLzADIGyQIyBjQG8wD1ADEG8wAxBjIG9QD0ADAG9QAwBjEG8gTqBSEF8gQhBQIF+gTgBOEE+gThBPsE7AQGBf4E7AT+BOQEdQPAAKwFdQOsBWkGaQZLBr8AaQa/AHUDiwC/AEsGiwBLBowAjABOAE0AjABNAIsAZwZ2A3UAZwZ1AHAAjwBnBnAAjwBwAGsAUQCPAGsAUQBrAGMAqwbsBSEFqwYhBRIFrQarBhEFrQYRBRQFqwYSBRAFqwYQBREFEgWpBqoGEgWqBhAFqQaoBhcFqQYXBaoGqAYPBRMFqAYTBRcFrAYTBQ8FrAYPBacGpwamBhUFpwYVBawGFgUVBaYGFgWmBgwFDgUWBQwFDgUMBRgFGQUOBRgFGQUYBaQGpAYIBQ0FpAYNBRkFCAUJBaUGCAWlBg0FCwWlBgkFCwUJBQoF4ATGBMcE4ATHBOEErQTHBMYErQTGBKwErASTBJQErASUBK0EegSUBJMEegSTBHkEeQRfBGAEeQRgBHoEXwRFBEYEXwRGBGAELARGBEUELARFBCsEEgQsBCsEEgQrBBEEhQgSBBEEhQgRBIcIewUsACkAewUpAHoFegUoACsAegUrAHsFKAAnACoAKAAqACsAlAUqACcAlAUnAJIFkgVNAE4AkgVOAJQFlgVRAGMAlgVjAIcFhwVKADMAhwUzAJYFNAAzAEoANABKAEkAfgU0AEkAfgVJAIUFhQVIADUAhQU1AH4FfAgcBBUEfAgVBH0ILwQVBBwELwQcBDYESQQvBDYESQQ2BFAEUARqBGMEUARjBEkEfQRjBGoEfQRqBIQEhASeBJcEhASXBH0EngS4BLAEngSwBJcEygSwBLgEygS4BNIE0gTsBOQE0gTkBMoEBwazBrQGBwa0BggGjga8BrsGjga7Bo8GngaPBrsGnga7Br0Gnga9BrMGngazBgcGugZyBngBugZ4AXQBdgF0AXgBdgF4AXkBdwFrAZgBdwGYAZsBwgHGAWUBwgFlAWQBewF8AWkBewFpAXEByAbJBmMByAZjAWQByAFjAb4GyAG+BpkBxAbFBnYBxAZ2AXcB5gHgAb8G5gG/BsAGlgFyAb8GlgG/BuAB5gHABsEG5gHBBuwBPAXCBnUBPAV1AZQBXwXDBnEBXwVxAZIBkwFpAcIGkwHCBjwFlwFwAcMGlwHDBl8FdgF5AWsBdgFrAXcBoQGjAdUBoQHVAcEB8QGhAcEB8QHBAfgB+AHAAZ8B+AGfAfEBnQGfAcABnQHAAb8BmwGdAb8BmwG/AZoBdwGbAZoBdwGaAcQGugZ0AfkFugb5BfgFdgHFBvkFdgH5BXQB+AW7BbEG+AWxBroGuwW0BbIGuwWyBrEGtAUEBrwGtAW8BrIGBAYGBrsGBAa7BrwGBgagBr0GBga9BrsGswa9BqAGswagBrEFsQWyBbQGsQW0BrMGagHGBscGagHHBmUBZAFlAccGZAHHBsgGYwHJBsoGYwHKBr4GugX6BckGugXJBsgG1QEEAtgG1QHYBtoG+QHZBtEG+QHRBsUB2wbcBr4G2wa+BsoGxAHQBtkGxAHZBvkBmQHSBs8GmQHPBsMBvgbcBtIGvgbSBpkBwwHPBtAGwwHQBsQB1QHaBtEG1QHRBsEBBAIVAtcGBALXBtgGFQImAs4GFQLOBtcGJgI3As0GJgLNBs4GNwJIAswGNwLMBs0GSAJZAssGSALLBswGWQJqAtYGWQLWBssGagJ7AtUGagLVBtYGewKMAtQGewLUBtUGjAKdAtMGjALTBtQGnQKuAt4GnQLeBtMGrgK/At0GrgLdBt4GxQbEBtwGxQbcBtsG+QX3BWgB+QVoAWYB+QXFBtsG+QXbBvcFyga5BfcFygb3BdsGvALCAt0GvALdBrYCwgLBAr4CwgK+At0GvgLEAsUCvgLFAr0CwQLAAsQCwQLEAr4CwALGAsMCwALDAsQClQKmAq4ClQKuAp0CnQKMAoQCnQKEApUCjAJ7AnMCjAJzAoQCewJqAmICewJiAnMCagJZAlECagJRAmICQAJRAlkCQAJZAkgCSAI3Ai8CSAIvAkACNwImAh4CNwIeAi8CJgIVAg0CJgINAh4CFQIEAqUBFQKlAQ0CowGlAQQCowEEAtUBtQa0BrIFtQayBR8Gtga1Bh8GtgYfBiIGtwa2BiIGtwYiBiUGuAa3BiUGuAYlBigGuQa4BigGuQYoBisGeAa5BisGeAYrBgcBBwEEAXcGBwF3BngGBAEFAXYGBAF2BncGBQEGAXUGBQF1BnYGdAZ1BgYBdAYGAegA6ADnAHMG6ABzBnQG5wDlAGkD5wBpA3MG5QDmAK4G5QCuBmkD5gDsAHkG5gB5Bq4G7ADuAK8G7ACvBnkG7gDtALAG7gCwBq8GpwPmBuUGpwPlBqgDpQPqBukGpQPpBqYD5APtBusG5APrBqkDpAPnBuoGpAPqBqUDowPoBuwGowPsBtUD+wPuBu0G+wPtBuQDqAPlBu4GqAPuBvsDUgOqA+gGUgPoBuQG6AajA1MD6AZTA+QG0gPTA5YD0gOWA48DjgOVA9MDjgPTA9IDmAeiB/oGmAf6BhEB/QbaA8MD/QbDA/wGwgP7BvwGwgP8BsMD+wb/BgAH+wYAB/wGogejB/4Gogf+BvoGAQf9BvwGAQf8BgAH/wYDBwQH/wYEBwAHowekBwIHowcCB/4GBQcBBwAHBQcABwQHhAYKBwkHhAYJB4MGnwelBwgHnwcIB44DXQMGBwcHXQMHB4wDCgeEBowDCgeMAwcHXQPiAosDXQOLAwYHVAOVA44DVAOOAwgHTwNQA/4GTwP+BgIH+gb+BlAD+gZQAw8BAwf/BroDAwe6A1EDwgO5A9cDwgPXA/sG1wO6A/8G1wP/BvsGDwEQAREBDwERAfoGTANPAwIHTAMCBwsHRANNA0wDRANMAwsHZghKA1IDZghSA1wIWwhVA1QDWwhUA10IZwjRBUQDZwhEA14ISggRBxYHSggWB0kIaQiLA0sDaQhLA2AIaggKBwcHaggHB2EIUAgYByEHUAghB08ITgggBx8HTggfB1EIbQgFBwQHbQgEB2MIXghEAwsHXggLB2sIVggPBxkHVggZB1UITAgUBxwHTAgcB1cIVQgZBxoHVQgaB1IIXQhUAwgHXQgIB2UIVwgcBx0HVwgdB00IWQimBxgHWQgYB1AIVAgXBxEHVAgRB0oIXAhSA+QGXAjkBmgISAgVBw4HSAgOB0sIWginBx4HWggeB1gIMQcbBxoHMQcaBzAHKgcUBw4HKgcOByQHIgcMByEHIgchBzcHIAc2BzUHIAc1Bx8HGQcvBzAHGQcwBxoHKwcVBwwHKwcMByIHFwctBycHFwcnBxEHFAcqBzIHFAcyBxwHpgeoBy4HpgcuBxgHJgcQBxYHJgcWBywHKQcTBxIHKQcSBygHKAcSBx4HKAceBzQHHAcyBzMHHAczBx0HEQcnBywHEQcsBxYHFQcrByQHFQckBw4HDwclBy8HDwcvBxkHpwepBzQHpwc0Bx4HIwcNBxAHIwcQByYHGAcuBzcHGAc3ByEHNgcgBx0HNgcdBzMHJQc7B0UHJQdFBy8HqQerB0oHqQdKBzQHOQcjByYHOQcmBzwHLgdEB00HLgdNBzcHTAc2BzMHTAczB0kHRwcxBzAHRwcwB0YHQAcqByQHQAckBzoHOAciBzcHOAc3B00HNgdMB0sHNgdLBzUHLwdFB0YHLwdGBzAHQQcrByIHQQciBzgHLQdDBz0HLQc9BycHKgdAB0gHKgdIBzIHqAeqB0QHqAdEBy4HPAcmBywHPAcsB0IHPwcpBygHPwcoBz4HPgcoBzQHPgc0B0oHMgdIB0kHMgdJBzMHJwc9B0IHJwdCBywHKwdBBzoHKwc6ByQH7gesB1oH7gdaBwUICwheB18HCwhfBwIICghTB1gHCghYB9YHEQhXB1AHEQhQB/8HEAhRB1sHEAhbB/4H7QetB2AH7QdgBwwIBQhaB2MHBQhjB9IH0QdiB2EH0QdhBw8I/gdbB1wH/gdcBw4I/QdZB1MH/QdTBwoI2QdWB14H2QdeBwsINQhOB2MHNQhjBysIOAhXB04HOAhOBzUIPAhSB1gHPAhYBzEIPQhVB1QHPQhUBzIIMghUB2AHMghgBzMIQAhPB1IHQAhSBzwILAhiB18HLAhfBz4IMAhdB1wHMAhcBzcILwhWB1AHLwhQBz8IiwfwB9sHiwfbB4MHfQd6B9UHfQfVB4cH0AePB4kH0AeJB90H8AeLB7EH8AexB/oHewd8B4AHeweAB+UHiAfcB/UHiAf1B44H9AeNB4EH9AeBB+YHgwfbB9oHgwfaB4IHjgf1B90HjgfdB4kH7weKB7MH7wezB+AH8QeMB40H8QeNB/QHsAf5B9QHsAfUB4YHfAd7B+YHfAfmB4EHjQdqB3YHjQd2B4EHjAdrB2oHjAdqB40HjwdoB24HjwduB4kHrgd9B4cHrgeHB3AHfQeuB3MHfQdzB4QHbAeLB4MHbAeDB3QHbweIB44HbweOB2kHigdtB2QHigdkB7MHcQeGB4UHcQeFB3IHeAd/B4AHeAeAB3cHswdkB3kHswd5B34HiwdsB2YHiwdmB7EHhAdzB3IHhAdyB4UHfwd4B3UHfwd1B4IHcAeHB34HcAd+B3kHsgdlB2gHsgdoB48Hrwd8B4EHrweBB3YHZwewB4YHZweGB3EHEAj+B0UHEAhFBzsH/gcOCEYH/gdGB0UHRwdGBw4IRwcOCNcHqgdHB9cHqgfXB+4H7gcFCEQH7gdEB6oHBQjSB00HBQhNB0QHOAdNB9IHOAfSB9gHfAaSB5EHfAaRB3sGfQaTB5IHfQaSB3wG2QOXB5QH2QOUB9gD2QPaA5gH2QOYB5cH2AOUB5UH2AOVB9sD4gOcB5oH4gOaB9wDggaDBp8HggafB54HuwO8A5sHuwObB5UH3QOcB6AH3QOgB+IA4gCgB5sH4gCbB7wD6gOUA5AH6gOQB5EHkgOTA5MHkgOTB5YHkQOSA5YHkQOWB5kHkAORA5kHkAOZB50HjwOQA50HjwOdB6EH0gOPA6EH0gOhB54H2gP9BqIH2gOiB5gH/QYBB6MH/QajB6IHAQcFB6QHAQekB6MHgwYJB6UHgwalB58HUwgbB6YHUwimB1kIUQgfB6cHUQinB1oIGwcxB6gHGweoB6YHHwc1B6kHHwepB6cHNQdLB6sHNQerB6kHMQdHB6oHMQeqB6gH1wddB6wH1wesB+4HDwhhB60HDwitB+0HbQeKB7EHbQexB2YHaQeOB4kHaQeJB24HdAeDB4IHdAeCB3UHfAevB3cHfAd3B4AHQQc4B9gHQQfYBxEIEQj/BzoHEQg6B0EHLAi4B7cHLAi3BzYILQi6B7kHLQi5BzcILgi9B7wHLgi8BzkILwi/B74HLwi+BzoIQQjKB8AHQQjABzsIOgi+B8cHOgjHBz4IOQi8B8IHOQjCBzEIOAi7B8gHOAjIBz8INAi0B7oHNAi6By0IQgjLB8YHQgjGBzMIOwjAB7UHOwi1BysIMAjBB8oHMAjKB0EINgi3B8sHNgjLB0IIVgfZB/8HVgf/B1AHQAc6B/8HQAf/B9kH2QcLCEgH2QdIB0AHCwgCCEkHCwhJB0gHTAdJBwIITAcCCNEH0QcPCEsH0QdLB0wHVAcNCAwIVAcMCGAHqwdLBw8IqwcPCO0HhgfUB+gHhgfoB4UH4AezB34H4Ad+B+MHYgfRBwIIYgcCCF8H3weyB48H3wePB9AHVwcRCNgHVwfYB04HVQcDCA0IVQcNCFQH7QcMCEoH7QdKB6sHUgcECNYHUgfWB1gHPgdKBwwIPgcMCA0IXQfXBw4IXQcOCFwHTgfYB9IHTgfSB2MHPwc+Bw0IPwcNCAMITwfTBwQITwcECFIH/QcKCD0H/Qc9B0MHCgjWB0IHCghCBz0HPAdCB9YHPAfWBwQIOQc8BwQIOQcECNMHfwfkB+UHfwflB4AHegd9B4QHegeEB+cH5weEB4UH5weFB+gHigfvB/oHigf6B7EH5wfoB88H5wfPB84HhwfVB+MHhwfjB34HegfnB84HegfOB/cH9wcHCNUH9wfVB3oHBwjNB+MHBwjjB9UH4AfjB80H4AfNB/wH7wfgB/wH7wf8B/IH8gcJCPoH8gf6B+8H8Af6BwkI8AcJCPMH8wfsB9sH8wfbB/AH7AfrB9oH7AfaB9sH5AfaB+sH5AfrB8wH5Ad/B4IH5AeCB9oHzAcBCOUHzAflB+QHewflBwEIewcBCPgH+AcACOYH+AfmB3sH9AfmBwAI9AcACOEH8Qf0B+EH8QfhB94H6QfiB/UH6Qf1B9wH4gfqB90H4gfdB/UH0AfdB+oH0AfqB/YH3wfQB/YH3wf2B/sHCAgGCNQHCAjUB/kHBgjPB+gHBgjoB9QHJwgoCAAIJwgACPgHIQgfCM8HIQjPBwYIZQdnB7QHZQe0B8kHGwgnCPgHGwj4BwEIHAgbCAEIHAgBCMwHZQeyB7AHZQewB2cHIAgfCBQIIAgUCBMIIwglCBQIIwgUCBIICAj5B98HCAjfB/sHFwggCBMIFwgTCBUIIggXCBUIIggVCBYIHggJCPIHHgjyBxYIFQgTCCQIFQgkCB0IsgffB/kHsgf5B7AHEwgUCCUIEwglCCQIHQgkCBkIHQgZCCkIEggUCB8IEggfCCEIzgfPBx8IzgcfCCAI9wfOByAI9wcgCBcIBwj3BxcIBwgXCCIIGQgYCCgIGQgoCCcIGggYCCUIGgglCCMIFggVCB0IFggdCB4I+wf2BxII+wcSCCEI9gfqByMI9gcjCBIIJAglCBgIJAgYCBkIIgj8B80HIgjNBwcI3gfhByYI3gcmCOkHGggjCOoHGgjqB+IHJggoCBgIJggYCBoIHggdCCkIHggpCCoI4QcACCgI4QcoCCYIKggpCBsIKggbCBwIKQgZCCcIKQgnCBsIKgjzBwkIKggJCB4IFgjyB/wHFgj8ByIIzAfrB+wHzAfsBxwIHAjsB/MHHAjzByoItgc1CCsItgcrCLUHuwc4CDUIuwc1CLYHwwc8CDEIwwcxCMIHxQc9CDIIxQcyCMQHxAcyCDMIxAczCMYHyQdACDwIyQc8CMMHuAcsCD4IuAc+CMcHwQcwCDcIwQc3CLkHvwcvCD8Ivwc/CMgHYgcsCDYIYgc2CGEHWwctCDcIWwc3CFwHWQcuCDkIWQc5CFMHVgcvCDoIVgc6CF4HrAdBCDsIrAc7CFoHXgc6CD4IXgc+CF8HUwc5CDEIUwcxCFgHVwc4CD8IVwc/CFAHUQc0CC0IUQctCFsHrQdCCDMIrQczCGAHWgc7CCsIWgcrCGMHXQcwCEEIXQdBCKwHYQc2CEIIYQdCCK0HwQe5B3IHwQdyB3MHygfBB3MHygdzB64HrgdwB8AHrgfAB8oHcAd5B7UHcAe1B8AHtge1B3kHtgd5B2QHuwe2B2QHuwdkB20HbQdmB8gHbQfIB7sHvwfIB2YHvwdmB2wHbAd0B74HbAe+B78HdAd1B8cHdAfHB74HuAfHB3UHuAd1B3gHeAd3B7cHeAe3B7gHywe3B3cHywd3B68Hrwd2B8YHrwfGB8sHxAfGB3YHxAd2B2oHxQfEB2oHxQdqB2sHbwdpB7wHbwe8B70HaQduB8IHaQfCB7wHwwfCB24HwwduB2gHyQfDB2gHyQdoB2UHZwdxB7oHZwe6B7QHcQdyB7kHcQe5B7oHDQdFCEQIDQdECBAHEwdDCEYIEwdGCBIHFQdICEcIFQdHCAwHXwhKCEkIXwhJCGgIFAdMCEsIFAdLCA4HIAdOCE0IIAdNCB0HOQfTBxAIOQcQCDsHYghQCE8IYghPCGsIaghOCFEIaghRCGwIGwdTCFIIGwdSCBoHDAdHCE8IDAdPCCEHZAhWCFUIZAhVCG8IaQhMCFcIaQhXCHAIbwhVCFIIbwhSCGMI0wdPB1EH0wdRBxAIEgdGCFgIEgdYCB4HcAhXCE0IcAhNCGEIcQhZCFAIcQhQCGIIbghUCEoIbghKCF8IEAdECEkIEAdJCBYHZwhICEsIZwhLCGAIcghaCFgIcghYCGUIbQhTCFkIbQhZCHEIbAhRCFoIbAhaCHIIRQhmCFwIRQhcCEQIQwhbCF0IQwhdCEYISAhnCF4ISAheCEcITAhpCGAITAhgCEsITghqCGEITghhCE0IUwhtCGMIUwhjCFIIRwheCGsIRwhrCE8IRghdCGUIRghlCFgIRAhcCGgIRAhoCEkI6QfcB/EH6QfxB94HUwNfCGgIUwNoCOQGNAhRB08HNAhPB0AIAgdiCGsIAgdrCAsHCgdqCGwICgdsCAkHUQNkCG8IUQNvCAMHiwNpCHAIiwNwCAYHAwdvCGMIAwdjCAQHNAhACMkHNAjJB7QHBgdwCGEIBgdhCAcHpAdxCGIIpAdiCAIH7wZuCF8I7wZfCFMD0QVnCGAI0QVgCEsDpQdyCGUIpQdlCAgHBQdtCHEIBQdxCKQHCQdsCHIICQdyCKUHJggaCOIHJgjiB+kH+wchCAYI+wcGCAgIjAfxB9wHjAfcB4gHaweMB4gHaweIB28Hbwe9B8UHbwfFB2sHPQjFB70HPQi9By4ILghZB1UHLghVBz0IAwhVB1kHAwhZB/0HPwcDCP0HPwf9B0MHKQc/B0MHKQdDBy0HLQcXBxMHLQcTBykHQwgTBxcHQwgXB1QIWwhDCFQIWwhUCG4IbgjvBlUDbghVA1sI7wbxBpwD7wacA1UD1AOcA/EG1APxBvcG9wbwBp0D9wadA9QD8Ab0Bp4D8AaeA50DOwclByMHOwcjBzkHDQcjByUHDQclBw8HRQgNBw8HRQgPB1YIZghFCFYIZghWCGQIZAhRA0oDZAhKA2YIRQNKA1EDRQNRA7oD4QZFA7oD4Qa6A9cDSAPhBtcDSAPXA7kDSQNIA7kDSQO5A7gD3wZJA7gD3wa4A1YDRgPfBlYDRgNWA1kDRwNGA1kDRwNZA1cD4wZHA1cD4wZXA/8D4gbjBv8D4gb/A+cD4AbiBucD4AbnA1gD9AbzBp8D9AafA54D8wbyBqAD8wagA58D8gb2BqED8gahA6AD/AOhA/YG/AP2BvkG+Qb4BugD+QboA/wD+Ab1BqID+AaiA+gDAAB0CHMIAABzCAEACQR2CHUICQR1CAoECAR3CHYICAR2CAkEBwR4CHcIBwR3CAgEBgR5CHgIBgR4CAcEFgR6CHMIFgRzCAUEHAR8CHsIHAR7CBsEZgB/CH4IZgB+CD8AGwR7CIAIGwSACBoE1gWNCH0I1gV9CBUEGgSACH4IGgR+CBkEEwSDCIIIEwSCCBQEHQR/CIQIHQSECBgEEgSFCIMIEgSDCBMEGASECIYIGASGCBcEFwSGCHoIFwR6CBYEDwSJCIgIDwSICBAE1QWOCIEI1QWBCA4EDASLCIoIDASKCA0EBAR0CHkIBAR5CAYECwSMCIsICwSLCAwECgR1CIwICgSMCAsEIQCJCIEIIQCBCB4AFASCCI0IFASNCNYFDQSKCI4IDQSOCNUFKQCHCIgIKQCICCQALACFCIcILACHCCkASAB8CH0ISAB9CDUApA2jDZAIpA2QCI8IkwiUCJIIkwiSCJEIpQ2WCJEIpQ2RCKQNlgiXCJMIlgiTCJEImQiaCJcImQiXCJYIpg2ZCJYIpg2WCKUNnAidCJoInAiaCJkIpw2cCJkIpw2ZCKYNnwigCJ0InwidCJwIqA2fCJwIqA2cCKcNogijCKAIogigCJ8IqQ2iCJ8IqQ2fCKgNpQimCKMIpQijCKIIqg2lCKIIqg2iCKkNqAipCKYIqAimCKUIqw2oCKUIqw2lCKoNqwisCKkIqwipCKgIrA2rCKgIrA2oCKsN8A3vDawI8A2sCKsIIg7wDasIIg6rCKwNtAi1CLIItAiyCLEIrw20CLEIrw2xCK4Nsg29CLoIsg26CLENvQi8CLkIvQi5CLoIsw3ACL0Isw29CLINwAi/CLwIwAi8CL0IIw7yDcAIIw7ACLMN8g30Db8I8g2/CMAItQ3FCJAItQ2QCKMNxwjGCJIIxwiSCJQIygjJCMYIygjGCMcItg3ICMUItg3FCLUNzQjMCMkIzQjJCMoItw3LCMgItw3ICLYN9AjzCMwI9AjMCM0IvA31CMsIvA3LCLcN0wjSCM8I0wjPCNAIuQ3RCM4IuQ3OCLgN1gjVCNII1gjSCNMIug3UCNEIug3RCLkN2QjYCNUI2QjVCNYIuw3XCNQIuw3UCLoNyQ3ODbIIyQ2yCLUIJQ7NDb8IJQ6/CPQNzQ3LDbwIzQ28CL8Iyw3eCN0Iyw3dCMoNJA7HDawIJA6sCO8Nxw3FDakIxw2pCKwIxQ3EDaYIxQ2mCKkIxA3DDaMIxA2jCKYIww3CDaAIww2gCKMIwg3BDZ0Iwg2dCKAI1g3ADZcI1g2XCJoI1A3VDZQI1A2UCJMI1Q3TDccI1Q3HCJQIwA3UDZMIwA2TCJcIvg2/Dc0Ivg3NCMoI0w2+DcoI0w3KCMcIwQ3hCOsIwQ3rCNYN0Q3SDdMI0Q3TCNAI0g3QDdYI0g3WCNMI0A29DdkI0A3ZCNYIzw32CO8Izw3vCNEN0AjPCPMI0AjzCPQIuA3OCPUIuA31CLwNvw3uCPYIvw32CM8N+wj3CO8I+wjvCPYI9wj4CPAI9wjwCO8I+Aj5CPEI+AjxCPAI+Qj6CPII+QjyCPEIBQkBCfwIBQn8CAAJAgkDCf4IAgn+CP0IAwkECf8IAwn/CP4IAQkCCf0IAQn9CPwICwkHCQEJCwkBCQUJBwkICQIJBwkCCQEJCAkJCQMJCAkDCQIJCQkKCQQJCQkECQMJEQkNCQcJEQkHCQsJBgkKCRAJBgkQCQwJDQkOCQgJDQkICQcJDgkPCQkJDgkJCQgJDwkQCQoJDwkKCQkJiACEAA0JiAANCREJDAkQCYcADAmHAIMAhACFAA4JhAAOCQ0JhQCGAA8JhQAPCQ4JhgCHABAJhgAQCQ8J3QjeCBYJ3QgWCRUJFwkWCd4IFwneCN8I9w0XCd8I9w3fCPUNEwkSCdoIEwnaCNsIHAkbCeMIHAnjCOQIHgkdCeUIHgnlCOYIGwkaCeIIGwniCOMIHQkcCeQIHQnkCOUIGgkZCeEIGgnhCOIIIwkiCeoIIwnqCOsIJAklCe0IJAntCOwIIgkgCegIIgnoCOoIIQkkCewIIQnsCOkIJQkmCe4IJQnuCO0IIAkhCekIIAnpCOgI+wj2CO4I+wjuCCYJ4QgZCSMJ4QgjCesIAAktCS4JAAkuCQUJBQkuCS8JBQkvCQsJCwkvCTAJCwkwCREJEQkwCakAEQmpAIgAOwk8CTYJOwk2CTUJOAk7CTUJOAk1CTIJOQk3CTEJOQkxCTMJOgk5CTMJOgkzCTQJNwk4CTIJNwkyCTEJLQk2CTwJLQk8CS4JSQlICUAJSQlACUEJSAlDCScJSAknCUAJSglJCUEJSglBCUIJQwlECSgJQwkoCScJRAlFCSkJRAkpCSgJNAkpCUUJNAlFCToJVQlUCTkJVQk5CToJOglFCVoJOglaCVUJUwlWCTsJUwk7CTgJVglXCTwJVgk8CTsJXgldCUgJXglICUkJXQlYCUMJXQlDCUgJXwleCUkJXwlJCUoJWAlZCUQJWAlECUMJUglTCTgJUgk4CTcJ/A1fCUoJ/A1KCfoNWQlaCUUJWQlFCUQJVAlSCTcJVAk3CTkJLgk8CVcJLglXCS8JLwlXCWIJLwliCTAJMAliCdwAMAncAKkAZgllCVQJZglUCVUJZQljCVIJZQlSCVQJYwlkCVMJYwlTCVIJbQluCWgJbQloCVYJaQlqCWQJaQlkCWMJVgloCWIJVgliCVcJbAlrCWUJbAllCWYJbgnqAOMAbgnjAGgJawlpCWMJawljCWUJbwlwCW4JbwluCW0JcAntAOoAcAnqAG4Jgw6CDnMJgw5zCXQJgg6EDnEJgg5xCXMJhA6FDnIJhA5yCXEJggmBCV4JggleCV8JgAl9CVgJgAlYCV0JgQmACV0JgQldCV4Jfgl/CVoJfglaCVkJ/g2CCV8J/g1fCfwNfQl+CVkJfQlZCVgJhQmGCX8JhQl/CX4JhAmFCX4JhAl+CX0JhwmECX0Jhwl9CYAJZglVCVoJZglaCX8JZgl/CYYJZgmGCWwJhg6HDooJhg6KCYkJgw6HDpAJgw6QCXoJXw5nDooJXw6KCXQJjA6UC48JjA6PCYYOnAubC+wLnAvsC+0LJgGkCa0LJgGtC/YFmAmZCZcJmAmXCZYJAQ4ADpkJAQ6ZCZgJTQmXCZkJTQmZCVAJAA77DVAJAA5QCZkJoQmiCa0LoQmtC+oNIwGiCU8JIwFPCckATwmiCaEJTwmhCU4J6g2tC6QJ6g2kCaMJ9gWtC6IJ9gWiCSMBTAmbCekNTAnpDVEJTgmhCZcJTgmXCU0JkgmTCagJkgmoCacJyQm4CbcJyQm3CcoJqQmqCa4JqQmuCa0JpwmoCawJpwmsCasJMwGuCaoJMwGqCS4BrQmuCbIJrQmyCbEJqwmsCbAJqwmwCa8JOAGyCa4JOAGuCTMBsQmyCbYJsQm2CbUJrwmwCbQJrwm0CbMJPQG2CbIJPQGyCTgBxgmdCd8JxgnfCeAJngm5CccJngnHCcYJ5AnjCZIJ5AmSCcAJvQm8CbsJvQm7CboJvgm/CbwJvgm8Cb0JpwnBCcAJpwnACZIJqwnCCcEJqwnBCacJrwnDCcIJrwnCCasJswnECcMJswnDCa8JnQnFCcQJnQnECbMJxgnHCcUJxgnFCZ0Jngm/Cb4Jngm+CbkJtwm4CbwJtwm8Cb8JuAmfCbsJuAm7CbwJpgUpAaYJpgWmCdoN4wm7CZ8J4wmfCeYJlQnLCZgJlQmYCZYJAQ4DDswJAQ7MCZoJmgnMCc0JmgnNCZwJ3gm3Cb8J3gm/CZ4J5w3oDTYO5w02DjUOtQm2Cc8JtQnPCc4JVwHPCbYJVwG2CT0BuQm+CdMJuQnTCdAJ0AnaCccJ0AnHCbkJwwnECdgJwwnYCdcJwAnBCdUJwAnVCdQJ0gnTCb4J0gm+Cb0JwQnCCdYJwQnWCdUJ5AnACdQJ5AnUCeUJxAnFCdkJxAnZCdgJ0QnSCb0J0Qm9CboJ2gnZCcUJ2gnFCccJwgnDCdcJwgnXCdYJuAXrDc8JuAXPCVcB8AniCecJ8AnnCfEJDAoNCukJDArpCeoJnQmzCbQJnQm0Cd8J4AneCZ4J4AmeCcYJugm7CeMJugnjCeQJkgnjCeYJkgnmCZMJugnkCeUJugnlCdEJCwoMCuoJCwrqCewJxwE9Ct0JxwHdCWoBxgbtDusNxgbrDbgF2AnZCf0J2An9CfwJ9gn3CdMJ9gnTCdIJ/gn9CdkJ/gnZCdoJ0AnTCfcJ0An3CfQJ1AnVCfkJ1An5CfgJ1QnWCfoJ1Qn6CfkJ9An+CdoJ9AnaCdAJ/wn1CdEJ/wnRCeUJ1gnXCfsJ1gn7CfoJ5QnUCfgJ5Qn4Cf8J1wnYCfwJ1wn8CfsJ9Qn2CdIJ9QnSCdEJAgoACvUJAgr1Cf8JAAoBCvYJAAr2CfUJBQoDCgAKBQoACgIKAwoECgEKAwoBCgAKAgr/CfgJAgr4CfkJ9gkBCvQJ9gn0CfcJ9AkBCgQK9AkECv4JBAr8Cf0JBAr9Cf4JAwr7CfwJAwr8CQQKBQr6CfsJBQr7CQMKAgr5CfoJAgr6CQUK7AnqCQcK7AkHCgYK6gnpCQgK6gkICgcK4gkPCg4K4gkOCucJ7g7tDesN7g7rDe0ODwoSChQKDwoUChMKEwoUChYKEwoWChUKXgpdChgKXgoYChcKFwoYChoKFwoaChkKGQoaChwKGQocChsKIAohCh4KIAoeCh0KYAphCiEKYAohCiAKJgonCiQKJgokCiMKKQoqCicKKQonCiYKLgovCjAKLgowCjEKNQosCjMKNQozCjQKHwoOCg8KHwoPChMKFQoiCh8KFQofChMKXgpfCiIKXgoiChUKGQooCiUKGQolChcKGworCigKGwooChkK6AkJCgoK6AkKCuEJYgouCjEKYgoxCmMKLAotCjIKLAoyCjMKCwowCi8KCwovCgwK3Ak5Cj4K3Ak+CtsJ9Q72DjcK9Q43CjYK/w73DjgK/w44CmQK7w7wDuwN7w7sDSwOAg/4DhEKAg8RCusOZgpBCjwKZgo8CmUKPwpACjsKPwo7CjoKZwpECkEKZwpBCmYKQgpDCkAKQgpACj8KaApHCkQKaApECmcKRQpGCkMKRQpDCkIK/QHUAUcK/QFHCmgK0gHTAUYK0gFGCkUKAA/3DjwKAA88CkkKQQpKCkkKQQpJCjwKRApLCkoKRApKCkEKRwpMCksKRwpLCkQK1AHaAUwK1AFMCkcK+A71DjYK+A42ChEKOgoQCj4KOgo+Cj8KOQpCCj8KOQo/Cj4KQgo5Cj0KQgo9CkUKxwHSAUUKxwFFCj0KTwpQCi8KTwovCi4KTQpOCi0KTQotCiwKaQpPCi4KaQouCmIKDAovClAKDApQCg0KUgoNClAKUgpQClYKTwpVClYKTwpWClAKaQpqClUKaQpVCk8KagppCk4KagpOClQKTQpTClQKTQpUCk4KawpbClUKawpVCmoKWwpcClYKWwpWClUK6A5XClEK6A5RCucOUgpWClwKUgpcClgKWQpaClQKWQpUClMKFQoWCl0KFQpdCl4KIwokCmEKIwphCmAKFwolCl8KFwpfCl4KLQpiCmMKLQpjCjIK9g7/DmQK9g5kCjcKQApmCmUKQAplCjsKQwpnCmYKQwpmCkAKRgpoCmcKRgpnCkMK0wH9AWgK0wFoCkYKTgppCmIKTgpiCi0KUwpNCnEKUwpxCnAKWgprCmoKWgpqClQKcApvClkKcApZClMKSQpKCmwKSQpsCm0KSgpLCnMKSgpzCmwKAA9JCm0KAA9tCv4OcApxCoAKcAqACn8KNQpxCk0KNQpNCiwKTAraAQgCTAoIAnIKSwpMCnIKSwpyCnMKdgp3CioKdgoqCikKbwoLAu0BbwrtAVkKdAp4CisKdAorChsKbQpsCnsKbQp7CnwKeQp6CjUKeQo1CjQKfwqACo8KfwqPCo4KcwpyCoEKcwqBCoIKfwp+Cm8KfwpvCnAKbApzCoIKbAqCCnsKegqACnEKegpxCjUK/g5tCnwK/g58Cv0OGwocCnUKGwp1CnQKewqCCpEKewqRCooKggqBCpAKggqQCpEKjgqNCn4Kjgp+Cn8K/Q58CosK/Q6LCvQOiAqJCnoKiAp6CnkKgwqHCngKgwp4CnQKdAp1CoQKdAqECoMKfAp7CooKfAqKCosKngqdCo4KngqOCo8KiQqPCoAKiQqACnoKhQqGCncKhQp3CnYKmAqeCo8KmAqPCokKlAqVCoYKlAqGCoUKkAoqAjsCkAo7Ap8KigqRCqAKigqgCpkKkQqQCp8KkQqfCqAKnQqcCo0KnQqNCo4K9A6LCpoK9A6aCvMOlwqYCokKlwqJCogKkgqWCocKkgqHCoMKgwqECpMKgwqTCpIKiwqKCpkKiwqZCpoKnQqeCq0KnQqtCqwKvAq7CqwKvAqsCq0KpwqtCp4KpwqeCpgKowqkCpUKowqVCpQKnwo7AkwCnwpMAq4KmQqgCq8KmQqvCqgKoAqfCq4KoAquCq8KrAqrCpwKrAqcCp0K8w6aCqkK8w6pCvIOpgqnCpgKpgqYCpcKoQqlCpYKoQqWCpIKkgqTCqIKkgqiCqEK9goFC7UC9gq1AqQCmgqZCqgKmgqoCqkKsAq0CqUKsAqlCqEKoQqiCrEKoQqxCrAK5wr2CqQC5wqkApMCqQqoCrcKqQq3CrgKuwq8CssKuwrLCsoKtgq8Cq0KtgqtCqcKkwKCAtgKkwLYCucKsgqzCqQKsgqkCqMKrgpMAl0CrgpdAr0KggJxAskKggLJCtgKqAqvCr4KqAq+CrcKrwquCr0Krwq9Cr4Kuwq6CqsKuwqrCqwK8g6pCrgK8g64CvEOtQq2CqcKtQqnCqYKvQpdAm4CvQpuAswKyQpxAmACyQpgAroKtwq+Cs0KtwrNCsYKvgq9CswKvgrMCs0KygrJCroKygq6CrsK8Q64CscK8Q7HCvwOxArFCrYKxAq2CrUKvwrDCrQKvwq0CrAKsAqxCsAKsArACr8KTwKrCroKTwK6CmACuAq3CsYKuArGCscK2grZCsoK2grKCssKxQrLCrwKxQq8CrYKqwpPAj4Cqwo+ApwKwQrCCrMKwQqzCrIK1AraCssK1ArLCsUKnAo+Ai0CnAotAo0K0ArRCsIK0ArCCsEKzApuAn8CzAp/AtsKjQotAhwCjQocAn4KxgrNCtwKxgrcCtUKzQrMCtsKzQrbCtwK2QrYCskK2QrJCsoK/A7HCtYK/A7WCvsO0wrUCsUK0wrFCsQKzgrSCsMKzgrDCr8KvwrACs8KvwrPCs4KxwrGCtUKxwrVCtYK2grpCugK2groCtkK9wroCukK9wrpCvgK4wrpCtoK4wraCtQKWwrvAfABWwrwAVwK3wrgCtEK3wrRCtAK2wp/ApAC2wqQAuoK1QrcCusK1QrrCuQK3ArbCuoK3ArqCusK6ArnCtgK6ArYCtkK+w7WCuUK+w7lCvoO4grjCtQK4grUCtMK3QrhCtIK3QrSCs4KzgrPCt4KzgreCt0KAQJrCloKAQJaCu4B1grVCuQK1grkCuUK6gqQAqEC6gqhAvkK5ArrCvoK5Ar6CvMK6wrqCvkK6wr5CvoK9wr2CucK9wrnCugK+g7lCvQK+g70CvkO8QryCuMK8QrjCuIK7ArwCuEK7ArhCt0K3QreCu0K3QrtCuwK5QrkCvMK5QrzCvQKBgv3CvgKBgv4CgcL8gr4CukK8grpCuMK6A7BBusB6A7rAVcK7grvCuAK7grgCt8K+wr/CvAK+wrwCuwK7ArtCvwK7Ar8CvsK9ArzCgIL9AoCCwMLAQsHC/gKAQv4CvIK/Qr+Cu8K/QrvCu4K+QqhArIC+QqyAggL8wr6CgkL8woJCwIL+gr5CggL+goICwkLBgsFC/YKBgv2CvcK+Q70CgML+Q4DCwQPAAsBC/IKAAvyCvEKDwsQCwELDwsBCwALFQsGCwcLFQsHCxYLBQsUC8YCBQvGArUCCgsOC/8KCgv/CvsK+wr8CgsL+woLCwoLBAsTCwsLBAsLC/wKEAsWCwcLEAsHCwELDAsNC/4KDAv+Cv0KCAuyAsMCCAvDAhcLAgsJCxgLAgsYCxELCQsICxcLCQsXCxgLBgsVCxQLBgsUCwULBA8DCxILBA8SCwMPEgsDCwILEgsCCxELAw8KCwsLAw8LCxMLDwsOCwoLDwsKCxALhQ6RDnsJhQ57CXIJJQskC1EKJQtRClcKGgvyCfMJGgvzCSYLBgoHCisLBgorCyoLCQodCh4KCQoeCgoKKwsHCggKKwsICiMLJws3CzkLJws5CygLNAszC6gLNAuoC6cLOws8CzoLOws6CzgLPQs+CzwLPQs8CzsLPwtACz4LPws+Cz0LQQtCC0ALQQtACz8LQwtEC0ILQwtCC0ELSAtJC0cLSAtHC0YLSgtLC0kLSgtJC0gLTAtNC0sLTAtLC0oLTgtPC00LTgtNC0wLUAtRC08LUAtPC04LMwsyC6kLMwupC6gL/wv+C1UL/wtVC1YLVgtVC1gLVgtYC1kLWQtYC1sLWQtbC1wLXAtbC14LXAteC2ALXwthC10LXwtdCyoMTAtTC1QLTAtUC04LWAsOAxIDWAsSA1sLNQs0C6cLNQunC6YLegl5CYIOegmCDoMOOAtHC0kLOAtJCzsLOwtJC0sLOwtLCz0LPQtLC00LPQtNCz8LPwtNC08LPwtPC0ELQQtPC1ELQQtRC0MLPAs+C2ULPAtlC2QLRAtFC2kLRAtpC2gLQgtEC2gLQgtoC2cLQAtCC2cLQAtnC2YLPgtAC2YLPgtmC2ULZAtlC2sLZAtrC2oLaAtpC28LaAtvC24LZQtmC2wLZQtsC2sLZgtnC20LZgttC2wLZwtoC24LZwtuC20LagtrC3ELagtxC3ALbgtvC3ULbgt1C3QLawtsC3ILawtyC3ELbAttC3MLbAtzC3ILbQtuC3QLbQt0C3MLcAtxC3cLcAt3C3YLdAt1C3sLdAt7C3oLcQtyC3gLcQt4C3cLcgtzC3kLcgt5C3gLcwt0C3oLcwt6C3kLdgt3C30Ldgt9C3wLegt7C4ELeguBC4ALdwt4C34Ldwt+C30LeAt5C38LeAt/C34LeQt6C4ALeQuAC38LfAt9C4MLfAuDC4ILgAuBC4cLgAuHC4YLfQt+C4QLfQuEC4MLfgt/C4ULfguFC4QLfwuAC4YLfwuGC4ULFwwYDEADFwxAAz8DGAwkDEEDGAxBA0ADJAwjDEIDJAxCA0EDIwwlDEMDIwxDA0ID6ws1DAgP6wsID4sLNQwaDAcPNQwHDwgP6QvqC4oL6QuKCwUPDwznC4wLDwyMCwYP6gvrC4sL6guLC4oL5wvoC40L5wuNC4wLiA6RC5ALiA6QC4kOiQ6QC5MLiQ6TC4oO8Qv8C/QL8Qv0C/MLkg4FDpELkg6RC4gOzwvQC9YLzwvWC9ULig6TC5QLig6UC4wOmgucC+0LmgvtC/AL8wuaC/AL8wvwC/EL1gvQC9EL1gvRC9cLjQ6oC6kLjQ6pC44OPAtkC58LPAufCzoLagugC58LagufC2QLcAuhC6ALcAugC2oLdguiC6ELdguhC3ALfAujC6ILfAuiC3YLggukC6MLggujC3wLYQmwC68LYQmvC1sJ9g34DR4J9g0eCeYIEwk+CbELEwmxCxIJBg74DR8JBg4fCbILBg76DUoJBg5KCUIJswu0C7ELswuxCz4Jrwu0C7MLrwuzC1sJGQkpCTQJGQk0CSMJHAlACScJHAknCRsJ+wgACfwI+wj8CPcIHglCCUEJHglBCR0JJAk1CTYJJAk2CSUJ+Aj9CP4I+Aj+CPkIIAkxCTIJIAkyCSEJGgkoCSkJGgkpCRkJ9wj8CP0I9wj9CPgIHQlBCUAJHQlACRwJJQk2CS0JJQktCSYJIQkyCTUJIQk1CSQJIwk0CTMJIwkzCSIJAAn7CCYJAAkmCS0JGwknCSgJGwkoCRoJIgkzCTEJIgkxCSAJ+Qj+CP8I+Qj/CPoIMgu5C7oLMgu6C6kLjg6pC7oLjg66C48OWwsSAxcDWwsXA14LKAvAC8ELKAvBCycLvAvDC8QLvAvEC74LwgvEC8MLwgvDC7sLpQu/C74LpQu+C8QLpQvEC8ILpQvCCzYLVwvFC8YLVwvGC1oLYwtfCyoMYwsqDCsMYAtjCysMYAsrDFwLxQvIC8cLxQvHC8YLAgzCC7sLAgy7CwEMAgzFC1cLAgxXCwMMvQumC6cLvQunCzALJwwmDFILJwxSC8kLUwvKC8sLUwvLC1QLBwxSC0YLBwxGCwkMBQw4CzoLBQw6CwQMCAzJC1ILCAxSCwcMBQy5CzILBQwyCwYMCQxGC0cLCQxHCwYMAAwEDDoLAAw6C58L5gsPDAYP5gsGD4kLlgvmC4kLlguJC44LBA6IC5ELBA6RCwUOGgywA+AGGgzgBgcP6AvpCwUP6AsFD40LuQuPC5ILuQuSC7oL4wvkCwsP4wsLDw4PCgwADJ8LCgyfC6ALtg4cDI0Dtg6NA4wGtA+zDyEMtA8hDDAMtQ+0DzAMtQ8wDNMLsw6jC6QLsw6kC7QOsg6iC6MLsg6jC7MOsQ6hC6ILsQ6iC7IOtw6gC6ELtw6hC7EOLAwvDKQLLAykC4IL1gvXC90L1gvdC9wLIAybA6IDIAyiAx8M1QvWC9wL1QvcC9sL2AvZC98L2AvfC94LDAzVC9sLDAzbCw0M1wvYC94L1wveC90LGg8UD+ELGg/hCw4MFw8WD+QLFw/kC+MLGA8XD+MLGA/jC+ILGw/1BqkDGw+pAxsMFA8YD+ILFA/iC+ELFg8ZD+ULFg/lC+QLCw8KD+sLCw/rC+oLEA8MD+cLEA/nCw8MDg8LD+oLDg/qC+kLDw8OD+kLDw/pC+gLEQ/rBrADEQ+wAxoMDA8PD+gLDA/oC+cLIgwdDFoDIgxaA1sD7gvtC+wL7gvsC50LeQnyC/YLeQn2C3cJ7wt6CZAJ7wuQCZEJ7wvyC3kJ7wt5CXoJOAzsC5sLOAybCzYM1wvRC9IL1wvSC9gL2AvSC9ML2AvTC9kLkA5jBvsAkA77AHwJ9gv3C3gJ9gt4CXcJkQ6QDnwJkQ58CXsJuQ+2D/ILuQ/yC+8LuQ/vC5EJuQ+RCboP0wswDDQM0ws0DNkL/Qv8C/EL/QvxC/oL+gvxC/AL+gvwC/sLtg+3D/YLtg/2C/ILOQs3C/4LOQv+C/8LMAwhDCAMMAwgDDQMxQsCDAEMxQsBDMgLwgsCDAMMwgsDDDYLNAsHDAkMNAsJDDMLuQsFDAQMuQsEDDELNQsIDAcMNQsHDDQLOAsFDAYMOAsGDEcLMwsJDAYMMwsGDDILngsxCwQMngsEDAAMzQueCwAMzQsADAoMsA4KDKALsA6gC7cO1AsMDA0M1AsNDNoLFQ8aDw4MFQ8ODOALDQ8QDw8MDQ8PDOYL+gv7CxEM+gsRDBIM+gsSDBMM+gsTDP0LIQyUA5sDIQybAyAM+wvuCxQM+wsUDBEMvQ+aB94DvQ/eAxUMMQw3DCMMMQwjDCQMWgMdDB4MWgMeDFgDvw8LDM4Lvw/OC8APLgw6DBYMLgwWDJ0LaglvCW0JagltCWQJFQzeA74DFQy+A/kLNAwgDB8MNAwfDDMMnQsWDBQMnQsUDO4LOQwxDCQMOQwkDBgMEg8RDxoMEg8aDDUM+wvwC+0L+wvtC+4LGQwiDFsDGQxbA9wDLAw5DBgMLAwYDBcMHA8bDxsMHA8bDDIMPwONAxwMPwMcDBcMNwwtDCUMNwwlDCMMLgw4DB0MLgwdDCIMtw8UDBYMtw8WDLwPUwlkCW0JUwltCVYJ6QnnDlEK6QlRCggKJAsjCwgKJAsIClEKLAslC9QCLAvUAt0CvAvACygLvAsoC8MLwwsoCzkLwws5C7sL/wsBDLsL/wu7CzkLAQz/C1YLAQxWC8gLWQvHC8gLWQvIC1YLVQsKAw4DVQsOA1gL/gvGAwoD/gsKA1ULxgP+CzcLxgM3CwcDBwM3CycLBwMnC+sCwQvcAusCwQvrAicLJw6TDrcLJw63C8wOwQ7ADr4LwQ6+C78LwA6/DrwLwA68C74Lvw6+DsALvw7AC7wLvg69DsELvg7BC8ALmgmcCekNmgnpDZsJKQwoDCYMKQwmDCcMRgtSCyYMRgsmDEgLSAsmDCgMSAsoDEoLxgsqDF0LxgtdC1oLxwsrDCoMxwsqDMYLXAsrDMcLXAvHC1kLKQzKC1MLKQxTCygMSgsoDFMLSgtTC0wL2guZC5gL2guYC9QLEw8VD+ALEw/gC5cLDgzhCwwPDgwMDxAP+Qv4C2cJ+QtnCRUM+At4CfcL+Av3C2cJFwwcDC8MFwwvDCwMHQw4DDYMHQw2DB4MhAuFCzcMhAs3DDEMIgwZDDoMIgw6DC4M2Qs0DDMM2QszDN8LgwuECzEMgwsxDDkMCg8SDzUMCg81DOsLgguDCzkMggs5DCwMGQ8cDzIMGQ8yDOULhQuGCy0MhQstDDcMnQvsCzgMnQs4DC4MvQ/BDzoMvQ86DBkMwQ+8DxYMwQ8WDDoMlRCUEDwMlRA8DDsMlxCWEKEIlxChCJ4ImBCXEJ4ImBCeCJsImRCYEJsImRCbCJgImhCZEJgImhCYCJUImxCUEJAImxCQCMUInRCcENQInRDUCNcIoBCfEFAMoBBQDFQMnBChENEInBDRCNQIrhCeEMQIrhDECPMNoRCfEM4IoRDOCNEIpBCjEMEIpBDBCL4IoBClEMsIoBDLCPUIphCkEL4IphC+CLsIpRCnEMgIpRDICMsIpxCbEMUIpxDFCMgIqhCpELMIqhCzCLAIrxCiEK0IrxCtCPENrBCrEKoIrBCqCKcIlRCaEJUIlRCVCI8IrRCsEKcIrRCnCKQIlhCtEKQIlhCkCKEIYwxkDEoMYwxKDEkMYAxhDEcMYAxHDEYMWwxcDEIMWwxCDEEMVQxXDD0MVQw9DDsMaQxoDE4MaQxODE8MZAxlDEsMZAxLDEoMXAxdDEMMXAxDDEIMVwxYDD4MVww+DD0MVAxQDGoMVAxqDG4MbgxpDE8MbgxPDFQMCw5mDEwMCw5MDAkOXQxeDEQMXQxEDEMMWAxZDD8MWAw/DD4MawxqDFAMawxQDFEMCg5fDEUMCg5FDAgOWQxaDEAMWQxADD8MbAxrDFEMbAxRDFIMZwxWDDwMZww8DE0MWgxbDEEMWgxBDEAMOww8DFYMOwxWDFUMbQxsDFIMbQxSDFMMaAxnDE0MaAxNDE4MggyBDGcMggxnDGgMfQx+DGQMfQxkDGMMegx7DGEMegxhDGAMdQx2DFwMdQxcDFsMbwxxDFcMbwxXDFUMgwyCDGgMgwxoDGkMfgx/DGUMfgxlDGQMdgx3DF0MdgxdDFwMcQxyDFgMcQxYDFcMbgxqDIQMbgyEDIgMiAyDDGkMiAxpDG4MDQ6ADGYMDQ5mDAsOdwx4DF4MdwxeDF0McgxzDFkMcgxZDFgMhQyEDGoMhQxqDGsMDA55DF8MDA5fDAoOcwx0DFoMcwxaDFkMhgyFDGsMhgxrDGwMgQxwDFYMgQxWDGcMdAx1DFsMdAxbDFoMVQxWDHAMVQxwDG8MhwyGDGwMhwxsDG0MoAyfDIUMoAyFDIYMmwyKDHAMmwxwDIEMjgyPDHUMjgx1DHQMbwxwDIoMbwyKDIkMoQygDIYMoQyGDIcMnAybDIEMnAyBDIIMlwyYDH4Mlwx+DH0MlAyVDHsMlAx7DHoMjwyQDHYMjwx2DHUMiQyLDHEMiQxxDG8MnQycDIIMnQyCDIMMmAyZDH8MmAx/DH4MkAyRDHcMkAx3DHYMiwyMDHIMiwxyDHEMiAyEDJ4MiAyeDKIMogydDIMMogyDDIgMDw6aDIAMDw6ADA0OkQySDHgMkQx4DHcMjAyNDHMMjAxzDHIMnwyeDIQMnwyEDIUMDg6TDHkMDg55DAwOjQyODHQMjQx0DHMMowylDIsMowyLDIkMtwy2DJwMtwycDJ0MsgyzDJkMsgyZDJgMqgyrDJEMqgyRDJAMpQymDIwMpQyMDIsMogyeDLgMogy4DLwMvAy3DJ0MvAydDKIMEQ60DJoMEQ6aDA8OqwysDJIMqwySDJEMpgynDI0MpgyNDIwMuQy4DJ4MuQyeDJ8MEA6tDJMMEA6TDA4OpwyoDI4MpwyODI0Mugy5DJ8MugyfDKAMtQykDIoMtQyKDJsMqAypDI8MqAyPDI4MiQyKDKQMiQykDKMMuwy6DKAMuwygDKEMtgy1DJsMtgybDJwMsQyyDJgMsQyYDJcMrgyvDJUMrgyVDJQMqQyqDJAMqQyQDI8MowykDL4Mowy+DL0M1QzUDLoM1Qy6DLsM0AzPDLUM0Ay1DLYMywzMDLIMywyyDLEMyAzJDK8MyAyvDK4MwwzEDKoMwwyqDKkMvQy/DKUMvQylDKMM0QzQDLYM0Qy2DLcMzAzNDLMMzAyzDLIMxAzFDKsMxAyrDKoMvwzADKYMvwymDKUMvAy4DNIMvAzSDNYM1gzRDLcM1gy3DLwMEw7ODLQMEw60DBEOxQzGDKwMxQysDKsMwAzBDKcMwAynDKYM0wzSDLgM0wy4DLkMEg7HDK0MEg6tDBAOwQzCDKgMwQyoDKcM1AzTDLkM1Ay5DLoMzwy+DKQMzwykDLUMwgzDDKkMwgypDKgM2wzcDMIM2wzCDMEMwgzcDOgMwgzoDMMMwwzoDN0MwwzdDMQMxQzeDOUMxQzlDMYM7wzuDNQM7wzUDNUMEg4UDuAMEg7gDMcMyAzhDOIMyAziDMkMywzkDN8MywzfDMwM1wzZDL8M1wy/DL0MzAzfDOYMzAzmDM0MzwzQDOkMzwzpDOoM3QzeDMUM3QzFDMQM1AzuDNgM1AzYDNMM1gzSDOwM1gzsDPAM0wzYDOwM0wzsDNIMFQ7nDM4MFQ7ODBMO1gzwDNoM1gzaDNEM0QzaDOkM0QzpDNAMzwzqDO0MzwztDL4M1wy9DL4M1wy+DO0MvwzZDOsMvwzrDMAMwAzrDNsMwAzbDMEMxwzgDOEMxwzhDMgMrgytDMcMrgzHDMgMlAyTDK0MlAytDK4MkwyUDHoMkwx6DHkM2wzrDAUN2wwFDfUM8AzsDAYN8AwGDQoN2gzwDAoN2gwKDfQMFQ7mDAANFQ4ADRcO3wzkDP4M3wz+DPkM6gzpDAMN6gwDDQQN5QzeDPgM5Qz4DP8M2QzXDPEM2QzxDPMM6QzaDPQM6Qz0DAMNFA7lDP8MFA7/DBYO3AzbDPUM3Az1DPYM6wzZDPMM6wzzDAUN7QzqDAQN7QwEDQcN2AzuDAgN2AwIDfIM4gzhDPsM4gz7DPwM6AzcDPYM6Az2DAIN7gzvDAkN7gwJDQgN7AzYDPIM7AzyDAYN5gzfDPkM5gz5DAAN3QzoDAIN3QwCDfcM1wztDAcN1wwHDfEM4QzgDPoM4Qz6DPsM3gzdDPcM3gz3DPgMFg7/DBkNFg4ZDRgO9gz1DA8N9gwPDRANBA0DDR0NBA0dDR4NCA0JDSMNCA0jDSIN8gwIDSIN8gwiDQwN/Az7DBUN/AwVDRYNAg32DBANAg0QDRwN8QwHDSEN8QwhDQsNBg3yDAwNBg0MDSANAA35DBMNAA0TDRoN9wwCDRwN9wwcDRENCg0GDSANCg0gDSQN9AwKDSQN9AwkDQ4N+wz6DBQN+wwUDRUN+Az3DBEN+AwRDRINBQ3zDA0NBQ0NDR8NAw30DA4NAw0ODR0NFw4ADRoNFw4aDRkO+Qz+DBgN+QwYDRMN/wz4DBIN/wwSDRkN8wzxDAsN8wwLDQ0N9QwFDR8N9QwfDQ8NBw0EDR4NBw0eDSENDA0iDTwNDA08DSYNFg0VDS8NFg0vDTANHA0QDSoNHA0qDTYNCw0hDTsNCw07DSUNIA0MDSYNIA0mDToNGg0TDS0NGg0tDTQNEQ0cDTYNEQ02DSsNJA0gDToNJA06DT4NDg0kDT4NDg0+DSgNFQ0UDS4NFQ0uDS8NEg0RDSsNEg0rDSwNHw0NDScNHw0nDTkNHQ0ODSgNHQ0oDTcNGQ4aDTQNGQ40DRsOEw0YDTINEw0yDS0NGQ0SDSwNGQ0sDTMNDQ0LDSUNDQ0lDScNDw0fDTkNDw05DSkNIQ0eDTgNIQ04DTsNGA4ZDTMNGA4zDRoOEA0PDSkNEA0pDSoNHg0dDTcNHg03DTgNIg0jDT0NIg09DTwNzQ4/DWINzQ5iDWMNUg1eDUMNUg1DDU8NWg0eDtMOWg3TDkcN0g7RDhwO0g4cDh0OXw1gDUENXw1BDUINHQ5YDUkNHQ5JDdIOQg3ODmQNQg1kDV8NPw1ADWENPw1hDWINSA1LDVYNSA1WDVkN0Q5GDVsN0Q5bDRwO1g7UDh8O1g4fDiEORQ1NDVQNRQ1UDVwNRw1IDVkNRw1ZDVoNzg5EDV0Nzg5dDWQNTQ1MDVUNTQ1VDVQNZg1bDUYNZg1GDdAOUA1FDVwNUA1cDVENTw3NDmMNTw1jDVINIQ5WDUsNIQ5LDdYO0A7PDmUN0A5lDWYNUQ1dDUQNUQ1EDVANTA3VDiAOTA0gDlUNUw1XDUoNUw1KDU4NXg1lDc8OXg3PDkMNHg5TDU4NHg5ODdMOQA1BDWANQA1gDWEN1Q5KDVcN1Q5XDSAOIQ4fDicNIQ4nDSUNMw0sDWUNMw1lDV4NZA1dDTQNZA00DS0NNw0oDR4ONw0eDloNHw5YDTkNHw45DScNGw40DV0NGw5dDVENZg1lDSwNZg0sDSsNXw1kDS0NXw0tDTINKA0+DVMNKA1TDR4OPg06DVcNPg1XDVMNUg1jDS4NUg0uDRoOKw02DVsNKw1bDWYNYw1iDS8NYw0vDS4NIA5XDToNIA46DSYNJQ07DVYNJQ1WDSEOMg0xDWANMg1gDV8NHA5bDTYNHA42DSoNYg1hDTANYg0wDS8NVQ0gDiYNVQ0mDTwNYAmvC7ALYAmwC4MJiw6PDroLiw66C5ILjwu5CzELjwsxC8wLSwm0C68LSwmvC2AJtAtLCbILtAuyC7ELsQuyCx8JsQsfCRIJ5wjaCBIJ5wgSCR8Jzg3GDa8Izg2vCLIIrgixCLIIrgiyCK8IrQ2uDbEIrQ2xCK4IqhCiEEUMqhBFDEYMRgxFDF8MRgxfDGAMYAxfDHkMYAx5DHoMZw3LC8oLZw3KC2gNaA3KCykMaA0pDGkNaQ0pDCcMaQ0nDGoNag0nDMkLag3JC2sNbA0DDFcLbA1XC2sNbA0IDDULbA01C20Nbg2lCzYLbg02C20Nbg2mC70Lbg29C28Nwg7BDr8Lwg6/C28NJgGmBdoNJgHaDaQJ2w2jCaQJ2w2kCdoNcg0GCioLcg0qC3EN6Q7sCQYK6Q4GCnINdA0wCgsKdA0LCnMNdQ0xCjAKdQ0wCnQNdg1jCjEKdg0xCnUNdg1hCiQKdg0kCncNeA0zCjIKeA0yCncNeQ00CjMKeQ0zCngNeg15CjQKeg00CnkNeg13CoYKeg2GCnsNfA2XCogKfA2ICnsNfQ2mCpcKfQ2XCnwNfQ2kCrMKfQ2zCn4Nfg2zCsIKfg3CCn8NgA3TCsQKgA3ECn8NgQ3iCtMKgQ3TCoANgQ3gCu8KgQ3vCoINgg3vCv4Kgg3+CoMNgw3+Cg0Lgw0NC4QNhQ0OCw8LhQ0PC4QNhQ0MC/0KhQ39CoYNhg39Cu4Khg3uCocNiA3hCvAKiA3wCocNiA3fCtAKiA3QCokNig3DCtIKig3SCokNiw20CsMKiw3DCooNiw2yCqMKiw2jCowNjA2jCpQKjA2UCo0Njg2HCpYKjg2WCo0Njw14CocKjw2HCo4Njw12CikKjw0pCpANkQ0oCisKkQ0rCpANkg0lCigKkg0oCpENkw1fCiUKkw0lCpINkw1gCiAKkw0gCpQNlQ0fCiIKlQ0iCpQNlQ0dCgkKlQ0JCpYN6g7oCfIJ6g7yCZcNlw3yCRoLlw0aC5gNlQmjCdsNlQnbDdgNlQnYDd4NlQneDcsJYgtnDWgNYgtoDWELYQtoDWkNYQtpDV0LXQtpDWoNXQtqDVoLWgtqDWsNWgtrDVcLCAxsDWsNCAxrDckLAwxsDW0NAwxtDTYLpgtuDW0NpgttDTULpQtuDW8NpQtvDb8LlAmTCeYJlAnmCcgJJg4DDssJJg7LCd4NJg7cDcwJJg7MCQMO8wlyDXEN8wlxDSYL4QnpDnIN4QlyDfMJHgp0DXMNHgpzDQoKIQp1DXQNIQp0DR4KYQp2DXUNYQp1DSEKYwp2DXcNYwp3DTIKJwp4DXcNJwp3DSQKKgp5DXgNKgp4DScKdwp6DXkNdwp5DSoKeQp6DXsNeQp7DYgKlQp8DXsNlQp7DYYKpAp9DXwNpAp8DZUKpgp9DX4Npgp+DbUKtQp+DX8NtQp/DcQK0QqADX8N0Qp/DcIK4AqBDYAN4AqADdEK4gqBDYIN4gqCDfEK8QqCDYMN8QqDDQALAAuDDYQNAAuEDQ8LDAuFDYQNDAuEDQ0LDguFDYYNDguGDf8K/wqGDYcN/wqHDfAK3wqIDYcN3wqHDe4K4QqIDYkN4QqJDdIKwQqKDYkNwQqJDdAKsgqLDYoNsgqKDcEKtAqLDYwNtAqMDaUKpQqMDY0NpQqNDZYKhQqODY0NhQqNDZQKdgqPDY4NdgqODYUKeAqPDZANeAqQDSsKJgqRDZANJgqQDSkKIwqSDZENIwqRDSYKYAqTDZINYAqSDSMKXwqTDZQNXwqUDSIKHQqVDZQNHQqUDSAKHwqVDZYNHwqWDQ4K5wnqDpcN5wmXDfEJ8QmXDZgN8QmYDRkL3Q3NCcwJ3Q3MCdwNpA6ZDZoNpA6aDaMOow6aDZsNow6bDaIOog6bDZwNog6cDaEOoA6dDZ4NoA6eDZ8Onw6eDZ8Nnw6fDaoLqgufDaANqgugDdcO1w6gDaEN1w6hDaUOpQ6hDaINpQ6iDdgOkQiSCKMNkQijDaQNlQilDaQNlQikDY8ImAimDaUNmAilDZUImwinDaYNmwimDZgIngioDacNnginDZsIoQipDagNoQioDZ4IpAiqDakNpAipDaEIpwirDaoNpwiqDaQIqgisDasNqgirDacI8Q0iDqwN8Q2sDaoIswivDa4NswiuDbAIvgiyDbENvgixDbsIwQizDbINwQiyDb4I8w0jDrMN8w2zDcEIxgi1DaMNxgijDZIIyQi2DbUNyQi1DcYIzAi3DbYNzAi2DckI8wi8DbcN8wi3DcwI0gi5DbgN0gi4Dc8I1Qi6DbkN1Qi5DdII2Ai7DboN2Ai6DdUIzwi4DbwNzwi8DfMIrQiwCK4NrQiuDa0N6QjsCNMN6QjTDdUN4gjhCMEN4gjBDcIN3wjeCMsN3wjLDc0N2wjaCM4N2wjODckN6wjqCMAN6wjADdYN8AjxCNAN8AjQDdIN8QjyCL0N8Qi9DdANnQjBDdYNnQjWDZoI5AjjCMMN5AjDDcQNzQi/Dc8NzQjPDfQI5QjkCMQN5QjEDcUN2gjnCMYN2gjGDc4N9g3mCMcN9g3HDSQO7wjwCNIN7wjSDdEN6gjoCNQN6gjUDcAN6AjpCNUN6AjVDdQN9AjPDdEN9AjRDdAI7QjuCL8N7Qi/Db4N4wjiCMIN4wjCDcMNvAjLDcoNvAjKDbkI7AjtCL4N7Ai+DdMN9Q3fCM0N9Q3NDSUO5gjlCMUN5gjFDccNrgivCO8NrgjvDfAN2Q2cCc0J2Q3NCd0N6Q2cCdkN6Q3ZDS0O4Q3iDd8N4Q3fDeANBw79DVwJBw5cCT0JLAkrCeQNLAnkDeMN+Q0HDj0J+Q09CbULLAlPCU4JLAlOCSsJygndDdwNygncDckJpAAsCeMNpADjDa8FpADJAE8JpABPCSwJ4g35DbUL4g21C98Nygm3Cd4JygneCaAJyA5wDpQOyA6UDssOog12CfQAog30AGwFoQ11CXYJoQ12CaINoA0bC3UJoA11CaENGwugDZ8NGwufDRwLtAksDuwNtAnsDd8JKQ7gCd8JKQ7fCewNKg6gCd4JKg7eCSsOsAm1Cc4JsAnOCbQJrAmxCbUJrAm1CbAJqAmtCbEJqAmxCawJrQmoCZMJrQmTCakJkwmUCaUJkwmlCakJowmVCZYJowmWCeoN8AnxCRkL8AkZC+8JqQmlCaYJqQmmCaoJKQEuAaoJKQGqCaYJrQ2uCPANrQ3wDSIOtA3DCPINtA3yDSMOwwjCCPQNwwj0DfINzA0lDvQNzA30DcIIxg0kDu8Nxg3vDa8IGAn3DfUNGAn1DeAIYAn8DfoNYAn6DUsJgwn+DfwNgwn8DWAJmgmbCQAOmgkADgEOmwlMCfsNmwn7DQAOHAufDZ4NHAueDR0LUQnpDS0OUQktDjQOmAnLCQMOmAkDDgEOiw6SCwUOiw4FDpIO5wgfCfgN5wj4DfYNQgkeCfgNQgn4DQYOsgtLCfoNsgv6DQYOlQ7IDuINlQ7iDeENjwsEDgUOjwsFDpILFwmUDnAOFwlwDhYJoxCuEPMNoxDzDcEIqxCvEPENqxDxDaoIZQwLDgkOZQwJDksMXgwKDggOXgwIDkQMfwwNDgsOfwwLDmUMeAwMDgoOeAwKDl4MmQwPDg0OmQwNDn8MkgwODgwOkgwMDngMswwRDg8OswwPDpkMrAwQDg4OrAwODpIMzQwTDhEOzQwRDrMMxgwSDhAOxgwQDqwMxgzlDBQOxgwUDhIO5gwVDhMO5gwTDs0M5wwVDhcO5wwXDgEN4AwUDhYO4AwWDvoM+gwWDhgO+gwYDhQNAQ0XDhkOAQ0ZDhsNGw0ZDhsOGw0bDjUNFA0YDhoOFA0aDi4NVA1VDTwNVA08DT0NWg1ZDTgNWg04DTcNHQ4cDioNHQ4qDSkNGg4zDV4NGg5eDVINYQ1gDTENYQ0xDTANXA1UDT0NXA09DTUNUQ1cDTUNUQ01DRsOHQueDZ0NHQudDR4LrQitDSIOrQgiDvENxAi0DSMOxAgjDvMN5wj2DSQO5wgkDsYN4Aj1DSUO4AglDswNdA4/DhIGdA4SBkMGeQ5wDsgOeQ7IDpUOAg6fCbgJAg64CckJ6g2WCZcJ6g2XCaEJnwkCDsgJnwnICeYJ7Q0sDrQJ7Q20Cc4JXA6ZDaQOXA6kDuEOKg4tDtkNKg7ZDaAJzgnPCesNzgnrDe0NJQssCykLJQspCyQLLQ4qDu4NLQ7uDTQOLQsjCyQLLQskCykLIwstC6wLIwusCysLqwsqCysLqwsrC6wLpQnbDdoNpQnaDaYJlAnYDdsNlAnbDaUJ2A2UCcgJ2A3ICd4NAg4mDt4NAg7eDcgJJg4CDskJJg7JCdwNKglMCVEJKglRCT8JoAnZDd0NoAndDcoJcA1xDSoLcA0qC6sLcQ1wDTAOcQ0wDiYLMQ4aCyYLMQ4mCzAOMg6YDRoLMg4aCzEOmA0yDjMOmA0zDhkLGQszDp4OGQueDu8JNA7uDegNNA7oDecN2g7ZDq4L2g6uCy8ONA7nDT8JNA4/CVEJtwsECQoJtwsKCf0NnA0iCx4LnA0eC50NIgucDZsNIgubDSELzA63C/0NzA79DQcOIQubDZoNIQuaDR8LHwuaDZkNHwuZDSALyw7MDgcOyw4HDvkNUQ48Dm0OUQ5tDmwOmQ1cDl0OmQ1dDiALWg5dDlwOWg5cDlkOWQ5WDlcOWQ5XDloOVg5TDlQOVg5UDlcOUQ5UDlMOUQ5TDlAOOg48DlEOOg5RDlAOwg5vDb0Lwg69C8MOeg5JDhsGeg4bBlEGgwCvBeMNgwDjDQwJDAnjDeQNDAnkDQYJeA49Dj4OeA4+Dm4OnQ5cCQYJnQ4GCeQNdQ50DkkOdQ5JDkgObg4+DkUObg5FDnIOdw5xDkYOdw5GDkwOcw51DkgOcw5IDkcOcQ5zDkcOcQ5HDkYOdg5LDkoOdg5KDnIOwQu9DpgGwQuYBtwCdg53DkwOdg5MDksOSA5JDnoOSA56DnsORw5IDnsORw57DnwO3A46DlAO3A5QDt0OVA5RDmwOVA5sDmsO3Q5QDlMO3Q5TDt4O3g5TDlYO3g5WDt8Omw49CVwJmw5cCZ0OPQmbDpkOPQmZDrUL3w5WDlkO3w5ZDuAO4A5ZDlwO4A5cDuEOaA6NCYwJaA6MCWkOaQ6MCYsJaQ6LCWIOgQlbDocJgQmHCYAJgglYDlsOgglbDoEJ/g1VDlgO/g1YDoIJVQ7+DYMJVQ6DCVIOUg6DCbALUg6wC08OTw6wC2EJTw5hCeYNag7/DY0Jag6NCWgOfAn7ADAGfAkwBmAOewl8CWAOewlgDmEOcQlyCWMOcQljDl4OdAlzCWQOdAlkDl8OcwlxCV4OcwleDmQOcgl7CWEOcglhDmMOiwmICWUOiwllDmIOiAmJCWYOiAlmDmUOiQmKCWcOiQlnDmYO/w1qDmsO/w1rDo4JjglrDmwOjglsDrgLuAtsDm0OuAttDi8LFQkWCXAOFQlwDnkOPA47Dm8OPA5vDm0OTQ54Dm4OTQ5uDk4OQA4/DnQOQA50DnUOTg5uDnIOTg5yDkoOQw5CDnEOQw5xDncOQQ5ADnUOQQ51DnMOQg5BDnMOQg5zDnEORA52DnIORA5yDkUORA5DDncORA53DnYORg5HDnwORg58Dn0Olw7fDbULlw61C5kOlg7gDd8Nlg7fDZcO1w3gDZYO1w2WDjUO1w01DjYO1w02DjgOeA4uDjcOeA43Dj0OTA5GDn0OTA59Dn4OSw5MDn4OSw5+Dn8OSw5/DoAOSw6ADkoOSg6ADoEOSg6BDk4OxA6BDoAOxA6ADsMObw4uCy8Lbw4vC20OeQl3CYQOeQmEDoIOdwl4CYUOdwmFDoQOjwmQCYcOjwmHDoYOdAmKCYcOdAmHDoMOiAmMDoYOiAmGDokJeAn4C5EOeAmRDoUOjQmIDokOjQmJDowJjAmJDooOjAmKDosJ/w2SDogO/w2IDo0JiwmKDowOiwmMDogJLguNDo4OLguODi8LLwuODo8OLwuPDrgL+Qu+A2MG+QtjBpAO+Av5C5AO+AuQDpEOjgm4C48OjgmPDosOjgmLDpIOjgmSDv8NjQ4wC6cLjQ6nC6gLfg59DsAOfg7ADsEOFwn3DScOFwknDpQO9w0YCZMO9w2TDicO4g3IDssO4g3LDvkNBglcCf0NBgn9DQoJOg45DjsOOg47DjwOrgs3Di4OrgsuDi8ONQ6WDj8JNQ4/CecNMw4yDj0OMw49DjcOPQ4yDjEOPQ4xDj4Olw4qCT8Jlw4/CZYOKgmXDpkOKgmZDpgOPg4xDjAOPg4wDkUORQ4wDnANRQ5wDUQO+w1MCSoJ+w0qCZgORA5wDasLRA6rC0MOmA6ZDpsOmA6bDpoOrAtCDkMOrAtDDqsL+w2YDpoO+w2aDlAJnA5NCVAJnA5QCZoOKwlOCU0JKwlNCZwOnA6aDpsOnA6bDp0OnQ7kDSsJnQ4rCZwOLQtBDkIOLQtCDqwLKQtADkEOKQtBDi0LQA4pCywLQA4sCz8O2Q7iDp4O2Q6eDq4LnQ2gDqEOnQ2hDpwNsw+mDnoGsw96BpAHtQ62DqYOtQ6mDqcOtA61DqcOtA6nDqgOuA+pDqgOuA+oDrUPuw+qDqkOuw+pDrgPvg+rDqoOvg+qDrsPwg+sDqsOwg+rDr4Pvw+tDqwOvw+sDsIPsA6tDq4OsA6uDq8OqQ6zDrQOqQ60DqgOpg62DowGpg6MBnoGrA63DrEOrA6xDqsOrQ6wDrcOrQ63DqwOLwwcDLYOLwy2DrUOqg6yDrMOqg6zDqkOqw6xDrIOqw6yDqoOpAsvDLUOpAu1DrQOCgywDq8OCgyvDs0Lng4zDjcOng43Dq4Lug67DrkOug65DrgOeA5NDroOeA66Di4OuA4vDi4OuA4uDroO2g4vDrgO2g64DuQOug5NDrwOug68DrsOvA5NDk4OvA5ODoEOfQ58Dr8OfQ6/DsAOfA57Dr4OfA6+Dr8Oew56Dr0Oew69Dr4Ofw5+DsEOfw7BDsIOfw7CDsMOfw7DDoAOMAvEDsMOMAvDDr0LOQ7HDsYOOQ7GDjsOyQ7lDSgOyQ4oDsoOxA7FDrwOxA68DoEOyg4oDkcJyg5HCeENxA4uC28OxA5vDsUO1w04DskO1w3JDsoO4Q3gDdcN4Q3XDcoOxQ5vDjsOxQ47DsYOMAuNDi4LMAsuC8QOuw68DsUOuw7FDsYOlA4nDswOlA7MDssOxg7HDrkOxg65DrsO5Q3mDWEJ5Q1hCSgOWwlHCSgOWwkoDmEJRwlbCbMLRwmzC7YLtguzCz4Jtgs+CUYJEwkUCUYJEwlGCT4JFAkTCdsIFAnbCNwIyQ3IDdwIyQ3cCNsIyA3JDbUIyA21CLYItAi3CLYItAi2CLUIrw2wDbcIrw23CLQIVw5UDmsOVw5rDmoOVw5qDmgOVw5oDloOWg5oDmkOWg5pDl0OYg4gC10OYg5dDmkOZQ4fCyALZQ4gC2IOZg4hCx8LZg4fC2UOZw4iCyELZw4hC2YOWQ1WDTsNWQ07DTgNMA0xDRcNMA0XDRYNFg0XDf0MFg39DPwM4wziDPwM4wz8DP0MygzJDOIMygziDOMMyQzKDLAMyQywDK8MrwywDJYMrwyWDJUMlQyWDHwMlQx8DHsMewx8DGIMewxiDGEMYQxiDEgMYQxIDEcMqBCpEEcMqBBHDEgMsA2vDbMIsA2zCLgIIgtnDl8OIgtfDh4LZA4dCx4LZA4eC18OXg4cCx0LXg4dC2QOYw4bCxwLYw4cC14OGwtjDmEOGwthDnUJdQlhDmAOdQlgDnYJcAnYDrAGcAmwBu0AKQ05DVgNKQ1YDR0OMQ0yDRgNMQ0YDRcNIw0bDTUNIw01DT0NtguVDuENtgvhDUcJlQ62C0YJlQ5GCXkOFAkVCXkOFAl5DkYJFQkUCdwIFQncCN0Ikw7/CAQJkw4ECbcLGAn6CP8IGAn/CJMO4AjyCPoI4Aj6CBgJ1A5JDVgN1A5YDR8O1g5LDUgN1g5IDdQO1A5IDUcN1A5HDUkNSQ1HDdMOSQ3TDtIO0g7TDk4N0g5ODdEO0Q5ODUoN0Q5KDUYN1Q7QDkYN1Q5GDUoN0A7VDkwN0A5MDc8OTQ1DDc8OTQ3PDkwNRQ1PDUMNRQ1DDU0NUA3NDk8NUA1PDUUNzQ5QDUQNzQ5EDT8NPw1EDc4OPw3ODkANQg1BDUANQg1ADc4OFw0YDf4MFw3+DP0M5AzjDP0M5Az9DP4M4wzkDMsM4wzLDMoMsQywDMoMsQzKDMsMsAyxDJcMsAyXDJYMlgyXDH0Mlgx9DHwMYwxiDHwMYwx8DH0MSQxIDGIMSQxiDGMMphCoEEgMphBIDEkMsQ2wDbgIsQ24CLsIsA2xDboIsA26CLcItwi6CLkItwi5CLYIyg3IDbYIyg22CLkIyA3KDd0IyA3dCNwIzA29DfIIzA3yCOAIvQ3MDcIIvQ3CCNkIwwjYCNkIwwjZCMIItA27DdgItA3YCMMIuw20DcQIuw3ECNcInRCeEEwMnRBMDFMMZgxtDFMMZgxTDEwMgAyHDG0MgAxtDGYMhwyADJoMhwyaDKEMtAy7DKEMtAyhDJoMuwy0DM4MuwzODNUM1QzODOcM1QznDO8MAQ0JDe8MAQ3vDOcMCQ0BDRsNCQ0bDSMNOQ46DtwOOQ7cDtsOuA65DuMOuA7jDuQOxw7lDuMOxw7jDrkOxw45DtsOxw7bDuUO4g7rCe8J4g7vCZ4O7QnwCe8J7QnvCesJ7gkSCg8K7gkPCuIJOQrcCd0JOQrdCT0K8gnoCeEJ8gnhCfMJ7g7cCdsJ7g7bCe8OPgoQCuYOPgrmDtsJ6w7uCe0J6w7tCewOWAroDucOWArnDlIKDQpSCucODQrnDukJcw0LCuwJcw3sCekOlg0JCugJlg3oCeoOCgpzDekOCgrpDuEJDgqWDeoODgrqDucJ7QnuCeIJ7QniCfAJGAo4CkgKGApIChoKXQpkCjgKXQo4ChgKZApdChYKZAoWCjcKFAo2CjcKFAo3ChYKEgoRCjYKEgo2ChQK7gnrDhEK7gkRChIK4g4qDisO4g4rDusJ7QnrCSsO7QkrDuwOKg7iDtkOKg7ZDu4N7g3ZDtoO7g3aDugN6A3aDuQO6A3kDjYONg7kDuMONg7jDjgOOA7jDuUOOA7lDskO2w7lDckO2w7JDuUO5Q3bDtwO5Q3cDuYNagHdCe0OagHtDsYG3AnuDu0O3AntDt0J2wnmDvAO2wnwDu8O7Q3uDu8O7Q3vDiwOSAoAD/4OSAr+Dm4KZQo8CvcOZQr3Dv8OAQ/wDuYOAQ/mDgIPOwplCv8OOwr/DvYOEAo6CvUOEAr1DvgO5g4QCvgO5g74DgIPOgo7CvYOOgr2DvUOSAo4CvcOSAr3DgAPbgr+Dv0Obgr9Dn0KfQr9DvQOfQr0DowKjAr0DvMOjArzDpsKmwrzDvIOmwryDqoKqgryDvEOqgrxDrkKuQrxDvwOuQr8DsgKyAr8DvsOyAr7DtcK1wr7DvoO1wr6DuYK5gr6DvkO5gr5DvUK9Qr5DgQP9QoEDwQLBAsEDwMPBAsDDxML7A4BDwIP7A4CD+sOKw7eCeAJKw7gCSkOKw4pDgEPKw4BD+wO8A4BDykO8A4pDuwNEAsKCwMPEAsDDxYLFgsDDxILFgsSCxULEgsRCxgLEgsYCxcLFQsSCxcLFQsXCxQLFAsXC8MCFAvDAsYC7Qr1CgQL7QoEC/wK9QrtCt4K9QreCuYK5greCs8K5grPCtcK1wrPCsAK1wrACsgKyArACrEKyAqxCrkKogqqCrkKogq5CrEKqgqiCpMKqgqTCpsKmwqTCoQKmwqECowKjAqECnUKjAp1Cn0KfQp1ChwKfQocCm4KGgpICm4KGgpuChwK3Q5PDuYN3Q7mDdwO3g5SDk8O3g5PDt0O3w5VDlIO3w5SDt4O4A5YDlUO4A5VDt8O4Q5bDlgO4Q5YDuAOpA6HCVsOpA5bDuEOhwmkDqMOhwmjDoQJhAmjDqIOhAmiDoUJhQmiDqEOhQmhDoYJoA5sCYYJoA6GCaEObAmgDp8ObAmfDmsJawmfDqoLawmqC2kJaQmqC9cOaQnXDmoJagnXDqUOagmlDm8JbwmlDtgObwnYDnAJ5AvlCwoP5AsKDwsP4gvjCw4P4gsODw8PGwypA+sGGwzrBhEP4QviCw8P4QsPDwwP4AsODBAP4AsQDw0PMgwbDBEPMgwRDxIP5QsyDBIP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SgBGAEkAewV6BUUAewVFAEgAiQUmACMAiQUjAI4F6AW3BTAA6AUwAI0FjQUwAC0AjQUtAIsFiwWKBU4AiwVOAE8A5wWyBR0A5wUdAIcFhwUdABoAhwUaAIUFhQUaABcAhQUXAIQFhAUXABQAhAUUAIMFgwUUABEAgwURAIIFggURAA4AggUOAIEFlgULAAgAlgUIAIAFlAUEAAUAlAUFAJUFlQUFADgAlQU4AJMFgAUIAAQAgAUEAJQFfgU7AD4AfgU+AH8FkwU4ADsAkwU7AH4FgQWWBVwAgQVcAFIAkQVBAEQAkQVEAJIFkgVEAEcAkgVHAJAFkAVHAEoAkAVKAH0FjwWRBWAAjwVgAGcAQQBlAGQAQQBkAEAAeAV8BWYAeAVmAD8AfwWPBWcAfwVnAF8AbABnAGAAbABgAGgAaABgAGEAaABhAGkAaQBhAGIAaQBiAGoAagBiAGMAagBjAGsAdgBxAG0AdgBtAHIAcwBuAG8AcwBvAHQAdABvAHAAdABwAHUAcgBtAG4AcgBuAHMAfAB2AHIAfAByAHgAeAByAHMAeABzAHkAeQBzAHQAeQB0AHoAegB0AHUAegB1AHsAggB8AHgAggB4AH4AdwB9AIEAdwCBAHsAfgB4AHkAfgB5AH8AfwB5AHoAfwB6AIAAgAB6AHsAgAB7AIEAiACCAH4AiAB+AIQAfQCDAIcAfQCHAIEAhAB+AH8AhAB/AIUAhQB/AIAAhQCAAIYAhgCAAIEAhgCBAIcATgCMAI0ATgCNAE8AjgBQAE8AjgBPAI0AugW4BVAAugVQAI4AigBMAEsAigBLAIkAkwBVAFQAkwBUAJIAlQBXAFYAlQBWAJQAkgBUAFMAkgBTAJEAlABWAFUAlABVAJMAkQBTAFIAkQBSAJAAmgBcAFsAmgBbAJkAmwBdAF4AmwBeAJwAmQBbAFkAmQBZAJcAmABaAF0AmABdAJsAnABeAF8AnABfAJ0AlwBZAFoAlwBaAJgAbACdAF8AbABfAGcAUgBcAJoAUgCaAJAAcQB2AKYAcQCmAKUAdgB8AKcAdgCnAKYAfACCAKgAfACoAKcAggCIAKkAggCpAKgAtACuAK8AtACvALUAsQCrAK4AsQCuALQAsgCsAKoAsgCqALAAswCtAKwAswCsALIAsACqAKsAsACrALEApQCmALUApQC1AK8AwgC6ALkAwgC5AMEAwQC5AJ4AwQCeALwAwwC7ALoAwwC6AMIAvACeAJ8AvACfAL0AvQCfAKAAvQCgAL4ArQCzAL4ArQC+AKAAzwCzALIAzwCyAM4AswDPANQAswDUAL4AzQCxALQAzQC0ANAA0AC0ALUA0AC1ANEA2ADCAMEA2ADBANcA1wDBALwA1wC8ANIA2QDDAMIA2QDCANgA0gC8AL0A0gC9ANMAzACwALEAzACxAM0AvwW9BcMAvwXDANkA0wC9AL4A0wC+ANQAzgCyALAAzgCwAMwApgCnANEApgDRALUApwCoAN0ApwDdANEAqACpANwAqADcAN0A4QDPAM4A4QDOAOAA4ADOAMwA4ADMAN4A3gDMAM0A3gDNAN8A5ADdANwA5ADcAOMA6QDQAOQA6QDkAOsA5QDeAN8A5QDfAOYA0ADRAN0A0ADdAOQA6ADhAOAA6ADgAOcA6wDkAOMA6wDjAOoA5wDgAN4A5wDeAOUA7ADpAOsA7ADrAO4A7gDrAOoA7gDqAO0ATAbyAPEATAbxAEsGSwbxAO8ASwbvAE0GTQbvAPAATQbwAE4GAgHZANgAAgHYAAEBAAHXANIAAAHSAP0AAQHYANcAAQHXAAAB/gDTANQA/gDUAP8AwQW/BdkAwQXZAAIB/QDSANMA/QDTAP4ABQH+AP8ABQH/AAYBBAH9AP4ABAH+AAUBBwEAAf0ABwH9AAQB4QD/ANQA4QDUAM8A4QDoAAYB4QAGAf8ATwYJAQoBTwYKAVAGTAb5ABABTAYQAVAGJQbyAAoBJQYKAS4GVQZPBg8BVQYPAUgDUQOpA6gDUQOoA08DJgHsBWQDJgFkAyUBGAEWARcBGAEXARkBxAUYARkBxAUZAcMFxgDKABkBxgAZARcBwwUZAcoAwwXKAL4FIQGsBWQDIQFkAyIBIwHJAMgAIwHIACIByADHACEByAAhASIBrAUkASUBrAUlAWQD7AUjASIB7AUiAWQDxQDLAKsFxQCrBRsBxwDGABcBxwAXASEBEgEqASsBEgErARMBUAFRAT4BUAE+AT8BLAExATIBLAEyAS0BKgEvATABKgEwASsBMwEuAS0BMwEtATIBMQE2ATcBMQE3ATIBLwE0ATUBLwE1ATABOAEzATIBOAEyATcBNgE7ATwBNgE8ATcBNAE5AToBNAE6ATUBPQE4ATcBPQE3ATwBTQFoAWcBTQFnAR0BHgFNAU4BHgFOAUABbQFHARIBbQESAWwBRAFBAUIBRAFCAUMBRQFEAUMBRQFDAUYBKgESAUcBKgFHAUgBLwEqAUgBLwFIAUkBNAEvAUkBNAFJAUoBOQE0AUoBOQFKAUsBHQE5AUsBHQFLAUwBTQEdAUwBTQFMAU4BHgFAAUUBHgFFAUYBPgFGAUMBPgFDAT8BPwFDAUIBPwFCAR8BnAWaBSgBnAUoASkBbAFvAR8BbAEfAUIBFQEWARgBFQEYAVIBxAUaAVMBxAVTAcYFGgEcAVQBGgFUAVMBZgEeAUYBZgFGAT4BqQX5BfoFqQX6BaoFOwFVAVYBOwFWATwBVwE9ATwBVwE8AVYBQAFYAVsBQAFbAUUBWAFAAU4BWAFOAWIBSgFfAWABSgFgAUsBRwFcAV0BRwFdAUgBWgFEAUUBWgFFAVsBSAFdAV4BSAFeAUkBbQFuAVwBbQFcAUcBSwFgAWEBSwFhAUwBWQFBAUQBWQFEAVoBYgFOAUwBYgFMAWEBSQFeAV8BSQFfAUoBrgVXAVYBrgVWAa0FeQF6AXABeQFwAWsBlQFzAXIBlQFyAZYBHQFnAToBHQE6ATkBaAFNAR4BaAEeAWYBQQFtAWwBQQFsAUIBEgETAW8BEgFvAWwBQQFZAW4BQQFuAW0BlAF1AXMBlAFzAZUBxwFqAWUBxwFlAcYBvAauBa0FvAatBb0GYAGFAYYBYAGGAWEBfwFaAVsBfwFbAYABhwFiAWEBhwFhAYYBWAF9AYABWAGAAVsBXAGBAYIBXAGCAV0BXQGCAYMBXQGDAV4BfQFYAWIBfQFiAYcBiAFuAVkBiAFZAX4BXgGDAYQBXgGEAV8BbgGIAYEBbgGBAVwBXwGEAYUBXwGFAWABfgFZAVoBfgFaAX8BiwGIAX4BiwF+AYkBiQF+AX8BiQF/AYoBjgGLAYkBjgGJAYwBjAGJAYoBjAGKAY0BiwGCAYEBiwGBAYgBfwGAAX0BfwF9AYoBfQGHAY0BfQGNAYoBjQGHAYYBjQGGAYUBjAGNAYUBjAGFAYQBjgGMAYQBjgGEAYMBiwGOAYMBiwGDAYIBdQGPAZABdQGQAXMBcwGQAZEBcwGRAXIBawFwAZcBawGXAZgBvga9Bq0FvgatBbAFmAGcAZ0BmAGdAZsBnAGeAZ8BnAGfAZ0B8gGgAaEB8gGhAfEBoAGiAaMBoAGjAaEBogGkAaUBogGlAaMBqQGmAacBqQGnAaoB9AGpAaoB9AGqAfUBrwGsAa0BrwGtAbABsgGvAbABsgGwAbMBtwG6AbkBtwG5AbgBvgG9AbwBvgG8AbUBqAGcAZgBqAGYAZcBngGcAagBngGoAasB8gGeAasB8gGrAfMBogGgAa4BogGuAbEBpAGiAbEBpAGxAbQBcQFpAZMBcQGTAZIB9gH3AboB9gG6AbcBtQG8AbsBtQG7AbYBlAGVAbgBlAG4AbkBZAFjAcgBZAHIAcIBxQa/AcABxQbAAcYGzwb4AcEBzwbBAccGvwbwBa8FvwavBcAG0ga6BpoB0gaaAcgG+gH5AcUB+gHFAcsByQHDAcQByQHEAcoB+wH6AcsB+wHLAc4BzAHJAcoBzAHKAc0B/AH7Ac4B/AHOAdEBzwHMAc0BzwHNAdAB/QH8AdEB/QHRAdQB0gHPAdAB0gHQAdMB0AbWAcUB0AbFAccGywHFAdYBywHWAdcBzgHLAdcBzgHXAdgB0QHOAdgB0QHYAdkB1AHRAdkB1AHZAdoByAaaAb8ByAa/AcUGwwHJAcgBwwHIAZkBwgHIAckBwgHJAcwBzAHPAcYBzAHGAcIBxwHGAc8BxwHPAdIB3QG3AbgB3QG4Ad4B2wG1AbYB2wG2AdwB/gH2AbcB/gG3Ad0BlQGWAd4BlQHeAbgB4AHkAd4B4AHeAZYB3QHeAeQB3QHkAeMB/gHdAeMB/gHjAf8B/wHiAdwB/wHcAf4B2wHcAeIB2wHiAeEBAAL/AeMBAALjAekB6QHjAeQB6QHkAeoBtga1Bt8BtgbfAeUB4AHmAeoB4AHqAeQB5wHhAeIB5wHiAegBngHyAfEBngHxAZ8BrAH0AfUBrAH1Aa0BoAHyAfMBoAHzAa4BtgG7AfcBtgH3AfYBxgbAAfgBxgb4Ac8GygHEAfkBygH5AfoBzQHKAfoBzQH6AfsB0AHNAfsB0AH7AfwB0wHQAfwB0wH8Af0B3AG2AfYB3AH2Af4B4QEGAgcC4QEHAtsB6AHiAf8B6AH/AQACBgLhAecBBgLnAQUC1gEDAgIC1gECAtcB1wECAgoC1wEKAtgB0AbOBgMC0AYDAtYBBgIXAhgCBgIYAgcCvgG1AdsBvgHbAQcC2QEJAggC2QEIAtoB2AEKAgkC2AEJAtkBDgKyAbMBDgKzAQ8CCQIaAhkCCQIZAggCDAKkAbQBDAK0ARACAwIUAhMCAwITAgICEQK9Ab4BEQK+ARICFwIoAikCFwIpAhgCCgIbAhoCCgIaAgkCFwIGAgUCFwIFAhYCAgITAhsCAgIbAgoCEgK+AQcCEgIHAhgCzgbNBhQCzgYUAgMCpAEMAg0CpAENAqUBGgIrAioCGgIqAhkCEwIkAiwCEwIsAhsCGwIsAisCGwIrAhoCKAIXAhYCKAIWAicCzQbEBiUCzQYlAhQCIgIRAhICIgISAiMCHQIMAhACHQIQAiECDAIdAh4CDAIeAg0CFAIlAiQCFAIkAhMCOgIpAigCOgIoAjkCIwISAhgCIwIYAikCHwIOAg8CHwIPAiACNAIjAikCNAIpAjoCMAIfAiACMAIgAjECKwI8AjsCKwI7AioCJAI1Aj0CJAI9AiwCLAI9AjwCLAI8AisCOQIoAicCOQInAjgCxAbDBjYCxAY2AiUCMwIiAiMCMwIjAjQCLgIdAiECLgIhAjICHQIuAi8CHQIvAh4CJQI2AjUCJQI1AiQCOQJKAksCOQJLAjoCXAJLAkoCXAJKAlsCRQI0AjoCRQI6AksCQQIwAjECQQIxAkICPAJNAkwCPAJMAjsCNQJGAk4CNQJOAj0CPQJOAk0CPQJNAjwCSgI5AjgCSgI4AkkCwwbCBkcCwwZHAjYCRAIzAjQCRAI0AkUCPwIuAjICPwIyAkMCLgI/AkACLgJAAi8CngKkArUCngK1Aq8CNgJHAkYCNgJGAjUCUAI/AkMCUAJDAlQCPwJQAlECPwJRAkACjQKTAqQCjQKkAp4CRwJYAlcCRwJXAkYCWwJsAm0CWwJtAlwCVgJFAksCVgJLAlwCkwKNAnwCkwJ8AoICUgJBAkICUgJCAlMCTQJeAl0CTQJdAkwCggJ8AmsCggJrAnECRgJXAl8CRgJfAk4CTgJfAl4CTgJeAk0CWwJKAkkCWwJJAloCwgbBBlgCwgZYAkcCVQJEAkUCVQJFAlYCXgJvAm4CXgJuAl0CawJaAmACawJgAnECVwJoAnACVwJwAl8CXwJwAm8CXwJvAl4CbAJbAloCbAJaAmsCwQbMBmkCwQZpAlgCZgJVAlYCZgJWAmcCYQJQAlQCYQJUAmUCUAJhAmICUAJiAlECTwJgAloCTwJaAkkCWAJpAmgCWAJoAlcCfgJtAmwCfgJsAn0CZwJWAlwCZwJcAm0CSQI4Aj4CSQI+Ak8CYwJSAlMCYwJTAmQCeAJnAm0CeAJtAn4COAInAi0COAItAj4CdAJjAmQCdAJkAnUCbwKAAn8CbwJ/Am4CJwIWAhwCJwIcAi0CaAJ5AoECaAKBAnACcAKBAoACcAKAAm8CfQJsAmsCfQJrAnwCzAbLBnoCzAZ6AmkCdwJmAmcCdwJnAngCcgJhAmUCcgJlAnYCYQJyAnMCYQJzAmICFgIFAgsCFgILAhwCaQJ6AnkCaQJ5AmgCfgJ9Ao4CfgKOAo8CnwKgAo8CnwKPAo4CiQJ4An4CiQJ+Ao8CBQLnAe0BBQLtAQsChQJ0AnUChQJ1AoYCgAKRApACgAKQAn8C5wHoAe4B5wHuAe0BeQKKApICeQKSAoECgQKSApECgQKRAoACjgJ9AnwCjgJ8Ao0CywbKBosCywaLAnoCiAJ3AngCiAJ4AokCgwJyAnYCgwJ2AocCcgKDAoQCcgKEAnMCAQLuAegBAQLoAQACegKLAooCegKKAnkCkQKiAqECkQKhApACAALpAe8BAALvAQECigKbAqMCigKjApICkgKjAqICkgKiApECnwKOAo0CnwKNAp4CygbJBpwCygacAosCmQKIAokCmQKJApoClAKDAocClAKHApgCgwKUApUCgwKVAoQC6QHqAfAB6QHwAe8BiwKcApsCiwKbAooCsAKxAqACsAKgAp8CmgKJAo8CmgKPAqAC7AHwAeoB7AHqAeYBlgKFAoYClgKGApcCpQKUApgCpQKYAqkClAKlAqYClAKmApUCnAKtAqwCnAKsApsCqwKaAqACqwKgArECpwKWApcCpwKXAqgCogKzArICogKyAqECmwKsArQCmwK0AqMCowK0ArMCowKzAqICsAKfAp4CsAKeAq8CyQbUBq0CyQatApwCqgKZApoCqgKaAqsCuwKqAqsCuwKrArwCwQLCArECwQKxArACrwK1AsYCrwLGAsACtgKlAqkCtgKpAroCpQK2ArcCpQK3AqYCrgKmArcCrgK3Ar8CvAKrArECvAKxAsICuAKnAqgCuAKoArkCswLEAsMCswLDArICrAK9AsUCrALFArQCtALFAsQCtALEArMCsAKvAsACsALAAsEC1AbTBr4C1Aa+Aq0CvgK9AqwCvgKsAq0C0wa/ArcC0wa3ArYCuwK8ArYCuwK2AroCTgbwAPoATgb6AFsG0wLlAd8B0wLfAdICyALVAnwByAJ8AXsBjwHZAtoCjwHaApABkgGTAacBkgGnAaYB2gLRApEB2gKRAZAB1gLXAuoC1gLqAugC5QJeA18D5QJfA+QC7QLpAuwC7QLsAu4C7wLtAu4C7wLuAvAC8QLvAvAC8QLwAvIC8wLxAvIC8wLyAvQC9QLzAvQC9QL0AvYC+gL4AvkC+gL5AvsC/AL6AvsC/AL7Av0C/gL8Av0C/gL9Av8CAAP+Av8CAAP/AgED5AJfA2AD5AJgA+MCvAMGAwUDvAMFA7sDBgMKAwkDBgMJAwUDCgMOAw0DCgMNAwkDEQPqAxADEQMQAxIDCQMNAw8DCQMPAwsD5gJdA14D5gJeA+UC+QBMBksG+QBLBvgA6QLtAvsC6QL7AvkC7QLvAv0C7QL9AvsC7wLxAv8C7wL/Av0C8QLzAgED8QIBA/8C7gITAxQD7gIUA/AC9gIXAxgD9gIYA/cC9AIWAxcD9AIXA/YC8gIVAxYD8gIWA/QC8AIUAxUD8AIVA/ICEwMZAxoDEwMaAxQDFwMdAx4DFwMeAxgDFAMaAxsDFAMbAxUDFQMbAxwDFQMcAxYDFgMcAx0DFgMdAxcDGQMfAyADGQMgAxoDHQMjAyQDHQMkAx4DGgMgAyEDGgMhAxsDGwMhAyIDGwMiAxwDHAMiAyMDHAMjAx0DHwMlAyYDHwMmAyADIwMpAyoDIwMqAyQDIAMmAycDIAMnAyEDIQMnAygDIQMoAyIDIgMoAykDIgMpAyMDJQMrAywDJQMsAyYDKQMvAzADKQMwAyoDJgMsAy0DJgMtAycDJwMtAy4DJwMuAygDKAMuAy8DKAMvAykDKwMxAzIDKwMyAywDLwM1AzYDLwM2AzADLAMyAzMDLAMzAy0DLQMzAzQDLQM0Ay4DLgM0AzUDLgM1Ay8D1wM3AzgD1wM4A9gD2AM4AzkD2AM5A+QD5AM5AzoD5AM6A+MD4wM6AzsD4wM7A+UDpgM/A9kGpgPZBvUD9QPZBtgG9QPYBtoDpAPVBj4DpAM+A6UDzQPXBkADzQNAA6IDpQM+Az8DpQM/A6YDogNAA0EDogNBA6MDUQZSBkQDUQZEA0UDUgZTBkcDUgZHA0QDrQOvA7ADrQOwA7kDXAZRBkUDXAZFA8gFhgONA44DhgOOA4cDUwZVBkgDUwZIA0cDTgOsA6kDTgOpA1EDrwOtA6wDrwOsA04DjgOPA4gDjgOIA4cDVgZXBmADVgZgA18D7gLsAlYD7gJWAxMDGQMTA1YDGQNWA1cDHwMZA1cDHwNXA1gDJQMfA1gDJQNYA1kDKwMlA1kDKwNZA1oDMQMrA1oDMQNaA1sD2wDVAGYD2wBmA2cDuQVXAJUAuQWVALsFigCJAGgDigBoA7cAyQVpA5YAyQWWALsFyQW7AMMAyQXDAL0FagO3AGgDagNoA2sDZgPVAGoDZgNqA2sDkACaAK0AkACtAKAAkwCSAJ4AkwCeALkAbABoAG0AbABtAHEAlQCUALoAlQC6ALsAmwCcAK8AmwCvAK4AaQBqAG8AaQBvAG4AlwCYAKsAlwCrAKoAkQCQAKAAkQCgAJ8AaABpAG4AaABuAG0AlACTALkAlAC5ALoAnACdAKUAnAClAK8AmACbAK4AmACuAKsAmgCZAKwAmgCsAK0AcQClAJ0AcQCdAGwAkgCRAJ8AkgCfAJ4AmQCXAKoAmQCqAKwAagBrAHAAagBwAG8A4wJgA3ED4wJxA3ADVwZYBnEDVwZxA2AD1wLWAngD1wJ4A3cDcwN1A3sDcwN7A3oDeQNyA3oDeQN6A3sDXAN7A3UDXAN1A3YDXAPnAnkDXAN5A3sDCAMMA30DCAN9A3wDfAN9A34DfAN+A38DwAO/A3IDwANyA3kDwAPBAwgDwAMIA3wDdAPhAl4DdANeA10D5wOAAwID5wMCA+YDxQPHA/gCxQP4AgIDwwPCA+wCwwPsAukCxgPFAwIDxgMCA4ADwwPEA+MCwwPjAnADxwPEA/kCxwP5AvgCvgNWA+wCvgPsAsIDoQM9A9cGoQPXBs0DSgNCAz0DSgM9A6EDxwXIBUUDxwVFAzwD2gPYBtYG2gPWBqcDowNBA9UGowPVBqQDcANxA0YDcANGA0MDnQPfBtwGnQPcBp4DyANXA1YDyANWA74DgQaCBoQDgQaEA9wDiAfwA+EDiAfhA4cHiQeKA/ADiQfwA4gHfgZ/BlsDfgZbA1oDfQZ+BloDfQZaA1kDfAZ9BlkDfAZZA1gDgwZ8BlgDgwZYA1cD7AMxA1sD7ANbA+8DjgOVA5YDjgOWA48D4APfA5kD4AOZA5IDjQOUA5UDjQOVA44DkAOXA5gDkAOYA5EDygPLA5QDygOUA40DjwOWA5cDjwOXA5AD7QbMA5sD7QabA+YG6QadA54D6QaeA+gG6gacA50D6gadA+kG7gbbA6AD7gagA+sG5gabA5wD5gacA+oG6AaeA58D6AafA+wG3AalA6YD3AamA9sG4gbNA6ID4gaiA90G3wakA6UD3walA9wG4AajA6QD4AakA98G4wbaA6cD4wanA+EG3QaiA6MD3QajA+AG4gNTA1ID4gNSA90DqgNUA6gDqgOoA6kD+AD2ALID+ACyA64DqwMRARABqwMQAfkAqwP5APgAqwP4AK4D+AP2A08D+ANPA6gDjwOQA4kDjwOJA4gDkAORA4oDkAOKA4kDWgb8APsAWgb7AFkGsgP2APcAsgP3ALMDWwb6APwAWwb8AFoGjQerA64DjQeuA4oHjQeOBxEBjQcRAasDigORA/QDigP0A/ADugO3A60DugOtA7kDtwO4A6wDtwOsA60DigeuA7IDigeyA4sH6gK8A7sD6gK7A+gC8AP0A+AD8APgA+EDfAN/A78DfAO/A8ADeQPnAsEDeQPBA8AD5QLkAscD5QLHA8UDcAPiAsIDcAPCA8MD5gLlAsUD5gLFA8YD6QL5AsQD6QLEA8MD5ALjAsQD5ALEA8cDVQO+A8IDVQPCA+ICgwPIA74DgwO+A1UDewaDBlcDewZXA8gDjAOTA8sDjAPLA8oD5waaA8wD5wbMA+0G3gahA80D3gbNA+IGtwPQA88DtwPPA7gDtwO6A9EDtwPRA9AD4QPgA5ID4QOSA4sDuAPPA9IDuAPSA6oDkgfUA9UDkgfVA5AH8QPkA+MD8QPjA/cDUgNQA94DUgPeA90DlAeVB4UDlAeFA8kD7gNUA9YD7gPWA/oD5gDfAOkA5gDpAOwA1AO2A7UD1AO1A9UD9APzA98D9APfA+ADVAOqA9IDVAPSA9YD+QPYA+QD+QPkA/ED5Ab1A9oD5AbaA+MGuAOqA6kDuAOpA6wD2QPTA1MD2QNTA+ID7APXA9gD7APYA/kD7wbyA9sD7wbbA+4GNwPXA9wDNwPcA4QD9wPjA+UD9wPlA+0D7gPiA90D7gPdA/gDiweRB9YDiwfWA9IDzQDQAOkAzQDpAN8AcgGRAd8BcgHfAbUG0gLfAZEB0gKRAdECtgblAesBtgbrAbcG5QHTAtQC5QHUAusBcwN6A9cCcwPXAncDegNyA+oCegPqAtcCvAPqAnIDvANyA78DvwN/AwYDvwMGA7wDCgMGA38DCgN/A34DBQMJAwsDBQMLAwcDuwMFAwcDuwMHA70DvQMEA+gCvQPoArsDBAPrAtYCBAPWAugCeAPWAusCeAPrAtwC6gWZBm4D6gVuA10GjQZ2A3UDjQZ1A4wGjAZ1A3MDjAZzA4sGiwZzA3cDiwZ3A4oGigZ3A3gDigZ4A4kGGgEbAasFGgGrBRwB6QPnA+YD6QPmA+gD+AL6AuYD+ALmAwID+gL8AugD+gLoA+YDfQMMAxADfQMQA+oDfgN9A+oDfgPqA+sDDgMKA34DDgN+A+sD6QPoAwMD6QMDA4ED/AL+AgMD/AIDA+gDkwOMA0wDkwNMA00D5QZLA5oD5QaaA+cGzAPiBt0GzAPdBpsDtgPUA+IAtgPiALQDtAPiALMDtAOzA/cA1wPsA+8D1wPvA9wD3QPeA/YD3QP2A/gDMwPxA/cDMwP3AzQD4gPuA/oD4gP6A9kDkQOYA/MDkQPzA/QDMgP5A/EDMgPxAzMD2wamA/UD2wb1A+QGMQPsA/kDMQP5AzID7AafA/ID7AbyA+8GNAP3A+0DNAPtAzUDVAPuA/gDVAP4A6gDkgfZA/oDkgf6A5YHlgf6A9YDlgfWA5EHagj7A/wDagj8A2kIbAgPABIAbAgSAGsIbQgMAA8AbQgPAGwIbggJAAwAbggMAG0IbwgGAAkAbwgJAG4IcAg2AAEAcAgBAGkIcghIAEUAcghFAHEIdQgUBBAEdQgQBHQIcQhFAEIAcQhCAHYIgwi2BTUAgwg1AHMIdghCAD8Adgg/AHQIeQgvADIAeQgyAHgIdQhmADwAdQg8AHoIewgsAC8AewgvAHkIegg8ADkAegg5AHwIfAg5ADYAfAg2AHAIfwghACQAfwgkAH4IhAi0BR4AhAgeAHcIgQgYABsAgQgbAIAIaggAAAYAaggGAG8IgggVABgAgggYAIEIawgSABUAawgVAIIIIwQJBAoEIwQKBCQEIAQGBAcEIAQHBCEEGwQBBAIEGwQCBBwEFQT7A/0DFQT9AxcEKQQPBA4EKQQOBCgEJAQKBAsEJAQLBCUEHAQCBAMEHAQDBB0EFwT9A/4DFwT+AxgEFAQuBCoEFAQqBBAELgQUBA8ELgQPBCkEzgXMBQwEzgUMBCYEHQQDBAQEHQQEBB4EGAT+A/8DGAT/AxkEKwQRBBAEKwQQBCoEzQXLBQUEzQUFBB8EGQT/AwAEGQQABBoELAQSBBEELAQRBCsEJwQNBPwDJwT8AxYEGgQABAEEGgQBBBsE+wMVBBYE+wMWBPwDLQQTBBIELQQSBCwEKAQOBA0EKAQNBCcEQgQoBCcEQgQnBEEEPQQjBCQEPQQkBD4EOgQgBCEEOgQhBDsENQQbBBwENQQcBDYELwQVBBcELwQXBDEEQwQpBCgEQwQoBEIEPgQkBCUEPgQlBD8ENgQcBB0ENgQdBDcEMQQXBBgEMQQYBDIELgRIBEQELgREBCoESAQuBCkESAQpBEME0AXOBSYE0AUmBEAENwQdBB4ENwQeBDgEMgQYBBkEMgQZBDMERQQrBCoERQQqBEQEzwXNBR8EzwUfBDkEMwQZBBoEMwQaBDQERgQsBCsERgQrBEUEQQQnBBYEQQQWBDAENAQaBBsENAQbBDUEFQQvBDAEFQQwBBYERwQtBCwERwQsBEYEYARGBEUEYARFBF8EWwRBBDAEWwQwBEoETgQ0BDUETgQ1BE8ELwRJBEoELwRKBDAEYQRHBEYEYQRGBGAEXARCBEEEXARBBFsEVwQ9BD4EVwQ+BFgEVAQ6BDsEVAQ7BFUETwQ1BDYETwQ2BFAESQQvBDEESQQxBEsEXQRDBEIEXQRCBFwEWAQ+BD8EWAQ/BFkEUAQ2BDcEUAQ3BFEESwQxBDIESwQyBEwESARiBF4ESAReBEQEYgRIBEMEYgRDBF0E0gXQBUAE0gVABFoEUQQ3BDgEUQQ4BFIETAQyBDMETAQzBE0EXwRFBEQEXwREBF4E0QXPBTkE0QU5BFMETQQzBDQETQQ0BE4EYwRJBEsEYwRLBGUEdwRdBFwEdwRcBHYEcgRYBFkEcgRZBHMEagRQBFEEagRRBGsEZQRLBEwEZQRMBGYEYgR8BHgEYgR4BF4EfARiBF0EfARdBHcE1AXSBVoE1AVaBHQEawRRBFIEawRSBGwEZgRMBE0EZgRNBGcEeQRfBF4EeQReBHgE0wXRBVME0wVTBG0EZwRNBE4EZwROBGgEegRgBF8EegRfBHkEdQRbBEoEdQRKBGQEaAROBE8EaARPBGkESQRjBGQESQRkBEoEewRhBGAEewRgBHoEdgRcBFsEdgRbBHUEcQRXBFgEcQRYBHIEbgRUBFUEbgRVBG8EaQRPBFAEaQRQBGoEYwR9BH4EYwR+BGQElQR7BHoElQR6BJQEkAR2BHUEkAR1BI8EiwRxBHIEiwRyBIwEiARuBG8EiARvBIkEgwRpBGoEgwRqBIQEfQRjBGUEfQRlBH8EkQR3BHYEkQR2BJAEjARyBHMEjARzBI0EhARqBGsEhARrBIUEfwRlBGYEfwRmBIAEfASWBJIEfASSBHgElgR8BHcElgR3BJEE1gXUBXQE1gV0BI4EhQRrBGwEhQRsBIYEgARmBGcEgARnBIEEkwR5BHgEkwR4BJIE1QXTBW0E1QVtBIcEgQRnBGgEgQRoBIIElAR6BHkElAR5BJMEjwR1BGQEjwRkBH4EggRoBGkEggRpBIMEmwSBBIIEmwSCBJwEggSDBKgEggSoBJwEgwSEBJ0EgwSdBKgEhQSGBKUEhQSlBJ4ErwSVBJQErwSUBK4E1QWHBKAE1QWgBNcFiASJBKIEiASiBKEEiwSMBJ8EiwSfBKQElwR9BH8ElwR/BJkEjASNBKYEjASmBJ8EjwSqBKkEjwSpBJAEnQSEBIUEnQSFBJ4ElASTBJgElASYBK4ElgSwBKwElgSsBJIEkwSSBKwEkwSsBJgE2AXWBY4E2AWOBKcElgSRBJoElgSaBLAEkQSQBKkEkQSpBJoEjwR+BK0EjwStBKoElwStBH4ElwR+BH0EfwSABKsEfwSrBJkEgASBBJsEgASbBKsEhwSIBKEEhwShBKAEbgSIBIcEbgSHBG0EVARuBG0EVARtBFMEUwQ5BDoEUwQ6BFQEmwS1BMUEmwTFBKsEsATKBMYEsATGBKwEmgS0BMoEmgTKBLAE2AXaBcAE2AXABKYEnwS5BL4EnwS+BKQEqgTEBMMEqgTDBKkEpQS/BLgEpQS4BJ4EmQSzBLEEmQSxBJcEqQTDBLQEqQS0BJoE1wXZBb8E1wW/BKUEnAS2BLUEnAS1BJsEqwTFBLMEqwSzBJkErQTHBMQErQTEBKoEmASyBMgEmATIBK4EogS8BLsEogS7BKEEqATCBLYEqAS2BJwErgTIBMkErgTJBK8ErATGBLIErASyBJgEpgTABLkEpgS5BJ8EnQS3BMIEnQTCBKgElwSxBMcElwTHBK0EoQS7BLoEoQS6BKAEngS4BLcEngS3BJ0E2QXbBdkE2QXZBL8EtgTQBM8EtgTPBLUExATeBN0ExATdBMMEyATiBOMEyATjBMkEsgTMBOIEsgTiBMgEvATWBNUEvATVBLsEwgTcBNAEwgTQBLYEsQTLBOEEsQThBMcExgTgBMwExgTMBLIEwATaBNMEwATTBLkEtwTRBNwEtwTcBMIEygTkBOAEygTgBMYEtATOBOQEtATkBMoEuwTVBNQEuwTUBLoEuATSBNEEuATRBLcExQTfBM0ExQTNBLMEwwTdBM4EwwTOBLQE2gXcBdoE2gXaBMAEuQTTBNgEuQTYBL4EvwTZBNIEvwTSBLgEswTNBMsEswTLBLEEtQTPBN8EtQTfBMUExwThBN4ExwTeBMQEzATmBPwEzAT8BOIE1gTwBO8E1gTvBNUE3AT2BOoE3ATqBNAEywTlBPsEywT7BOEE4AT6BOYE4ATmBMwE2gT0BO0E2gTtBNME0QTrBPYE0QT2BNwE5AT+BPoE5AT6BOAEzgToBP4EzgT+BOQE1QTvBO4E1QTuBNQE0gTsBOsE0gTrBNEE3wT5BOcE3wTnBM0E3QT3BOgE3QToBM4E3AXeBfQE3AX0BNoE0wTtBPIE0wTyBNgE2QTzBOwE2QTsBNIEzQTnBOUEzQTlBMsEzwTpBPkEzwT5BN8E4QT7BPgE4QT4BN4E2wXdBfME2wXzBNkE0ATqBOkE0ATpBM8E3gT4BPcE3gT3BN0E4gT8BP0E4gT9BOMEmgYjBSIFmgYiBf8EEgUPBQMFEgUDBR4FGgUHBaAGGgWgBuEFnwbgBd8FnwbfBZ4GHwUCBQEFHwUBBSAF4AWfBgkF4AUJBRgFAgUfBSQFAgUkBZsG/wQiBSEF/wQhBQAFCAUZBRYFCAUWBQsFngbfBRsFngYbBQYFowbkBeIFowbiBaEGBQUcBRQFBQUUBQ0FBwUaBRkFBwUZBQgFmwYkBR0FmwYdBQQFDQUUBRUFDQUVBQwFJgWdBgYFJgUGBRsFEAURBRwFEAUcBQUFDwUSBSMFDwUjBZoG5AWjBgsF5AULBRYFnQYmBSUFnQYlBZwGEQUQBQQFEQUEBR0FDAUVBeMFDAXjBaIGEwUOBQoFEwUKBRcFHgUDBZwGHgWcBiUF4QWgBg4F4QUOBRMFAAUhBSAFAAUgBQEFogbjBRcFogYXBQoF5AXlBOcE5AXnBOIF8wQeBSUF8wQlBewEJAXtBPQEJAX0BB0F9wQaBeEF9wThBegE4gXnBPkE4gX5BBgF3gURBR0F3gUdBfQEJgXrBOwEJgXsBCUFHwXyBO0EHwXtBCQF6AThBRMF6AQTBf4E/gQTBRcF/gQXBfoEEgXdBe4EEgXuBCMF6wQmBRsF6wQbBfYEIwXuBO8EIwXvBCIF4wXmBPoE4wX6BBcF5QTkBRYF5QQWBfsE8gQfBSAF8gQgBfEE3wXqBPYE3wX2BBsFIgXvBPAEIgXwBCEFFQX8BOYEFQXmBOMF2gADAWcD2gBnA2YDVAZGA3EDVAZxA1gGQwOCA+ICQwPiAnADxADaAGYDxABmA2sDawNoA2kDawNpA8QAaAOJAJYAaAOWAGkDWACWAIkAWACJAEsAjgUjACAAjgUgAIYFHwAgACMAHwAjACIAbQUfACIAbQUiAG4FfwgGBAUEfwgFBHcIBgQgBB8EBgQfBAUEIAQ6BDkEIAQ5BB8EJwUoBekDJwXpA4EDKAUpBecDKAXnA+kDKQUqBYADKQWAA+cDKwUqBQgDKwUIA8EDKwUsBeYCKwXmAsYDLQUsBecCLQXnAlwDLQUuBXQDLQV0A10DjwYuBXYDjwZ2A40GJgElAZoFJgGaBZwFmwWaBSUBmwUlASQBMQUwBdkCMQXZAo8BuAYxBY8BuAaPAXUBMwUyBZQBMwWUAbkBNAUzBbkBNAW5AboBNQU0BboBNQW6AfcBNQU2Ba0BNQWtAfUBNwU2BbsBNwW7AbwBOAU3BbwBOAW8Ab0BOQU4Bb0BOQW9ARECOQU6BSACOQUgAg8COwU6BSICOwUiAjMCPAU7BTMCPAUzAkQCPAU9BVMCPAVTAkICPQU+BWQCPQVkAlMCPwU+BWYCPwVmAncCQAU/BXcCQAV3AogCQAVBBZcCQAWXAoYCQQVCBagCQQWoApcCQgVDBbkCQgW5AqgCRAVDBbsCRAW7AroCRAVFBacCRAWnArgCRQVGBZYCRQWWAqcCRwVGBZgCRwWYAocCRwVIBXQCRwV0AoUCSQVIBXYCSQV2AmUCSgVJBWUCSgVlAlQCSgVLBUECSgVBAlICSwVMBTACSwUwAkECTQVMBTICTQUyAiECTgVNBSECTgUhAhACTgVPBbIBTgWyAQ4CUAVPBbQBUAW0AbEBUQVQBbEBUQWxAa4BUgVRBa4BUgWuAfMBUgVTBakBUgWpAfQBVAVTBasBVAWrAagBVAVVBZIBVAWSAaYBuQZWBXsBuQZ7AXEBVgVXBcgCVgXIAnsBFQGYBZsFFQGbBSQBFQFSAZ8FFQGfBZgFEgMQAygFEgMoBScFEAMMAykFEAMpBSgFDAMIAyoFDAMqBSkFxgOAAyoFxgMqBSsFwQPnAiwFwQMsBSsFXQPmAiwFXQMsBS0FXAN2Ay4FXAMuBS0FFAFPAW8BFAFvARMB6QWfBVIB6QVSAcYF6QXGBVMB6QVTAZ0FfAHVAjAFfAEwBTEFaQF8ATEFaQExBbgGpwGTATIFpwEyBTMFqgGnATMFqgEzBTQF9QGqATQF9QE0BTUF9wG7ATYF9wE2BTUFsAGtATYFsAE2BTcFswGwATcFswE3BTgFDwKzATgFDwI4BTkFEQIiAjoFEQI6BTkFMQIgAjoFMQI6BTsFQgIxAjsFQgI7BTwFRAJVAj0FRAI9BTwFVQJmAj4FVQI+BT0FdQJkAj4FdQI+BT8FhgJ1Aj8FhgI/BUAFiAKZAkEFiAJBBUAFmQKqAkIFmQJCBUEFqgK7AkMFqgJDBUIFuAK5AkMFuAJDBUQFugKpAkUFugJFBUQFqQKYAkYFqQJGBUUFhQKWAkYFhQJGBUcFhwJ2AkgFhwJIBUcFYwJ0AkgFYwJIBUkFUgJjAkkFUgJJBUoFVAJDAksFVAJLBUoFQwIyAkwFQwJMBUsFHwIwAkwFHwJMBU0FDgIfAk0FDgJNBU4FEAK0AU8FEAJPBU4FrwGyAU8FrwFPBVAFrAGvAVAFrAFQBVEF9AGsAVEF9AFRBVIF8wGrAVMF8wFTBVIFpgGpAVMFpgFTBVQFqAGXAVUFqAFVBVQFcAF6AVYFcAFWBbkGegHHAlcFegFXBVYFngWdBVMBngVTAVQBbgZtBlkFbgZZBVgFbQZsBloFbQZaBVkFbAZrBlsFbAZbBVoFagZpBl0FagZdBVwFaQZhA14FaQZeBV0FYQOkBl8FYQNfBV4FpAZvBmAFpAZgBV8FbwalBmEFbwZhBWAFpQamBmIFpQZiBWEFAgBkBWMFAgBjBQMABgAAAGQFBgBkBWUFCQAGAGUFCQBlBWYFDAAJAGYFDABmBWcFDwAMAGcFDwBnBWgFEgAPAGgFEgBoBWkFFQASAGkFFQBpBWoFGAAVAGoFGABqBWsFGwAYAGsFGwBrBWwFtAUbAGwFtAVsBeUFJAAhAG4FJABuBW8FLwAsAHEFLwBxBXIFMgAvAHIFMgByBXMFtgUyAHMFtgVzBeYFNwADAGMFNwBjBXUFOgA3AHUFOgB1BXYFPQA6AHYFPQB2BXcFZAA9AHcFZAB3BXwFQwBAAHgFQwB4BXkFRgBDAHkFRgB5BXoFSQBGAHoFSQB6BXsFQABkAHwFQAB8BXgFHgBtBW4FHgBuBSEAWgCVBZMFWgCTBV0AUwCCBYEFUwCBBVIAUACNBYsFUACLBU8ATACJBY4FTACOBUsAXACWBYAFXACABVsAYQCSBZAFYQCQBWIAYgCQBX0FYgB9BWMADgALAJYFDgCWBYEFVQCEBYMFVQCDBVQAPgBlAI8FPgCPBX8FVgCFBYQFVgCEBVUASwCOBYYFSwCGBVgAuQXnBYcFuQWHBVcAYACRBZIFYACSBWEAWwCABZQFWwCUBVkAWQCUBZUFWQCVBVoAZQBBAJEFZQCRBY8FXgB+BX8FXgB/BV8AVACDBYIFVACCBVMALQAqAIoFLQCKBYsFXQCTBX4FXQB+BV4AuAXoBY0FuAWNBVAAVwCHBYUFVwCFBVYAHwCzBbIFHwCyBSAAmQWeBVQBmQVUARwBqwXxBZkFqwWZBRwBogWhBaAFogWgBaMFygW2ANYAygXWAMAFowCkBaYFowCmBaIAvAVsA7YAvAW2AMoFowCiAMcAowDHAMgAUQFQAZ0FUQGdBZ4FpAClBaQFpACkBaMApACjAMgApADIAMkAowWgBWwDowVsA7wFUQEgAWYBUQFmAT4BlQaYBl4GlQZeBjcGYQViBfQAYQX0APUAYAVhBfUAYAX1APMAXwVgBfMAXwXzAMkCyQLKAl4FyQJeBV8FOgFnAa8FOgGvBfAF7QWvBWcB7QVnAWgB7gXvBWYB7gVmASABNQE6AVUBNQFVATsBMAE1ATsBMAE7ATYBKwEwATYBKwE2ATEBMQEsARMBMQETASsBEwEsAScBEwEnARQBJAGsBRYBJAEWARUBeQF4AccCeQHHAnoBLAEtASgBLAEoAScBKQEoAS0BKQEtAS4BbQXlBbMFbQWzBR8AdAXmBbUFdAW1BTQANAC1BbcFNAC3BTMAjAUzALcFjAW3BegFhgUgALIFhgWyBecFjwBRALgFjwC4BboF2gDEAL0F2gC9Bb8FAwHaAL8FAwG/BcEFGgHEBcMFGgHDBRsBGwHDBb4FGwG+BcUAygLLAl0FygJdBV4FywD4BfEFywDxBasFGAHEBcYFGAHGBVIBVAZcBsgFVAbIBUYDWAC5BbsFWAC7BZYAuwDJBbsFuwC7BZUAaQPJBb0FaQO9BcQAXwaiBaMFXwajBZUGQwNGA8gFQwPIBccFjgCNADcGjgA3Bl4GeAgyALYFeAi2BYMIgAgbALQFgAi0BYQIJQQLBMwFJQTMBc4FHgQEBMsFHgTLBc0FPwQlBM4FPwTOBdAFOAQeBM0FOATNBc8FWQQ/BNAFWQTQBdIFUgQ4BM8FUgTPBdEFcwRZBNIFcwTSBdQFbARSBNEFbATRBdMFjQRzBNQFjQTUBdYFhgRsBNMFhgTTBdUFhgTVBdcFhgTXBaUEpgSNBNYFpgTWBdgFpwTBBNoFpwTaBdgFoAS6BNkFoATZBdcFugTUBNsFugTbBdkFwQTbBNwFwQTcBdoF2wT1BN4F2wTeBdwF1ATuBN0F1ATdBdsFFAX9BPwEFAX8BBUFGgX3BPgEGgX4BBkF4AXpBOoE4AXqBN8F3QUSBR4F3QUeBfMEIQXwBPEEIQXxBCAFHAX1BP0EHAX9BBQFEQXeBfUEEQX1BBwFywLMAlwFywJcBV0FHgC0BeUFHgDlBW0FNQC2BeYFNQDmBXQFWACGBecFWADnBbkFUQCMBegFUQDoBbgF2wLdAtQC2wLUAtMCQQZfBpUGQQaVBjcGxQVQAT8BxQU/AR8BrAUhARcBrAUXARYBHwFvAU8BHwFPAcUFsAVVAToBsAU6AfAFIgavBm4GIgZuBlgF7gUgAZkF7gWZBfEFVQGwBa0FVQGtBVYB0wLSAtgC0wLYAtsC8QX4BbEF8QWxBe4F3gLYAtIC3gLSAtEC0QLaAmMD0QJjA94CYgNjA9oCYgPaAtkCJwEoAZoFJwGaBZsFFAEnAZsFFAGbBZgFmAWfBU8BmAVPARQBxQVPAZ8FxQWfBekF6QWdBVAB6QVQAcUFoQC4AMsAoQDLAMUAIAFRAZ4FIAGeBZkFLwViA9kCLwXZAjAFMAXVAvQFMAX0BS8F9QX0BdUC9QXVAsgC9gX1BcgC9gXIAlcFVwXHAvcFVwX3BfYFxwJ4AWgGxwJoBvcF+AWpBaoF+AWqBbEFqAbzBWUDqAZlA6cG+AXLALgA+AW4AKkFbgPABXsAbgN7AHUAWwVcBcwCWwXMAtAC0ALPAloF0AJaBVsFmQbKBcAFmQbABW4DzwLNAlkFzwJZBVoFzQLOAlgFzQJYBVkFmAa8BcoFmAbKBZkGFwYzBjQGFwY0BgAGWAXOAiMGWAUjBiIGIAYfBiIGIAYiBiMGHwYgBh0GHwYdBhwGHAYdBhoGHAYaBhkGFwYWBhkGFwYZBhoG/gUWBhcG/gUXBgAGjwaQBnQDjwZ0Ay4FPAY5BggGPAYIBgMGgwB9AKQFgwCkBaUFfQB3AKYFfQCmBaQFQAY1BgIGQAYCBgEGZwamBXcAZwZ3ANYAPQYNBg4GPQYOBjwGNQY6BgoGNQYKBgIGPwYSBgsGPwYLBjgGOwYMBg0GOwYNBj0GOAYLBgwGOAYMBjsGPgY6Bg8GPgYPBhAGQgZHBhEGQgYRBg4GPgYQBhIGPgYSBj8GDQZDBkIGDQZCBg4GDAZEBkMGDAZDBg0GqgarBhYGqgYWBv4FGgYyBjMGGgYzBhcGqwasBhkGqwYZBhYGrAatBhwGrAYcBhkGZQZnBtYAZQbWALYAtgBsA2MGtgBjBmUGrQauBh8GrQYfBhwGrgavBiIGrgYiBh8GLwYwBgwBLwYMAQ0BMAYpBgsBMAYLAQwBAQEAAQcBAQEHASEGAgEBASEGAgEhBh4GwQUCAR4GwQUeBhsGGwYYBgMBGwYDAcEFGAYVBmcDGAZnAwMBFQaoBdsAFQbbAGcDMQYvBg0BMQYNAcIF/AAnBiYG/AAmBvsA+gAoBicG+gAnBvwA7wAkBioG7wAqBvAA8gAlBisG8gArBvEA8QArBiQG8QAkBu8A8AAqBigG8AAoBvoACwEpBiwGCwEsBggBCAEsBi0GCAEtBgkBCQEtBi4GCQEuBgoBwgUOATIGwgUyBjEGDgFvAzMGDgEzBjIGbwPgAjQGbwM0BjMGjABBBjcGjAA3Bo0AAAY0BjYGAAY2Bv8FDgYRBjkGDgY5BjwGEwYUBjUGEwY1BkAGBAY9BjwGBAY8BgMGFAYPBjoGFAY6BjUGBwY/BjgGBwY4BgYGBQY7Bj0GBQY9BgQGBgY4BjsGBgY7BgUGCQYKBjoGCQY6Bj4GCQY+Bj8GCQY/BgcGCwZFBkQGCwZEBgwGYQZjBmwDYQZsA6AFYAZhBqAFYAagBaEFlwX5BWAGlwVgBqEFlwX8BfoFlwX6BfkFQAYBBvsFQAb7BfIFEgZGBkUGEgZFBgsGEAZIBkYGEAZGBhIGEAYPBkkGEAZJBkgGiQaOBkcGiQZHBkIGDwYUBkoGDwZKBkkGkQaQBkkGkQZJBkoGNgY0BuACNgbgAt8C+ABLBk0G+ABNBvYA9gBNBk4G9gBOBvcADwFPBlAGDwFQBhAB8gBMBlAG8gBQBgoBCAEJAU8GCAFPBlUG9wBOBlsG9wBbBrQDDQEMAVIGDQFSBlEGDAELAVMGDAFTBlIGwgUNAVEGwgVRBlwGCwEIAVUGCwFVBlMG3wLgAlcG3wJXBlYG4AJvA1gG4AJYBlcGtgNaBlkGtgNZBrUDtANbBloGtANaBrYDDgFUBlgGDgFYBm8DDgHCBVwGDgFcBlQGVgZfA14DVgZeA+ECRgaNBowGRgaMBkUGjgBeBuoFjgDqBboFugXqBV0GugVdBo8AowW8BZgGowWYBpUGdwB7AMAFdwDABdYA/gUABv8F/gX/Bf0FZQPzBfIFZQPyBfsF+QWpBbgA+QW4AGAG9wX7BQEG9wUBBvYFAQYCBvUFAQb1BfYFYQZgBrgAYQa4AKEAoQBiBmMGoQBjBmEGAgYKBvQFAgb0BfUFCgYJBi8FCgYvBfQFvgViBqEAvgWhAMUACQYHBmIDCQZiAy8FYgZkBmUGYgZlBmMGYwNiAwcGYwMHBgYGvgXKAGQGvgVkBmIGZgZkBsoAZgbKAMYAogBmBsYAogDGAMcAZgZnBmUGZgZlBmQGZwZmBqIAZwaiAKYF3gJjAwYG3gIGBgUG2ALeAgUG2AIFBgQGBAYDBtsCBAbbAtgCAwYIBt0CAwbdAtsCpwZlA2gGpwZoBrAGXAVbBWsGXAVrBmoGhweGB3AGhwdwBnEGgAZyBnEGgAZxBoEGfwZzBnIGfwZyBoAGjAeJB3MGjAdzBnQGjweMB3QGjwd0BnUGkwePB3UGkwd1BnYGlweTB3YGlwd2BncGlAeXB3cGlAd3BngGewZ6BnkGewZ5BngGdAZzBn8GdAZ/Bn4GcQZwBoIGcQaCBoEGdwZ2BnwGdwZ8BoMGeAZ3BoMGeAaDBnsG7wOABoEG7wOBBtwDdQZ0Bn4GdQZ+Bn0GdgZ1Bn0GdgZ9BnwGWwN/BoAGWwOABu8DyAODA3oGyAN6BnsGaAZlA/sFaAb7BfcFhgaEBoUGhgaFBocGQAbyBYYGQAaGBhMGhAaGBvIFhAbyBfMFqAayBoQGqAaEBvMFhgaHBogGhgaIBhMGiAZKBhQGiAYUBhMGRQaMBosGRQaLBkQGRAaLBooGRAaKBkMGQwaKBokGQwaJBkIGSAaPBo0GSAaNBkYGSAZJBpAGSAaQBo8GeAPcAo4GeAOOBokG4QJ0A5AG4QKQBpEG/QX/BZMG/QWTBpQGlgaXBusFlgbrBacFkQZKBogGkQaIBpIGlwaiBcAAlwbAAOsFkQaSBjYGkQY2Bt8ClwWXBpYGlwWWBvwFogWXBpcFogWXBaEFkgaTBv8Fkgb/BTYG4QKRBt8C4QLfAlYGhwaTBpIGhwaSBogGXgaYBpkGXgaZBuoFkwaHBoUGkwaFBpQGpwXrBdsApwXbAKgF1QDbAOsF1QDrBcAAwABtA2oDwABqA9UAbQO/ALcAbQO3AGoDigC3AL8AigC/AIsAiwBNAEwAiwBMAIoAiQVMAE0AiQVNAIgFiAUnACYAiAUmAIkFJQAmACcAJQAnACgAbwUlACgAbwUoAHAFHQYxBjIGHQYyBhoGHQYgBi8GHQYvBjEGIAYjBjAGIAYwBi8GKQYwBiMGKQYjBs4CLAYpBs4CLAbOAs0CLQYsBs0CLQbNAs8CLgYtBs8CLgbPAtACGQX4BPsEGQX7BBYF8ATWBNcE8ATXBPEE1gS8BL0E1gS9BNcEowS9BLwEowS8BKIEigSjBKIEigSiBIkEiQRvBHAEiQRwBIoEbwRVBFYEbwRWBHAEVQQ7BDwEVQQ8BFYEOwQhBCIEOwQiBDwEIQQHBAgEIQQIBCIEfQgIBAcEfQgHBH4IcAUpACQAcAUkAG8F0ALMAiUG0AIlBi4GKwYlBswCKwbMAssCJAYrBssCJAbLAsoCKgYkBsoCKgbKAskCyQLzACgGyQIoBioG8wD1ACcG8wAnBigG9QD0ACYG9QAmBicG6QTgBRgF6QQYBfkE8QTXBNgE8QTYBPIE4wT9BPUE4wT1BNsEbQPAAKIFbQOiBV8GXwZBBr8AXwa/AG0DiwC/AEEGiwBBBowAjABOAE0AjABNAIsAXQZuA3UAXQZ1AHAAjwBdBnAAjwBwAGsAUQCPAGsAUQBrAGMAoQbiBRgFoQYYBQkFowahBggFowYIBQsFoQYJBQcFoQYHBQgFCQWfBqAGCQWgBgcFnwaeBg4FnwYOBaAGngYGBQoFngYKBQ4FogYKBQYFogYGBZ0GnQacBgwFnQYMBaIGDQUMBZwGDQWcBgMFBQUNBQMFBQUDBQ8FEAUFBQ8FEAUPBZoGmgb/BAQFmgYEBRAF/wQABZsG/wSbBgQFAgWbBgAFAgUABQEF1wS9BL4E1wS+BNgEpAS+BL0EpAS9BKMEowSKBIsEowSLBKQEcQSLBIoEcQSKBHAEcARWBFcEcARXBHEEVgQ8BD0EVgQ9BFcEIwQ9BDwEIwQ8BCIECQQjBCIECQQiBAgEewgJBAgEewgIBH0IcQUsACkAcQUpAHAFcAUoACsAcAUrAHEFKAAnACoAKAAqACsAigUqACcAigUnAIgFiAVNAE4AiAVOAIoFjAVRAGMAjAVjAH0FfQVKADMAfQUzAIwFNAAzAEoANABKAEkAdAU0AEkAdAVJAHsFewVIADUAewU1AHQFcggTBAwEcggMBHMIJgQMBBMEJgQTBC0EQAQmBC0EQAQtBEcERwRhBFoERwRaBEAEdARaBGEEdARhBHsEewSVBI4EewSOBHQElQSvBKcElQSnBI4EwQSnBK8EwQSvBMkEyQTjBNsEyQTbBMEE/QWpBqoG/QWqBv4FhAayBrEGhAaxBoUGlAaFBrEGlAaxBrMGlAazBqkGlAapBv0FsAZoBngBsAZ4AXQBdgF0AXgBdgF4AXkBdwFrAZgBdwGYAZsBwgHGAWUBwgFlAWQBewF8AWkBewFpAXEBvga/BmMBvgZjAWQByAFjAbQGyAG0BpkBuga7BnYBugZ2AXcB5gHgAbUG5gG1BrYGlgFyAbUGlgG1BuAB5gG2BrcG5gG3BuwBMgW4BnUBMgV1AZQBVQW5BnEBVQVxAZIBkwFpAbgGkwG4BjIFlwFwAbkGlwG5BlUFdgF5AWsBdgFrAXcBoQGjAdUBoQHVAcEB8QGhAcEB8QHBAfgB+AHAAZ8B+AGfAfEBnQGfAcABnQHAAb8BmwGdAb8BmwG/AZoBdwGbAZoBdwGaAboGsAZ0Ae8FsAbvBe4FdgG7Bu8FdgHvBXQB7gWxBacG7gWnBrAGsQWqBagGsQWoBqcGqgX6BbIGqgWyBqgG+gX8BbEG+gWxBrIG/AWWBrMG/AWzBrEGqQazBpYGqQaWBqcFpwWoBaoGpwWqBqkGagG8Br0GagG9BmUBZAFlAb0GZAG9Br4GYwG/BsAGYwHABrQGsAXwBb8GsAW/Br4G1QEEAs4G1QHOBtAG+QHPBscG+QHHBsUB0QbSBrQG0Qa0BsAGxAHGBs8GxAHPBvkBmQHIBsUGmQHFBsMBtAbSBsgGtAbIBpkBwwHFBsYGwwHGBsQB1QHQBscG1QHHBsEBBAIVAs0GBALNBs4GFQImAsQGFQLEBs0GJgI3AsMGJgLDBsQGNwJIAsIGNwLCBsMGSAJZAsEGSALBBsIGWQJqAswGWQLMBsEGagJ7AssGagLLBswGewKMAsoGewLKBssGjAKdAskGjALJBsoGnQKuAtQGnQLUBskGrgK/AtMGrgLTBtQGuwa6BtIGuwbSBtEG7wXtBWgB7wVoAWYB7wW7BtEG7wXRBu0FwAavBe0FwAbtBdEGvALCAtMGvALTBrYCwgLBAr4CwgK+AtMGvgLEAsUCvgLFAr0CwQLAAsQCwQLEAr4CwALGAsMCwALDAsQClQKmAq4ClQKuAp0CnQKMAoQCnQKEApUCjAJ7AnMCjAJzAoQCewJqAmICewJiAnMCagJZAlECagJRAmICQAJRAlkCQAJZAkgCSAI3Ai8CSAIvAkACNwImAh4CNwIeAi8CJgIVAg0CJgINAh4CFQIEAqUBFQKlAQ0CowGlAQQCowEEAtUBqwaqBqgFqwaoBRUGrAarBhUGrAYVBhgGrQasBhgGrQYYBhsGrgatBhsGrgYbBh4GrwauBh4GrwYeBiEGbgavBiEGbgYhBgcBBwEEAW0GBwFtBm4GBAEFAWwGBAFsBm0GBQEGAWsGBQFrBmwGagZrBgYBagYGAegA6ADnAGkG6ABpBmoG5wDlAGED5wBhA2kG5QDmAKQG5QCkBmED5gDsAG8G5gBvBqQG7ADuAKUG7AClBm8G7gDtAKYG7gCmBqUGngPcBtsGngPbBp8DnAPgBt8GnAPfBp0D2wPjBuEG2wPhBqADmwPdBuAGmwPgBpwDmgPeBuIGmgPiBswD8gPkBuMG8gPjBtsDnwPbBuQGnwPkBvIDSgOhA94GSgPeBtoG3gaaA0sD3gZLA9oGyQPKA40DyQONA4YDhQOMA8oDhQPKA8kDjgeYB/AGjgfwBhEB8wbRA7oD8wa6A/IGuQPxBvIGuQPyBroD8Qb1BvYG8Qb2BvIGmAeZB/QGmAf0BvAG9wbzBvIG9wbyBvYG9Qb5BvoG9Qb6BvYGmQeaB/gGmQf4BvQG+wb3BvYG+wb2BvoGegYAB/8Gegb/BnkGlQebB/4GlQf+BoUDVQP8Bv0GVQP9BoMDAAd6BoMDAAeDA/0GVQPiAoIDVQOCA/wGTAOMA4UDTAOFA/4GRwNIA/QGRwP0BvgG8Ab0BkgD8AZIAw8B+Qb1BrED+QaxA0kDuQOwA84DuQPOA/EGzgOxA/UGzgP1BvEGDwEQAREBDwERAfAGRANHA/gGRAP4BgEHPANFA0QDPANEAwEHXAhCA0oDXAhKA1IIUQhNA0wDUQhMA1MIXQjHBTwDXQg8A1QIQAgHBwwHQAgMBz8IXwiCA0MDXwhDA1YIYAgAB/0GYAj9BlcIRggOBxcHRggXB0UIRAgWBxUHRAgVB0cIYwj7BvoGYwj6BlkIVAg8AwEHVAgBB2EITAgFBw8HTAgPB0sIQggKBxIHQggSB00ISwgPBxAHSwgQB0gIUwhMA/4GUwj+BlsITQgSBxMHTQgTB0MITwicBw4HTwgOB0YISggNBwcHSggHB0AIUghKA9oGUgjaBl4IPggLBwQHPggEB0EIUAidBxQHUAgUB04IJwcRBxAHJwcQByYHIAcKBwQHIAcEBxoHGAcCBxcHGAcXBy0HFgcsBysHFgcrBxUHDwclByYHDwcmBxAHIQcLBwIHIQcCBxgHDQcjBx0HDQcdBwcHCgcgBygHCgcoBxIHnAeeByQHnAckBw4HHAcGBwwHHAcMByIHHwcJBwgHHwcIBx4HHgcIBxQHHgcUByoHEgcoBykHEgcpBxMHBwcdByIHBwciBwwHCwchBxoHCwcaBwQHBQcbByUHBQclBw8HnQefByoHnQcqBxQHGQcDBwYHGQcGBxwHDgckBy0HDgctBxcHLAcWBxMHLAcTBykHGwcxBzsHGwc7ByUHnwehB0AHnwdAByoHLwcZBxwHLwccBzIHJAc6B0MHJAdDBy0HQgcsBykHQgcpBz8HPQcnByYHPQcmBzwHNgcgBxoHNgcaBzAHLgcYBy0HLgctB0MHLAdCB0EHLAdBBysHJQc7BzwHJQc8ByYHNwchBxgHNwcYBy4HIwc5BzMHIwczBx0HIAc2Bz4HIAc+BygHngegBzoHngc6ByQHMgccByIHMgciBzgHNQcfBx4HNQceBzQHNAceByoHNAcqB0AHKAc+Bz8HKAc/BykHHQczBzgHHQc4ByIHIQc3BzAHIQcwBxoH5AeiB1AH5AdQB/sHAQhUB1UHAQhVB/gHAAhJB04HAAhOB8wHBwhNB0YHBwhGB/UHBghHB1EHBghRB/QH4wejB1YH4wdWBwII+wdQB1kH+wdZB8gHxwdYB1cHxwdXBwUI9AdRB1IH9AdSBwQI8wdPB0kH8wdJBwAIzwdMB1QHzwdUBwEIKwhEB1kHKwhZByEILghNB0QHLghEBysIMghIB04HMghOBycIMwhLB0oHMwhKBygIKAhKB1YHKAhWBykINghFB0gHNghIBzIIIghYB1UHIghVBzQIJghTB1IHJghSBy0IJQhMB0YHJQhGBzUIgQfmB9EHgQfRB3kHcwdwB8sHcwfLB30HxgeFB38Hxgd/B9MH5geBB6cH5genB/AHcQdyB3YHcQd2B9sHfgfSB+sHfgfrB4QH6geDB3cH6gd3B9wHeQfRB9AHeQfQB3gHhAfrB9MHhAfTB38H5QeAB6kH5QepB9YH5weCB4MH5weDB+oHpgfvB8oHpgfKB3wHcgdxB9wHcgfcB3cHgwdgB2wHgwdsB3cHggdhB2AHggdgB4MHhQdeB2QHhQdkB38HpAdzB30HpAd9B2YHcwekB2kHcwdpB3oHYgeBB3kHYgd5B2oHZQd+B4QHZQeEB18HgAdjB1oHgAdaB6kHZwd8B3sHZwd7B2gHbgd1B3YHbgd2B20HqQdaB28HqQdvB3QHgQdiB1wHgQdcB6cHegdpB2gHegdoB3sHdQduB2sHdQdrB3gHZgd9B3QHZgd0B28HqAdbB14HqAdeB4UHpQdyB3cHpQd3B2wHXQemB3wHXQd8B2cHBgj0BzsHBgg7BzEH9AcECDwH9Ac8BzsHPQc8BwQIPQcECM0HoAc9B80HoAfNB+QH5Af7BzoH5Ac6B6AH+wfIB0MH+wdDBzoHLgdDB8gHLgfIB84HcgaIB4cHcgaHB3EGcwaJB4gHcwaIB3IG0AONB4oH0AOKB88D0APRA44H0AOOB40HzwOKB4sHzwOLB9ID2QOSB5AH2QOQB9MDeAZ5BpUHeAaVB5QHsgOzA5EHsgORB4sH1AOSB5YH1AOWB+IA4gCWB5EH4gCRB7MD4QOLA4YH4QOGB4cHiQOKA4kHiQOJB4wHiAOJA4wHiAOMB48HhwOIA48HhwOPB5MHhgOHA5MHhgOTB5cHyQOGA5cHyQOXB5QH0QPzBpgH0QOYB44H8wb3BpkH8waZB5gH9wb7BpoH9waaB5kHeQb/BpsHeQabB5UHSQgRB5wHSQicB08IRwgVB50HRwidB1AIEQcnB54HEQeeB5wHFQcrB58HFQefB50HKwdBB6EHKwehB58HJwc9B6AHJwegB54HzQdTB6IHzQeiB+QHBQhXB6MHBQijB+MHYweAB6cHYwenB1wHXweEB38HXwd/B2QHagd5B3gHagd4B2sHcgelB20HcgdtB3YHNwcuB84HNwfOBwcIBwj1BzAHBwgwBzcHIgiuB60HIgitBywIIwiwB68HIwivBy0IJAizB7IHJAiyBy8IJQi1B7QHJQi0BzAINwjAB7YHNwi2BzEIMAi0B70HMAi9BzQILwiyB7gHLwi4BycILgixB74HLgi+BzUIKgiqB7AHKgiwByMIOAjBB7wHOAi8BykIMQi2B6sHMQirByEIJgi3B8AHJgjABzcILAitB8EHLAjBBzgITAfPB/UHTAf1B0YHNgcwB/UHNgf1B88HzwcBCD4Hzwc+BzYHAQj4Bz8HAQg/Bz4HQgc/B/gHQgf4B8cHxwcFCEEHxwdBB0IHSgcDCAIISgcCCFYHoQdBBwUIoQcFCOMHfAfKB94HfAfeB3sH1gepB3QH1gd0B9kHWAfHB/gHWAf4B1UH1QeoB4UH1QeFB8YHTQcHCM4HTQfOB0QHSwf5BwMISwcDCEoH4wcCCEAH4wdAB6EHSAf6B8wHSAfMB04HNAdABwIINAcCCAMIUwfNBwQIUwcECFIHRAfOB8gHRAfIB1kHNQc0BwMINQcDCPkHRQfJB/oHRQf6B0gH8wcACDMH8wczBzkHAAjMBzgHAAg4BzMHMgc4B8wHMgfMB/oHLwcyB/oHLwf6B8kHdQfaB9sHdQfbB3YHcAdzB3oHcAd6B90H3Qd6B3sH3Qd7B94HgAflB/AHgAfwB6cH3QfeB8UH3QfFB8QHfQfLB9kHfQfZB3QHcAfdB8QHcAfEB+0H7Qf9B8sH7QfLB3AH/QfDB9kH/QfZB8sH1gfZB8MH1gfDB/IH5QfWB/IH5QfyB+gH6Af/B/AH6AfwB+UH5gfwB/8H5gf/B+kH6QfiB9EH6QfRB+YH4gfhB9AH4gfQB9EH2gfQB+EH2gfhB8IH2gd1B3gH2gd4B9AHwgf3B9sHwgfbB9oHcQfbB/cHcQf3B+4H7gf2B9wH7gfcB3EH6gfcB/YH6gf2B9cH5wfqB9cH5wfXB9QH3wfYB+sH3wfrB9IH2AfgB9MH2AfTB+sHxgfTB+AHxgfgB+wH1QfGB+wH1QfsB/EH/gf8B8oH/gfKB+8H/AfFB94H/AfeB8oHHQgeCPYHHQj2B+4HFwgVCMUHFwjFB/wHWwddB6oHWweqB78HEQgdCO4HEQjuB/cHEggRCPcHEgj3B8IHWweoB6YHWwemB10HFggVCAoIFggKCAkIGQgbCAoIGQgKCAgI/gfvB9UH/gfVB/EHDQgWCAkIDQgJCAsIGAgNCAsIGAgLCAwIFAj/B+gHFAjoBwwICwgJCBoICwgaCBMIqAfVB+8HqAfvB6YHCQgKCBsICQgbCBoIEwgaCA8IEwgPCB8ICAgKCBUICAgVCBcIxAfFBxUIxAcVCBYI7QfEBxYI7QcWCA0I/QftBw0I/QcNCBgIDwgOCB4IDwgeCB0IEAgOCBsIEAgbCBkIDAgLCBMIDAgTCBQI8QfsBwgI8QcICBcI7AfgBxkI7AcZCAgIGggbCA4IGggOCA8IGAjyB8MHGAjDB/0H1AfXBxwI1AccCN8HEAgZCOAHEAjgB9gHHAgeCA4IHAgOCBAIFAgTCB8IFAgfCCAI1wf2Bx4I1wceCBwIIAgfCBEIIAgRCBIIHwgPCB0IHwgdCBEIIAjpB/8HIAj/BxQIDAjoB/IHDAjyBxgIwgfhB+IHwgfiBxIIEgjiB+kHEgjpByAIrAcrCCEIrAchCKsHsQcuCCsIsQcrCKwHuQcyCCcIuQcnCLgHuwczCCgIuwcoCLoHugcoCCkIugcpCLwHvwc2CDIIvwcyCLkHrgciCDQIrgc0CL0HtwcmCC0ItwctCK8HtQclCDUItQc1CL4HWAciCCwIWAcsCFcHUQcjCC0IUQctCFIHTwckCC8ITwcvCEkHTAclCDAITAcwCFQHogc3CDEIogcxCFAHVAcwCDQIVAc0CFUHSQcvCCcISQcnCE4HTQcuCDUITQc1CEYHRwcqCCMIRwcjCFEHowc4CCkIowcpCFYHUAcxCCEIUAchCFkHUwcmCDcIUwc3CKIHVwcsCDgIVwc4CKMHtwevB2gHtwdoB2kHwAe3B2kHwAdpB6QHpAdmB7YHpAe2B8AHZgdvB6sHZgerB7YHrAerB28HrAdvB1oHsQesB1oHsQdaB2MHYwdcB74HYwe+B7EHtQe+B1wHtQdcB2IHYgdqB7QHYge0B7UHagdrB70Hage9B7QHrge9B2sHrgdrB24HbgdtB60HbgetB64HwQetB20HwQdtB6UHpQdsB7wHpQe8B8EHuge8B2wHugdsB2AHuwe6B2AHuwdgB2EHZQdfB7IHZQeyB7MHXwdkB7gHXwe4B7IHuQe4B2QHuQdkB14Hvwe5B14HvwdeB1sHXQdnB7AHXQewB6oHZwdoB68HZwevB7AHAwc7CDoIAwc6CAYHCQc5CDwICQc8CAgHCwc+CD0ICwc9CAIHVQhACD8IVQg/CF4ICgdCCEEICgdBCAQHFgdECEMIFgdDCBMHLwfJBwYILwcGCDEHWAhGCEUIWAhFCGEIYAhECEcIYAhHCGIIEQdJCEgIEQdICBAHAgc9CEUIAgdFCBcHWghMCEsIWghLCGUIXwhCCE0IXwhNCGYIZQhLCEgIZQhICFkIyQdFB0cHyQdHBwYICAc8CE4ICAdOCBQHZghNCEMIZghDCFcIZwhPCEYIZwhGCFgIZAhKCEAIZAhACFUIBgc6CD8IBgc/CAwHXQg+CEEIXQhBCFYIaAhQCE4IaAhOCFsIYwhJCE8IYwhPCGcIYghHCFAIYghQCGgIOwhcCFIIOwhSCDoIOQhRCFMIOQhTCDwIPghdCFQIPghUCD0IQghfCFYIQghWCEEIRAhgCFcIRAhXCEMISQhjCFkISQhZCEgIPQhUCGEIPQhhCEUIPAhTCFsIPAhbCE4IOghSCF4IOgheCD8I3wfSB+cH3wfnB9QHSwNVCF4ISwNeCNoGKghHB0UHKghFBzYI+AZYCGEI+AZhCAEHAAdgCGIIAAdiCP8GSQNaCGUISQNlCPkGggNfCGYIggNmCPwG+QZlCFkI+QZZCPoGKgg2CL8HKgi/B6oH/AZmCFcI/AZXCP0GmgdnCFgImgdYCPgG5QZkCFUI5QZVCEsDxwVdCFYIxwVWCEMDmwdoCFsImwdbCP4G+wZjCGcI+wZnCJoH/wZiCGgI/wZoCJsHHAgQCNgHHAjYB98H8QcXCPwH8Qf8B/4HggfnB9IHggfSB34HYQeCB34HYQd+B2UHZQezB7sHZQe7B2EHMwi7B7MHMwizByQIJAhPB0sHJAhLBzMI+QdLB08H+QdPB/MHNQf5B/MHNQfzBzkHHwc1BzkHHwc5ByMHIwcNBwkHIwcJBx8HOQgJBw0HOQgNB0oIUQg5CEoIUQhKCGQIZAjlBk0DZAhNA1EI5QbnBpMD5QaTA00DywOTA+cGywPnBu0G7QbmBpQD7QaUA8sD5gbqBpUD5gaVA5QDMQcbBxkHMQcZBy8HAwcZBxsHAwcbBwUHOwgDBwUHOwgFB0wIXAg7CEwIXAhMCFoIWghJA0IDWghCA1wIPQNCA0kDPQNJA7ED1wY9A7ED1waxA84DQAPXBs4DQAPOA7ADQQNAA7ADQQOwA68D1QZBA68D1QavA04DPgPVBk4DPgNOA1EDPwM+A1EDPwNRA08D2QY/A08D2QZPA/YD2AbZBvYD2Ab2A94D1gbYBt4D1gbeA1AD6gbpBpYD6gaWA5UD6QboBpcD6QaXA5YD6AbsBpgD6AaYA5cD8wOYA+wG8wPsBu8G7wbuBt8D7wbfA/MD7gbrBpkD7gaZA98DAABqCGkIAABpCAEAAARsCGsIAARrCAEE/wNtCGwI/wNsCAAE/gNuCG0I/gNtCP8D/QNvCG4I/QNuCP4DDQRwCGkIDQRpCPwDEwRyCHEIEwRxCBIEZgB1CHQIZgB0CD8AEgRxCHYIEgR2CBEEzAWDCHMIzAVzCAwEEQR2CHQIEQR0CBAECgR5CHgICgR4CAsEFAR1CHoIFAR6CA8ECQR7CHkICQR5CAoEDwR6CHwIDwR8CA4EDgR8CHAIDgRwCA0EBgR/CH4IBgR+CAcEywWECHcIywV3CAUEAwSBCIAIAwSACAQE+wNqCG8I+wNvCP0DAgSCCIEIAgSBCAMEAQRrCIIIAQSCCAIEIQB/CHcIIQB3CB4ACwR4CIMICwSDCMwFBASACIQIBASECMsFKQB9CH4IKQB+CCQALAB7CH0ILAB9CCkASAByCHMISABzCDUAkQ2QDYYIkQ2GCIUIiQiKCIgIiQiICIcIkg2MCIcIkg2HCJENjAiNCIkIjAiJCIcIjwiQCI0IjwiNCIwIkw2PCIwIkw2MCJINkgiTCJAIkgiQCI8IlA2SCI8IlA2PCJMNlQiWCJMIlQiTCJIIlQ2VCJIIlQ2SCJQNmAiZCJYImAiWCJUIlg2YCJUIlg2VCJUNmwicCJkImwiZCJgIlw2bCJgIlw2YCJYNngifCJwIngicCJsImA2eCJsImA2bCJcNoQiiCJ8IoQifCJ4ImQ2hCJ4ImQ2eCJgN3Q3cDaII3Q2iCKEIDw7dDaEIDw6hCJkNqgirCKgIqgioCKcInA2qCKcInA2nCJsNnw2zCLAInw2wCJ4NswiyCK8IswivCLAIoA22CLMIoA2zCJ8Ntgi1CLIItgiyCLMIEA7fDbYIEA62CKAN3w3hDbUI3w21CLYIog27CIYIog2GCJANvQi8CIgIvQiICIoIwAi/CLwIwAi8CL0Iow2+CLsIow27CKINwwjCCL8Iwwi/CMAIpA3BCL4IpA2+CKMN6gjpCMII6gjCCMMIqQ3rCMEIqQ3BCKQNyQjICMUIyQjFCMYIpg3HCMQIpg3ECKUNzAjLCMgIzAjICMkIpw3KCMcIpw3HCKYNzwjOCMsIzwjLCMwIqA3NCMoIqA3KCKcNtg27DagItg2oCKsIEg66DbUIEg61COENug24DbIIug2yCLUIuA3UCNMIuA3TCLcNEQ60DaIIEQ6iCNwNtA2yDZ8ItA2fCKIIsg2xDZwIsg2cCJ8IsQ2wDZkIsQ2ZCJwIsA2vDZYIsA2WCJkIrw2uDZMIrw2TCJYIww2tDY0Iww2NCJAIwQ3CDYoIwQ2KCIkIwg3ADb0Iwg29CIoIrQ3BDYkIrQ2JCI0Iqw2sDcMIqw3DCMAIwA2rDcAIwA3ACL0Irg3XCOEIrg3hCMMNvg2/DckIvg3JCMYIvw29DcwIvw3MCMkIvQ2qDc8IvQ3PCMwIvA3sCOUIvA3lCL4NxgjFCOkIxgjpCOoIpQ3ECOsIpQ3rCKkNrA3kCOwIrA3sCLwN8QjtCOUI8QjlCOwI7QjuCOYI7QjmCOUI7gjvCOcI7gjnCOYI7wjwCOgI7wjoCOcI+wj3CPII+wjyCPYI+Aj5CPQI+Aj0CPMI+Qj6CPUI+Qj1CPQI9wj4CPMI9wjzCPIIAQn9CPcIAQn3CPsI/Qj+CPgI/Qj4CPcI/gj/CPkI/gj5CPgI/wgACfoI/wj6CPkIBwkDCf0IBwn9CAEJ/AgACQYJ/AgGCQIJAwkECf4IAwn+CP0IBAkFCf8IBAn/CP4IBQkGCQAJBQkACf8IiACEAAMJiAADCQcJAgkGCYcAAgmHAIMAhACFAAQJhAAECQMJhQCGAAUJhQAFCQQJhgCHAAYJhgAGCQUJ0wjUCAwJ0wgMCQsJDQkMCdQIDQnUCNUI5A0NCdUI5A3VCOINCQkICdAICQnQCNEIEgkRCdkIEgnZCNoIFAkTCdsIFAnbCNwIEQkQCdgIEQnYCNkIEwkSCdoIEwnaCNsIEAkPCdcIEAnXCNgIGQkYCeAIGQngCOEIGgkbCeMIGgnjCOIIGAkWCd4IGAneCOAIFwkaCeIIFwniCN8IGwkcCeQIGwnkCOMIFgkXCd8IFgnfCN4I8QjsCOQI8QjkCBwJ1wgPCRkJ1wgZCeEI9ggjCSQJ9ggkCfsI+wgkCSUJ+wglCQEJAQklCSYJAQkmCQcJBwkmCakABwmpAIgAMQkyCSwJMQksCSsJLgkxCSsJLgkrCSgJLwktCScJLwknCSkJMAkvCSkJMAkpCSoJLQkuCSgJLQkoCScJIwksCTIJIwkyCSQJPwk+CTYJPwk2CTcJPgk5CR0JPgkdCTYJQAk/CTcJQAk3CTgJOQk6CR4JOQkeCR0JOgk7CR8JOgkfCR4JKgkfCTsJKgk7CTAJSwlKCS8JSwkvCTAJMAk7CVAJMAlQCUsJSQlMCTEJSQkxCS4JTAlNCTIJTAkyCTEJVAlTCT4JVAk+CT8JUwlOCTkJUwk5CT4JVQlUCT8JVQk/CUAJTglPCToJTgk6CTkJSAlJCS4JSAkuCS0J6Q1VCUAJ6Q1ACecNTwlQCTsJTwk7CToJSglICS0JSgktCS8JJAkyCU0JJAlNCSUJJQlNCVgJJQlYCSYJJglYCdwAJgncAKkAXAlbCUoJXAlKCUsJWwlZCUgJWwlICUoJWQlaCUkJWQlJCUgJYwlkCV4JYwleCUwJXwlgCVoJXwlaCVkJTAleCVgJTAlYCU0JYglhCVsJYglbCVwJZAnqAOMAZAnjAF4JYQlfCVkJYQlZCVsJZQlmCWQJZQlkCWMJZgntAOoAZgnqAGQJcA5vDmkJcA5pCWoJbw5xDmcJbw5nCWkJcQ5yDmgJcQ5oCWcJeAl3CVQJeAlUCVUJdglzCU4JdglOCVMJdwl2CVMJdwlTCVQJdAl1CVAJdAlQCU8J6w14CVUJ6w1VCekNcwl0CU8JcwlPCU4Jewl8CXUJewl1CXQJegl7CXQJegl0CXMJfQl6CXMJfQlzCXYJXAlLCVAJXAlQCXUJXAl1CXwJXAl8CWIJcw50DoAJcw6ACX8JcA50DoYJcA6GCXAJTA5UDoAJTA6ACWoJeQ6DC4UJeQ6FCXMOiwuKC9oLiwvaC9sLJgGaCZwLJgGcC+wFjgmPCY0JjgmNCYwJ7g3tDY8J7g2PCY4JQwmNCY8JQwmPCUYJ7Q3oDUYJ7Q1GCY8JlwmYCZwLlwmcC9cNIwGYCUUJIwFFCckARQmYCZcJRQmXCUQJ1w2cC5oJ1w2aCZkJ7AWcC5gJ7AWYCSMBQgmRCdYNQgnWDUcJRAmXCY0JRAmNCUMJiAmJCZ4JiAmeCZ0JvwmuCa0JvwmtCcAJnwmgCaQJnwmkCaMJnQmeCaIJnQmiCaEJMwGkCaAJMwGgCS4BowmkCagJowmoCacJoQmiCaYJoQmmCaUJOAGoCaQJOAGkCTMBpwmoCawJpwmsCasJpQmmCaoJpQmqCakJPQGsCagJPQGoCTgBvAmTCdUJvAnVCdYJlAmvCb0JlAm9CbwJ2gnZCYgJ2gmICbYJswmyCbEJswmxCbAJtAm1CbIJtAmyCbMJnQm3CbYJnQm2CYgJoQm4CbcJoQm3CZ0JpQm5CbgJpQm4CaEJqQm6CbkJqQm5CaUJkwm7CboJkwm6CakJvAm9CbsJvAm7CZMJlAm1CbQJlAm0Ca8JrQmuCbIJrQmyCbUJrgmVCbEJrgmxCbIJnAUpAZwJnAWcCccN2QmxCZUJ2QmVCdwJiwnBCY4JiwmOCYwJ7g3wDcIJ7g3CCZAJkAnCCcMJkAnDCZIJ1AmtCbUJ1Am1CZQJ1A3VDSMO1A0jDiIOqwmsCcUJqwnFCcQJVwHFCawJVwGsCT0Brwm0CckJrwnJCcYJxgnQCb0Jxgm9Ca8JuQm6Cc4JuQnOCc0Jtgm3CcsJtgnLCcoJyAnJCbQJyAm0CbMJtwm4CcwJtwnMCcsJ2gm2CcoJ2gnKCdsJugm7Cc8JugnPCc4JxwnICbMJxwmzCbAJ0AnPCbsJ0Am7Cb0JuAm5Cc0JuAnNCcwJrgXYDcUJrgXFCVcB5gnYCd0J5gndCecJAgoDCt8JAgrfCeAJkwmpCaoJkwmqCdUJ1gnUCZQJ1gmUCbwJsAmxCdkJsAnZCdoJiAnZCdwJiAncCYkJsAnaCdsJsAnbCccJAQoCCuAJAQrgCeIJxwEzCtMJxwHTCWoBvAbaDtgNvAbYDa4FzgnPCfMJzgnzCfIJ7AntCckJ7AnJCcgJ9AnzCc8J9AnPCdAJxgnJCe0JxgntCeoJygnLCe8JygnvCe4JywnMCfAJywnwCe8J6gn0CdAJ6gnQCcYJ9QnrCccJ9QnHCdsJzAnNCfEJzAnxCfAJ2wnKCe4J2wnuCfUJzQnOCfIJzQnyCfEJ6wnsCcgJ6wnICccJ+An2CesJ+AnrCfUJ9gn3CewJ9gnsCesJ+wn5CfYJ+wn2CfgJ+Qn6CfcJ+Qn3CfYJ+An1Ce4J+AnuCe8J7An3CeoJ7AnqCe0J6gn3CfoJ6gn6CfQJ+gnyCfMJ+gnzCfQJ+QnxCfIJ+QnyCfoJ+wnwCfEJ+wnxCfkJ+AnvCfAJ+AnwCfsJ4gngCf0J4gn9CfwJ4AnfCf4J4An+Cf0J2AkFCgQK2AkECt0J2w7aDdgN2w7YDdoOBQoICgoKBQoKCgkKCQoKCgwKCQoMCgsKVApTCg4KVAoOCg0KDQoOChAKDQoQCg8KDwoQChIKDwoSChEKFgoXChQKFgoUChMKVgpXChcKVgoXChYKHAodChoKHAoaChkKHwogCh0KHwodChwKJAolCiYKJAomCicKKwoiCikKKwopCioKFQoECgUKFQoFCgkKCwoYChUKCwoVCgkKVApVChgKVAoYCgsKDwoeChsKDwobCg0KEQohCh4KEQoeCg8K3gn/CQAK3gkACtcJWAokCicKWAonClkKIgojCigKIgooCikKAQomCiUKAQolCgIK0gkvCjQK0gk0CtEJ4g7jDi0K4g4tCiwK7A7kDi4K7A4uCloK3A7dDtkN3A7ZDRkO7w7lDgcK7w4HCtgOXAo3CjIKXAoyClsKNQo2CjEKNQoxCjAKXQo6CjcKXQo3ClwKOAo5CjYKOAo2CjUKXgo9CjoKXgo6Cl0KOwo8CjkKOwo5CjgK/QHUAT0K/QE9Cl4K0gHTATwK0gE8CjsK7Q7kDjIK7Q4yCj8KNwpACj8KNwo/CjIKOgpBCkAKOgpACjcKPQpCCkEKPQpBCjoK1AHaAUIK1AFCCj0K5Q7iDiwK5Q4sCgcKMAoGCjQKMAo0CjUKLwo4CjUKLwo1CjQKOAovCjMKOAozCjsKxwHSATsKxwE7CjMKRQpGCiUKRQolCiQKQwpECiMKQwojCiIKXwpFCiQKXwokClgKAgolCkYKAgpGCgMKSAoDCkYKSApGCkwKRQpLCkwKRQpMCkYKXwpgCksKXwpLCkUKYApfCkQKYApECkoKQwpJCkoKQwpKCkQKYQpRCksKYQpLCmAKUQpSCkwKUQpMCksK1Q5NCkcK1Q5HCtQOSApMClIKSApSCk4KTwpQCkoKTwpKCkkKCwoMClMKCwpTClQKGQoaClcKGQpXClYKDQobClUKDQpVClQKIwpYClkKIwpZCigK4w7sDloK4w5aCi0KNgpcClsKNgpbCjEKOQpdClwKOQpcCjYKPApeCl0KPApdCjkK0wH9AV4K0wFeCjwKRApfClgKRApYCiMKSQpDCmcKSQpnCmYKUAphCmAKUApgCkoKZgplCk8KZgpPCkkKPwpACmIKPwpiCmMKQApBCmkKQAppCmIK7Q4/CmMK7Q5jCusOZgpnCnYKZgp2CnUKKwpnCkMKKwpDCiIKQgraAQgCQgoIAmgKQQpCCmgKQQpoCmkKbAptCiAKbAogCh8KZQoLAu0BZQrtAU8KagpuCiEKagohChEKYwpiCnEKYwpxCnIKbwpwCisKbworCioKdQp2CoUKdQqFCoQKaQpoCncKaQp3CngKdQp0CmUKdQplCmYKYgppCngKYgp4CnEKcAp2CmcKcApnCisK6w5jCnIK6w5yCuoOEQoSCmsKEQprCmoKcQp4CocKcQqHCoAKeAp3CoYKeAqGCocKhAqDCnQKhAp0CnUK6g5yCoEK6g6BCuEOfgp/CnAKfgpwCm8KeQp9Cm4KeQpuCmoKagprCnoKagp6CnkKcgpxCoAKcgqACoEKlAqTCoQKlAqECoUKfwqFCnYKfwp2CnAKewp8Cm0KewptCmwKjgqUCoUKjgqFCn8KigqLCnwKigp8CnsKhgoqAjsChgo7ApUKgAqHCpYKgAqWCo8KhwqGCpUKhwqVCpYKkwqSCoMKkwqDCoQK4Q6BCpAK4Q6QCuAOjQqOCn8KjQp/Cn4KiAqMCn0KiAp9CnkKeQp6CokKeQqJCogKgQqACo8KgQqPCpAKkwqUCqMKkwqjCqIKsgqxCqIKsgqiCqMKnQqjCpQKnQqUCo4KmQqaCosKmQqLCooKlQo7AkwClQpMAqQKjwqWCqUKjwqlCp4KlgqVCqQKlgqkCqUKogqhCpIKogqSCpMK4A6QCp8K4A6fCt8OnAqdCo4KnAqOCo0KlwqbCowKlwqMCogKiAqJCpgKiAqYCpcK7Ar7CrUC7Aq1AqQCkAqPCp4KkAqeCp8KpgqqCpsKpgqbCpcKlwqYCqcKlwqnCqYK3QrsCqQC3QqkApMCnwqeCq0KnwqtCq4KsQqyCsEKsQrBCsAKrAqyCqMKrAqjCp0KkwKCAs4KkwLOCt0KqAqpCpoKqAqaCpkKpApMAl0CpApdArMKggJxAr8KggK/Cs4KngqlCrQKngq0Cq0KpQqkCrMKpQqzCrQKsQqwCqEKsQqhCqIK3w6fCq4K3w6uCt4OqwqsCp0KqwqdCpwKswpdAm4CswpuAsIKvwpxAmACvwpgArAKrQq0CsMKrQrDCrwKtAqzCsIKtArCCsMKwAq/CrAKwAqwCrEK3g6uCr0K3g69CukOugq7CqwKugqsCqsKtQq5CqoKtQqqCqYKpgqnCrYKpgq2CrUKTwKhCrAKTwKwCmACrgqtCrwKrgq8Cr0K0ArPCsAK0ArACsEKuwrBCrIKuwqyCqwKoQpPAj4CoQo+ApIKtwq4CqkKtwqpCqgKygrQCsEKygrBCrsKkgo+Ai0CkgotAoMKxgrHCrgKxgq4CrcKwgpuAn8Cwgp/AtEKgwotAhwCgwocAnQKvArDCtIKvArSCssKwwrCCtEKwwrRCtIKzwrOCr8Kzwq/CsAK6Q69CswK6Q7MCugOyQrKCrsKyQq7CroKxArICrkKxAq5CrUKtQq2CsUKtQrFCsQKvQq8CssKvQrLCswK0ArfCt4K0AreCs8K7QreCt8K7QrfCu4K2QrfCtAK2QrQCsoKUQrvAfABUQrwAVIK1QrWCscK1QrHCsYK0Qp/ApAC0QqQAuAKywrSCuEKywrhCtoK0grRCuAK0grgCuEK3grdCs4K3grOCs8K6A7MCtsK6A7bCucO2ArZCsoK2ArKCskK0wrXCsgK0wrICsQKxArFCtQKxArUCtMKAQJhClAKAQJQCu4BzArLCtoKzAraCtsK4AqQAqEC4AqhAu8K2grhCvAK2grwCukK4QrgCu8K4QrvCvAK7QrsCt0K7QrdCt4K5w7bCuoK5w7qCuYO5wroCtkK5wrZCtgK4grmCtcK4grXCtMK0wrUCuMK0wrjCuIK2wraCukK2wrpCuoK/ArtCu4K/AruCv0K6AruCt8K6ArfCtkK1Q63BusB1Q7rAU0K5ArlCtYK5ArWCtUK8Qr1CuYK8QrmCuIK4grjCvIK4gryCvEK6grpCvgK6gr4CvkK9wr9Cu4K9wruCugK8wr0CuUK8wrlCuQK7wqhArIC7wqyAv4K6QrwCv8K6Qr/CvgK8ArvCv4K8Ar+Cv8K/Ar7CuwK/ArsCu0K5g7qCvkK5g75CvEO9gr3CugK9groCucKBQsGC/cKBQv3CvYKCwv8Cv0KCwv9CgwL+woKC8YC+wrGArUCAAsEC/UKAAv1CvEK8QryCgEL8QoBCwAL+goJCwEL+goBC/IKBgsMC/0KBgv9CvcKAgsDC/QKAgv0CvMK/gqyAsMC/grDAg0L+Ar/Cg4L+AoOCwcL/wr+Cg0L/woNCw4L/AoLCwoL/AoKC/sK8Q75CggL8Q4IC/AOCAv5CvgKCAv4CgcL8A4ACwEL8A4BCwkLBQsECwALBQsACwYLcg5+DnEJcg5xCWgJGwsaC0cKGwtHCk0KEAvoCekJEAvpCRwL/An9CSEL/AkhCyAL/wkTChQK/wkUCgAKIQv9Cf4JIQv+CRkLHQstCy8LHQsvCx4LKgspC5cLKguXC5YLMQsyCzALMQswCy4LMws0CzILMwsyCzELNQs2CzQLNQs0CzMLNws4CzYLNws2CzULOQs6CzgLOQs4CzcLPgs/Cz0LPgs9CzwLQAtBCz8LQAs/Cz4LQgtDC0ELQgtBC0ALRAtFC0MLRAtDC0ILKQsoC5gLKQuYC5cL7QvsC0gL7QtIC0kLSQtIC0sLSQtLC0wLTAtLC04LTAtOC08LUQtSC1ALUQtQCxgMSwsLAw8DSwsPA04LKwsqC5YLKwuWC5ULcAlvCW8OcAlvDnAOLgs9Cz8LLgs/CzELMQs/C0ELMQtBCzMLMwtBC0MLMwtDCzULNQtDC0ULNQtFCzcLMgs0C1QLMgtUC1MLOgs7C1gLOgtYC1cLOAs6C1cLOAtXC1YLNgs4C1YLNgtWC1ULNAs2C1ULNAtVC1QLUwtUC1oLUwtaC1kLVwtYC14LVwteC10LVAtVC1sLVAtbC1oLVQtWC1wLVQtcC1sLVgtXC10LVgtdC1wLWQtaC2ALWQtgC18LXQteC2QLXQtkC2MLWgtbC2ELWgthC2ALWwtcC2ILWwtiC2ELXAtdC2MLXAtjC2ILXwtgC2YLXwtmC2ULYwtkC2oLYwtqC2kLYAthC2cLYAtnC2YLYQtiC2gLYQtoC2cLYgtjC2kLYgtpC2gLZQtmC2wLZQtsC2sLaQtqC3ALaQtwC28LZgtnC20LZgttC2wLZwtoC24LZwtuC20LaAtpC28LaAtvC24LawtsC3ILawtyC3ELbwtwC3YLbwt2C3ULbAttC3MLbAtzC3ILbQtuC3QLbQt0C3MLbgtvC3ULbgt1C3QLBQwGDDgDBQw4AzcDBgwSDDkDBgw5AzgDEgwRDDoDEgw6AzkDEQwTDDsDEQw7AzoD2QsjDPUO2Qv1DnoLIwwIDPQOIwz0DvUO1wvYC3kL1wt5C/IO/QvVC3sL/Qt7C/MO2AvZC3oL2At6C3kL1QvWC3wL1Qt8C3sLdQ6AC38LdQ5/C3YOdg5/C4ILdg6CC3cO3wvqC+IL3wviC+ELfw7yDYALfw6AC3UOvQu+C8QLvQvEC8MLdw6CC4MLdw6DC3kOiQuLC9sLiQvbC94L4QuJC94L4QveC98LxAu+C78LxAu/C8ULeg6XC5gLeg6YC3sOMgtTC44LMguOCzALWQuPC44LWQuOC1MLXwuQC48LXwuPC1kLZQuRC5ALZQuQC18LawuSC5ELawuRC2ULcQuTC5ILcQuSC2sLVwmfC54LVwmeC1EJ4w3lDRQJ4w0UCdwICQk0CaALCQmgCwgJ8w3lDRUJ8w0VCaEL8w3nDUAJ8w1ACTgJogujC6ALogugCzQJngujC6ILnguiC1EJDwkfCSoJDwkqCRkJEgk2CR0JEgkdCREJ8Qj2CPII8QjyCO0IFAk4CTcJFAk3CRMJGgkrCSwJGgksCRsJ7gjzCPQI7gj0CO8IFgknCSgJFgkoCRcJEAkeCR8JEAkfCQ8J7QjyCPMI7QjzCO4IEwk3CTYJEwk2CRIJGwksCSMJGwkjCRwJFwkoCSsJFwkrCRoJGQkqCSkJGQkpCRgJ9gjxCBwJ9ggcCSMJEQkdCR4JEQkeCRAJGAkpCScJGAknCRYJ7wj0CPUI7wj1CPAIKAuoC6kLKAupC5gLew6YC6kLew6pC3wOHguvC7ALHguwCx0LqwuyC7MLqwuzC60LsQuzC7ILsQuyC6oLlAuuC60LlAutC7MLlAuzC7ELlAuxCywLSgu0C7ULSgu1C00LtAu3C7YLtAu2C7UL8AuxC6oL8AuqC+8L8Au0C0oL8AtKC/ELrAuVC5YLrAuWCyYLFQwUDEYLFQxGC7gL9QtGCzwL9Qs8C/cL8wsuCzAL8wswC/IL9gu4C0YL9gtGC/UL8wuoCygL8wsoC/QL9ws8Cz0L9ws9C/QL7gvyCzAL7gswC44L1Av9C/MO1AvzDngLhQvUC3gLhQt4C30L8Q13C4AL8Q2AC/INCAynA9YGCAzWBvQO1gvXC/IO1gvyDnwLqAt+C4ELqAuBC6kL0QvSC/gO0Qv4DvsO+AvuC44L+AuOC48Low4KDIQDow6EA4IGoQ+gDw8MoQ8PDB4Mog+hDx4Mog8eDMELoA6SC5MLoA6TC6EOnw6RC5ILnw6SC6AOng6QC5ELng6RC58OpA6PC5ALpA6QC54OGgwdDJMLGgyTC3ELxAvFC8sLxAvLC8oLDgySA5kDDgyZAw0MwwvEC8oLwwvKC8kLxgvHC80LxgvNC8wL+gvDC8kL+gvJC/sLxQvGC8wLxQvMC8sLBw8BD88LBw/PC/wLBA8DD9ILBA/SC9ELBQ8ED9ELBQ/RC9ALCA/rBqADCA+gAwkMAQ8FD9ALAQ/QC88LAw8GD9MLAw/TC9IL+A73DtkL+A7ZC9gL/Q75DtUL/Q7VC/0L+w74DtgL+w7YC9cL/A77DtcL/A7XC9YL/g7hBqcD/g6nAwgM+Q78DtYL+Q7WC9ULEAwLDFIDEAxSA1MD3AvbC9oL3AvaC4wLbwngC+QLbwnkC20J3QtwCYYJ3QuGCYcJ3QvgC28J3QtvCXAJJgzaC4oLJgyKCyQMxQu/C8ALxQvAC8YLxgvAC8ELxgvBC8cLfQ5ZBvsAfQ77AHIJ5AvlC24J5AtuCW0Jfg59DnIJfg5yCXEJpg+jD+ALpg/gC90Lpg/dC4cJpg+HCacPwQseDCIMwQsiDMcL6wvqC98L6wvfC+gL6AvfC94L6AveC+kLow+kD+QLow/kC+ALLwstC+wLLwvsC+0LHgwPDA4MHgwODCIMtAvwC+8LtAvvC7cLsQvwC/ELsQvxCywLKgv1C/cLKgv3CykLqAvzC/ILqAvyCycLKwv2C/ULKwv1CyoLLgvzC/QLLgv0Cz0LKQv3C/QLKQv0CygLjQsnC/ILjQvyC+4LuwuNC+4LuwvuC/gLnQ74C48LnQ6PC6QOwgv6C/sLwgv7C8gLAg8HD/wLAg/8C84L+g79Dv0L+g79C9QL6AvpC/8L6Av/CwAM6AsADAEM6AsBDOsLDwyLA5IDDwySAw4M6QvcCwIM6QsCDP8Lqg+QB9UDqg/VAwMMHwwlDBEMHwwRDBIMUgMLDAwMUgMMDFADrA/5C7wLrA+8C60PHAwoDAQMHAwEDIwLYAllCWMJYAljCVoJAwzVA7UDAwy1A+cLIgwODA0MIgwNDCEMjAsEDAIMjAsCDNwLJwwfDBIMJwwSDAYM/w7+DggM/w4IDCMM6QveC9sL6QvbC9wLBwwQDFMDBwxTA9MDGgwnDAYMGgwGDAUMCQ8IDwkMCQ8JDCAMNwOEAwoMNwMKDAUMJQwbDBMMJQwTDBEMHAwmDAsMHAwLDBAMpA8CDAQMpA8EDKkPSQlaCWMJSQljCUwJ3wnUDkcK3wlHCv4JGgsZC/4JGgv+CUcKIgsbC9QCIgvUAt0CqwuvCx4LqwseC7ILsgseCy8LsgsvC6oL7QvvC6oL7QuqCy8L7wvtC0kL7wtJC7cLTAu2C7cLTAu3C0kLSAsHAwsDSAsLA0sL7Au9AwcD7AsHA0gLvQPsCy0LvQMtCwQDBAMtCx0LBAMdC+sCsAvcAusCsAvrAh0LFA6ADqYLFA6mC7kOrg6tDq0Lrg6tC64LrQ6sDqsLrQ6rC60LrA6rDq8LrA6vC6sLqw6qDrALqw6wC68LkAmSCdYNkAnWDZEJFwwWDBQMFwwUDBUMPAtGCxQMPAsUDD4LPgsUDBYMPgsWDEALtQsYDFALtQtQC00LtgsZDBgMtgsYDLULTwsZDLYLTwu2C0wLFwy5C0cLFwxHCxYMQAsWDEcLQAtHC0ILyAuIC4cLyAuHC8ILAA8CD84LAA/OC4YL/AvPC/kO/Av5Dv0O5wvmC10J5wtdCQMM5gtuCeUL5gvlC10JBQwKDB0MBQwdDBoMCwwmDCQMCwwkDAwMcwt0CyUMcwslDB8MEAwHDCgMEAwoDBwMxwsiDCEMxwshDM0LcgtzCx8McgsfDCcM9w7/DiMM9w4jDNkLcQtyCycMcQsnDBoMBg8JDyAMBg8gDNMLdAt1CxsMdAsbDCUMjAvaCyYMjAsmDBwMqg+uDygMqg8oDAcMrg+pDwQMrg8EDCgMghCBECoMghAqDCkMhBCDEJcIhBCXCJQIhRCEEJQIhRCUCJEIhhCFEJEIhhCRCI4IhxCGEI4IhxCOCIsIiBCBEIYIiBCGCLsIihCJEMoIihDKCM0IjRCMED4MjRA+DEIMiRCOEMcIiRDHCMoImxCLELoImxC6COANjhCMEMQIjhDECMcIkRCQELcIkRC3CLQIjRCSEMEIjRDBCOsIkxCRELQIkxC0CLEIkhCUEL4IkhC+CMEIlBCIELsIlBC7CL4IlxCWEKkIlxCpCKYInBCPEKMInBCjCN4NmRCYEKAImRCgCJ0IghCHEIsIghCLCIUImhCZEJ0ImhCdCJoIgxCaEJoIgxCaCJcIUQxSDDgMUQw4DDcMTgxPDDUMTgw1DDQMSQxKDDAMSQwwDC8MQwxFDCsMQwwrDCkMVwxWDDwMVww8DD0MUgxTDDkMUgw5DDgMSgxLDDEMSgwxDDAMRQxGDCwMRQwsDCsMQgw+DFgMQgxYDFwMXAxXDD0MXAw9DEIM+A1UDDoM+A06DPYNSwxMDDIMSwwyDDEMRgxHDC0MRgwtDCwMWQxYDD4MWQw+DD8M9w1NDDMM9w0zDPUNRwxIDC4MRwwuDC0MWgxZDD8MWgw/DEAMVQxEDCoMVQwqDDsMSAxJDC8MSAwvDC4MKQwqDEQMKQxEDEMMWwxaDEAMWwxADEEMVgxVDDsMVgw7DDwMcAxvDFUMcAxVDFYMawxsDFIMawxSDFEMaAxpDE8MaAxPDE4MYwxkDEoMYwxKDEkMXQxfDEUMXQxFDEMMcQxwDFYMcQxWDFcMbAxtDFMMbAxTDFIMZAxlDEsMZAxLDEoMXwxgDEYMXwxGDEUMXAxYDHIMXAxyDHYMdgxxDFcMdgxXDFwM+g1uDFQM+g1UDPgNZQxmDEwMZQxMDEsMYAxhDEcMYAxHDEYMcwxyDFgMcwxYDFkM+Q1nDE0M+Q1NDPcNYQxiDEgMYQxIDEcMdAxzDFkMdAxZDFoMbwxeDEQMbwxEDFUMYgxjDEkMYgxJDEgMQwxEDF4MQwxeDF0MdQx0DFoMdQxaDFsMjgyNDHMMjgxzDHQMiQx4DF4MiQxeDG8MfAx9DGMMfAxjDGIMXQxeDHgMXQx4DHcMjwyODHQMjwx0DHUMigyJDG8MigxvDHAMhQyGDGwMhQxsDGsMggyDDGkMggxpDGgMfQx+DGQMfQxkDGMMdwx5DF8MdwxfDF0MiwyKDHAMiwxwDHEMhgyHDG0MhgxtDGwMfgx/DGUMfgxlDGQMeQx6DGAMeQxgDF8MdgxyDIwMdgyMDJAMkAyLDHEMkAxxDHYM/A2IDG4M/A1uDPoNfwyADGYMfwxmDGUMegx7DGEMegxhDGAMjQyMDHIMjQxyDHMM+w2BDGcM+w1nDPkNewx8DGIMewxiDGEMkQyTDHkMkQx5DHcMpQykDIoMpQyKDIsMoAyhDIcMoAyHDIYMmAyZDH8MmAx/DH4MkwyUDHoMkwx6DHkMkAyMDKYMkAymDKoMqgylDIsMqgyLDJAM/g2iDIgM/g2IDPwNmQyaDIAMmQyADH8MlAyVDHsMlAx7DHoMpwymDIwMpwyMDI0M/Q2bDIEM/Q2BDPsNlQyWDHwMlQx8DHsMqAynDI0MqAyNDI4MowySDHgMowx4DIkMlgyXDH0Mlgx9DHwMdwx4DJIMdwySDJEMqQyoDI4MqQyODI8MpAyjDIkMpAyJDIoMnwygDIYMnwyGDIUMnAydDIMMnAyDDIIMlwyYDH4Mlwx+DH0MkQySDKwMkQysDKsMwwzCDKgMwwyoDKkMvgy9DKMMvgyjDKQMuQy6DKAMuQygDJ8Mtgy3DJ0MtgydDJwMsQyyDJgMsQyYDJcMqwytDJMMqwyTDJEMvwy+DKQMvwykDKUMugy7DKEMugyhDKAMsgyzDJkMsgyZDJgMrQyuDJQMrQyUDJMMqgymDMAMqgzADMQMxAy/DKUMxAylDKoMAA68DKIMAA6iDP4Nswy0DJoMswyaDJkMrgyvDJUMrgyVDJQMwQzADKYMwQymDKcM/w21DJsM/w2bDP0NrwywDJYMrwyWDJUMwgzBDKcMwgynDKgMvQysDJIMvQySDKMMsAyxDJcMsAyXDJYMyQzKDLAMyQywDK8MsAzKDNYMsAzWDLEMsQzWDMsMsQzLDLIMswzMDNMMswzTDLQM3QzcDMIM3QzCDMMM/w0BDs4M/w3ODLUMtgzPDNAMtgzQDLcMuQzSDM0MuQzNDLoMxQzHDK0MxQytDKsMugzNDNQMugzUDLsMvQy+DNcMvQzXDNgMywzMDLMMywyzDLIMwgzcDMYMwgzGDMEMxAzADNoMxAzaDN4MwQzGDNoMwQzaDMAMAg7VDLwMAg68DAAOxAzeDMgMxAzIDL8MvwzIDNcMvwzXDL4MvQzYDNsMvQzbDKwMxQyrDKwMxQysDNsMrQzHDNkMrQzZDK4MrgzZDMkMrgzJDK8MtQzODM8MtQzPDLYMnAybDLUMnAy1DLYMggyBDJsMggybDJwMgQyCDGgMgQxoDGcMyQzZDPMMyQzzDOMM3gzaDPQM3gz0DPgMyAzeDPgMyAz4DOIMAg7UDO4MAg7uDAQOzQzSDOwMzQzsDOcM2AzXDPEM2AzxDPIM0wzMDOYM0wzmDO0MxwzFDN8MxwzfDOEM1wzIDOIM1wziDPEMAQ7TDO0MAQ7tDAMOygzJDOMMygzjDOQM2QzHDOEM2QzhDPMM2wzYDPIM2wzyDPUMxgzcDPYMxgz2DOAM0AzPDOkM0AzpDOoM1gzKDOQM1gzkDPAM3AzdDPcM3Az3DPYM2gzGDOAM2gzgDPQM1AzNDOcM1AznDO4MywzWDPAMywzwDOUMxQzbDPUMxQz1DN8MzwzODOgMzwzoDOkMzAzLDOUMzAzlDOYMAw7tDAcNAw4HDQUO5AzjDP0M5Az9DP4M8gzxDAsN8gwLDQwN9gz3DBEN9gwRDRAN4Az2DBAN4AwQDfoM6gzpDAMN6gwDDQQN8AzkDP4M8Az+DAoN3wz1DA8N3wwPDfkM9AzgDPoM9Az6DA4N7gznDAEN7gwBDQgN5QzwDAoN5QwKDf8M+Az0DA4N+AwODRIN4gz4DBIN4gwSDfwM6QzoDAIN6QwCDQMN5gzlDP8M5gz/DAAN8wzhDPsM8wz7DA0N8QziDPwM8Qz8DAsNBA7uDAgNBA4IDQYO5wzsDAYN5wwGDQEN7QzmDAAN7QwADQcN4QzfDPkM4Qz5DPsM4wzzDA0N4wwNDf0M9QzyDAwN9QwMDQ8N+gwQDSoN+gwqDRQNBA0DDR0NBA0dDR4NCg3+DBgNCg0YDSQN+QwPDSkN+QwpDRMNDg36DBQNDg0UDSgNCA0BDRsNCA0bDSIN/wwKDSQN/wwkDRkNEg0ODSgNEg0oDSwN/AwSDSwN/AwsDRYNAw0CDRwNAw0cDR0NAA3/DBkNAA0ZDRoNDQ37DBUNDQ0VDScNCw38DBYNCw0WDSUNBg4IDSINBg4iDQgOAQ0GDSANAQ0gDRsNBw0ADRoNBw0aDSEN+wz5DBMN+wwTDRUN/QwNDScN/QwnDRcNDw0MDSYNDw0mDSkNBQ4HDSENBQ4hDQcO/gz9DBcN/gwXDRgNDA0LDSUNDA0lDSYNEA0RDSsNEA0rDSoNug4tDVANug5QDVENQA1MDTENQA0xDT0NSA0LDsAOSA3ADjUNvw6+DgkOvw4JDgoOTQ1ODS8NTQ0vDTANCg5GDTcNCg43Db8OMA27DlINMA1SDU0NLQ0uDU8NLQ1PDVANNg05DUQNNg1EDUcNvg40DUkNvg5JDQkOww7BDgwOww4MDg4OMw07DUINMw1CDUoNNQ02DUcNNQ1HDUgNuw4yDUsNuw5LDVINOw06DUMNOw1DDUINVA1JDTQNVA00Db0OPg0zDUoNPg1KDT8NPQ26DlENPQ1RDUANDg5EDTkNDg45DcMOvQ68DlMNvQ5TDVQNPw1LDTINPw0yDT4NOg3CDg0OOg0NDkMNQQ1FDTgNQQ04DTwNTA1TDbwOTA28DjENCw5BDTwNCw48DcAOLg0vDU4NLg1ODU8Nwg44DUUNwg5FDQ0ODg4MDhUNDg4VDRMNIQ0aDVMNIQ1TDUwNUg1LDSINUg0iDRsNJQ0WDQsOJQ0LDkgNDA5GDScNDA4nDRUNCA4iDUsNCA5LDT8NVA1TDRoNVA0aDRkNTQ1SDRsNTQ0bDSANFg0sDUENFg1BDQsOLA0oDUUNLA1FDUENQA1RDRwNQA0cDQcOGQ0kDUkNGQ1JDVQNUQ1QDR0NUQ0dDRwNDQ5FDSgNDQ4oDRQNEw0pDUQNEw1EDQ4OIA0fDU4NIA1ODU0NCQ5JDSQNCQ4kDRgNUA1PDR4NUA0eDR0NQw0NDhQNQw0UDSoNVgmeC58LVgmfC3kJeA58DqkLeA6pC4ELfguoCycLfgsnC7oLQQmjC54LQQmeC1YJowtBCaELowuhC6ALoAuhCxUJoAsVCQgJ3QjQCAgJ3QgICRUJuw2zDaUIuw2lCKgIpAinCKgIpAioCKUImg2bDacImg2nCKQIlxCPEDMMlxAzDDQMNAwzDE0MNAxNDE4MTgxNDGcMTgxnDGgMVQ25CxcMVQ0XDFYNVg0XDBUMVg0VDFcNVw0VDLgLVw24C1gNWQ3xC0oLWQ1KC1gNWQ32CysLWQ0rC1oNWw2UCywLWw0sC1oNWw2VC6wLWw2sC1wNrw6uDq4Lrw6uC1wNJgGcBccNJgHHDZoJyA2ZCZoJyA2aCccNXw38CSALXw0gC14N1g7iCfwJ1g78CV8NYQ0mCgEKYQ0BCmANYg0nCiYKYg0mCmENYw1ZCicKYw0nCmINYw1XChoKYw0aCmQNZQ0pCigKZQ0oCmQNZg0qCikKZg0pCmUNZw1vCioKZw0qCmYNZw1tCnwKZw18CmgNaQ2NCn4KaQ1+CmgNag2cCo0Kag2NCmkNag2aCqkKag2pCmsNaw2pCrgKaw24CmwNbQ3JCroKbQ26CmwNbg3YCskKbg3JCm0Nbg3WCuUKbg3lCm8Nbw3lCvQKbw30CnANcA30CgMLcA0DC3ENcg0ECwULcg0FC3ENcg0CC/MKcg3zCnMNcw3zCuQKcw3kCnQNdQ3XCuYKdQ3mCnQNdQ3VCsYKdQ3GCnYNdw25CsgKdw3ICnYNeA2qCrkKeA25CncNeA2oCpkKeA2ZCnkNeQ2ZCooKeQ2KCnoNew19CowKew2MCnoNfA1uCn0KfA19CnsNfA1sCh8KfA0fCn0Nfg0eCiEKfg0hCn0Nfw0bCh4Kfw0eCn4NgA1VChsKgA0bCn8NgA1WChYKgA0WCoENgg0VChgKgg0YCoENgg0TCv8Jgg3/CYMN1w7eCegJ1w7oCYQNhA3oCRALhA0QC4UNiwmZCcgNiwnIDcUNiwnFDcsNiwnLDcEJUgtVDVYNUgtWDVALUAtWDVcNUAtXDU0LTQtXDVgNTQtYDUoL9gtZDVgN9gtYDbgL8QtZDVoN8QtaDSwLlQtbDVoNlQtaDSsLlAtbDVwNlAtcDa4LigmJCdwJigncCb4JEw7wDcEJEw7BCcsNEw7JDcIJEw7CCfAN6QlfDV4N6QleDRwL1wnWDl8N1wlfDekJFAphDWANFApgDQAKFwpiDWENFwphDRQKVwpjDWINVwpiDRcKWQpjDWQNWQpkDSgKHQplDWQNHQpkDRoKIApmDWUNIAplDR0KbQpnDWYNbQpmDSAKbwpnDWgNbwpoDX4KiwppDWgNiwpoDXwKmgpqDWkNmgppDYsKnApqDWsNnAprDasKqwprDWwNqwpsDboKxwptDWwNxwpsDbgK1gpuDW0N1gptDccK2ApuDW8N2ApvDecK5wpvDXAN5wpwDfYK9gpwDXEN9gpxDQULAgtyDXENAgtxDQMLBAtyDXMNBAtzDfUK9QpzDXQN9Qp0DeYK1Qp1DXQN1Qp0DeQK1wp1DXYN1wp2DcgKtwp3DXYNtwp2DcYKqAp4DXcNqAp3DbcKqgp4DXkNqgp5DZsKmwp5DXoNmwp6DYwKewp7DXoNewp6DYoKbAp8DXsNbAp7DXsKbgp8DX0Nbgp9DSEKHAp+DX0NHAp9DR8KGQp/DX4NGQp+DRwKVgqADX8NVgp/DRkKVQqADYENVQqBDRgKEwqCDYENEwqBDRYKFQqCDYMNFQqDDQQK3QnXDoQN3QmEDecJ5wmEDYUN5wmFDQ8Lyg3DCcIJyg3CCckNkQ6GDYcNkQ6HDZAOkA6HDYgNkA6IDY8Ojw6IDYkNjw6JDY4OjQ6KDYsNjQ6LDYwOjA6LDYwNjA6MDZkLmQuMDY0NmQuNDcQOxA6NDY4NxA6ODZIOkg6ODY8Nkg6PDcUOhwiICJANhwiQDZENiwiSDZENiwiRDYUIjgiTDZINjgiSDYsIkQiUDZMNkQiTDY4IlAiVDZQNlAiUDZEIlwiWDZUNlwiVDZQImgiXDZYNmgiWDZcInQiYDZcNnQiXDZoIoAiZDZgNoAiYDZ0I3g0PDpkN3g2ZDaAIqQicDZsNqQibDaYItAifDZ4NtAieDbEItwigDZ8NtwifDbQI4A0QDqAN4A2gDbcIvAiiDZANvAiQDYgIvwijDaINvwiiDbwIwgikDaMNwgijDb8I6QipDaQN6QikDcIIyAimDaUNyAilDcUIywinDaYNywimDcgIzgioDacNzginDcsIxQilDakNxQipDekIowimCJsNowibDZoN3wjiCMAN3wjADcIN2AjXCK4N2AiuDa8N1QjUCLgN1Qi4DboN0QjQCLsN0Qi7DbYN4QjgCK0N4QitDcMN5gjnCL0N5gi9Db8N5wjoCKoN5wiqDb0NkwiuDcMNkwjDDZAI2gjZCLAN2giwDbENwwisDbwNwwi8DeoI2wjaCLEN2wixDbIN0AjdCLMN0AizDbsN4w3cCLQN4w20DREO5QjmCL8N5Qi/Db4N4AjeCMEN4AjBDa0N3gjfCMIN3gjCDcEN6gi8Db4N6gi+DcYI4wjkCKwN4wisDasN2QjYCK8N2QivDbANsgi4DbcNsgi3Da8I4gjjCKsN4girDcAN4g3VCLoN4g26DRIO3AjbCLIN3AiyDbQNpAilCNwNpAjcDd0Nxg2SCcMJxg3DCcoN1g2SCcYN1g3GDRoOzg3PDcwNzg3MDc0N9A3qDVIJ9A1SCTMJIgkhCdENIgnRDdAN5g30DTMJ5g0zCaQLIglFCUQJIglECSEJwAnKDckNwAnJDb8JpAAiCdANpADQDaUFpADJAEUJpABFCSIJzw3mDaQLzw2kC8wNwAmtCdQJwAnUCZYJtQ5dDoEOtQ6BDrgOjw1sCfQAjw30AGIFjg1rCWwJjg1sCY8NjQ0RC2sJjQ1rCY4NEQuNDYwNEQuMDRILqgkZDtkNqgnZDdUJFg7WCdUJFg7VCdkNFw6WCdQJFw7UCRgOpgmrCcQJpgnECaoJogmnCasJogmrCaYJngmjCacJngmnCaIJowmeCYkJowmJCZ8JiQmKCZsJiQmbCZ8JmQmLCYwJmQmMCdcN5gnnCQ8L5gkPC+UJnwmbCZwJnwmcCaAJKQEuAaAJKQGgCZwJmg2kCN0Nmg3dDQ8OoQ25CN8NoQ3fDRAOuQi4COENuQjhDd8NuQ0SDuENuQ3hDbgIsw0RDtwNsw3cDaUIDgnkDeINDgniDdYIVgnpDecNVgnnDUEJeQnrDekNeQnpDVYJkAmRCe0NkAntDe4NkQlCCegNkQnoDe0NEguMDYsNEguLDRMLRwnWDRoORwkaDiEOjgnBCfANjgnwDe4NeA6BC/INeA7yDX8O3QgVCeUN3QjlDeMNOAkUCeUNOAnlDfMNoQtBCecNoQvnDfMNgg61Ds8Ngg7PDc4NfgvxDfINfgvyDYELDQmBDl0ODQldDgwJkBCbEOANkBDgDbcImBCcEN4NmBDeDaAIUwz4DfYNUwz2DTkMTAz3DfUNTAz1DTIMbQz6DfgNbQz4DVMMZgz5DfcNZgz3DUwMhwz8DfoNhwz6DW0MgAz7DfkNgAz5DWYMoQz+DfwNoQz8DYcMmgz9DfsNmgz7DYAMuwwADv4Nuwz+DaEMtAz/Df0NtAz9DZoMtAzTDAEOtAwBDv8N1AwCDgAO1AwADrsM1QwCDgQO1QwEDu8MzgwBDgMOzgwDDugM6AwDDgUO6AwFDgIN7wwEDgYO7wwGDgkNCQ0GDggOCQ0IDiMNAg0FDgcOAg0HDhwNQg1DDSoNQg0qDSsNSA1HDSYNSA0mDSUNCg4JDhgNCg4YDRcNBw4hDUwNBw5MDUANTw1ODR8NTw0fDR4NSg1CDSsNSg0rDSMNPw1KDSMNPw0jDQgOEwuLDYoNEwuKDRQLowiaDQ8OowgPDt4NugihDRAOuggQDuAN3QjjDREO3QgRDrMN1gjiDRIO1ggSDrkNYQ4sDggGYQ4IBjkGZg5dDrUOZg61DoIO7w2VCa4J7w2uCb8J1w2MCY0J1w2NCZcJlQnvDb4JlQm+CdwJ2g0ZDqoJ2g2qCcQJSQ6GDZEOSQ6RDs4OFw4aDsYNFw7GDZYJxAnFCdgNxAnYDdoNGwsiCx8LGwsfCxoLGg4XDtsNGg7bDSEOIwsZCxoLIwsaCx8LGQsjC5sLGQubCyELmgsgCyELmgshC5sLmwnIDccNmwnHDZwJignFDcgNignIDZsJxQ2KCb4JxQ2+CcsN7w0TDssN7w3LDb4JEw7vDb8JEw6/CckNIAlCCUcJIAlHCTUJlgnGDcoNlgnKDcAJXQ1eDSALXQ0gC5oLXg1dDR0OXg0dDhwLHg4QCxwLHg4cCx0OHw6FDRALHw4QCx4OhQ0fDiAOhQ0gDg8LDwsgDosODwuLDuUJIQ7bDdUNIQ7VDdQNxw7GDp0Lxw6dCxwOIQ7UDTUJIQ41CUcJpgv6CAAJpgsACeoNiQ0YCxQLiQ0UC4oNGAuJDYgNGAuIDRcLuQ6mC+oNuQ7qDfQNFwuIDYcNFwuHDRULFQuHDYYNFQuGDRYLuA65DvQNuA70DeYNPg4pDloOPg5aDlkOhg1JDkoOhg1KDhYLRw5KDkkORw5JDkYORg5DDkQORg5EDkcOQw5ADkEOQw5BDkQOPg5BDkAOPg5ADj0OJw4pDj4OJw4+Dj0Orw5cDawLrw6sC7AOZw42DhEGZw4RBkcGgwClBdANgwDQDQIJAgnQDdENAgnRDfwIZQ4qDisOZQ4rDlsOig5SCfwIig78CNENYg5hDjYOYg42DjUOWw4rDjIOWw4yDl8OZA5eDjMOZA4zDjkOYA5iDjUOYA41DjQOXg5gDjQOXg40DjMOYw44DjcOYw43Dl8OsAuqDo4GsAuOBtwCYw5kDjkOYw45DjgONQ42DmcONQ5nDmgONA41DmgONA5oDmkOyQ4nDj0OyQ49DsoOQQ4+DlkOQQ5ZDlgOyg49DkAOyg5ADssOyw5ADkMOyw5DDswOiA4zCVIJiA5SCYoOMwmIDoYOMwmGDqQLzA5DDkYOzA5GDs0OzQ5GDkkOzQ5JDs4OVQ6DCYIJVQ6CCVYOVg6CCYEJVg6BCU8OdwlIDn0Jdwl9CXYJeAlFDkgOeAlIDncJ6w1CDkUO6w1FDngJQg7rDXkJQg55CT8OPw55CZ8LPw6fCzwOPA6fC1cJPA5XCdMNVw7sDYMJVw6DCVUOcgn7ACYGcgkmBk0OcQlyCU0OcQlNDk4OZwloCVAOZwlQDksOaglpCVEOaglRDkwOaQlnCUsOaQlLDlEOaAlxCU4OaAlODlAOgQl+CVIOgQlSDk8Ofgl/CVMOfglTDlIOfwmACVQOfwlUDlMO7A1XDlgO7A1YDoQJhAlYDlkOhAlZDqcLpwtZDloOpwtaDiULCwkMCV0OCwldDmYOKQ4oDlwOKQ5cDloOOg5lDlsOOg5bDjsOLQ4sDmEOLQ5hDmIOOw5bDl8OOw5fDjcOMA4vDl4OMA5eDmQOLg4tDmIOLg5iDmAOLw4uDmAOLw5gDl4OMQ5jDl8OMQ5fDjIOMQ4wDmQOMQ5kDmMOMw40DmkOMw5pDmoOhA7MDaQLhA6kC4YOgw7NDcwNgw7MDYQOxA3NDYMOxA2DDiIOxA0iDiMOxA0jDiUOZQ4bDiQOZQ4kDioOOQ4zDmoOOQ5qDmsOOA45DmsOOA5rDmwOOA5sDm0OOA5tDjcONw5tDm4ONw5uDjsOsQ5uDm0OsQ5tDrAOXA4kCyULXA4lC1oObwltCXEObwlxDm8ObQluCXIObQlyDnEOhQmGCXQOhQl0DnMOagmACXQOagl0DnAOfgl5DnMOfglzDn8JbgnmC34Obgl+DnIOgwl1DnYOgwl2DoIJggl2DncOggl3DoEJ7A1/DnUO7A11DoMJgQl3DnkOgQl5Dn4JJAt6DnsOJAt7DiULJQt7DnwOJQt8DqcL5wu1A1kG5wtZBn0O5gvnC30O5gt9Dn4OhAmnC3wOhAl8DngOhAl4Dn8OhAl/DuwNeg4mC5YLeg6WC5cLaw5qDq0Oaw6tDq4ODQnkDRQODQkUDoEO5A0OCYAO5A2ADhQOzw21DrgOzw24DuYN/AhSCeoN/AjqDQAJJw4mDigOJw4oDikOnQskDhsOnQsbDhwOIg6DDjUJIg41CdQNIA4fDioOIA4qDiQOKg4fDh4OKg4eDisOhA4gCTUJhA41CYMOIAmEDoYOIAmGDoUOKw4eDh0OKw4dDjIOMg4dDl0NMg5dDTEO6A1CCSAJ6A0gCYUOMQ5dDZoLMQ6aCzAOhQ6GDogOhQ6IDocOmwsvDjAOmwswDpoL6A2FDocO6A2HDkYJiQ5DCUYJiQ5GCYcOIQlECUMJIQlDCYkOiQ6HDogOiQ6IDooOig7RDSEJig4hCYkOIwsuDi8OIwsvDpsLHwstDi4OHwsuDiMLLQ4fCyILLQ4iCywOxg7PDosOxg6LDp0Lig2NDo4Oig2ODokNoA+TDnAGoA9wBoYHog6jDpMOog6TDpQOoQ6iDpQOoQ6UDpUOpQ+WDpUOpQ+VDqIPqA+XDpYOqA+WDqUPqw+YDpcOqw+XDqgPrw+ZDpgOrw+YDqsPrA+aDpkOrA+ZDq8PnQ6aDpsOnQ6bDpwOlg6gDqEOlg6hDpUOkw6jDoIGkw6CBnAGmQ6kDp4OmQ6eDpgOmg6dDqQOmg6kDpkOHQwKDKMOHQyjDqIOlw6fDqAOlw6gDpYOmA6eDp8OmA6fDpcOkwsdDKIOkwuiDqEO+AudDpwO+AucDrsLiw4gDiQOiw4kDp0Lpw6oDqYOpw6mDqUOZQ46DqcOZQ6nDhsOpQ4cDhsOpQ4bDqcOxw4cDqUOxw6lDtEOpw46DqkOpw6pDqgOqQ46DjsOqQ47Dm4Oag5pDqwOag6sDq0OaQ5oDqsOaQ6rDqwOaA5nDqoOaA6qDqsObA5rDq4ObA6uDq8ObA6vDrAObA6wDm0OJguxDrAOJguwDqwLJg60DrMOJg6zDigOtg7SDRUOtg4VDrcOsQ6yDqkOsQ6pDm4Otw4VDj0Jtw49Cc4NsQ4kC1wOsQ5cDrIOxA0lDrYOxA22DrcOzg3NDcQNzg3EDbcOsg5cDigOsg4oDrMOJgt6DiQLJgskC7EOqA6pDrIOqA6yDrMOgQ4UDrkOgQ65DrgOsw60DqYOsw6mDqgO0g3TDVcJ0g1XCRUOUQk9CRUOUQkVDlcJPQlRCaILPQmiC6ULpQuiCzQJpQs0CTwJCQkKCTwJCQk8CTQJCgkJCdEICgnRCNIItg21DdIItg3SCNEItQ22DasItQ2rCKwIqgitCKwIqgisCKsInA2dDa0InA2tCKoIRA5BDlgORA5YDlcORA5XDlUORA5VDkcORw5VDlYORw5WDkoOTw4WC0oOTw5KDlYOUg4VCxYLUg4WC08OUw4XCxULUw4VC1IOVA4YCxcLVA4XC1MORw1EDSkNRw0pDSYNHg0fDQUNHg0FDQQNBA0FDesMBA3rDOoM0QzQDOoM0QzqDOsMuAy3DNAMuAzQDNEMtwy4DJ4MtwyeDJ0MnQyeDIQMnQyEDIMMgwyEDGoMgwxqDGkMaQxqDFAMaQxQDE8MTwxQDDYMTww2DDUMlRCWEDUMlRA1DDYMnQ2cDakInQ2pCK4IGAtUDkwOGAtMDhQLUQ4TCxQLUQ4UC0wOSw4SCxMLSw4TC1EOUA4RCxILUA4SC0sOEQtQDk4OEQtODmsJawlODk0OawlNDmwJZgnFDqYGZgmmBu0AFw0nDUYNFw1GDQoOHw0gDQYNHw0GDQUNEQ0JDSMNEQ0jDSsNpQuCDs4NpQvODT0Jgg6lCzwJgg48CWYOCgkLCWYOCglmDjwJCwkKCdIICwnSCNMIgA71CPoIgA76CKYLDgnwCPUIDgn1CIAO1gjoCPAI1gjwCA4JwQ43DUYNwQ5GDQwOww45DTYNww42DcEOwQ42DTUNwQ41DTcNNw01DcAONw3ADr8Ovw7ADjwNvw48Db4Ovg48DTgNvg44DTQNwg69DjQNwg40DTgNvQ7CDjoNvQ46DbwOOw0xDbwOOw28DjoNMw09DTENMw0xDTsNPg26Dj0NPg09DTMNug4+DTINug4yDS0NLQ0yDbsOLQ27Di4NMA0vDS4NMA0uDbsOBQ0GDewMBQ3sDOsM0gzRDOsM0gzrDOwM0QzSDLkM0Qy5DLgMnwyeDLgMnwy4DLkMngyfDIUMngyFDIQMhAyFDGsMhAxrDGoMUQxQDGoMUQxqDGsMNww2DFAMNwxQDFEMkxCVEDYMkxA2DDcMng2dDa4Ing2uCLEInQ2eDbAInQ2wCK0IrQiwCK8IrQivCKwItw21DawItw2sCK8ItQ23DdMItQ3TCNIIuQ2qDegIuQ3oCNYIqg25DbgIqg24CM8IuQjOCM8IuQjPCLgIoQ2oDc4IoQ3OCLkIqA2hDboIqA26CM0IihCLEDoMihA6DEEMVAxbDEEMVAxBDDoMbgx1DFsMbgxbDFQMdQxuDIgMdQyIDI8MogypDI8MogyPDIgMqQyiDLwMqQy8DMMMwwy8DNUMwwzVDN0M7wz3DN0M7wzdDNUM9wzvDAkN9wwJDRENJg4nDskOJg7JDsgOpQ6mDtAOpQ7QDtEOtA7SDtAOtA7QDqYOtA4mDsgOtA7IDtIOzw7hCeUJzw7lCYsO4wnmCeUJ4wnlCeEJ5AkICgUK5AkFCtgJLwrSCdMJLwrTCTMK6AneCdcJ6AnXCekJ2w7SCdEJ2w7RCdwONAoGCtMONArTDtEJ2A7kCeMJ2A7jCdkOTgrVDtQOTgrUDkgKAwpICtQOAwrUDt8JYA0BCuIJYA3iCdYOgw3/Cd4Jgw3eCdcOAApgDdYOAArWDtcJBAqDDdcOBArXDt0J4wnkCdgJ4wnYCeYJDgouCj4KDgo+ChAKUwpaCi4KUwouCg4KWgpTCgwKWgoMCi0KCgosCi0KCgotCgwKCAoHCiwKCAosCgoK5AnYDgcK5AkHCggKzw4XDhgOzw4YDuEJ4wnhCRgO4wkYDtkOFw7PDsYOFw7GDtsN2w3GDscO2w3HDtUN1Q3HDtEO1Q3RDiMOIw7RDtAOIw7QDiUOJQ7QDtIOJQ7SDrYOyA7SDbYOyA62DtIO0g3IDskO0g3JDtMNagHTCdoOagHaDrwG0gnbDtoO0gnaDtMJ0QnTDt0O0QndDtwO2g3bDtwO2g3cDhkOPgrtDusOPgrrDmQKWwoyCuQOWwrkDuwO7g7dDtMO7g7TDu8OMQpbCuwOMQrsDuMOBgowCuIOBgriDuUO0w4GCuUO0w7lDu8OMAoxCuMOMArjDuIOPgouCuQOPgrkDu0OZArrDuoOZArqDnMKcwrqDuEOcwrhDoIKggrhDuAOggrgDpEKkQrgDt8OkQrfDqAKoArfDt4OoAreDq8KrwreDukOrwrpDr4KvgrpDugOvgroDs0KzQroDucOzQrnDtwK3ArnDuYO3ArmDusK6wrmDvEO6wrxDvoK+grxDvAO+grwDgkL2Q7uDu8O2Q7vDtgOGA7UCdYJGA7WCRYOGA4WDu4OGA7uDtkO3Q7uDhYO3Q4WDtkNBgsAC/AOBgvwDgwLDAvwDggLDAsICwsLCAsHCw4LCAsOCw0LCwsICw0LCwsNCwoLCgsNC8MCCgvDAsYC4wrrCvoK4wr6CvIK6wrjCtQK6wrUCtwK3ArUCsUK3ArFCs0KzQrFCrYKzQq2Cr4Kvgq2CqcKvgqnCq8KmAqgCq8KmAqvCqcKoAqYCokKoAqJCpEKkQqJCnoKkQp6CoIKggp6CmsKggprCnMKcwprChIKcwoSCmQKEAo+CmQKEApkChIKyg48DtMNyg7TDckOyw4/DjwOyw48DsoOzA5CDj8OzA4/DssOzQ5FDkIOzQ5CDswOzg5IDkUOzg5FDs0OkQ59CUgOkQ5IDs4OfQmRDpAOfQmQDnoJegmQDo8OegmPDnsJewmPDo4OewmODnwJjQ5iCXwJjQ58CY4OYgmNDowOYgmMDmEJYQmMDpkLYQmZC18JXwmZC8QOXwnEDmAJYAnEDpIOYAmSDmUJZQmSDsUOZQnFDmYJ0gvTC/cO0gv3DvgO0AvRC/sO0Av7DvwOCQygA+EGCQzhBv4OzwvQC/wOzwv8DvkOzgv8C/0Ozgv9DvoOIAwJDP4OIAz+Dv8O0wsgDP8O0wv/DvcOhQv2DvoOhQv6DtQL+g72DoYL+g6GC84L+Qu9C8ML+QvDC/oLvAv5C/oLvAv6C8ILpw+HCQoPpw8KD7APDQ8MD+sLDQ/rCwEM6gvrCwwP6gsMDwsPCw8MDxAPCw8QDw8PsA8KDw4PsA8OD7EPEQ8QDwwPEQ8MDw0PDw8QDxQPDw8UDxMPsQ8ODxIPsQ8SD7IPFQ8UDxAPFQ8QDxEPnA6bDhkPnA4ZDxoPrQ+8CxgPrQ8YD7MPjQu7CxcPjQsXDxYPGg8XD7sLGg+7C5wOjQsWD7oLjQu6CycLhwsYD7wLhwu8C8ILggsSDw4PggsOD4MLCg+FCYMLCg+DCw4PEw+EC+ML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",as=new Int16Array(Uint8Array.from(atob(Pw.split(",")[1]),i=>i.charCodeAt(0)).buffer);let ti=0;function fc(){const i=as[ti++],e=as[ti++],t=as[ti++]/1e4,n=new St,s=Float32Array.from(as.subarray(ti,ti+=i*3),r=>r/1e4);return n.setAttribute("position",new Zt(s,3)),n.setIndex(new Ea(as.subarray(ti,ti+=e),1)),n.computeVertexNormals(),{geometry:n,eye:t}}const Sw=[fc(),fc()],pr=new Wi(1,9,7),Yn=i=>Math.exp(-i*i);function bw(i,e){const{geometry:t,eye:n}=Sw[i.girl?0:1],s=t.clone(),r=s.attributes.position,o=new Le(Br[i.skin]),a=[],A=new Le("#a43e40"),c=new Le("#ef856a"),l=new Le("#542521"),h=new xh,f=He(e,"#ffffff",0,0,0,1,1,1,s),d=(p,Q)=>(h.set(new _(p,Q,-2),new _(0,0,1)),h.intersectObject(f,!1)[0]?.point.z??-.11);for(let p=0;p<r.count;p++){const Q=Math.abs(r.getX(p)),u=r.getY(p),g=r.getZ(p),m=o.clone(),E=os((.1-g)*5),B=u+(i.girl?.578:.625)-Q*Q*.98;m.lerp(c,E*.24*Yn((Q-.387)/.2)*Yn((u+.238)/.14)),m.lerp(l,E*.32*Yn((Q-n)/.217)*Yn((u-.031)/.1)),g<-.17&&(m.lerp(A,os((.271-Q)*15)*Yn(B/.078)*.87),m.lerp(l,os((.25-Q)*15)*Yn(B/.017)),m.lerp(l,.46*Yn((Q-.08)/.038)*Yn((u+.357)/.021))),m.multiplyScalar(1-.24*os(-u-.36)-.1*os(g-.35)),a.push(m.r,m.g,m.b)}s.setAttribute("color",new Ve(a,3));for(const p of[-1,1]){const Q=p*n,u=Rt(e,Q,0,0);He(u,"#fff7ef",0,0,0,.149,.145,.152),He(u,"#2c1920",0,-.006,-.144,.066,.068,.014),He(u,"#855134",0,-.008,-.151,.054,.055,.012),He(u,"#150e19",0,-.004,-.158,.038,.042,.009),He(u,"#ffffff",-.022,.019,-.165,.012,.013,.006,pr),He(u,"#ffead2",.019,-.03,-.165,.006,.006,.004,pr);const g=[];for(let m=0;m<8;m++){const E=m/7,B=p*(.125+E*.34),I=.108+Math.sin(E*2.95)*.059;g.push([B,I,d(B,I)-.008])}on(e,Kn(ca[i.hair],.53),g,.019,6,14),i.girl&&He(e,"#ffd86c",.698*p,-.357,.58,.045,.045,.045)}}function _w(i,e,t){const r=new Wi(1,64,18),o=r.attributes.position,a=[];for(let A=0;A<o.count;A++){const c=A%65/64*ol,l=Math.floor(A/65)/18,h=Math.sin(c),f=1.8-.66*h+.07*Math.sin(4*c)+.035*Math.cos(12*c),d=l*f,p=(t===1?.12:.025)*Math.max(h,0)*l,Q=1+.012*Math.cos(c*26+d*3.3)+p;o.setXYZ(A,.768*Math.cos(c)*Math.sin(d)*Q,.095+1.066*Math.cos(d)*Q,.592-1.06*Math.sin(c)*Math.sin(d)*Q);const u=new Le(e).multiplyScalar((1.07-.27*l)*(.93+.17*Math.cos(c*26+d*3)));a.push(u.r,u.g,u.b)}r.setAttribute("color",new Ve(a,3)),r.computeVertexNormals(),He(i,"#ffffff",0,0,0,1,1,1,r);for(const A of[-1,1]){if(He(i,e,A*.652,.1,.251,.056,.207,.093).rotation.x=-.25,t===0||t===3)for(let c=0;c<4;c++){const l=c*.075;on(i,Kn(e,.94+.15*c),[[A*(.19+l),.52-l*.24,-.29+l*.5],[A*(.51+l*.46),.53-l*.43,-.095+l*.03],[A*(.677+l*.3),.49-l*.7,.265],[A*(.669+l*.36),.521-l*.42,.779],[A*.42,.746-l*.21,1.266],[A*.12,.764,1.489]],.056,6,20)}if(t===3){He(i,e,A*.63,.777,1.1,.438,.41,.423);for(let c=0;c<5;c++)He(i,Kn(e,.82+.08*c),A*.63,.777,1.1,.45,.24,.435,pr).rotation.z=c*.57}}if(t===1)for(let A=-4;A<=4;A++){const c=A*.14;He(i,Kn(e,.9+.1*Math.sin(A*3.1)),c,.702-.62*c*c,-.034+c*c*.68,.175,.397,.297).rotation.z=-.82}if(t===2)for(let A=0;A<115;A++){const c=A*2.4,l=A/115,h=Math.sqrt(1-l*l);He(i,Kn(e,.86+.23*Math.cos(A)),.736*h*Math.cos(c),.13+l+.2*h*Math.sin(c),.57-.966*h*Math.sin(c),.16,.16,.165,pr)}}function yw(i,e,t){const n=Rt(i,0,.655,-.006),s=Rt(n,0,0,-.085);s.scale.setScalar(.138),bw(e,s);const r=ca[e.hair];_w(s,r,e.style);const o=Rt(s,0,.736,1.38);if(e.style===0){He(o,t,0,.045,.088,.245,.26,.179);const a=Rt(o,0,.07,.18);Dt(a,r,[[-1.76,.008,.007,.94],[-1.61,.117,.091,.845],[-1.39,.181,.163,.772],[-1.1,.221,.201,.74],[-.71,.272,.225,.68],[-.35,.3,.29,.606],[-.04,.331,.336,.424],[.168,.294,.315,.309],[.271,.14,.22,.289],[.299,0,0,.25]],32,(A,c)=>{A.x*=1+.074*Math.sin(13*c+A.y*2)});for(let A=0;A<10;A++){const c=(A-4.5)*.054;on(a,Kn(r,1.1+.31*Math.sin(4.7*A)),[[c*.63,.18,.18],[c,.16,.533],[c,-.27,.819],[c*.94,-.91,.91],[c*.52,-1.42,.893],[c*.18,-1.64,.93]],.021,4)}}return{head:n,tail:o}}const rn="#fffdf5",Al="#152131",Tw=new Sa(new zc([[-.01,.09],[.058,.09],[.005,.015],[.052,.015],[-.047,-.1],[-.012,-.012],[-.06,-.012]].map(([i,e])=>new pe(i,e)))),oa=new Qs(1),tr=.77,aa=(i,e)=>{const t=.0028*Math.sin(12*e+1.4*Math.sin(i.y*16))+.0013*Math.sin(21*e-i.y*7);i.x+=t*Math.sin(e),i.z+=t*Math.cos(e)};function Lw(i,e,t){const n=Kn(e,.38),s=[[-.197,1e-4,1e-4,-.04],[-.194,.018,.011,-.043],[-.175,.045,.029,-.049],[-.132,.057,.042,-.047],[-.096,.058,.047,-.041],[-.07,.054,.055,-.032],[-.05,.052,.062,-.024],[-.029,.051,.069,-.02],[0,.05,.064,-.022],[.044,.05,.067,-.02],[.064,.041,.05,-.026],[.071,.013,.026,-.026],[.073,1e-4,1e-4,-.026]],r=Dt(i,e,s.map(([o,a,A,c])=>[o,a,A,-c]),20);r.rotation.x=Math.PI/2;for(const[o,a]of[n,rn].entries()){const A=Dt(i,a,s.map(([c,l])=>[c,l*1.045,l<.001?1e-4:o?.022:.01,(o?.082:.101)-Math.max(0,-c-.128)*.51]),24);A.rotation.x=Math.PI/2}He(i,n,0,.027,.015,.053,.02,.06);for(let o=0;o<5;o++){const a=-.005+.012*o,A=-.114+.016*o;on(i,rn,[[-.029,a-.011,A],[0,a,A+.002],[.029,a-.011,A]],.0032,5,4)}on(i,rn,[[t*.053,-.027,-.112],[t*.054,-.04,-.069],[t*.05,.007,.033]],.007),on(i,e,[[0,.011,.061],[0,.048,.068],[0,.048,.051]],.007);for(let o=0;o<5;o++)He(i,Al,0,-.109,-.117+o*.037,.037,.003,.005)}function Uw(i,e,t,n,s,r){const o=Br[r.skin];Dt(i,o,[[.369,.095,.079],[.451,.068,.06],[.534,.055,.052],[.579,.06,.065]]);const a=Kn(t,.59);Dt(i,t,[[.013,.174,.138],[.031,.174,.136],[.062,.166,.123],[.084,.157,.115],[.102,.158,.109],[.121,.153,.112],[.141,.155,.104],[.173,.152,.101],[.202,.151,.1],[.238,.155,.101],[.27,.163,.105],[.318,.18,.115,-.007],[.356,.19,.116,-.006],[.392,.195,.106],[.418,.192,.093],[.438,.177,.079],[.455,.125,.071],[.466,.079,.066]],52,aa),Dt(i,a,[[.464,.084,.069],[.475,.075,.065],[.479,.063,.06]]),Dt(i,rn,[[.008,.171,.134],[.012,.176,.14],[.02,.176,.14]]);for(const c of[-1,1]){const l=He(i,rn,0,.302,c===1?.116:-.128,.84,.91,1,Tw);c<0&&(l.rotation.y=Math.PI),r.items[4]&&(He(i,"#ffc652",0,.307,c*.136,.047,.061,.016,oa),He(i,s,0,.307,c*.141,.041,.055,.02,oa)),on(i,rn,[[.074*c,.459,-.047],[.124*c,.425,-.064],[.143*c,.377,-.079],[.166*c,.323,-.061]],.003),on(i,a,[[.159*c,.032,.036],[.15*c,.172,.029],[.157*c,.26,.037],[.173*c,.329,.034]],.005),on(i,rn,[[.073*c,.457,.046],[.13*c,.415,.075],[.155*c,.336,.074]],.004)}Dt(e,n,[[-.112,.044,.062,.009],[-.085,.125,.108,.008],[-.06,.157,.122,.01],[0,.166,.121],[.05,.142,.1],[.074,.13,.093]])}function nr(i){const e=new Sn,t=Rt(e),n=Rt(t),s=Br[i.skin],[r,o,a,A]=i.items.slice(1).map((p,Q)=>Ui[Q+1][p][1]);Uw(n,t,r,o,A,i);const{head:c,tail:l}=yw(n,i,r),h=[-1,1].map(p=>{const Q=Rt(t,p*.086,0),u=Rt(Q,0,-tr/2),g=Rt(u,0,-tr/2);Dt(Q,s,[[-.39,.046,.046],[-.356,.052,.057,-.003],[-.323,.056,.059,-.002],[-.267,.061,.071,-.007],[-.227,.068,.081,-.004],[-.149,.075,.082],[-.112,.077,.081]],22),He(Q,s,0,-.38,0,.051,.058,.058),Dt(Q,o,[[-.201,.086,.091],[-.182,.085,.093],[-.148,.089,.097],[-.114,.088,.101],[-.075,.087,.108,.006],[-.022,.078,.105,.005],[.012,.07,.09]],32,aa),Dt(Q,rn,[[-.204,.087,.093],[-.195,.09,.097]]),on(Q,rn,[[p*.086,-.027,.008],[p*.09,-.135,0],[p*.086,-.195,0]],.009),on(Q,r,[[p*.083,-.04,.027],[p*.088,-.135,.022],[p*.086,-.195,.022]],.006),Dt(u,s,[[-.33,.033,.041],[-.275,.034,.041,.004],[-.23,.039,.049,.01],[-.165,.05,.061,.013],[-.134,.054,.063,.015],[-.086,.052,.057,.011],[-.046,.045,.05,.002],[0,.048,.052]],24),He(u,s,0,-.009,0,.05,.05,.051),Dt(u,rn,[[-.39,.038,.047],[-.338,.037,.046],[-.31,.038,.045],[-.281,.039,.046,.003],[-.256,.041,.048,.006]]);for(let B=0;B<2;B++)Dt(u,B?r:o,[[-.28+B*.013,.041,.048,.006],[-.273+B*.013,.041,.049,.006]]);Lw(g,a,p);const m=Rt(n,p*.177,.385),E=Rt(m,0,-.278);Dt(m,s,[[-.278,.037,.04],[-.238,.04,.041],[-.178,.045,.05],[-.121,.049,.051],[-.061,.05,.058]],18),Dt(m,r,[[-.126,.058,.063],[-.085,.062,.068],[-.037,.064,.077],[.005,.063,.077],[.032,.053,.059],[.049,.027,.037],[.052,.003,.005]],28,aa),Dt(m,rn,[[-.128,.06,.066],[-.119,.063,.069]]),He(m,s,0,-.278,0,.038,.044,.041),Dt(E,s,[[-.236,.026,.029],[-.197,.029,.033],[-.15,.032,.038],[-.087,.04,.045],[-.05,.042,.046],[0,.037,.038]],18),He(E,s,0,-.256,0,.029,.059,.039);for(let B=0;B<4;B++)He(E,s,-p*.013,-.298+B*.002,-.028+B*.018,.026,.025,.012);return He(E,s,-p*.026,-.266,-.023,.014,.032,.02).rotation.z=p*.28,Dt(E,p===1?r:Al,[[-.223,.031,.036],[-.185,.033,.037]]),p<0&&He(E,"#164061",p*.029,-.205,0,.009,.023,.024),i.items[4]&&He(E,A,.035*p,-.205,0,.016,.019,.019,oa),{s:p,leg:Q,knee:u,arm:m,elbow:E,foot:g}});al(e);function f(){e.traverse(p=>{p instanceof wt&&p.geometry.dispose()})}function d(p,Q,u=0,g=0){const m=Q?1:0,E=p*2*Math.PI;t.position.y=Q?.868+tr*Iw(p):.876,t.position.x=Q?.019*Math.cos(E-.65):0,t.rotation.z=-.16*u,t.rotation.y=.088*m*Math.cos(E+.67)+u*.17,n.rotation.set(-(.15+.12*g)*m,-.23*m*Math.cos(E+.67),.044*Math.sin(E)),c.rotation.set(.17*m-.05,.13*m*Math.cos(E+.67)-.09*(1-m),u*.055),l.rotation.x=-m*(.52+.26*Math.sin(2*E)),l.rotation.z=.25*m*Math.cos(E);for(const{s:B,leg:I,knee:M,arm:S,elbow:C,foot:v}of h){const P=p+(B===1?0:.5),b=xw(P,t.position.y,tr);I.rotation.set(m*b.thigh,0,Q?-.053*B:.07*B),M.rotation.x=m*b.shin,v.rotation.x=m*b.ankle;const T=Math.cos(E+.95)*B;S.rotation.set(-.11-m*(.48+(.85+g*.16)*T),-.18*B*m,B*(.16+.04*m)),C.rotation.x=.22+(1.15-.28*T)*m}}return d(0,!1),{root:e,pose:d,dispose:f}}const en="#fffaf2",Oi="#134381",cl="#fd5362",ll="#ffcc24",Aa="#04c5ae",Rw=[cl,ll,Aa,Oi,en],ya=new Wn(1,1,1,12),ir=ya.attributes.position;for(let i=0;i<ir.count;i++){const e=ir.getY(i)+.5;ir.setXYZ(i,ir.getX(i)*Math.sin(e*Math.PI),1.1*Math.sin(e*3.7),-e*2.6)}ya.computeVertexNormals();function Fw(i){const e=new Map;i.updateMatrixWorld(!0),i.traverse(n=>{n instanceof wt&&(e.has(n.geometry)||e.set(n.geometry,[]),e.get(n.geometry).push(n))});const t=new Sn;for(const[n,s]of e){const r=new Uc(n,new xs({side:dn}),s.length);s.forEach((o,a)=>{r.setMatrixAt(a,o.matrixWorld),r.setColorAt(a,o.material.color)}),r.castShadow=r.receiveShadow=!0,t.add(r)}return t}function Nw(){const i=new Sn,e=new Wi(1,7,5),t=new va(.108,.17,5,9);for(const n of[-1,1]){Bt(i,en,n*3.17,.005,-90,.09,.01,220),Bt(i,"#decab1",n*4.69,.04,-90,2.6,.16,220);for(let s=-6;s<68;s++)Bt(i,en,n*.775,.006,-s*3,.055,.012,1.65),Bt(i,en,n*3.49,.095,-s*3,.21,.15,2.97),n<0&&Bt(i,en,-5.43,.41,-s*3,.108,.71,.108)}Bt(i,en,-5.43,.77,-90,.12,.09,220);for(let n=-1;n<22;n++){const s=-10*n,r=8+Math.sin(n*9)*2.4;Bt(i,["#ffc58c","#f9e4c3","#ff9571","#fff5d5"][(n+4)%4],9,r/2,s,6,r,9.95),Bt(i,en,8,r,s,4.6,.22,10);for(let o=0;o<3;o++){const a=s+(o-1)*3;for(let A=1.45;A<r-.56;A+=2.85)if(Bt(i,Oi,5.96,A,a,.12,1.97,1.26),Bt(i,en,5.83,A-.97,a,.46,.11,1.56),Bt(i,en,5.884,A,a,.04,1.92,.048),A>3)for(const c of[-1,1])Bt(i,Aa,5.935,A,a+c*.913,.16,1.96,.48);for(let A=-3;A<=3;A++)Bt(i,A%2?en:n%2?cl:Aa,5.36,2.66,a+A*.36,1.6,.11,.36).rotation.z=.29}for(const o of[-1,1]){const a=o*(o<0?4.76:4.13),A=s+o*2,c=Rt(i,a,0,A);c.rotation.z=o*.094,He(c,"#88523c",0,2.46,0,1,1,1,t);for(let l=0;l<15;l++){const h=He(c,["#3b8636","#719c27","#246934"][l%3],0,4.9,0,.65,1,1,ya);h.rotation.order="YXZ",h.rotation.y=l*2.4,h.rotation.x=.6-l*.071}Bt(i,"#cb6846",a,.32,A,.86,.45,.86);for(let l=0;l<9;l++){const h=a+.4*Math.cos(l*2.4),f=A+.4*Math.sin(l*2.4);He(i,"#51932b",h,.58,f,.24,.19,.22,e),He(i,n%2?"#ff4589":ll,h,.725,f,.095,.082,.106,e)}}if(n%3===1){for(const o of[-1,1])Bt(i,Oi,3.76*o,3.26,s,.065,6.52,.065);for(let o=-9;o<=9;o++){const a=Bt(i,Rw[(o+9)%5],o*.39,5.78+o*o*.006,s,.26,.38,.018);a.rotation.z=o*.032}}}return Fw(i)}function Ow(){const i=document.createElement("canvas");i.width=i.height=512;const e=i.getContext("2d");for(let s=0;s<512;s++)for(let r=0;r<512;r++){const o=108+Math.floor(Math.random()*44);e.fillStyle="rgb("+o+","+(o-1)+","+(o+4)+")",e.fillRect(r,s,1,1)}const t=new $o(i);t.wrapS=t.wrapT=lr,t.repeat.set(2,62),t.anisotropy=4;const n=new wt(new Wn(7,220),new xs({map:t}));return n.rotation.x=-Math.PI/2,n.position.z=-90,n.receiveShadow=!0,n}function Hw(i){const e=matchMedia("(pointer:coarse)").matches,t=new Qw({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=fs;const n=new xf,s=new Wt(54,1,.04,125);n.fog=new Qa("#fff7e6",.024);const r=new Dh("#deefff","#ffd0ba",1.76),o=new Eh("#fff2db",2.35);o.castShadow=!0,Object.assign(o.shadow.camera,{left:-15,right:15,bottom:-15,top:15,far:64}),o.shadow.mapSize.set(e?768:1280,e?768:1280),o.shadow.normalBias=.012;const a=Rt(n);a.add(Nw(),Ow()),n.add(r,o,o.target);const A=Rt(a);for(const P of[-1,1])Bt(A,Oi,3.23*P,1.75,0,.35,3.5,.42);Bt(A,Oi,0,3.4,0,6.8,.92,.48);const c=document.createElement("canvas");c.width=1024,c.height=128;const l=c.getContext("2d");l.fillStyle="white",l.font="italic 1000 105px sans-serif",l.textAlign="center",l.fillText("FINISH",512,102);for(let P=0;P<8;P++)for(let b=0;b<4;b++)if((P+b)%2)for(const T of[0,768])l.fillRect(T+32*P,32*b,32,32);const h=new wt(new Wn(6.55,.81),new hs({map:new $o(c),transparent:!0}));h.position.set(0,3.4,.25),A.add(h);for(let P=-10;P<=10;P++)for(let b=0;b<2;b++)Bt(A,(P+b)%2?Oi:en,P*.31,.008,b*.31,.31,.01,.31);const f=[nr({...sr(),girl:!1,skin:3,style:2,hair:1,items:[0,2,0,4,0]}),nr({...sr(),skin:1,style:3,hair:2,items:[0,1,1,1,0]})];a.add(...f.map(P=>P.root));const d=document.createElement("canvas");d.width=d.height=64;const p=d.getContext("2d"),Q=p.createRadialGradient(32,32,0,32,32,32);Q.addColorStop(0,"rgba(25,16,38,.53)"),Q.addColorStop(1,"rgba(25,16,38,0)"),p.fillStyle=Q,p.fillRect(0,0,64,64);const u=new wt(new Wn(.94,1.23),new hs({map:new $o(d),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2;const g=[u,u.clone(),u.clone()];n.add(...g);const m=new Qs(.235),E=Array.from({length:36},()=>{const P=new wt(m,new xs({color:"#00dbff",emissive:"#0063dc",flatShading:!0}));return P.castShadow=!0,a.add(P),P}),B=new Uc(new Qs(.058),new hs({color:"#89ffff"}),14);B.frustumCulled=!1,a.add(B);const I=new vt;let M=nr(sr());n.add(M.root);function S(P){n.remove(M.root),M.dispose(),M=nr(P),n.add(M.root)}function C(){s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,e?1.35:1.6,Math.sqrt(215e4/(innerWidth*innerHeight)))),t.setSize(innerWidth,innerHeight,!1)}C(),addEventListener("resize",C);function v(P,b,T){const Y=P?-P.distance:0;if(a.visible=!!P,o.position.set(-9,13,Y+6),o.target.position.z=Y-3,P){A.position.z=-P.length,M.root.position.set(P.x,0,Y),M.root.rotation.y=0,M.pose(P.stride,P.distance>0,P.lean,P.wind),f.forEach((N,X)=>{N.root.visible=!P.practice,N.root.position.set(X?2.36:-2.36,0,-P.foes[X]),N.pose(P.foes[X]*(.3+X*.015)+.25*X,P.distance>0)}),E.forEach((N,X)=>{const $=P.course[X];N.visible=!!$&&X>=P.next,N.visible&&(N.position.set($.lane*1.55,.55+Math.sin(b*4+X)*.07,-$.z),N.rotation.y=b*2.3+X)});const z=(b-P.pickedAt)/.42;if(B.visible=z<1,B.visible){for(let N=0;N<B.count;N++){const X=N*2.4;I.position.set(P.x+.63*Math.cos(X)*z,.59+z*(.18+N*.068)+.17*Math.sin(X),Y+.5*Math.sin(X)*z+.2),I.scale.setScalar(1-z),I.updateMatrix(),B.setMatrixAt(N,I.matrix)}B.instanceMatrix.needsUpdate=!0}const F=Math.max(4.6,5.94/s.aspect),K=Math.min(.48,Math.max(0,s.aspect-1.25));s.position.set(K*P.x,Math.min(4.65,2.02+(F-4.6)*.253),Y+F+.32*P.wind),s.lookAt(K*P.x,1.18,Y-1.6)}else{M.root.position.set(0,0,0),M.root.rotation.y=Math.PI+T+.08*Math.sin(b),M.pose(b*.3,!1);const z=innerWidth<720&&innerHeight>innerWidth;s.position.set(0,1.04,z?4.33:2.35),s.lookAt(0,.81,0),s.setViewOffset(innerWidth,innerHeight,z?0:innerWidth*.237,z?innerHeight*.207:0,innerWidth,innerHeight)}g.forEach((z,F)=>{z.visible=F===0||!!(P&&!P.practice);const K=F?f[F-1].root:M.root;z.position.set(K.position.x,P?.017:0,K.position.z)}),t.render(n,s),s.clearViewOffset()}return{draw:v,change:S}}const di=document.querySelector("main"),kw=document.querySelector("canvas"),ni=i=>document.getElementById(i),fl="coast-dash-1";let tt=sr();try{tt={...tt,...JSON.parse(localStorage.getItem(fl)||"{}")}}catch{}function hl(){try{localStorage.setItem(fl,JSON.stringify(tt))}catch{}}const Gw={play:'<path fill="currentColor" d="M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z"/>',bolt:'<path fill="currentColor" d="M11 1H21L14 10H20L5 24L9 14H3Z"/>',top:'<path d="M8 3Q12 8 16 3L23 7L20 12L17 10V21H7V10L4 12L1 7Z"/>',shop:'<path d="M4 8H20L22 22H2Z M8 10V6A4 4 0 0 1 16 6V10"/>',back:'<path d="M20 12H4M11 5L4 12L11 19"/>',left:'<path d="M14 4L6 12L14 20M6 12H22"/>',right:'<path d="M10 4L18 12L10 20M18 12H2"/>',pause:'<path stroke-width="5" d="M7.5 5V19M16.5 5V19"/>',time:'<circle cx="12" cy="14" r="8"/><path d="M10 2H14M12 6V2M12 10V14L15 16M19 7L21 5"/>',help:'<path d="M7 8a5 5 0 1 1 8 4q-3 1-3 4M12 21v-.1"/>',gem:'<path fill="#00e5ff" stroke="#0046a5" stroke-width="1.3" d="M1 9L6 3H18L23 9L12 22Z"/><path fill="#0871ed" stroke="none" d="M2 9H22L12 21Z"/><path fill="#27ccff" stroke="none" d="M8 9H16L12 21Z"/><path fill="white" stroke="none" d="M3 8L7 4L9 8L12 4L16 8Z"/>',crown:'<path d="M4 18L2 6L8 11L12 4L16 11L22 6L20 18ZM5 22H19"/>',turn:'<path d="M4 10A9 9 0 1 1 5 18M4 4V11H11"/>'};function Jt(i){return'<svg class="ico '+i+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Gw[i]+"</svg>"}const ci=Jt("gem"),Ze=(i,e,t="",n="")=>'<button data-a="'+i+'" class="'+t+'" '+(n?'aria-label="'+n+'"':"")+">"+e+"</button>",gl=()=>'<div class="bank">'+ci+tt.bank+"</div>",Yw=()=>Ze("home",Jt("back"),"circle","Home");let Hi,Ft=null,Bn=!1,Es=0,wr=.24,oi=!1,It=0,un=0,an="home";function Ta(i,e){an=i,document.body.className=i,di.innerHTML=e}function La(){Ft=null,Bn=!1,Ta("home",`<header>${gl()}${Ze("help",Jt("help"),"circle","How to play")}</header>
  <section class="menu">
    <h1><span>COAST</span><span>DASH</span></h1>
    ${Ze("race",Jt("play")+"Race","yellow primary")}
    ${Ze("practice",Jt("time")+"Training","primary")}
    <div class="pair">${Ze("closet",Jt("top")+"Runner")}${Ze("shop",Jt("shop")+"Shop")}</div>
  </section>`)}function ul(){Hi||(Hi=Hw(kw)),Hi.change(tt)}function Ua(i,e){di.insertAdjacentHTML("beforeend",'<div class="shade"><section class="popup"><h2>'+i+"</h2>"+e+"</section></div>")}function zw(i){ul(),Ft=new Il(i,tt.races),Bn=!1,Es=3,Ta("race",`<header>${Ze("pause",Jt("pause"),"circle","Pause")}
  <div class="meter"><div id="progress"></div><b id="status"></b></div>
  <div class="bank">${ci}<strong id="count">0</strong></div></header>
  <div id="speedFX"></div><div id="timer">3</div><div id="hint"></div>
  <div class="controls">${Ze("left",Jt("left"),"drive","Move left")}${Ze("boost",Jt("bolt")+'<span id="energy"></span>',"drive","Boost")}${Ze("right",Jt("right"),"drive","Move right")}</div>`),dl(Ft)}function dl(i){const e=(o,a)=>{ni(o).textContent!==a&&(ni(o).textContent=a)};if(e("status",(i.practice?"Training":["","1st","2nd","3rd"][i.rank])+"  ·  "+Math.floor(i.distance)+" / "+i.length+" m"),ni("progress").style.width=100*i.distance/i.length+"%",ni("count").textContent!==String(i.gems)){const o=ni("count").parentElement;o.classList.remove("collect"),o.offsetWidth,o.classList.add("collect"),e("count",String(i.gems))}e("timer",Es>0?String(Math.ceil(Es)):i.elapsed<.65?"GO!":"");const t=i.course[i.next],n=t?t.lane-i.lane:0,s=i.practice&&n&&t.z-i.distance<13;ni("speedFX").style.opacity=String(i.wind),e("hint",s?n>0?"Move right →":"← Move left":i.elapsed-i.pickedAt<.65&&i.chain>=6&&i.chain%3===0?i.chain+" in a row!":i.boost>0?"Speed boost!":i.charge===3?matchMedia("(pointer:coarse)").matches?"Tap the lightning bolt!":"Tap ⚡ or press Space!":i.distance<8?"Follow the blue gems":i.practice&&i.distance<17?"Collect 3 gems for a boost":""),e("energy",i.boost>0?i.boost.toFixed(1)+"s":i.charge===3?"Boost":"●".repeat(i.charge)+"○".repeat(3-i.charge));const r=ni("energy").parentElement;r.classList.toggle("yellow",i.charge===3||i.boost>0),r.classList.toggle("ready",i.charge===3&&i.boost<=0)}function Jw(i){Pl(tt,i),hl(),an="done",Ua(i.practice?"Training complete!":["","You won!","2nd place!","3rd place!"][i.rank],`<div class="score">${ci} +${i.prize+i.gems}</div>
    <p>${i.gems} collected + ${i.prize} prize gems<br>Best streak · ${i.longest} / ${i.course.length}<br>${i.length} m in ${i.elapsed.toFixed(2)} s${i.practice?"":"<br>Best: "+tt.best.toFixed(2)+" s · Wins: "+tt.wins}</p>
    ${Ze("shop",Jt("shop")+"Shop · "+tt.bank+ci,"yellow")}
    ${Ze("race",i.practice?"Start race":"Race again")}${Ze("home","Home")}`);for(let e=0;e<48;e++){const t=document.createElement("i");t.className="spark",t.style.cssText="background:"+["#ffc917","#ff626e","#00e8c3","#29b6ff"][e%4]+";left:"+(-10+Math.random()*108)+"%;animation-delay:"+Math.random()*1.1+"s",t.onanimationend=()=>t.remove(),di.appendChild(t)}}function Ra(){an==="race"&&(Bn=!Bn,Bn?Ua("Paused",Ze("resume","Resume","yellow")+Ze(Ft?.practice?"practice":"race","Restart")+Ze("home","Home")):document.querySelector(".shade")?.remove())}function Kw(i,e){const t=["",'<path d="M22 5L6 13L12 26L18 23V44H46V23L52 26L58 13L42 5Q32 13 22 5Z"/><path fill="white" d="M31 13H40L33 23H39L26 37L30 26H25Z"/>','<path d="M13 8H51L56 39L36 42L32 25L28 42L8 39Z"/><path stroke="#fff" stroke-width="3" d="M13 14H51M18 16L14 37M46 16L50 37"/>','<path d="M8 12L17 18L27 9L42 25L54 28Q61 29 60 39H6Z"/><path d="M6 36Q34 39 60 35L59 42H6Z" fill="white"/><path stroke="white" stroke-width="3" d="M24 24L34 20M29 29L38 25M10 26L22 31"/>',e?'<path d="M6 17L18 5H46L58 17L32 45Z"/><path fill="#fff8" d="M7 17H57L46 5H18Z"/><path fill="#fff6" d="M20 17H44L32 44Z"/><path fill="white" d="M12 16L19 8L22 16L31 6L40 16Z"/>':'<circle cx="32" cy="24" r="17" fill="none" stroke-width="4"/><path stroke-width="4" d="M21 12L43 36"/>'];return'<svg class="item" viewBox="0 0 64 48" stroke="#102d6030" fill="'+i+'">'+t[It]+"</svg>"}function hc(){const i={...tt,items:[...tt.items]};i.items[It]=un,Hi.change(i);const e=(s,r,o,a=!1)=>"<h3>"+s+'</h3><div class="options">'+o.map((A,c)=>Ze(r+c,a?'<i style="background:'+A+'"></i>':A,tt[r]===c?"active":"",a?s+" "+(c+1):A)).join("")+"</div>",t=`<div class="options">${Ze("girl","Girl",tt.girl?"active":"")}${Ze("boy","Boy",tt.girl?"":"active")}</div>${e("Skin tone","skin",Br,!0)}${e("Hairstyle","style",vl)}${e("Hair color","hair",ca,!0)}`;let n="";if(It){n='<div class="cards">'+Ui[It].map(([r,o,a],A)=>{const c=co(tt,It,A);return!oi&&!c?"":Ze("try"+A,Kw(o,A)+r+"<small>"+(tt.items[It]===A?"Wearing":c?"Owned":ci+a)+"</small>",A===un?"active":"")}).join("")+"</div>";const s=Ui[It][un][2]-tt.bank;n+=un===tt.items[It]?Ze(oi?"closet":"shop",oi?"My runner":"Visit shop"):co(tt,It,un)?Ze("wear","Wear","yellow"):s>0?Ze("race","Race for "+s+" more "+ci,"yellow"):Ze("wear","Buy & wear · "+Ui[It][un][2]+ci,"yellow")}Ta("wardrobe",`<header>${Yw()}<h2>${oi?"Shop":"My runner"}</h2>${gl()}</header>
    ${Ze("turn",Jt("turn"),"turnButton circle","Rotate runner")}
    <section class="panel"><div class="tabs">${Ml.map((s,r)=>oi&&!r?"":Ze("cat"+r,s,r===It?"active":"")).join("")}</div>
    ${It?n:t+Ze("home","Done","yellow")}</section>`)}function Fa(i){if(i==="home"&&La(),(i==="race"||i==="practice")&&zw(i==="practice"),i==="help"&&Ua("How to play","<p>Follow the blue gems. Swipe or use ← → to change lanes. Each row of 3 gems powers a boost. Tap the lightning bolt or press Space to sprint.</p><p>Watch for the final sprint. Save a boost if you’re in the lead!</p>"+Ze("practice","Try training","yellow")+Ze("home","Got it")),(i==="pause"||i==="resume")&&Ra(),an==="race"&&!Bn&&Ft&&((i==="left"||i==="right")&&Ft.steer(i==="right"?1:-1),i==="boost"&&Ft.sprint()),i==="closet"||i==="shop"){ul(),Ft=null,oi=i==="shop",It=oi?1:0,un=tt.items[It],wr=.24,hc();return}if(an==="wardrobe"){if(i==="turn"){wr+=Math.PI/2;return}i.startsWith("cat")&&(It=+i.slice(3),un=tt.items[It]),i.startsWith("try")&&(un=+i.slice(3)),(i==="girl"||i==="boy")&&(tt.girl=i==="girl",tt.style=tt.girl?0:1);for(const e of["skin","hair","style"])i.startsWith(e)&&(tt[e]=+i.slice(e.length));i==="wear"&&xl(tt,It,un),hl(),hc()}}di.onclick=i=>{const e=i.target.closest("button")?.dataset.a;e&&Fa(e)};let Li=null;di.onpointercancel=()=>{Li=null};di.onpointerdown=i=>{i.target.closest("button")||(Li=i.clientX)};di.onpointerup=i=>{Li!==null&&Math.abs(i.clientX-Li)>32&&an==="race"&&!Bn&&Fa(i.clientX>Li?"right":"left"),Li=null};onkeydown=i=>{if(!i.repeat){if(i.code==="Escape"){an==="race"?Ra():La();return}an!=="race"||Bn||["Space","ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&(i.preventDefault(),Fa(i.code==="Space"?"boost":["KeyA","ArrowLeft"].includes(i.code)?"left":"right"))}};document.addEventListener("visibilitychange",()=>{document.hidden&&!Bn&&an==="race"&&Ra()});let gc=0;function pl(i){const e=Math.max(0,Math.min(.35,(i-gc)/1e3));if(gc=i,an==="race"&&Ft&&!Bn){if(Es>0)Es-=e;else for(let t=e;t>0;t-=1/60)Ft.step(Math.min(t,1/60));dl(Ft),Hi.draw(Ft,Ft.elapsed,wr),Ft.done&&Jw(Ft)}an==="wardrobe"&&Hi.draw(null,i/1e3,wr),requestAnimationFrame(pl)}La();requestAnimationFrame(pl);
