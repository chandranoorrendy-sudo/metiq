(()=>{var Df=0,Sh=1,Nf=2;var dr=1,Uf=2,da=3,zs=0,In=1,sn=2,fr=0,fa=1,ho=2,wh=3,Th=4,hc=5;var pr=100,Ff=101,Of=102,kf=103,Bf=104,dc=200,fo=201,zf=202,Gf=203,Ah=204,po=205,Vf=206,Hf=207,Wf=208,qf=209,Xf=210,$f=211,Yf=212,Zf=213,Jf=214,Rl=0,Pl=1,Il=2,Zr=3,Ll=4,Dl=5,Nl=6,Ul=7,mo=0,Kf=1,jf=2,Ki=0,Eh=1,Ch=2,Rh=3,Ph=4,go=5,Ih=6,Lh=7;var Dh=300,vs=301,Gs=302,xo=303,vo=304,Jr=1e3,Wi=1001,Fl=1002,dn=1003,fc=1004;var Nh=1005;var xn=1006,Qf=1007;var ji=1008;var ii=1009,Uh=1010,Fh=1011,pa=1012,pc=1013,Ui=1014,Yn=1015,Bn=1016,mc=1017,gc=1018,mr=1020,Oh=35902,kh=35899,Bh=1021,zh=1022,di=1023,Xi=1026,Qi=1027,xc=1028,vc=1029,Vs=1030,_c=1031;var yc=1033,_o=33776,yo=33777,Mo=33778,bo=33779,Mc=35840,bc=35841,Sc=35842,wc=35843,Tc=36196,Ac=37492,Ec=37496,Cc=37488,Rc=37489,So=37490,Pc=37491,Ic=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,kc=37815,Bc=37816,zc=37817,Gc=37818,Vc=37819,Hc=37820,Wc=37821,qc=36492,Xc=36494,$c=36495,Yc=36283,Zc=36284,wo=36285,Jc=36286;var Oa=2300,Ol=2301,El=2302,uh=2303,hh=2400,dh=2401,fh=2402;var ep=3200;var To=0,tp=1,_s="",On="srgb",ka="srgb-linear",Ba="linear",jt="srgb";var Cl=7680;var np=519,ip=512,sp=513,rp=514,Gh=515,ap=516,op=517,Vh=518,Hh=519,Wh=35044,ma=35048;var qh="300 es",vi=2e3,Kr=2001;function v0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_0.Float16Array=Float16Array);function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=za("canvas");return i.style.display="block",i}var qd={},jr=null;function Ga(...i){let e="THREE."+i.shift();jr?jr("log",e,...i):console.log(e,...i)}function cp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Mt(...i){i=cp(i);let e="THREE."+i.shift();if(jr)jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=cp(i);let e="THREE."+i.shift();if(jr)jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qi(...i){let e=i.join(" ");e in qd||(qd[e]=!0,Mt(...i))}function up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hp={[Rl]:Rl,[Il]:Nl,[Ll]:Ll,[Zr]:Dl,[Pl]:Pl,[Nl]:Il,[Ul]:Ul,[Dl]:Zr},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fu=Math.PI/180,kl=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function M0(i,e){return(i%e+e)%e}function Ou(i,e,t){return(1-t)*i+t*e}function Kc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kh=class Kh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kh.prototype.isVector2=!0;var be=Kh,jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(h!==g||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);x=Math.sin(x*y)/T,o=Math.sin(o*y)/T,l=l*x+d*o,c=c*x+f*o,u=u*x+p*o,h=h*x+g*o}else{l=l*x+d*o,c=c*x+f*o,u=u*x+p*o,h=h*x+g*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var k=jh,ku=new k,Xd=new jn,Qh=class Qh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=s[0],m=s[3],x=s[6],y=s[1],T=s[4],b=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*g+o*y+l*w,r[3]=a*m+o*T+l*M,r[6]=a*x+o*b+l*v,r[1]=c*g+u*y+h*w,r[4]=c*m+u*T+h*M,r[7]=c*x+u*b+h*v,r[2]=d*g+f*y+p*w,r[5]=d*m+f*T+p*M,r[8]=d*x+f*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*c-u*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;var Ct=Qh,Bu=new Ct,$d=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:e,whitePoint:n,transfer:Ba,toXYZ:$d,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:$d,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Bt=b0();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=za("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zu(s[a].image)):r.push(zu(s[a]))}else r=zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}var w0=0,Gu=new k,Xn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=xn,a=ji,o=di,l=ii,c=i.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Hs(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Dh;Xn.DEFAULT_ANISOTROPY=1;var ed=class ed{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,w=(x+1)/2,M=(u+d)/4,v=(h+g)/4,_=(p+m)/4;return T>b&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=v/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-g)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ed.prototype.isVector4=!0;var Yt=ed,zl=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uc=class uc{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,g,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,g=c*h;t[0]=d+g*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,g=c*h;t[0]=d-g*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,g=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,A0)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Rs.crossVectors(n,oi),Rs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Rs.crossVectors(n,oi)),Rs.normalize(),Yo.crossVectors(oi,Rs),s[0]=Rs.x,s[4]=Yo.x,s[8]=oi.x,s[1]=Rs.y,s[5]=Yo.y,s[9]=oi.y,s[2]=Rs.z,s[6]=Yo.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],y=n[3],T=n[7],b=n[11],w=n[15],M=s[0],v=s[4],_=s[8],E=s[12],S=s[1],N=s[5],O=s[9],D=s[13],W=s[2],Y=s[6],z=s[10],V=s[14],$=s[3],Z=s[7],te=s[11],ve=s[15];return r[0]=a*M+o*S+l*W+c*$,r[4]=a*v+o*N+l*Y+c*Z,r[8]=a*_+o*O+l*z+c*te,r[12]=a*E+o*D+l*V+c*ve,r[1]=u*M+h*S+d*W+f*$,r[5]=u*v+h*N+d*Y+f*Z,r[9]=u*_+h*O+d*z+f*te,r[13]=u*E+h*D+d*V+f*ve,r[2]=p*M+g*S+m*W+x*$,r[6]=p*v+g*N+m*Y+x*Z,r[10]=p*_+g*O+m*z+x*te,r[14]=p*E+g*D+m*V+x*ve,r[3]=y*M+T*S+b*W+w*$,r[7]=y*v+T*N+b*Y+w*Z,r[11]=y*_+T*O+b*z+w*te,r[15]=y*E+T*D+b*V+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],g=e[7],m=e[11],x=e[15],y=l*f-c*d,T=o*f-c*h,b=o*d-l*h,w=a*f-c*u,M=a*d-l*u,v=a*h-o*u;return t*(g*y-m*T+x*b)-n*(p*y-m*w+x*M)+s*(p*T-g*w+x*v)-r*(p*b-g*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],g=e[13],m=e[14],x=e[15],y=t*o-n*a,T=t*l-s*a,b=t*c-r*a,w=n*l-s*o,M=n*c-r*o,v=s*c-r*l,_=u*g-h*p,E=u*m-d*p,S=u*x-f*p,N=h*m-d*g,O=h*x-f*g,D=d*x-f*m,W=y*D-T*O+b*N+w*S-M*E+v*_;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/W;return e[0]=(o*D-l*O+c*N)*Y,e[1]=(s*O-n*D-r*N)*Y,e[2]=(g*v-m*M+x*w)*Y,e[3]=(d*M-h*v-f*w)*Y,e[4]=(l*S-a*D-c*E)*Y,e[5]=(t*D-s*S+r*E)*Y,e[6]=(m*b-p*v-x*T)*Y,e[7]=(u*v-d*b+f*T)*Y,e[8]=(a*O-o*S+c*_)*Y,e[9]=(n*S-t*O-r*_)*Y,e[10]=(p*M-g*b+x*y)*Y,e[11]=(h*b-u*M-f*y)*Y,e[12]=(o*E-a*N-l*_)*Y,e[13]=(t*N-n*E+s*_)*Y,e[14]=(g*T-p*w-m*y)*Y,e[15]=(u*w-h*T+d*y)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,g=a*u,m=a*h,x=o*h,y=l*c,T=l*u,b=l*h,w=n.x,M=n.y,v=n.z;return s[0]=(1-(g+x))*w,s[1]=(f+b)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(d+x))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+T)*v,s[9]=(m-y)*v,s[10]=(1-(d+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,u=1/o,h=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,t.setFromRotationMatrix(Ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===vi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Kr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===vi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Kr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};uc.prototype.isMatrix4=!0;var Rt=uc,Ir=new k,Ai=new Rt,T0=new k(0,0,0),A0=new k(1,1,1),Rs=new k,Yo=new k,oi=new k,Zd=new Rt,Jd=new jn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E0=0,Kd=new k,Lr=new jn,ls=new Rt,Zo=new k,Ta=new k,C0=new k,R0=new jn,jd=new k(1,0,0),Qd=new k(0,1,0),ef=new k(0,0,1),tf={type:"added"},P0={type:"removed"},Dr={type:"childadded",child:null},Vu={type:"childremoved",child:null},Hu=!0,Wu=!0,wn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Qn,n=new jn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ct}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Wu,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Ta,Zo,this.up):ls.lookAt(Zo,Ta,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ls),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu=e}};wn.DEFAULT_UP=new k(0,1,0);var Et=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},js={h:0,s:0,l:0};function qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Bt.workingColorSpace){if(e=M0(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qu(a,r,e+1/3),this.g=qu(a,r,e),this.b=qu(a,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return Bt.workingToColorSpace(Fn.copy(this),e),Math.round(Dt(Fn.r*255,0,255))*65536+Math.round(Dt(Fn.g*255,0,255))*256+Math.round(Dt(Fn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=On){Bt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(js),Ei.s===0&&(Ei.h=js.h),js.s===0&&(js.h=Ei.h);let n=Ou(Ei.h,js.h,t),s=Ou(Ei.s,js.s,t),r=Ou(Ei.l,js.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new $e;$e.NAMES=pp;var Ha=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new k,cs=new k,Xu=new k,us=new k,Nr=new k,Ur=new k,nf=new k,$u=new k,Yu=new k,Zu=new k,Ju=new Yt,Ku=new Yt,ju=new Yt,na=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),cs.subVectors(n,t),Xu.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(cs),l=Ci.dot(Xu),c=cs.dot(cs),u=cs.dot(Xu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(a,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ju.setScalar(0),Ku.setScalar(0),ju.setScalar(0),Ju.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ju,r.x),a.addScaledVector(Ku,r.y),a.addScaledVector(ju,r.z),a}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),cs.subVectors(e,t),Ci.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ci.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),Ur.subVectors(r,n),$u.subVectors(e,n);let l=Nr.dot($u),c=Ur.dot($u);if(l<=0&&c<=0)return t.copy(n);Yu.subVectors(e,s);let u=Nr.dot(Yu),h=Ur.dot(Yu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Nr,a);Zu.subVectors(e,r);let f=Nr.dot(Zu),p=Ur.dot(Zu);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ur,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return nf.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(nf,o);let x=1/(m+g+d);return a=g*x,o=d*x,t.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Aa),Ko.subVectors(this.max,Aa),Fr.subVectors(e.a,Aa),Or.subVectors(e.b,Aa),kr.subVectors(e.c,Aa),!Qu(L0,Fr,Or,kr,Ko)))return!1;Ps.subVectors(Or,Fr),Is.subVectors(kr,Or),Qs.subVectors(Fr,kr);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-Qs.z,Qs.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,Qs.z,0,-Qs.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-Qs.y,Qs.x,0];return Qu(t,Fr,Or,kr,Ko)?(jo.crossVectors(Ps,Is),t=[jo.x,jo.y,jo.z],Qu(t,Fr,Or,kr,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new k,new k,new k,new k,new k,new k,new k,new k],Ri=new k,Jo=new Yi,Fr=new k,Or=new k,kr=new k,Ps=new k,Is=new k,Qs=new k,Aa=new k,Ko=new k,jo=new k,er=new k,L0=[1,0,0,0,1,0,0,0,1];function Qu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){er.fromArray(i,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=n.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gn=new k,Qo=new be,D0=0,Qt=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.array)}};var rr=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=new Yi,Ea=new k,eh=new k,ms=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(eh)),this.expandByPoint(Ea.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U0=0,xi=new Rt,th=new wn,Br=new k,li=new Yi,Ca=new Yi,Vi=new k,el=new k,tl=new k,Ht=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(v0(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,li.min),tl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(li.min,Ca.min),tl.addVectors(li.max,Ca.max),li.expandByPoint(el),li.expandByPoint(tl)):(li.expandByPoint(Ca.min),li.expandByPoint(Ca.max))}li.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vi.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),Vi.add(Br)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new k,l[E]=new k;let u=new k,h=new k,d=new k,f=new be,p=new be,g=new be,m=new k,x=new k;function y(E,S,N){c[E]=c[S]=c[N]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),g.sub(f);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(O),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(O),o[E].add(m),o[S].add(m),o[N].add(m),l[E].add(x),l[S].add(x),l[N].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,S=T.length;E<S;++E){let N=T[E],O=N.start,D=N.count;for(let W=O,Y=Math.min(e.count,O+D);W<Y;W+=3)y(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let b=new k,w=new k,M=new k,v=new k;function _(E){M.fromBufferAttribute(s,E),v.copy(M);let S=o[E];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,S);let O=w.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,O)}for(let E=0,S=n.count;E<S;++E)c[E]&&_(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vi.fromBufferAttribute(e,t),Vi.normalize(),e.setXYZ(t,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let x=0;x<u;x++)d[p++]=c[f++]}return new Qt(d,u,h)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new k,ia=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.data.array)}},nh=new k,F0=new k,O0=new Ct,ci=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nh.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},k0=0,Pi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=fa,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=po,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ds=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,Ra=new k,Gr=new k,Vr=new k,Hr=new be,Pa=new be,mp=new Rt,nl=new k,Ia=new k,il=new k,rf=new be,ih=new be,af=new be,or=class extends wn{constructor(e=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wa(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new ia(n,3,0,!1)),zr.setAttribute("uv",new ia(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sl(nl.set(-.5,-.5,0),Vr,a,Gr,s,r),sl(Ia.set(.5,-.5,0),Vr,a,Gr,s,r),sl(il.set(.5,.5,0),Vr,a,Gr,s,r),rf.set(0,0),ih.set(1,0),af.set(1,1);let o=e.ray.intersectTriangle(nl,Ia,il,!1,Ra);if(o===null&&(sl(Ia.set(-.5,.5,0),Vr,a,Gr,s,r),ih.set(0,1),o=e.ray.intersectTriangle(nl,il,Ia,!1,Ra),o===null))return;let l=e.ray.origin.distanceTo(Ra);l<e.near||l>e.far||t.push({distance:l,point:Ra.clone(),uv:na.getInterpolation(Ra,nl,Ia,il,rf,ih,af,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sl(i,e,t,n,s,r){Hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Pa.x=r*Hr.x-s*Hr.y,Pa.y=s*Hr.x+r*Hr.y):Pa.copy(Hr),i.copy(e),i.x+=Pa.x,i.y+=Pa.y,i.applyMatrix4(mp)}var ds=new k,sh=new k,rl=new k,al=new k,sa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),al.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sh).addScaledVector(rl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,y=n.y-a.y,T=n.z-a.z,b=Math.abs(l),w=Math.abs(c),M=Math.abs(u),v,_,E,S,N,O,D,W,Y,z,V,$;if(b>=w&&b>=M?(E=l,O=h,Y=p,$=x,l>=0?(v=c,_=u,S=d,N=f,D=g,W=m,z=y,V=T):(v=u,_=c,S=f,N=d,D=m,W=g,z=T,V=y)):w>=M?(E=c,O=d,Y=g,$=y,c>=0?(v=u,_=l,S=f,N=h,D=m,W=p,z=T,V=x):(v=l,_=u,S=h,N=f,D=p,W=m,z=x,V=T)):(E=u,O=f,Y=m,$=T,u>=0?(v=l,_=c,S=h,N=d,D=p,W=g,z=x,V=y):(v=c,_=l,S=d,N=h,D=g,W=p,z=y,V=x)),E===0)return null;let Z=v/E,te=_/E,ve=1/E,ge=S-Z*O,Je=N-te*O,oe=D-Z*Y,De=W-te*Y,He=z-Z*$,q=V-te*$,xe=He*De-q*oe,We=ge*q-Je*He,dt=oe*Je-De*ge;if(s){if(xe<0||We<0||dt<0)return null}else if((xe<0||We<0||dt<0)&&(xe>0||We>0||dt>0))return null;let Ne=xe+We+dt;if(Ne===0)return null;let Ke=ve*(xe*O+We*Y+dt*$);return(Ne>0?Ke<0:Ke>0)?null:this.at(Ke/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=new Rt,tr=new sa,ol=new ms,lf=new k,ll=new k,cl=new k,ul=new k,cf=new k,uf=new k,hf=new k,hl=new be,dl=new be,fl=new be,rh=new Yt,pl=new Yt,df=new k,ml=new k,nt=class extends wn{constructor(e=new Ht,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(rh.fromBufferAttribute(a[c],t),o?pl.addScaledVector(rh,h):pl.addScaledVector(rh.sub(n),h))}n.add(pl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(ol.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ol,lf)===null||tr.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(of.copy(r).invert(),tr.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=T;b<w;b+=3){let M=o.getX(b),v=o.getX(b+1),_=o.getX(b+2);s=gl(this,x,e,n,c,u,h,M,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=gl(this,a,e,n,c,u,h,y,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=T;b<w;b+=3){let M=b,v=b+1,_=b+2;s=gl(this,x,e,n,c,u,h,M,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=m,T=m+1,b=m+2;s=gl(this,a,e,n,c,u,h,y,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function B0(i,e,t,n,s,r,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;ml.copy(o),ml.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ml);return c<t.near||c>t.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ll),i.getVertexAttribute("position",l,cl),i.getVertexAttribute("position",c,ul);let u=B0(i,e,t,n,ll,cl,ul,df);if(u){let h=new k;na.getBarycoord(df,ll,cl,ul,h),s&&(i.getVertexAttribute("uv",o,hl),i.getVertexAttribute("uv",l,dl),i.getVertexAttribute("uv",c,fl),u.uv=new be().addScaledVector(hl,h.x).addScaledVector(dl,h.y).addScaledVector(fl,h.z)),r&&(i.getVertexAttribute("uv1",o,hl),i.getVertexAttribute("uv1",l,dl),i.getVertexAttribute("uv1",c,fl),u.uv1=new be().addScaledVector(hl,h.x).addScaledVector(dl,h.y).addScaledVector(fl,h.z)),a&&(i.getVertexAttribute("normal",o,cf),i.getVertexAttribute("normal",l,uf),i.getVertexAttribute("normal",c,hf),u.normal=new k().addScaledVector(cf,h.x).addScaledVector(uf,h.y).addScaledVector(hf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};na.getNormal(ll,cl,ul,d.normal),u.face=d,u.barycoord=h}return u}var Zi=class extends Xn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dn,u=dn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Rt,ff=new Rt,xl=[],pf=new Yi,z0=new Rt,La=new nt,Da=new ms,Ii=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),pf.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Da.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),ff.multiplyMatrices(n,Wr),La.matrixWorld=ff,La.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,xc,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new ms,G0=new be(.5,.5),vl=new k,Ns=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],y=r[12],T=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,x-p,w-y).normalize(),s[1].setComponents(c+a,f+u,x+p,w+y).normalize(),s[2].setComponents(c+o,f+h,x+g,w+T).normalize(),s[3].setComponents(c-o,f-h,x-g,w-T).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,x-m,w-b).normalize();else if(s[4].setComponents(c-l,f-d,x-m,w-b).normalize(),t===vi)s[5].setComponents(c+l,f+d,x+m,w+b).normalize();else if(t===Kr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=G0.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new Rt,Vl=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hl=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new Rt,ph=new sa,_l=new ms,yl=new k,qa=class extends wn{constructor(e=new Ht,t=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;gf.copy(s).invert(),ph.copy(e.ray).applyMatrix4(gf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);yl.fromBufferAttribute(h,m),xf(yl,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,g=f;p<g;p++)yl.fromBufferAttribute(h,p),xf(yl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(i,e,t,n,s,r,a){let o=ph.distanceSqToPoint(i);if(o<t){let l=new k;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xa=class extends Xn{constructor(e=[],t=vs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends Xn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Xn{constructor(e,t,n=Ui,s,r,a,o=dn,l=dn,c,u=Xi,h=1){if(u!==Xi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends Li{constructor(e,t=Ui,n=vs,s,r,a=dn,o=dn,l,c=Xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ya=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$n=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function p(g,m,x,y,T,b,w,M,v,_,E){let S=b/v,N=w/_,O=b/2,D=w/2,W=M/2,Y=v+1,z=_+1,V=0,$=0,Z=new k;for(let te=0;te<z;te++){let ve=te*N-D;for(let ge=0;ge<Y;ge++){let Je=ge*S-O;Z[g]=Je*y,Z[m]=ve*T,Z[x]=W,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[m]=0,Z[x]=M>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ge/v),h.push(1-te/_),V+=1}}for(let te=0;te<_;te++)for(let ve=0;ve<v;ve++){let ge=d+ve+Y*te,Je=d+ve+Y*(te+1),oe=d+(ve+1)+Y*(te+1),De=d+(ve+1)+Y*te;l.push(ge,Je,De),l.push(Je,oe,De),$+=6}o.addGroup(f,$,E),f+=$,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Za=class i extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+r,g=s+1,m=new k,x=new k;for(let y=0;y<=p;y++){let T=0,b=0,w=0,M=0;if(y<=n){let E=y/n,S=E*Math.PI/2;b=-u-e*Math.cos(S),w=e*Math.sin(S),M=-e*Math.cos(S),T=E*h}else if(y<=n+r){let E=(y-n)/r;b=-u+E*t,w=e,M=0,T=h+E*d}else{let E=(y-n-r)/n,S=E*Math.PI/2;b=u+e*Math.sin(S),w=e*Math.cos(S),M=e*Math.sin(S),T=h+d+E*h}let v=Math.max(0,Math.min(1,T/f)),_=0;y===0?_=-.5/s:y===p&&(_=.5/s);for(let E=0;E<=s;E++){let S=E/s,N=S*Math.PI*2,O=Math.sin(N),D=Math.cos(N);x.x=-w*D,x.y=b,x.z=w*O,o.push(x.x,x.y,x.z),m.set(-w*D,M,w*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+_,v)}if(y>0){let E=(y-1)*g;for(let S=0;S<s;S++){let N=E+S,O=E+S+1,D=y*g+S,W=y*g+S+1;a.push(N,O,D),a.push(O,W,D)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_i=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,g=[],m=n/2,x=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function y(){let b=new k,w=new k,M=0,v=(t-e)/n;for(let _=0;_<=r;_++){let E=[],S=_/r,N=S*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,W=D*l+o,Y=Math.sin(W),z=Math.cos(W);w.x=N*Y,w.y=-S*n+m,w.z=N*z,h.push(w.x,w.y,w.z),b.set(Y,v,z).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-S),E.push(p++)}g.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let S=g[E][_],N=g[E+1][_],O=g[E+1][_+1],D=g[E][_+1];(e>0||E!==0)&&(u.push(S,N,D),M+=3),(t>0||E!==r-1)&&(u.push(N,O,D),M+=3)}c.addGroup(x,M,0),x+=M}function T(b){let w=p,M=new be,v=new k,_=0,E=b===!0?e:t,S=b===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),p++;let N=p;for(let O=0;O<=s;O++){let W=O/s*l+o,Y=Math.cos(W),z=Math.sin(W);v.x=E*z,v.y=m*S,v.z=E*Y,h.push(v.x,v.y,v.z),d.push(0,S,0),M.x=Y*.5+.5,M.y=z*.5*S+.5,f.push(M.x,M.y),p++}for(let O=0;O<s;O++){let D=w+O,W=N+O;b===!0?u.push(W,W+1,D):u.push(W+1,W,D),_+=3}c.addGroup(x,_,b===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pn=class i extends kn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wl=class i extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new k,b=new k,w=new k;for(let M=0;M<t.length;M+=3)f(t[M+0],T),f(t[M+1],b),f(t[M+2],w),l(T,b,w,y)}function l(y,T,b,w){let M=w+1,v=[];for(let _=0;_<=M;_++){v[_]=[];let E=y.clone().lerp(b,_/M),S=T.clone().lerp(b,_/M),N=M-_;for(let O=0;O<=N;O++)O===0&&_===M?v[_][O]=E:v[_][O]=E.clone().lerp(S,O/N)}for(let _=0;_<M;_++)for(let E=0;E<2*(M-_)-1;E++){let S=Math.floor(E/2);E%2===0?(d(v[_][S+1]),d(v[_+1][S]),d(v[_][S])):(d(v[_][S+1]),d(v[_+1][S+1]),d(v[_+1][S]))}}function c(y){let T=new k;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(y),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let y=new k;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let b=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;a.push(b,1-w)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let T=a[y+0],b=a[y+2],w=a[y+4],M=Math.max(T,b,w),v=Math.min(T,b,w);M>.9&&v<.1&&(T<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,T){let b=y*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function p(){let y=new k,T=new k,b=new k,w=new k,M=new be,v=new be,_=new be;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),M.set(a[S+0],a[S+1]),v.set(a[S+2],a[S+3]),_.set(a[S+4],a[S+5]),w.copy(y).add(T).add(b).divideScalar(3);let N=m(w);g(M,S+0,y,N),g(v,S+2,T,N),g(_,S+4,b,N)}}function g(y,T,b,w){w<0&&y.x===1&&(a[T]=y.x-1),b.x===0&&b.z===0&&(a[T]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vf=new k,_f=new k,ah=new Xh,oh=new Xh,lh=new Xh,Di=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(_f.subVectors(s[0],s[1]).add(s[0]),c=_f);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ah.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,g,m),oh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,g,m),lh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),oh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),lh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ah.calc(l),oh.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function V0(i,e){let t=1-i;return t*t*e}function H0(i,e){return 2*(1-i)*i*e}function W0(i,e){return i*i*e}function Ua(i,e,t,n){return V0(i,e)+H0(i,t)+W0(i,n)}function q0(i,e){let t=1-i;return t*t*t*e}function X0(i,e){let t=1-i;return 3*t*t*i*e}function $0(i,e){return 3*(1-i)*i*i*e}function Y0(i,e){return i*i*i*e}function Fa(i,e,t,n,s){return q0(i,e)+X0(i,t)+$0(i,n)+Y0(i,s)}var Ja=class extends ui{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends ui{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y),Fa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends ui{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ui{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ui{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends ui{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y),Ua(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(yf(o,l.x,c.x,u.x,h.x),yf(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Di,CubicBezierCurve:Ja,CubicBezierCurve3:Xl,EllipseCurve:aa,LineCurve:Ka,LineCurve3:$l,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Qa,SplineCurve:cr}),Zl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},eo=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ka(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ja(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gs=class extends eo{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new eo().fromJSON(s))}return this}};function Z0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=eg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return to(r,a,t,o,l,c,0),a}function gp(i,e,t,n,s){let r;if(s===hg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mf(a/n|0,i[a],i[a+1],r);return r&&oa(r,r.next)&&(io(r),r=r.next),r}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||hn(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function to(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?K0(i,n,s,r):J0(i)){e.push(l.i,i.i,c.i),io(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=j0(ur(i),e),to(i,e,t,n,s,r,2)):a===2&&Q0(i,e,t,n,s,r):to(ur(i),e,t,n,s,r,1);break}}}function J0(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Na(s,o,r,l,a,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function K0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),g=Math.max(o,l,c),m=Math.max(u,h,d),x=mh(f,p,e,t,n),y=mh(g,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=x&&b&&b.z<=y;){if(T.x>=f&&T.x<=g&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Na(o,u,l,h,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Na(o,u,l,h,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=x;){if(T.x>=f&&T.x<=g&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Na(o,u,l,h,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Na(o,u,l,h,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function j0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oa(n,s)&&vp(n,t,t.next,s)&&no(n,s)&&no(s,n)&&(e.push(n.i,t.i,s.i),io(t),io(t.next),t=i=s),t=t.next}while(t!==i);return ur(t)}function Q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lg(a,o)){let l=_p(a,o);a=ur(a,a.next),l=ur(l,l.next),to(a,e,t,n,s,r,0),to(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function eg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(og(c))}s.sort(tg);for(let r=0;r<s.length;r++)t=ng(s[r],t);return t}function tg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ng(i,e){let t=ig(i,e);if(!t)return e;let n=_p(t,i);return ur(n,n.next),ur(t,t.next)}function ig(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(oa(i,t))return t;do{if(oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);no(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&sg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function sg(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function rg(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function og(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&xp(i,e,t,n,s,r,a,o)}function lg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cg(i,e)&&(no(i,e)&&no(e,i)&&ug(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||oa(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function vp(i,e,t,n){let s=bl(hn(i,e,t)),r=bl(hn(i,e,n)),a=bl(hn(t,n,i)),o=bl(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&Ml(i,t,e)||r===0&&Ml(i,n,e)||a===0&&Ml(t,i,n)||o===0&&Ml(t,e,n))}function Ml(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bl(i){return i>0?1:i<0?-1:0}function cg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function no(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function ug(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=gh(i.i,i.x,i.y),n=gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mf(i,e,t,n){let s=gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xh=class{static triangulate(e,t,n=2){return Z0(e,t,n)}},ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bf(e),Sf(n,e);let a=e.length;t.forEach(bf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sf(n,t[l]);let o=xh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Us=class i extends Ht{constructor(e=new gs([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:dg,T,b=!1,w,M,v,_;if(x){T=x.getSpacedPoints(u),b=!0,d=!1;let re=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(u,re),M=new k,v=new k,_=new k}d||(m=0,f=0,p=0,g=0);let E=o.extractPoints(c),S=E.shape,N=E.holes;!ir.isClockWise(S)&&(S=S.reverse());for(let re=0,we=N.length;re<we;re++){let pe=N[re];ir.isClockWise(pe)&&(N[re]=pe.reverse())}function D(re){let pe=10000000000000001e-36,Oe=re[0];for(let Te=1;Te<=re.length;Te++){let pt=Te%re.length,et=re[pt],bt=et.x-Oe.x,wt=et.y-Oe.y,ze=bt*bt+wt*wt,G=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(Oe.x),Math.abs(Oe.y)),Xt=pe*G*G;if(ze<=Xt){re.splice(pt,1),Te--;continue}Oe=et}}D(S),N.forEach(D);let W=N.length,Y=S;for(let re=0;re<W;re++){let we=N[re];S=S.concat(we)}function z(re,we,pe){return we||_t("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(we,pe)}let V=S.length;function $(re,we,pe){let Oe,Te,pt,et=re.x-we.x,bt=re.y-we.y,wt=pe.x-re.x,ze=pe.y-re.y,G=et*et+bt*bt,Xt=et*ze-bt*wt;if(Math.abs(Xt)>Number.EPSILON){let Tt=Math.sqrt(G),Gt=Math.sqrt(wt*wt+ze*ze),Ee=we.x-bt/Tt,$t=we.y+et/Tt,lt=pe.x-ze/Gt,st=pe.y+wt/Gt,L=((lt-Ee)*ze-(st-$t)*wt)/(et*ze-bt*wt);Oe=Ee+et*L-re.x,Te=$t+bt*L-re.y;let C=Oe*Oe+Te*Te;if(C<=2)return new be(Oe,Te);pt=Math.sqrt(C/2)}else{let Tt=!1;et>Number.EPSILON?wt>Number.EPSILON&&(Tt=!0):et<-Number.EPSILON?wt<-Number.EPSILON&&(Tt=!0):Math.sign(bt)===Math.sign(ze)&&(Tt=!0),Tt?(Oe=-bt,Te=et,pt=Math.sqrt(G)):(Oe=et,Te=bt,pt=Math.sqrt(G/2))}return new be(Oe/pt,Te/pt)}let Z=[];for(let re=0,we=Y.length,pe=we-1,Oe=re+1;re<we;re++,pe++,Oe++)pe===we&&(pe=0),Oe===we&&(Oe=0),Z[re]=$(Y[re],Y[pe],Y[Oe]);let te=[],ve,ge=Z.concat();for(let re=0,we=W;re<we;re++){let pe=N[re];ve=[];for(let Oe=0,Te=pe.length,pt=Te-1,et=Oe+1;Oe<Te;Oe++,pt++,et++)pt===Te&&(pt=0),et===Te&&(et=0),ve[Oe]=$(pe[Oe],pe[pt],pe[et]);te.push(ve),ge=ge.concat(ve)}let Je;if(m===0)Je=ir.triangulateShape(Y,N);else{let re=[],we=[];for(let pe=0;pe<m;pe++){let Oe=pe/m,Te=f*Math.cos(Oe*Math.PI/2),pt=p*Math.sin(Oe*Math.PI/2)+g;for(let et=0,bt=Y.length;et<bt;et++){let wt=z(Y[et],Z[et],pt);We(wt.x,wt.y,-Te),Oe===0&&re.push(wt)}for(let et=0,bt=W;et<bt;et++){let wt=N[et];ve=te[et];let ze=[];for(let G=0,Xt=wt.length;G<Xt;G++){let Tt=z(wt[G],ve[G],pt);We(Tt.x,Tt.y,-Te),Oe===0&&ze.push(Tt)}Oe===0&&we.push(ze)}}Je=ir.triangulateShape(re,we)}let oe=Je.length,De=p+g;for(let re=0;re<V;re++){let we=d?z(S[re],ge[re],De):S[re];b?(v.copy(w.normals[0]).multiplyScalar(we.x),M.copy(w.binormals[0]).multiplyScalar(we.y),_.copy(T[0]).add(v).add(M),We(_.x,_.y,_.z)):We(we.x,we.y,0)}for(let re=1;re<=u;re++)for(let we=0;we<V;we++){let pe=d?z(S[we],ge[we],De):S[we];b?(v.copy(w.normals[re]).multiplyScalar(pe.x),M.copy(w.binormals[re]).multiplyScalar(pe.y),_.copy(T[re]).add(v).add(M),We(_.x,_.y,_.z)):We(pe.x,pe.y,h/u*re)}for(let re=m-1;re>=0;re--){let we=re/m,pe=f*Math.cos(we*Math.PI/2),Oe=p*Math.sin(we*Math.PI/2)+g;for(let Te=0,pt=Y.length;Te<pt;Te++){let et=z(Y[Te],Z[Te],Oe);We(et.x,et.y,h+pe)}for(let Te=0,pt=N.length;Te<pt;Te++){let et=N[Te];ve=te[Te];for(let bt=0,wt=et.length;bt<wt;bt++){let ze=z(et[bt],ve[bt],Oe);b?We(ze.x,ze.y+T[u-1].y,T[u-1].x+pe):We(ze.x,ze.y,h+pe)}}}He(),q();function He(){let re=s.length/3;if(d){let we=0,pe=V*we;for(let Oe=0;Oe<oe;Oe++){let Te=Je[Oe];dt(Te[2]+pe,Te[1]+pe,Te[0]+pe)}we=u+m*2,pe=V*we;for(let Oe=0;Oe<oe;Oe++){let Te=Je[Oe];dt(Te[0]+pe,Te[1]+pe,Te[2]+pe)}}else{for(let we=0;we<oe;we++){let pe=Je[we];dt(pe[2],pe[1],pe[0])}for(let we=0;we<oe;we++){let pe=Je[we];dt(pe[0]+V*u,pe[1]+V*u,pe[2]+V*u)}}n.addGroup(re,s.length/3-re,0)}function q(){let re=s.length/3,we=0;xe(Y,we),we+=Y.length;for(let pe=0,Oe=N.length;pe<Oe;pe++){let Te=N[pe];xe(Te,we),we+=Te.length}n.addGroup(re,s.length/3-re,1)}function xe(re,we){let pe=re.length;for(;--pe>=0;){let Oe=pe,Te=pe-1;Te<0&&(Te=re.length-1);for(let pt=0,et=u+m*2;pt<et;pt++){let bt=V*pt,wt=V*(pt+1),ze=we+Oe+bt,G=we+Te+bt,Xt=we+Te+wt,Tt=we+Oe+wt;Ne(ze,G,Xt,Tt)}}}function We(re,we,pe){l.push(re),l.push(we),l.push(pe)}function dt(re,we,pe){Ke(re),Ke(we),Ke(pe);let Oe=s.length/3,Te=y.generateTopUV(n,s,Oe-3,Oe-2,Oe-1);ft(Te[0]),ft(Te[1]),ft(Te[2])}function Ne(re,we,pe,Oe){Ke(re),Ke(we),Ke(Oe),Ke(we),Ke(pe),Ke(Oe);let Te=s.length/3,pt=y.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);ft(pt[0]),ft(pt[1]),ft(pt[3]),ft(pt[1]),ft(pt[2]),ft(pt[3])}function Ke(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function ft(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},dg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(d,1-p),new be(g,1-x)]:[new be(o,1-l),new be(u,1-h),new be(f,1-p),new be(m,1-x)]}};function fg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fs=class i extends Wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends Ht{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new k,d=new be,f=new k,p=new k,g=new k,m=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let y=0;y<=t;y++){let T=n+y*u*s,b=Math.sin(T),w=Math.cos(T);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*b,h.y=e[M].y,h.z=e[M].x*w,a.push(h.x,h.y,h.z),d.x=y/t,d.y=M/(e.length-1),o.push(d.x,d.y);let v=l[3*M+0]*b,_=l[3*M+1],E=l[3*M+0]*w;c.push(v,_,E)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let b=T+y*e.length,w=b,M=b+e.length,v=b+e.length+1,_=b+1;r.push(w,M,_),r.push(v,_,M)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ni=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],g=[],m=[];for(let x=0;x<u;x++){let y=x*d-a;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-y,0),g.push(0,0,1),m.push(T/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let T=y+c*x,b=y+c*(x+1),w=y+1+c*(x+1),M=y+1+c*x;f.push(T,b,M),f.push(b,w,M)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new k,p=new be;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=h*Math.cos(x),f.y=h*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let x=0;x<n;x++){let y=x+m,T=y,b=y+n+1,w=y+n+2,M=y+1;o.push(T,b,M),o.push(b,w,M)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ot=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new k,d=new k,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let y=[],T=x/n,b=a+T*o,w=e*Math.cos(b),M=Math.sqrt(e*e-w*w),v=0;x===0&&a===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let E=_/t,S=s+E*r;h.x=-M*Math.cos(S),h.y=w,h.z=M*Math.sin(S),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(E+v,1-T),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let T=u[x][y+1],b=u[x][y],w=u[x+1][y],M=u[x+1][y+1];(x!==0||a>0)&&f.push(T,b,M),(x!==n-1||l<Math.PI)&&f.push(b,w,M)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xs=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new k,f=new k,p=new k;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=s;x++){let y=x/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(x/s),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){let x=(s+1)*g+m-1,y=(s+1)*(g-1)+m-1,T=(s+1)*(g-1)+m,b=(s+1)*g+m;l.push(x,y,b),l.push(y,T,b)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ji=class i extends Ht{constructor(e=new Qa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new be,u=new k,h=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function g(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),x()}function m(T){u=e.getPointAt(T/t,u);let b=a.normals[T],w=a.binormals[T];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,_=Math.sin(v),E=-Math.cos(v);l.x=E*b.x+_*w.x,l.y=E*b.y+_*w.y,l.z=E*b.z+_*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function x(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let w=(s+1)*(T-1)+(b-1),M=(s+1)*T+(b-1),v=(s+1)*T+b,_=(s+1)*(T-1)+b;p.push(w,M,_),p.push(M,v,_)}}function y(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)c.x=T/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wf(s))s.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var yp={clone:gr,merge:zn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jl=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pn=class extends Pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ni=class extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kl=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-n;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*n-t;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,x=-d*m+2*d*g-d*p,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*g+.5*p,b=f*m-f*g;for(let w=0;w!==o;++w)r[w]=x*a[u+w]+y*a[c+w]+T*a[l+w]+b*a[h+w];return r}},ec=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},tc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=f*d+p*2,y=h[x],T=h[x+1],b=e*d+p*2,w=u[b],M=u[b+1],v=vg(n,t,y,w,s);r[p]=Mp(v,g,T,M,m)}return r}};function Mp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sl(e.settings)&&(n.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oa:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sl(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sl(this.settings)&&(Af(this.settings.inTangents,e),Af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Af(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Ol;var ks=class extends hi{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Oa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends hi{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Oa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new oc,lc=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ro=class extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Rt,Ef=new k,Cf=new k,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new k,Tl=new jn,Hi=new k,oo=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Tl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new k,Rf=new be,Pf=new be,Sn=class extends oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(Fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,Pf),t.subVectors(Pf,Rf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var vh=class extends ao{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends ca{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hr=class extends oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends ao{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xr=-90,$r=1,ha=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Xr,$r,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Xr,$r,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Xr,$r,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Xr,$r,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Xr,$r,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Xr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cc=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",_g=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",yg="[^"+Yh.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Zh),bg=/(WCOD+)?/.source.replace("WCOD",yg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Tg=new RegExp("^"+Mg+bg+Sg+wg+"$"),Ag=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(n)||Al.includes(t.objectIndex)||Al.includes(s)||Al.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=yh;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var If=new Rt,co=class{constructor(e,t,n=0,s=1/0){this.ray=new sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return If.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(Lf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(Lf),n}};function Lf(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],e,t,!0)}}var td=class td{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};td.prototype.isMatrix2=!0;var bh=td;var fs=Eg();function Eg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Cg(i){Math.abs(i)>65504&&Mt("DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),fs.floatView[0]=i;let e=fs.uint32View[0],t=e>>23&511;return fs.baseTable[t]+((e&8388607)>>fs.shiftTable[t])}function Rg(i){let e=i>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[e]+(i&1023)]+fs.exponentTable[e],fs.floatView[0]}var uo=class{static toHalfFloat(e){return Cg(e)}static fromHalfFloat(e){return Rg(e)}};function Jh(i,e,t,n){let s=Pg(n);switch(t){case Bh:return i*e;case xc:return i*e/s.components*s.byteLength;case vc:return i*e/s.components*s.byteLength;case Vs:return i*e*2/s.components*s.byteLength;case _c:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case yc:return i*e*4/s.components*s.byteLength;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:case wc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case Sc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:case Cc:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:case So:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qc:case Xc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pg(i){switch(i){case ii:case Uh:return{byteLength:1,components:1};case pa:case Fh:case Bn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ui:case pc:case Yn:return{byteLength:4,components:1};case Oh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fg(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Nx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ux=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rv=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Hv=`#if DEPTH_PACKING == 3200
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
}`,Wv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Og,alphahash_pars_fragment:kg,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:Gg,alphatest_pars_fragment:Vg,aomap_fragment:Hg,aomap_pars_fragment:Wg,batching_pars_vertex:qg,batching_vertex:Xg,begin_vertex:$g,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ax,defaultnormal_vertex:ox,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:ux,emissivemap_pars_fragment:hx,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Cx,envmap_vertex:vx,fog_vertex:_x,fog_pars_vertex:yx,fog_fragment:Mx,fog_pars_fragment:bx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Ex,lights_toon_fragment:Rx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Lx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ux,lights_fragment_maps:Fx,lights_fragment_end:Ox,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Vx,map_fragment:Hx,map_pars_fragment:Wx,map_particle_fragment:qx,map_particle_pars_fragment:Xx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Zx,morphcolor_vertex:Jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:jx,morphtarget_vertex:Qx,normal_fragment_begin:ev,normal_fragment_maps:tv,normal_pars_fragment:nv,normal_pars_vertex:iv,normal_vertex:sv,normalmap_pars_fragment:rv,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:lv,iridescence_pars_fragment:cv,opaque_fragment:uv,packing:hv,premultiplied_alpha_fragment:dv,project_vertex:fv,dithering_fragment:pv,dithering_pars_fragment:mv,roughnessmap_fragment:gv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:vv,shadowmap_pars_vertex:_v,shadowmap_vertex:yv,shadowmask_pars_fragment:Mv,skinbase_vertex:bv,skinning_pars_vertex:Sv,skinning_vertex:wv,skinnormal_vertex:Tv,specularmap_fragment:Av,specularmap_pars_fragment:Ev,tonemapping_fragment:Cv,tonemapping_pars_fragment:Rv,transmission_fragment:Pv,transmission_pars_fragment:Iv,uv_pars_fragment:Lv,uv_pars_vertex:Dv,uv_vertex:Nv,worldpos_vertex:Uv,background_vert:Fv,background_frag:Ov,backgroundCube_vert:kv,backgroundCube_frag:Bv,cube_vert:zv,cube_frag:Gv,depth_vert:Vv,depth_frag:Hv,distance_vert:Wv,distance_frag:qv,equirect_vert:Xv,equirect_frag:$v,linedashed_vert:Yv,linedashed_frag:Zv,meshbasic_vert:Jv,meshbasic_frag:Kv,meshlambert_vert:jv,meshlambert_frag:Qv,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:u_,points_frag:h_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},Co=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:fr});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=xn),new ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ha(1,10,null),this._boxMesh=new nt(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vs||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nu(i,e,t){return new Co(i,{minFilter:ji,generateMipmaps:e,type:Bn,colorSpace:ka,depthBuffer:t})}function xa(i,e,t){return new fn({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:In,blending:fr,depthTest:!1,depthWrite:!1})}function Sp(i){return xa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(i){return xa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g_=256,Tp=256,x_=512,sd=class{constructor(e){this._cubeMapGenerator=new tu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kc(6/r),16),g_),o=Math.min(2*a,Tp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nu(a,!1,!1),n.texture.minFilter=xn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vs||e.mapping===Gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Kc(s),Tp),x_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v_(){return xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var qe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},ts={basic:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:zn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:zn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:zn([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:zn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:zn([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:zn([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:zn([qe.common,qe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:zn([qe.lights,qe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ts.physical={uniforms:zn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Qc={r:0,b:0,g:0},__=new Rt,qp=new Ct;qp.set(-1,0,0,0,1,0,0,0,1);function y_(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function g(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===vs||v===Gs||v===xo||v===vo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let _=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==_){let E=M.image;if(!(E&&(M.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new sd(i)),v.renderTarget=p.fromTexture(M,_,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function x(w){let M=!1,v=g(w);v===null?T(a,o):v&&v.isColor&&(T(v,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,M){let v=g(M);v&&v.isCubeTexture?(c===void 0&&(c=new nt(new $n(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:gr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=Bt.getTransfer(v.colorSpace)!==jt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new Ni(2,2),new fn({name:"BackgroundMaterial",uniforms:gr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,M){w.getRGB(Qc,$h(i)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:x,addToRenderList:y,dispose:b}}function M_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,O,D,W,Y){let z=!1,V=h(N,W,D,O);r!==V&&(r=V,c(r.object)),z=f(N,W,D,Y),z&&p(N,W,D,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(N,O,D,W),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,O,D,W){let Y=W.wireframe===!0,z=n[O.id];z===void 0&&(z={},n[O.id]=z);let V=N.isInstancedMesh===!0?N.id:0,$=z[V];$===void 0&&($={},z[V]=$);let Z=$[D.id];Z===void 0&&(Z={},$[D.id]=Z);let te=Z[Y];return te===void 0&&(te=d(l()),Z[Y]=te),te}function d(N){let O=[],D=[],W=[];for(let Y=0;Y<t;Y++)O[Y]=0,D[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:W,object:N,attributes:{},index:null}}function f(N,O,D,W){let Y=r.attributes,z=O.attributes,V=0,$=D.getAttributes();for(let Z in $)if($[Z].location>=0){let ve=Y[Z],ge=z[Z];if(ge===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(ge=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(ge=N.instanceColor)),ve===void 0||ve.attribute!==ge||ge&&ve.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==W}function p(N,O,D,W){let Y={},z=O.attributes,V=0,$=D.getAttributes();for(let Z in $)if($[Z].location>=0){let ve=z[Z];ve===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor));let ge={};ge.attribute=ve,ve&&ve.data&&(ge.data=ve.data),Y[Z]=ge,V++}r.attributes=Y,r.attributesNum=V,r.index=W}function g(){let N=r.newAttributes;for(let O=0,D=N.length;O<D;O++)N[O]=0}function m(N){x(N,0)}function x(N,O){let D=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;D[N]=1,W[N]===0&&(i.enableVertexAttribArray(N),W[N]=1),Y[N]!==O&&(i.vertexAttribDivisor(N,O),Y[N]=O)}function y(){let N=r.newAttributes,O=r.enabledAttributes;for(let D=0,W=O.length;D<W;D++)O[D]!==N[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function T(N,O,D,W,Y,z,V){V===!0?i.vertexAttribIPointer(N,O,D,Y,z):i.vertexAttribPointer(N,O,D,W,Y,z)}function b(N,O,D,W){g();let Y=W.attributes,z=D.getAttributes(),V=O.defaultAttributeValues;for(let $ in z){let Z=z[$];if(Z.location>=0){let te=Y[$];if(te===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){let ve=te.normalized,ge=te.itemSize,Je=e.get(te);if(Je===void 0)continue;let oe=Je.buffer,De=Je.type,He=Je.bytesPerElement,q=De===i.INT||De===i.UNSIGNED_INT||te.gpuType===pc;if(te.isInterleavedBufferAttribute){let xe=te.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,dt=te.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ne=0;Ne<Z.locationSize;Ne++)x(Z.location+Ne,xe.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ne=0;Ne<Z.locationSize;Ne++)m(Z.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ne=0;Ne<Z.locationSize;Ne++)T(Z.location+Ne,ge/Z.locationSize,De,ve,We*He,(dt+ge/Z.locationSize*Ne)*He,q)}else{if(te.isInstancedBufferAttribute){for(let xe=0;xe<Z.locationSize;xe++)x(Z.location+xe,te.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<Z.locationSize;xe++)m(Z.location+xe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let xe=0;xe<Z.locationSize;xe++)T(Z.location+xe,ge/Z.locationSize,De,ve,ge*He,ge/Z.locationSize*xe*He,q)}}else if(V!==void 0){let ve=V[$];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Z.location,ve);break;case 3:i.vertexAttrib3fv(Z.location,ve);break;case 4:i.vertexAttrib4fv(Z.location,ve);break;default:i.vertexAttrib1fv(Z.location,ve)}}}}y()}function w(){E();for(let N in n){let O=n[N];for(let D in O){let W=O[D];for(let Y in W){let z=W[Y];for(let V in z)u(z[V].object),delete z[V];delete W[Y]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let D in O){let W=O[D];for(let Y in W){let z=W[Y];for(let V in z)u(z[V].object),delete z[V];delete W[Y]}}delete n[N.id]}function v(N){for(let O in n){let D=n[O];for(let W in D){let Y=D[W];if(Y[N.id]===void 0)continue;let z=Y[N.id];for(let V in z)u(z[V].object),delete z[V];delete Y[N.id]}}}function _(N){for(let O in n){let D=n[O],W=N.isInstancedMesh===!0?N.id:0,Y=D[W];if(Y!==void 0){for(let z in Y){let V=Y[z];for(let $ in V)u(V[$].object),delete V[$];delete Y[z]}delete D[W],Object.keys(D).length===0&&delete n[O]}}}function E(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function b_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==di&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Yn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Mt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:w,samples:M}}function w_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,o=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,T=y*4,b=x.clippingState||null;l.value=b,b=u(p,d,T,f);for(let w=0;w!==T;++w)b[w]=t[w];x.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,b=f;T!==g;++T,b+=4)a.copy(h[T]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Ap=256,T_=3,A_=20,Xp=256,$p=16,E_=3,C_=new k,R_=new $e,iu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=C_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(R_));let m=new ha(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,Kc(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===Gs?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nu(e,!1,!1),n=Math.log2(e)-T_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=P_(),this._integrationMaterial=I_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$p);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-E_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=L_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function P_(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I_(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L_(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function D_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xo||f===vo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Co(p.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xo||f===vo,g=f===vs||f===Gs;if(p||g){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new iu(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new iu(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===xo?d.mapping=vs:f===vo&&(d.mapping=Gs),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function N_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function U_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,T=m.count>=65535?ar:rr,b=new T(Math.ceil(y/3)*6,1),w=b.array;if(g!==null){let v=g.array;x=g.version;for(let _=0,E=0;_<y;_+=3){let S=v[_+0],N=v[_+1],O=v[_+2];w[E++]=S,w[E++]=N,w[E++]=N,w[E++]=O,w[E++]=O,w[E++]=S}}else{x=m.version;for(let v=0,_=0;v<y;v+=3){let E=v+0,S=v+1,N=v+2;w[_++]=E,w[_++]=S,w[_++]=S,w[_++]=N,w[_++]=N,w[_++]=E}}b.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,b)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function F_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function O_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,e,t){let n=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let E=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let b=o.attributes.position.count*T,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*w*4*h),v=new Va(M,b,w,h);v.type=Yn,v.needsUpdate=!0;let _=T*4;for(let S=0;S<h;S++){let N=m[S],O=x[S],D=y[S],W=b*w*4*S;for(let Y=0;Y<N.count;Y++){let z=Y*_;f===!0&&(s.fromBufferAttribute(N,Y),M[W+z+0]=s.x,M[W+z+1]=s.y,M[W+z+2]=s.z,M[W+z+3]=0),p===!0&&(s.fromBufferAttribute(O,Y),M[W+z+4]=s.x,M[W+z+5]=s.y,M[W+z+6]=s.z,M[W+z+7]=0),g===!0&&(s.fromBufferAttribute(D,Y),M[W+z+8]=s.x,M[W+z+9]=s.y,M[W+z+10]=s.z,M[W+z+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new be(b,w)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B_(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var z_={[Eh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ph]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function G_(i,e,t,n,s,r){let a=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ht;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,h),f=new hr(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,T=[],b=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let _=0;_<T.length;_++){let E=T[_];E.setSize&&E.setSize(M,v)}},this.setEffects=function(M){T=M,b=T.length>0&&T[0].isRenderPass===!0;let v=a.width,_=a.height;T.length>0&&o===null&&(o=new Rn(v,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(v,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&T.some(S=>S.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Li(v,_),r===!0&&(c.format=Qi,c.type=mr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let S=0;S<T.length;S++){let N=T[S];N.setSize&&N.setSize(v,_),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===Ki&&T.length===0)return!1;if(y=v,v!==null){let _=v.width,E=v.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return b===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Ki,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,m=!0;let v=performance.now(),_=(v-w)/1e3;w=v;let E=a,S=o;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(M,S,E,_),O.needsSwap!==!1&&(E=S,S=S===o?l:o))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,h.defines={},Bt.getTransfer(p)===jt&&(h.defines.SRGB_TRANSFER="");let N=z_[g];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(y),M.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Yp=new Xn,Zp=new Li(1,1),Jp=new $a(1),Kp=new Va,jp=new Gl,Qp=new Xa,Ep=[],Cp=[],Rp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function va(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ru(i,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function V_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),yn(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),yn(t,n)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),yn(t,n)}}function Z_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function au(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=au(Zp):r=Yp,t.setTexture2D(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jp,s)}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=au(Jp):r=Qp,t.setTextureCube(e||r,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function oy(i){switch(i){case 5126:return V_;case 35664:return H_;case 35665:return W_;case 35666:return q_;case 35674:return X_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(i,e){i.uniform1fv(this.addr,e)}function cy(i,e){let t=va(e,this.size,2);i.uniform2fv(this.addr,t)}function uy(i,e){let t=va(e,this.size,3);i.uniform3fv(this.addr,t)}function hy(i,e){let t=va(e,this.size,4);i.uniform4fv(this.addr,t)}function dy(i,e){let t=va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fy(i,e){let t=va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function py(i,e){let t=va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function my(i,e){i.uniform1iv(this.addr,e)}function gy(i,e){i.uniform2iv(this.addr,e)}function xy(i,e){i.uniform3iv(this.addr,e)}function vy(i,e){i.uniform4iv(this.addr,e)}function _y(i,e){i.uniform1uiv(this.addr,e)}function yy(i,e){i.uniform2uiv(this.addr,e)}function My(i,e){i.uniform3uiv(this.addr,e)}function by(i,e){i.uniform4uiv(this.addr,e)}function Sy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=au(Zp):a=Yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jp,r[a])}function Ty(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=au(Jp):a=Qp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ay(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kp,r[a])}function Ey(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return _y;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Lp(i,e){i.seq.push(e),i.map[e.id]=e}function Cy(i,e,t){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),a=nd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lp(t,c===void 0?new rd(o,i,e):new ad(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new od(o),Lp(t,h)),t=h}}}var ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Cy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ry=37297,Py=0;function Iy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Np=new Ct;function Ly(i){Bt._getMatrix(Np,Bt.workingColorSpace,i);let e=`mat3( ${Np.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(i)){case Ba:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Iy(i.getShaderSource(e),o)}else return r}function Dy(i,e){let t=Ly(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[Eh]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ph]:"ACESFilmic",[Ih]:"AgX",[Lh]:"Neutral",[go]:"Custom"};function Uy(i,e){let t=Ny[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new k;function Fy(){Bt.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function By(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Eo(i){return i!==""}function Fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(zy,Gy)}function Gy(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ld(t)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(Vy,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wy={[dr]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function qy(i){return Wy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Gs]:"ENVMAP_MODE_REFRACTION"};function $y(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[mo]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Zy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[i.combine]||"ENVMAP_BLENDING_NONE"}function Jy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$y(t),h=Zy(t),d=Oy(t),f=ky(r),p=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Eo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(g=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Dy("linearToOutputTexel",t.outputColorSpace),Fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),a=ld(a),a=Fp(a,t),a=Op(a,t),o=ld(o),o=Fp(o,t),o=Op(o,t),a=kp(a),o=kp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+a,T=x+m+o,b=Dp(s,s.VERTEX_SHADER,y),w=Dp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(S){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(w)||"",W=N.trim(),Y=O.trim(),z=D.trim(),V=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{let Z=Up(s,b,"vertex"),te=Up(s,w,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+W+`
`+Z+`
`+te)}else W!==""?Mt("WebGLProgram: Program Info Log:",W):(Y===""||z==="")&&($=!1);$&&(S.diagnostics={runnable:V,programLog:W,vertexShader:{log:Y,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(w),v=new ga(s,p),_=By(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,Ry)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var Ky=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};function jy(i){return i===Vs||i===So||i===wo}function Qy(i,e,t,n,s,r){let a=new ea,o=new cd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,E,S,N,O){let D=S.fog,W=N.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||Y,z),$=d[v.type],Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&Mt("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ve=te!==void 0?te.length:0,ge=0;W.morphAttributes.position!==void 0&&(ge=1),W.morphAttributes.normal!==void 0&&(ge=2),W.morphAttributes.color!==void 0&&(ge=3);let Je,oe,De,He;if($){let I=ts[$];Je=I.vertexShader,oe=I.fragmentShader}else{Je=v.vertexShader,oe=v.fragmentShader;let I=o.getVertexShaderStage(v),U=o.getFragmentShaderStage(v);o.update(v,I,U),De=I.id,He=U.id}let q=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),We=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,Ne=!!v.map,Ke=!!v.matcap,ft=!!V,re=ft&&V.isPMREMTexture===!0,we=!!v.aoMap,pe=!!v.lightMap,Oe=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,pt=!!v.displacementMap,et=!!v.emissiveMap,bt=!!v.metalnessMap,wt=!!v.roughnessMap,ze=v.anisotropy>0,G=v.clearcoat>0,Xt=v.diffuseRoughness>0,Tt=v.dispersion>0,Gt=v.retroreflectivity>0,Ee=v.iridescence>0,$t=v.sheen>0,lt=v.transmission>0,st=ze&&!!v.anisotropyMap,L=G&&!!v.clearcoatMap,C=G&&!!v.clearcoatNormalMap,j=G&&!!v.clearcoatRoughnessMap,fe=Xt&&!!v.diffuseRoughnessMap,de=Ee&&!!v.iridescenceMap,Pe=Ee&&!!v.iridescenceThicknessMap,Ie=$t&&!!v.sheenColorMap,ce=$t&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Ce=!!v.specularColorMap,Ge=!!v.specularIntensityMap,B=lt&&!!v.transmissionMap,le=lt&&!!v.thicknessMap,ye=!!v.gradientMap,Ae=!!v.alphaMap,Le=v.alphaTest>0,Ue=!!v.alphaHash,ct=!!v.extensions,Se=Ki;v.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Q=re?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,A={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:oe,defines:v.defines,customVertexShaderID:De,customFragmentShaderID:He,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:We,instancingColor:We&&N.instanceColor!==null,instancingMorph:We&&N.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:Ke,envMap:ft,envMapMode:ft&&V.mapping,envMapPMREM:re,envMapMaxLod:re?Q.length-1:null,envMapSize:re?Q[0].width:null,aoMap:we,lightMap:pe,bumpMap:Oe,normalMap:Te,displacementMap:pt,emissiveMap:et,normalMapObjectSpace:Te&&v.normalMapType===tp,normalMapTangentSpace:Te&&v.normalMapType===To,packedNormalMap:Te&&v.normalMapType===To&&jy(v.normalMap.format),metalnessMap:bt,roughnessMap:wt,anisotropy:ze,anisotropyMap:st,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Xt,diffuseRoughnessMap:fe,dispersion:Tt,retroreflection:Gt,iridescence:Ee,iridescenceMap:de,iridescenceThicknessMap:Pe,sheen:$t,sheenColorMap:Ie,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:Ce,specularIntensityMap:Ge,transmission:lt,transmissionMap:B,thicknessMap:le,gradientMap:ye,opaque:v.transparent===!1&&v.blending===fa&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Le,alphaHash:Ue,combine:v.combine,mapUv:Ne&&f(v.map.channel),aoMapUv:we&&f(v.aoMap.channel),lightMapUv:pe&&f(v.lightMap.channel),bumpMapUv:Oe&&f(v.bumpMap.channel),normalMapUv:Te&&f(v.normalMap.channel),displacementMapUv:pt&&f(v.displacementMap.channel),emissiveMapUv:et&&f(v.emissiveMap.channel),metalnessMapUv:bt&&f(v.metalnessMap.channel),roughnessMapUv:wt&&f(v.roughnessMap.channel),anisotropyMapUv:st&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(v.sheenRoughnessMap.channel),specularMapUv:ue&&f(v.specularMap.channel),specularColorMapUv:Ce&&f(v.specularColorMap.channel),specularIntensityMapUv:Ge&&f(v.specularIntensityMap.channel),transmissionMapUv:B&&f(v.transmissionMap.channel),thicknessMapUv:le&&f(v.thicknessMap.channel),alphaMapUv:Ae&&f(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Te||ze),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Ne||Ae),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ge,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(I=>I.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&Bt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:et&&v.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&v.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return A.vertexUv1s=l.has(1),A.vertexUv2s=l.has(2),A.vertexUv3s=l.has(3),l.clear(),A}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)_.push(E),_.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(m(_,v),x(_,v)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function x(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=d[v.type],E;if(_){let S=ts[_];E=yp.clone(S.uniforms)}else E=v.uniforms;return E}function T(v,_){let E=u.get(_);return E!==void 0?++E.usedTimes:(E=new Jy(i,_,v,s),c.push(E),u.set(_,E)),E}function b(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function e1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,g,m,x){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=m,y.group=x),e++,y}function l(d,f,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let T=o(d,f,p,g,m,x);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,g,m,x){let y=o(d,f,p,g,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||t1),n.length>1&&n.sort(f||zp),s.length>1&&s.sort(f||zp)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function n1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gp,i.set(n,[a])):s>=r.length?(a=new Gp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function s1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r1=0;function a1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o1(i){let e=new i1,t=s1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Rt,a=new Rt;function o(c){let u=0,h=0,d=0,f=0,p=0,g=0,m=0,x=0,y=0,T=0,b=0,w=0,M=0,v=0,_=0,E=0;c.sort(a1);for(let N=0,O=c.length;N<O;N++){let D=c[N],W=D.color,Y=D.intensity,z=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vs?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*Y,h+=W.g*Y,d+=W.b*Y;else if(D.isSunLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=V;let ve=Z.getViewportCount();for(let ge=0;ge<ve;ge++)n.sunShadowMatrix[g+ge]=Z.getMatrix(ge),n.sunShadowCascade[g+ge]=Z._cascadeData[ge];g+=ve,p++}n.sun[f]=$,f++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=$,m++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(W).multiplyScalar(Y),$.distance=z,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[y]=$;let Z=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,Z.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[y]=Z.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=V,v++}y++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(W).multiplyScalar(Y),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=$,T++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,te.shadowCameraNear=Z.camera.near,te.shadowCameraFar=Z.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=D.shadow.matrix,M++}n.point[x]=$,x++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(Y),$.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[b]=$,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==x||S.spotLength!==y||S.rectAreaLength!==T||S.hemiLength!==b||S.numSunShadows!==p||S.numDirectionalShadows!==w||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,S.sunLength=f,S.directionalLength=m,S.pointLength=x,S.spotLength=y,S.rectAreaLength=T,S.hemiLength=b,S.numSunShadows=p,S.numDirectionalShadows=w,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=_,n.version=r1++)}function l(c,u){let h=0,d=0,f=0,p=0,g=0,m=0,x=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let b=c[y];if(b.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),h++}else if(b.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Vp(i){let e=new o1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vp(i),e.set(s,[o])):r>=a.length?(o=new Vp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],d1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Hp=new Rt,Ao=new k,id=new k;function f1(i,e,t){let n=new Ns,s=new be,r=new be,a=new Yt,o=new Kl,l=new jl,c={},u=t.maxTextureSize,h={[zs]:In,[In]:zs,[sn]:sn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:c1,fragmentShader:u1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new nt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let x=this.type;this.render=function(M,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Uf&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let E=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(fr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Y=>Y.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Y=M.length;W<Y;W++){let z=M[W],V=z.shadow;if(V===void 0){Mt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===da){if(z.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Rn(s.x,s.y,{format:Vs,type:Bn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Li(s.x,s.y,Yn),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn}else z.isPointLight?(V.map=new Co(s.x),V.map.depthTexture=new $a(s.x,Ui)):(V.map=new Rn(s.x,s.y),V.map.depthTexture=new Li(s.x,s.y,Ui)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Xi,this.type===dr?(V.map.depthTexture.compareFunction=Z?Vh:Gh,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,_);let ve=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:_.layers;for(let ge=0;ge<te;ge++){let Je=V.getCamera(ge);if(z.isPointLight){let oe=V.camera,De=V.matrix,He=z.distance||oe.far;He!==oe.far&&(oe.far=He,oe.updateProjectionMatrix()),Ao.setFromMatrixPosition(z.matrixWorld),oe.position.copy(Ao),id.copy(oe.position),id.add(h1[ge]),oe.up.copy(d1[ge]),oe.lookAt(id),oe.updateMatrixWorld(),De.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Hp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hp,oe.coordinateSystem,oe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(V.map),i.clear());let oe=V.getViewport(ge);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),O.viewport(a)}n=V.getFrustum(ge),b(v,_,Je,z,ve,this.type)}V.isPointLightShadow!==!0&&this.type===da&&y(V,_),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,N)};function y(M,v){let _=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rn(s.x,s.y,{format:Vs,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,_,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,_,f,g,null)}function T(M,v,_,E){let S=null,N=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)S=N;else if(S=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=S.uuid,D=v.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let Y=W[D];Y===void 0&&(Y=S.clone(),W[D]=Y,v.addEventListener("dispose",w)),S=Y}if(S.visible=v.visible,S.wireframe=v.wireframe,E===da?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:h[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=i.properties.get(S);O.light=_}return S}function b(M,v,_,E,S,N){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===da)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let W=e.update(M),Y=M.material;if(Array.isArray(Y)){let z=W.groups;for(let V=0,$=z.length;V<$;V++){let Z=z[V],te=Y[Z.materialIndex];if(te&&te.visible){let ve=T(M,te,E,N);M.onBeforeShadow(i,M,v,_,W,ve,Z),i.renderBufferDirect(_,null,W,ve,M,Z),M.onAfterShadow(i,M,v,_,W,ve,Z)}}}else if(Y.visible){let z=T(M,Y,E,N);M.onBeforeShadow(i,M,v,_,W,z,null),i.renderBufferDirect(_,null,W,z,M,null),M.onAfterShadow(i,M,v,_,W,z,null)}}let D=M.children;for(let W=0,Y=D.length;W<Y;W++)b(D[W],v,_,E,S,N)}function w(M){M.target.removeEventListener("dispose",w);for(let _ in c){let E=c[_],S=M.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function p1(i,e){function t(){let B=!1,le=new Yt,ye=null,Ae=new Yt(0,0,0,0);return{setMask:function(Le){ye!==Le&&!B&&(i.colorMask(Le,Le,Le,Le),ye=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Ue,ct,Se,Q){Q===!0&&(Le*=Se,Ue*=Se,ct*=Se),le.set(Le,Ue,ct,Se),Ae.equals(le)===!1&&(i.clearColor(Le,Ue,ct,Se),Ae.copy(le))},reset:function(){B=!1,ye=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,ye=null,Ae=null,Le=null;return{setReversed:function(Ue){if(le!==Ue){let ct=e.get("EXT_clip_control");Ue?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),le=Ue;let Se=Le;Le=null,this.setClear(Se)}},getReversed:function(){return le},setTest:function(Ue){Ue?xe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Ue){ye!==Ue&&!B&&(i.depthMask(Ue),ye=Ue)},setFunc:function(Ue){if(le&&(Ue=hp[Ue]),Ae!==Ue){switch(Ue){case Rl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Ue}},setLocked:function(Ue){B=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,le&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){B=!1,ye=null,Ae=null,Le=null,le=!1}}}function s(){let B=!1,le=null,ye=null,Ae=null,Le=null,Ue=null,ct=null,Se=null,Q=null;return{setTest:function(A){B||(A?xe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(A){le!==A&&!B&&(i.stencilMask(A),le=A)},setFunc:function(A,I,U){(ye!==A||Ae!==I||Le!==U)&&(i.stencilFunc(A,I,U),ye=A,Ae=I,Le=U)},setOp:function(A,I,U){(Ue!==A||ct!==I||Se!==U)&&(i.stencilOp(A,I,U),Ue=A,ct=I,Se=U)},setLocked:function(A){B=A},setClear:function(A){Q!==A&&(i.clearStencil(A),Q=A)},reset:function(){B=!1,le=null,ye=null,Ae=null,Le=null,Ue=null,ct=null,Se=null,Q=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,T=null,b=null,w=null,M=null,v=null,_=new $e(0,0,0),E=0,S=!1,N=null,O=null,D=null,W=null,Y=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=$>=2);let te=null,ve={},ge=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),oe=new Yt().fromArray(ge),De=new Yt().fromArray(Je);function He(B,le,ye,Ae){let Le=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(B,Ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<ye;ct++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(le+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ue}let q={};q[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Zr),Te(!1),pt(Sh),xe(i.CULL_FACE),pe(fr);function xe(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function We(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function dt(B,le){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[B]===le?!1:(i.bindFramebuffer(B,le),d[B]=le,!0)}function Ne(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function Ke(B,le){let ye=p,Ae=!1;if(B){ye=f.get(le),ye===void 0&&(ye=[],f.set(le,ye));let Le=B.textures;if(ye.length!==Le.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,ct=Le.length;Ue<ct;Ue++)ye[Ue]=i.COLOR_ATTACHMENT0+Ue;ye.length=Le.length,Ae=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ye)}function ft(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let re={[pr]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};re[kf]=i.MIN,re[Bf]=i.MAX;let we={[dc]:i.ZERO,[fo]:i.ONE,[zf]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(B,le,ye,Ae,Le,Ue,ct,Se,Q,A){if(B===fr){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),B!==hc){if(B!==x||A!==S){if((y!==pr||w!==pr)&&(i.blendEquation(i.FUNC_ADD),y=pr,w=pr),A)switch(B){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",B);break}else switch(B){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",B);break}T=null,b=null,M=null,v=null,_.set(0,0,0),E=0,x=B,S=A}return}Le=Le||le,Ue=Ue||ye,ct=ct||Ae,(le!==y||Le!==w)&&(i.blendEquationSeparate(re[le],re[Le]),y=le,w=Le),(ye!==T||Ae!==b||Ue!==M||ct!==v)&&(i.blendFuncSeparate(we[ye],we[Ae],we[Ue],we[ct]),T=ye,b=Ae,M=Ue,v=ct),(Se.equals(_)===!1||Q!==E)&&(i.blendColor(Se.r,Se.g,Se.b,Q),_.copy(Se),E=Q),x=B,S=!1}function Oe(B,le){B.side===sn?We(i.CULL_FACE):xe(i.CULL_FACE);let ye=B.side===In;le&&(ye=!ye),Te(ye),B.blending===fa&&B.transparent===!1?pe(fr):pe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(B){N!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),N=B)}function pt(B){B!==Df?(xe(i.CULL_FACE),B!==O&&(B===Sh?i.cullFace(i.BACK):B===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),O=B}function et(B){B!==D&&(V&&i.lineWidth(B),D=B)}function bt(B,le,ye){B?(xe(i.POLYGON_OFFSET_FILL),(W!==le||Y!==ye)&&(W=le,Y=ye,a.getReversed()&&(le=-le,ye=-ye),i.polygonOffset(le,ye))):We(i.POLYGON_OFFSET_FILL)}function wt(B){B?xe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function ze(B){B===void 0&&(B=i.TEXTURE0+z-1),te!==B&&(i.activeTexture(B),te=B)}function G(B,le,ye){ye===void 0&&(te===null?ye=i.TEXTURE0+z-1:ye=te);let Ae=ve[ye];Ae===void 0&&(Ae={type:void 0,texture:void 0},ve[ye]=Ae),(Ae.type!==B||Ae.texture!==le)&&(te!==ye&&(i.activeTexture(ye),te=ye),i.bindTexture(B,le||q[B]),Ae.type=B,Ae.texture=le)}function Xt(){let B=ve[te];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function $t(){try{i.texSubImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function L(){try{i.texStorage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function j(){try{i.texImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function fe(){try{i.texImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function de(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function Pe(B,le){h[B]!==le&&(i.pixelStorei(B,le),h[B]=le)}function Ie(B){oe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function ce(B){De.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),De.copy(B))}function ue(B,le){let ye=c.get(le);ye===void 0&&(ye=new WeakMap,c.set(le,ye));let Ae=ye.get(B);Ae===void 0&&(Ae=i.getUniformBlockIndex(le,B.name),i.uniformBlockBinding(le,Ae,Ae),ye.set(B,Ae))}function Ce(B,le,ye){let Le=c.get(le).get(B);l[Le]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,ye),l[Le]=ye)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,ve={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,T=null,b=null,w=null,M=null,v=null,_=new $e(0,0,0),E=0,S=!1,N=null,O=null,D=null,W=null,Y=null,oe.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:We,bindFramebuffer:dt,getBoundFramebuffer:Ne,drawBuffers:Ke,useProgram:ft,setBlending:pe,setMaterial:Oe,setFlipSided:Te,setCullFace:pt,setLineWidth:et,setPolygonOffset:bt,setScissorTest:wt,activeTexture:ze,bindTexture:G,unbindTexture:Xt,compressedTexImage2D:Tt,compressedTexImage3D:Gt,texImage2D:j,texImage3D:fe,pixelStorei:Pe,getParameter:de,updateUBOMapping:ue,uniformBlockBinding:Ce,texStorage2D:L,texStorage3D:C,texSubImage2D:Ee,texSubImage3D:$t,compressedTexSubImage2D:lt,compressedTexSubImage3D:st,scissor:Ie,viewport:ce,reset:Ge}}function m1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,C){return m?new OffscreenCanvas(L,C):za("canvas")}function y(L,C,j){let fe=1,de=st(L);if((de.width>j||de.height>j)&&(fe=j/Math.max(de.width,de.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Pe=Math.floor(fe*de.width),Ie=Math.floor(fe*de.height);d===void 0&&(d=x(Pe,Ie));let ce=C?x(Pe,Ie):d;return ce.width=Pe,ce.height=Ie,ce.getContext("2d").drawImage(L,0,0,Pe,Ie),Mt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Pe+"x"+Ie+")."),ce}else return"data"in L&&Mt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function T(L){return L.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,C,j,fe,de,Pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ie;fe&&(Ie=e.get("EXT_texture_norm16"),Ie||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=C;if(C===i.RED&&(j===i.FLOAT&&(ce=i.R32F),j===i.HALF_FLOAT&&(ce=i.R16F),j===i.UNSIGNED_BYTE&&(ce=i.R8),j===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.R16_EXT),j===i.SHORT&&Ie&&(ce=Ie.R16_SNORM_EXT)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.R8UI),j===i.UNSIGNED_SHORT&&(ce=i.R16UI),j===i.UNSIGNED_INT&&(ce=i.R32UI),j===i.BYTE&&(ce=i.R8I),j===i.SHORT&&(ce=i.R16I),j===i.INT&&(ce=i.R32I)),C===i.RG&&(j===i.FLOAT&&(ce=i.RG32F),j===i.HALF_FLOAT&&(ce=i.RG16F),j===i.UNSIGNED_BYTE&&(ce=i.RG8),j===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RG16_EXT),j===i.SHORT&&Ie&&(ce=Ie.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RG8UI),j===i.UNSIGNED_SHORT&&(ce=i.RG16UI),j===i.UNSIGNED_INT&&(ce=i.RG32UI),j===i.BYTE&&(ce=i.RG8I),j===i.SHORT&&(ce=i.RG16I),j===i.INT&&(ce=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),j===i.UNSIGNED_INT&&(ce=i.RGB32UI),j===i.BYTE&&(ce=i.RGB8I),j===i.SHORT&&(ce=i.RGB16I),j===i.INT&&(ce=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),j===i.UNSIGNED_INT&&(ce=i.RGBA32UI),j===i.BYTE&&(ce=i.RGBA8I),j===i.SHORT&&(ce=i.RGBA16I),j===i.INT&&(ce=i.RGBA32I)),C===i.RGB&&(j===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGB16_EXT),j===i.SHORT&&Ie&&(ce=Ie.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),C===i.RGBA){let ue=Pe?Ba:Bt.getTransfer(de);j===i.FLOAT&&(ce=i.RGBA32F),j===i.HALF_FLOAT&&(ce=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ce=ue===jt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGBA16_EXT),j===i.SHORT&&Ie&&(ce=Ie.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(L,C){let j;return L?C===null||C===Ui||C===mr?j=i.DEPTH24_STENCIL8:C===Yn?j=i.DEPTH32F_STENCIL8:C===pa&&(j=i.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ui||C===mr?j=i.DEPTH_COMPONENT24:C===Yn?j=i.DEPTH_COMPONENT32F:C===pa&&(j=i.DEPTH_COMPONENT16),j}function _(L,C){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),g.register(L,C,C)}function S(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),g.unregister(C))}function N(L){D(L.target)}function O(L){W(L.target)}function D(L){L.removeEventListener("dispose",N),S(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function W(L){L.removeEventListener("dispose",O),S(L),$(L)}function Y(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?W(C):D(C))}p.clear(),h.clear()}function z(L){let C=n.get(L);if(C.__webglInit===void 0)return;let j=L.source,fe=f.get(j);if(fe){let de=fe[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&V(L),Object.keys(fe).length===0&&f.delete(j)}n.remove(L)}function V(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let j=L.source,fe=f.get(j);delete fe[C.__cacheKey],a.memory.textures--}function $(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&D(j),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let Pe=0;Pe<C.__webglFramebuffer[de].length;Pe++)i.deleteFramebuffer(C.__webglFramebuffer[de][Pe]);else i.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)i.deleteFramebuffer(C.__webglFramebuffer[de]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=L.textures;for(let de=0,Pe=fe.length;de<Pe;de++){let Ie=n.get(fe[de]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(fe[de])}n.remove(L)}let Z=0;function te(){Z=0}function ve(){return Z}function ge(L){Z=L}function Je(){let L=Z;return L>=s.maxTextures&&Mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,L}function oe(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function De(L,C){let j=n.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let fe=L.image;if(fe===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(j,L,C);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function He(L,C){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){pe(j,L,C);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function q(L,C){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){pe(j,L,C);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function xe(L,C){let j=n.get(L);if(L.version>0&&j.__version!==L.version){Oe(j,L,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}let We={[Jr]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},dt={[dn]:i.NEAREST,[fc]:i.NEAREST_MIPMAP_NEAREST,[Nh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Qf]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Ne={[ip]:i.NEVER,[Hh]:i.ALWAYS,[sp]:i.LESS,[Gh]:i.LEQUAL,[rp]:i.EQUAL,[Vh]:i.GEQUAL,[ap]:i.GREATER,[op]:i.NOTEQUAL};function Ke(L,C){let j=C.magFilter,fe=C.minFilter;if(C.type===Yn&&C.format!==Xi&&C.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((j!==dn||fe!==dn&&fe!==fc)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=dn,fe=fe!==dn&&fe!==xn&&C.mipmaps.length>0?fc:dn),i.texParameteri(L,i.TEXTURE_WRAP_S,We[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,We[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,We[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,dt[j]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,dt[fe]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ne[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==Nh&&C.minFilter!==ji||C.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ft(L,C){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",N),E(C));let fe=C.source,de=f.get(fe);de===void 0&&(de={},f.set(fe,de));let Pe=oe(C);if(Pe!==L.__cacheKey){de[Pe]===void 0&&(de[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Pe].usedTimes++;let Ie=de[L.__cacheKey];Ie!==void 0&&(de[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&V(C)),L.__cacheKey=Pe,L.__webglTexture=de[Pe].texture}return j}function re(L,C,j){return Math.floor(Math.floor(L/j)/C)}function we(L,C,j,fe){let Pe=L.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,j,fe,C.data);else{Pe.sort((Ge,B)=>Ge.start-B.start);let Ie=0;for(let Ge=1;Ge<Pe.length;Ge++){let B=Pe[Ie],le=Pe[Ge],ye=B.start+B.count,Ae=re(le.start,C.width,4),Le=re(B.start,C.width,4);le.start<=ye+1&&Ae===Le&&re(le.start+le.count-1,C.width,4)===Ae?B.count=Math.max(B.count,le.start+le.count-B.start):(++Ie,Pe[Ie]=le)}Pe.length=Ie+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ge=0,B=Pe.length;Ge<B;Ge++){let le=Pe[Ge],ye=Math.floor(le.start/4),Ae=Math.ceil(le.count/4),Le=ye%C.width,Ue=Math.floor(ye/C.width),ct=Ae,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ue,ct,Se,j,fe,C.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function pe(L,C,j){let fe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(fe=i.TEXTURE_3D);let de=ft(L,C),Pe=C.source;t.bindTexture(fe,L.__webglTexture,i.TEXTURE0+j);let Ie=n.get(Pe);if(Pe.version!==Ie.__version||de===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Se=Bt.getPrimaries(Bt.workingColorSpace),Q=C.colorSpace===_s?null:Bt.getPrimaries(C.colorSpace),A=C.colorSpace===_s||Se===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ue=y(C.image,!1,s.maxTextureSize);ue=lt(C,ue);let Ce=r.convert(C.format,C.colorSpace),Ge=r.convert(C.type),B=M(C.internalFormat,Ce,Ge,C.normalized,C.colorSpace,C.isVideoTexture);Ke(fe,C);let le,ye=C.mipmaps,Ae=C.isVideoTexture!==!0,Le=Ie.__version===void 0||de===!0,Ue=Pe.dataReady,ct=_(C,ue);if(C.isDepthTexture)B=v(C.format===Qi,C.type),Le&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,B,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ce,Ge,null));else if(C.isDataTexture)if(ye.length>0){Ae&&Le&&t.texStorage2D(i.TEXTURE_2D,ct,B,ye[0].width,ye[0].height);for(let Se=0,Q=ye.length;Se<Q;Se++)le=ye[Se],Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ce,Ge,le.data):t.texImage2D(i.TEXTURE_2D,Se,B,le.width,le.height,0,Ce,Ge,le.data);C.generateMipmaps=!1}else Ae?(Le&&t.texStorage2D(i.TEXTURE_2D,ct,B,ue.width,ue.height),Ue&&we(C,ue,Ce,Ge)):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ce,Ge,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ae&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,B,ye[0].width,ye[0].height,ue.depth);for(let Se=0,Q=ye.length;Se<Q;Se++)if(le=ye[Se],C.format!==di)if(Ce!==null)if(Ae){if(Ue)if(C.layerUpdates.size>0){let A=Jh(le.width,le.height,C.format,C.type);for(let I of C.layerUpdates){let U=le.data.subarray(I*A/le.data.BYTES_PER_ELEMENT,(I+1)*A/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,I,le.width,le.height,1,Ce,U)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ue.depth,Ce,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,B,le.width,le.height,ue.depth,0,le.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ue.depth,Ce,Ge,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,B,le.width,le.height,ue.depth,0,Ce,Ge,le.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ae&&Le&&t.texStorage2D(i.TEXTURE_2D,ct,B,ye[0].width,ye[0].height);for(let Se=0,Q=ye.length;Se<Q;Se++)le=ye[Se],C.format!==di?Ce!==null?Ae?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,B,le.width,le.height,0,le.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ce,Ge,le.data):t.texImage2D(i.TEXTURE_2D,Se,B,le.width,le.height,0,Ce,Ge,le.data)}else if(C.isDataArrayTexture)if(Ae){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,B,ue.width,ue.height,ue.depth),Ue)if(C.layerUpdates.size>0){let Se=Jh(ue.width,ue.height,C.format,C.type);for(let Q of C.layerUpdates){let A=ue.data.subarray(Q*Se/ue.data.BYTES_PER_ELEMENT,(Q+1)*Se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ue.width,ue.height,1,Ce,Ge,A)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(C.isData3DTexture)Ae?(Le&&t.texStorage3D(i.TEXTURE_3D,ct,B,ue.width,ue.height,ue.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)):t.texImage3D(i.TEXTURE_3D,0,B,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(C.isFramebufferTexture){if(Le)if(Ae)t.texStorage2D(i.TEXTURE_2D,ct,B,ue.width,ue.height);else{let Se=ue.width,Q=ue.height;for(let A=0;A<ct;A++)t.texImage2D(i.TEXTURE_2D,A,B,Se,Q,0,Ce,Ge,null),Se>>=1,Q>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==Se){Se.appendChild(ue),h.add(C),Se.onpaint=U=>{let J=U.changedElements;for(let ae of h)J.includes(ae.image)&&(ae.needsUpdate=!0)},Se.requestPaint();return}let Q;try{Q=Se.getElementImageDefaultSize(ue)}catch(U){if(U.name!=="InvalidStateError")throw U;Se.requestPaint();return}let A=Math.ceil(Q.width),I=Math.ceil(Q.height);if(A===0||I===0)return;(Le||L.__width!==A||L.__height!==I)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,A,I,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=A,L.__height=I),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:A,height:I}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ae&&Le){let Se=st(ye[0]);t.texStorage2D(i.TEXTURE_2D,ct,B,Se.width,Se.height)}for(let Se=0,Q=ye.length;Se<Q;Se++)le=ye[Se],Ae?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ce,Ge,le):t.texImage2D(i.TEXTURE_2D,Se,B,Ce,Ge,le);C.generateMipmaps=!1}else if(Ae){if(Le){let Se=st(ue);t.texStorage2D(i.TEXTURE_2D,ct,B,Se.width,Se.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ge,ue)}else t.texImage2D(i.TEXTURE_2D,0,B,Ce,Ge,ue);T(C)&&C.mipmapsAutoUpdate===!0&&b(fe),Ie.__version=Pe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Oe(L,C,j){if(C.image.length!==6)return;let fe=ft(L,C),de=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let Pe=n.get(de);if(de.version!==Pe.__version||fe===!0){t.activeTexture(i.TEXTURE0+j);let Ie=Bt.getPrimaries(Bt.workingColorSpace),ce=C.colorSpace===_s?null:Bt.getPrimaries(C.colorSpace),ue=C.colorSpace===_s||Ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,Ge=C.image[0]&&C.image[0].isDataTexture,B=[];for(let I=0;I<6;I++)!Ce&&!Ge?B[I]=y(C.image[I],!0,s.maxCubemapSize):B[I]=Ge?C.image[I].image:C.image[I],B[I]=lt(C,B[I]);let le=B[0],ye=r.convert(C.format,C.colorSpace),Ae=r.convert(C.type),Le=M(C.internalFormat,ye,Ae,C.normalized,C.colorSpace),Ue=C.isVideoTexture!==!0,ct=Pe.__version===void 0||fe===!0,Se=de.dataReady,Q=_(C,le);Ke(i.TEXTURE_CUBE_MAP,C);let A;if(C.isDepthTexture){if(Le=v(C.format===Qi,C.type),ct)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,le.width,le.height);else for(let I=0;I<6;I++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Le,le.width,le.height,0,ye,Ae,null)}else if(Ce){Ue&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,Le,le.width,le.height);for(let I=0;I<6;I++){A=B[I].mipmaps;for(let U=0;U<A.length;U++){let J=A[U];C.format!==di?ye!==null?Ue?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U,0,0,J.width,J.height,ye,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U,Le,J.width,J.height,0,J.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U,0,0,J.width,J.height,ye,Ae,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U,Le,J.width,J.height,0,ye,Ae,J.data)}}}else{if(A=C.mipmaps,Ue&&ct){A.length>0&&Q++;let I=st(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,Le,I.width,I.height)}for(let I=0;I<6;I++)if(Ge){Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,B[I].width,B[I].height,ye,Ae,B[I].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Le,B[I].width,B[I].height,0,ye,Ae,B[I].data);for(let U=0;U<A.length;U++){let ae=A[U].image[I].image;Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U+1,0,0,ae.width,ae.height,ye,Ae,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U+1,Le,ae.width,ae.height,0,ye,Ae,ae.data)}}else{Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,ye,Ae,B[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Le,ye,Ae,B[I]);for(let U=0;U<A.length;U++){let J=A[U];Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U+1,0,0,ye,Ae,J.image[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,U+1,Le,ye,Ae,J.image[I])}}}T(C)&&C.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Pe.__version=de.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Te(L,C,j,fe,de,Pe){let Ie=r.convert(j.format,j.colorSpace),ce=r.convert(j.type),ue=M(j.internalFormat,Ie,ce,j.normalized,j.colorSpace),Ce=n.get(C),Ge=n.get(j);if(Ge.__renderTarget=C,!Ce.__hasExternalTextures){let B=Math.max(1,C.width>>Pe),le=Math.max(1,C.height>>Pe);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Pe,ue,B,le,C.depth,0,Ie,ce,null):t.texImage2D(de,Pe,ue,B,le,0,Ie,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,de,Ge.__webglTexture,0,Gt(C)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,de,Ge.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let fe=C.depthTexture,de=fe&&fe.isDepthTexture?fe.type:null,Pe=v(C.stencilBuffer,de),Ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(C),Pe,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(C),Pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,L)}else{let fe=C.textures;for(let de=0;de<fe.length;de++){let Pe=fe[de],Ie=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),ue=M(Pe.internalFormat,Ie,ce,Pe.normalized,Pe.colorSpace);Ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(C),ue,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(C),ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(L,C,j){let fe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(C.depthTexture);de.__renderTarget=C;let Pe=fe?C.depthTexture.image[0]:C.depthTexture.image;(!de.__webglTexture||Pe.width!==C.width||Pe.height!==C.height)&&(Pe.width=C.width,Pe.height=C.height,C.depthTexture.needsUpdate=!0),fe?xe(C.depthTexture,0):De(C.depthTexture,0);let Ie=de.__webglTexture,ce=Gt(C),ue=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ce=C.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Xi)Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,Ie,0);else if(C.depthTexture.format===Qi)Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(L){let C=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let fe=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),fe){let de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,fe.removeEventListener("dispose",de)};fe.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=fe}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let fe=0;fe<6;fe++)et(C.__webglFramebuffer[fe],L,fe);else L.texture.mipmaps.length>0?et(C.__webglFramebuffer[0],L,0):et(C.__webglFramebuffer,L,0);else if(j){C.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[fe]),C.__webglDepthbuffer[fe]===void 0)C.__webglDepthbuffer[fe]=i.createRenderbuffer(),pt(C.__webglDepthbuffer[fe],L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),pt(C.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(L,C,j){let fe=n.get(L);C!==void 0&&Te(fe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&bt(L)}function ze(L){let C=L.texture,j=n.get(L),fe=n.get(C);L.addEventListener("dispose",O),E(L);let de=L.textures,Pe=L.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=C.version,a.memory.textures++),Pe){j.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0){j.__webglFramebuffer[ce]=[];for(let ue=0;ue<C.mipmaps.length;ue++)j.__webglFramebuffer[ce][ue]=i.createFramebuffer()}else j.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)j.__webglFramebuffer[ce]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ce=0,ue=de.length;ce<ue;ce++){let Ce=n.get(de[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ee(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ce=0;ce<de.length;ce++){let ue=de[ce];j.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ce]);let Ce=r.convert(ue.format,ue.colorSpace),Ge=r.convert(ue.type),B=M(ue.internalFormat,Ce,Ge,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),le=Gt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,B,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,j.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)Te(j.__webglFramebuffer[ce][ue],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else Te(j.__webglFramebuffer[ce],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);T(C)?b(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ce=0,ue=de.length;ce<ue;ce++){let Ce=de[ce],Ge=n.get(Ce),B=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Ge.__webglTexture),Ke(B,Ce),Te(j.__webglFramebuffer,L,Ce,i.COLOR_ATTACHMENT0+ce,B,0),T(Ce)&&b(B)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,fe.__webglTexture),Ke(ce,C),C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)Te(j.__webglFramebuffer[ue],L,C,i.COLOR_ATTACHMENT0,ce,ue);else Te(j.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,ce,0);T(C)?b(ce):C.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&bt(L)}function G(L){let C=L.textures;for(let j=0,fe=C.length;j<fe;j++){let de=C[j];if(T(de)&&de.mipmapsAutoUpdate===!0){let Pe=w(L),Ie=n.get(de).__webglTexture;t.bindTexture(Pe,Ie),b(Pe),t.unbindTexture()}}}let Xt=[];function Tt(L){if(L.samples>0){if(Ee(L)===!1){let C=L.textures,j=L.width,fe=L.height,de=i.COLOR_BUFFER_BIT,Pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(L),ce=C.length>1;if(ce)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ge=n.get(C[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,j,fe,0,0,j,fe,de,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Xt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ge=n.get(C[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Gt(L){return Math.min(s.maxSamples,L.samples)}function Ee(L){let C=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $t(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function lt(L,C){let j=L.colorSpace,fe=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ka&&j!==_s&&(Bt.getTransfer(j)===jt?(fe!==di||de!==ii)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",j)),C}function st(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=te,this.getTextureUnits=ve,this.setTextureUnits=ge,this.setTexture2D=De,this.setTexture2DArray=He,this.setTexture3D=q,this.setTextureCube=xe,this.rebindTextures=wt,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ee,this.dispose=Y}function g1(i,e){function t(n,s=_s){let r,a=Bt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===di)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===_o||n===yo||n===Mo||n===bo)if(a===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===bc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===So||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===kc||n===Bc||n===zc||n===Gc||n===Vc||n===Hc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Xc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===wo||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:x1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new hd,x={},y=t.getContextAttributes(),T=null,b=null,w=[],M=[],v=new be,_=null,E=null,S=new Sn;S.viewport=new Yt;let N=new Sn;N.viewport=new Yt;let O=[S,N],D=new cc,W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let De=w[oe];return De===void 0&&(De=new ta,w[oe]=De),De.getTargetRaySpace()},this.getControllerGrip=function(oe){let De=w[oe];return De===void 0&&(De=new ta,w[oe]=De),De.getGripSpace()},this.getHand=function(oe){let De=w[oe];return De===void 0&&(De=new ta,w[oe]=De),De.getHandSpace()};function z(oe){let De=M.indexOf(oe.inputSource);if(De===-1)return;let He=w[De];He!==void 0&&(He.update(oe.inputSource,oe.frame,c||a),He.dispatchEvent({type:oe.type,data:oe.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let oe=0;oe<w.length;oe++){let De=M[oe];De!==null&&(M[oe]=null,w[oe].disconnect(De))}W=null,Y=null,m.reset();for(let oe in x)delete x[oe];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,b=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),E!==null){let oe=E.camera;oe.fov=E.fov,oe.zoom=E.zoom,oe.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,q=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=y.stencil?Qi:Xi,q=y.stencil?mr:Ui);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Rn(d.textureWidth,d.textureHeight,{format:di,type:ii,depthTexture:new Li(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let He={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Rn(f.framebufferWidth,f.framebufferHeight,{format:di,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(oe){for(let De=0;De<oe.removed.length;De++){let He=oe.removed[De],q=M.indexOf(He);q>=0&&(M[q]=null,w[q].disconnect(He))}for(let De=0;De<oe.added.length;De++){let He=oe.added[De],q=M.indexOf(He);if(q===-1){for(let We=0;We<w.length;We++)if(We>=M.length){M.push(He),q=We;break}else if(M[We]===null){M[We]=He,q=We;break}if(q===-1)break}let xe=w[q];xe&&xe.connect(He)}}function Z(oe,De){De===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(De.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let De=oe.near,He=oe.far;m.texture!==null&&(m.depthNear>0&&(De=m.depthNear),m.depthFar>0&&(He=m.depthFar)),D.near=N.near=S.near=De,D.far=N.far=S.far=He,(W!==D.near||Y!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),W=D.near,Y=D.far),D.layers.mask=oe.layers.mask|6,S.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let q=oe.parent,xe=D.cameras;Z(D,q);for(let We=0;We<xe.length;We++)Z(xe[We],q);D.projectionMatrix.copy(S.projectionMatrix),D.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&oe.isPerspectiveCamera&&(E={camera:oe,fov:oe.fov,zoom:oe.zoom}),te(oe,D,q)};function te(oe,De,He){He===null?oe.matrix.copy(De.matrixWorld):(oe.matrix.copy(He.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(De.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(De.projectionMatrix),oe.projectionMatrixInverse.copy(De.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=kl*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(oe){return x[oe]};let ve=null;function ge(oe,De){if(u=De.getViewerPose(c||a),p=De,u!==null){let He=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let q=!1;He.length!==D.cameras.length&&(D.cameras.length=0,q=!0);for(let Ne=0;Ne<He.length;Ne++){let Ke=He[Ne],ft=null;if(f!==null)ft=f.getViewport(Ke);else{let we=h.getViewSubImage(d,Ke);ft=we.viewport,Ne===0&&(e.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(b))}let re=O[Ne];re===void 0&&(re=new Sn,re.layers.enable(Ne),re.viewport=new Yt,O[Ne]=re),re.matrix.fromArray(Ke.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ke.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ft.x,ft.y,ft.width,ft.height),Ne===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),q===!0&&D.cameras.push(re)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Ne=h.getDepthInformation(He[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<He.length;Ne++){let Ke=He[Ne].camera;if(Ke){let ft=x[Ke];ft||(ft=new Ya,x[Ke]=ft);let re=h.getCameraImage(Ke);ft.sourceTexture=re}}}}for(let He=0;He<w.length;He++){let q=M[He],xe=w[He];q!==null&&xe!==void 0&&xe.update(q,De,c||a)}ve&&ve(oe,De),De.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:De}),p=null}let Je=new Wp;Je.setAnimationLoop(ge),this.setAnimationLoop=function(oe){ve=oe},this.dispose=function(){}}},_1=new Rt,em=new Ct;em.set(-1,0,0,0,1,0,0,0,1);function y1(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,$h(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,T,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===In&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===In&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),T=y.envMap,b=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(em),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=T*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===In&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M1(i,e,t,n){let s={},r={};function a(y,T){let b=T.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,T){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let T=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,v=b.length;M<v;M++){let _=b[M];if(Array.isArray(_))for(let E=0,S=_.length;E<S;E++)u(_[E],M,E,w);else u(_,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,b,w){if(d(y,T,b,w)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let E=0;E<v.length;E++){let S=v[E],N=g(S,!0);h(S,y.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function d(y,T,b,w){let M=y.value,v=T+"_"+b;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let _=w[v],E=!1;for(let S=0;S<M.length;S++)f(M[S],_,S)===!0&&(E=!0);return E}return f(M,w,v)}function f(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let w=T[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let T=y.uniforms,b=0,w=16;for(let v=0,_=T.length;v<_;v++){let E=Array.isArray(T[v])?T[v]:[T[v]];for(let S=0,N=E.length;S<N;S++){let O=E[S],D=Array.isArray(O.value)?O.value:[O.value],W=Array.isArray(T[v])||Array.isArray(O.value),Y=b;for(let V=0,$=D.length;V<$;V++){let Z=D[V],te=g(Z,W),ve=b%w,ge=ve%te.boundary,Je=ve+ge;b+=ge,Je!==0&&w-Je<te.storage&&(b+=w-Je),V===0&&(Y=b),b+=te.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((b-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let M=b%w;return M>0&&(b+=w-M),y.__size=b,y.__cache={},this}function g(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var b1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function S1(){return es===null&&(es=new Zi(b1,16,16,Vs,Bn),es.name="DFG_LUT",es.minFilter=xn,es.magFilter=xn,es.wrapS=Wi,es.wrapT=Wi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var su=class{constructor(e={}){let{canvas:t=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=f,m=new Set([yc,_c,vc]),x=new Set([ii,Ui,pa,mr,mc,gc]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,N=!1,O=null,D=null,W=null,Y=null;this._outputColorSpace=On;let z=0,V=0,$=null,Z=-1,te=null,ve=new Yt,ge=new Yt,Je=null,oe=new $e(0),De=0,He=t.width,q=t.height,xe=1,We=null,dt=null,Ne=new Yt(0,0,He,q),Ke=new Yt(0,0,He,q),ft=!1,re=new Ns,we=new Vl,pe=!1,Oe=!1,Te=new Rt,pt=new k,et=new Yt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function ze(){return $===null?xe:1}let G=n;function Xt(R,H){return t.getContext(R,H)}let Tt,Gt,Ee,$t,lt,st,L,C,j,fe,de,Pe,Ie,ce,ue,Ce,Ge,B,le,ye,Ae,Le,Ue;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",A,!1),t.addEventListener("webglcontextcreationerror",I,!1),G===null){let H="webgl2";if(G=Xt(H,R),G===null)throw Xt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(R){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",A,!1),t.removeEventListener("webglcontextcreationerror",I,!1),_t("WebGLRenderer: "+R.message),R}function ct(){Tt=new N_(G),Tt.init(),Ae=new g1(G,Tt),Gt=new S_(G,Tt,e,Ae),Ee=new p1(G,Tt),Gt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),D=G.createFramebuffer(),W=G.createFramebuffer(),Y=G.createFramebuffer(),$t=new O_(G),lt=new e1,st=new m1(G,Tt,Ee,lt,Gt,Ae,$t),L=new D_(S),C=new Fg(G),Le=new M_(G,C),j=new U_(G,C,$t,Le),fe=new B_(G,j,C,Le,$t),B=new k_(G,Gt,st),ue=new w_(lt),de=new Qy(S,L,Tt,Gt,Le,ue),Pe=new y1(S,lt),Ie=new n1,ce=new l1(Tt),Ge=new y_(S,L,Ee,fe,p,l),Ce=new f1(S,fe,Gt),Ue=new M1(G,$t,Gt,Ee),le=new b_(G,Tt,$t),ye=new F_(G,Tt,$t),$t.programs=de.programs,S.capabilities=Gt,S.extensions=Tt,S.properties=lt,S.renderLists=Ie,S.shadowMap=Ce,S.state=Ee,S.info=$t}g!==ii&&(E=new G_(g,t.width,t.height,o,s,r));let Se=new dd(S,G);this.xr=Se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(R){R===void 0||R===xe||(xe=R,this.setSize(He,q,!1))},this.getSize=function(R){return R.set(He,q)},this.setSize=function(R,H,se=!0){if(Se.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}He=R,q=H,t.width=Math.floor(R*xe),t.height=Math.floor(H*xe),se===!0&&(t.style.width=R+"px",t.style.height=H+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(He*xe,q*xe).floor()},this.setDrawingBufferSize=function(R,H,se){He=R,q=H,xe=se,t.width=Math.floor(R*se),t.height=Math.floor(H*se),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(g===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ve)},this.getViewport=function(R){return R.copy(Ne)},this.setViewport=function(R,H,se,ee){R.isVector4?Ne.set(R.x,R.y,R.z,R.w):Ne.set(R,H,se,ee),Ee.viewport(ve.copy(Ne).multiplyScalar(ze()).round())},this.getScissor=function(R){return R.copy(Ke)},this.setScissor=function(R,H,se,ee){R.isVector4?Ke.set(R.x,R.y,R.z,R.w):Ke.set(R,H,se,ee),Ee.scissor(ge.copy(Ke).multiplyScalar(ze()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){Ee.setScissorTest(ft=R)},this.setOpaqueSort=function(R){We=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,se=!0){let ee=0;if(R){let ie=!1;if($!==null){let ke=$.texture.format;ie=m.has(ke)}if(ie){let ke=$.texture.type,tt=x.has(ke),Fe=Ge.getClearColor(),Ve=Ge.getClearAlpha(),ut=Fe.r,yt=Fe.g,Ut=Fe.b;tt?(y[0]=ut,y[1]=yt,y[2]=Ut,y[3]=Ve,G.clearBufferuiv(G.COLOR,0,y)):(T[0]=ut,T[1]=yt,T[2]=Ut,T[3]=Ve,G.clearBufferiv(G.COLOR,0,T))}else ee|=G.COLOR_BUFFER_BIT}H&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",A,!1),t.removeEventListener("webglcontextcreationerror",I,!1),E!==null&&E.dispose(),Ge.dispose(),Ie.dispose(),ce.dispose(),st.dispose(),lt.dispose(),L.dispose(),fe.dispose(),j.dispose(),Le.dispose(),Ue.dispose(),de.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",je),Se.removeEventListener("sessionend",it),Nt.stop()};function Q(R){R.preventDefault(),Ga("WebGLRenderer: Context Lost."),N=!0}function A(){Ga("WebGLRenderer: Context Restored."),N=!1;let R=$t.autoReset,H=Ce.enabled,se=Ce.autoUpdate,ee=Ce.needsUpdate,ie=Ce.type;ct(),$t.autoReset=R,Ce.enabled=H,Ce.autoUpdate=se,Ce.needsUpdate=ee,Ce.type=ie}function I(R){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function U(R){let H=R.target;H.removeEventListener("dispose",U),J(H)}function J(R){ae(R),lt.remove(R)}function ae(R){let H=lt.get(R).programs;H!==void 0&&(H.forEach(function(se){de.releaseProgram(se)}),(R.isShaderMaterial||R.isNodeMaterial)&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,se,ee,ie,ke){H===null&&(H=bt);let tt=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Fe=Ks(R,H,se,ee,ie);Ee.setMaterial(ee,tt);let Ve=se.index,ut=1;if(ee.wireframe===!0){if(Ve=j.getWireframeAttribute(se),Ve===void 0)return;ut=2}let yt=se.drawRange,Ut=se.attributes.position,P=yt.start*ut,F=(yt.start+yt.count)*ut;ke!==null&&(P=Math.max(P,ke.start*ut),F=Math.min(F,(ke.start+ke.count)*ut)),Ve!==null?(P=Math.max(P,0),F=Math.min(F,Ve.count)):Ut!=null&&(P=Math.max(P,0),F=Math.min(F,Ut.count));let X=F-P;if(X<0||X===1/0)return;Le.setup(ie,ee,Fe,se,Ve);let ne,K=le;if(Ve!==null&&(ne=C.get(Ve),K=ye,K.setIndex(ne)),ie.isMesh)ee.wireframe===!0?(Ee.setLineWidth(ee.wireframeLinewidth*ze()),K.setMode(G.LINES)):K.setMode(G.TRIANGLES);else if(ie.isLine){let Re=ee.linewidth;Re===void 0&&(Re=1),Ee.setLineWidth(Re*ze()),ie.isLineSegments?K.setMode(G.LINES):ie.isLineLoop?K.setMode(G.LINE_LOOP):K.setMode(G.LINE_STRIP)}else ie.isPoints?K.setMode(G.POINTS):ie.isSprite&&K.setMode(G.TRIANGLES);if(ie.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))K.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Re=ie._multiDrawStarts,Me=ie._multiDrawCounts,ht=ie._multiDrawCount,xt=Ve?C.get(Ve).bytesPerElement:1,kt=lt.get(ee).currentProgram.getUniforms();for(let Be=0;Be<ht;Be++)kt.setValue(G,"_gl_DrawID",Be),K.render(Re[Be]/xt,Me[Be])}else if(ie.isInstancedMesh)K.renderInstances(P,X,ie.count);else if(se.isInstancedBufferGeometry){let Re=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Me=Math.min(se.instanceCount,Re);K.renderInstances(P,X,Me)}else K.render(P,X)};function he(R,H,se,ee){O!==null&&R.isNodeMaterial&&O.setObject(ee,R),pe===!0&&ue.setState(R,se,!1),R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,Wn(R,H,ee),R.side=zs,R.needsUpdate=!0,Wn(R,H,ee),R.side=sn):Wn(R,H,ee)}this.compile=function(R,H,se=null){se===null&&(se=R),O!==null&&O.renderStart(R,H,se),M=ce.get(se),M.init(H),_.push(M),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(H.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),R!==se&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(H.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Oe=this.localClippingEnabled,pe=ue.init(this.clippingPlanes,Oe),pe===!0&&ue.setGlobalState(this.clippingPlanes,H),O!==null&&Ce.render(M.state.shadowsArray,se,H);let ee=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ke=ie.material;if(ke)if(Array.isArray(ke))for(let tt=0;tt<ke.length;tt++){let Fe=ke[tt];he(Fe,se,H,ie),ee.add(Fe)}else he(ke,se,H,ie),ee.add(ke)}),M=_.pop(),O!==null&&O.renderEnd(),ee},this.compileAsync=function(R,H,se=null){let ee=this.compile(R,H,se);return new Promise(ie=>{function ke(){if(ee.forEach(function(tt){let Ve=lt.get(tt).currentProgram;(Ve===void 0||Ve.isReady())&&ee.delete(tt)}),ee.size===0){ie(R);return}setTimeout(ke,10)}Tt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let me=null;function _e(R){me&&me(R)}function je(){Nt.stop()}function it(){Nt.start()}let Nt=new Wp;Nt.setAnimationLoop(_e),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(R){me=R,Se.setAnimationLoop(R),R===null?Nt.stop():Nt.start()},Se.addEventListener("sessionstart",je),Se.addEventListener("sessionend",it),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(R,H);let se=Se.enabled===!0&&Se.isPresenting===!0,ee=E!==null&&($===null||se)&&E.begin(S,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,H,$),M=ce.get(R,_.length),M.init(H),M.state.textureUnits=st.getTextureUnits(),_.push(M),Te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?we.setFromArrayCamera(H):re.setFromProjectionMatrix(Te,vi,H.reversedDepth),Oe=this.localClippingEnabled,pe=ue.init(this.clippingPlanes,Oe),w=Ie.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&Ft(tt,H,-1/0,S.sortObjects)}Ft(R,H,0,S.sortObjects),w.finish(),O!==null&&O.updateLights(M.state.lightsArray),S.sortObjects===!0&&w.sort(We,dt),wt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,wt&&Ge.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ue.beginShadows();let ie=M.state.shadowsArray;if(Ce.render(ie,R,H),pe===!0&&ue.endShadows(),(ee&&E.hasRenderPass())===!1){let tt=w.opaque,Fe=w.transmissive;if(M.setupLights(),H.isArrayCamera){let Ve=H.cameras;if(Fe.length>0)for(let ut=0,yt=Ve.length;ut<yt;ut++){let Ut=Ve[ut];Cn(tt,Fe,R,Ut)}wt&&Ge.render(R);for(let ut=0,yt=Ve.length;ut<yt;ut++){let Ut=Ve[ut];nn(w,R,Ut,Ut.viewport)}}else Fe.length>0&&Cn(tt,Fe,R,H),wt&&Ge.render(R),nn(w,R,H)}$!==null&&V===0&&(st.updateMultisampleRenderTarget($),st.updateRenderTargetMipmap($)),ee&&E.end(S),R.isScene===!0&&R.onAfterRender(S,R,H),Le.resetDefaultState(),Z=-1,te=null,_.pop(),_.length>0?(M=_[_.length-1],st.setTextureUnits(M.state.textureUnits),pe===!0&&ue.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function Ft(R,H,se,ee){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let tt=H.isArrayCamera?we:re;if(!R.frustumCulled||R.intersectsFrustum(tt)){ee&&et.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let Fe=fe.update(R),Ve=R.material;Ve.visible&&w.push(R,Fe,Ve,se,et.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let tt=H.isArrayCamera?we:re;if(!R.frustumCulled||R.intersectsFrustum(tt)){let Fe=fe.update(R),Ve=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),et.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),et.copy(Fe.boundingSphere.center)),et.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){let ut=Fe.groups;for(let yt=0,Ut=ut.length;yt<Ut;yt++){let P=ut[yt],F=Ve[P.materialIndex];F&&F.visible&&w.push(R,Fe,F,se,et.z,P,H)}}else Ve.visible&&w.push(R,Fe,Ve,se,et.z,null,H)}}}let ke=R.children;for(let tt=0,Fe=ke.length;tt<Fe;tt++)Ft(ke[tt],H,se,ee)}function nn(R,H,se,ee){let{opaque:ie,transmissive:ke,transparent:tt}=R;M.setupLightsView(se),pe===!0&&ue.setGlobalState(S.clippingPlanes,se),ee&&Ee.viewport(ve.copy(ee)),ie.length>0&&Zt(ie,H,se),ke.length>0&&Zt(ke,H,se),tt.length>0&&Zt(tt,H,se),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Cn(R,H,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let P=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new Rn(1,1,{generateMipmaps:!0,type:P?Bn:ii,minFilter:ji,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let ke=M.state.transmissionRenderTarget[ee.id],tt=ee.viewport||ve;ke.setSize(tt.z*S.transmissionResolutionScale,tt.w*S.transmissionResolutionScale);let Fe=S.getRenderTarget(),Ve=S.getActiveCubeFace(),ut=S.getActiveMipmapLevel();S.setRenderTarget(ke),S.getClearColor(oe),De=S.getClearAlpha(),De<1&&S.setClearColor(16777215,.5),S.clear(),wt&&Ge.render(se);let yt=S.toneMapping;S.toneMapping=Ki;let Ut=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),pe===!0&&ue.setGlobalState(S.clippingPlanes,ee),Zt(R,se,ee),st.updateMultisampleRenderTarget(ke),st.updateRenderTargetMipmap(ke),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let P=!1;for(let F=0,X=H.length;F<X;F++){let ne=H[F],{object:K,geometry:Re,material:Me,group:ht}=ne;if(Me.side===sn&&K.layers.test(ee.layers)){let xt=Me.side;Me.side=In,Me.needsUpdate=!0,Nn(K,se,ee,Re,Me,ht),Me.side=xt,Me.needsUpdate=!0,P=!0}}P===!0&&(st.updateMultisampleRenderTarget(ke),st.updateRenderTargetMipmap(ke))}S.setRenderTarget(Fe,Ve,ut),S.setClearColor(oe,De),Ut!==void 0&&(ee.viewport=Ut),S.toneMapping=yt}function Zt(R,H,se){let ee=H.isScene===!0?H.overrideMaterial:null;for(let ie=0,ke=R.length;ie<ke;ie++){let tt=R[ie],{object:Fe,geometry:Ve,group:ut}=tt,yt=tt.material;yt.allowOverride===!0&&ee!==null&&(yt=ee),Fe.layers.test(se.layers)&&Nn(Fe,H,se,Ve,yt,ut)}}function Nn(R,H,se,ee,ie,ke){O!==null&&ie.isNodeMaterial&&O.setObject(R,ie),R.onBeforeRender(S,H,se,ee,ie,ke),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(S,H,se,ee,R,ke),ie.transparent===!0&&ie.side===sn&&ie.forceSinglePass===!1?(ie.side=In,ie.needsUpdate=!0,S.renderBufferDirect(se,H,ee,ie,R,ke),ie.side=zs,ie.needsUpdate=!0,S.renderBufferDirect(se,H,ee,ie,R,ke),ie.side=sn):S.renderBufferDirect(se,H,ee,ie,R,ke),R.onAfterRender(S,H,se,ee,ie,ke)}function mi(R){let H=0;for(let se of R)se.texture!==null&&H++;return H}function Wn(R,H,se){H.isScene!==!0&&(H=bt);let ee=lt.get(R),ie=M.state.lights,ke=M.state.shadowsArray,tt=ie.state.version,Fe=de.getParameters(R,ie.state,ke,H,se,M.state.lightProbeGridArray),Ve=de.getProgramCacheKey(Fe),ut=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=L.get(R.envMap||ee.environment,yt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ut===void 0&&(R.addEventListener("dispose",U),ut=new Map,ee.programs=ut,ee.programVariants=new Map);let Ut=ut.get(Ve);if(Ut!==void 0){if(ee.currentProgram===Ut&&ee.lightsStateVersion===tt)return Js(R,Fe),Ut}else Fe.uniforms=de.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,se,Fe),R.onBeforeCompile(Fe,S),Ut=de.acquireProgram(Fe,Ve),ut.set(Ve,Ut),ee.uniforms=Fe.uniforms;let P=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(P.clippingPlanes=ue.uniform),Js(R,Fe),ee.needsLights=vt(R),ee.lightsStateVersion=tt,ee.needsLights&&(P.ambientLightColor.value=ie.state.ambient,P.sunLights.value=ie.state.sun,P.sunLightShadows.value=ie.state.sunShadow,P.directionalLights.value=ie.state.directional,P.directionalLightShadows.value=ie.state.directionalShadow,P.spotLights.value=ie.state.spot,P.spotLightShadows.value=ie.state.spotShadow,P.rectAreaLights.value=ie.state.rectArea,P.ltc_1.value=ie.state.rectAreaLTC1,P.ltc_2.value=ie.state.rectAreaLTC2,P.pointLights.value=ie.state.point,P.pointLightShadows.value=ie.state.pointShadow,P.hemisphereLights.value=ie.state.hemi,P.sunShadowMatrix.value=ie.state.sunShadowMatrix,P.sunShadowCascade.value=ie.state.sunShadowCascade,P.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,P.spotLightMatrix.value=ie.state.spotLightMatrix,P.spotLightMap.value=ie.state.spotLightMap,P.pointShadowMatrix.value=ie.state.pointShadowMatrix),ee.numLightProbeGrids=mi(M.state.lightProbeGridArray),ee.currentProgram=Ut,ee.uniformsList=null,Ut}function Ti(R,H,se,ee,ie){let ke=lt.get(R),tt=ke.currentProgram.id+","+ee+","+ie,Fe=ke.programVariants.get(tt);return Fe===void 0?(Fe=Wn(R,H,se),ke.programVariants.set(tt,Fe)):(ke.currentProgram=Fe,ke.uniformsList=null,ke.outputColorSpace=ee,ke.toneMapping=ie),Fe}function os(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=ga.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Js(R,H){let se=lt.get(R);se.outputColorSpace=H.outputColorSpace,se.batching=H.batching,se.batchingColor=H.batchingColor,se.instancing=H.instancing,se.instancingColor=H.instancingColor,se.instancingMorph=H.instancingMorph,se.skinning=H.skinning,se.morphTargets=H.morphTargets,se.morphNormals=H.morphNormals,se.morphColors=H.morphColors,se.morphTargetsCount=H.morphTargetsCount,se.numClippingPlanes=H.numClippingPlanes,se.numIntersection=H.numClipIntersection,se.vertexAlphas=H.vertexAlphas,se.vertexTangents=H.vertexTangents,se.toneMapping=H.toneMapping}function Ks(R,H,se,ee,ie){H.isScene!==!0&&(H=bt),st.resetTextureUnits();let ke=H.fog,tt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Fe=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Bt.workingColorSpace,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ut=L.get(ee.envMap||tt,Ve),yt=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ut=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),P=!!se.morphAttributes.position,F=!!se.morphAttributes.normal,X=!!se.morphAttributes.color,ne=Ki;ee.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ne=S.toneMapping);let K=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Re=K!==void 0?K.length:0,Me=lt.get(ee),ht=M.state.lights;if(pe===!0&&(Oe===!0||R!==te)){let It=R===te&&ee.id===Z;ue.setState(ee,R,It)}let xt=!1,kt=!1;ee.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==ht.state.version||ie.isBatchedMesh&&Me.batching===!1||!ie.isBatchedMesh&&Me.batching===!0||ie.isBatchedMesh&&Me.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Me.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Me.instancing===!1||!ie.isInstancedMesh&&Me.instancing===!0||ie.isSkinnedMesh&&Me.skinning===!1||!ie.isSkinnedMesh&&Me.skinning===!0||ie.isInstancedMesh&&Me.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Me.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Me.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Me.instancingMorph===!1&&ie.morphTexture!==null||Me.envMap!==ut||ee.fog===!0&&Me.fog!==ke||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ue.numPlanes||Me.numIntersection!==ue.numIntersection)||Me.vertexAlphas!==yt||Me.vertexTangents!==Ut||Me.morphTargets!==P||Me.morphNormals!==F||Me.morphColors!==X||Me.morphTargetsCount!==Re||Me.numLightProbeGrids!==mi(M.state.lightProbeGridArray)?xt=!0:(Me.outputColorSpace!==Fe||Me.toneMapping!==ne)&&(kt=!0):(xt=!0,Me.__version=ee.version);let Be=Me.currentProgram;(xt===!0||kt===!0)&&(Be=kt===!0?Ti(ee,H,ie,Fe,ne):Wn(ee,H,ie),O&&ee.isNodeMaterial&&O.onUpdateProgram(ee,Be,Me));let Pt=!1,rt=!1,Jt=!1,At=Be.getUniforms(),Vt=Me.uniforms;if(Ee.useProgram(Be.program)&&(Pt=!0,rt=!0,Jt=!0),ee.id!==Z&&(Z=ee.id,rt=!0),Pt||te!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(G,"projectionMatrix",R.projectionMatrix),At.setValue(G,"viewMatrix",R.matrixWorldInverse);let un=At.map.cameraPosition;un!==void 0&&un.setValue(G,pt.setFromMatrixPosition(R.matrixWorld)),Gt.logarithmicDepthBuffer&&At.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&At.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),te!==R&&(te=R,rt=!0,Jt=!0)}if(Me.needsLights&&(ht.state.sunShadowMap.length>0&&At.setValue(G,"sunShadowMap",ht.state.sunShadowMap,st),ht.state.directionalShadowMap.length>0&&At.setValue(G,"directionalShadowMap",ht.state.directionalShadowMap,st),ht.state.spotShadowMap.length>0&&At.setValue(G,"spotShadowMap",ht.state.spotShadowMap,st),ht.state.pointShadowMap.length>0&&At.setValue(G,"pointShadowMap",ht.state.pointShadowMap,st)),ie.isSkinnedMesh){At.setOptional(G,ie,"bindMatrix"),At.setOptional(G,ie,"bindMatrixInverse");let It=ie.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),At.setValue(G,"boneTexture",It.boneTexture,st))}ie.isBatchedMesh&&(At.setOptional(G,ie,"batchingTexture"),At.setValue(G,"batchingTexture",ie._matricesTexture,st),At.setOptional(G,ie,"batchingIdTexture"),At.setValue(G,"batchingIdTexture",ie._indirectTexture,st),At.setOptional(G,ie,"batchingColorTexture"),ie._colorsTexture!==null&&At.setValue(G,"batchingColorTexture",ie._colorsTexture,st));let an=se.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&B.update(ie,se,Be),(rt||Me.receiveShadow!==ie.receiveShadow)&&(Me.receiveShadow=ie.receiveShadow,At.setValue(G,"receiveShadow",ie.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(Vt.envMapIntensity.value=H.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=S1()),rt){if(At.setValue(G,"toneMappingExposure",S.toneMappingExposure),Me.needsLights&&Cs(Vt,Jt),ke&&ee.fog===!0&&Pe.refreshFogUniforms(Vt,ke),Pe.refreshMaterialUniforms(Vt,ee,xe,q,M.state.transmissionRenderTarget[R.id]),Me.needsLights&&Me.numLightProbeGrids>0){let It=b,un=0;for(let gi of M.state.lightProbeGridArray)gi.texture!==null&&(It.textures[un]=gi.texture,It.min[un]=gi.boundingBox.min,It.max[un]=gi.boundingBox.max,It.resolution[un]=gi.resolution,It.intensity[un]=gi.intensity,un++);for(let gi in It)It[gi].length=un;Vt.probesSH.value=It.textures,Vt.probesMin.value=It.min,Vt.probesMax.value=It.max,Vt.probesResolution.value=It.resolution,Vt.probesIntensity.value=It.intensity}ga.upload(G,os(Me),Vt,st)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ga.upload(G,os(Me),Vt,st),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&At.setValue(G,"center",ie.center),At.setValue(G,"modelViewMatrix",ie.modelViewMatrix),At.setValue(G,"normalMatrix",ie.normalMatrix),At.setValue(G,"modelMatrix",ie.matrixWorld),ee.uniformsGroups!==void 0){let It=ee.uniformsGroups;for(let un=0,gi=It.length;un<gi;un++){let Xo=It[un];Ue.update(Xo,Be),Ue.bind(Xo,Be)}}return Be}function Cs(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function vt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,H,se){let ee=lt.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=H,lt.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let se=lt.get(R);se.__webglFramebuffer=H,se.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,se=0){$=R,z=H,V=se;let ee=null,ie=!1,ke=!1;if(R){let Fe=lt.get(R);if(Fe.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,Fe.__webglFramebuffer),ve.copy(R.viewport),ge.copy(R.scissor),Je=R.scissorTest,Ee.viewport(ve),Ee.scissor(ge),Ee.setScissorTest(Je),Z=-1;return}else if(Fe.__webglFramebuffer===void 0)st.setupRenderTarget(R);else if(Fe.__hasExternalTextures)st.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let yt=R.depthTexture;if(Fe.__boundDepthTexture!==yt){if(yt!==null&&lt.has(yt)&&(R.width!==yt.image.width||R.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ke=!0);let ut=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ut[H])?ee=ut[H][se]:ee=ut[H],ie=!0):R.samples>0&&st.useMultisampledRTT(R)===!1?ee=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(ut)?ee=ut[se]:ee=ut,ve.copy(R.viewport),ge.copy(R.scissor),Je=R.scissorTest}else ve.copy(Ne).multiplyScalar(xe).round(),ge.copy(Ke).multiplyScalar(xe).round(),Je=ft;if(se!==0&&(ee=D),Ee.bindFramebuffer(G.FRAMEBUFFER,ee)&&Ee.drawBuffers(R,ee),Ee.viewport(ve),Ee.scissor(ge),Ee.setScissorTest(Je),ie){let Fe=lt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,se)}else if(ke){let Fe=H;for(let Ve=0;Ve<R.textures.length;Ve++){let ut=lt.get(R.textures[Ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ve,ut.__webglTexture,se,Fe)}}else if(R!==null&&se!==0){let Fe=lt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fe.__webglTexture,se)}Z=-1};function cn(R){let H=lt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Gt.textureFormatReadable(R.format),H.__typeReadable=Gt.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,se,ee,ie,ke,tt,Fe=0){if(!(R&&R.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&tt!==void 0&&(Ve=Ve[tt]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let ut=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Ve);try{let yt=R.textures[Fe],Ut=yt.format,P=yt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Fe);let F=cn(yt);if(F.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(F.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-ee&&se>=0&&se<=R.height-ie&&G.readPixels(H,se,ee,ie,Ae.convert(Ut),Ae.convert(P),ke)}finally{Ee.bindFramebuffer(G.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(R,H,se,ee,ie,ke,tt,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&tt!==void 0&&(Ve=Ve[tt]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(H>=0&&H<=R.width-ee&&se>=0&&se<=R.height-ie){let ut=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Ve);let yt=R.textures[Fe],Ut=yt.format,P=yt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Fe);let F=cn(yt);if(F.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(F.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let X=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,X),G.bufferData(G.PIXEL_PACK_BUFFER,ke.byteLength,G.STREAM_READ),G.readPixels(H,se,ee,ie,Ae.convert(Ut),Ae.convert(P),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(G.READ_FRAMEBUFFER,ut);let ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await up(G,ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,X),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ke),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(X),G.deleteSync(ne),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,se=0){let ee=Math.pow(2,-se),ie=Math.floor(R.image.width*ee),ke=Math.floor(R.image.height*ee),tt=H!==null?H.x:0,Fe=H!==null?H.y:0;st.setTexture2D(R,0),Ee.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,se,0,0,tt,Fe,ie,ke),Ee.unbindTexture()},this.copyTextureToTexture=function(R,H,se=null,ee=null,ie=0,ke=0){let tt,Fe,Ve,ut,yt,Ut,P,F,X,ne=R.isCompressedTexture?R.mipmaps[ke]:R.image;if(se!==null)tt=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Ve=se.isBox3?se.max.z-se.min.z:1,ut=se.min.x,yt=se.min.y,Ut=se.isBox3?se.min.z:0;else{let At=Math.pow(2,-ie);tt=Math.floor(R.width*At),Fe=Math.floor(R.height*At),R.isDataArrayTexture?Ve=ne.depth:R.isData3DTexture?Ve=Math.floor(ne.depth*At):Ve=1,ut=0,yt=0,Ut=0}ee!==null?(P=ee.x,F=ee.y,X=ee.z):(P=0,F=0,X=0);let K=Ae.convert(H.format),Re=Ae.convert(H.type),Me;H.isData3DTexture?(st.setTexture3D(H,0),Me=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(st.setTexture2DArray(H,0),Me=G.TEXTURE_2D_ARRAY):(st.setTexture2D(H,0),Me=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let ht=Ee.getParameter(G.UNPACK_ROW_LENGTH),xt=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),kt=Ee.getParameter(G.UNPACK_SKIP_PIXELS),Be=Ee.getParameter(G.UNPACK_SKIP_ROWS),Pt=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,ne.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ne.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,ut),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,yt),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Ut);let rt=R.isDataArrayTexture||R.isData3DTexture,Jt=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let At=lt.get(R),Vt=lt.get(H),an=lt.get(At.__renderTarget),It=lt.get(Vt.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,an.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let un=0;un<Ve;un++)rt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,ie,Ut+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.get(H).__webglTexture,ke,X+un)),G.blitFramebuffer(ut,yt,ut+tt,yt+Fe,P,F,P+tt,F+Fe,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||lt.has(R)){let At=lt.get(R),Vt=lt.get(H);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,W),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let an=0;an<Ve;an++)rt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,At.__webglTexture,ie,Ut+an):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,ie),Jt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.__webglTexture,ke,X+an):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vt.__webglTexture,ke),ie!==0?G.blitFramebuffer(ut,yt,ut+tt,yt+Fe,P,F,P+tt,F+Fe,G.COLOR_BUFFER_BIT,G.NEAREST):Jt?G.copyTexSubImage3D(Me,ke,P,F,X+an,ut,yt,tt,Fe):G.copyTexSubImage2D(Me,ke,P,F,ut,yt,tt,Fe);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Jt?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Me,ke,P,F,X,tt,Fe,Ve,K,Re,ne.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Me,ke,P,F,X,ne.width,ne.height,Ve,K,ne.data):G.texSubImage3D(Me,ke,P,F,X,tt,Fe,Ve,K,Re,ne):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ke,P,F,tt,Fe,K,Re,ne.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ke,P,F,ne.width,ne.height,K,ne.data):G.texSubImage2D(G.TEXTURE_2D,ke,P,F,tt,Fe,K,Re,ne);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,ht),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,kt),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,Be),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Pt),ke===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Me),Ee.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&st.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?st.setTextureCube(R,0):R.isData3DTexture?st.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?st.setTexture2DArray(R,0):st.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){z=0,V=0,$=null,Ee.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};function ys(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=tm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let g=0;g<a[u].length;++g)f.push(a[u][g][d]);let p=tm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function tm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Yn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Qt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let g=u.getComponent(d,p);o.setComponent(d+h,p,g)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var sm=new Float64Array(1),nm=new Int32Array(sm.buffer);function Ro(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,u=new Float64Array(r*s),h=0;for(let M of n){let v=M.itemSize;for(let _=0;_<r;_++)for(let E=0;E<v;E++){let S=Math.trunc(M.getComponent(_,E)*l+c)+0;u[_*s+h+E]=S===S?S:.5}h+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),g=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(a),y=0;for(let M=0;M<a;M++){let v=t?t.getX(M):M,_=g[v];if(_===4294967295){let E=v*s,S=-2128831035;for(let O=0;O<s;O++)sm[0]=u[E+O],S^=nm[0]^nm[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let N=S&f;for(;;){let O=p[N];if(O===4294967295){m[y]=v,_=y++,p[N]=v;break}let D=O*s,W=!0;for(let Y=0;Y<s;Y++)if(u[D+Y]!==u[E+Y]){W=!1;break}if(W){_=g[O];break}N=N+1&f}g[v]=_}x[M]=_}let T=m.subarray(0,y),b=new Map,w=i.clone();for(let M in i.attributes)w.setAttribute(M,im(i.attributes[M],T,b));for(let M in i.morphAttributes)w.morphAttributes[M]=i.morphAttributes[M].map(v=>im(v,T,b));return w.setIndex(y>65535?new ar(x.buffer,1):new rr(x,1)),w}function im(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var{sin:Zn,cos:xr,PI:qs,sqrt:vd,min:ns,max:rm,abs:ou,floor:vr}=Math,gd=qs*2,Po=(i,e,t)=>i+(e-i)*t,am=i=>i*i*(3-2*i),xd=(i,e)=>{let t=Zn(i*127.1+e*311.7)*43758.5453;return t-vr(t)},_a=(i,e)=>(i%e+e)%e,lm=(i,e,t,n=0)=>{let s=vr(i),r=vr(e),a=am(i-s),o=am(e-r),l=(c,u)=>xd(_a(c,t)+n,_a(u,t)+n*3);return Po(Po(l(s,r),l(s+1,r),a),Po(l(s,r+1),l(s+1,r+1),a),o)},lu=(i,e,t,n,s=4)=>{let r=0,a=.5,o=t;for(let l=0;l<s;l++)r+=a*lm(i*o,e*o,o,n+l*7),a*=.5,o*=2;return r/(1-.5**s)},om=(i,e,t,n)=>{let s=i*t,r=e*t,a=vr(s),o=vr(r),l=9;for(let c=-1;c<2;c++)for(let u=-1;u<2;u++){let h=_a(a+c,t)+n,d=_a(o+u,t)+n,f=a+c+xd(h,d)-s,p=o+u+xd(d+31,h)-r;l=ns(l,f*f+p*p)}return ns(1,vd(l))},cm=(i,e)=>{let t=new Zi(e,i,i);return t.wrapS=t.wrapT=Jr,t.minFilter=ji,t.magFilter=xn,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t},fd,pd;function cu(){if(fd)return fd;let i=256,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){let s=n/i,r=t/i,a=lu(s,r,4,1),o=lu(s,r,2,40,2),l=(t*i+n)*4,c=1-ou(lu(s,r,5,80)*2-1),u=.5+.5*Zn(gd*(9*r+2.4*o));e[l]=255*ns(1,.72*u**1.4+.28*a),e[l+1]=255*(.45*a+.55*(1-om(s,r,9,3))),e[l+2]=255*(.65*c**3+.35*a),e[l+3]=255*om(s,r,7,12)}return fd=cm(i,e)}function um(){if(pd)return pd;let i=256,e=new Float32Array(i*i),t=new Uint8Array(i*i*4),n=[[1,2,.3],[-2,3,1.9],[3,1,4],[4,-5,2.2],[-6,4,5.1],[7,7,.8],[-3,9,3.3]];for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=r/i,o=s/i,l=0;n.forEach(([c,u,h])=>{l+=(1-ou(Zn(qs*(c*a+u*o)+h+1.5*lm(a*4,o*4,4,c))))/vd(ou(c)+ou(u))}),e[s*i+r]=l*.35+.35*lu(a,o,8,21)}for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=(l,c)=>e[_a(c,i)*i+_a(l,i)],o=(s*i+r)*4;t[o]=rm(0,ns(255,128+900*(a(r-1,s)-a(r+1,s)))),t[o+1]=rm(0,ns(255,128+900*(a(r,s-1)-a(r,s+1)))),t[o+2]=255*ns(1,a(r,s)),t[o+3]=255}return pd=cm(i,t)}var Oi={palm:0,leaf:1,grass:2,sea:3,fan:4,vine:5,cluster:6,fern:7},md={};function w1(i){if(md[i])return md[i];let e=11,t=(f=0,p=1)=>(e=e*16807%2147483647,f+(p-f)*(e/2147483647)),n=document.createElement("canvas");n.width=i*4,n.height=i*2;let s=n.getContext("2d",{willReadFrequently:!0});s.lineCap=s.lineJoin="round";let r=f=>{let p=Math.round(255*f);return`rgb(${p},${p},${p})`},a=(f,p)=>{s.save(),s.beginPath(),s.rect(f%4*i,vr(f/4)*i,i,i),s.clip(),s.translate(f%4*i,vr(f/4)*i),s.scale(i,i),p(),s.restore()},o=(f,p,g,m,x,y,T)=>{let b=f+xr(g+y*.5)*m*.55,w=p+Zn(g+y*.5)*m*.55,M=f+xr(g+y)*m,v=p+Zn(g+y)*m,_=-Zn(g)*x,E=xr(g)*x;s.fillStyle=r(T),s.beginPath(),s.moveTo(f+_*.6,p+E*.6),s.quadraticCurveTo(b+_,w+E,M,v),s.quadraticCurveTo(b-_,w-E,f-_*.6,p-E*.6),s.fill(),s.strokeStyle=r(ns(1,T+.14)),s.lineWidth=x*.22,s.beginPath(),s.moveTo(f,p),s.quadraticCurveTo(b,w,M,v),s.stroke()};a(0,()=>{for(let f=0;f<27;f++){let p=.05+f/27*.9,g=.5*Zn(qs*ns(1,.2+p*.78))**.7;[-1,1].forEach(m=>o(p*.93,.5,m*Po(1.15,.45,p),g*t(.9,1.04),.019,m*-.18,t(.72,.94)))}s.strokeStyle=r(1),s.lineWidth=.022,s.beginPath(),s.moveTo(0,.5),s.lineTo(.97,.5),s.stroke()}),a(1,()=>{s.fillStyle=r(.82),s.beginPath(),s.moveTo(0,.5);for(let f=1;f>=-1;f-=2)for(let p=0;p<=30;p++){let g=f>0?p/30:1-p/30,m=.44*Zn(qs*ns(1,.06+g*.94))**.62*(1-.1*(p%3===0?1:0));s.lineTo(g*.98,.5+f*m*(g>.99?0:1))}s.closePath(),s.fill(),s.strokeStyle=r(.98),s.lineWidth=.02,s.beginPath(),s.moveTo(0,.5),s.lineTo(.95,.5),s.stroke(),s.lineWidth=.008,s.strokeStyle=r(.66);for(let f=1;f<10;f++)[-1,1].forEach(p=>{let g=f*.085;s.beginPath(),s.moveTo(g,.5),s.quadraticCurveTo(g+.08,.5+p*.16,g+.17,.5+p*.34),s.stroke()})}),a(2,()=>{for(let f=0;f<26;f++){let p=t(.24,.76);o(p,1.01,-qs/2+(p-.5)*1.5+t(-.18,.18),t(.42,.93),t(.016,.027),(p-.5)*1.3,t(.8,1))}}),a(3,()=>{for(let f=0;f<11;f++){let p=.12+f*.076,g=t(.6,.98),m=t(-.09,.09),x=t(.62,.98);s.strokeStyle=r(x);for(let y=0;y<16;y++){let T=M=>[p+Zn(M*4.5+f)*.035*M+m*M*M,1.01-g*M],b=T(y/16),w=T((y+1.1)/16);s.lineWidth=.05*(1-(y/16)**3*.8),s.beginPath(),s.moveTo(...b),s.lineTo(...w),s.stroke()}}});let l=(f,p,g,m,x,y)=>{let T=f+xr(g)*m,b=p+Zn(g)*m;if(s.strokeStyle=r(Po(1,.62,y/9)),s.lineWidth=x,s.beginPath(),s.moveTo(f,p),s.lineTo(T,b),s.stroke(),y){let w=t(.2,.42);l(T,b,g-w,m*t(.8,.93),x*.74,y-1),l(T,b,g+t(.2,.42),m*t(.8,.93),x*.74,y-1)}};a(4,()=>{l(.5,1,-qs/2,.155,.055,9)}),a(5,()=>{s.strokeStyle=r(.6),s.lineWidth=.018,s.beginPath(),s.moveTo(.5,0),s.bezierCurveTo(.62,.3,.38,.6,.5,.97),s.stroke();for(let f=0;f<17;f++){let p=.02+f/17.5,g=.5+.055*Zn(p*gd),m=f%2?1:-1;[m,-m].forEach((x,y)=>o(g,p,qs/2-x*t(.8,1.2),t(.15,.24)*(1-p*.45)*(y?.7:1),.045*(1-p*.4),x*.5,t(.7,1)))}}),a(6,()=>{for(let f=0;f<46;f++){let p=t(0,gd),g=vd(t())*.3;o(.5+xr(p)*g,.5+Zn(p)*g,p+t(-.6,.6),t(.13,.2),.05,t(-.4,.4),t(.6,1))}});let c=(f,p,g,m,x)=>{let y=x?13:1;if(!x)return o(f,p,g,m,m*.2,.2,t(.72,.98));s.strokeStyle=r(.95),s.lineWidth=.007*x,s.beginPath(),s.moveTo(f,p);let T=f,b=p,w=g;for(let M=0;M<y;M++)T+=xr(w)*m/y,b+=Zn(w)*m/y,w+=.018,s.lineTo(T,b);s.stroke(),T=f,b=p,w=g;for(let M=0;M<y;M++){T+=xr(w)*m/y,b+=Zn(w)*m/y,w+=.018;let v=m*.4*Zn(qs*ns(1,.22+M/y*.76));[-1,1].forEach(_=>c(T,b,w+_*1.05,v,x-1))}};a(7,()=>c(0,.5,-.1,.98,2));let u=s.getImageData(0,0,i*4,i*2),h=u.data;for(let f=0;f<h.length;f+=4)h[f+3]<8&&(h[f]=h[f+1]=h[f+2]=205);let d=new Zi(new Uint8Array(h.buffer.slice(0)),i*4,i*2);return d.minFilter=ji,d.magFilter=xn,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,md[i]=d}var T1=`
#ifdef USE_SSS
float sssK = SSS_K;
vec3 sssLight(vec3 L, vec3 N, vec3 V, vec3 c, vec3 alb) {
  float nl = dot(N, L); vec3 w = sssK * vec3(.6, .42, .36), wrap = clamp((nl + w) / (1. + w), 0., 1.) - max(nl, 0.);
  float back = max(-nl, 0.) * .4 + pow(max(dot(-V, normalize(L + N * .25)), 0.), 5.) * .8;
  vec3 deep = alb * alb / max(max(alb.r, max(alb.g, alb.b)), .06);
  return c * RECIPROCAL_PI * (max(wrap, 0.) * mix(alb, deep, .5) + back * sssK * deep * 1.5);
}
#endif
`,Fi=Lt,A1=`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	#ifdef USE_SSS
	reflectedLight.directDiffuse += sssLight(directLight.direction, geometryNormal, geometryViewDir, directLight.color, material.diffuseColor);
	#endif`;if(!Fi.metiq){Fi.tonemapping_pars_fragment=Fi.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { float m = max(c.r, max(c.g, c.b)), k = m < .72 ? m : .72 + .28 * (1. - exp(-(m - .72) / .42)); return c * k / max(m, .0001); }"),Fi.metiq="1",["lights_lambert_pars_fragment","lights_phong_pars_fragment"].forEach(t=>{Fi[t]=T1+Fi[t].replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",A1)});let i=Fi.shadowmap_pars_fragment.indexOf(`shadow = (
`),e=Fi.shadowmap_pars_fragment.indexOf(") * 0.2;",i);i>0&&e>i&&(Fi.shadowmap_pars_fragment=Fi.shadowmap_pars_fragment.slice(0,i)+`float farK = 0.; for (int i = 0; i < 4; i++) farK += 1. - texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 4, phi) * radius * 3., shadowCoord.z - .045));
				radius *= mix(.8, 3.2, farK * .25); shadow = 0.; for (int i = 0; i < 9; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 9, phi) * radius, shadowCoord.z)); shadow /= 9.;`+Fi.shadowmap_pars_fragment.slice(e+8))}var ya=(i,e=.8)=>(i.defines={...i.defines,USE_SSS:"",SSS_K:e.toFixed(2)},i),uu={value:new k},hm=`float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void veil(vec3 w,vec3 h){vec3 a=h-cameraPosition;float s=dot(w-cameraPosition,a)/dot(a,a);if(ign(floor(gl_FragCoord.xy))>smoothstep(2.2,5.,length(w-cameraPosition)))discard;if(s<.88){float d=length(w-cameraPosition-a*s);if(ign(floor(gl_FragCoord.xy))>smoothstep(.75,1.9,d/(.5+.6*s)))discard;}}
`,dm=`attribute float sway;attribute vec4 fx;varying vec4 vFx;varying vec3 vWP,vWN;uniform float uT;
`,fm=i=>i.replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx;
#ifdef USE_INSTANCING
vWP=(instanceMatrix*vec4(position,1.)).xyz;vWN=mat3(instanceMatrix)*normal;
#else
vWP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;
#endif
transformed+=vec3(sin(uT*1.6+vWP.x*.6+vWP.z*.4),.7*sin(uT*2.1+vWP.x),cos(uT*1.3+vWP.z*.7))*sway;`),pm=`float caus(vec3 p,float up){float d=smoothstep(-.15,-.5,p.y);if(d<=0.)return 0.;vec2 q=p.xz+p.y*.3;float a=min(texture2D(uD,q*.13+uT*vec2(.021,.013)).a,texture2D(uD,q.yx*.16-uT*vec2(.017,.02)).a);return d*smoothstep(.3,.66,a)*max(up,0.);}
`,mm=`vec3 bumped(vec3 n,float h,float k){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*n-g);}
`,gm=`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vFx.w;reflectedLight.directDiffuse*=mix(1.,vFx.w,.4);`;function xm(i,e){let t=ya(new ni({vertexColors:!0,side:sn}),0);return t.onBeforeCompile=n=>{n.uniforms.uT=i,n.uniforms.uD={value:cu()},n.uniforms.uM={value:new $e(e)},n.uniforms.uHr=uu,n.vertexShader=dm+fm(n.vertexShader),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform sampler2D uD;uniform vec3 uM;uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;
${hm}${mm}${pm}vec4 tri(float k,vec3 b){return texture2D(uD,vWP.zy*k)*b.x+texture2D(uD,vWP.xz*k)*b.y+texture2D(uD,vWP.xy*k)*b.z;}
void main() {
veil(vWP,uHr);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
sssK=vFx.y;float kd=floor(vFx.x+.5);vec3 bw=pow(abs(normalize(vWN)),vec3(4.));bw/=bw.x+bw.y+bw.z;
if(kd==1.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=a.b*.7+b.b*.3;diffuseColor.rgb*=.5+.95*h;diffuseColor.rgb=mix(diffuseColor.rgb,mix(uM*(.55+.7*b.g),vec3(.86,.93,1.),smoothstep(8.5,11.,vWP.y)),smoothstep(.55,.85,normalize(vWN).y+(a.g-.5)*.9)*smoothstep(.1,.5,vWP.y)*.85);diffuseColor.rgb*=mix(.62,1.,abs(smoothstep(-.6,.2,vWP.y+(a.g-.5)*.2)-.5)*2.);normal=bumped(normal,h,.16);}
else if(kd==2.){float g=texture2D(uD,vec2(vWP.x+vWP.z,vWP.y*7.)*.16).b,f=texture2D(uD,vec2((vWP.x+vWP.z)*.5,vWP.y*3.)*.9).r;diffuseColor.rgb*=.62+.5*g+.22*f;normal=bumped(normal,g*.7+f*.3,.05);}
else if(kd==3.){float p=tri(1.5,bw).a,h=smoothstep(.5,.1,p);diffuseColor.rgb*=.8+.42*h;normal=bumped(normal,h,.022);}
else if(kd==4.){vec4 a=tri(.12,bw);float h=1.-a.a;diffuseColor.rgb*=.55+.75*h;normal=bumped(normal,h,.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,1.),smoothstep(.25,.6,normalize(vWN).y+(a.g-.5)*.6)*smoothstep(7.5,10.,vWP.y));}
else if(kd==5.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=.5+.5*sin(vWP.y*5.+a.g*4.);diffuseColor.rgb*=.66+.3*h+.3*b.b;normal=bumped(normal,h*.6+b.b*.4,.1);}
diffuseColor.rgb*=1.+caus(vWP,normalize(vWN).y)*1.3;
totalEmissiveRadiance+=diffuseColor.rgb*vFx.z*(.9+.18*sin(uT*1.4+vWP.x));`).replace("uniform sampler2D uD;","uniform float uT;uniform sampler2D uD;").replace("#include <aomap_fragment>",gm)},t.customProgramCacheKey=()=>"padat",t}function vm(i,e){let t=ya(new ni({vertexColors:!0,side:sn,map:w1(e),alphaTest:.45,alphaToCoverage:!0}),.9);return t.onBeforeCompile=n=>{n.uniforms.uT=i,n.uniforms.uHr=uu,n.vertexShader=dm+fm(n.vertexShader),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;
`+hm+`void main() {
veil(vWP,uHr);`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 tx=vMapUv*vec2(${e*4}.,${e*2}.);float lod=.5*log2(max(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))),1.));diffuseColor.a*=1.+lod*.3;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
sssK=vFx.y;totalEmissiveRadiance+=diffuseColor.rgb*vFx.z;`).replace("#include <aomap_fragment>",gm)},t.customProgramCacheKey=()=>"daun"+e,t.userData.keep=!0,t}function _m(i,e,t){let n=new ni;return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:i,uD:{value:cu()},uH:t}),s.vertexShader=`attribute vec3 aS,aG,aR;attribute vec4 aM;varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=position;vWN=normal;cS=aS;cG=aG;cR=aR;vM=aM;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;uniform sampler2D uD;uniform float uT;uniform vec3 uH;
${mm}${pm}void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up=normalize(vWN),bw=pow(abs(up),vec3(4.));bw/=bw.x+bw.y+bw.z;vec4 d1=texture2D(uD,vWP.xz*.2),d2=texture2D(uD,vWP.xz*.83),rk=texture2D(uD,vWP.zy*.24)*bw.x+texture2D(uD,vWP.xz*.24)*bw.y+texture2D(uD,vWP.xy*.24)*bw.z;
float br=(d1.g-.45)*.5+(d2.g-.45)*.3,g=smoothstep(.42,.58,vM.x+br*step(.01,vM.x)),r=smoothstep(.4,.62,vM.y+br*.7*step(.01,vM.y)),sn=smoothstep(.4,.6,vM.z+br*.8*step(.01,vM.z)-(1.-up.y)*.9*vM.z);
vec3 c=cS*(.92+.13*d2.r+.08*d1.r);c=mix(c,cG*(.62+.38*d2.g+.32*d1.g),g);c=mix(c,cR*(.5+.95*rk.b),r);c=mix(c,vec3(.84,.92,1.)*(.93+.1*d1.r),sn);
float hh=mix(mix(mix(d1.r*.05,d1.g*.1+d2.g*.03,g),rk.b*.22,r),d1.g*.05,sn);normal=bumped(normal,hh,1.);
float wt=smoothstep(.2,-.06,vWP.y)*smoothstep(-3.,-.6,vWP.y)*(1.-g);c*=1.-.22*wt;{float cu=smoothstep(-.3,-1.2,vWP.y);c*=1.-.1*cu+caus(vWP,up.y)*.95;}diffuseColor.rgb*=c;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vM.w;reflectedLight.directDiffuse*=mix(1.,vM.w,.5);`).replace("#include <opaque_fragment>",`float fr=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=uH*wt*step(${(e-.05).toFixed(2)},vWP.y)*fr*.4;
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"dunia",n}var{sin:Kt,cos:Mn,PI:Wt,sqrt:Ed,atan2:yr,min:Cd,max:Io,abs:Ms}=Math,gt=(i,e,t)=>i+(e-i)*t,Qe=(i,e,t)=>{let n=Cd(1,Io(0,(t-i)/(e-i)));return n*n*(3-2*n)},fu=7,en=(i=0,e=1)=>(fu=fu*16807%2147483647,i+(e-i)*(fu/2147483647)),_r=(i,e)=>{let t=Kt(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function on(i,e){let t=Math.floor(i),n=Math.floor(e),s=Qe(0,1,i-t),r=Qe(0,1,e-n);return gt(gt(_r(t,n),_r(t+1,n),s),gt(_r(t,n+1),_r(t+1,n+1),s),r)}var Gn=()=>0,Xe=(i,e,t,n=1,s=0,r=0,a=0)=>new Rt().compose(new k(i,e,t),new jn().setFromEuler(new Qn(r,s,a,"YXZ")),Array.isArray(n)?new k(...n):new k(n,n,n));function Ye(i,e,t,n=[0,.1,0]){i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*3),o=new Float32Array(s.count),l=new $e;for(let u=0;u<s.count;u++)typeof e=="function"?e(l,s.getX(u),s.getY(u),s.getZ(u),r.getY(u)):l.set(e),a.set([l.r,l.g,l.b],u*3),o[u]=t?t(s.getX(u),s.getY(u),s.getZ(u)):0;i.setAttribute("color",new Qt(a,3)),i.setAttribute("sway",new Qt(o,1));let c=new Float32Array(s.count*4);for(let u=0;u<s.count;u++)c.set([n[0],n[1],n[2],1],u*4);return i.setAttribute("fx",new Qt(c,4)),i}var E1=[1,0,0],Ln=[2,0,0],mu=[3,.6,0];function bs(i,e,t,n,s=.9,r=0){i=i.index?i.toNonIndexed():i;let a=i.attributes.uv.clone();for(let o=0;o<a.count;o++)a.setXY(o,(e%4+.01+.98*a.getX(o))/4,(Math.floor(e/4)+.01+.98*a.getY(o))/2);return i=Ye(i,t,n,[0,s,r]),i.setAttribute("uv",a),i.userData.cut=!0,i}function gu(i,e,t=.12,n=3){let s=[],r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let u of[-1,1]){let h=c/n;if(s.push(u*i/2,e*h,t*e*h*h),r.push(u/2+.5,1-h),a.push(u*.3,.85,.4),c<n&&u<0){let d=c*2;o.push(d,d+1,d+2,d+2,d+1,d+3)}}let l=new Ht;return l.setAttribute("position",new mt(s,3)),l.setAttribute("normal",new mt(a,3)),l.setAttribute("uv",new mt(r,2)),l.setIndex(o),l}var ot=(i,e)=>i.clone().applyMatrix4(e),Tn=new $e,An=new $e,Jn=(i,e,t,n,s="y")=>(r,a,o,l)=>r.lerpColors(Tn.set(i),An.set(e),Qe(t,n,s==="y"?o:Ed(a*a+l*l))),_d=[];function Xs(i){if(_d[i])return _d[i];let e=new Fs(1,6);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=Ro(e,.001);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n),o=on(s*1.6+i*5+20,a*1.6+r*1.9+20),l=on(s*3.4-r*1.3+40+i,a*3.4+r*2.1+40),c=on(s*8+r*3+60,a*8-r*5+60),u=1-Ms(l*2-1),h=Ms(((r*3.2+o*1.5)%1+1)%1-.5)*2,d=.72+.38*o+.13*u*u+.05*c-.05*Qe(.75,1,h);t.setXYZ(n,s*d,Io(-.3,r*d*.82),a*d)}return e.computeVertexNormals(),_d[i]=Ye(e,(n,s,r,a,o)=>n.lerpColors(Tn.set("#48707f"),An.set("#a9c9c8"),Qe(-.5,.95,o+.5*(on(s*4,a*4+r*3)-.5))),null,E1)}function fi(i,e,t,n=7,s=2){let r=new Di(i.map(h=>new k(...h))),a=i.length*s,o=new Ji(r,a,1,n),l=o.attributes.position,c=new k,u=new k;for(let h=0;h<=a;h++){r.getPointAt(h/a,u);let d=gt(e,t,h/a);for(let f=0;f<=n;f++){let p=h*(n+1)+f;c.fromBufferAttribute(l,p).sub(u).multiplyScalar(d).add(u),l.setXYZ(p,c.x,c.y,c.z)}}return o}function Lo(i,e,t,n=.35,s=8,r=!1){let a=[],o=[],l=[];for(let u=0;u<=s;u++){let h=u/s,d=r?e:e*Kt(Wt*Cd(1,.12+h*.88))**.75*(u===s?0:1),f=i*h*(1-.18*t*h),p=.55*i*h*(1-h)-t*i*.42*h*h;if(a.push(f,p-d*n,-d,f,p,0,f,p-d*n,d),l.push(h,0,h,.5,h,1),u<s){let g=u*3;o.push(g,g+1,g+3,g+3,g+1,g+4,g+1,g+2,g+4,g+4,g+2,g+5)}}let c=new Ht;return c.setAttribute("position",new mt(a,3)),c.setAttribute("uv",new mt(l,2)),c.setIndex(o),c.computeVertexNormals(),c}function ym(i,e,t,n,s,r){let a=Gn(e,t)-.1,o=[Mn(r)*s,n,Kt(r)*s],l=fi([[0,0,0],[o[0]*.15,n*.35,o[2]*.15],[o[0]*.5,n*.7,o[2]*.5],o],.36,.19,9);i.push(ot(Ye(l,(h,d,f)=>{let p=f*2.1%1;h.lerpColors(Tn.set("#9a5b2b"),An.set("#cf8b4a"),Qe(0,.75,p))},null,Ln),Xe(e,a,t)));let c=bs(Lo(3,.86,1.08,.34,10,!0),Oi.palm,(h,d,f,p)=>h.lerpColors(Tn.set("#3aa03a"),An.set("#b9e648"),Qe(.2,2.8,d)),h=>h*.05);for(let h=0;h<13;h++)i.push(ot(c,Xe(e+o[0],a+n,t+o[2],[1,.82,.92][h%3],h/13*Wt*2+r,0,[.02,.4,.75][h%3])));let u=Ye(new Ot(.17,10,8),"#7a4a24");for(let h=0;h<3;h++)i.push(ot(u,Xe(e+o[0]+Mn(h*2.1)*.23,a+n-.2,t+o[2]+Kt(h*2.1)*.23)))}function yd(i,e,t,n,s,r,a,o=.7){let l=bs(Lo(1.1,.26,.6,.3,6,!0),e>0||r[1]==="d"?Oi.leaf:Oi.fern,Jn(r,a,0,.95,"r"),c=>c*.05);for(let c=0;c<s;c++)i.push(ot(l,Xe(e,Gn(e,t)-.03,t,n*(c%2?.8:1),c/s*Wt*2+e,0,o+(c%2?.4:0))))}var Mr=(i,e,t)=>new k(i,e,t);function xu(i,e,t,n,s,r,a){let o=Mr(en(-1,1),en(-1,1),en(-1,1)).cross(t).normalize(),l=e.clone().addScaledVector(t,n),c=e.clone().lerp(l,.5).addScaledVector(o,n*.09);if(i.push([fi([e.toArray(),c.toArray(),l.toArray()],s,s*.8,Io(4,r+3),1),r]),!r){let d=new Ot(s*.98,6,4);d.translate(...l),i.push([d,0]),a.tip&&a.tip(l,t);return}let u=en()<a.split?3:2,h=en(0,Wt);for(let d=0;d<u;d++){let f=t.clone().applyAxisAngle(o,en(.7,1.2)*a.spread).applyAxisAngle(t,h+d/u*Wt*2);f.y+=a.lift,xu(i,l,f.normalize(),n*a.shrink*en(.88,1.1),s*.8*u**-.42,r-1,a)}}function Md(i,e,t,n,s,r,a,o=0){let l=[],c={split:.25,spread:.55,shrink:.8,lift:.16};[[0,1],[.95,.75],[-.95,.75],[.1,.6]].forEach(([u,h],d)=>xu(l,Mr(u*.05,-.1,0),Mr(Kt(u),Mn(u),d===3?.9:en(-.3,.3)).normalize(),.5*h+.07,.13,3,c)),l.forEach(([u])=>i.push(ot(Ye(u,Jn(s,r,.1,1.5),null,[3,.7,o]),Xe(e,Gn(e,t),t,n,a))))}function bd(i,e,t,n,s,r,a,o=0){[[0,1],[.7,.72]].forEach(([l,c])=>i.push(ot(bs(gu(1.7,1.6,.1,4),Oi.fan,Jn(s,r,0,1.5),(u,h)=>h*.03,.9,o),Xe(e+l*.35,Gn(e,t)-.08,t-l*.3,n*c,a+l))))}function C1(i,e,t,n){let s=[],r=bs(Lo(1.15,.56,.35,.1,2,!0).translate(-.55,0,0),Oi.cluster,(o,l,c,u)=>o.lerpColors(Tn.set("#3c9440"),An.set("#a6dc56"),.5+.5*Kt(l*3+u*5)),()=>.035),a=Xe(e,Gn(e,t),t,n);for(let o=0;o<9;o++){let l=o*.7+e,c=en(.7,1.15);s.push([fi([[Mn(l)*c,-.25,Kt(l)*c],[Mn(l)*c*.75,.45,Kt(l)*c*.75],[0,en(.8,1.2),0]],.045,.085,6),2])}xu(s,Mr(0,.75,0),Mr(.12,1,.05).normalize(),.85,.2,4,{split:.35,spread:.72,shrink:.76,lift:.1,tip:(o,l)=>{for(let c=0;c<2;c++)i.push(ot(r,a.clone().multiply(Xe(o.x+l.x*.15,o.y+.12*c,o.z+l.z*.15,en(.8,1.15),en(0,6.28),en(-.5,.5),en(-.4,.4)))))}}),s.forEach(([o])=>i.push(ot(Ye(o,Jn("#6b4a35","#a5805c",0,2.6),null,Ln),a)))}function Mm(i,e,t,n,s,r){let a=[[.15,0],[.2,.3],[.27,.62],[.29,.7],[.25,.74],[.19,.68],[.15,.4],[0,.35]].map(l=>new be(...l)),o=Ye(new ti(a,12),(l,c,u)=>l.lerpColors(Tn.set(s),An.set(r),Ed(c*c)<.2&&u<.67&&u>.33?0:Qe(0,.75,u)),null,mu);[[0,0,1.25,.05],[.42,.12,.95,-.25],[-.36,.2,.8,.3],[.1,.42,.65,.1]].forEach(([l,c,u,h])=>i.push(ot(o,Xe(e+l*n,Gn(e,t)-.05,t+c*n,n*u,0,.12,h))))}function R1(i,e,t,n,s,r){let a=new Ot(1,22,8),o=a.attributes.position;for(let c=0;c<o.count;c++){let u=yr(o.getZ(c),o.getX(c)),h=1+.1*Kt(u*5+e)+.05*Kt(u*9);o.setXYZ(c,o.getX(c)*h,o.getY(c)*.13,o.getZ(c)*h)}a.computeVertexNormals();let l=Ye(a,Jn(s,r,.4,1.05,"r"),null,mu);[[0,.28,0,1],[.55,.5,-.2,.62]].forEach(([c,u,h,d])=>i.push(ot(l,Xe(e+c*n,Gn(e,t)+u*n,t+h*n,n*d,e,.08,.06)))),i.push(ot(Ye(new kn(.2,.34,.6,9),s),Xe(e,Gn(e,t)+.05,t,n)))}function P1(i,e,t,n,s,r){let a=new Ot(1,20,11),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=[o.getX(l),o.getY(l),o.getZ(l)],u=1+.045*Kt(c[0]*9+2*Kt(c[2]*5))*Kt(c[2]*8+c[1]*6);o.setXYZ(l,c[0]*u,Io(-.2,c[1]*u*.72),c[2]*u)}a.computeVertexNormals(),i.push(ot(Ye(a,Jn(s,r,0,.75),null,mu),Xe(e,Gn(e,t),t,n)))}var Sd=(i,e,t,n)=>{let s=Gn(e,t);for(let r=0;r<5;r++)i.push(ot(Ye(new Ot(.09,7,5),n),Xe(e+Mn(r*1.257)*.1,s+.24,t+Kt(r*1.257)*.1,[1,.6,1])));i.push(ot(Ye(new Ot(.07,7,5),"#ffd23f"),Xe(e,s+.27,t)),ot(Ye(new kn(.02,.02,.25,5),"#4a9b34"),Xe(e,s+.11,t)))},hu=(i,e,t,n,s,r,a=2)=>{let o=bs(gu(1.15,.9),Oi.grass,Jn(s,r,-.35,.6),(u,h)=>h*.07),l=Gn(e,t)-.04,c=en(0,6.28);for(let u=0;u<a;u++)i.push(ot(o,Xe(e,l,t,n,c+u/a*Wt)))},Tm=(i,e,t,n,s=.3)=>{let r=new Ot(1,20,8),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=yr(a.getZ(o),a.getX(o)),c=.62+.42*Mn(l*5);a.setXYZ(o,a.getX(o)*c,a.getY(o)*.24,a.getZ(o)*c)}r.computeVertexNormals(),i.push(ot(Ye(r,Jn(n,"#ffe0c2",0,.35),null,mu),Xe(e,Gn(e,t)+.04,t,s,e)))},pu=(i,e,t)=>(n,s,r,a)=>n.lerpColors(Tn.set(i),An.set(e),.5+.5*Kt((s*.3+r)*t+3*on(s*2,a*2)));function I1(i,e,t,n,s){let r=[[0,0],[.3,0],[.36,.2],[.4,.45],[.36,.7],[.3,.9],[.26,.9],[0,.84]].map(a=>new be(...a));i.push(ot(Ye(new ti(r,14),(a,o,l)=>a.set(Ms(l-.22)<.05||Ms(l-.68)<.05?"#5b5f66":"#a4683a"),null,Ln),s?Xe(e,Gn(e,t)+.36*n,t,n,s,0,Wt/2):Xe(e,Gn(e,t)-.03,t,n)))}function L1(i,e,t,n,s){let r=Gn(e,t)+n*.45,a=(o,l,c,u,h,d,f)=>i.push(ot(Ye(new $n(o,l,c),u,null,Ln),Xe(e,r,t,n,s).multiply(Xe(h,d,f))));a(.86,.86,.86,"#b77b45",0,0,0),[-1,1].forEach(o=>{a(.94,.12,.94,"#8c5a30",0,o*.4,0),a(.12,.8,.94,"#8c5a30",o*.41,0,0)})}function Ad(i,e,t,n,s,r,a,o=5){let l=Ye(new kn(.1,.22,1,6).translate(0,.5,0).toNonIndexed(),Jn(r,a,0,1),null,[0,1,1.1]),c=Ye(new Pn(.1,.24,6).translate(0,1.12,0).toNonIndexed(),a,null,[0,1,1.3]);for(let u=0;u<o;u++){let h=Xe(e,t,n,s*(u?en(.45,.8):1),u*1.3+e,u?en(.35,.75):0);i.push(ot(l,h),ot(c,h))}}function D1(i,e,t){let n=Gn(e,t),s=Xe(e,n+.55,t,1,.16,0,.17),r=(h,d)=>i.push(ot(h,s.clone().multiply(d))),a=new Ot(1,40,20,0,Wt*2,Wt/2,Wt/2),o=a.attributes.position;for(let h=0;h<o.count;h++){let d=o.getX(h),f=Ms(d);o.setXYZ(h,d*3.7,o.getY(h)*1.25+1.15+.75*f**3*(d>0?1:.7),o.getZ(h)*1.5*(1-.25*f**4))}a.computeVertexNormals(),r(Ye(a,(h,d,f)=>{let p=f*4.6-Ms(d/3.7)**3*3,g=p-Math.floor(p);h.lerpColors(Tn.set("#5d3a22"),An.set("#a86c3e"),Qe(0,.22,g)*(.75+.25*_r(Math.floor(p),Math.floor(d*.7))))},null,Ln),Xe(0,0,0));let l=new _i(1,30).rotateX(-Wt/2);r(Ye(l,(h,d,f,p)=>h.set(Math.floor(p*7+90)%2?"#8b5a34":"#7a4c2a"),null,Ln),Xe(0,.72,0,[3.2,1,1.32])),r(Ye(new $n(1.5,.85,1.9,6,3,1),pu("#6d4427","#9c6338",22),null,Ln),Xe(-2.4,1.5,0)),r(Ye(new $n(1.75,.14,2.15),"#5d3a22"),Xe(-2.4,1.98,0)),[-.5,.5].forEach(h=>r(Ye(new kn(.2,.2,.06,14).rotateX(Wt/2),"#ffc060",null,[0,0,2.6]),Xe(-2.4+h*.8,1.5,.97))),r(Ye(fi([[0,0,0],[.05,1.5,0],[.15,3.1,0]],.16,.11,8),pu("#6d4427","#9c6338",12),null,Ln),Xe(.5,.7,0)),r(Ye(fi([[-1.5,0,0],[0,.05,0],[1.4,0,0]],.07,.06,7),"#7a4c2a"),Xe(.62,3.25,.05,1,0,0,-.12));let c=new Ni(2.5,1.7,16,10),u=c.attributes.position;for(let h=0;h<u.count;h++){let d=(u.getX(h)+1.25)/2.5,f=(.85-u.getY(h))/1.7;u.setXYZ(h,u.getX(h),f>.9?u.getY(h)+.5*on(d*7,3):u.getY(h),.38*Kt(f*Wt)*(.6+.4*Kt(d*Wt)))}c.computeVertexNormals(),r(Ye(c,(h,d)=>h.set(Math.floor((d+1.25)*2)%2?"#fff4df":"#ff8d6b"),(h,d)=>Io(0,.85-d)*.035,[0,.9,0]),Xe(.62,2.35,.06,1,0,0,-.12)),r(Ye(fi([[0,0,0],[.9,.35,0],[1.7,.8,0]],.12,.05,7),"#7a4c2a"),Xe(3.1,1.75,0))}var N1=[5,0,0],U1=[4,.35,0],wd=(i,e,t)=>{let n=Xs(i).clone(),s=n.attributes.color,r=n.attributes.fx,a=n.attributes.normal,o=n.attributes.position,l=new $e;for(let c=0;c<s.count;c++)l.lerpColors(Tn.set(e),An.set(t),Qe(-.6,.9,a.getY(c)+.6*Kt(o.getY(c)*9))),s.setXYZ(c,l.r,l.g,l.b),r.setX(c,5);return n};function du(i,e,t,n){let s=new kn(1,1,1,30,16).translate(0,.5,0),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=yr(c,o),h=on(l*7+n,3)*.22,d=e*(1.16-.3*l+h)*(.86+.34*on(Mn(u)*1.6+7+n,Kt(u)*1.6+7));r.setXYZ(a,o*d,l*t+(l>.99?.25*on(o*3,c*3):0)-.3,c*d)}s.computeVertexNormals(),i.push(Ye(s,(a,o,l,c,u)=>a.lerpColors(Tn.set("#b5512f"),An.set("#eba266"),Qe(.25,.75,on(l*1.9+n,1))*.8+.2*u),null,N1))}function Td(i,e,t){i.push(Ye(fi([[0,-.1,0],[.02,e*.4,0],[0,e*.8,0]],.17,.06,7),Jn("#6b4630","#8b6243",0,e),null,Ln));for(let n=0;n<5;n++){let s=n/5,r=gt(1.25,.42,s)*e/4.4,a=e*.34,o=new Pn(1,1,18,4,!0).translate(0,.5,0),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c),d=l.getZ(c),f=yr(d,u),p=1+.16*Mn(f*9+n)*(1-h);l.setXYZ(c,u*r*p,h*a-.18*(1-h)**2*Ms(Mn(f*4.5+n)),d*r*p)}o.computeVertexNormals(),i.push(ot(Ye(o,(c,u,h)=>c.lerpColors(Tn.set(t?"#2f7a63":"#1f6b3f"),An.set(t?"#f4fbff":"#6fbb55"),Qe(t?.05:0,a*(t?.5:.95),h)),(c,u)=>(e*.2+u)*.006,U1),Xe(0,e*(.17+s*.62),0,1,n*1.3)))}}function bm(i,e,t,n){let s=[],r=bs(Lo(1.5,.75,.3,.1,2,!0).translate(-.72,0,0),Oi.cluster,(o,l,c,u)=>o.lerpColors(Tn.set(t),An.set(n),.5+.5*Kt(l*3+u*5)),()=>.03),a=Xe(0,0,0,e);s.push([fi([[0,-.2,0],[.05,.7,0],[0,1.4,0]],.34,.22,8),5]),xu(s,Mr(0,1.35,0),Mr(.08,1,.05).normalize(),.95,.21,3,{split:.5,spread:.75,shrink:.8,lift:.1,tip:(o,l)=>{for(let c=0;c<4;c++)i.push(ot(r,a.clone().multiply(Xe(o.x+l.x*.2,o.y+.18*c,o.z+l.z*.2,en(.85,1.25),en(0,6.28),en(-.5,.5),en(-.4,.4)))))}}),s.forEach(([o])=>i.push(ot(Ye(o,Jn("#6b4a35","#a5805c",0,2.6),null,Ln),a)))}function Sm(i,e,t){let n=r=>{let a=r.attributes.position,o=r.attributes.normal;return Ye(r,(l,c,u,h)=>l.lerpColors(Tn.set("#2f7d3c"),An.set("#8ccc58"),.5+.5*Kt(yr(h,c)*9)),null,[0,.35,0])&&Ye(r,(l,c,u,h,d)=>l.lerpColors(Tn.set("#2f7d3c"),An.set("#86c656"),.35+.5*_r(Math.floor((c+h)*14),1)*.6+.2*d),null,[0,.35,0])},s=(r,a)=>{i.push(n(fi(r,a,a*.92,14,4)));let o=r[r.length-1];i.push(ot(n(new Ot(a*.92,14,9)),Xe(...o)))};s([[0,-.2,0],[0,e*.5,0],[0,e,0]],.36),t.forEach(([r,a,o])=>s([[0,a,0],[r*.62,a+.06,.05],[r*.86,a+.4,.05],[r*.88,a+o,.05]],.23));for(let r=0;r<6;r++)i.push(ot(Ye(new Ot(.12,7,5),"#ff5f8f",null,[0,.8,0]),Xe(Mn(r*1.05)*.14,e+.36,Kt(r*1.05)*.14,[1,.7,1])))}function F1(i){let e=new Pn(2.1,2.9,10,8,!0,.42,Wt*2-.84).translate(0,1.45,0),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getY(n)/2.9,r=1-.18*Kt(Wt*s);t.setX(n,t.getX(n)*r),t.setZ(n,t.getZ(n)*r)}e.computeVertexNormals(),i.push(Ye(e,(n,s,r)=>n.set(r>.95&&r<1.3?"#d9483b":r>1.3&&r<1.42?"#ffe3a8":"#f7e6c4"),null,[0,.8,0])),i.push(Ye(fi([[0,0,0],[0,1.6,0],[0,3.4,0]],.07,.06,7),"#8a5a34",null,Ln),ot(Ye(new Pn(.2,.7,3),"#d9483b",()=>.03),Xe(.34,3.2,0,1,0,0,-Wt/2))),i.push(ot(Ye(new _i(1,24).rotateX(-Wt/2),(n,s,r,a)=>n.set(Math.floor(Ed(s*s+a*a)*5)%2?"#c8463c":"#ffd9a0")),Xe(0,.06,1.9,[1.1,1,.75])))}function O1(i){i.push(ot(Ye(new $n(2.6,1.7,2.1,6,4,1),pu("#a9713f","#d9a468",20),null,Ln),Xe(0,1.05,0)),ot(Ye(new $n(3,.2,2.7),"#8c5a30",null,Ln),Xe(0,.12,.1)),ot(Ye(new $n(.72,1.2,.06),"#2fb3a5"),Xe(0,.82,1.06)),ot(Ye(new Ot(.05,8,6),"#ffd23f"),Xe(.24,.8,1.11))),[-.88,.88].forEach(e=>i.push(ot(Ye(new _i(.25,18),"#ffd98a",null,[0,0,1.6]),Xe(e,1.12,1.06)),ot(Ye(new xs(.26,.05,8,20),"#ffffff"),Xe(e,1.12,1.06))));for(let e=0;e<3;e++){let t=new Pn(2.5-e*.62,.95,4,5,!0).rotateY(Wt/4);t.computeVertexNormals(),i.push(ot(Ye(t,(n,s,r,a)=>n.lerpColors(Tn.set("#b98a3e"),An.set("#f2d27c"),_r(Math.floor(s*9+a*9),e)),null,Ln),Xe(0,2.2+e*.48,0,[1,1,.86])))}}function k1(i){let e=[[0,0],[1.9,0],[1.9,.5],[1.5,.6],...[0,1,2,3,4].flatMap(t=>[.001,1.119].map(n=>{let s=1+t*1.12+n;return[1.35-(s-1)*.0714,s]})),[1.4,6.7],[1.4,6.9],[0,6.9]].map(t=>new be(...t));i.push(Ye(new ti(e,28),(t,n,s)=>t.set(s<.62?"#8fa6ad":s<6.61&&Math.floor((s-1)/1.12)%2===0?"#e5493d":"#fffaf0"))),i.push(ot(Ye(new kn(.62,.62,1.2,18,1,!0),"#d8f4ff",null,[0,.9,.15]),Xe(0,7.5,0)),ot(Ye(new Pn(1.1,1,20),"#c8392f"),Xe(0,8.6,0)),ot(Ye(new Ot(.14,10,8),"#ffd23f"),Xe(0,9.2,0)),ot(Ye(new $n(.8,1.35,.1),"#2f6f8f"),Xe(0,1.15,1.4,1,0,-.07)));for(let t=0;t<12;t++)i.push(ot(Ye(new kn(.035,.035,.6,5),"#ffffff"),Xe(Mn(t*Wt/6)*1.3,7.2,Kt(t*Wt/6)*1.3)));i.push(ot(Ye(new xs(1.3,.04,6,32).rotateX(Wt/2),"#ffffff"),Xe(0,7.5,0))),[2.4,4.4].forEach(t=>i.push(ot(Ye(new _i(.2,14),"#ffd98a",null,[0,0,1]),Xe(0,t,1.38-t*.055))))}function B1(i){let e=[0,1,2,3].map(Xs),t=(n,s,r,a,o,l=0)=>i.push(ot(e[o],Xe(n,s,r+6,a,l)));t(-2.7,.3,-4.7,[1.25,2.6,1.1],0),t(2.7,.3,-4.7,[1.25,2.6,1.1],1,2),t(-1.5,2.85,-4.9,[1.35,.95,1],2,1),t(1.5,2.9,-4.9,[1.4,.9,1],3),t(0,3.2,-5,[1.3,.85,1],0,3),t(-4,.2,-6.4,[1.3,2.7,1.3],1),t(4,.2,-6.4,[1.3,2.6,1.3],2),t(-3.8,.2,-8.3,[1.4,3.1,1.3],3),t(3.8,.2,-8.3,[1.4,3,1.3],0),t(-1.9,.3,-9.9,[1.5,3.4,1.1],2),t(1.9,.3,-9.9,[1.5,3.5,1.1],1),t(0,.4,-10.3,[1.5,3.9,1],3),[[-1.5,.3,-8.9,1.2,"#6d4be0","#c9b0ff"],[1.7,.3,-8.8,1.35,"#2f8fe0","#aee9ff"],[-2.4,.1,-7,.75,"#2f8fe0","#aee9ff"],[2.5,.1,-6.9,.8,"#d04bb8","#ffb8ec"],[-3.9,0,-3.2,.9,"#6d4be0","#c9b0ff"],[4,0,-3.2,.85,"#2f8fe0","#aee9ff"]].forEach(([n,s,r,...a])=>Ad(i,n,s,r+6,...a));for(let n=0;n<17;n++){let s=-3.4+n*.42,r=Ms(s)>1.7?en(1.3,2.3):en(.55,1);i.push(ot(bs(gu(.95,r,.05,5).translate(0,-r,0),Oi.vine,Jn("#2f8f6a","#a9e07a",-r,0),(a,o)=>-o*.05),Xe(s,3.65-.05*s*s+en(-.1,.1),2.38-.04*s*s-n%2*.16,1,en(-.4,.4))))}}function wm(i,e,t){let n="#1c7f52",s="#b7dc4e";for(let r=0;r<t;r++){let a=r/t*Wt*2,o=e*en(.7,1.05),l=en(.3,.6),c=fi([[0,0,0],[.12,o*.35,0],[-.05,o*.7,0],[l,o,0]],.09,.03,5);c.scale(1.7,1,.5),i.push(ot(Ye(c,Jn(n,s,0,e),(u,h)=>h*.045,[0,.8,0]),Xe(Mn(a)*.25,0,Kt(a)*.25,1,a)));for(let u=1;u<7;u++){let h=u/7;i.push(ot(bs(Lo(.62,.15,.4,.2,3,!0),Oi.leaf,Jn(n,s,-.2,.7,"r"),d=>.045*h*o+d*.05),Xe(Mn(a)*(.25+l*h*h),o*h,Kt(a)*(.25-l*h*h),1,u*2.4+a,0,.5)))}}}function z1(i){i.push(Ye(fi([[0,-.1,0],[.02,.8,0],[0,1.7,0]],.09,.08,7),pu("#7a4c2a","#a8743f",14),null,Ln)),[[1.35,.25,"#f2b84b"],[.95,-.3,"#4fb6d8"]].forEach(([e,t,n],s)=>{let r=new gs;[[-.6,-.17],[.45,-.17],[.72,0],[.45,.17],[-.6,.17]].forEach(([a,o],l)=>l?r.lineTo(a,o):r.moveTo(a,o)),i.push(ot(Ye(new Us(r,{depth:.08,bevelEnabled:!1}),n,null,Ln),Xe(0,e,.06,s?[-1,1,1]:1,t)))})}function G1(i){i.push(Ye(fi([[0,-.1,0],[0,1.2,0],[.1,2,0],[.5,2.1,0]],.08,.05,7),"#7a4c2a",null,Ln),ot(Ye(new Ot(.17,12,9),"#ffc060",null,[0,0,2.2]),Xe(.5,1.78,0,[1,1.25,1])),ot(Ye(new Pn(.2,.14,10),"#4a3b34"),Xe(.5,2.03,0)))}var $s={palmA:{d:80,r:.6,make:i=>ym(i,0,0,4.4,1.2,.3)},palmB:{d:80,r:.55,make:i=>ym(i,0,0,3.3,.9,2.5)},treeA:{d:80,r:.7,make:i=>bm(i,1.25,"#3c9440","#a6dc56")},treeB:{d:80,r:.7,make:i=>bm(i,1,"#d8574a","#ffc06a")},mangrove:{d:70,r:.9,make:i=>C1(i,0,0,1)},pineA:{d:90,r:.55,make:i=>Td(i,4.6)},pineB:{d:90,r:.5,make:i=>Td(i,3.4)},pineS:{d:90,r:.5,make:i=>Td(i,3.8,!0)},rock0:{d:75,r:.95,make:i=>i.push(Xs(0))},rock1:{d:75,r:.95,make:i=>i.push(Xs(1))},rock2:{d:75,r:.95,make:i=>i.push(Xs(2))},rock3:{d:75,r:.95,make:i=>i.push(Xs(3))},red0:{d:80,r:.95,make:i=>i.push(wd(0,"#a34a2c","#e79a62"))},red1:{d:80,r:.95,make:i=>i.push(wd(2,"#a34a2c","#e79a62"))},mesaA:{d:200,r:2.5,make:i=>du(i,2.3,5.2,1)},mesaB:{d:200,r:1.9,make:i=>du(i,1.7,3.6,5)},arch:{d:200,r:0,make:i=>{let e=[];du(e,1.3,4.6,2),du(e,1.5,4.9,8),i.push(ot(e[0],Xe(-3,0,0)),ot(e[1],Xe(3,0,0)));let t=wd(1,"#b5512f","#eba266");[[-1.9,4.5,1.9],[0,5,1.9],[1.9,4.7,2]].forEach(([n,s,r],a)=>i.push(ot(t,Xe(n,s,0,[r,.9,1.3],a*Wt))))}},cactusA:{d:70,r:.55,make:i=>Sm(i,2.9,[[1,1,1.1],[-1,1.4,.9]])},cactusB:{d:70,r:.5,make:i=>Sm(i,1.7,[[1,.7,.6]])},dry:{d:34,r:0,make:i=>hu(i,0,0,1,"#b98b3e","#f3d987",3)},tuft:{d:34,r:0,make:i=>hu(i,0,0,1,"#58ab36","#c9ec5e",3)},short:{d:26,r:0,make:i=>hu(i,0,0,1,"#5fae38","#a9da55",2)},alpine:{d:28,r:0,make:i=>hu(i,0,0,1,"#4f9a5a","#bfe08a",2)},fern:{d:45,r:0,make:i=>yd(i,0,0,1.1,9,"#3f9f2e","#c3ea4c")},red:{d:45,r:0,make:i=>yd(i,0,0,1,8,"#d8344a","#ff9a76",.8)},agave:{d:45,r:0,make:i=>yd(i,0,0,.8,11,"#3f8f78","#a9e0b0",.95)},flowA:{d:30,r:0,make:i=>Sd(i,0,0,"#ffffff")},flowB:{d:30,r:0,make:i=>Sd(i,0,0,"#ff9ec4")},flowC:{d:30,r:0,make:i=>Sd(i,0,0,"#c9a6ff")},seagrass:{d:34,r:0,make:i=>{let e=bs(gu(1,1.15,.1,5),Oi.sea,Jn("#178a5a","#8fe07a",0,1.1),(t,n)=>n*.1);for(let t=0;t<3;t++)i.push(ot(e,Xe(en(-.1,.1),-.12,en(-.1,.1),en(.85,1.1),t*1.05)))}},kelpA:{d:50,r:.45,make:i=>wm(i,5,5)},kelpB:{d:50,r:.45,make:i=>wm(i,3.2,5)},corA:{d:50,r:.7,make:i=>Md(i,0,0,1.2,"#d9434a","#ff8f7a",.4,.12)},corB:{d:50,r:.7,make:i=>Md(i,0,0,1.1,"#8a58d6","#d9b6ff",1.4,.35)},corC:{d:50,r:.7,make:i=>Md(i,0,0,1,"#e0527f","#ffa3bd",2.2,.12)},tube:{d:50,r:.6,make:i=>{Mm(i,0,0,1,"#e08a1e","#ffd05a")}},tubeB:{d:50,r:.6,make:i=>{Mm(i,0,0,1,"#c94fb0","#ffa8e2")}},table:{d:50,r:.8,make:i=>R1(i,0,0,1,"#1f9c97","#7fe6d0")},brain:{d:50,r:.7,make:i=>P1(i,0,0,.8,"#c77a1d","#ffd98a")},fanA:{d:50,r:0,make:i=>bd(i,0,0,1.1,"#b8327a","#ff8fc0",.2)},fanB:{d:50,r:0,make:i=>bd(i,0,0,1.1,"#5b45d8","#8fe6ff",-.2,.4)},fanC:{d:50,r:0,make:i=>bd(i,0,0,1,"#c9561c","#ffb85a",0)},crysA:{d:60,r:.5,make:i=>Ad(i,0,-.1,0,1.2,"#6d4be0","#c9b0ff")},crysB:{d:60,r:.5,make:i=>Ad(i,0,-.1,0,1.2,"#2f8fe0","#aee9ff")},star:{d:28,r:0,make:i=>Tm(i,0,0,"#ff7d4d",.36)},barrel:{d:45,r:.5,make:i=>I1(i,0,0,1.05)},crate:{d:45,r:.6,make:i=>L1(i,0,0,1,.4)},ship:{d:70,r:0,make:i=>D1(i,0,0)},tent:{d:90,r:2,make:F1},hut:{d:90,r:1.7,make:O1},tower:{d:260,r:1.9,make:k1},cave:{d:60,r:0,make:B1},sign:{d:45,r:.25,make:z1},lantern:{d:45,r:.2,make:G1}};function Am(i){fu=7;let e=[];$s[i].make(e);let t=n=>{let s=e.filter(c=>!!c.userData.cut===n);if(!s.length)return null;let r=ys(s),a=r.attributes.position,o=r.attributes.normal,l=r.attributes.fx;for(let c=0;c<a.count;c++)l.setW(c,gt(n?.72:.6,1,Qe(-.1,n?.5:.8,a.getY(c)))*(o.getY(c)<-.2?.78:1));return r};return[t(!1),t(!0)]}function Em(){let i=[[0,0],[.2,0],[.34,.2],[.38,.42],[.28,.68],[.15,.78],[.15,.88],[.22,.94],[.14,.94],[0,.9]].map(t=>new be(...t)),e=new nt(Ye(new ti(i,24).translate(0,-.45,0),(t,n,s)=>t.set(s>-.1&&s<.02?"#35c9e0":s>.36?"#7a3f22":"#d9793f")),new pn({vertexColors:!0,shininess:40,specular:"#664433",side:sn}));return e.castShadow=!0,e}function Cm(){let i=[];for(let n=0;n<2;n++)for(let s=0;s<6;s++)i.push(ot(Ye(new Ot(.24,12,8),(r,a)=>r.lerpColors(Tn.set(n?"#ffb3e0":"#c05be0"),An.set("#ffffff"),Qe(.1,-.24,a)*.6),null,[0,1,.25]),Xe(Mn(s*1.047+n*.5)*(.34-n*.12),n*.08,Kt(s*1.047+n*.5)*(.34-n*.12),[1,.36,.62],-(s*1.047+n*.5),0,.5)));i.push(ot(Ye(new Ot(.15,14,10),"#ffd23f",null,[0,0,.6]),Xe(0,.16,0)));let e=new nt(ys(i),new pn({vertexColors:!0,shininess:30,emissive:"#3a1030"}));e.rotation.x=.9,e.castShadow=!0;let t=new Et;return t.add(e),t}function Rm(i){let e=[];Tm(e,0,0,i,.55);let t=new nt(e[0],new pn({vertexColors:!0,shininess:40,emissive:"#402010"}));t.rotation.x=Wt/2-.2,t.castShadow=!0;let n=new Et;return n.add(t),n}function Pm(i){let e=new Et,t=new gs;t.moveTo(-1.25,0),t.lineTo(-1.25,1.1),t.quadraticCurveTo(-1.25,1.75,-.6,1.8),t.lineTo(.6,1.8),t.quadraticCurveTo(1.25,1.75,1.25,1.1),t.lineTo(1.25,0);let n=new nt(new Us(t,{depth:.5,bevelSize:.08,bevelThickness:.08,bevelSegments:3}),br("#e8dcc4",{shininess:12})),s=[];n.position.z=-.25,n.castShadow=n.receiveShadow=!0,e.add(n);for(let r=0;r<3;r++){let a=new nt(new xs(.25,.06,10,26),Rd()),o=new nt(new kn(.2,.2,.1,24).rotateX(Wt/2),new pn({color:"#39406f",shininess:80}));a.position.set((r-1)*.74,.95,.36),o.position.copy(a.position),e.add(a,o),s.push(o)}return{g:e,locks:s,color:i}}function Im(i,e){let t=new Et,n=new nt(new Ot(i+.17,32,24),new fn({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2),s=smoothstep(.93,.99,dot(reflect(-v,n),normalize(vec3(-.45,.75,.5))));gl_FragColor=vec4(mix(vec3(.62,.9,1.),vec3(1.),s),.08+.6*f+.85*s);
#include <colorspace_fragment>
}`})),s=new nt(new xs(i*.72,.09,12,36).rotateX(Wt/2),Rd());return n.position.y=e,n.renderOrder=5,s.position.y=e-i*.86,t.add(n,s),[-1,1].forEach(r=>{let a=new nt(new Za(.13,.4,6,14),br("#ffb02e"));a.position.set(r*.16,e-i-.12,-.42),a.castShadow=!0,t.add(a)}),t}var Sr=i=>{i.removeFromParent(),i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.userData.free&&e.userData.free.dispose(),[].concat(e.material||[]).forEach(t=>{t.map&&!t.userData.keep&&t.map.dispose(),t.dispose()})})};function Lm(i){let e=n=>{let s=[],r=[];for(let c=0;c<=6;c++)for(let u=0;u<=42;u++){let h=c/6,d=gt(-1.25,1.25,u/42),f=Mn(u/42*Wt*2*7),p=h*(.62+.03*f*h)*(1-.08*(d/1.25)**2);if(s.push(Kt(d)*p,Mn(d)*p-.25,n*(.2*Kt(Wt*Cd(1,h*.93+.07))*(1-.55*(d/1.25)**2)+.022*f*Kt(Wt*h))),c<6&&u<42){let g=c*43+u,m=g+42+1;n>0?r.push(g,g+1,m,m,g+1,m+1):r.push(g,m,g+1,m,m+1,g+1)}}let l=new Ht;return l.setAttribute("position",new mt(s,3)),l.setIndex(r),l.computeVertexNormals(),Ye(l,(c,u,h)=>{let d=Math.hypot(u,h+.25);c.lerpColors(Tn.set(i),An.set("#fff6ea"),.5+.42*Kt(d*22)*Qe(.1,.3,d)-.15)})},t=n=>ot(Ye(new Ot(.12,9,7),i),Xe(n*.13,-.24,0,[1.1,.6,.55]));return ys([e(1),e(-1),t(1),t(-1)])}function Dm(i){let e=Ye(new Ot(.3,14,10),(n,s,r,a)=>n.set(Ms(a-.12)<.07?"#ffffff":i)),t=Ye(new Pn(.2,.3,8),i);return ys([ot(e,Xe(0,0,0,[.5,.75,1.25])),ot(t,Xe(0,0,-.44,[.35,1,1],0,Wt/2))])}var br=(i,e)=>ya(new pn({color:i,shininess:50,specular:"#555555",...e}),.5);function Nm(i){let e=new Et,t=new Et,n=i?"#ff9ec0":"#8f7bff",s=u=>{let h=new Ot(1,40,10,0,Wt*2,0,Wt/2),d=h.attributes.position;for(let f=0;f<d.count;f++){let p=yr(d.getZ(f),d.getX(f)),g=1+.07*Mn(p*12);d.setXYZ(f,d.getX(f)*g*1.15,d.getY(f)*.46*u,d.getZ(f)*g*.85)}return u<0&&h.index.array.reverse(),h.computeVertexNormals(),Ye(h,(f,p,g,m)=>f.lerpColors(Tn.set(n),An.set("#fff1e6"),.25+.5*(.5+.5*Mn(yr(m,p)*12))))},r=new pn({vertexColors:!0,side:sn,shininess:50,specular:"#555555"}),a=new nt(s(-1),r),o=new nt(s(1),r);a.position.y=.44,o.position.z=.8,t.position.set(0,.46,-.8),t.add(o),e.add(a,t);let l=new nt(new Ot(1,24,12),br("#ffd9e2"));l.scale.set(.98,.1,.7),l.position.y=.42,e.add(l);let c=i?new nt(new Ot(.3,28,20),new pn({color:"#fff8f2",emissive:"#ffd9f0",emissiveIntensity:.9,shininess:120,specular:"#ffffff"})):new nt(new kn(.11,.11,.7,14).rotateZ(Wt/2),br("#ffe9b5"));return c.position.set(0,.68,.05),e.add(c),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),{g:e,lid:t,gem:c}}var Rd=()=>br("#ffc531",{emissive:"#ff9a10",emissiveIntensity:.42,shininess:90,specular:"#fff0b0"});function Um(){let i=new Et,e=new nt(new $n(3.3,3.3,.4),br("#7c86c8",{shininess:10})),t=new nt(new xs(.95,.09,10,36),Rd());e.position.y=1.5,t.position.set(0,1.7,.22),e.castShadow=!0,i.add(e,t);let n=[-1,1].map(s=>{let r=br("#39406f",{emissive:"#000000"}),a=new nt(new Ot(.3,20,14),r);return a.scale.z=.45,a.position.set(s*.45,1.7,.24),i.add(a),r});return{g:i,locks:n}}var{sin:Tr,cos:Pd,PI:Rw,sqrt:Pw,hypot:yi,min:Ys,max:ki,abs:Do,floor:ri,exp:V1,log:H1}=Math,qt=80,rn=.5,Ze=qt*2/rn+1,vn=-.12,Id=.62,ai={lumo:"isle",tito:"desert",nahla:"mount",meti:"sea"},yu={isle:"lumo",desert:"tito",mount:"nahla",sea:"meti"},No=["isle","desert","mount","sea"],vu=11,Vn=(i=0,e=1)=>(vu=vu*16807%2147483647,i+(e-i)*(vu/2147483647)),Fm=[-6,-52],Om=[46,-9],Ar=[55,-17],W1=[-31,-30],q1=[[0,0,24],[46,-9,28],[-6,-48,29],[-27,11,13],[24,-28,17],[-25,-24,15],[30,8,13]];function X1(i,e){let t=0;for(let[n,s,r]of q1)t+=V1((r-yi(i-n,e-s))/4);return 4*H1(t)+(on(i*.09+5,e*.09+5)-.5)*6+(on(i*.31,e*.31)-.5)*1.6}var Uo=(i,e)=>Qe(1.1,.86,yi(i-Om[0],e-Om[1])/28+(on(i*.12,e*.12+9)-.5)*.25),Mu=(i,e)=>Qe(36,10,yi(i-Fm[0],(e-Fm[1])*1.05)+(on(i*.1+3,e*.1)-.5)*7);function $1(i,e){let t=X1(i,e),n=Qe(-1.5,7,t),s=Qe(1,-21,t),r=Uo(i,e),a=Mu(i,e),o=gt(-.32,.72,n)-9*s+(on(i*.13+30,e*.13)-.5)*2.2*Qe(-6,-20,t);o+=(on(i*.16,e*.16)-.4)*1.1*Qe(3,10,t)*(1-r)*(1-a);let l=1-Do(on(i*.085+e*.05+40,e*.13-i*.03)*2-1);if(o+=r*Qe(3,12,t)*(l**1.6*3.1-.3),a>0){let c=a*5,u=ri(c),h=(u+Qe(.25,.95,c-u))/5;o+=gt(a,h,.55)*14.5*Qe(1,9,t)+(on(i*.3,e*.3+60)-.5)*1.3*a*(1-Qe(.9,1,a))}for(let[[c,u],h,d]of[[Ar,5.2,1.5],[W1,7,1.7]]){let f=yi(i-c,(e-u)*1.25);f<h+5&&(o=gt(o,f<h?-.25-d*Qe(h,h*.4,f):.42,Qe(h+5,h+.6,f)))}return o}var at={start:[0,6],npc:{lumo:[6,11],tito:[36,-4],nahla:[-11,-25],meti:[-2,45]},things:{lumo:[[-13,15],[18,9],[-4,19]],tito:[[45,6],[62,-3],[41,-23]],nahla:[[-23,-37],[7,-39],[-15,-44]],meti:[[-19,44],[12,40],[6,61]]},gate:{lumo:[-26,16.5],tito:[52,-9],nahla:[-6,-49.5],meti:[20,57]},mark:{lumo:[-29,10],tito:[55,-22.6],nahla:[-6,-54],meti:[20,49]}},km=[[...at.start,3],...["lumo","tito","nahla","meti"].flatMap(i=>[[...at.npc[i],3],[...at.gate[i],3.2],...at.things[i].map(e=>[...e,1.8])]),[...at.mark.lumo,3.4],[20,47,8],[-27,53,6],[33,-9,3],[2,14.5,3]],Y1=[[[0,6],[6,11]],[[0,6],[12,2],[24,-2],[36,-4]],[[36,-4],[45,-6],[52,-9]],[[0,6],[-4,-8],[-9,-17],[-11,-25]],[[-11,-25],[-17,-33],[-8,-38],[-12,-44],[-6,-49.5]],[[0,6],[-13,11],[-26,16.5]],[[6,11],[3,19]]],Z1=(i,e,t,n)=>{let s=n[0]-t[0],r=n[1]-t[1],a=Ys(1,ki(0,((i-t[0])*s+(e-t[1])*r)/(s*s+r*r)));return yi(i-t[0]-s*a,e-t[1]-r*a)},_u=(i,e)=>{let t=99,n=i+Tr(e*.45)*.7,s=e+Tr(i*.4)*.7;for(let r of Y1)for(let a=1;a<r.length;a++)t=Ys(t,Z1(n,s,r[a-1],r[a]));return t},si=null,Mi=i=>(i+qt)/rn;function tn(i,e){let t=Ys(Ze-1.001,ki(0,Mi(i))),n=Ys(Ze-1.001,ki(0,Mi(e))),s=ri(t),r=ri(n),a=t-s,o=n-r,l=si.H,c=r*Ze+s;return a+o<=1?l[c]+(l[c+1]-l[c])*a+(l[c+Ze]-l[c])*o:l[c+Ze+1]+(l[c+Ze]-l[c+Ze+1])*(1-a)+(l[c+1]-l[c+Ze+1])*(1-o)}var Fo=(i,e)=>Do(i)<77&&e>-76&&(tn(i,e)>-.42?e<75&&!(e<12&&tn(i,e)<-.3):e>14&&e<72&&Do(i)<50);function bi(i,e){return tn(i,e)<-1.1&&e>14?"sea":Uo(i,e)>.5?"desert":e<-20?"mount":"isle"}function Bi(){if(si)return si;let i=new Float32Array(Ze*Ze);si={H:i},vu=11;for(let _=0;_<Ze;_++)for(let E=0;E<Ze;E++)i[_*Ze+E]=$1(E*rn-qt,_*rn-qt);let e=km.map(([_,E,S])=>[_,E,S,tn(_,E)]);for(let[_,E,S,N]of e){let O=S*1.9;for(let D=ki(0,ri(Mi(E-O)));D<=Ys(Ze-1,Mi(E+O));D++)for(let W=ki(0,ri(Mi(_-O)));W<=Ys(Ze-1,Mi(_+O));W++){let Y=yi(W*rn-qt-_,D*rn-qt-E),z=D*Ze+W;i[z]=gt(i[z],N,Qe(O,S,Y))}}let t=[],n=[],s=[...km.map(([_,E,S])=>[_,E,S*.95])],r=new Map,a=(_,E)=>ri(_/3)*1e3+ri(E/3),o=(_,E,S,N=1,O=Vn(0,6.28),D={})=>{let W=tn(E,S)+(D.y||0),Y=Array.isArray(N)?ki(N[0],N[2]):N;t.push({n:_,x:E,y:W,z:S,s:N,ry:O,t:D.t||Vn(.86,1.1)});let z=D.r===void 0?$s[_].r*Y:D.r;z&&n.push([E,S,z]);let V=a(E,S);r.set(V,[...r.get(V)||[],[E,S,ki(z,.25)]])},l=(_,E,S)=>{for(let N=-1;N<2;N++)for(let O=-1;O<2;O++)for(let D of r.get(a(_+N*3,E+O*3))||[])if(yi(D[0]-_,D[1]-E)<D[2]+S)return!0;return!1},c=(_,E,S)=>s.some(N=>yi(N[0]-_,N[1]-E)<N[2]+S),u=[...Object.values(at.npc),...Object.values(at.gate),...Object.values(at.things).flat()],h=/^(palm|tree|pine|mangrove|kelp|cactusA|mesa)/,d=(_,E,S)=>h.test(_)&&u.some(N=>S>N[1]&&S<N[1]+6.5&&Do(E-N[0])<2.6),f=(_,E,[S,N,O,D],W,Y,z,V=.6,$=!0)=>{for(let Z=0,te=0;Z<_&&te<_*12;te++){let ve=Vn(S,N),ge=Vn(O,D);if(!W(ve,ge,tn(ve,ge))||$&&(c(ve,ge,V)||_u(ve,ge)<1.2+V)||$&&l(ve,ge,V))continue;let Je=E[ri(Vn(0,E.length))];d(Je,ve,ge)||(Z++,o(Je,ve,ge,Vn(Y,z)))}},p=Uo,g=Mu,m=(_,E,S)=>S>.35&&p(_,E)<.25,x=[-42,34,-22,26],y=[18,76,-40,22],T=[-40,26,-78,-16],b=[-52,52,20,74],w=(_,E,S)=>S<-2;o("tower",...at.mark.lumo,1,0),o("hut",-7,7.5,1,.25),o("sign",2.6,3.4,1,.1),o("sign",30,-5.2,1,.1),o("sign",-8,-22.5,1,-.2),o("lantern",-3.6,9.6),o("lantern",9,13.2,1,2.4),o("barrel",-9.6,8.8),o("crate",-9.4,10.2),o("tent",33,-9.5,1.15,.25),o("crate",36.2,-9.5),o("barrel",30.2,-8.6,.9),o("lantern",36.6,-7.4),o("arch",58,-31,1.25,.2,{y:-.2}),[[-3.75,1.9],[3.75,2.1]].forEach(([_,E])=>n.push([58+_*Pd(.2),-31-_*Tr(.2),E])),[[70,-20,1.5,"mesaA"],[66,-33,1.3,"mesaB"],[72,-4,1.2,"mesaB"],[47,-33,1.25,"mesaA"],[70,8,1,"mesaB"],[30,-21,1,"mesaB"]].forEach(([_,E,S,N])=>o(N,_,E,S)),[[0,0,1.5,1.7],[-2.3,.6,1.2,1.1],[2.2,.5,1.3,1.2]].forEach(([_,E,S,N],O)=>o("red"+O%2,at.mark.tito[0]+_,at.mark.tito[1]+E,[S,N,S*.9]));for(let _=0;_<9;_++){let E=_/9*6.28+.4;Tr(E)>.75||o(_%3?"palmA":"palmB",Ar[0]+Pd(E)*Vn(7,8.4),Ar[1]+Tr(E)*Vn(5.8,6.8),Vn(.8,1.05))}for(let _=0;_<16;_++){let E=_*.39;o(_%3?"fern":"red",Ar[0]+Pd(E)*6.2,Ar[1]+Tr(E)*5,Vn(.5,.85))}o("cave",at.mark.meti[0],at.mark.meti[1]-1.5,1,0);let M=[at.mark.meti[0],at.mark.meti[1]-7.5+6];[[-2.7,-4.6,1.25],[2.7,-4.6,1.25],[-3.8,-6.3,1.2],[3.8,-6.3,1.2],[-3.7,-8.1,1.3],[3.7,-8.1,1.3],[-1.9,-9.6,1.2],[1.9,-9.6,1.2],[0,-8.6,1.3]].forEach(([_,E,S])=>n.push([M[0]+_,M[1]+6+E,S])),o("ship",-27,51,1.5,.35);for(let _=-2;_<=2;_++)n.push([-27+_*2.1,51-_*.75,2.2]);o("barrel",-21,54.5,1.1),o("crate",-22.6,56,1.1),o("crate",-31,56.5,.9),f(34,["palmA","palmB"],x,(_,E,S)=>m(_,E,S)&&E>2,.8,1.1,1.4),f(34,["treeA","treeA","treeB"],x,(_,E,S)=>m(_,E,S)&&E<6&&yi(_,E-4)>7,.8,1.25,1.6),f(9,["mangrove"],[-42,24,8,32],(_,E,S)=>S<.15&&S>-.4,.8,1.1,1.2),f(30,["rock0","rock1","rock2","rock3"],x,(_,E,S)=>S>0,.5,1.2,.8),f(46,["fern","red","fern"],x,m,.6,1.1,.4),f(80,["flowA","flowB","flowC"],x,m,.9,1.3,.1),f(16,["star"],[-42,40,8,30],(_,E,S)=>S>-.3&&S<.3,.8,1.2,.2,!1),f(520,["tuft"],x,m,.5,.85,0,!1),f(2300,["short"],x,(_,E,S)=>m(_,E,S)&&on(_*.5,E*.5)>.34&&_u(_,E)>1.1,.25,.45,0,!1),f(40,["cactusA","cactusB","cactusB"],y,(_,E,S)=>p(_,E)>.6&&S>.6,.8,1.25,1.4),f(34,["red0","red1"],y,(_,E,S)=>p(_,E)>.5&&S>.3,.5,1.7,1),f(260,["dry","dry","agave"],y,(_,E,S)=>p(_,E)>.45&&S>.3,.5,.95,0,!1),f(120,["pineA","pineB","pineA"],T,(_,E,S)=>S>.7&&S<9&&p(_,E)<.1,.8,1.3,1.2),f(34,["pineS"],T,(_,E,S)=>S>=8&&S<13.4,.7,1.1,1.2),f(70,["rock0","rock1","rock2","rock3"],T,(_,E,S)=>S>.5,.6,1.9,.9),f(60,["flowA","flowB","flowC"],T,(_,E,S)=>S>.6&&S<8,.9,1.4,.1),f(1300,["alpine"],T,(_,E,S)=>S>.5&&S<8.6&&_u(_,E)>1.1,.35,.8,0,!1),f(44,["kelpA","kelpB","kelpA"],b,(_,E,S)=>S<-5&&on(_*.09+2,E*.09)>.42,.8,1.25,1.3),f(100,["corA","corB","corC","tube","tubeB","table","brain"],b,(_,E,S)=>w(_,E,S),.7,1.5,.8),f(70,["fanA","fanB","fanC"],b,w,.7,1.4,.4),f(22,["crysA","crysB"],b,(_,E,S)=>S<-7,.6,1.3,1),f(60,["rock0","rock1","rock2","rock3"],b,w,.6,2.1,1),f(420,["seagrass"],b,(_,E,S)=>S<-.8&&on(_*.12,E*.12+7)>.45,.7,1.3,0,!1),f(26,["star"],b,w,.9,1.6,.2,!1);for(let _=0;_<60;_++){let E=_/59,S=gt(-53,53,E),N=74-1.5*Do(Tr(_*2.1));o("rock"+_%4,S,N,[Vn(2,3),Vn(2.2,4.4),Vn(1.8,2.6)],void 0,{r:0})}for(let _=0;_<22;_++)[-52.5,52.5].forEach(E=>{let S=30+_*2;tn(E,S)<-1&&o("rock"+_%4,E,S,[Vn(1.8,2.6),Vn(2.2,4),Vn(2,3)],void 0,{r:0})});Object.assign(si,{items:t,blocks:n,walk:new Uint8Array(Ze*Ze)}),Ld([]);let v=_=>{let E=_,S=1e9;for(let N=-12;N<=12;N++)for(let O=-12;O<=12;O++){let D=Math.round(_[0]*2)/2+O*rn,W=Math.round(_[1]*2)/2+N*rn,Y=yi(D-_[0],W-_[1]);Y<S&&Oo(D,W)&&(S=Y,E=[D,W])}return E};at.start=v(at.start);for(let _ in at.npc)at.npc[_]=v(at.npc[_]),at.things[_]=at.things[_].map(v),at.gate[_]=v(at.gate[_]);return si}function Ld(i){let e=si.walk;for(let t=0;t<Ze;t++)for(let n=0;n<Ze;n++)e[t*Ze+n]=Fo(n*rn-qt,t*rn-qt)?1:0;si.near=new Map;for(let t of[...si.blocks,...i]){let[n,s,r]=t,a=r+Id+.04;for(let o=ki(0,Math.ceil(Mi(s-a)));o<=Ys(Ze-1,Mi(s+a));o++)for(let l=ki(0,Math.ceil(Mi(n-a)));l<=Ys(Ze-1,Mi(n+a));l++)yi(l*rn-qt-n,o*rn-qt-s)<a&&(e[o*Ze+l]=0);for(let o=ri((n-a)/4);o<=ri((n+a)/4);o++)for(let l=ri((s-a)/4);l<=ri((s+a)/4);l++){let c=o*1e3+l;si.near.has(c)||si.near.set(c,[]),si.near.get(c).push(t)}}}var Oo=(i,e)=>{let t=Math.round(Mi(i)),n=Math.round(Mi(e));return t>=0&&n>=0&&t<Ze&&n<Ze&&si.walk[n*Ze+t]===1},zm=(i,e)=>si.near.get(ri(i/4)*1e3+ri(e/4))||[];var Gm=(i,e)=>{let t=Uo(i,e);return[t,Qe(.06,.3,Mu(i,e))*(1-t)]},Bm=[247,219,163],J1=[240,188,112],K1=[206,214,190],j1=[150,178,186],Q1=[226,190,132],eM=[116,188,64],tM=[104,170,98],nM=[134,148,156],iM=[198,104,62],wr=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);function Vm(i,e,t,n){let s=Uo(i,e),r=Mu(i,e),a=t>.1&&t<10.5?Qe(1.25,.7,_u(i,e))*Qe(10.2,8.4,t):0,o=on(i*.4,e*.4),l=Qe(9.5,7.5,yi(i-Ar[0],(e-Ar[1])*1.2))*Qe(.15,.35,t);return[wr(wr(wr(Bm,J1,s),t<-1?wr(K1,j1,Qe(-3,-9,t)):Bm,t<-1?Qe(-.8,-2.5,t):0),Q1,a),wr(wr(eM,tM,Qe(.1,.5,r)),[150,206,84],o*.5),wr(nM,iM,s),ki(Qe(.3,.52,t+(o-.5)*.25)*Qe(.5,.25,s),l)*(1-a),ki(Qe(.86,.72,n),0)*(t>-1?1-a*.7:.6),Qe(8.6,10.6,t+(o-.5)*2)*(1-a*.55)]}var{max:Ma,min:Hm,hypot:Dd,atan2:Dw}=Math,bu=uo.toHalfFloat;function Wm(i,e,t,n,s,r=192){let a=new Uint16Array(r*r*4),o=(u,h)=>e-i(u,h),l=n.filter(([u,h])=>o(u,h)>-.25&&o(u,h)<1.6);for(let u=0;u<r;u++)for(let h=0;h<r;h++){let d=((h+.5)/r*2-1)*t,f=((u+.5)/r*2-1)*t,p=.45,g=o(d,f),m=o(d+p,f)-o(d-p,f),x=o(d,f+p)-o(d,f-p),y=Dd(m,x)||1,T=1/(1+Ma(0,g)*1.3),b=-x/y*.75*T+.38*Math.sin(f*.3+s),w=m/y*.75*T+.38*Math.cos(d*.27+s),M=1;for(let[E,S,N]of l){if(Math.abs(E-d)>5||Math.abs(S-f)>5)continue;let O=d-E,D=f-S,W=Dd(O,D),Y=Math.exp(-(((W-N)/.9)**2));b+=-D/(W||1)*Y*.7,w+=O/(W||1)*Y*.7,M=Hm(M,Ma(0,(W-N*.8)/.8))}let v=Ma(1,Dd(b,w)),_=(u*r+h)*4;a[_]=bu(b/v),a[_+1]=bu(w/v),a[_+2]=bu(Ma(-1,Hm(4,g))),a[_+3]=bu(M)}let c=new Zi(a,r,r,di,Bn);return c.minFilter=c.magFilter=xn,c.needsUpdate=!0,c}function qm({time:i,flow:e,reach:t,air:n,mirror:s,hero:r}){return new fn({transparent:!0,depthWrite:!1,side:sn,uniforms:{uHero:r,uT:i,uF:{value:e},uW:{value:um()},uR:s.texture,uRM:s.matrix,uOn:s.on,reach:{value:t},sky:n.haze,top:n.top,sh:n.shallow,dp:n.deep,sunC:n.sun,sunD:n.dir},vertexShader:`varying vec3 w;varying vec4 rp;uniform float uT;uniform mat4 uRM;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vec3 p=w,fl=w;float far=smoothstep(60.,20.,length(position.xz));
      p.y+=far*(.035*sin(p.x*.7+uT*1.3)*cos(p.z*.6+uT)+.02*sin(p.x*1.6-p.z*1.1+uT*1.9));w.y=p.y;rp=uRM*vec4(fl,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 w;varying vec4 rp;uniform float uT,uOn,reach;uniform sampler2D uF,uW,uR;uniform vec3 sky,top,sh,dp,sunC,sunD;uniform vec4 uHero;
      vec3 wav(vec2 p,vec2 f,float ph){return texture2D(uW,p-f*ph).xyz;}
      void main(){
        vec2 fu=w.xz/reach*.5+.5;float inside=step(abs(w.x),reach)*step(abs(w.z),reach);vec4 F=mix(vec4(.35,.2,4.,1.),texture2D(uF,fu),inside);float d=F.z,dist=length(w.xz-cameraPosition.xz);
        vec2 f=F.xy*.16;float a=fract(uT*.22),b=fract(uT*.22+.5),k=abs(1.-2.*a); // dua fase agar arus tidak terulur
        vec3 q=mix(wav(w.xz*.13,f,a),wav(w.xz*.13+.37,f,b),k),r=mix(wav(w.xz*.37+.2,f*1.7,a),wav(w.xz*.37+.61,f*1.7,b),k);
        float hgt=q.z*.6+r.z*.4;vec2 s=((q.xy-.502)*1.1+(r.xy-.502)*.8)*mix(1.,.16,smoothstep(9.,45.,dist));vec3 n=normalize(vec3(s.x*.8,1.,s.y*.8)),v=normalize(cameraPosition-w);
        if(!gl_FrontFacing){ // dilihat dari bawah: jendela terang dan riak berkilau
          float up=abs(v.y),win=smoothstep(.45,.75,up+hgt*.12-.06),li=pow(hgt,3.)*1.5;gl_FragColor=vec4(mix(mix(dp,sh,.5),sh+vec3(.25),win)*(.7+li)+sunC*li*win*.5,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,sky,smoothstep(12.,46.,dist));
        #include <colorspace_fragment>
          return; }
        float c1=max(dot(n,v),0.),fr=.03+.55*pow(1.-c1,3.6);
        vec3 body=mix(sh,dp,smoothstep(.05,3.,d+hgt*.35));body+=sh*.35*pow(hgt,3.)*smoothstep(4.,.5,d); // cahaya menembus puncak ombak
        vec3 rd=reflect(-v,n);vec3 env=mix(sky,top,smoothstep(.0,.65,rd.y));
        if(uOn>.5){vec2 ru=rp.xy/rp.w+s*.09;env=mix(env,texture2D(uR,clamp(ru,.002,.998)).rgb,.92);}
        vec3 c=mix(body,env,fr);
        float sp=pow(max(dot(rd,sunD),0.),220.)*smoothstep(-.1,.4,d+.3);c+=sunC*sp*5.;
        float swash=.075+.075*sin(uT*.9+hgt*5.+w.x*.35)+.02,lace=smoothstep(.42,.75,hgt);
        float foam=(1.-smoothstep(swash,swash+.06,d))*(.55+.45*lace),ring=smoothstep(.06,.0,abs(d-swash-.24-.05*sin(uT*.7)))*lace*.7,rock=(1.-smoothstep(.0,.55,F.w+(hgt-.5)*.7))*.75*step(-.02,d);
        float fo=clamp(max(max(foam,ring),rock),0.,1.);c=mix(c,vec3(1.02),fo);
        float al=mix(.3,.95,smoothstep(.0,1.7,d));al=max(al,fr*.8);al*=1.-uHero.w*.8*smoothstep(9.,3.,length(w.xz-uHero.xz-vec2(0.,2.)));
        c=mix(c,sky,smoothstep(60.,190.,dist)*.7);gl_FragColor=vec4(c,max(al,fo));
        #include <colorspace_fragment>
      }`})}function Xm(i){let e=new Sn,t=new Rn(16,16,{type:Bn,samples:0}),n={value:new Rt},s={value:t.texture},r={value:0},a=new ci,o=new Yt,l=new Yt,c=new k,u=new k,h=new k,d=0;return{matrix:n,texture:s,on:r,size(f,p){t.setSize(Ma(16,Math.round(f)),Ma(16,Math.round(p)))},dispose(){t.dispose()},render(f,p,g,m){if(d++%m)return;g.updateMatrixWorld(),h.setFromMatrixPosition(g.matrixWorld),g.getWorldDirection(c),u.set(0,1,0).applyQuaternion(g.quaternion),e.position.set(h.x,2*i-h.y,h.z),e.up.set(u.x,-u.y,u.z),e.lookAt(h.x+c.x,2*i-h.y-c.y,h.z+c.z),e.near=g.near,e.far=g.far,e.projectionMatrix.copy(g.projectionMatrix),e.updateMatrixWorld(),n.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse),a.setFromNormalAndCoplanarPoint(c.set(0,1,0),u.set(0,i-.02,0)).applyMatrix4(e.matrixWorldInverse),l.set(a.normal.x,a.normal.y,a.normal.z,a.constant);let x=e.projectionMatrix.elements;o.set((Math.sign(l.x)+x[8])/x[0],(Math.sign(l.y)+x[9])/x[5],-1,(1+x[10])/x[14]),l.multiplyScalar(2/l.dot(o)),x[2]=l.x,x[6]=l.y,x[10]=l.z+1,x[14]=l.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let y=f.getRenderTarget();f.setRenderTarget(t),f.clear(),f.render(p,e),f.setRenderTarget(y)}}}var{sin:Dn,cos:ko,PI:Er,min:Ss,max:is,hypot:Bo,abs:sM}=Math,Nd=(i,e)=>i.clone().applyMatrix4(e),Ud=i=>((i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4)*255;function Od(){let i=Bi();if(i.paint)return i.paint;let e=Ze*Ze,t=new Uint8Array(e*3),n=new Uint8Array(e*3),s=new Uint8Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*3),o=new Float32Array(e).fill(1);for(let[c,u,h]of i.blocks){let d=h+1.1;for(let f=is(0,Math.ceil((u-d+qt)/rn));f<=Ss(Ze-1,(u+d+qt)/rn);f++)for(let p=is(0,Math.ceil((c-d+qt)/rn));p<=Ss(Ze-1,(c+d+qt)/rn);p++){let g=Bo(p*rn-qt-c,f*rn-qt-u);g<d&&(o[f*Ze+p]*=gt(.55,1,Qe(h*.7,d,g)))}}let l=i.H;for(let c=0;c<Ze;c++)for(let u=0;u<Ze;u++){let h=c*Ze+u,d=l[h],f=(l[c*Ze+Ss(Ze-1,u+1)]-l[c*Ze+is(0,u-1)])/(2*rn),p=(l[Ss(Ze-1,c+1)*Ze+u]-l[is(0,c-1)*Ze+u])/(2*rn),g=1/Bo(f,1,p);a[h*3]=-f*g,a[h*3+1]=g,a[h*3+2]=-p*g;let[m,x,y,T,b,w]=Vm(u*rn-qt,c*rn-qt,d,g);for(let M=0;M<3;M++)t[h*3+M]=Ud(m[M]),n[h*3+M]=Ud(x[M]),s[h*3+M]=Ud(y[M]);r[h*4]=T*255,r[h*4+1]=Ss(1,b)*255,r[h*4+2]=w*255,r[h*4+3]=is(.45,o[h])*255}return i.paint={S:t,G:n,R:s,M:r,No:a}}function rM(i){let e=Bi(),t=Od(),n=[],s=40,r=[];for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*(s+1)+l;r.push(c,c+s+1,c+1,c+1,c+s+1,c+s+2)}let a=new Qt(new Uint16Array(r),1);for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=(s+1)**2,u=new Float32Array(c*3),h=new Float32Array(c*3),d={aS:new Uint8Array(c*3),aG:new Uint8Array(c*3),aR:new Uint8Array(c*3)},f=new Uint8Array(c*4),p=-99;for(let x=0;x<=s;x++)for(let y=0;y<=s;y++){let T=x*(s+1)+y,b=(o*s+x)*Ze+l*s+y,w=e.H[b];p=is(p,w),u[T*3]=(l*s+y)*rn-qt,u[T*3+1]=w,u[T*3+2]=(o*s+x)*rn-qt;for(let M=0;M<3;M++)h[T*3+M]=t.No[b*3+M],d.aS[T*3+M]=t.S[b*3+M],d.aG[T*3+M]=t.G[b*3+M],d.aR[T*3+M]=t.R[b*3+M];for(let M=0;M<4;M++)f[T*4+M]=t.M[b*4+M]}if(p<-4&&o<4)continue;let g=new Ht;g.setAttribute("position",new Qt(u,3)),g.setAttribute("normal",new Qt(h,3));for(let x in d)g.setAttribute(x,new Qt(d[x],3,!0));g.setAttribute("aM",new Qt(f,4,!0)),g.setIndex(a);let m=new nt(g,i);m.receiveShadow=!0,n.push(m)}return n}var Fd={top:"#1c6fdc",low:"#9adcf2",haze:"#c9eefb",deep:"#0787b8",shallow:"#19d6d6",sun:"#fff0cf",sky:"#dff2ff",soil:"#9db96a",k:[2.5,1.45,.75,.42,50,170]},ss={isle:Fd,desert:{...Fd,top:"#2f7fd6",low:"#ffe0ae",haze:"#ffeccb",sun:"#ffe0aa",sky:"#fff0d8",soil:"#d3a064",k:[2.7,1.35,.8,.5,45,160]},mount:{...Fd,top:"#2a6fd0",low:"#cfe6f7",haze:"#e2f0fb",sun:"#fff4e0",sky:"#dbe9ff",soil:"#8fae90",k:[2.4,1.45,.75,.4,45,160]},sea:{top:"#0a4a86",low:"#0f6fa6",haze:"#1179ad",deep:"#0b5d94",shallow:"#4fe0e6",sun:"#e2fbff",sky:"#a6e6ff",soil:"#4f9fae",k:[1.5,1.05,.75,.62,8,50]}},Su=["top","low","haze","deep","shallow","sun","sky","soil"];for(let i in ss)ss[i]={...ss[i]},Su.forEach(e=>{ss[i][e]=new $e(ss[i][e])});function $m(i,{level:e,mirror:t,dust:n,glow:s}){let r=Bi(),a=new Et,o=e>1,l={dir:{value:new k(-13,14,1).normalize()},k:ss.isle.k.slice()};Su.forEach(Q=>{l[Q]={value:ss.isle[Q].clone()}});let c={value:new Yt};rM(_m(i,vn,l.haze)).forEach(Q=>a.add(Q));let u=[xm(i,"#6fb43c"),vm(i,o?256:512)],h={},d=new Rt,f=new jn,p=new Qn,g=new k,m=new k,x=new $e;for(let Q of r.items)(h[Q.n]||(h[Q.n]={list:[],d:$s[Q.n].d,name:Q.n})).list.push(Q);let y=new Set(["short","alpine","dry","tuft","seagrass"]);function T(Q){Q.mesh=Am(Q.name).map((A,I)=>{if(!A)return null;let U=new Ii(A,u[I],Q.list.length);return U.frustumCulled=!1,U.receiveShadow=!0,U.castShadow=!y.has(Q.name)||Q.name==="tuft",U.count=0,U.userData={near:0,all:0},Q.list.forEach((J,ae)=>U.setColorAt(ae,x.setScalar(J.t))),U.onBeforeShadow=()=>{U.count=U.userData.near},U.onAfterShadow=()=>{U.count=U.userData.all},(y.has(Q.name)||$s[Q.name].d<32)&&U.layers.set(1),a.add(U),U}).filter(Boolean),Q.at=1}let b=[1,.85,.65,.5],w=new k(1e9,0,0),M=e;function v(Q,A,I,U){let J=Q.x,ae=Q.z+I,he=0;w.copy(Q);for(let me in h){let _e=h[me],je=$s[me].d>100?260:$s[me].d*b[M],it=[];for(let Ft of _e.list){let nn=ae-Ft.z,Cn=sM(Ft.x-J);if(nn<-4||Cn>nn*A+9)continue;let Zt=Bo(Ft.x-Q.x,Ft.z-Q.z);Zt<je&&it.push([Zt,Ft])}if(!it.length){_e.at&&_e.mesh.forEach(Ft=>{Ft.count=Ft.userData.all=Ft.userData.near=0});continue}if(!_e.at){if(!U&&he&&it.every(Ft=>Ft[0]>30)){w.x=1e9;continue}T(_e),he++}y.has(me)===!1&&it.sort((Ft,nn)=>Ft[0]-nn[0]);let Nt=0;it.forEach(([Ft,nn],Cn)=>{let Zt=nn.s,Nn=Qe(je,je*.82,Ft),mi=Array.isArray(Zt);g.set(mi?Zt[0]:Zt,mi?Zt[1]:Zt,mi?Zt[2]:Zt).multiplyScalar(is(.01,Nn)),d.compose(m.set(nn.x,nn.y,nn.z),f.setFromEuler(p.set(0,nn.ry,0)),g),_e.mesh.forEach(Wn=>{Wn.setMatrixAt(Cn,d),Wn.setColorAt(Cn,x.setScalar(nn.t))}),Ft<21&&(Nt=Cn+1)}),_e.mesh.forEach(Ft=>{Ft.count=Ft.userData.all=it.length,Ft.userData.near=Nt,Ft.instanceMatrix.needsUpdate=Ft.instanceColor.needsUpdate=!0,Ft.instanceMatrix.clearUpdateRanges(),Ft.instanceMatrix.addUpdateRange(0,it.length*16)})}}let _=(()=>{let Q=[],A=[];for(let ae=0;ae<=40;ae++)for(let he=0;he<=72;he++){let me=ae/40,_e=he/72*Er*2,je=me<.7?36*me/.7:36+150*((me-.7)/.3)**2;if(Q.push(ko(_e)*je,0,Dn(_e)*je),ae<40&&he<72){let it=ae*73+he,Nt=it+72+1;A.push(it,it+1,Nt,Nt,it+1,Nt+1)}}let J=new Ht;return J.setAttribute("position",new mt(Q,3)),J.setIndex(A),J})(),E=Wm(tn,vn,qt,r.blocks,.5,o?320:512),S=new nt(_,qm({time:i,flow:E,reach:qt,air:l,mirror:t,hero:c}));S.renderOrder=1,S.layers.set(1),S.frustumCulled=!1,S.userData.free=E,S.position.y=vn,a.add(S);let N=new Et,O=new nt(new Ot(230,24,14),new fn({side:In,depthWrite:!1,uniforms:{a:l.low,b:l.top},vertexShader:"varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float y;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(-.02,.55,y)),1.);
#include <colorspace_fragment>
}`}));O.renderOrder=-1,N.add(O),a.add(N);let D=[],W=Ye(new Fs(1,2),"#ffffff");[[-60,25,-120,8],[10,33,-140,10],[70,24,-115,8],[-115,28,-70,9],[115,30,-60,9]].forEach(([Q,A,I,U])=>[[0,0,1],[1.1,-.15,.72],[-1.15,-.2,.68],[.45,.5,.7],[2,-.35,.42],[-2,-.38,.4]].forEach(([J,ae,he])=>D.push(Nd(W,Xe(Q+J*U,A+ae*U,I,[U*he,U*he*.75,U*he*.7])))));let Y=new nt(ys(D),new ei({vertexColors:!0,transparent:!0,opacity:.93,fog:!1,toneMapped:!1}));Y.layers.set(1),N.add(Y);let z=new Fs(1,9),V=z.attributes.position;for(let Q=0;Q<V.count;Q++){let A=V.getX(Q),I=V.getY(Q),U=V.getZ(Q),J=.82+.24*on(A*3+9,U*3+I*3+9)+.12*on(A*9+30,U*9+I*7+30);V.setXYZ(Q,A*J,I*J,U*J)}z.deleteAttribute("uv"),z.deleteAttribute("normal");let $=Ro(z,.001);$.computeVertexNormals();let Z=Xs(2),te=new $e,ve=new $e,ge=Ye($,(Q,A,I,U,J)=>Q.lerpColors(te.set("#3a9465"),ve.set("#8fd07c"),Qe(-.4,.9,J)),null,[4,0,0]),Je=[];[[-66,-58,7],[-88,-30,8],[-74,4,5],[-96,22,7],[44,-82,6],[70,-98,8],[96,-60,8],[98,2,6],[-40,-104,8],[16,-110,7],[92,30,6]].forEach(([Q,A,I],U)=>Je.push(Nd(Z,Xe(Q,0,A,[I*.95,I*.8,I*.8],U)),Nd(ge,Xe(Q,I*.62,A,[I,I*.62,I*.85],U))));let oe=new nt(ys(Je),u[0]);a.add(oe);let De=o?40:72,He=Ro(Dm("#ffffff")),q=new Ii(He,new ni({vertexColors:!0}),De),xe=["#ff8a2a","#ffd02e","#3f8cff","#ff6fa0","#7be0d0","#ffb14a"],We=[[-8,36,5],[10,48,6],[-20,40,4],[26,42,5],[4,60,6],[-34,58,5]];for(let Q=0;Q<De;Q++)q.setColorAt(Q,x.set(xe[Q%6]));q.frustumCulled=!1,a.add(q);let dt=(()=>{let Q=new ti([[0,.55],[.3,.5],[.5,.28],[.56,0],[.46,.06],[.3,.16],[0,.2]].map(I=>new be(...I)),22),A=[Ye(Q,"#ffffff")];for(let I=0;I<7;I++){let U=I*.9;A.push(Ye(new Ji(new Di([0,1,2,3].map(J=>new k(ko(U)*(.36-J*.04)+.07*Dn(J*2+I),-J*.36,Dn(U)*(.36-J*.04)))),9,.028,5),"#ffffff"))}return A.forEach(I=>["sway","fx","uv"].forEach(U=>I.deleteAttribute(U))),ys(A)})(),Ne=12,Ke=new Ii(dt,new pn({vertexColors:!0,transparent:!0,opacity:.72,shininess:80,side:sn,emissive:"#6a4a9a",emissiveIntensity:.9,depthWrite:!1}),Ne),ft=[...Array(Ne)].map((Q,A)=>[-38+A*29.7%76,30+A*17.3%40,A]);ft.forEach((Q,A)=>Ke.setColorAt(A,x.set(["#ffb8ec","#b9c4ff","#aef2ff"][A%3]))),Ke.frustumCulled=!1,a.add(Ke);let re={lumo:0,tito:0,nahla:0,meti:0},we={...re},pe=(Q,A,I,U)=>(Q.position.set(A,I,U),a.add(Q),Q),Oe=Q=>tn(Q[0],Q[1]),[Te,pt]=at.mark.lumo,et=Oe(at.mark.lumo)+7.5,bt=new Pn(2.6,22,24,1,!0).translate(0,-11,0).rotateZ(Er/2),wt=new fn({transparent:!0,depthWrite:!1,side:sn,blending:ho,uniforms:{k:{value:0}},vertexShader:"varying float d;void main(){d=abs(position.x)/22.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float d;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.86,.45)*k*.5*pow(max(1.-d,0.),1.4),1.);}"}),ze=pe(new Et,Te,et,pt);ze.add(new nt(bt,wt));{let Q=new nt(bt,wt);Q.rotation.y=Er,ze.add(Q)}ze.traverse(Q=>Q.layers.set(1));let G=pe(s(1),Te,et,pt),[Xt,Tt]=at.mark.tito,Gt=Oe(at.mark.tito),Ee=pe(new nt(new ti([[.34,0],[.24,.8],[.2,1.8],[.3,2.5],[.62,2.85],[.9,2.6],[1.1,2]].map(Q=>new be(...Q)),26),new pn({color:"#8fe9ff",transparent:!0,opacity:.72,shininess:140,specular:"#ffffff",side:sn,depthWrite:!1,emissive:"#1a7fa0",emissiveIntensity:.5})),Xt,Gt+1.1,Tt),[$t,lt]=at.mark.nahla,st=pe(new Et,$t,Oe(at.mark.nahla),lt),L=[],C=(Q,A)=>new pn({color:Q,emissive:A||"#000000",shininess:30,side:sn}),j=(()=>{let Q=new Ot(1,18,14),A=Q.attributes.position;for(let I=0;I<A.count;I++){let U=(A.getY(I)+1)/2,J=Dn(Er*Ss(1,U*.92+.08))**.7;A.setXYZ(I,A.getX(I)*.42*(.4+J*.6),U*1.75,A.getZ(I)*.12-.25*Dn(Er*U))}return Q.computeVertexNormals(),Q})();st.add(new nt(new kn(.13,.2,2.3,12).translate(0,1.05,0),C("#3f9a4a")));for(let Q=0;Q<2;Q++)for(let A=0;A<7;A++){let I=new Et,U=new nt(j,C(Q?"#ff9ad0":"#c65be8",Q?"#4a1030":"#2c0a40"));I.position.y=2.15,I.rotation.y=A*Er*2/7+Q*.45,U.userData.k=Q,I.add(U),L.push(U),st.add(I)}for(let Q=0;Q<4;Q++){let A=new Et,I=new nt(j,C("#5cba55"));I.rotation.x=1.25,I.scale.set(1.1,.95,1),A.rotation.y=Q*Er/2+.4,A.position.y=.25,A.add(I),st.add(A)}let fe=new nt(new Ot(.42,20,14),C("#ffd23f","#a86a00"));fe.position.y=2.35,st.add(fe),st.traverse(Q=>{Q.isMesh&&(Q.castShadow=!0)});let de=s(1);de.position.y=2.6,st.add(de);let[Pe,Ie]=at.mark.meti,ce=Oe([Pe,Ie-3]),ue=Um(),Ce=Nm(!0),Ge=s(1),B=new lo("#a070ff",0,11,1.6),le=Ie+.05;pe(ue.g,Pe,ce-.1,le),pe(Ce.g,Pe,ce,Ie-3.2),Ce.g.add(Ge),pe(B,Pe,ce+1.9,Ie-2.6);let ye={};["lumo","tito","nahla","meti"].forEach(Q=>{let A=Pm();pe(A.g,at.gate[Q][0],Oe(at.gate[Q])-.05,at.gate[Q][1]),ye[Q]=A});let Ae=0,Le=null,Ue=(Q,A,I)=>{for(let U in re)re[U]+=(we[U]-re[U])*Ss(1,A*1.7);if(ze.visible=G.visible=re.lumo>.02,wt.uniforms.k.value=re.lumo,ze.rotation.y=Q*.7,G.scale.setScalar(re.lumo*(5+Dn(Q*3)*.3)),Ee.visible=re.tito>.02,Ee.scale.set(1+Dn(Q*7)*.04,is(.01,re.tito)*(1+Dn(Q*5)*.05),1+ko(Q*6)*.04),re.tito>.4&&Bo(I.x-Xt,I.z-Tt)<26&&(Ae+=A)>.1&&(Ae=0,n.burst(7,[Xt,Gt+3.8,Tt],{color:"#e9fdff",up:1.6,out:2.1,size:.24,life:1.1,spread:.4,grav:-5})),L.forEach(U=>{U.rotation.x=gt(.02,U.userData.k?.75:1.2,re.nahla)+Dn(Q*1.3)*.02}),fe.scale.setScalar(is(.01,re.nahla)),de.scale.setScalar(re.nahla*6+.01),ue.g.position.y=ce-.1-re.meti*3.7,B.intensity=15*re.meti,Ce.lid.rotation.x=gt(-.1,-1.15,re.meti),Ge.visible=re.meti>.05,Le&&(m.copy(Le).sub(Ce.g.position),Ce.gem.position.lerp(m,Ss(1,A*3)),Ce.gem.scale.setScalar(Ss(1.7,Ce.gem.scale.x+A))),Ge.position.copy(Ce.gem.position),Ge.scale.setScalar(re.meti*3.6+.01),I.z>8){for(let U=0;U<De;U++){let[J,ae,he]=We[U%6],me=Q*(.28+U%6*.03)*(U%2,1)+U*.33,_e=he+Dn(U*2.3)*1.3,je=J+ko(me)*_e,it=ae+Dn(me)*_e,Nt=is(-6.2+U%5*.55+Dn(Q*.8+U)*.35,tn(je,it)+1);d.compose(m.set(je,Nt,it),f.setFromEuler(p.set(0,-me+Dn(Q*8+U)*.15,0)),g.setScalar(.85+U%4*.2)),q.setMatrixAt(U,d)}q.instanceMatrix.needsUpdate=!0,ft.forEach(([U,J,ae],he)=>{let me=Dn(Q*1.8+ae),_e=.8+ae%3*.3;d.compose(m.set(U+Dn(Q*.2+ae)*2,-4.4+Dn(Q*.35+ae*2)*1.2,J+ko(Q*.17+ae)*2),f.setFromEuler(p.set(Dn(Q*.4+ae)*.15,ae,0)),g.set(_e*(1+me*.09),_e*(1-me*.1),_e*(1+me*.09))),Ke.setMatrixAt(he,d)}),Ke.instanceMatrix.needsUpdate=!0}q.visible=Ke.visible=I.z>8},ct=(Q,A)=>Q.locks.forEach((I,U)=>{let J=I.material||I;J.color.set(A>U?"#ffd23f":"#39406f"),J.emissive.set(A>U?"#ff9a1a":"#000000"),J.emissiveIntensity=1.4}),Se=(Q,A)=>{let I=ss[Q];Su.forEach(U=>l[U].value.lerp(I[U],A)),I.k.forEach((U,J)=>{l.k[J]=gt(l.k[J],U,A)})};return{group:a,air:l,hero:c,clouds:Y,door:[Pe,le,1.7],gates:ye,lamp:B,setLevel(Q){M=Q,w.x=1e9},lit(Q,A){ct(ye[Q],A),Q==="meti"&&ct(ue,A)},wake(Q,A){we[Q]=1,A&&(re[Q]=1)},gem(Q){Le=Q},breathe(Q,A,I){let[U,J]=Gm(Q,A);Su.forEach(ae=>l[ae].value.copy(ss.isle[ae])),ss.isle.k.forEach((ae,he)=>{l.k[he]=ae}),U&&Se("desert",U),J&&Se("mount",J),I&&Se("sea",I),Y.visible=oe.visible=I<.9},update(Q,A,I,U,J,ae){Bo(I.x-w.x,I.z-w.z)>1.6&&v(I,J,ae),Ue(Q,A,I),S.position.set(U.x,vn,U.z-14),N.position.set(U.x,0,U.z)},refresh:v,resize(){w.x=1e9}}}var{sin:St,cos:pi,PI:Ts,sqrt:Zs,min:aM,max:zi,abs:kd}=Math,Ym=new $e("#12a39e"),Zm=new $e("#2fc4b6"),oM="#0f7f82",Jm=new $e("#c4ecd9");function jm(i){let e=new cr(i.map(n=>new be(...n))).getPoints(56),t=n=>{for(let s=1;s<e.length;s++)if(e[s].y>=n){let r=e[s-1],a=e[s];return gt(r.x,a.x,(n-r.y)/(a.y-r.y||1))}return 0};return{P:e,surf:(n,s,r)=>{let a=t(s)+r;return Zs(zi(1e-4,a*a-n*n))}}}var Qm=(i,e,t=0)=>(n,s,r)=>t+Zs(zi(1e-4,(i+r)**2-n*n-(s-e)**2));function Vo(i,e,t,n,s,r,a=0){let o=[],l=[];for(let d=0;d<=7;d++)for(let f=0;f<=32;f++){let[p,g]=n(f/32*Ts*2),m=d/7,x=e+p*m,y=t+g*m;if(o.push(x,y,i(x,y,s+a*(1-m*m))),d<7&&f<32){let T=d*33+f,b=T+32+1;l.push(T,b,T+1,b,b+1,T+1)}}let h=new Ht;return h.setAttribute("position",new mt(o,3)),h.setIndex(l),h.computeVertexNormals(),new nt(h,new ei({color:r,side:sn}))}var Tu=(i,e)=>t=>[pi(t)*i,St(t)*e];function wu(i,e,t,n,s){let r=new Di(e.map(([l,c])=>new k(l,c,i(l,c,n)))),a=new ei({color:s}),o=new Et;return o.add(new nt(new Ji(r,16,t,6),a)),[0,1].forEach(l=>{let c=new nt(new Ot(t,8,6),a);c.position.copy(r.getPoint(l)),o.add(c)}),o}var lM=(i,e)=>t=>{let n=St(t),s=pi(t)*i;return[s,(n>0?0:n*e)+(s/i)**2*e*.25]};function Au(i,e,t){let n=new Et,s=new Et,{EX:r,EY:a,k:o}=t;if([-1,1].forEach(c=>{let u=c*(r-.035*o),h=(f,p,g,m,x,y,T)=>Vo(e,f,p,Tu(g*o,m*o),x,y,T);n.add(h(c*r,a+.015*o,.222,.265,.006,t.lid,.02),h(c*r,a,.2,.24,.012,"#ffffff",.03),h(u,a-.015*o,.132,.17,.03,"#5a2f18",.022),h(u,a-.01*o,.085,.115,.04,"#160b07",.022),h(u+.04*o,a+.065*o,.038,.045,.066,"#ffffff"),h(u-.045*o,a-.075*o,.018,.02,.062,"#ffffff")),s.add(wu(e,[[c*r-.17*o,a-.02],[c*r,a+.09*o],[c*r+.17*o,a-.02]],.024,.012,t.lid));let d=a+.4*o;i.add(wu(e,[[c*.19*o,d],[c*.31*o,d+.045*o],[c*.44*o,d-.02*o]],.026,.012,t.lid)),t.lash&&[0,1].forEach(f=>{let p=.35+f*.4,g=c*r+c*pi(p)*.21*o,m=a+St(p)*.25*o;i.add(wu(e,[[g,m],[g+c*.05,m+.02],[g+c*.085,m+.06]],.014,.02,t.lid))}),i.add(Vo(e,c*t.cheek[0],t.cheek[1],Tu(.1*o,.065*o),.005,"#ff9d9a"))}),s.visible=!1,i.add(n,s),t.mouth){let[c,u]=t.mouth;i.add(Vo(e,0,c,lM(u,u*.8),.008,"#5b1220"),Vo(e,0,c-u*.54,Tu(u*.5,u*.21),.014,"#ff7f87"),wu(e,[[-u*1.08,c+u*.24],[-u*.56,c+u*.04],[0,c-.002],[u*.56,c+u*.04],[u*1.08,c+u*.24]],.016,.008,t.lid))}let l=2;return(c,u)=>{l-=c;let h=l<.12||u>.6;l<0&&(l=2+Math.random()*3),n.visible=!h,s.visible=h}}var Bd=(i,e="vec3(.10,.42,.38)")=>(ya(i,.85),i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rm=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.5);outgoingLight+=${e}*rm*.45;
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>e,i),zo=8,Si=14,ws=9,Go=6;function cM(){let{P:i,surf:e}=jm([[0,.2],[.27,.21],[.4,.32],[.4,.52],[.41,.68],[.6,.86],[.8,1.12],[.87,1.42],[.8,1.74],[.6,1.99],[.32,2.13],[0,2.17]]),t=new Et,n=new Et;t.add(n);let s=Bd(new pn({vertexColors:!0,shininess:28,specular:"#2b6a66"})),r=new ti(i,40),a=r.attributes.position,o=[],l=new $e;for(let z=0;z<a.count;z++){let V=a.getX(z),$=a.getY(z),Z=a.getZ(z);l.lerpColors(Ym,Zm,Qe(.9,2.1,$)*.55),l.lerp(Jm,Z>0?Qe(1.15,.75,Zs((V/.24)**2+(($-.45)/.3)**2)):0),o.push(l.r,l.g,l.b)}r.setAttribute("color",new mt(o,3));let c=new nt(r,s);c.castShadow=!0,n.add(c);let u=Bd(new pn({color:oM,shininess:20,specular:"#1c5552"})),h=new Et;h.position.set(0,2.1,0),[[.05,.1,.95],[.75,0,.8],[-.85,0,.72]].forEach(([z,V,$])=>{let Z=new Ot(.16,14,12),te=Z.attributes.position;for(let ge=0;ge<te.count;ge++){let Je=(te.getY(ge)+.16)/.32,oe=gt(.35,1.05,Qe(0,.7,Je));te.setXYZ(ge,te.getX(ge)*oe,te.getY(ge)*1.45+.21,te.getZ(ge)*oe*.8)}Z.computeVertexNormals();let ve=new nt(Z,u);ve.rotation.set(V,0,-z),ve.scale.setScalar($),ve.castShadow=!0,h.add(ve)}),n.add(h),[[-.52,1.86,.075],[-.38,1.96,.055],[-.66,1.72,.07],[-.55,1.68,.045],[-.74,1.54,.055],[-.24,2.03,.04]].forEach(([z,V,$])=>{let Z=Vo(e,z,V,Tu($*.8,$),.004,"#159494");n.add(Z)});let d=Au(n,e,{EX:.33,EY:1.43,k:1,lid:"#0b4a4d",cheek:[.56,1.17],mouth:[1.15,.25]}),f=(Si+1)*(ws+1),p=new Float32Array(zo*f*3),g=new Float32Array(p.length),m=new Float32Array(p.length),x=[];for(let z=0;z<zo;z++)for(let V=0;V<=Si;V++)for(let $=0;$<=ws;$++){let Z=z*f+V*(ws+1)+$,te=Qe(.55,.9,-pi($/ws*Ts*2));if(l.copy(Ym).lerp(Zm,V/Si*.35).lerp(Jm,te*Qe(.12,.35,V/Si)),m.set([l.r,l.g,l.b],Z*3),V<Si&&$<ws){let ve=Z+ws+1;x.push(Z,Z+1,ve,ve,Z+1,ve+1)}}let y=new Ht;y.setAttribute("position",new Qt(p,3).setUsage(ma)),y.setAttribute("normal",new Qt(g,3).setUsage(ma)),y.setAttribute("color",new Qt(m,3)),y.setIndex(x);let T=s,b=new nt(y,T);b.castShadow=!0,b.frustumCulled=!1,t.add(b);let w=new Ii(new Ot(1,7,5),new ni({color:"#e6f8ec"}),zo*Go);w.frustumCulled=!1,t.add(w);let M=new k,v=new k,_=new k,E=new k,S=new k,N=new Rt,O=1.42;function D(z,V,$,Z,te,ve){for(let ge=0;ge<zo;ge++){let Je=(ge+.5)/zo*Ts*2,oe=ge===0||ge===3,De=ge%2?0:Ts,He=St(V+De+ge*.35)*$,q=ge===0?te:0,xe=zi(Z*(oe?1:0),q);E.set(pi(Je)*.25,.43+ve,St(Je)*.25);let We=Je+He*.16+St(z*1.3+ge)*.05;for(let dt=0;dt<=Si;dt++){let Ne=dt/Si,Ke=Ne<.5?gt(-.75,-.12,Qe(0,.5,Ne)):gt(-.12,2.35,Qe(.5,1,Ne));Ke+=St(z*1.7+ge*1.3-Ne*3)*.13*Ne+zi(0,He)*.42*(1-Ne)+Z*.3*ve,xe&&(Ke=gt(Ke,.45+St(z*9+ge-Ne*2.5)*.4*Ne+Ne*.75,xe));let ft=We+St(z*1.1+ge*2-Ne*2.4)*.2*Ne+He*.22*Ne;M.set(pi(ft)*pi(Ke),St(Ke),St(ft)*pi(Ke)),_.set(-St(ft),0,pi(ft)),v.crossVectors(_,M),v.dot(S.set(-pi(ft)*St(Ke),pi(Ke),-St(ft)*St(Ke)))<0&&v.negate();let re=dt===Si?.012:gt(.19,.095,Qe(0,.95,Ne))*(dt===Si-1?.72:1);dt&&E.addScaledVector(M,O/Si*(dt===Si?.55:1)),E.y<re&&(E.y=re);for(let pe=0;pe<=ws;pe++){let Oe=pe/ws*Ts*2,Te=(ge*f+dt*(ws+1)+pe)*3;S.copy(v).multiplyScalar(pi(Oe)).addScaledVector(_,St(Oe)),p[Te]=E.x+S.x*re,p[Te+1]=E.y+S.y*re,p[Te+2]=E.z+S.z*re,g[Te]=S.x,g[Te+1]=S.y,g[Te+2]=S.z}let we=dt-(Si-Go-1);if(we>=0&&we<Go){let pe=gt(.05,.028,we/Go);N.makeScale(pe,pe,pe).setPosition(E.x-v.x*re*.96,E.y-v.y*re*.96,E.z-v.z*re*.96),w.setMatrixAt(ge*Go+we,N)}}}y.attributes.position.needsUpdate=y.attributes.normal.needsUpdate=w.instanceMatrix.needsUpdate=!0}let W=0,Y=0;return{root:t,update(z,V,$){D(z,$.phase,$.walk,$.cheer,$.wave,$.lift);let Z=Math.abs(St($.phase))*.09*$.walk+St(z*2)*.015,te=1+St(z*2)*.012+Z*.25;n.position.y=Z+$.lift,n.scale.set(1/Zs(te),te,1/Zs(te)),n.rotation.set(gt(-.13,.13,$.walk),0,St($.phase)*.05*$.walk+$.wave*St(z*4)*.05),Y+=(-W*90-Y*7+(Z-.04)*60*$.walk)*V,W+=Y*V,h.rotation.set(-W*.9-$.walk*.2,0,St(z*1.8)*.05),d(V,$.cheer)}}}var rs=(i,e,t)=>Bd(new pn({color:i,shininess:26,specular:"#444444",...t}),e),wi=(i,e,t,n,s,r=s,a=s)=>{let o=new nt(new Ot(1,26,20),i);return o.position.set(e,t,n),o.scale.set(s,r,a),o};function ba(i,e,t,n,s,r){let a=new Et,o=new Di([[0,0,0],...t].map(c=>new k(...c))),l=t[t.length-1];return a.position.set(...e),a.add(new nt(new Ji(o,14,n,9),i),wi(i,0,0,0,n)),s&&a.add(wi(r||i,l[0],l[1],l[2],...s)),a}var e0=(i,e,t)=>{let n=i.attributes.position,s=new $e,r=[];for(let a=0;a<n.count;a++)s.set(t(n["get"+e](a))),r.push(s.r,s.g,s.b);return i.setAttribute("color",new mt(r,3)),i},zd=i=>(i.traverse(e=>{e.isMesh&&e.material.type!=="MeshBasicMaterial"&&!e.material.transparent&&(e.castShadow=!0)}),i);function uM(){let i=new Et,e=new Et;i.add(e);let t="vec3(.55,.2,.12)",n=rs("#d9483b",t),s=rs("#a8322c",t),r=.66,a=1.62;e.add(wi(n,0,a,0,r,r,r),wi(n,0,.92,0,.29,.36,.27),wi(rs("#ee7a62",t),0,.9,.06,.2,.27,.225));let o=new nt(e0(new Ot(1,28,40).rotateX(Ts/2),"Z",d=>Math.floor((d+1)*3.4)%2?"#8e2624":"#d9483b"),rs("#ffffff",t,{vertexColors:!0}));o.scale.set(.42,.4,.56),o.position.set(0,.86,-.68),e.add(o);let l=[-1,1].map(d=>ba(s,[d*.2,a+.58,.05],[[d*.06,.3,.02],[d*.24,.5,.08],[d*.42,.46,.14]],.045,[.1],n));e.add(...l);let c=Au(e,Qm(r,a),{EX:.27,EY:1.68,k:.86,lid:"#6d1b1b",cheek:[.45,1.42],mouth:[1.42,.2]}),u=[-1,1].map(d=>ba(n,[d*.22,1.06,.06],[[d*.22,-.1,.05],[d*.4,-.2,.18]],.075,[.11]));e.add(...u);let h=[];return[[.16,.24],[0,0],[-.16,-.26]].forEach(([d,f],p)=>[-1,1].forEach(g=>{let m=ba(s,[g*.18,.74,d],[[g*.28,.06,f*.4],[g*.42,-.28,f*.8],[g*.46,-.62,f]],.065,[.12,.085,.16],n);m.userData={s:g,k:(p+(g>0?1:0))%2},h.push(m),i.add(m)})),zd(i),{root:i,body:e,ant:l,update(d,f,p){let g=kd(St(p.phase))*.07*p.walk+St(d*2.1)*.012;e.position.y=g+p.lift,e.rotation.set(gt(-.1,.1,p.walk),0,St(p.phase)*.05*p.walk),h.forEach(m=>{let x=p.phase+m.userData.k*Ts,y=p.walk;m.position.y=.74+p.lift,m.rotation.set(-pi(x)*.4*y,0,m.userData.s*(zi(0,St(x))*.4*y+p.lift*.5))}),u.forEach((m,x)=>{let y=x?1:-1,T=zi(p.cheer,x?p.wave:0);m.rotation.set(St(p.phase+(x?0:Ts))*.6*p.walk,0,y*gt(St(d*2)*.05,1.5+St(d*10)*.3,T))}),l.forEach((m,x)=>{m.rotation.set(-p.walk*.25-g,0,St(d*2.4+x*2)*.09)}),o.rotation.set(St(p.phase*2)*.06*p.walk,St(d*1.6)*.07,0),c(f,p.cheer)}}}function hM(){let i=new Et,e=new Et;i.add(e);let t="vec3(.6,.4,.1)",n=rs("#f5b52c",t),s=rs("#3b2a3d","vec3(.3,.2,.35)"),r=.62,a=1.7;e.add(wi(n,0,a,0,r));let o=new nt(e0(new Ot(1,28,44),"Y",g=>g>.62||g>.02&&g<.34||g<-.24&&g>-.52?"#f5b52c":"#3b2a3d"),rs("#ffffff",t,{vertexColors:!0}));o.scale.set(.42,.52,.42),o.position.set(0,.86,-.04),o.rotation.x=.12,e.add(o);let l=new nt(new Pn(.08,.2,10),s);l.position.set(0,.3,-.12),l.rotation.x=Ts+.2,e.add(l);let c=[-1,1].map(g=>ba(s,[g*.18,a+.56,.05],[[g*.05,.22,.02],[g*.2,.42,.1]],.035,[.1],n));e.add(...c);let u=new pn({color:"#e9f8ff",transparent:!0,opacity:.72,side:sn,shininess:90,depthWrite:!1}),h=[];[-1,1].forEach(g=>[[.62,.36,.55],[.42,.25,-.25]].forEach(([m,x,y])=>{let T=new Et,b=new nt(new _i(1,26),u);b.scale.set(m*.62,x,1),b.position.x=g*m*.6;let w=new Et;w.rotation.z=g*y,w.add(b),T.add(w),T.position.set(g*.12,1.2,-.38),T.userData.s=g,h.push(T),e.add(T)}));let d=Au(e,Qm(r,a),{EX:.26,EY:1.75,k:.84,lid:"#4a2b1c",cheek:[.42,1.51],mouth:[1.5,.19],lash:!0}),f=[-1,1].map(g=>ba(n,[g*.32,1.12,.08],[[g*.18,-.08,.06],[g*.34,-.12,.2]],.065,[.095]));e.add(...f);let p=[-1,1].map(g=>ba(s,[g*.16,.46,.06],[[g*.05,-.14,.03],[g*.07,-.26,.07]],.055,[.085,.065,.12]));return e.add(...p),zd(i),{root:i,body:e,ant:c,update(g,m,x){e.position.y=.24+St(g*2.6)*.06+x.lift,e.rotation.set(gt(-.08,.24,x.walk),0,St(g*1.7)*.03),h.forEach((y,T)=>{y.rotation.y=y.userData.s*(.35+St(g*42+T)*.55)}),f.forEach((y,T)=>{let b=T?1:-1,w=zi(x.cheer,T?x.wave:0);y.rotation.z=b*gt(St(g*2.2+T)*.1,1.35+St(g*10)*.3,w)}),p.forEach((y,T)=>{y.rotation.x=x.walk*.6+St(g*3+T)*.1}),c.forEach((y,T)=>{y.rotation.set(-x.walk*.3,0,St(g*2.8+T*2)*.1)}),d(m,x.cheer)}}}function dM(){let i=new Et,e=new Et;i.add(e);let t="vec3(.15,.32,.62)",n=rs("#2f66cf",t),s=rs("#d3ebf2","vec3(.2,.3,.4)"),{P:r,surf:a}=jm([[0,.12],[.12,.14],[.2,.32],[.36,.66],[.5,1],[.59,1.34],[.62,1.66],[.52,1.98],[.29,2.18],[0,2.24]]),o=new ti(r,40),l=o.attributes.position,c=[],u=new $e,h=new $e("#2f66cf"),d=new $e("#5a92ea"),f=new $e("#d8eef4"),p=b=>-.42*zi(0,(1.05-b)/1.05)**2;for(let b=0;b<l.count;b++){let w=l.getX(b),M=l.getY(b),v=l.getZ(b),_=Zs(w*w+v*v)||1;u.lerpColors(h,d,Qe(1.2,2.2,M)*.5),u.lerp(f,v>0?Qe(.62,.42,kd(w)/_*(M>1.1?1+(M-1.1)*2.2:1))*Qe(1.5,1.38,M):0),c.push(u.r,u.g,u.b),l.setZ(b,v+p(M))}o.setAttribute("color",new mt(c,3)),o.computeVertexNormals(),e.add(new nt(o,rs("#ffffff",t,{vertexColors:!0}))),e.add(wi(n,0,1.42,.62,.25,.115,.32));let g=new Et;g.position.set(0,1.34,.48),g.add(wi(s,0,-.05,.13,.205,.07,.26),wi(new ei({color:"#5b1220"}),0,.012,.12,.185,.03,.24),wi(new ei({color:"#ff7f87"}),0,.03,.17,.1,.025,.14)),g.rotation.x=.3,e.add(g);let m=new nt(new Pn(.3,.62,16),n);m.scale.x=.3,m.position.set(0,1.32,-.68),m.rotation.x=-1.15,e.add(m);let x=Au(e,a,{EX:.33,EY:1.72,k:.84,lid:"#17357c",cheek:[.47,1.47]}),y=[-1,1].map(b=>{let w=new Et,M=wi(n,b*.24,-.16,.02,.32,.075,.15);return M.rotation.z=-b*.6,w.position.set(b*.44,1.02,.08),w.add(M),w.userData.s=b,w});e.add(...y);let T=new Et;return T.position.set(0,.14,p(.14)),[-1,1].forEach(b=>{let w=wi(n,b*.24,0,-.08,.32,.055,.17);w.rotation.y=b*.45,T.add(w)}),e.add(T),zd(i),{root:i,update(b,w,M){let v=kd(St(M.phase*.75)),_=v*.24*M.walk;e.position.y=_+M.lift;let E=1-(1-v)*.1*M.walk+St(b*2)*.01;e.scale.set(1/Zs(E),E,1/Zs(E)),e.rotation.set(gt(-.1,.14,M.walk),0,St(b*1.6)*.03),T.rotation.x=-_*2.2+St(b*2.4)*.05-M.lift*.8,g.rotation.x=.26+St(b*2)*.03+M.cheer*.12,y.forEach((S,N)=>{let O=zi(M.cheer,N?M.wave:0);S.rotation.z=S.userData.s*gt(St(b*2+N)*.08+M.walk*v*.7,1.25+St(b*10)*.35,O)}),x(w,M.cheer)}}}function Km(i,e,t){let n=new Et,s=new Et,r=Im(e,t);s.position.y=1.05,i.root.position.y=-1.05,s.add(i.root),n.add(s),i.body.add(r),r.visible=!1;let a=0;return{root:n,update(o,l,c){let u=c.swim||0,h=gt(c.walk,zi(c.walk,.4),u),d={...c,walk:h,phase:c.phase*gt(1,.8,u)+(u?o*2.4*u:0)};i.update(o,l,d),a+=(u*gt(.12,.85,c.walk)*(1-c.cheer)-a)*aM(1,l*5),s.rotation.set(a,0,u*St(o*1.3)*.06),s.position.y=1.05+u*St(o*1.8)*.12,r.visible=u>.02,r.scale.setScalar(zi(.01,Qe(0,.35,u))),i.ant.forEach(f=>f.scale.setScalar(gt(1,.42,Qe(0,.35,u))))}}}var Eu=i=>i==="tito"?Km(uM(),.66,1.62):i==="nahla"?Km(hM(),.62,1.7):i==="lumo"?dM():cM();var fM="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Cu=i=>new Rn(8,8,{type:Bn,depthBuffer:!1,...i});function t0(i,e,t,n,{samples:s,steps:r,ao:a}){let o=Cu({samples:s,depthBuffer:!0,depthTexture:new Li(8,8)}),l=Cu(),c=5,u=[...Array(c)].map(()=>Cu()),h=[...Array(c-1)].map(()=>Cu()),d=new hr(-1,1,1,-1,0,1),f=new nt(new Ni(2,2));f.frustumCulled=!1;let p=new sr;p.add(f);let g=(E,S,N)=>new fn({uniforms:E,vertexShader:fM,fragmentShader:S,defines:N||{},depthTest:!1,depthWrite:!1}),m=E=>({value:E}),x=()=>m(new be),y={beam:m(0),beamC:m(new $e),glow:m(.5)},T=g({uZ:m(o.depthTexture),iP:m(new Rt),P:m(new Rt),cW:m(new Rt),sM:m(new Rt),sh:m(null),uD:m(cu()),sunD:m(new k),uT:m(0),px:x(),...y},`
    varying vec2 u;uniform sampler2D uZ,uD;uniform highp sampler2DShadow sh;uniform mat4 iP,P,cW,sM;uniform vec3 sunD,beamC;uniform vec2 px;uniform float uT,beam;
    vec3 vp(vec2 q){vec4 p=iP*vec4(q*2.-1.,texture2D(uZ,q).r*2.-1.,1.);return p.xyz/p.w;}
    float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){ vec3 p=vp(u);float occ=0.,j=ign(floor(gl_FragCoord.xy)),D=-p.z;
      #ifdef AO
      if(D<45.){ vec3 l=p-vp(u-vec2(px.x,0.)),r=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(0.,px.y)),t=vp(u+vec2(0.,px.y))-p;vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
        float R=.62,rs=R*P[1][1]*.5/D; for(int i=0;i<10;i++){float a=(float(i)+j)*2.3999632,q=sqrt((float(i)+.5)/10.);vec3 v=vp(u+vec2(cos(a)*px.y/px.x*0.+cos(a)*P[0][0]/P[1][1],sin(a))*q*rs)-p;float d2=dot(v,v);occ+=max(dot(v,n)-.03-.002*D,0.)/(d2+.06)*max(0.,1.-d2/(R*R*2.5));}
        occ=clamp(occ*.17,0.,.8)*smoothstep(45.,25.,D); }
      #endif
      vec3 o=cW[3].xyz,q=(cW*vec4(p,1.)).xyz,dir=q-o;float len=min(length(dir),42.);dir=normalize(dir);float st=len/float(STEPS),lit=0.;
      for(int i=0;i<STEPS;i++){vec3 w=o+dir*st*(float(i)+j);vec4 c=sM*vec4(w,1.);c.xyz/=c.w;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)continue;
        float gap=smoothstep(.5,.63,texture2D(uD,c.xy*1.15+vec2(uT*.004,0.)).g*.62+texture2D(uD,c.yx*.5-vec2(uT*.003,0.)).b*.5); // celah awan membentuk berkas
        lit+=texture(sh,vec3(c.xy,c.z-.002))*(.01+1.9*gap)*exp(-max(w.y,0.)*.12)*smoothstep(7.,16.,st*(float(i)+j))*1.35;}
      float g=dot(dir,sunD),ph=.35+.9*pow(max(.5+.5*g,0.),3.);gl_FragColor=vec4(beamC*lit*st*beam*ph*.05,occ); }`,{STEPS:r,...a?{AO:""}:{}}),b=g({t:m(null),px:x()},"varying vec2 u;uniform sampler2D t;uniform vec2 px;vec3 s(vec2 o){vec3 c=min(texture2D(t,u+o*px).rgb,vec3(12.));float m=max(c.r,max(c.g,c.b));return c*max(0.,m-1.02)/max(m,.001)/(1.+m*.15);}void main(){gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.);}"),w=g({t:m(null),px:x()},"varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(-1,-1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px);gl_FragColor=c*.125;}"),M=g({t:m(null),b:m(null),px:x()},"varying vec2 u;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(b,u+px*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(t,u).rgb+c/16.*1.1,1.);}"),v=g({t:m(o.texture),f:m(l.texture),b:m(h[0].texture),px:x(),...y},`varying vec2 u;uniform sampler2D t,f,b;uniform vec2 px;uniform float glow;
    void main(){vec3 c=texture2D(t,u).rgb;vec4 e=vec4(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)e+=texture2D(f,u+px*1.5*vec2(x,y));e/=9.; // ratakan pola titik
      c*=mix(vec3(1.),vec3(.42,.46,.62),e.a);c+=e.rgb+texture2D(b,u).rgb*glow;
      float m=max(c.r,max(c.g,c.b)),k=m<.72?m:.72+.28*(1.-exp(-(m-.72)/.42));c*=k/max(m,.0001);c=mix(c,vec3(k),smoothstep(1.2,5.,m)*.55);
      c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14),0.);c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`),_=(E,S)=>{f.material=E,i.setRenderTarget(S),i.render(p,d)};return{air:y,main:o,size(E,S){o.setSize(E,S);let N=Math.max(8,E>>1),O=Math.max(8,S>>1);l.setSize(N,O),u.forEach((D,W)=>D.setSize(Math.max(4,E>>W+1),Math.max(4,S>>W+1))),h.forEach((D,W)=>D.setSize(u[W].width,u[W].height)),T.uniforms.px.value.set(1/N,1/O),v.uniforms.px.value.set(1/N,1/O),b.uniforms.px.value.set(1/E,1/S)},render(E){i.setRenderTarget(o),i.clear(),i.render(e,t);let S=T.uniforms,N=n.shadow;S.iP.value.copy(t.projectionMatrixInverse),S.P.value.copy(t.projectionMatrix),S.cW.value.copy(t.matrixWorld),S.sM.value.copy(N.matrix),S.sh.value=N.map?N.map.depthTexture||N.map.texture:null,S.sunD.value.copy(n.position).sub(n.target.position).normalize(),S.uT.value=E,S.sh.value&&_(T,l),b.uniforms.t.value=o.texture,_(b,u[0]);for(let O=1;O<c;O++)w.uniforms.t.value=u[O-1].texture,w.uniforms.px.value.set(1/u[O-1].width,1/u[O-1].height),_(w,u[O]);for(let O=c-2;O>=0;O--){let D=O===c-2?u[c-1]:h[O+1];M.uniforms.t.value=u[O].texture,M.uniforms.b.value=D.texture,M.uniforms.px.value.set(1/D.width,1/D.height),_(M,h[O])}_(v,null)},dispose(){[o,l,...u,...h].forEach(E=>E.dispose()),o.depthTexture.dispose(),[T,b,w,M,v].forEach(E=>E.dispose()),f.geometry.dispose()}}}var pM=`attribute vec3 vel,tint;attribute vec4 dat;attribute float grav;uniform float uT,uS;uniform vec3 uC;varying vec4 vC;varying float vK;
void main(){float life=dat.y,age=uT-dat.x,kind=dat.w;bool loop=kind>=10.;if(loop){age=mod(age,life);kind-=10.;}float t=age/life;vec3 p=position+vel*age;if(loop){p.xz=uC.xz+mod(p.xz-uC.xz+14.,28.)-14.;p.y+=uC.y;}p.y+=.5*grav*age*age;
  if(kind==1.){p.x+=.5*sin(age*.9+position.z*3.);p.z+=.5*cos(age*.7+position.x*3.);p.y+=.25*sin(age*1.3+position.x*5.);}
  if(kind==2.){p.x+=.05*sin(age*6.+position.z*9.);}
  vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float a=t<0.||t>1.?0.:smoothstep(0.,.15,t)*(1.-smoothstep(.6,1.,t));if(kind==1.)a*=.35+.65*pow(.5+.5*sin(uT*2.3+position.x*17.),2.);
  gl_PointSize=a>0.?dat.z*(kind==3.?.6+t:1.)*uS/-m.z:0.;vC=vec4(tint,a);vK=kind;}`,mM=`varying vec4 vC;varying float vK;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a,add=1.;vec3 c=vC.rgb;if(r>1.)discard;
  if(vK==2.){a=smoothstep(.7,.92,r)*(1.-smoothstep(.92,1.,r))*.7+.1+smoothstep(.3,.0,length(q-vec2(-.35,-.35)));add=.4;}
  else if(vK==3.){a=(1.-smoothstep(.2,1.,r))*.7;add=0.;}
  else if(vK==1.){a=exp(-r*r*9.)*1.4+exp(-r*r*60.)*3.;}
  else a=(1.-smoothstep(0.,1.,r))*.6;
  a*=vC.a;gl_FragColor=vec4(c*a,min(a,1.)*(1.-add));
  #include <colorspace_fragment>
}`;function n0(i,e){let t=new fn({uniforms:{uT:e,uS:{value:400},uC:{value:new k}},vertexShader:pM,fragmentShader:mM,transparent:!0,depthWrite:!1,blending:hc,blendSrc:fo,blendDst:po,blendSrcAlpha:dc,blendDstAlpha:fo}),n=h=>{let d=new Ht,f={};[["position",3],["vel",3],["tint",3],["dat",4],["grav",1]].forEach(([g,m])=>{f[g]=new Qt(new Float32Array(h*m),m),f[g].setUsage(ma),d.setAttribute(g,f[g])});for(let g=0;g<h;g++)f.dat.setXYZW(g,-99,1,0,0);let p=new qa(d,t);return p.frustumCulled=!1,p.renderOrder=4,p.layers.set(1),i.add(p),{a:f,m:p,n:h}},s=new $e,r=(h,d,f,p,g,m,x,y,T,b=0)=>{let{a:w}=h;s.set(g),w.position.setXYZ(d,...f),w.vel.setXYZ(d,...p),w.tint.setXYZ(d,s.r,s.g,s.b),w.dat.setXYZW(d,m,x,y,T),w.grav.setX(d,b)},a=n(220),o=n(340),l=0,c=!1,u=(h,d)=>h+Math.random()*(d-h);return{center:t.uniforms.uC.value,size(h){t.uniforms.uS.value=h},ambient(h,d=1){let f=0;for(h.forEach(p=>{for(let g=0;g<p.n*d&&f<o.n;g++,f++){let m=u(p.life*.7,p.life*1.3);r(o,f,p.at(),p.v(),[].concat(p.color)[g%[].concat(p.color).length],-u(0,m),m,u(p.size*.6,p.size*1.3),10+p.kind,p.grav||0)}});f<o.n;f++)o.a.dat.setXYZW(f,-99,1,0,0);Object.values(o.a).forEach(p=>{p.needsUpdate=!0})},burst(h,d,{spread:f=.15,up:p=1,out:g=.6,color:m="#ffffff",life:x=.6,size:y=.16,kind:T=3,grav:b=-3}){for(let w=0;w<h;w++){let M=Math.random()*6.283,v=Math.random()*g;r(a,l,[d[0]+Math.cos(M)*f,d[1],d[2]+Math.sin(M)*f],[Math.cos(M)*v,u(.4,1)*p,Math.sin(M)*v],m,e.value+u(0,.06),u(x*.6,x*1.2),u(y*.6,y*1.3),T,b),l=(l+1)%a.n}c=!0},update(){c&&(Object.values(a.a).forEach(h=>{h.needsUpdate=!0}),c=!1)}}}var{sin:Hn,cos:Ru,PI:Gi,min:zt,max:Kn,hypot:mn,atan2:Ho,floor:Pu,abs:Iu}=Math,Lu=5.2,Wo=(i,e)=>(e-i+Gi*5)%(Gi*2)-Gi,Gd={tito:1,nahla:1},qo=(i,e)=>{let t=tn(i,e);return t<-1.1?t:Kn(t,vn)},Du=[{ratio:2,post:{samples:4,steps:14,ao:!0},mirror:.5,every:1,bits:1},{ratio:1.5,post:{samples:2,steps:8,ao:!1},mirror:.34,every:2,bits:.7},{ratio:1.25,bits:.4},{ratio:1,bits:.25}],i0="metiq_adv_mutu";function s0(i,{who:e,tone:t,low:n,force:s,onSlow:r,onLost:a}){let o=document.createElement("canvas");o.className="adv-canvas";let l=new su({canvas:o,antialias:!0,powerPreference:"high-performance"});i.prepend(o);let c=matchMedia("(pointer: coarse)").matches?1:0;try{c=Kn(c,zt(3,+sessionStorage.getItem(i0)||0))}catch{}n&&(c=Kn(2,c)),s!==void 0&&(c=s),l.shadowMap.type=dr,l.shadowMap.enabled=c<2,l.shadowMap.autoUpdate=!1,l.info.autoReset=!1,l.toneMapping=go;let u=new sr;u.fog=new Ha("#bfeaf8",45,150);let h=new Sn(45,1,.5,320),d={value:0},f=new ro("#ffffff","#9db96a",1.6),p=new ua("#fff0cf",2.5),g=new ua("#eef4ff",.7);g.position.set(4,8,15),u.add(f,p,p.target,g),h.layers.enable(1);let m=Xm(vn),x=n0(u,d),y=null;p.castShadow=c<2,p.shadow.mapSize.setScalar(c?1536:2048),p.shadow.radius=2.2,p.shadow.bias=-9e-4,p.shadow.normalBias=.045,Object.assign(p.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:52});let T=P=>(P.layers.set(1),P),b=(()=>{let P=document.createElement("canvas");P.width=P.height=64;let F=P.getContext("2d"),X=F.createRadialGradient(32,32,0,32,32,32);return X.addColorStop(0,"rgba(255,250,215,.95)"),X.addColorStop(.45,"rgba(255,236,150,.35)"),X.addColorStop(1,"rgba(255,230,120,0)"),F.fillStyle=X,F.fillRect(0,0,64,64),new lr(P)})(),w=P=>{let F=T(new or(new Ds({map:b,depthWrite:!1,transparent:!0,color:new $e(1.35,1.25,1.05),fog:!1})));return F.scale.setScalar(P),F},M=Bi(),v=$m(d,{level:c,mirror:m,dust:x,glow:w});u.add(v.group);let _=Eu(e);u.add(_.root);let E=!!Gd[e],S=new fn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){gl_FragColor=vec4(.05,.2,.15,.42*smoothstep(.5,.1,length(u-.5)));}"}),N=()=>{let P=new nt(new _i(.95,28).rotateX(-Gi/2),S);return u.add(T(P)),P},O=N(),D={},W=P=>D[P]||(D[P]=(()=>{let F=document.createElement("canvas");F.width=F.height=128;let X=F.getContext("2d");X.fillStyle=P==="\u2665"?"#ff6f91":P==="\u2026"?"#ffffff":"#ffc21f",X.strokeStyle="#ffffff",X.lineWidth=8,X.beginPath(),X.arc(64,58,46,0,7),X.fill(),X.stroke(),X.beginPath(),X.moveTo(50,98),X.lineTo(64,122),X.lineTo(78,98),X.fill(),X.fillStyle=P==="\u2665"?"#ffffff":"#0b4a4d",X.font="900 72px system-ui, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText(P,64,P==="\u2026"?44:62);let ne=new lr(F);return ne.colorSpace=On,new Ds({map:ne,depthWrite:!1,fog:!1,toneMapped:!1})})()),Y=()=>new ei({color:"#ffffff",transparent:!0,depthWrite:!1,opacity:0}),z=new nt(new la(.36,.48,32).rotateX(-Gi/2),Y());z.renderOrder=3,u.add(T(z));let V=1,$=[...Array(6)].map(()=>{let P=new nt(new la(.86,1,32).rotateX(-Gi/2),Y());return P.renderOrder=2,u.add(T(P)),{m:P,t:1}}),Z=0,te=(()=>{let P=new gs;[[0,.42],[.34,0],[.13,0],[.13,-.3],[-.13,-.3],[-.13,0],[-.34,0]].forEach(([X,ne],K)=>K?P.lineTo(X,ne):P.moveTo(X,ne));let F=new nt(new Us(P,{depth:.1,bevelSize:.04,bevelThickness:.04,bevelSegments:2}).rotateX(Gi/2),new ni({color:"#ffc21f",emissive:"#7a4a00"}));return F.scale.setScalar(1.25),F.visible=!1,u.add(F),F})(),ve=90,ge=new Ii(new Ni(.16,.1),new ei({side:sn}),ve),Je=[...Array(ve)].map((P,F)=>(ge.setColorAt(F,new $e(["#ffc21f","#ff6f91","#35e0bd","#4d96ff","#ffffff"][F%5])),{})),oe=new wn;ge.frustumCulled=!1,ge.visible=!1,u.add(ge);let De=9,He=(P,F)=>{Je.forEach((X,ne)=>{let K=Math.random()*6.28,Re=Math.random()*F;Object.assign(X,{on:ne<P,x:q.pos.x,y:q.y+1.6,z:q.pos.z,vx:Ru(K)*Re,vz:Hn(K)*Re,vy:2.5+Math.random()*F*1.3,r:Math.random()*6})}),De=0,ge.visible=!0},q={pos:new k,y:0,dir:0,speed:0,phase:0,target:null,path:[],idle:0,cheer:0,wave:0,lift:0,jump:0,best:1e9,stuck:0,swim:0,wet:0},xe=0,We=[],dt=[],Ne=!0,Ke=!1,ft=()=>{},re=()=>{},we=0,pe=null,Oe=!1,Te=!1,pt=null,et=0,bt=[],wt={},ze=null,G=P=>P*rn-qt,Xt=P=>zt(Ze-1,Kn(0,Math.round((P+qt)/rn))),Tt=(P,F)=>{for(let X=0;X<3;X++)for(let[ne,K,Re]of zm(P,F)){let Me=mn(P-ne,F-K),ht=Re+Id;if(Me<ht){let xt=ht/(Me||1);P=ne+(P-ne||.01)*xt,F=K+(F-K)*xt}}return[P,F]},Gt=(P,F)=>{let X=Math.ceil(mn(F.x-P.x,F.z-P.z)/.3);for(let ne=1;ne<=X;ne++)if(!Oo(gt(P.x,F.x,ne/X),gt(P.z,F.z,ne/X)))return!1;return!0},Ee=new Int32Array(Ze*Ze),$t=new Int32Array(Ze*Ze);function lt(P,F){if(Oo(F.x,F.z)&&Gt(P,F))return[F];Ee.fill(-1);let X=Xt(P.z)*Ze+Xt(P.x);if(!M.walk[X]){let rt=1e9,Jt=Xt(P.x),At=Xt(P.z);for(let Vt=Kn(0,At-5);Vt<=zt(Ze-1,At+5);Vt++)for(let an=Kn(0,Jt-5);an<=zt(Ze-1,Jt+5);an++)if(M.walk[Vt*Ze+an]){let It=mn(G(an)-P.x,G(Vt)-P.z);It<rt&&(rt=It,X=Vt*Ze+an)}}let ne=1,K=X,Re=1e9;$t[0]=X,Ee[X]=X;let Me=Xt(F.x),ht=Xt(F.z);for(let rt=0;rt<ne;rt++){let Jt=$t[rt],At=Jt%Ze,Vt=mn(At-Me,(Jt-At)/Ze-ht);if(Vt<Re&&(Re=Vt,K=Jt,Vt<.5))break;for(let an of[1,-1,Ze,-Ze,Ze+1,Ze-1,-Ze+1,-Ze-1]){let It=Jt+an;It>=0&&It<Ze*Ze&&M.walk[It]&&Ee[It]<0&&Iu(It%Ze-At)<2&&(Ee[It]=Jt,$t[ne++]=It)}}let xt=[Re<1.5&&Oo(F.x,F.z)?F:{x:G(K%Ze),z:G(Pu(K/Ze))}];for(let rt=K;xt.push({x:G(rt%Ze),z:G(Pu(rt/Ze))}),rt!==Ee[rt];rt=Ee[rt]);xt.reverse();let kt=[],Be=P,Pt=0;for(;Pt<xt.length;){let rt=zt(xt.length-1,Pt+90);for(;rt>Pt&&!Gt(Be,xt[rt]);)rt=rt-Pt>12?rt-6:rt-1;kt.push(xt[rt]),Be=xt[rt],Pt=rt+1}return kt}function st(P,F,X){if(Ne)return;let ne=!X&&We.find(K=>K.on&&mn(K.x-P,K.z-F)<1.1);ne&&(P=ne.x,F=ne.z),dt.forEach(K=>{K.want=!1}),[P,F]=Tt(P,F),q.path=lt({x:q.pos.x,z:q.pos.z},{x:P,z:F}),q.target=q.path[q.path.length-1],{x:P,z:F}=q.target,q.best=1e9,q.stuck=0,We.forEach(K=>{mn(K.x-P,K.z-F)<K.r&&(K.armed=!0)}),z.position.set(P,qo(P,F)+.06,F),V=0}function L(P){if(mn(P.x-q.pos.x,P.z-q.pos.z)<2.6)return ft(P.id);st(P.x+Hn(P.dir)*1.8,P.z+Ru(P.dir)*1.8,!0),P.want=!0}let C=new co,j=new be,fe=new k,de=!1,Pe=0,Ie=new AbortController,ce={signal:Ie.signal};function ue(){let P=C.ray.origin,F=C.ray.direction,X=0,ne=P.y<vn;for(let Re=1;Re<190;Re+=Re<40?.4:1){let Me=P.x+F.x*Re,ht=P.y+F.y*Re,xt=P.z+F.z*Re;if(ht<tn(Me,xt)){let kt=X,Be=Re;for(let Pt=0;Pt<7;Pt++){let rt=(kt+Be)/2;P.y+F.y*rt<tn(P.x+F.x*rt,P.z+F.z*rt)?Be=rt:kt=rt}return[P.x+F.x*Be,P.z+F.z*Be]}if(ne&&ht>vn)break;X=Re}let K=zt(46,X);return[P.x+F.x*K,P.z+F.z*K]}function Ce(P,F){let X=o.getBoundingClientRect();j.set((P.clientX-X.left)/X.width*2-1,1-(P.clientY-X.top)/X.height*2);let ne=(Re,Me)=>(fe.copy(Re.position),fe.y+=Me,fe.project(h),fe.z>1?1e9:mn((fe.x-j.x)*X.width/2,(fe.y-j.y)*X.height/2));if(F){let Re=dt.map(Me=>[Me,zt(ne(Me.m.root,1.4),ne(Me.m.root,2.9))]).sort((Me,ht)=>Me[1]-ht[1])[0];if(Re&&Re[1]<54&&mn(Re[0].x-q.pos.x,Re[0].z-q.pos.z)<26)return L(Re[0])}let K=We.filter(Re=>Re.on).map(Re=>[Re,ne(Re.m,Re.up)]).sort((Re,Me)=>Re[1]-Me[1])[0];if(K&&K[1]<K[0].px&&mn(K[0].x-q.pos.x,K[0].z-q.pos.z)<26)return st(K[0].x,K[0].z,!0);C.setFromCamera(j,h),st(...ue())}o.addEventListener("pointerdown",P=>{if(!(!P.isPrimary||Ne)){de=!0,Pe=performance.now();try{o.setPointerCapture(P.pointerId)}catch{}Ce(P,!0)}},ce),o.addEventListener("pointermove",P=>{Ge=P},ce);let Ge=null,B=()=>{de&&Ge&&!Ne&&performance.now()-Pe>160&&(Pe=performance.now(),dt.some(P=>P.want)||Ce(Ge))};["pointerup","pointercancel"].forEach(P=>o.addEventListener(P,()=>{de=!1,Ge=null},ce));let le={},ye={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};addEventListener("keydown",P=>{ye[P.key]&&!Ne&&!P.target.closest("input,select,textarea")&&(le[P.key]=1,P.preventDefault())},ce),addEventListener("keyup",P=>{delete le[P.key]},ce),addEventListener("blur",()=>{for(let P in le)delete le[P];de=!1},ce);function Ae(P){let F=0,X=0,ne=9,K=q.pos;if(!Ne)for(let Be in le)F+=ye[Be][0],X+=ye[Be][1];if(Ne)F=X=0;else if(F||X)q.target=null,dt.forEach(Be=>{Be.want=!1});else if(q.target){let Be=q.path[0];q.path.length>1&&mn(Be.x-K.x,Be.z-K.z)<.3&&(q.path.shift(),Be=q.path[0],q.best=1e9),F=Be.x-K.x,X=Be.z-K.z,ne=mn(F,X),ne<q.best-.02?(q.best=ne,q.stuck=0):q.stuck+=P,(q.path.length<2&&ne<.12||q.stuck>1.2)&&(q.target=null,F=X=0)}let Re=mn(F,X),Me=Re?Lu*gt(1,.88,q.wet)*zt(1,.35+(q.target&&q.path.length>1?9:ne)/1.2):0;if(q.speed+=(Me-q.speed)*zt(1,P*9),Re){F/=Re,X/=Re,q.dir+=Wo(q.dir,Ho(F,X))*zt(1,P*11);let Be=zt(q.speed*P,ne),[Pt,rt]=Tt(K.x+F*Be,K.z+X*Be);Fo(Pt,rt)||(Fo(Pt,K.z)?rt=K.z:Fo(K.x,rt)?Pt=K.x:(Pt=K.x,rt=K.z)),K.x=Pt,K.z=rt,q.idle=0}else q.idle+=P,(q.idle>.9||Ke)&&(q.dir+=Wo(q.dir,0)*zt(1,P*5));let ht=zt(1,q.speed/Lu),xt=q.phase;q.phase+=P*11.5*ht;let kt=tn(K.x,K.z);if(q.wet=Qe(-.9,-2.3,kt),q.swim+=((E?q.wet:0)-q.swim)*zt(1,P*5),q.y+=(kt+q.swim*1.15-q.y)*zt(1,P*12),ht>.3&&q.swim<.3&&Pu(xt/Gi)!==Pu(q.phase/Gi)){let Be=kt<vn-.02&&kt>-1.3;if(t(Be?420:q.wet?150:190,0,.07,Be?.025:.03,"triangle"),Be){let Pt=$[Z++%6];Pt.t=0,Pt.m.position.set(K.x,vn+.05,K.z),x.burst(9,[K.x,vn+.05,K.z],{color:"#f2ffff",up:2.1,out:.9,size:.13,grav:-7})}else{let Pt=bi(K.x,K.z),rt=Pt==="desert"?"#f0c888":Pt==="sea"?"#d8e8e0":kt>9.5?"#ffffff":kt<.42?"#f3dba6":null;rt&&x.burst(6,[K.x,kt+.05,K.z],{color:rt,up:.7,size:.28,life:.55,grav:-1})}}q.wet>.4&&(et-=P)<0&&(et=ht>.3?.28:.9,x.burst(3,[K.x+Hn(q.dir)*.3,q.y+2,K.z+Ru(q.dir)*.3],{color:"#e6fdff",up:1.1,out:.25,size:.17,life:1.9,kind:2,grav:.7})),q.cheer+=((xe<q.jump?1:0)-q.cheer)*zt(1,P*9),q.lift=xe<q.jump?Iu(Hn((q.jump-xe)*7))*.55*q.cheer:q.lift*.8,q.wave+=((q.idle>1.6&&q.idle%9<3.2&&!Ne?1:0)-q.wave)*zt(1,P*6),_.root.position.set(K.x,q.y,K.z),_.root.rotation.y=q.dir,_.update(xe,P,{phase:q.phase,walk:ht,cheer:q.cheer,wave:q.wave,lift:q.lift,swim:q.swim}),O.position.set(K.x,qo(K.x,K.z)+.05,K.z),O.scale.setScalar(1.15-q.lift*.5-q.swim*.2),uu.value.set(K.x,q.y+1.2,K.z);for(let Be of dt){let Pt=mn(K.x-Be.x,K.z-Be.z);if(Be.m.root.visible=Pt<60,Pt>60)continue;let rt=Pt<9?Ho(K.x-Be.x,K.z-Be.z):0;Be.dir+=Wo(Be.dir,rt)*zt(1,P*3),Be.m.root.rotation.y=Be.dir;let Jt=xe<q.jump&&Pt<8?1:0;if(Be.c+=(Jt-Be.c)*zt(1,P*8),Be.m.update(xe+Be.x,P,{phase:0,walk:0,cheer:Be.c,wave:!Ne&&xe%6<2.6&&Pt<22?1:0,lift:Be.c*Iu(Hn(xe*7))*.4,swim:0}),Be.sign.position.y=3.05+Hn(xe*3)*.1,!Ne){if(Pt<2.7){if(Be.want||Be.armed&&Be.auto){Be.want=Be.armed=!1,q.target=null,ft(Be.id);return}}else Pt>3.4&&(Be.armed=!0);if(Be.want&&!q.target&&Pt<4){Be.want=!1,ft(Be.id);return}}}(we+=P)>.2&&(we=0,re(K.x,K.z,bi(K.x,K.z)))}let Le=(P,F)=>{let X=document.createElement("canvas"),ne=X.getContext("2d"),K=F?"84px system-ui, sans-serif":"900 44px system-ui, sans-serif";ne.font=K,X.width=F?150:Math.ceil(ne.measureText(P).width)+56,X.height=F?150:72,ne.font=K,ne.textAlign="center",ne.textBaseline="middle",F?(ne.fillStyle="#ffffff",ne.beginPath(),ne.arc(75,66,62,0,7),ne.fill(),ne.beginPath(),ne.moveTo(56,118),ne.lineTo(75,148),ne.lineTo(94,118),ne.fill(),ne.fillStyle="#0b4a4d",ne.fillText(P,75,72)):(ne.fillStyle="#0b4a4d",ne.beginPath(),ne.roundRect(2,2,X.width-4,68,34),ne.fill(),ne.fillStyle="#ffffff",ne.fillText(P,X.width/2,38));let Re=new lr(X);Re.colorSpace=On;let Me=T(new or(new Ds({map:Re,depthWrite:!1,fog:!1,toneMapped:!1})));return Me.scale.set(X.width/X.height,1,1).multiplyScalar(F?1.7:.62),Me.renderOrder=7,Me},Ue=P=>{P&&(P.removeFromParent(),P.material.map.dispose(),P.material.dispose())},ct=(P,F)=>{ze.pos.set(P,0,F),ze.path=[],ze.wet=Qe(-.9,-2.3,tn(P,F)),ze.swim=Gd[ze.who]?ze.wet:0,ze.y=tn(P,F)+ze.swim*1.15};function Se(P,F,X,ne){ze&&(Ue(ze.say),Ue(ze.tag),Sr(ze.m.root),Sr(ze.spot),ze=null),P&&(ze={who:P,m:Eu(P),pos:new k,path:[],y:0,dir:0,phase:0,speed:0,cheer:0,lift:0,jump:0,sayT:0,say:null,away:!1,spot:N(),tag:Le(F)},u.add(ze.m.root,ze.tag),ct(X,ne))}function Q(P){if(!ze)return;let[F,X]=P,ne=mn(F-ze.pos.x,X-ze.pos.z);ne>16&&ct(F,X);let K=[];ne>1.2&&ne<=16&&K.push({x:F,z:X});for(let Re=2;Re+1<P.length;Re+=2)K.push({x:P[Re],z:P[Re+1]});!K.length&&ne>.25&&K.push({x:F,z:X}),ze.path=K}function A(P){let F=ze,X=F.pos,ne=0,K=X;for(let Be of F.path)ne+=mn(Be.x-K.x,Be.z-K.z),K=Be;let Re=0;if(F.path.length){let Be=F.path[0],Pt=Be.x-X.x,rt=Be.z-X.z,Jt=mn(Pt,rt);if(Re=Lu*gt(1,.88,F.wet)*zt(1,.35+ne/1.2),F.speed+=(Re-F.speed)*zt(1,P*9),Jt<.12)F.path.shift();else{let At=zt(F.speed*P,Jt);X.x+=Pt/Jt*At,X.z+=rt/Jt*At,F.dir+=Wo(F.dir,Ho(Pt,rt))*zt(1,P*11)}}else{F.speed+=(0-F.speed)*zt(1,P*9);let Be=Ho(q.pos.x-X.x,q.pos.z-X.z);mn(q.pos.x-X.x,q.pos.z-X.z)<8&&(F.dir+=Wo(F.dir,Be)*zt(1,P*3))}let Me=zt(1,F.speed/Lu),ht=tn(X.x,X.z);F.phase+=P*11.5*Me,F.wet=Qe(-.9,-2.3,ht),F.swim+=((Gd[F.who]?F.wet:0)-F.swim)*zt(1,P*5),F.y+=(ht+F.swim*1.15-F.y)*zt(1,P*12),F.cheer+=((xe<F.jump?1:0)-F.cheer)*zt(1,P*9),F.lift=xe<F.jump?Iu(Hn((F.jump-xe)*7))*.55*F.cheer:F.lift*.8;let xt=mn(X.x-q.pos.x,X.z-q.pos.z),kt=xt<60;F.m.root.visible=F.tag.visible=F.spot.visible=kt,F.say&&(F.say.visible=kt,xe>F.sayT&&(Ue(F.say),F.say=null)),kt&&(F.m.root.position.set(X.x,F.y,X.z),F.m.root.rotation.y=F.dir,F.m.update(xe+.7,P,{phase:F.phase,walk:Me,cheer:F.cheer,wave:F.sayT>xe?1:0,lift:F.lift,swim:F.swim}),F.spot.position.set(X.x,qo(X.x,X.z)+.05,X.z),F.tag.position.set(X.x,F.y+F.lift+2.95,X.z),F.tag.material.opacity=F.away?.5:1,F.say&&F.say.position.set(X.x,F.y+4.1+Hn(xe*4)*.08,X.z))}let I=P=>(P.scale.setScalar(1.15),P),U={shell:P=>{let F=new nt(Lm(P.color),new pn({vertexColors:!0,shininess:60,specular:"#666666",side:sn}));return F.castShadow=!0,{spin:I(F),glow:1.9,up:0,float:.7,r:1.15,px:46}},jar:()=>({spin:I(Em()),glow:2,up:0,float:.72,r:1.15,px:46}),bloom:()=>({spin:I(Cm()),glow:2,up:0,float:.8,r:1.15,px:46}),star:P=>({spin:I(Rm(P.color)),glow:2.2,up:0,float:.9,r:1.15,px:46}),gate:()=>({still:new Et,r:2.4,up:1,px:80})};function J(P){let F=U[P.kind](P),X=new Et;if(X.add(F.spin||F.still),F.glow){let Me=w(F.glow);F.g=Me,X.add(Me)}let[ne,K]=P.at,Re={...P,...F,m:X,x:ne,z:K,on:!0,armed:!0,fly:0,y:qo(ne,K)};return X.position.set(ne,Re.y+(F.float||0),K),u.add(X),We.push(Re),Re}let ae=P=>We.find(F=>F.id===P);function he(P,F){let X=ae(P);!X||X.fly||(X.on=!1,X.fly=1e-4,X.mate=!!(F&&ze),X.mate?ze.jump=xe+.45:(q.jump=xe+.45,He(16,1.6)),x.burst(26,[X.x,X.y+.6,X.z],{color:X.color||"#ffd873",up:2.2,out:1.6,size:.3,life:1.1,kind:1,grav:-1.5}))}function me(P){let F=q.pos;We=We.filter(ne=>!ne.gone);for(let ne=0;ne<We.length;ne++){let K=We[ne];if(K.fly){K.fly+=P*1.7;let Me=zt(1,K.fly),ht=K.mate&&ze?ze.pos:q.pos;K.m.position.set(gt(K.x,ht.x,Me),K.y+.6+Hn(Me*Gi*.6)*2.3,gt(K.z,ht.z,Me)),K.m.scale.setScalar(Kn(.001,1-Me**3)),K.spin&&(K.spin.rotation.y+=P*14),Me>=1&&(K.fly=0,K.gone=!0,Sr(K.m));continue}let Re=mn(F.x-K.x,F.z-K.z);K.m.visible=Re<70,!(Re>70)&&(K.spin&&(K.m.position.y=K.y+K.float+Hn(xe*2.2+ne)*.09,K.spin.rotation.y=Hn(xe*1.1+ne)*.55),K.g&&K.g.scale.setScalar(K.glow*(1+Hn(xe*3+ne)*.1)),!(!K.on||Ne)&&(Re<K.r?K.armed&&(K.armed=!1,q.target=null,ft(K.id)):Re>K.r+.35&&(K.armed=!0)))}V+=P*1.6,z.material.opacity=q.target?.55+.35*Hn(xe*8):Kn(0,z.material.opacity-P*4),z.scale.setScalar(1+Kn(0,.7-V)*1.2),$.forEach(ne=>{ne.t+=P*1.1,ne.m.material.opacity=Kn(0,.5*(1-ne.t)),ne.m.scale.setScalar(.5+ne.t*1.1),ne.m.visible=ne.t<1});let X=pe?mn(pe[0]-F.x,pe[1]-F.z):0;if(te.visible=!Ne&&X>4.2,te.visible){let ne=Ho(pe[0]-F.x,pe[1]-F.z),K=2+Hn(xe*5)*.12,Re=F.x+Hn(ne)*K,Me=F.z+Ru(ne)*K;te.position.set(Re,Kn(qo(Re,Me),q.y-.6)+.4,Me),te.rotation.y=ne}De<3?(De+=P,Je.forEach((ne,K)=>{ne.on&&(ne.vy=Kn(ne.vy-5*P,-1.6),ne.x+=ne.vx*P,ne.y+=ne.vy*P,ne.z+=ne.vz*P),oe.position.set(ne.x,ne.y,ne.z),oe.rotation.set(ne.r+xe*5,ne.r*2,xe*4+ne.r),oe.scale.setScalar(ne.on?zt(1,(3-De)*2):0),oe.updateMatrix(),ge.setMatrixAt(K,oe.matrix)}),ge.instanceMatrix.needsUpdate=!0):ge.visible=!1}let _e=new k,je=new k,it=v.air.dir.value,Nt=new k,Ft=new k,nn=1,Cn=1,Zt=11,Nn=-1,mi=0,Wn=0;function Ti(){let P=i.clientWidth||innerWidth,F=i.clientHeight||innerHeight;nn=zt(1,Kn(0,(1.25-P/F)/.75)),h.aspect=P/F,h.fov=gt(42,52,nn),h.updateProjectionMatrix(),Cn=Math.tan(h.fov*Gi/360)*h.aspect*1.12;let X=Du[c];l.setPixelRatio(zt(devicePixelRatio||1,X.ratio)),l.setSize(P,F,!1);let ne=o.width,K=o.height;x.size(K*.5*h.projectionMatrix.elements[5]),v.resize(),X.mirror&&m.size(ne*X.mirror,K*X.mirror),y&&y.level!==c&&(y.dispose(),y=null),X.post&&!y&&(y=t0(l,u,h,p,X.post),y.level=c),y&&y.size(ne,K)}let os=0,Js=()=>{for(let P=-20;P<=6;P+=3)for(let F=-12;F<=12;F+=3)if(tn(q.pos.x+F,q.pos.z+P)<-.15)return!0;return!1};function Ks(){l.info.reset(),l.shadowMap.needsUpdate=!0,Wn++%20===0&&(os=Du[c].mirror&&h.position.y>vn+.3&&Js()?1:0),m.on.value=os,os&&m.render(l,u,h,Du[c].every),y?y.render(xe):(l.setRenderTarget(null),l.render(u,h))}addEventListener("resize",Ti,ce),Ti();function Cs(P,F){let X=q.pos,ne=Ke?.78:1,K=Qe(-.7,-2.4,tn(X.x,X.z)),Re=Qe(-4,-7.5,tn(X.x,X.z)),Me=gt(11.4,13.2,nn)*ne*gt(1,.86,K),ht=gt(6.6,7.9,nn)*ne;ht=gt(ht,gt(2.1,4.3,Re),K);let xt=F?1:1-Math.exp(-P*3.2),kt=q.y+ht,Be=X.x,Pt=q.y+(Ke?gt(.9,-1.3,nn):gt(1.3,1.5,nn)),rt=X.z-(Ke?0:1.1),Jt=X.x,At=X.z+Me;if(pt){let[$o,g0,x0]=pt;Be=gt(X.x,$o,.7),Pt=gt(q.y+1,g0,.7),rt=gt(X.z,x0,.7),At=X.z+Me*1.25,kt=q.y+ht*1.15}K>.9&&(kt=zt(kt,vn-.7));for(let $o of[.3,.5,.75,1])kt=Kn(kt,q.y+1+(tn(Jt,gt(X.z,At,$o))+.7-q.y-1)/$o);_e.lerp(fe.set(Be,Pt,rt),xt),je.lerp(fe.set(Jt,kt,At),xt),h.position.copy(je),h.position.y=Kn(h.position.y,tn(h.position.x,h.position.z)+.6),h.lookAt(_e),Zt=Me;let Vt=Qe(.12,-.12,h.position.y-vn);v.breathe(X.x,X.z,Vt);let an=v.air,It=an.k;v.hero.value.set(X.x,q.y,X.z,K*(1-Vt)),u.fog.color.copy(an.haze.value),u.fog.near=It[4],u.fog.far=It[5],f.color.copy(an.sky.value),f.groundColor.copy(an.soil.value),f.intensity=It[1],p.color.copy(an.sun.value),p.intensity=It[0],g.intensity=It[2],y&&(y.air.beam.value=It[3],y.air.beamC.value.copy(an.sun.value),y.air.glow.value=.4);let un=34/p.shadow.mapSize.x;Nt.set(0,1,0).cross(it).normalize(),Ft.copy(it).cross(Nt),fe.set(X.x,q.y,X.z-3);let gi=fe.dot(Nt),Xo=fe.dot(Ft),m0=fe.dot(it);fe.copy(Nt).multiplyScalar(Math.round(gi/un)*un).addScaledVector(Ft,Math.round(Xo/un)*un).addScaledVector(it,m0),p.target.position.copy(fe),p.position.copy(fe).addScaledVector(it,25),p.target.updateMatrixWorld(),((Nn>=0?Vt>.5:!0)!=Nn>.5||mi!==vt())&&(Nn=Vt,mi=vt(),Fe()),Nn=Vt}let vt=()=>{let P=bi(q.pos.x,q.pos.z);return Nn>.5?"sea":P==="mount"&&q.y>8.5?"snow":P==="sea"?"isle":P},cn=0,R=[],H=0,se=0,ee={fps:0,get level(){return c}},ie=()=>{let P=c<2;l.shadowMap.enabled!==P&&(l.shadowMap.enabled=p.castShadow=P,u.traverse(F=>{[].concat(F.material||[]).forEach(X=>{X.needsUpdate=!0})})),v.setLevel(c),Ti(),Fe()};function ke(P){if(P>1||document.hidden){R=[];return}if(cn+=P,!(cn<3)&&(R.push(P),!(R.length<30))){if(R.sort((F,X)=>F-X),ee.fps=Math.round(1/R[15]),R=[],H=ee.fps<27?H+1:0,se=c===3&&ee.fps<14?se+1:0,se>=4){se=-1e9,r();return}if(H>=2&&c<3&&s===void 0){c++,H=0,cn=0;try{sessionStorage.setItem(i0,c)}catch{}ie()}}}let tt=P=>{xe+=P,d.value=xe,B(),Ae(P),ze&&A(P),me(P),Cs(P),v.update(xe,P,q.pos,h.position,Cn,Zt),wt.meti===2&&e==="meti"&&v.gem(fe.set(q.pos.x+1.15,q.y+q.lift+2.35+Hn(xe*2)*.06,q.pos.z+.2)),x.center.copy(q.pos).setY(q.y),x.update()};function Fe(){let P=(Re,Me)=>Re+Math.random()*(Me-Re),F=(Re,Me)=>()=>[P(-14,14),P(Re,Me),P(-14,14)],X=Re=>()=>[P(-Re,Re),P(-Re,Re)*.5,P(-Re,Re)],ne=(Re,Me,ht=.07)=>({n:Re,at:F(.4,5),v:X(.18),color:Me,life:9,size:ht,kind:0}),K={n:26,at:F(2.5,5),v:()=>[P(.2,.6),P(-.5,-.3),P(-.1,.3)],color:["#ffd0e2","#fff1c4","#c8ee7a"],life:7,size:.11,kind:3};x.ambient({isle:[ne(90,"#fff3c0"),K],desert:[ne(80,"#ffe1a6"),{n:70,at:F(.1,1.6),v:()=>[P(1,2.4),P(-.05,.15),P(-.2,.3)],color:"#f6d49a",life:4,size:.3,kind:3}],mount:[ne(80,"#f2ffd8"),{...K,color:["#9fd06a","#dff0a0","#ffd0e2"]}],snow:[{n:240,at:F(1,8),v:()=>[P(-.3,.5),P(-1.1,-.6),P(-.2,.3)],color:"#ffffff",life:7,size:.13,kind:3},ne(40,"#ffffff")],sea:[{n:110,at:F(-.5,2),v:()=>[P(-.05,.05),P(.4,.9),0],color:"#dffcff",life:6,size:.17,kind:2},ne(110,"#bff6ff",.08),{n:36,at:F(.4,4),v:X(.15),color:["#9fe8ff","#d9a8ff","#c8ffd8"],life:8,size:.32,kind:1}]}[vt()],Du[c].bits)}let Ve=0,ut=P=>{if(!Te)return;let F=Ve?(P-Ve)/1e3:.016;Ve=P;let X=zt(F,.1);for(;X>0;){let ne=zt(X,.034);tt(ne),X-=ne}Ks(),ke(F)};l.setAnimationLoop(ut),o.addEventListener("webglcontextlost",P=>{P.preventDefault(),Oe||a()},ce);let yt=(P,F)=>{q.pos.set(P,0,F),q.wet=Qe(-.9,-2.3,tn(P,F)),q.swim=E?q.wet:0,q.y=tn(P,F)+q.swim*1.15,q.dir=0,q.target=null,q.speed=0,We.forEach(X=>{X.armed=mn(X.x-P,X.z-F)>X.r+.35}),dt.forEach(X=>{X.armed=!0,X.want=!1}),Nn=tn(P,F)<-2.6?1:0,mi="",Cs(0,!0),v.refresh(q.pos,Cn,Zt,!0),Ve=0,cn=0,R=[]},Ut=()=>{bt=[...dt.map(P=>[P.x,P.z,.75]),...Object.values(at.gate).map(([P,F])=>[P,F,1.15])],wt.meti||bt.push(v.door),Ld(bt)};return{kind:"3d",walkTo:st,walkNpc:P=>L(dt.find(F=>F.id===P)),step:tt,info:ee,me:q,items:()=>We,npcs:()=>dt,loop:P=>l.setAnimationLoop(P?ut:null),gl:l,render:Ks,scene:u,cam:h,land:v,setLevel(P){s=c=P,ie()},get post(){return y},enter({pos:P,list:F,npcs:X,touch:ne,moved:K,done:Re,lit:Me}){We.forEach(ht=>Sr(ht.m)),We=[],dt.forEach(ht=>Sr(ht.m.root)),ft=ne,re=K,dt=X.map(({id:ht,at:[xt,kt],sign:Be,auto:Pt})=>{let rt=Eu(ht),Jt=new or(W(Be));return Jt.scale.setScalar(1.15),Jt.renderOrder=6,rt.root.add(T(Jt)),rt.root.position.set(xt,tn(xt,kt),kt),u.add(rt.root),{id:ht,m:rt,x:xt,z:kt,dir:0,c:0,sign:Jt,auto:Pt,armed:!0,want:!1}});for(let ht in Re)Re[ht]&&(wt[ht]=1,v.wake(ht,!0));for(let ht in Me)v.lit(ht,Me[ht]);Ut(),F.forEach(J),Te=!0,Ke=!1,pt=null,yt(...P)},travel(P,F){yt(P,F),re(P,F,bi(P,F))},add:J,collect:he,aim(P){pe=P},lit:(P,F)=>v.lit(P,F),mark(P,F,X){let ne=dt.find(K=>K.id===P);ne&&(ne.sign.material=W(F),ne.auto=X)},wake(P,F){let[X,ne]=at.mark[P];wt[P]=2,Ut(),v.wake(P),pt=[X,tn(X,ne)+{lumo:6,tito:2.4,nahla:2.4,meti:1.4}[P],ne];let K=setTimeout(()=>{Oe||(pt=null,Ke=!0,q.jump=xe+3.4,ze&&(ze.jump=xe+3.4),q.idle=1,He(ve,3.2),F())},2600);Ie.signal.addEventListener("abort",()=>clearTimeout(K))},buddy:Se,buddyTo:Q,get bud(){return ze},buddyAway(P){ze&&(ze.away=P)},say(P,F){F||!ze||(Ue(ze.say),ze.say=Le(P,!0),u.add(ze.say),ze.sayT=xe+4)},off(P){let F=ae(P);F&&(F.on=!1)},cheer(P){q.jump=xe+(P?3.6:.9),He(P?ve:24,P?3.2:2)},wide(){Ke=!1,pt=null},pause(P){if(Ne=P,P){q.target=null,de=!1;for(let F in le)delete le[F]}},destroy(){Oe=!0,Ie.abort(),l.setAnimationLoop(null),Sr(u),y&&y.dispose(),m.dispose(),b.dispose(),Object.values(D).forEach(P=>{P.map.dispose(),P.dispose()}),l.dispose(),l.forceContextLoss(),o.remove()}}}var gM={isle:["lumo-islands.png",0,0,2,2],desert:["desert-islands.png",0,0,2,2],mount:["nahla-islands.png",0,0,2,2],sea:["sea-islands.png",1,0,2,2]},xM=[[26,60],[52,42],[76,62]],vM={shell:"\u{1F41A}",jar:"\u{1F3FA}",bloom:"\u{1F338}",star:"\u2B50",gate:"\u{1F512}"};function r0(i,{asset:e,svg:t,name:n,label:s,region:r}){let a=document.createElement("div");a.className="adv-flat",i.prepend(a);let o=!0,l=()=>{},c=()=>{},u="isle",h=[],d=[],f="",p={},g={},m=null;a.addEventListener("click",w=>{if(o)return;let M=w.target.closest("[data-it]"),v=w.target.closest("[data-r]");M?l(M.dataset.it):v&&x(v.dataset.r)});let x=w=>{u=w,y.region=w;let M=at.npc[yu[w]];y.pos.x=M[0],y.pos.z=M[1],b(),c(M[0],M[1],w)},y={pos:{x:0,z:0},region:"isle"},T=(w,M,v)=>`<button type="button" class="adv-it ${w.kind}" data-it="${w.id}" aria-label="${s(w)}" style="left:${M}%;top:${v}%">${w.kind==="gate"&&(p[f]||0)>=3?"\u{1F513}":vM[w.kind]}</button>`;function b(){let[w,M,v,_,E]=gM[u],S=h.find(O=>ai[O.id]===u),N=d.filter(O=>O.region===u);a.dataset.p=u,a.innerHTML=`<div class="adv-isle" style="background-image:url('${e(w)}');background-size:${_*100}% ${E*100}%;background-position:${M*100}% ${v*100}%">${N.map(O=>T(O,...O.kind==="gate"?[50,48]:xM[O.n])).join("")}</div>${S?`<button type="button" class="adv-npc" data-it="${S.id}" aria-label="${n(S.id)}">${t(S.id,"hello",96)}<i>${S.sign}</i></button>`:`<div class="adv-npc">${t(f,"happy",96)}</div>`}<nav class="adv-regs">${No.map(O=>`<button type="button" data-r="${O}" ${O===u?'aria-current="true"':""}>${r(O)}</button>`).join("")}</nav>${m?`<div class="adv-mate ${m.region===u?"":"far"} ${m.away?"away":""}">${t(m.who,"happy",m.region===u?84:44)}<b>${m.name}</b>${m.region===u?"":`<small>${r(m.region)}</small>`}${m.say?`<i>${m.say}</i>`:""}</div>`:""}`}return{kind:"flat",info:{},me:y,go:x,enter({pos:w,region:M,list:v,npcs:_,touch:E,moved:S,lit:N,hero:O}){l=E,c=S,f=O,p={...N},h=_,d=v.slice(),x(M||"isle")},get bud(){return m},buddy(w,M,v,_){m=w?{who:w,name:M.replace(/[<&]/g,""),pos:{x:v,z:_},region:bi(v,_)}:null,b()},buddyTo(w){if(!m)return;let M=w.length,v=w[M-2],_=w[M-1],E=bi(v,_);m.pos={x:v,z:_},E!==m.region&&(m.region=E,b())},buddyAway(w){m&&!!m.away!==w&&(m.away=w,b())},say(w,M){if(M||!m)return;let v=m;v.say=w,b(),clearTimeout(v.t),v.t=setTimeout(()=>{v.say=null,m===v&&a.isConnected&&b()},4e3)},add(w){d.push(w),b()},collect(w){let M=a.querySelector(`[data-it="${w}"]`);d=d.filter(v=>v.id!==w),M&&M.classList.add("gone")},off(){},aim(){},lit(w,M){p[w]=M,u===ai[w]&&b()},mark(w,M,v){let _=h.find(E=>E.id===w);_&&(_.sign=M,_.auto=v,b())},travel(w,M,v){x(v)},wide(){},wake(w,M){g[w]=1,a.classList.remove("hop"),a.offsetWidth,a.classList.add("hop"),setTimeout(M,300)},cheer(){a.classList.remove("hop"),a.offsetWidth,a.classList.add("hop")},pause(w){o=w},destroy(){a.remove()}}}var Sa=["\u{1F44B}","\u{1F64C}","\u{1F198}","\u270B","\u{1F44F}","\u{1F64F}","\u{1F44D}","\u{1F44E}"];function a0(i,e,{onRoom:t,onPos:n,onSay:s,onEnd:r,onLine:a}){let o=!1,l={},c=!1,u=0,h=0,d=null,f=!1,p=0,g=0,m=0,x=null,y=0,T=e.side?e.hero:null,b="realtime:duo-"+e.channel,w=(z,V)=>{for(let $ in V)z[$]=Array.isArray(V[$])&&$!=="at"?[...new Set([...z[$]||[],...V[$]])]:V[$];return z};async function M(){if(o||c)return;c=!0,u=Date.now();let z=l;l={};let V=Object.keys(z).length>0;try{let $=await i.duo.sync(e.id,T,x?{...z,at:x}:z);if(o)return;h>=2&&a(!0),h=0,V&&E("n",1),t($)}catch($){if(o)return;if($.status>=400&&$.status<500&&$.status!==408&&$.status!==429){v($.message);return}l=w(z,l),++h===2&&a(!1)}finally{c=!1}}let v=z=>{Y(),r(z)},_=(z,V,$)=>{d&&d.readyState===1&&d.send(JSON.stringify({topic:z,event:V,payload:$,ref:String(++p)}))};function E(z,V){return f?(_(b,"broadcast",{type:"broadcast",event:"m",payload:{s:e.side,k:z,v:V}}),!0):!1}function S(){if(o||!i.duo.live)return;try{d=new WebSocket(i.duo.live)}catch{d=null;return}let z=d;z.onopen=()=>{m=Date.now(),_(b,"phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},postgres_changes:[],private:!1}})},z.onmessage=V=>{let $;try{$=JSON.parse(V.data)}catch{return}if(o||$.topic!==b)return;if($.event==="phx_reply"){let te=$.payload&&$.payload.status==="ok";te&&!f?(f=!0,g=0,E("n",1)):te||z.close();return}if($.event==="phx_error"||$.event==="phx_close")return z.close();if($.event!=="broadcast")return;let Z=$.payload&&$.payload.payload;!Z||Z.s!==1-e.side||(Z.k==="p"&&Array.isArray(Z.v)&&Z.v.length<40&&Z.v.every(te=>Number.isFinite(te)&&Math.abs(te)<=80)?n(Z.v):Z.k==="e"&&Sa[Z.v]?s(Z.v):Z.k==="n"&&(u=Math.min(u,Date.now()-11500)))},z.onclose=()=>{d===z&&(d=null,f=!1,o||(g++,O(S,Math.min(3e4,1500*g))))},z.onerror=()=>{}}let N=new Set,O=(z,V)=>{let $=setTimeout(()=>{N.delete($),o||z()},V);N.add($)},D=setInterval(()=>{let z=Date.now();(Object.keys(l).length?z-u>(h?3e3:0):z-u>(f?12e3:3500))&&M(),d&&z-m>25e3&&(m=z,_("phoenix","heartbeat",{}))},500),W=()=>{document.hidden||(u=0,d||S())};document.addEventListener("visibilitychange",W),addEventListener("online",W);function Y(){o||(o=!0,clearInterval(D),N.forEach(clearTimeout),document.removeEventListener("visibilitychange",W),removeEventListener("online",W),d&&(d.onclose=null,d.close(),d=null))}return S(),{get up(){return f},get offline(){return h>=2},push(z){w(l,z),M()},sync:M,hero(z){T=z,M()},say(z){return E("e",z)},drop(){d&&d.close()},pos(z){x=[z[0],z[1]];let V=Date.now();return V-y<350?!1:(E("p",z)&&(y=V),!0)},close(z){!o&&z&&i.duo.sync(e.id,T,{...l,out:!0}).catch(()=>{}),Y()}}}var As=8,bn=qt*2/As,{min:o0,max:oT,hypot:_M,floor:yM,round:MM}=Math,as=[-62,78,-74,74],Nu=as[1]-as[0],Wd=as[3]-as[2],Uu={isle:[-4,-4],desert:[47,-13],mount:[-6,-46],sea:[0,44]},l0={isle:[-6,-13],desert:[47,-28],mount:[-6,-63],sea:[2,66]},Hd=0,c0=new Uint8Array(bn*bn);function bM(){if(Hd)return;let i=Bi();for(let e=0;e<bn;e++)for(let t=0;t<bn;t++){let n=0;for(let s=1;s<As*2;s+=3)for(let r=1;r<As*2;r+=3)n+=i.walk[(e*As*2+s)*Ze+t*As*2+r];n>5&&(c0[e*bn+t]=1,Hd++)}}function u0(i){bM();let e=new Uint8Array(bn*bn);return String(i||"").split("").forEach((t,n)=>{let s=parseInt(t,16)||0;for(let r=0;r<4;r++)s>>r&1&&n*4+r<bn*bn&&(e[n*4+r]=1)}),{on:e,look(t,n){let s=!1;for(let r=0;r<bn;r++)for(let a=0;a<bn;a++){let o=r*bn+a;!e[o]&&_M((a+.5)*As-qt-t,(r+.5)*As-qt-n)<11.5&&(e[o]=1,s=!0)}return s},text(){let t="";for(let n=0;n<bn*bn;n+=4)t+=(e[n]|e[n+1]<<1|e[n+2]<<2|e[n+3]<<3).toString(16);return t},share(){let t=0;for(let n=0;n<bn*bn;n++)c0[n]&&e[n]&&t++;return MM(t/Hd*100)}}}var SM=([i,e])=>[(i-as[0])/Nu*100,(e-as[2])/Wd*100],h0=SM,d0=Nu/Wd,Vd=null;function wM(){if(Vd)return Vd;let i=Bi(),e=Od(),t=document.createElement("canvas"),n=Nu*2,s=Wd*2;t.width=n,t.height=s;let r=t.getContext("2d"),a=r.createImageData(n,s),o=a.data,l=(as[0]+qt)*2,c=(as[2]+qt)*2,u=d=>(d/=255,(d<=.0031308?d*12.92:1.055*d**(1/2.4)-.055)*255),h=Uint8Array.from({length:256},(d,f)=>u(f));for(let d=0;d<s;d++)for(let f=0;f<n;f++){let p=(d+c)*Ze+f+l,g=i.H[p],m=(d*n+f)*4,x=e.M[p*4]/255,y=e.M[p*4+1]/255,T=e.M[p*4+2]/255,b=1+(e.No[p*3]*-.55+e.No[p*3+2]*-.35)*.9;for(let w=0;w<3;w++){let M=h[e.S[p*3+w]];if(M+=(h[e.G[p*3+w]]-M)*x,M+=(h[e.R[p*3+w]]-M)*y*.8,M+=([244,250,255][w]-M)*T,M*=b,g<vn){let v=o0(1,.45+(vn-g)/9),_=[[120,220,222],[28,122,178]],E=_[0][w]+(_[1][w]-_[0][w])*o0(1,(vn-g)/8);M+=(E*(.92+.08*b)-M)*v}else g<.05&&(M=252);o[m+w]=M}o[m+3]=255}return r.putImageData(a,0,0),Vd=t}function f0(i,e){let t=wM(),n=3,s=i.width=t.width*n/1.5|0,r=i.height=t.height*n/1.5|0,a=i.getContext("2d"),o=s/Nu;a.imageSmoothingQuality="high",a.drawImage(t,0,0,s,r);let l=(p,g)=>[(p-as[0])*o,(g-as[2])*o],c=(p,g)=>{let m=Math.sin(p*127.1+g*311.7)*43758.5;return m-yM(m)},u=[];for(let p=0;p<bn;p++)for(let g=0;g<bn;g++)if(!e.on[p*bn+g])for(let m=0;m<3;m++)u.push([...l((g+c(g,p+m*7))*As-qt,(p+c(p+40,g+m*5))*As-qt),(5.4+2.6*c(g+m,p))*o]);let h=(p,g,m,x)=>{p.beginPath(),u.forEach(([y,T,b])=>{p.moveTo(y+g+b*x,T+m),p.arc(y+g,T+m,b*x,0,7)})},d=document.createElement("canvas");d.width=s,d.height=r;let f=d.getContext("2d");h(f,0,0,1),f.fill(),f.globalCompositeOperation="source-in",f.drawImage(t,0,0,s,r),f.globalCompositeOperation="source-atop",f.fillStyle="rgba(214,232,242,.74)",f.fillRect(0,0,s,r),a.fillStyle="rgba(30,90,120,.35)",h(a,0,.9*o,1.02),a.fill(),a.drawImage(d,0,0),u.forEach(([p,g,m],x)=>{x%11||[[0,.5,"#b9d5e4"],[0,0,"#ffffff"]].forEach(([,y,T])=>{a.fillStyle=T,a.beginPath(),[[-.62,.1,.34],[0,-.12,.5],[.62,.08,.36]].forEach(([b,w,M])=>{a.moveTo(p+(b+M)*m,g+(w+y*.2)*m),a.arc(p+b*m,g+(w+y*.2)*m,M*m,0,7)}),a.fill()})})}var Es=[523,587,659,784,1047],Cr=["meti","tito","nahla","lumo"],Rr={lumo:"shell",tito:"jar",nahla:"bloom",meti:"star"},p0={lumo:["#ff8fb1","#ffb14a","#b58cff"],tito:["#d9793f","#d9793f","#d9793f"],nahla:["#c05be0","#c05be0","#c05be0"],meti:["#ff7d4d","#ffcf3f","#ff6fa0"]},TM={id:{title:"Dunia Metiq",pick:"Kamu mau jadi siapa?",go:"Berangkat",cont:"Lanjutkan",next:"Lanjut",check:"Periksa",again:"Main lagi",other:"Jadi tokoh lain",free:"Jelajahi dunia",home:"Ke halaman Main",close:"Tutup",exit:"Keluar",sound:"Suara",map:"Peta",hear:"Dengarkan soal",type:"Ketik jawaban",del:"Hapus",start:"Mulai",later:"Nanti dulu",yes:"Siap!",done:"Selesai",quest:{meti:"Mutiara yang Hilang",tito:"Mata Air yang Tidur",nahla:"Bunga di Puncak Gunung",lumo:"Mercusuar yang Padam"},region:{isle:"Pulau Lumo",desert:"Gurun Tito",mount:"Gunung Nahla",sea:"Laut Dalam Meti"},side:{isle:"di pulau tengah",desert:"di sebelah timur",mount:"di sebelah utara",sea:"di laut selatan"},gate:{meti:"gua mutiara",tito:"mata air",nahla:"puncak gunung",lumo:"mercusuar"},it:{shell:"Kerang",jar:"Guci air",bloom:"Bunga",star:"Bintang laut",gate:"Tugu kunci"},many:{shell:"3 kerang",jar:"3 guci air",bloom:"3 bunga",star:"3 bintang laut"},goal:{find:(i,e)=>`Cari ${i} ${e}`,meet:(i,e)=>`Temui ${i} di ${e}`,get:i=>`Kumpulkan ${i}`,back:i=>`Kembali ke ${i}`,gate:i=>`Pergi ke ${i}`,free:"Jelajahi dunia Metiq"},tip:"Ketuk tempat yang ingin dituju",tipFlat:"Pilih wilayah, lalu ketuk temanmu",fresh:"Tempat baru",need:i=>`Perlu 3 kunci. Kamu punya ${i}.`,intro:{meti:["Aku Meti. Mutiaraku terkunci di dalam gua, jadi laut dalam kehilangan cahayanya.","Tito, Nahla, dan Lumo masing-masing menyimpan satu kunci. Ayo temui mereka!"],tito:["Aku Tito. Mata air di gurunku berhenti mengalir.","Meti, Nahla, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"],nahla:["Aku Nahla. Bunga besar di puncak gunungku tidak mau mekar.","Meti, Tito, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"],lumo:["Aku Lumo. Mercusuarku padam, jadi perahu sulit mencari jalan pulang.","Meti, Tito, dan Nahla masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"]},task:{lumo:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong carikan 3 kerang di pulauku, ya.`],tito:i=>[`Hai, ${i}! Kunci itu ada padaku. Tiga guci airku tertinggal di gurun. Tolong ambilkan, ya.`],nahla:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong petikkan 3 bunga di lereng gunung, ya.`],meti:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong carikan 3 bintang laut di dasar laut, ya.`]},each:i=>`Setiap benda punya satu soal dari bab ${i}. Ikuti panah kuning.`,left:(i,e)=>`Masih kurang ${i} ${e}. Ikuti panah kuning, ya.`,thanks:["Terima kasih! Ini kuncinya untukmu."],after:i=>`Terima kasih sudah membantu. Sekarang coba cari ${i}.`,afterAll:i=>`Kuncimu sudah lengkap. Pergilah ke ${i}!`,full:i=>["Tiga kunci sudah lengkap!",`Sekarang ayo ke ${i}.`],calm:["Senang bertemu kamu! Jelajahi dunia ini sesukamu."],helmet:"Aku pakai helm dulu supaya bisa berenang di bawah air!",walkSea:{meti:"Di dasar laut aku tetap berjalan dengan delapan lenganku!",lumo:"Aku melompat-lompat saja di dasar laut!"},ex:"Kunci pertama: lihat caraku",exNew:"Pelajaran baru: lihat caranya dulu",exBtn:"Aku mengerti",key2:"Kunci kedua: giliranmu",key3:"Kunci ketiga",ok:["Hebat!","Benar!","Pintar!","Mantap!"],no:"Belum tepat. Coba sekali lagi, ya.",near1:"Hampir! Selisihnya cuma 1. Hitung sekali lagi.",near2:"Hampir! Coba cek letak angka puluhan dan satuannya.",ans:"Jawabannya",how:"Begini caranya",saved:"Benda ini tetap untukmu. Lanjut, yuk!",opened:i=>`Terbuka juga di Belajar: ${i}`,openedCh:i=>`Bab baru terbuka di Belajar: ${i}`,gameT:i=>`Mainkan ${i}`,gameP:"Berapa pun poinmu, kunci ini akan terbuka.",gameEnd:i=>`Selesai! Kamu dapat ${i} poin.`,end:{meti:"Mutiaranya ketemu!",tito:"Mata airnya mengalir lagi!",nahla:"Bunganya mekar!",lumo:"Mercusuarnya menyala!"},gain:i=>`+${i} bintang`,noGain:"Bintang misi ini sudah pernah kamu dapat.",guest:"Masuk sebagai siswa agar bintang dan jawabanmu tersimpan.",trained:"Yang kamu latih",flat:"HP ini lebih lancar memakai peta datar. Misinya tetap sama.",count:(i,e)=>`${i} dari ${e}`,load:"Menyiapkan dunia",duo:{btn:"Main berdua",more:i=>`Lanjutkan bersama ${i}`,title:"Main berdua",off:"Main berdua belum dinyalakan. Minta gurumu menyalakannya di Pengaturan kelas, atau minta Ayah/Bunda di halaman Anak saya untuk main dengan kakak atau adik.",safe:"Bermainlah hanya dengan teman atau saudara yang kamu kenal. Jangan berikan kodemu ke orang lain.",make:"Buat kode",makeP:i=>`Kamu memimpin misi ${i}`,have:"Aku punya kode",haveP:"Ketik kode dari temanmu",code:"Kode bermain",wait:"Beri tahu temanmu 4 angka ini. Menunggu temanmu\u2026",picking:i=>`${i} bergabung! ${i} sedang memilih tokoh\u2026`,enter:"Masukkan 4 angka",join:"Gabung",bad:"Kode tidak cocok. Periksa lagi, ya.",many:"Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.",back:"Kembali",cancel:"Batal",pick:i=>`Kamu bermain dengan ${i}. Kamu mau jadi siapa?`,taken:i=>`Dipakai ${i}`,net:"Belum tersambung. Periksa internetmu, lalu coba lagi.",intro:i=>`Kita bermain berdua dengan ${i}! Semua benda dan kunci milik bersama.`,hero:(i,e,t)=>`${i} ikut bersama kita. Kumpulkan ${e} di ${t}, lalu kuncinya langsung terbuka.`,lockP:"Di tugu nanti, kalian masing-masing mengerjakan satu soal.",key:"Kuncimu: satu soal untukmu",waitLock:i=>`Kuncimu terbuka! Sekarang giliran ${i}.`,waitGoal:i=>`Tunggu ${i} membuka kuncinya`,near:i=>`Berdirilah di tugu bersama ${i}`,mate:i=>`${i} sudah membuka kuncinya. Sekarang giliranmu di tugu!`,help:i=>[`${i} sedang terputus. Aku bantu mengerjakan kuncinya, ya.`],helpT:"Kunci temanmu: lihat caraku",got:(i,e)=>`${i} menemukan ${e}`,gotKey:i=>`${i} mendapat kunci`,on:"bersamamu",away:"terputus",bye:i=>`${i} sudah keluar. Kamu tetap bisa menyelesaikan misi ini.`,back2:i=>`${i} kembali!`,offline:"Internetmu terputus. Teruskan saja, nanti tersambung lagi.",online:"Tersambung lagi!",talk:"Kirim gambar",go:i=>`Pergi ke ${i}`,done:i=>`Kamu dan ${i} berhasil bersama!`,end:"Main berdua selesai. Kamu bisa bermain sendiri.",say:["Halo","Ke sini, yuk","Tolong","Tunggu","Hebat","Terima kasih","Ya","Tidak"]},seen:i=>`${i}% sudah kamu jelajahi`,mapHelp:"Ketuk tempat yang sudah kamu temukan untuk pergi ke sana.",hidden:"Belum dijelajahi. Jalan ke sana dulu, ya.",you:"Kamu",unknown:"Belum dijelajahi"},en:{title:"World of Metiq",pick:"Who do you want to be?",go:"Set off",cont:"Continue",next:"Next",check:"Check",again:"Play again",other:"Be someone else",free:"Explore the world",home:"Back to Play",close:"Close",exit:"Leave",sound:"Sound",map:"Map",hear:"Listen to the question",type:"Type the answer",del:"Delete",start:"Start",later:"Not now",yes:"Ready!",done:"Done",quest:{meti:"The Lost Pearl",tito:"The Sleeping Spring",nahla:"The Mountaintop Flower",lumo:"The Dark Lighthouse"},region:{isle:"Lumo's Island",desert:"Tito's Desert",mount:"Nahla's Mountain",sea:"Meti's Deep Sea"},side:{isle:"on the middle island",desert:"in the east",mount:"in the north",sea:"in the southern sea"},gate:{meti:"the pearl cave",tito:"the spring",nahla:"the mountaintop",lumo:"the lighthouse"},it:{shell:"Shell",jar:"Water jar",bloom:"Flower",star:"Starfish",gate:"Key stone"},many:{shell:"3 shells",jar:"3 water jars",bloom:"3 flowers",star:"3 starfish"},goal:{find:(i,e)=>`Look for ${i} ${e}`,meet:(i,e)=>`Meet ${i} at ${e}`,get:i=>`Collect ${i}`,back:i=>`Go back to ${i}`,gate:i=>`Go to ${i}`,free:"Explore the world of Metiq"},tip:"Tap where you want to go",tipFlat:"Choose a place, then tap your friend",fresh:"New place",need:i=>`You need 3 keys. You have ${i}.`,intro:{meti:["I'm Meti. My pearl is locked in a cave, so the deep sea has lost its light.","Tito, Nahla and Lumo each keep one key. Let's go and meet them!"],tito:["I'm Tito. The spring in my desert has stopped flowing.","Meti, Nahla and Lumo each keep one key to its stone. Let's go and meet them!"],nahla:["I'm Nahla. The big flower on my mountaintop will not open.","Meti, Tito and Lumo each keep one key to its stone. Let's go and meet them!"],lumo:["I'm Lumo. My lighthouse has gone dark, so boats can't find their way home.","Meti, Tito and Nahla each keep one key to its stone. Let's go and meet them!"]},task:{lumo:i=>[`Hi, ${i}! I have the key. Please find 3 shells on my island.`],tito:i=>[`Hi, ${i}! I have the key. I left three water jars in the desert. Please bring them.`],nahla:i=>[`Hi, ${i}! I have the key. Please pick 3 flowers on the mountainside.`],meti:i=>[`Hi, ${i}! I have the key. Please find 3 starfish on the sea floor.`]},each:i=>`Each one has a question from the chapter ${i}. Follow the yellow arrow.`,left:(i,e)=>`Still to find: ${i} (${e}). Follow the yellow arrow.`,thanks:["Thank you! Here is the key."],after:i=>`Thanks for helping me. Now go and look for ${i}.`,afterAll:i=>`You have all the keys. Go to ${i}!`,full:i=>["We have all three keys!",`Now let's go to ${i}.`],calm:["Nice to see you! Explore this world as you like."],helmet:"I'll put on my helmet so I can swim under water!",walkSea:{meti:"On the sea floor I still walk with my eight arms!",lumo:"I'll just hop along the sea floor!"},ex:"First lock: watch how I do it",exNew:"Something new: see how it works first",exBtn:"I understand",key2:"Second lock: your turn",key3:"Third lock",ok:["Great!","Correct!","Clever!","Well done!"],no:"Not quite. Try once more.",near1:"So close! You are off by just 1. Count again.",near2:"So close! Check the tens and the ones.",ans:"The answer is",how:"Here is how",saved:"This one is still yours. Let's go on!",opened:i=>`Also unlocked in Learn: ${i}`,openedCh:i=>`New chapter unlocked in Learn: ${i}`,gameT:i=>`Play ${i}`,gameP:"Whatever your score, this lock will open.",gameEnd:i=>`Done! You got ${i} points.`,end:{meti:"You found the pearl!",tito:"The spring is flowing again!",nahla:"The flower is open!",lumo:"The lighthouse is shining!"},gain:i=>`+${i} stars`,noGain:"You already earned the stars for this quest.",guest:"Sign in as a student to save your stars and answers.",trained:"What you practised",flat:"This device runs better with the flat map. The quest is the same.",count:(i,e)=>`${i} of ${e}`,load:"Getting the world ready",duo:{btn:"Play together",more:i=>`Continue with ${i}`,title:"Play together",off:"Playing together is not switched on yet. Ask your teacher to turn it on in Class settings, or ask a parent on the My children page to play with a brother or sister.",safe:"Only play with a friend, brother or sister you know. Do not give your code to anyone else.",make:"Make a code",makeP:i=>`You lead the quest ${i}`,have:"I have a code",haveP:"Type your friend's code",code:"Play code",wait:"Tell your friend these 4 numbers. Waiting for your friend\u2026",picking:i=>`${i} joined! ${i} is choosing a character\u2026`,enter:"Type the 4 numbers",join:"Join",bad:"That code does not match. Check it again.",many:"Too many tries. Wait a while, then try again.",back:"Back",cancel:"Cancel",pick:i=>`You are playing with ${i}. Who do you want to be?`,taken:i=>`${i} has this one`,net:"Not connected. Check your internet, then try again.",intro:i=>`We are playing with ${i}! Everything you find and every key is shared.`,hero:(i,e,t)=>`${i} is with us. Collect ${e} at ${t} and that key opens by itself.`,lockP:"At the key stone, each of you answers one question.",key:"Your lock: one question for you",waitLock:i=>`Your lock is open! Now it is ${i}'s turn.`,waitGoal:i=>`Wait for ${i} to open a lock`,near:i=>`Stand at the key stone together with ${i}`,mate:i=>`${i} has opened a lock. Now it is your turn at the key stone!`,help:i=>[`${i} is disconnected. I'll help with that lock.`],helpT:"Your friend's lock: watch how I do it",got:(i,e)=>`${i} found: ${e}`,gotKey:i=>`${i} got a key`,on:"with you",away:"disconnected",bye:i=>`${i} has left. You can still finish this quest.`,back2:i=>`${i} is back!`,offline:"Your internet is off. Keep playing, it will reconnect.",online:"Connected again!",talk:"Send a picture",go:i=>`Go to ${i}`,done:i=>`You and ${i} did it together!`,end:"Playing together has ended. You can play on your own.",say:["Hello","Come here","Help","Wait","Well done","Thank you","Yes","No"]},seen:i=>`You have explored ${i}%`,mapHelp:"Tap a place you have found to go there.",hidden:"Not explored yet. Walk there first.",you:"You",unknown:"Not explored yet"}},wa='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',AM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',EM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="2.2"/></svg>',En=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function CM(i,e){let t=TM[e.en?"en":"id"],n="metiq_adv_"+(e.kid?e.kid.id:"tamu"),s="metiq_adv_datar",a=(()=>{try{let A=JSON.parse(localStorage.getItem(n));if(A&&A.v===2&&A.q&&Array.isArray(A.found))return A}catch{}return{v:2,who:null,q:{},seen:"",found:[],pos:null,said:{}}})(),o=()=>{try{localStorage.setItem(n,JSON.stringify(a))}catch{}},l=()=>({ask:[],got:[],key:[],lock:0,done:0,free:!1}),c=(A=a.who)=>{if(u)return u.q;let I=a.q[A];return I&&Array.isArray(I.key)&&Array.isArray(I.got)&&Array.isArray(I.ask)?I:a.q[A]=l()},u=null,h=()=>u?u.hero:a.who,d=()=>u?u.quest:a.who,f=A=>!!u&&(A===u.hero||A===u.mate),p=!1,g=null,m=null,x=null,y=!1,T={},b="meti",w=null,M=0,v=[],_=new Map,E=new Set,S=(A,I)=>{let U=setTimeout(()=>{E.delete(U),p||I()},A);E.add(U)},N=A=>new Promise(I=>S(A,I));i.innerHTML=`<div class="adv"><div class="adv-stage"></div><header class="adv-hud" hidden><button type="button" class="adv-ic" data-adv="exit" aria-label="${t.exit}">${wa}</button><button type="button" class="adv-goal" data-adv="map"><b></b><span class="adv-dots" aria-hidden="true"></span></button><span class="adv-pair"><button type="button" class="adv-ic" data-adv="map" aria-label="${t.map}">${EM}</button><button type="button" class="adv-ic" data-adv="sound" aria-label="${t.sound}" aria-pressed="${e.soundOn()}">${e.soundOn()?"\u{1F514}":"\u{1F515}"}</button></span></header><div class="adv-with" hidden></div><button type="button" class="adv-ic adv-chat" data-adv="chat" aria-label="${t.duo.talk}" aria-expanded="false" hidden>\u{1F4AC}</button><div class="adv-tray" hidden></div><div class="adv-num" aria-hidden="true"></div><div class="adv-new" aria-hidden="true"><small></small><b></b></div><div class="adv-tip" hidden></div><p class="adv-live" role="status"></p><div class="adv-load" hidden>${t.load}\u2026</div><div class="adv-over" hidden></div></div>`;let O=A=>i.querySelector(A),D=O(".adv-over"),W=O(".adv-hud"),Y=O(".adv-tip"),z=O(".adv-live"),V=O(".adv-with"),$=O(".adv-chat"),Z=O(".adv-tray");function te(A,I,U,J=.14,ae="sine"){if(!e.soundOn())return;let he=window.AudioContext||window.webkitAudioContext;if(he)try{x=x||new he,x.state==="suspended"&&x.resume();let me=x.currentTime+I,_e=x.createOscillator(),je=x.createGain();_e.type=ae,_e.frequency.value=A,je.gain.setValueAtTime(1e-4,me),je.gain.exponentialRampToValueAtTime(J,me+.015),je.gain.exponentialRampToValueAtTime(1e-4,me+U),_e.connect(je).connect(x.destination),_e.start(me),_e.stop(me+U+.05)}catch{}}function ve(A,I){y=!0,g&&g.pause(!0),D.className="adv-over "+(I||""),D.innerHTML=A,D.hidden=!1,W.inert=!0;let U=D.querySelector("[data-focus]");return U&&U.focus({preventScroll:!0}),D}function ge(){D.hidden=!0,D.innerHTML="",W.inert=!1,y=!1,e.quiet(!1),g&&g.pause(!1)}let Je=(A,I,U=t.next)=>new Promise(J=>{b=I;let ae=0,he=()=>{let me=ae===A.length-1;ve(`<div class="adv-talk"><div class="adv-face">${e.svg(I,ae?"happy":"hello",104)}</div><div class="adv-bub"><b>${e.name(I)}</b><p>${En(A[ae])}</p><button type="button" class="mq-btn" data-focus>${me?U:t.next}</button></div></div>`,"low"),e.say(I,A[ae]),D.querySelector(".mq-btn").onclick=()=>{p||(ae++,ae<A.length?he():(ge(),J()))}};he()}),oe=async(A,I,U)=>{let J=T[A]||(T[A]=e.next(U,T.skill));return T.skill=null,_.set(J.sk.id,J.sk.name),J.fresh&&(J.fresh=!1,await De(t.exNew,e.next(U,J.sk)),p)?!1:new Promise(ae=>{let{q:he}=J,me=he.type==="choice",_e=!me&&/^\d+$/.test(String(he.answer).replace(/[.\s]/g,"")),je="",it=J.tries||0,Nt=Date.now();e.quiet(!0);let Ft=me?J.opts||(J.opts=[...new Set([he.answer,...he.options].map(String))].sort(()=>Math.random()-.5)):[];ve(`<div class="adv-q" role="dialog" aria-label="${En(I)}"><div class="adv-qh"><b>${En(I)}</b><button type="button" class="adv-ic sm" data-x aria-label="${t.later}">${wa}</button></div>
      <div class="adv-qb"><div class="adv-say">${e.svg(b,"ask",72)}<div class="mq-bubble"><button type="button" class="mq-spk" data-spk aria-label="${t.hear}">${AM}</button><span>${he.text}</span></div></div>${he.vis?`<div class="mq-vis">${he.vis}</div>`:""}
      ${me?`<div class="mq-opts ${Ft.every(vt=>vt.replace(/<[^>]+>/g,"").length<=4)?"short":""}">${Ft.map((vt,cn)=>`<button type="button" class="mq-opt" data-o="${cn}" ${J.out===vt?"disabled":""}>${vt}</button>`).join("")}</div>`:`<div class="mq-ans">${he.unit?`<span class="u">${he.unit}</span>`:""}${_e?'<output class="mq-disp" aria-live="polite"></output>':`<input class="mq-disp mq-entry" type="text" autocomplete="off" spellcheck="false" aria-label="${t.type}">`}</div>`}<div class="adv-fb" role="status"></div></div>
      <div class="adv-qf">${me?"":`${he.keys?`<div class="mq-keys extra">${he.keys.map(vt=>`<button type="button" class="mq-key" data-k="${vt}">${vt}</button>`).join("")}</div>`:""}${_e?`<div class="mq-keys">${[1,2,3,4,5,6,7,8,9].map(vt=>`<button type="button" class="mq-key" data-k="${vt}">${vt}</button>`).join("")}<button type="button" class="mq-key del" data-k="del" aria-label="${t.del}">\u232B</button><button type="button" class="mq-key" data-k="0">0</button><span></span></div>`:""}`}<button type="button" class="mq-btn" data-go disabled>${t.check}</button></div></div>`,"sheet");let nn=D.querySelector("[data-go]"),Cn=D.querySelector(".adv-fb"),Zt=D.querySelector(".mq-disp"),Nn=D.querySelector(".adv-qb"),mi=D.querySelector(".adv-say"),Wn=!1,Ti=vt=>{je=vt,Zt&&(_e?Zt.textContent=vt:Zt.value!==vt&&(Zt.value=vt),Zt.classList.toggle("has",vt!=="")),nn.disabled=vt===""},os=vt=>{ge(),vt&&delete T[A],ae(vt)},Js=vt=>{let cn=mi.querySelector("svg");cn&&(cn.outerHTML=e.svg(b,vt,72))},Ks=(vt,cn,R)=>{R&&R.opened&&(v.push(R.opened),cn+=`<p class="adv-open">\u{1F513} ${En(R.opened.chapter?t.openedCh(R.opened.chapter):t.opened(R.opened.skill))}</p>`),Wn=!0,D.querySelectorAll(".mq-opt,.mq-key").forEach(se=>{se.disabled=!0}),D.querySelectorAll(".mq-keys").forEach(se=>se.remove()),Zt&&Zt.setAttribute("readonly",""),D.querySelector("[data-x]").hidden=!0,Cn.className="adv-fb "+vt,Cn.innerHTML=cn,nn.disabled=!1,nn.textContent=t.next,nn.onclick=()=>os(!0),nn.focus({preventScroll:!0}),Nn.scrollTo({top:Nn.scrollHeight,behavior:"smooth"})},Cs=()=>{if(Wn||je==="")return;let vt=e.answer(J.sk,he,je,Date.now()-Nt,it===0);it++,J.tries=it,Nt=Date.now();let cn=Ft.indexOf(String(he.answer));if(vt.ok)return me&&D.querySelector(`[data-o="${cn}"]`).classList.add("right"),e.sfx.correct(),Js("cheer"),Ks("ok",`<b>${t.ok[Math.floor(Math.random()*4)]}</b>`,vt);if(e.sfx.wrong(),Js("think"),it<2){J.out=me?je:null;let R=D.querySelector(".mq-opt.sel");R&&(R.classList.remove("sel"),R.classList.add("wrong"),R.disabled=!0),Ti(""),Cn.className="adv-fb try",Cn.innerHTML=`<b>${vt.tag==="meleset-satu"?t.near1:vt.tag==="tertukar-digit"?t.near2:t.no}</b>`,Nn.scrollTo({top:Nn.scrollHeight,behavior:"smooth"});return}if(me){let R=D.querySelector(".mq-opt.sel");R&&R.classList.replace("sel","wrong"),D.querySelector(`[data-o="${cn}"]`).classList.add("right")}Ks("show",`<p>${t.ans} <b class="big">${he.answer}</b></p><p><b>${t.how}</b></p><div class="explain">${he.explain||""}</div><p>${t.saved}</p>`)};if(nn.onclick=Cs,D.querySelector("[data-x]").onclick=()=>os(!1),D.querySelector("[data-spk]").onclick=()=>e.speak(he),D.querySelectorAll(".mq-opt").forEach(vt=>{vt.onclick=()=>{D.querySelectorAll(".mq-opt").forEach(cn=>cn.classList.toggle("sel",cn===vt)),Ti(Ft[+vt.dataset.o])}}),D.querySelectorAll(".mq-key").forEach(vt=>{vt.onclick=()=>{let cn=vt.dataset.k;Ti(cn==="del"?je.slice(0,-1):je.length<12?je+cn:je)}}),Zt&&!_e&&(Zt.oninput=()=>{je=Zt.value,nn.disabled=je.trim()===""},Zt.onkeydown=vt=>{vt.key==="Enter"&&!Wn&&Cs()}),D.onkeydown=vt=>{if(!(Wn||!_e)){if(/^\d$/.test(vt.key))Ti(je.length<12?je+vt.key:je);else if(vt.key==="Backspace")Ti(je.slice(0,-1));else if(vt.key==="Enter"&&!vt.target.closest("button"))Cs();else return;vt.preventDefault()}},_e){let vt=D.querySelector(".adv-q");vt.tabIndex=-1,vt.focus({preventScroll:!0})}})},De=(A,I)=>new Promise(U=>{let{q:J}=I;e.quiet(!0),ve(`<div class="adv-q" role="dialog" aria-label="${En(A)}"><div class="adv-qh"><b>${En(A)}</b></div><div class="adv-qb"><div class="adv-say">${e.svg(b,"happy",72)}<div class="mq-bubble"><span>${J.text}</span></div></div>${J.vis?`<div class="mq-vis">${J.vis}</div>`:""}<div class="adv-fb show"><p>${t.ans} <b class="big">${J.answer}</b></p><p><b>${t.how}</b></p><div class="explain">${J.explain||""}</div></div></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus>${t.exBtn}</button></div></div>`,"sheet"),D.querySelector(".mq-btn").onclick=()=>{ge(),U()}}),He=()=>new Promise(A=>{let I=e.game;e.quiet(!0),ve(`<div class="adv-q" role="dialog" aria-label="${En(I.name)}"><div class="adv-qh"><b>${En(t.gameT(I.name))}</b><button type="button" class="adv-ic sm" data-x aria-label="${t.later}">${wa}</button></div><div class="adv-qb"><div class="adv-gart">${I.art}</div><div class="mq-ghow">${I.how}</div><p class="adv-note">${t.gameP}</p></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus data-go>${t.start}</button></div></div>`,"sheet");let U=()=>{m&&(m(),m=null),ge(),A(!1)};D.querySelector("[data-x]").onclick=U,D.querySelector("[data-go]").onclick=()=>{let J=D.querySelector(".adv-qb"),ae=D.querySelector(".adv-qf");ae.hidden=!0,J.className="adv-qb mq-gplay adv-game",J.innerHTML="",m=I.play(J,he=>{if(m=null,p)return;J.className="adv-qb",J.innerHTML=`<div class="adv-mid">${e.svg(b,"cheer",130)}<h2>${t.gameEnd(he)}</h2></div>`,ae.hidden=!1,ae.innerHTML=`<button type="button" class="mq-btn">${t.next}</button>`,D.querySelector("[data-x]").hidden=!0;let me=ae.firstChild;me.onclick=()=>{ge(),A(!0)},me.focus({preventScroll:!0})})}}),q=()=>Cr.filter(A=>A!==d()),xe=()=>q().filter(A=>!f(A)),We=(A,I)=>A+I,dt=A=>[0,1,2].filter(I=>!c().got.includes(We(A,I))),Ne=A=>{let I=c();return I.free||I.key.includes(A)?"done":I.ask.includes(A)?dt(A).length?"busy":"ready":"new"},Ke={new:"!",busy:"\u2026",ready:"?",done:"\u2665"},ft=A=>dt(A).map(I=>({id:We(A,I),kind:Rr[A],n:I,region:ai[A],color:p0[A][I],at:at.things[A][I]})),re=()=>({id:"gate",kind:"gate",n:0,region:ai[d()],at:at.gate[d()]}),we=(A,I)=>{let U=g&&g.me?g.me.pos:{x:0,z:0};return A.map(J=>[J,Math.hypot(I(J)[0]-U.x,I(J)[1]-U.z)]).sort((J,ae)=>J[1]-ae[1])[0][0]};function pe(){let A=c(),I=q(),U=_e=>I.filter(je=>Ne(je)===_e&&!(_e==="ready"&&f(je))),J=_e=>at.npc[_e],ae,he=null,me;if(A.free)ae=t.goal.free;else if(U("ready").length){let _e=we(U("ready"),J);ae=t.goal.back(e.name(_e)),he=J(_e)}else if(U("busy").length){let _e=we(U("busy"),J),je=ft(_e),it=we(je,Nt=>Nt.at);ae=t.goal.get(t.many[Rr[_e]]),he=it.at,me=[0,1,2].map(Nt=>`<i class="${Rr[_e]} ${A.got.includes(We(_e,Nt))?"on":""}" style="--c:${p0[_e][Nt]}"></i>`).join("")}else if(U("new").length){let _e=we(U("new"),J),je=ai[_e];ae=a.found.includes(je)?t.goal.meet(e.name(_e),t.region[je]):t.goal.find(e.name(_e),t.side[je]),he=J(_e)}else ae=u&&!u.away&&u.locks[u.side]?u.locks[1-u.side]?t.duo.near(u.name):t.duo.waitGoal(u.name):t.goal.gate(t.gate[d()]),he=at.gate[d()];O(".adv-goal b").textContent=ae,O(".adv-dots").innerHTML=me||(A.free?"":[0,1,2].map(_e=>`<u class="${_e<A.key.length?"on":""}">\u{1F5DD}\uFE0F</u>`).join("")),z.textContent=ae,g.aim(he),xe().forEach(_e=>{let je=Ne(_e);g.mark(_e,Ke[je],je==="new"||je==="ready")})}function Oe(A){let I=O(".adv-num");I.textContent=A,I.classList.remove("go"),I.offsetWidth,I.classList.add("go")}function Te(A){Y.textContent=A,Y.hidden=!1;let I=()=>{Y.hidden=!0,i.removeEventListener("pointerdown",I)};S(60,()=>i.addEventListener("pointerdown",I))}async function pt(A){let I=c(),U=Ne(A),J=e.name(h()),ae=Rr[A];if(U==="new"){if(await Je([...t.task[A](J),t.each(e.chapter(A))],A,t.yes),p)return;if(I.ask.includes(A))return pe();I.ask.push(A),o(),C({ask:[A]}),ft(A).forEach(me=>g.add(me)),[523,784].forEach((me,_e)=>te(me,_e*.1,.3)),pe();return}if(U==="busy"){let me=dt(A).length;await Je([t.left(me,t.it[ae].toLowerCase())],A);return}if(U==="ready"){if(await Je(t.thanks,A),p)return;if(I.key.includes(A))return pe();I.key.push(A),o(),C({key:[A]}),await bt();return}if(I.free){await Je(t.calm,A);return}let he=q().filter(me=>Ne(me)!=="done");await Je([he.length?t.after(e.name(we(he,me=>at.npc[me]))):t.afterAll(t.gate[d()])],A)}let et=()=>{g.cheer(),Es.slice(0,4).forEach((A,I)=>te(A,I*.1,.4)),Oe("\u{1F5DD}\uFE0F"),pe()};async function bt(){et(),c().key.length===3&&(y=!0,await N(1300),p||await Je(u?[...t.full(t.gate[d()]),t.duo.lockP]:t.full(t.gate[d()]),d()))}async function wt(){let A=c(),I=d();if(A.free)return;if(A.key.length<3){Te(t.need(A.key.length));return}if(u)return ue();let U=J=>{A.lock=J,o(),g.lit(I,J),te(Es[J],0,.45)};if(b=we(q(),J=>at.npc[J]),A.lock<1){let J=T.ex||(T.ex=e.next(I));if(T.skill=J.sk,await De(t.ex,J),p||(delete T.ex,U(1),y=!0,await N(600),p))return;y=!1}if(A.lock<2){if(!await oe("lock",t.key2,I)||p||(U(2),y=!0,await N(600),p))return;y=!1}if(A.lock<3){if(!await He()||p)return;U(3)}ze()}async function ze(){let A=c(),I=d();if(A.free)return;y=!0,g.pause(!0),W.hidden=!0,j(!1),u&&(g.lit(I,3),C({fin:!0}));let U=e.finish(I);A.done++,A.free=!0,T={},o(),await N(500),!p&&(Es.forEach((J,ae)=>te(J,ae*.13,.5)),g.wake(I,()=>{p||(Es.forEach((J,ae)=>te(J*1.5,ae*.1,.4,.08)),S(2600,()=>Xt(U)))}))}async function G(A){if(y||p)return;if(A==="gate")return wt();if(Cr.includes(A))return pt(A);let I=Cr.find(J=>A.startsWith(J));if(!I||c().got.includes(A)||(b=I,!await oe(A,t.it[Rr[I]],I)||p))return;if(c().got.includes(A))return pe();c().got.push(A),o(),C({got:[A]});let U=3-dt(I).length;if(g.collect(A),te(Es[U-1],0,.35),te(Es[U-1]*1.5,.09,.4,.09),Oe(U),z.textContent=t.count(U,3),pe(),f(I)&&!dt(I).length&&!c().key.includes(I)){if(c().key.push(I),y=!0,await N(900),p)return;y=!1,await bt()}}function Xt(A){let I=d(),U=[..._.values()].slice(0,5);ve(`<div class="adv-end" role="dialog" aria-label="${t.end[I]}"><h1>${t.end[I]}</h1>${u?`<div class="adv-both" aria-hidden="true">${e.svg(u.hero,"cheer",74)}${e.svg(u.mate,"cheer",74)}</div><p>${En(t.duo.done(u.name))}</p>`:""}${A.gain?`<div class="adv-stars" aria-hidden="true">${"<i></i>".repeat(3)}</div><p><b>${t.gain(A.gain)}</b></p>`:`<p class="adv-note">${e.kid?t.noGain:t.guest}</p>`}${U.length?`<div class="adv-did"><b>${t.trained}</b><ul>${U.map(J=>`<li>${En(J)}</li>`).join("")}</ul>${v.map(J=>`<p class="adv-open">\u{1F513} ${En(J.chapter?t.openedCh(J.chapter):t.opened(J.skill))}</p>`).join("")}</div>`:""}<button type="button" class="mq-btn" data-focus data-o>${t.other}</button><button type="button" class="mq-btn ghost" data-f>${t.free}</button><button type="button" class="adv-link" data-h>${t.home}</button></div>`,"low"),v=[],_=new Map,D.querySelector("[data-h]").onclick=e.exit,D.querySelector("[data-o]").onclick=()=>{de(),g.destroy(),g=null,Q()},D.querySelector("[data-f]").onclick=()=>{ge(),g.wide(),W.hidden=!1,j(!0),pe()}}function Tt(A,I,U){if(p)return;let J=w.look(A,I);u||(a.pos=[A,I],a.at=U);let ae=Date.now();(J||ae-M>4e3)&&(M=ae,a.seen=w.text(),o()),!a.found.includes(U)&&(g.kind==="flat"||Math.hypot(Uu[U][0]-A,Uu[U][1]-I)<27)&&(a.found.push(U),o(),Gt(t.fresh,t.region[U]),[392,523,659].forEach((he,me)=>te(he,me*.12,.4,.1)),pe()),g.kind==="3d"&&U==="sea"&&g.me.wet>.6&&!a.said[h()]&&(a.said[h()]=1,o(),Te(t.walkSea[h()]||t.helmet),t.walkSea[h()]||(te(300,0,.12,.12,"square"),te(900,.12,.3,.06)))}function Gt(A,I){let U=O(".adv-new");U.firstChild.textContent=A,U.lastChild.textContent=I,U.classList.remove("go"),U.offsetWidth,U.classList.add("go"),z.textContent=`${A}: ${I}`}function Ee(){if(y||!g)return;a.seen=w.text(),o();let A=([me,_e])=>{let[je,it]=h0([me,_e]);return`left:${je.toFixed(1)}%;top:${it.toFixed(1)}%`},I=q(),U=g.me.pos,J=c(),ae=me=>a.found.includes(me),he=I.filter(me=>Ne(me)==="busy"&&ae(ai[me])).flatMap(ft);ve(`<div class="adv-map" role="dialog" aria-label="${t.map}"><div class="adv-qh"><b>${t.title}</b><button type="button" class="adv-ic sm" data-x data-focus aria-label="${t.close}">${wa}</button></div><div class="adv-mw" style="aspect-ratio:${d0.toFixed(3)}"><canvas></canvas>
      ${No.map(me=>`<button type="button" class="adv-reg ${ae(me)?"":"no"}" data-r="${me}" style="${A(ae(me)?l0[me]:Uu[me])}" ${ae(me)?"":`aria-label="${t.unknown}"`}>${ae(me)?t.region[me]:"?"}</button>`).join("")}
      ${I.filter(me=>ae(ai[me])&&!f(me)).map(me=>`<span class="adv-pin" style="${A(at.npc[me])}">${e.svg(me,"happy",38)}<i class="${Ne(me)}">${Ke[Ne(me)]}</i></span>`).join("")}${he.map(me=>`<span class="adv-dot" style="${A(me.at)};--c:${me.color}"></span>`).join("")}${ae(ai[d()])&&!J.free?`<span class="adv-dot key" style="${A(at.gate[d()])}">\u{1F512}</span>`:""}
      ${u&&g.bud?`<span class="adv-pin mate" style="${A([g.bud.pos.x,g.bud.pos.z])}">${e.svg(u.mate,"happy",42)}<b>${En(u.name)}</b></span>`:""}<span class="adv-pin me" style="${A([U.x,U.z])}">${e.svg(h(),"happy",46)}<b>${t.you}</b></span></div><p class="adv-mp"><b>${t.seen(w.share())}</b><span>${t.mapHelp}</span></p></div>`,"sheet mid"),f0(D.querySelector("canvas"),w),D.querySelector("[data-x]").onclick=ge,D.querySelectorAll("[data-r]").forEach(me=>{me.onclick=()=>{let _e=me.dataset.r;if(!ae(_e))return e.toast(t.hidden);let je=_e===ai[d()]?at.gate[d()]:at.npc[yu[_e]],[it,Nt]=je;ge(),g.travel(it,Nt+3.6>72?Nt:Nt+3.6,_e),te(392,0,.2,.1),te(587,.12,.3,.1),pe()}}),D.onkeydown=me=>{me.key==="Escape"&&ge()}}let $t=()=>{g=r0(O(".adv-stage"),{asset:e.asset,svg:e.svg,name:e.name,label:A=>t.it[A.kind]||"",region:A=>t.region[A]})};function lt(){let A=e.flat;try{A=A||localStorage.getItem(s)==="1"}catch{}let I=U=>{if(p||!g||g.kind==="flat")return;if(U)try{localStorage.setItem(s,"1")}catch{}let J=y;g.destroy(),$t(),st(),g.pause(J),e.toast(t.flat)};if(A)return $t();try{g=s0(O(".adv-stage"),{who:h(),tone:te,low:e.low,force:e.level,onSlow:()=>I(!0),onLost:()=>I(!1)})}catch(U){console.error(U),O(".adv-stage").innerHTML="",$t(),e.toast(t.flat)}}function st(){let A=c(),I=q().filter(he=>Ne(he)==="busy").flatMap(ft);A.free||I.push(re());let U={},J={};Cr.forEach(he=>{U[he]=(a.q[he]||{}).done>0&&(he!==a.who||A.free),u&&(U[he]=he===u.quest&&A.free),J[he]=U[he]?3:he===d()?A.lock:0});let ae=u?[at.start[0]+(u.side?1.3:-1.3),at.start[1]]:null;if(g.enter({pos:ae||a.pos||at.start,region:u?"isle":a.at,hero:h(),list:I,npcs:xe().map(he=>({id:he,at:at.npc[he],sign:Ke[Ne(he)],auto:!1})),touch:G,moved:Tt,done:U,lit:J}),W.hidden=!1,u){let he=u.room.at||[at.start[0]+(u.side?-1.3:1.3),at.start[1]];g.buddy(u.mate,u.name,he[0],he[1]),g.buddyAway(u.away)}j(!!u),pe()}function L(){let A=O(".adv-load");ge(),y=!0,A.hidden=!1,T={},S(80,async()=>{Bi(),w||(w=u0(a.seen)),a.pos&&bi(...a.pos)!==a.at&&a.at&&(a.pos=null),g||lt();try{st()}catch(J){if(g.kind==="flat")throw J;console.error(J),g.destroy(),O(".adv-stage").innerHTML="",$t(),e.toast(t.flat),st()}g.pause(!0),A.hidden=!0;let I=c(),U=!I.free&&(u?!u.again:!I.ask.length);U?await Je(u?[t.duo.intro(u.name),t.intro[u.quest][0],t.duo.hero(e.name(u.guest),t.many[Rr[u.guest]],t.region[ai[u.guest]]),t.duo.lockP]:t.intro[a.who],d(),t.start):ge(),!p&&(U&&Te(g.kind==="flat"?t.tipFlat:t.tip),pe())})}let C=A=>{u&&u.net.push(A)},j=A=>{A=A&&!!u,V.hidden=$.hidden=!A,A?fe():(Z.hidden=!0,$.setAttribute("aria-expanded",!1))},fe=A=>{u&&(V.classList.toggle("away",!!u.away),V.innerHTML=`${e.svg(u.mate,"happy",36).replace(/role="button" tabindex="0" aria-label="[^"]*"/,'aria-hidden="true"')}<span><b>${En(u.name)}</b><small>${En(A||(u.away?t.duo.away:t.duo.on))}</small></span>`)},de=()=>{if(!u)return;let A=u;u=null,clearInterval(A.iv),A.net.close(),e.duo.leave(A.room.id).catch(()=>{}),j(!1)},Pe=A=>{if(!u)return;let I=u.q.free,U=y;clearInterval(u.iv),u=null,j(!1),m&&(m(),m=null),e.toast(A),g&&!(I&&U)&&(g.destroy(),g=null,y=!1,Q())};function Ie(A){if(!u||p)return;let I=u,U=I.q,J=A.st,ae=I.name,he=A.away;I.room=A,g&&A.at&&Date.now()-(I.posAt||0)>1e4&&g.buddyTo(A.at),he!==I.away&&(I.away=he,I.ready&&(A.left&&!I.bye?(I.bye=!0,e.toast(t.duo.bye(ae))):!he&&I.met&&e.toast(t.duo.back2(ae))),g&&g.buddyAway&&g.buddyAway(he),V.hidden||fe(),I.ready&&g&&pe()),he||(I.met=!0);let me=I.ready&&g,_e=it=>{z.textContent=it,me&&!V.hidden&&(fe(it),S(3500,()=>{u===I&&fe()}))},je=!1;J.ask.forEach(it=>{U.ask.includes(it)||(U.ask.push(it),je=!0,me&&ft(it).forEach(Nt=>g.add(Nt)))}),J.got.forEach(it=>{U.got.includes(it)||(U.got.push(it),je=!0,me&&(g.collect(it,!0),te(Es[2],0,.3,.08),_e(t.duo.got(ae,t.it[Rr[it.slice(0,-1)]].toLowerCase()))))}),J.key.forEach(it=>{U.key.includes(it)||(U.key.push(it),je=!0,me&&(_e(t.duo.gotKey(ae)),y?Oe("\u{1F5DD}\uFE0F"):et(),U.key.length===3&&!y&&S(1300,()=>{!y&&u===I&&ce()})))}),J.lock.forEach((it,Nt)=>{it&&!I.locks[Nt]&&(I.locks[Nt]=!0,je=!0,me&&(te(Es[3],0,.4),Nt!==I.side&&!I.locks[I.side]&&e.toast(t.duo.mate(ae))))}),U.lock=I.locks.filter(Boolean).length,me&&je&&(g.lit(I.quest,U.lock),pe())}let ce=()=>Je([...t.full(t.gate[d()]),t.duo.lockP],d());async function ue(){let A=u,I=A.q,U=A.quest;if(b=we(xe(),J=>at.npc[J]),!(!A.locks[A.side]&&(!await oe("lock",t.duo.key,U)||p||u!==A||(A.locks[A.side]=!0,I.lock=A.locks.filter(Boolean).length,C({lock:!0}),g.lit(U,I.lock),te(Es[I.lock],0,.45),pe(),await N(500),p||u!==A)))&&!A.room.done){if(A.away&&!A.net.offline){if(await Je(t.duo.help(A.name),b),p||u!==A||(A.locks[1-A.side]||await De(t.duo.helpT,e.next(U)),p||u!==A))return;C({help:!0});return}Te(A.locks[1-A.side]?t.duo.near(A.name):t.duo.waitLock(A.name))}}function Ce(){let A=u;if(!A||p||!A.ready||!g)return;let I=g.me,U=at.gate[A.quest],J=g.kind==="flat"&&I.region===ai[A.quest],ae=J?{x:U[0],z:U[1]}:I.pos,he=it=>Math.round(it*10)/10,me=[he(ae.x),he(ae.z)];I.target&&I.path&&I.path.slice(0,14).forEach(it=>me.push(he(it.x),he(it.z)));let _e=me.slice(-2).join(),je=Date.now();if((_e!==A.sent||je-A.sentAt>(I.target?3e3:9e3))&&A.net.pos(me)&&(A.sent=_e,A.sentAt=je),!(A.q.free||y)){if(A.room.done)return void ze();if(A.locks[0]&&A.locks[1]&&!A.away&&g.bud&&je-(A.meetAt||0)>2500){let it=g.bud.pos;Math.hypot(ae.x-U[0],ae.z-U[1])<7&&Math.hypot(it.x-U[0],it.z-U[1])<7&&(A.meetAt=je,C({meet:!0}))}}}function Ge(A,I){let U=A.hero,J=A.side;u&&(clearInterval(u.iv),u.net.close()),g&&(g.destroy(),g=null),u={room:A,side:J,quest:A.quest,guest:U,hero:J?U:A.quest,mate:J?A.quest:U,name:String(A.name||"").replace(/[<>&"']/g,""),q:l(),locks:[!1,!1],away:A.away,met:!1,again:!!I,sent:"",sentAt:0,ready:!1},u.net=a0(e,A,{onRoom:Ie,onEnd:()=>Pe(t.duo.end),onLine:he=>e.toast(he?t.duo.online:t.duo.offline),onPos:he=>{u&&u.ready&&g&&(u.posAt=Date.now(),g.buddyTo(he))},onSay:he=>B(he)}),Ie(A);let ae=u;ae.iv=setInterval(Ce,350),L(),S(200,()=>{u===ae&&(ae.ready=!0)})}let B=A=>{if(!u||!u.ready||!g)return;g.say(Sa[A]),fe(`${Sa[A]} ${t.duo.say[A]}`),z.textContent=`${u.name}: ${t.duo.say[A]}`,[660,880].forEach((U,J)=>te(U,J*.09,.2,.1)),clearTimeout(u.st);let I=u;u.st=setTimeout(()=>{!p&&u===I&&fe()},5e3)};function le(){if(!u||!g)return;let A=Z.hidden;if(Z.hidden=!A,$.setAttribute("aria-expanded",A),!A)return;Z.innerHTML=`<div>${Sa.map((U,J)=>`<button type="button" data-s="${J}"><i aria-hidden="true">${U}</i><span>${t.duo.say[J]}</span></button>`).join("")}</div><button type="button" class="adv-togo" data-to>${En(t.duo.go(u.name))}</button>`;let I=()=>{Z.hidden=!0,$.setAttribute("aria-expanded",!1)};Z.querySelectorAll("[data-s]").forEach(U=>{U.onclick=()=>{I();let J=Date.now();J-(u.saidAt||0)<700||(u.saidAt=J,te(740,0,.12,.08),e.toast(u.net.say(+U.dataset.s)?`${Sa[U.dataset.s]} ${t.duo.say[U.dataset.s]}`:t.duo.net))}}),Z.querySelector("[data-to]").onclick=()=>{if(I(),y||!g.bud)return;let U=g.bud.pos;g.travel(U.x,U.z+1.6>72?U.z:U.z+1.6,bi(U.x,U.z))}}let ye=A=>!A.status||A.status>=500?t.duo.net:/banyak/.test(A.message)?t.duo.many:/cocok/.test(A.message)?t.duo.bad:/nyala/.test(A.message)?t.duo.off:t.duo.end,Ae=A=>(ve(`<div class="adv-pick adv-duo"><button type="button" class="adv-ic sm" data-back aria-label="${t.duo.back}">${wa}</button><small>${t.duo.title}</small>${A}</div>`,"full"),D);function Le(A){let I=Ae(`<div class="adv-both">${e.svg("meti","happy",96)}${e.svg("lumo","happy",96)}</div><button type="button" class="adv-big" data-make data-focus><b>${t.duo.make}</b><span>${En(t.duo.makeP(t.quest[A]))}</span></button><button type="button" class="adv-big alt" data-have><b>${t.duo.have}</b><span>${t.duo.haveP}</span></button><p class="adv-safe">\u{1F6E1}\uFE0F ${t.duo.safe}</p><p class="adv-err" role="alert"></p>`),U=J=>{let ae=D.querySelector(".adv-err");ae&&(ae.textContent=ye(J))};I.querySelector("[data-back]").onclick=Q,I.querySelector("[data-have]").onclick=()=>ct(A),I.querySelector("[data-make]").onclick=async J=>{let ae=J.currentTarget;ae.disabled=!0;try{let he=await e.duo.open(A);p||Ue(he,A)}catch(he){ae.disabled=!1,p||U(he)}}}function Ue(A,I){let U=Ae(`<p>${t.duo.code}</p><output class="adv-code">${A.code.split("").map(_e=>`<i>${_e}</i>`).join("")}</output><p class="adv-wait" role="status">${t.duo.wait}</p><button type="button" class="mq-btn ghost" data-stop>${t.duo.cancel}</button>`),J=!0,ae="",he=()=>{J=!1,e.duo.leave(A.id).catch(()=>{}),Le(I)};U.querySelector("[data-back]").onclick=U.querySelector("[data-stop]").onclick=he;let me=async()=>{if(!(!J||p||!U.querySelector(".adv-code, .adv-wait"))){try{let _e=await e.duo.sync(A.id,null,{});if(!J||p)return;if(_e.joined&&_e.left)return he();if(_e.joined&&_e.hero)return J=!1,te(784,0,.4),Ge(_e);_e.joined&&ae!==_e.name&&(ae=_e.name,[523,659].forEach((je,it)=>te(je,it*.1,.3)),U.querySelector(".adv-wait").textContent=t.duo.picking(_e.name))}catch(_e){if(_e.status>=400&&_e.status<500){J=!1,p||(e.toast(t.duo.end),Le(I));return}}S(1800,me)}};S(1800,me)}function ct(A){let I="",U=Ae(`<h1>${t.duo.enter}</h1><output class="adv-code" aria-live="polite">${"<i></i>".repeat(4)}</output><div class="mq-keys">${[1,2,3,4,5,6,7,8,9].map(_e=>`<button type="button" class="mq-key" data-k="${_e}">${_e}</button>`).join("")}<button type="button" class="mq-key del" data-k="del" aria-label="${t.del}">\u232B</button><button type="button" class="mq-key" data-k="0">0</button><span></span></div><p class="adv-err" role="alert"></p><button type="button" class="mq-btn" data-join disabled>${t.duo.join}</button>`),J=U.querySelector("[data-join]"),ae=U.querySelector(".adv-err"),he=_e=>{I=_e==="del"?I.slice(0,-1):I.length<4?I+_e:I,U.querySelectorAll(".adv-code i").forEach((je,it)=>{je.textContent=I[it]||""}),J.disabled=I.length<4,ae.textContent=""};U.querySelectorAll("[data-k]").forEach(_e=>{_e.onclick=()=>he(_e.dataset.k)}),U.querySelector("[data-back]").onclick=()=>Le(A),U.onkeydown=_e=>{if(U.querySelector("[data-join]")){if(/^\d$/.test(_e.key))he(_e.key);else if(_e.key==="Backspace")he("del");else if(_e.key==="Enter"&&I.length===4&&!_e.target.closest("button"))J.click();else return;_e.preventDefault()}};let me=U.querySelector(".adv-duo");me.tabIndex=-1,me.focus({preventScroll:!0}),J.onclick=async()=>{J.disabled=!0;try{let _e=await e.duo.join(I);p||Se(_e,A)}catch(_e){if(p)return;he("del"),he("del"),he("del"),he("del"),ae.textContent=ye(_e),e.sfx.wrong()}}}function Se(A,I){let U=Cr.find(me=>me!==A.quest),J=Ae(`<h1 id="advpick2">${En(t.duo.pick(A.name))}</h1><p>${t.quest[A.quest]}</p><div class="adv-who" role="radiogroup" aria-labelledby="advpick2">${Cr.map(me=>`<button type="button" role="radio" data-w="${me}" ${me===A.quest?"disabled":""}>${e.svg(me,"happy",84)}<b>${e.name(me)}</b>${me===A.quest?`<span>${En(t.duo.taken(A.name))}</span>`:""}</button>`).join("")}</div><button type="button" class="mq-btn" data-go>${t.go}</button>`),ae=()=>J.querySelectorAll("[data-w]").forEach(me=>me.setAttribute("aria-checked",me.dataset.w===U));ae(),J.querySelectorAll("[data-w]").forEach(me=>{me.onclick=()=>{U=me.dataset.w,ae(),te(660,0,.15,.08)}}),J.querySelector("[data-back]").onclick=()=>{e.duo.leave(A.id).catch(()=>{}),Le(I)};let he=J.querySelector("[data-go]");he.onclick=async()=>{he.disabled=!0;try{let me=await e.duo.sync(A.id,U,{});p||Ge(me)}catch(me){if(p)return;he.disabled=!1,e.toast(ye(me)),me.status&&Le(I)}}}function Q(){let A=a.who||"meti",I=ae=>{let he=a.q[ae];return he?he.free?`\u2714 ${t.done}`:he.key.length||he.ask.length?`\u{1F5DD}\uFE0F ${he.key.length}/3`:"":""};if(ve(`<div class="adv-pick"><button type="button" class="adv-ic sm" data-adv="exit" aria-label="${t.exit}">${wa}</button><small>${t.title} \xB7 ${e.grade}</small><h1 id="advpick">${t.pick}</h1><div class="adv-who" role="radiogroup" aria-labelledby="advpick">${Cr.map(ae=>`<button type="button" role="radio" data-w="${ae}">${e.svg(ae,"happy",92)}<b>${e.name(ae)}</b><span>${t.quest[ae]}</span><em>${I(ae)}</em></button>`).join("")}</div><button type="button" class="mq-btn" data-go></button>${e.duo?`<button type="button" class="mq-btn ghost adv-two" data-two>\u{1F465} ${t.duo.btn}</button>`:""}</div>`,"full"),e.duo){let ae=D.querySelector("[data-two]"),he=null,me=e.duo.state().then(_e=>{he=_e,!p&&_e.room&&_e.room.hero&&ae.isConnected&&(ae.textContent=`\u{1F465} ${t.duo.more(_e.room.name)}`)}).catch(_e=>{_e.status===404&&ae.remove()});ae.onclick=async()=>{if(ae.disabled=!0,await me,!he)try{he=await e.duo.state()}catch{}if(!(p||!ae.isConnected)){if(ae.disabled=!1,!he)return e.toast(t.duo.net);if(!he.on)return Te(t.duo.off);if(he.room&&he.room.hero)return Ge(he.room,!0);Le(A)}}}let U=D.querySelector("[data-go]"),J=()=>{D.querySelectorAll("[data-w]").forEach(he=>he.setAttribute("aria-checked",he.dataset.w===A));let ae=a.q[A];U.textContent=ae&&ae.free?t.again:ae&&(ae.ask.length||ae.key.length)?t.cont:t.go};J(),D.querySelectorAll("[data-w]").forEach(ae=>{ae.onclick=()=>{A=ae.dataset.w,J(),te(660,0,.15,.08)}}),U.onclick=()=>{a.who!==A&&(a.pos=null),a.who=A;let ae=c();ae.free&&(a.q[A]={...l(),done:ae.done}),o(),L()}}return i.addEventListener("click",A=>{let I=A.target.closest("[data-adv]");if(I)if(I.dataset.adv==="exit")e.exit();else if(I.dataset.adv==="map")Ee();else if(I.dataset.adv==="chat")le();else{let U=e.toggleSound();I.textContent=U?"\u{1F514}":"\u{1F515}",I.setAttribute("aria-pressed",U)}}),Q(),e.debug&&(window.ADV={G:a,Q:c,L:t,D:e,SPOT:at,state:Ne,map:Ee,get seen(){return w},get stage(){return g},get busy(){return y},get duo(){return u},begin:Ge,finale:ze,npcs:xe,get held(){return T},touch:G,ask:oe}),()=>{p=!0,u&&(clearInterval(u.iv),u.net.close(!0)),w&&(a.seen=w.text(),o()),E.forEach(clearTimeout),m&&m(),g&&g.destroy(),x&&x.close().catch(()=>{}),i.innerHTML=""}}window.METIQ_PETUALANGAN={mount:CM};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
