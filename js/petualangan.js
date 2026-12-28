(()=>{var Rf=0,mh=1,Pf=2;var rr=1,If=2,ra=3,Ls=0,Sn=1,kt=2,ar=0,aa=1,so=2,gh=3,xh=4,sc=5;var or=100,Lf=101,Df=102,Nf=103,Uf=104,rc=200,ro=201,Ff=202,Of=203,_h=204,ao=205,Bf=206,kf=207,zf=208,Gf=209,Vf=210,Hf=211,Wf=212,Xf=213,qf=214,Sl=0,bl=1,wl=2,zr=3,Tl=4,Al=5,El=6,Cl=7,oo=0,Yf=1,$f=2,Hi=0,vh=1,yh=2,Mh=3,Sh=4,lo=5,bh=6,wh=7;var Th=300,fs=301,Ds=302,co=303,uo=304,Gr=1e3,Fi=1001,Rl=1002,jt=1003,ac=1004;var Ah=1005;var rn=1006,Zf=1007;var Wi=1008;var qn=1009,Eh=1010,Ch=1011,oa=1012,oc=1013,bi=1014,On=1015,Rn=1016,lc=1017,cc=1018,lr=1020,Rh=35902,Ph=35899,Ih=1021,Lh=1022,ii=1023,Bi=1026,Xi=1027,uc=1028,hc=1029,Ns=1030,dc=1031;var fc=1033,ho=33776,fo=33777,po=33778,mo=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,vc=37492,yc=37496,Mc=37488,Sc=37489,go=37490,bc=37491,wc=37808,Tc=37809,Ac=37810,Ec=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,Bc=36492,kc=36494,zc=36495,Gc=36283,Vc=36284,xo=36285,Hc=36286;var Pa=2300,Pl=2301,yl=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Jf=3200;var _o=0,Kf=1,ps="",Nn="srgb",Ia="srgb-linear",La="linear",Ft="srgb";var Ml=7680;var jf=519,Qf=512,ep=513,tp=514,Dh=515,np=516,ip=517,Nh=518,Uh=519,Fh=35044,la=35048;var Oh="300 es",oi=2e3,Vr=2001;function h0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var d0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d0.Float16Array=Float16Array);function f0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=Da("canvas");return i.style.display="block",i}var Gd={},Hr=null;function Na(...i){let e="THREE."+i.shift();Hr?Hr("log",e,...i):console.log(e,...i)}function rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pt(...i){i=rp(i);let e="THREE."+i.shift();if(Hr)Hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=rp(i);let e="THREE."+i.shift();if(Hr)Hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oi(...i){let e=i.join(" ");e in Gd||(Gd[e]=!0,pt(...i))}function ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var op={[Sl]:Sl,[wl]:El,[Tl]:Tl,[zr]:Al,[bl]:bl,[El]:wl,[Cl]:Cl,[Al]:zr},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cu=Math.PI/180,Il=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function p0(i,e){return(i%e+e)%e}function Ru(i,e,t){return(1-t)*i+t*e}function Wc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hh=class Hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;var be=Hh,Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+_*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wh=class Wh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wh.prototype.isVector3=!0;var N=Wh,Pu=new N,Vd=new Gn,Xh=class Xh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],T=s[4],M=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*T+l*S,r[6]=a*g+o*M+l*x,r[1]=c*_+u*y+h*A,r[4]=c*m+u*T+h*S,r[7]=c*g+u*M+h*x,r[2]=f*_+d*y+p*A,r[5]=f*m+d*T+p*S,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xh.prototype.isMatrix3=!0;var Mt=Xh,Iu=new Mt,Hd=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:e,whitePoint:n,transfer:La,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Et=m0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Da("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lu(s[a].image)):r.push(Lu(s[a]))}else r=Lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var x0=0,Du=new N,Un=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=rn,a=Wi,o=ii,l=qn,c=i.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Us(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Th;Un.DEFAULT_ANISOTROPY=1;var qh=class qh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(d+1)/2,A=(g+1)/2,S=(u+f)/4,x=(h+_)/4,v=(p+m)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=v/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qh.prototype.isVector4=!0;var Nt=qh,Dl=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ua=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ic=class ic{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,v0)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ss.crossVectors(n,jn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ss.crossVectors(n,jn)),Ss.normalize(),Go.crossVectors(jn,Ss),s[0]=Ss.x,s[4]=Go.x,s[8]=jn.x,s[1]=Ss.y,s[5]=Go.y,s[9]=jn.y,s[2]=Ss.z,s[6]=Go.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],T=n[7],M=n[11],A=n[15],S=s[0],x=s[4],v=s[8],w=s[12],b=s[1],L=s[5],F=s[9],D=s[13],k=s[2],H=s[6],Y=s[10],V=s[14],Q=s[3],J=s[7],re=s[11],ye=s[15];return r[0]=a*S+o*b+l*k+c*Q,r[4]=a*x+o*L+l*H+c*J,r[8]=a*v+o*F+l*Y+c*re,r[12]=a*w+o*D+l*V+c*ye,r[1]=u*S+h*b+f*k+d*Q,r[5]=u*x+h*L+f*H+d*J,r[9]=u*v+h*F+f*Y+d*re,r[13]=u*w+h*D+f*V+d*ye,r[2]=p*S+_*b+m*k+g*Q,r[6]=p*x+_*L+m*H+g*J,r[10]=p*v+_*F+m*Y+g*re,r[14]=p*w+_*D+m*V+g*ye,r[3]=y*S+T*b+M*k+A*Q,r[7]=y*x+T*L+M*H+A*J,r[11]=y*v+T*F+M*Y+A*re,r[15]=y*w+T*D+M*V+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=l*d-c*f,T=o*d-c*h,M=o*f-l*h,A=a*d-c*u,S=a*f-l*u,x=a*h-o*u;return t*(_*y-m*T+g*M)-n*(p*y-m*A+g*S)+s*(p*T-_*A+g*x)-r*(p*M-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*o-n*a,T=t*l-s*a,M=t*c-r*a,A=n*l-s*o,S=n*c-r*o,x=s*c-r*l,v=u*_-h*p,w=u*m-f*p,b=u*g-d*p,L=h*m-f*_,F=h*g-d*_,D=f*g-d*m,k=y*D-T*F+M*L+A*b-S*w+x*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(o*D-l*F+c*L)*H,e[1]=(s*F-n*D-r*L)*H,e[2]=(_*x-m*S+g*A)*H,e[3]=(f*S-h*x-d*A)*H,e[4]=(l*b-a*D-c*w)*H,e[5]=(t*D-s*b+r*w)*H,e[6]=(m*M-p*x-g*T)*H,e[7]=(u*x-f*M+d*T)*H,e[8]=(a*F-o*b+c*v)*H,e[9]=(n*b-t*F-r*v)*H,e[10]=(p*S-_*M+g*y)*H,e[11]=(h*M-u*S-d*y)*H,e[12]=(o*w-a*L-l*v)*H,e[13]=(t*L-n*w+s*v)*H,e[14]=(_*T-p*A-m*y)*H,e[15]=(u*A-h*T+f*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,_=a*u,m=a*h,g=o*h,y=l*c,T=l*u,M=l*h,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+M)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,u=1/o,h=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===oi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ic.prototype.isMatrix4=!0;var bt=ic,Sr=new N,pi=new bt,_0=new N(0,0,0),v0=new N(1,1,1),Ss=new N,Go=new N,jn=new N,Xd=new bt,qd=new Gn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,Yd=new N,br=new Gn,is=new bt,Vo=new N,_a=new N,M0=new N,S0=new Gn,$d=new N(1,0,0),Zd=new N(0,1,0),Jd=new N(0,0,1),Kd={type:"added"},b0={type:"removed"},wr={type:"childadded",child:null},Nu={type:"childremoved",child:null},Uu=!0,Fu=!0,xn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Vn,n=new Gn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Mt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=Fu,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(_a,Vo,this.up):is.lookAt(Vo,_a,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),br.setFromRotationMatrix(is),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),wr.child=e,this.dispatchEvent(wr),wr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu=e}};xn.DEFAULT_UP=new N(0,1,0);var yt=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=p0(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ou(a,r,e+1/3),this.g=Ou(a,r,e),this.b=Ou(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Et.workingToColorSpace(En.copy(this),e),Math.round(Tt(En.r*255,0,255))*65536+Math.round(Tt(En.g*255,0,255))*256+Math.round(Tt(En.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Nn){Et.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(qs),mi.s===0&&(mi.h=qs.h),qs.s===0&&(qs.h=mi.h);let n=Ru(mi.h,qs.h,t),s=Ru(mi.s,qs.s,t),r=Ru(mi.l,qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ye;Ye.NAMES=up;var Fa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new N,ss=new N,Bu=new N,rs=new N,Tr=new N,Ar=new N,jd=new N,ku=new N,zu=new N,Gu=new N,Vu=new Nt,Hu=new Nt,Wu=new Nt,Yr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),ss.subVectors(n,t),Bu.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(ss),l=gi.dot(Bu),c=ss.dot(ss),u=ss.dot(Bu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vu.setScalar(0),Hu.setScalar(0),Wu.setScalar(0),Vu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vu,r.x),a.addScaledVector(Hu,r.y),a.addScaledVector(Wu,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),ss.subVectors(e,t),gi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),gi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Ar.subVectors(r,n),ku.subVectors(e,n);let l=Tr.dot(ku),c=Ar.dot(ku);if(l<=0&&c<=0)return t.copy(n);zu.subVectors(e,s);let u=Tr.dot(zu),h=Ar.dot(zu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Tr,a);Gu.subVectors(e,r);let d=Tr.dot(Gu),p=Ar.dot(Gu);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ar,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return jd.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(jd,o);let g=1/(m+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),Wo.subVectors(this.max,va),Er.subVectors(e.a,va),Cr.subVectors(e.b,va),Rr.subVectors(e.c,va),!Xu(T0,Er,Cr,Rr,Wo)))return!1;bs.subVectors(Cr,Er),ws.subVectors(Rr,Cr),Ys.subVectors(Er,Rr);let t=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-Ys.z,Ys.y,bs.z,0,-bs.x,ws.z,0,-ws.x,Ys.z,0,-Ys.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-Ys.y,Ys.x,0];return Xu(t,Er,Cr,Rr,Wo)?(Xo.crossVectors(bs,ws),t=[Xo.x,Xo.y,Xo.z],Xu(t,Er,Cr,Rr,Wo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new N,new N,new N,new N,new N,new N,new N,new N],xi=new N,Ho=new zi,Er=new N,Cr=new N,Rr=new N,bs=new N,ws=new N,Ys=new N,va=new N,Wo=new N,Xo=new N,$s=new N,T0=[1,0,0,0,1,0,0,0,1];function Xu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$s.fromArray(i,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var sn=new N,qo=new be,A0=0,Ot=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var Qs=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=new zi,ya=new N,qu=new N,us=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(qu)),this.expandByPoint(ya.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C0=0,ai=new bt,Yu=new xn,Pr=new N,Qn=new zi,Ma=new zi,Ni=new N,Yo=new N,$o=new N,Pt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h0(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Qn.min),$o.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Yo.addVectors(Qn.min,Ma.min),$o.addVectors(Qn.max,Ma.max),Qn.expandByPoint(Yo),Qn.expandByPoint($o)):(Qn.expandByPoint(Ma.min),Qn.expandByPoint(Ma.max))}Qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ni.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Ni.add(Pr)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new N,l[w]=new N;let u=new N,h=new N,f=new N,d=new be,p=new be,_=new be,m=new N,g=new N;function y(w,b,L){c[w]=c[b]=c[L]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,L),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(F),o[w].add(m),o[b].add(m),o[L].add(m),l[w].add(g),l[b].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,b=T.length;w<b;++w){let L=T[w],F=L.start,D=L.count;for(let k=F,H=Math.min(e.count,F+D);k<H;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new N,A=new N,S=new N,x=new N;function v(w){S.fromBufferAttribute(s,w),x.copy(S);let b=o[w];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,b);let F=A.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,F)}for(let w=0,b=n.count;w<b;++w)c[w]&&v(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Ot(f,u,h)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new N,$r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.data.array)}},$u=new N,R0=new N,P0=new Mt,ei=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$u.subVectors(n,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P0.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,_i=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=aa,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=ao,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tr=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,Sa=new N,Lr=new N,Dr=new N,Nr=new be,ba=new be,hp=new bt,Zo=new N,wa=new N,Jo=new N,ef=new be,Zu=new be,tf=new be,Zr=class extends xn{constructor(e=new tr){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oa(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new $r(n,3,0,!1)),Ir.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ko(Zo.set(-.5,-.5,0),Dr,a,Lr,s,r),Ko(wa.set(.5,-.5,0),Dr,a,Lr,s,r),Ko(Jo.set(.5,.5,0),Dr,a,Lr,s,r),ef.set(0,0),Zu.set(1,0),tf.set(1,1);let o=e.ray.intersectTriangle(Zo,wa,Jo,!1,Sa);if(o===null&&(Ko(wa.set(-.5,.5,0),Dr,a,Lr,s,r),Zu.set(0,1),o=e.ray.intersectTriangle(Zo,Jo,wa,!1,Sa),o===null))return;let l=e.ray.origin.distanceTo(Sa);l<e.near||l>e.far||t.push({distance:l,point:Sa.clone(),uv:Yr.getInterpolation(Sa,Zo,wa,Jo,ef,Zu,tf,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ko(i,e,t,n,s,r){Nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ba.x=r*Nr.x-s*Nr.y,ba.y=s*Nr.x+r*Nr.y):ba.copy(Nr),i.copy(e),i.x+=ba.x,i.y+=ba.y,i.applyMatrix4(hp)}var os=new N,Ju=new N,jo=new N,Qo=new N,Jr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ju.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(Ju);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jo),o=Qo.dot(this.direction),l=-Qo.dot(jo),c=Qo.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ju).addScaledVector(jo,f),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(u),x,v,w,b,L,F,D,k,H,Y,V,Q;if(M>=A&&M>=S?(w=l,F=h,H=p,Q=g,l>=0?(x=c,v=u,b=f,L=d,D=_,k=m,Y=y,V=T):(x=u,v=c,b=d,L=f,D=m,k=_,Y=T,V=y)):A>=S?(w=c,F=f,H=_,Q=y,c>=0?(x=u,v=l,b=d,L=h,D=m,k=p,Y=T,V=g):(x=l,v=u,b=h,L=d,D=p,k=m,Y=g,V=T)):(w=u,F=d,H=m,Q=T,u>=0?(x=l,v=c,b=h,L=f,D=p,k=_,Y=g,V=y):(x=c,v=l,b=f,L=h,D=_,k=p,Y=y,V=g)),w===0)return null;let J=x/w,re=v/w,ye=1/w,ge=b-J*F,Je=L-re*F,se=D-J*H,Ue=k-re*H,Ve=Y-J*Q,G=V-re*Q,xe=Ve*Ue-G*se,We=ge*G-Je*Ve,ht=se*Je-Ue*ge;if(s){if(xe<0||We<0||ht<0)return null}else if((xe<0||We<0||ht<0)&&(xe>0||We>0||ht>0))return null;let Be=xe+We+ht;if(Be===0)return null;let je=ye*(xe*F+We*H+ht*Q);return(Be>0?je<0:je>0)?null:this.at(je/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new bt,Zs=new Jr,el=new us,sf=new N,tl=new N,nl=new N,il=new N,rf=new N,af=new N,of=new N,sl=new be,rl=new be,al=new be,Ku=new Nt,ol=new Nt,lf=new N,ll=new N,Qe=class extends xn{constructor(e=new Pt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ol.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Ku.fromBufferAttribute(a[c],t),o?ol.addScaledVector(Ku,h):ol.addScaledVector(Ku.sub(n),h))}n.add(ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(el.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(el,sf)===null||Zs.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=T;M<A;M+=3){let S=o.getX(M),x=o.getX(M+1),v=o.getX(M+2);s=cl(this,g,e,n,c,u,h,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=cl(this,a,e,n,c,u,h,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=T;M<A;M+=3){let S=M,x=M+1,v=M+2;s=cl(this,g,e,n,c,u,h,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,T=m+1,M=m+2;s=cl(this,a,e,n,c,u,h,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function L0(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,tl),i.getVertexAttribute("position",l,nl),i.getVertexAttribute("position",c,il);let u=L0(i,e,t,n,tl,nl,il,lf);if(u){let h=new N;Yr.getBarycoord(lf,tl,nl,il,h),s&&(i.getVertexAttribute("uv",o,sl),i.getVertexAttribute("uv",l,rl),i.getVertexAttribute("uv",c,al),u.uv=new be().addScaledVector(sl,h.x).addScaledVector(rl,h.y).addScaledVector(al,h.z)),r&&(i.getVertexAttribute("uv1",o,sl),i.getVertexAttribute("uv1",l,rl),i.getVertexAttribute("uv1",c,al),u.uv1=new be().addScaledVector(sl,h.x).addScaledVector(rl,h.y).addScaledVector(al,h.z)),a&&(i.getVertexAttribute("normal",o,rf),i.getVertexAttribute("normal",l,af),i.getVertexAttribute("normal",c,of),u.normal=new N().addScaledVector(rf,h.x).addScaledVector(af,h.y).addScaledVector(of,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Yr.getNormal(tl,nl,il,f.normal),u.face=f,u.barycoord=h}return u}var Gi=class extends Un{constructor(e=null,t=1,n=1,s,r,a,o,l,c=jt,u=jt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new bt,cf=new bt,ul=[],uf=new zi,D0=new bt,Ta=new Qe,Aa=new us,vi=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),uf.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Aa.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),e.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),cf.multiplyMatrices(n,Ur),Ta.matrixWorld=cf,Ta.raycast(e,ul);for(let a=0,o=ul.length;a<o;a++){let l=ul[a];l.instanceId=r,l.object=this,t.push(l)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,uc,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new us,N0=new be(.5,.5),hl=new N,As=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,g-p,A-y).normalize(),s[1].setComponents(c+a,d+u,g+p,A+y).normalize(),s[2].setComponents(c+o,d+h,g+_,A+T).normalize(),s[3].setComponents(c-o,d-h,g-_,A-T).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-M).normalize(),t===oi)s[5].setComponents(c+l,d+f,g+m,A+M).normalize();else if(t===Vr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=N0.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new bt,Ul=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fl=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new bt,ah=new Jr,dl=new us,fl=new N,Ba=class extends xn{constructor(e=new Pt,t=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;df.copy(s).invert(),ah.copy(e.ray).applyMatrix4(df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let m=c.getX(p);fl.fromBufferAttribute(h,m),ff(fl,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,_=d;p<_;p++)fl.fromBufferAttribute(h,p),ff(fl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ff(i,e,t,n,s,r,a){let o=ah.distanceSqToPoint(i);if(o<t){let l=new N;ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends Un{constructor(e=[],t=fs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jr=class extends Un{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Un{constructor(e,t,n=bi,s,r,a,o=jt,l=jt,c,u=Bi,h=1){if(u!==Bi&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends yi{constructor(e,t=bi,n=fs,s,r,a=jt,o=jt,l,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function p(_,m,g,y,T,M,A,S,x,v,w){let b=M/x,L=A/v,F=M/2,D=A/2,k=S/2,H=x+1,Y=v+1,V=0,Q=0,J=new N;for(let re=0;re<Y;re++){let ye=re*L-D;for(let ge=0;ge<H;ge++){let Je=ge*b-F;J[_]=Je*y,J[m]=ye*T,J[g]=k,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[g]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(ge/x),h.push(1-re/v),V+=1}}for(let re=0;re<v;re++)for(let ye=0;ye<x;ye++){let ge=f+ye+H*re,Je=f+ye+H*(re+1),se=f+(ye+1)+H*(re+1),Ue=f+(ye+1)+H*re;l.push(ge,Je,Ue),l.push(Je,se,Ue),Q+=6}o.addGroup(d,Q,w),d+=Q,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Va=class i extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,_=s+1,m=new N,g=new N;for(let y=0;y<=p;y++){let T=0,M=0,A=0,S=0;if(y<=n){let w=y/n,b=w*Math.PI/2;M=-u-e*Math.cos(b),A=e*Math.sin(b),S=-e*Math.cos(b),T=w*h}else if(y<=n+r){let w=(y-n)/r;M=-u+w*t,A=e,S=0,T=h+w*f}else{let w=(y-n-r)/n,b=w*Math.PI/2;M=u+e*Math.sin(b),A=e*Math.cos(b),S=e*Math.sin(b),T=h+f+w*h}let x=Math.max(0,Math.min(1,T/d)),v=0;y===0?v=-.5/s:y===p&&(v=.5/s);for(let w=0;w<=s;w++){let b=w/s,L=b*Math.PI*2,F=Math.sin(L),D=Math.cos(L);g.x=-A*D,g.y=M,g.z=A*F,o.push(g.x,g.y,g.z),m.set(-A*D,S,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+v,x)}if(y>0){let w=(y-1)*_;for(let b=0;b<s;b++){let L=w+b,F=w+b+1,D=y*_+b,k=y*_+b+1;a.push(L,F,D),a.push(F,k,D)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},li=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,_=[],m=n/2,g=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function y(){let M=new N,A=new N,S=0,x=(t-e)/n;for(let v=0;v<=r;v++){let w=[],b=v/r,L=b*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,k=D*l+o,H=Math.sin(k),Y=Math.cos(k);A.x=L*H,A.y=-b*n+m,A.z=L*Y,h.push(A.x,A.y,A.z),M.set(H,x,Y).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-b),w.push(p++)}_.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let b=_[w][v],L=_[w+1][v],F=_[w+1][v+1],D=_[w][v+1];(e>0||w!==0)&&(u.push(b,L,D),S+=3),(t>0||w!==r-1)&&(u.push(L,F,D),S+=3)}c.addGroup(g,S,0),g+=S}function T(M){let A=p,S=new be,x=new N,v=0,w=M===!0?e:t,b=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let k=F/s*l+o,H=Math.cos(k),Y=Math.sin(k);x.x=w*Y,x.y=m*b,x.z=w*H,h.push(x.x,x.y,x.z),f.push(0,b,0),S.x=H*.5+.5,S.y=Y*.5*b+.5,d.push(S.x,S.y),p++}for(let F=0;F<s;F++){let D=A+F,k=L+F;M===!0?u.push(k,k+1,D):u.push(k+1,k,D),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mn=class i extends Cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ol=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new N,M=new N,A=new N;for(let S=0;S<t.length;S+=3)d(t[S+0],T),d(t[S+1],M),d(t[S+2],A),l(T,M,A,y)}function l(y,T,M,A){let S=A+1,x=[];for(let v=0;v<=S;v++){x[v]=[];let w=y.clone().lerp(M,v/S),b=T.clone().lerp(M,v/S),L=S-v;for(let F=0;F<=L;F++)F===0&&v===S?x[v][F]=w:x[v][F]=w.clone().lerp(b,F/L)}for(let v=0;v<S;v++)for(let w=0;w<2*(S-v)-1;w++){let b=Math.floor(w/2);w%2===0?(f(x[v][b+1]),f(x[v+1][b]),f(x[v][b])):(f(x[v][b+1]),f(x[v+1][b+1]),f(x[v+1][b]))}}function c(y){let T=new N;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let y=new N;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(M,1-A)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let T=a[y+0],M=a[y+2],A=a[y+4],S=Math.max(T,M,A),x=Math.min(T,M,A);S>.9&&x<.1&&(T<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,T){let M=y*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let y=new N,T=new N,M=new N,A=new N,S=new be,x=new be,v=new be;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),v.set(a[b+4],a[b+5]),A.copy(y).add(T).add(M).divideScalar(3);let L=m(A);_(S,b+0,y,L),_(x,b+2,T,L),_(v,b+4,M,L)}}function _(y,T,M,A){A<0&&y.x===1&&(a[T]=y.x-1),M.x===0&&M.z===0&&(a[T]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new bt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bl=class extends Qr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var pf=new N,mf=new N,ju=new Bh,Qu=new Bh,eh=new Bh,Mi=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ju.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,_,m),Qu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,_,m),eh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Qu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),eh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ju.calc(l),Qu.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function U0(i,e){let t=1-i;return t*t*e}function F0(i,e){return 2*(1-i)*i*e}function O0(i,e){return i*i*e}function Ca(i,e,t,n){return U0(i,e)+F0(i,t)+O0(i,n)}function B0(i,e){let t=1-i;return t*t*t*e}function k0(i,e){let t=1-i;return 3*t*t*i*e}function z0(i,e){return 3*(1-i)*i*i*e}function G0(i,e){return i*i*i*e}function Ra(i,e,t,n,s){return B0(i,e)+k0(i,t)+z0(i,n)+G0(i,s)}var Ha=class extends ti{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,s.x,r.x,a.x,o.x),Ra(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends ti{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,s.x,r.x,a.x,o.x),Ra(e,s.y,r.y,a.y,o.y),Ra(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends ti{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ti{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends ti{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends ti{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y),Ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gf(o,l.x,c.x,u.x,h.x),gf(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Mi,CubicBezierCurve:Ha,CubicBezierCurve3:kl,EllipseCurve:Qr,LineCurve:Wa,LineCurve3:zl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:nr}),Vl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends Vl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xa(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Qr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends Ya{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ya().fromJSON(s))}return this}};function V0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Y0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return $a(r,a,t,o,l,c,0),a}function dp(i,e,t,n,s){let r;if(s===sg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xf(a/n|0,i[a],i[a+1],r);return r&&ea(r,r.next)&&(Ja(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ea(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(i,e,t,n,s,r,a){if(!i)return;!a&&r&&j0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?W0(i,n,s,r):H0(i)){e.push(l.i,i.i,c.i),Ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=X0(ir(i),e),$a(i,e,t,n,s,r,2)):a===2&&q0(i,e,t,n,s,r):$a(ir(i),e,t,n,s,r,1);break}}}function H0(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ea(s,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function W0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),_=Math.max(o,l,c),m=Math.max(u,h,f),g=oh(d,p,e,t,n),y=oh(_,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=g&&M&&M.z<=y;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Ea(o,u,l,h,c,f,T.x,T.y)&&Kt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ea(o,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Ea(o,u,l,h,c,f,T.x,T.y)&&Kt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ea(o,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function X0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ea(n,s)&&pp(n,t,t.next,s)&&Za(n,s)&&Za(s,n)&&(e.push(n.i,t.i,s.i),Ja(t),Ja(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tg(a,o)){let l=mp(a,o);a=ir(a,a.next),l=ir(l,l.next),$a(a,e,t,n,s,r,0),$a(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=dp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort($0);for(let r=0;r<s.length;r++)t=Z0(s[r],t);return t}function $0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z0(i,e){let t=J0(i,e);if(!t)return e;let n=mp(t,i);return ir(n,n.next),ir(t,t.next)}function J0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ea(i,t))return t;do{if(ea(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Za(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&K0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function K0(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function j0(i,e,t,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function oh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function eg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ea(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fp(i,e,t,n,s,r,a,o)}function tg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ng(i,e)&&(Za(i,e)&&Za(e,i)&&ig(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||ea(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ea(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=ml(Kt(i,e,t)),r=ml(Kt(i,e,n)),a=ml(Kt(t,n,i)),o=ml(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&pl(i,t,e)||r===0&&pl(i,n,e)||a===0&&pl(t,i,n)||o===0&&pl(t,e,n))}function pl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ml(i){return i>0?1:i<0?-1:0}function ng(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Za(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function ig(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=lh(i.i,i.x,i.y),n=lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xf(i,e,t,n){let s=lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ch=class{static triangulate(e,t,n=2){return V0(e,t,n)}},Ks=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_f(e),vf(n,e);let a=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vf(n,t[l]);let o=ch.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Es=class i extends Pt{constructor(e=new hs([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:rg,T,M=!1,A,S,x,v;if(g){T=g.getSpacedPoints(u),M=!0,f=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,ee),S=new N,x=new N,v=new N}f||(m=0,d=0,p=0,_=0);let w=o.extractPoints(c),b=w.shape,L=w.holes;!Ks.isClockWise(b)&&(b=b.reverse());for(let ee=0,Ie=L.length;ee<Ie;ee++){let _e=L[ee];Ks.isClockWise(_e)&&(L[ee]=_e.reverse())}function D(ee){let _e=10000000000000001e-36,ke=ee[0];for(let Pe=1;Pe<=ee.length;Pe++){let at=Pe%ee.length,Ke=ee[at],xt=Ke.x-ke.x,mt=Ke.y-ke.y,q=xt*xt+mt*mt,P=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(ke.x),Math.abs(ke.y)),we=_e*P*P;if(q<=we){ee.splice(at,1),Pe--;continue}ke=Ke}}D(b),L.forEach(D);let k=L.length,H=b;for(let ee=0;ee<k;ee++){let Ie=L[ee];b=b.concat(Ie)}function Y(ee,Ie,_e){return Ie||ft("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Ie,_e)}let V=b.length;function Q(ee,Ie,_e){let ke,Pe,at,Ke=ee.x-Ie.x,xt=ee.y-Ie.y,mt=_e.x-ee.x,q=_e.y-ee.y,P=Ke*Ke+xt*xt,we=Ke*q-xt*mt;if(Math.abs(we)>Number.EPSILON){let ve=Math.sqrt(P),fe=Math.sqrt(mt*mt+q*q),ae=Ie.x-xt/ve,Ne=Ie.y+Ke/ve,Ae=_e.x-q/fe,Fe=_e.y+mt/fe,I=((Ae-ae)*q-(Fe-Ne)*mt)/(Ke*q-xt*mt);ke=ae+Ke*I-ee.x,Pe=Ne+xt*I-ee.y;let E=ke*ke+Pe*Pe;if(E<=2)return new be(ke,Pe);at=Math.sqrt(E/2)}else{let ve=!1;Ke>Number.EPSILON?mt>Number.EPSILON&&(ve=!0):Ke<-Number.EPSILON?mt<-Number.EPSILON&&(ve=!0):Math.sign(xt)===Math.sign(q)&&(ve=!0),ve?(ke=-xt,Pe=Ke,at=Math.sqrt(P)):(ke=Ke,Pe=xt,at=Math.sqrt(P/2))}return new be(ke/at,Pe/at)}let J=[];for(let ee=0,Ie=H.length,_e=Ie-1,ke=ee+1;ee<Ie;ee++,_e++,ke++)_e===Ie&&(_e=0),ke===Ie&&(ke=0),J[ee]=Q(H[ee],H[_e],H[ke]);let re=[],ye,ge=J.concat();for(let ee=0,Ie=k;ee<Ie;ee++){let _e=L[ee];ye=[];for(let ke=0,Pe=_e.length,at=Pe-1,Ke=ke+1;ke<Pe;ke++,at++,Ke++)at===Pe&&(at=0),Ke===Pe&&(Ke=0),ye[ke]=Q(_e[ke],_e[at],_e[Ke]);re.push(ye),ge=ge.concat(ye)}let Je;if(m===0)Je=Ks.triangulateShape(H,L);else{let ee=[],Ie=[];for(let _e=0;_e<m;_e++){let ke=_e/m,Pe=d*Math.cos(ke*Math.PI/2),at=p*Math.sin(ke*Math.PI/2)+_;for(let Ke=0,xt=H.length;Ke<xt;Ke++){let mt=Y(H[Ke],J[Ke],at);We(mt.x,mt.y,-Pe),ke===0&&ee.push(mt)}for(let Ke=0,xt=k;Ke<xt;Ke++){let mt=L[Ke];ye=re[Ke];let q=[];for(let P=0,we=mt.length;P<we;P++){let ve=Y(mt[P],ye[P],at);We(ve.x,ve.y,-Pe),ke===0&&q.push(ve)}ke===0&&Ie.push(q)}}Je=Ks.triangulateShape(ee,Ie)}let se=Je.length,Ue=p+_;for(let ee=0;ee<V;ee++){let Ie=f?Y(b[ee],ge[ee],Ue):b[ee];M?(x.copy(A.normals[0]).multiplyScalar(Ie.x),S.copy(A.binormals[0]).multiplyScalar(Ie.y),v.copy(T[0]).add(x).add(S),We(v.x,v.y,v.z)):We(Ie.x,Ie.y,0)}for(let ee=1;ee<=u;ee++)for(let Ie=0;Ie<V;Ie++){let _e=f?Y(b[Ie],ge[Ie],Ue):b[Ie];M?(x.copy(A.normals[ee]).multiplyScalar(_e.x),S.copy(A.binormals[ee]).multiplyScalar(_e.y),v.copy(T[ee]).add(x).add(S),We(v.x,v.y,v.z)):We(_e.x,_e.y,h/u*ee)}for(let ee=m-1;ee>=0;ee--){let Ie=ee/m,_e=d*Math.cos(Ie*Math.PI/2),ke=p*Math.sin(Ie*Math.PI/2)+_;for(let Pe=0,at=H.length;Pe<at;Pe++){let Ke=Y(H[Pe],J[Pe],ke);We(Ke.x,Ke.y,h+_e)}for(let Pe=0,at=L.length;Pe<at;Pe++){let Ke=L[Pe];ye=re[Pe];for(let xt=0,mt=Ke.length;xt<mt;xt++){let q=Y(Ke[xt],ye[xt],ke);M?We(q.x,q.y+T[u-1].y,T[u-1].x+_e):We(q.x,q.y,h+_e)}}}Ve(),G();function Ve(){let ee=s.length/3;if(f){let Ie=0,_e=V*Ie;for(let ke=0;ke<se;ke++){let Pe=Je[ke];ht(Pe[2]+_e,Pe[1]+_e,Pe[0]+_e)}Ie=u+m*2,_e=V*Ie;for(let ke=0;ke<se;ke++){let Pe=Je[ke];ht(Pe[0]+_e,Pe[1]+_e,Pe[2]+_e)}}else{for(let Ie=0;Ie<se;Ie++){let _e=Je[Ie];ht(_e[2],_e[1],_e[0])}for(let Ie=0;Ie<se;Ie++){let _e=Je[Ie];ht(_e[0]+V*u,_e[1]+V*u,_e[2]+V*u)}}n.addGroup(ee,s.length/3-ee,0)}function G(){let ee=s.length/3,Ie=0;xe(H,Ie),Ie+=H.length;for(let _e=0,ke=L.length;_e<ke;_e++){let Pe=L[_e];xe(Pe,Ie),Ie+=Pe.length}n.addGroup(ee,s.length/3-ee,1)}function xe(ee,Ie){let _e=ee.length;for(;--_e>=0;){let ke=_e,Pe=_e-1;Pe<0&&(Pe=ee.length-1);for(let at=0,Ke=u+m*2;at<Ke;at++){let xt=V*at,mt=V*(at+1),q=Ie+ke+xt,P=Ie+Pe+xt,we=Ie+Pe+mt,ve=Ie+ke+mt;Be(q,P,we,ve)}}}function We(ee,Ie,_e){l.push(ee),l.push(Ie),l.push(_e)}function ht(ee,Ie,_e){je(ee),je(Ie),je(_e);let ke=s.length/3,Pe=y.generateTopUV(n,s,ke-3,ke-2,ke-1);dt(Pe[0]),dt(Pe[1]),dt(Pe[2])}function Be(ee,Ie,_e,ke){je(ee),je(Ie),je(ke),je(Ie),je(_e),je(ke);let Pe=s.length/3,at=y.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);dt(at[0]),dt(at[1]),dt(at[3]),dt(at[1]),dt(at[2]),dt(at[3])}function je(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function dt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ag(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gl[s.type]().fromJSON(s)),new i(n,e.options)}},rg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(f,1-p),new be(_,1-g)]:[new be(o,1-l),new be(u,1-h),new be(d,1-p),new be(m,1-g)]}};function ag(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cs=class i extends Ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wn=class i extends Pt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new N,f=new be,d=new N,p=new N,_=new N,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=t;y++){let T=n+y*u*s,M=Math.sin(T),A=Math.cos(T);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*A,a.push(h.x,h.y,h.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);let x=l[3*S+0]*M,v=l[3*S+1],w=l[3*S+0]*A;c.push(x,v,w)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let M=T+y*e.length,A=M,S=M+e.length,x=M+e.length+1,v=M+1;r.push(A,S,v),r.push(x,v,S)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Si=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*f-a;for(let T=0;T<c;T++){let M=T*h-r;p.push(M,-y,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let T=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),S=y+1+c*g;d.push(T,M,S),d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ta=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new N,p=new be;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,T=y,M=y+n+1,A=y+n+2,S=y+1;o.push(T,M,S),o.push(M,A,S)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var At=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new N,f=new N,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,M=a+T*o,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let w=v/t,b=s+w*r;h.x=-S*Math.cos(b),h.y=A,h.z=S*Math.sin(b),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let T=u[g][y+1],M=u[g][y],A=u[g+1][y],S=u[g+1][y+1];(g!==0||a>0)&&d.push(T,M,S),(g!==n-1||l<Math.PI)&&d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new N,d=new N,p=new N;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vi=class i extends Pt{constructor(e=new qa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new be,u=new N,h=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),g()}function m(T){u=e.getPointAt(T/t,u);let M=a.normals[T],A=a.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,v=Math.sin(x),w=-Math.cos(x);l.x=w*M.x+v*A.x,l.y=w*M.y+v*A.y,l.z=w*M.z+v*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let A=(s+1)*(T-1)+(M-1),S=(s+1)*T+(M-1),x=(s+1)*T+M,v=(s+1)*(T-1)+M;p.push(A,S,v),p.push(S,x,v)}}function y(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yf(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var gp={clone:cr,merge:Pn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hl=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nn=class extends _i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xn=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=e,o=2*t-n;break;case rh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=e,l=2*n-t;break;case rh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+y*a[c+A]+T*a[l+A]+M*a[h+A];return r}},Yl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},$l=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zl=class extends Rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*f+p*2,y=h[g],T=h[g+1],M=e*f+p*2,A=u[M],S=u[M+1],x=hg(n,t,y,A,s);r[p]=xp(x,_,T,S,m)}return r}};function xp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ug(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=xp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ug(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gl(e.settings)&&(n.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;gl(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gl(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Pl;var Ps=class extends ni{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Pa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Jl.prototype.ValueTypeName="color";var Kl=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Kl.prototype.ValueTypeName="number";var jl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ni{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Pa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Ql.prototype.ValueTypeName="vector";var ec=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_p=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new bt,bf=new N,wf=new N,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=new N,_l=new Gn,Ui=new N,eo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xl,_l,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xl,_l,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new N,Tf=new be,Af=new be,gn=class extends eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uh=class extends Qa{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends na{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sr=class extends eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends Qa{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Or=-90,Br=1,sa=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Or,Br,e,t);s.layers=this.layers,this.add(s);let r=new gn(Or,Br,e,t);r.layers=this.layers,this.add(r);let a=new gn(Or,Br,e,t);a.layers=this.layers,this.add(a);let o=new gn(Or,Br,e,t);o.layers=this.layers,this.add(o);let l=new gn(Or,Br,e,t);l.layers=this.layers,this.add(l);let c=new gn(Or,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nc=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",dg=new RegExp("["+zh+"]","g"),Gh="[^"+zh+"]",fg="[^"+zh.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Gh),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),_g=new RegExp("^"+pg+mg+gg+xg+"$"),vg=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],dh=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(n)||vl.includes(t.objectIndex)||vl.includes(s)||vl.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=dh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);var Ef=new bt,no=class{constructor(e,t,n=0,s=1/0){this.ray=new Jr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(Cf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fh(e[s],this,n,t);return n.sort(Cf),n}};function Cf(i,e){return i.distance-e.distance}function fh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],e,t,!0)}}var Yh=class Yh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yh.prototype.isMatrix2=!0;var ph=Yh;var ls=yg();function yg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Mg(i){Math.abs(i)>65504&&pt("DataUtils.toHalfFloat(): Value out of range."),i=Tt(i,-65504,65504),ls.floatView[0]=i;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function Sg(i){let e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}var io=class{static toHalfFloat(e){return Mg(e)}static fromHalfFloat(e){return Sg(e)}};function Vh(i,e,t,n){let s=bg(n);switch(t){case Ih:return i*e;case uc:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case dc:return i*e*2/s.components*s.byteLength;case Lh:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case vc:case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case go:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bc:case kc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(i){switch(i){case qn:case Eh:return{byteLength:1,components:1};case oa:case Ch:case Rn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case bi:case oc:case On:return{byteLength:4,components:1};case Rh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rg(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ANISOTROPY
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Cx=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform float backgroundBlurriness;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Ug,aomap_fragment:Fg,aomap_pars_fragment:Og,batching_pars_vertex:Bg,batching_vertex:kg,begin_vertex:zg,beginnormal_vertex:Gg,bsdfs:Vg,iridescence_fragment:Hg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:$g,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:jg,common:Qg,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:hx,fog_vertex:dx,fog_pars_vertex:fx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:vx,lights_pars_begin:yx,lights_toon_fragment:Sx,lights_toon_pars_fragment:bx,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Ex,lights_fragment_begin:Cx,lights_fragment_maps:Rx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ux,map_fragment:Fx,map_pars_fragment:Ox,map_particle_fragment:Bx,map_particle_pars_fragment:kx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Vx,morphcolor_vertex:Hx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:$x,normal_pars_fragment:Zx,normal_pars_vertex:Jx,normal_vertex:Kx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:d_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:__,specularmap_fragment:v_,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:S_,transmission_fragment:b_,transmission_pars_fragment:w_,uv_pars_fragment:T_,uv_pars_vertex:A_,uv_vertex:E_,worldpos_vertex:C_,background_vert:R_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:F_,distance_vert:O_,distance_frag:B_,equirect_vert:k_,equirect_frag:z_,linedashed_vert:G_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:$_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:K_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},Mo=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ar});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=rn),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$c=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sa(1,10,null),this._boxMesh=new Qe(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fs||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zc(i,e,t){return new Mo(i,{minFilter:Wi,generateMipmaps:e,type:Rn,colorSpace:Ia,depthBuffer:t})}function ua(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Sn,blending:ar,depthTest:!1,depthWrite:!1})}function vp(i){return ua(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yp(i){return ua(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cv=256,Mp=256,uv=512,Jh=class{constructor(e){this._cubeMapGenerator=new $c(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wc(6/r),16),cv),o=Math.min(2*a,Mp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zc(a,!1,!1),n.texture.minFilter=rn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hv());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fs||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wc(s),Mp),uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hv(){return ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Yi={basic:{uniforms:Pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Pn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Pn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ye(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Pn([He.points,He.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Pn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Pn([He.common,He.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Pn([He.sprite,He.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Pn([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Pn([He.lights,He.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Yi.physical={uniforms:Pn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var qc={r:0,b:0,g:0},dv=new bt,Gp=new Mt;Gp.set(-1,0,0,0,1,0,0,0,1);function fv(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===fs||x===Ds||x===co||x===uo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let v=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==v){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new Jh(i)),x.renderTarget=p.fromTexture(S,v,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(A){let S=!1,x=_(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Qe(new Fn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:cr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Ft,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new Si(2,2),new Qt({name:"BackgroundMaterial",uniforms:cr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(qc,kh(i)),t.buffers.color.setClear(qc.r,qc.g,qc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:y,dispose:M}}function pv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,F,D,k,H){let Y=!1,V=h(L,k,D,F);r!==V&&(r=V,c(r.object)),Y=d(L,k,D,H),Y&&p(L,k,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(L,F,D,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,F,D,k){let H=k.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let V=L.isInstancedMesh===!0?L.id:0,Q=Y[V];Q===void 0&&(Q={},Y[V]=Q);let J=Q[D.id];J===void 0&&(J={},Q[D.id]=J);let re=J[H];return re===void 0&&(re=f(l()),J[H]=re),re}function f(L){let F=[],D=[],k=[];for(let H=0;H<t;H++)F[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,F,D,k){let H=r.attributes,Y=F.attributes,V=0,Q=D.getAttributes();for(let J in Q)if(Q[J].location>=0){let ye=H[J],ge=Y[J];if(ge===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),ye===void 0||ye.attribute!==ge||ge&&ye.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function p(L,F,D,k){let H={},Y=F.attributes,V=0,Q=D.getAttributes();for(let J in Q)if(Q[J].location>=0){let ye=Y[J];ye===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor));let ge={};ge.attribute=ye,ye&&ye.data&&(ge.data=ye.data),H[J]=ge,V++}r.attributes=H,r.attributesNum=V,r.index=k}function _(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let D=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),H[L]!==F&&(i.vertexAttribDivisor(L,F),H[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,k,H,Y,V){V===!0?i.vertexAttribIPointer(L,F,D,H,Y):i.vertexAttribPointer(L,F,D,k,H,Y)}function M(L,F,D,k){_();let H=k.attributes,Y=D.getAttributes(),V=F.defaultAttributeValues;for(let Q in Y){let J=Y[Q];if(J.location>=0){let re=H[Q];if(re===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){let ye=re.normalized,ge=re.itemSize,Je=e.get(re);if(Je===void 0)continue;let se=Je.buffer,Ue=Je.type,Ve=Je.bytesPerElement,G=Ue===i.INT||Ue===i.UNSIGNED_INT||re.gpuType===oc;if(re.isInterleavedBufferAttribute){let xe=re.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ht=re.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Be=0;Be<J.locationSize;Be++)g(J.location+Be,xe.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Be=0;Be<J.locationSize;Be++)m(J.location+Be);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Be=0;Be<J.locationSize;Be++)T(J.location+Be,ge/J.locationSize,Ue,ye,We*Ve,(ht+ge/J.locationSize*Be)*Ve,G)}else{if(re.isInstancedBufferAttribute){for(let xe=0;xe<J.locationSize;xe++)g(J.location+xe,re.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<J.locationSize;xe++)m(J.location+xe);i.bindBuffer(i.ARRAY_BUFFER,se);for(let xe=0;xe<J.locationSize;xe++)T(J.location+xe,ge/J.locationSize,Ue,ye,ge*Ve,ge/J.locationSize*xe*Ve,G)}}else if(V!==void 0){let ye=V[Q];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(J.location,ye);break;case 3:i.vertexAttrib3fv(J.location,ye);break;case 4:i.vertexAttrib4fv(J.location,ye);break;default:i.vertexAttrib1fv(J.location,ye)}}}}y()}function A(){w();for(let L in n){let F=n[L];for(let D in F){let k=F[D];for(let H in k){let Y=k[H];for(let V in Y)u(Y[V].object),delete Y[V];delete k[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let D in F){let k=F[D];for(let H in k){let Y=k[H];for(let V in Y)u(Y[V].object),delete Y[V];delete k[H]}}delete n[L.id]}function x(L){for(let F in n){let D=n[F];for(let k in D){let H=D[k];if(H[L.id]===void 0)continue;let Y=H[L.id];for(let V in Y)u(Y[V].object),delete Y[V];delete H[L.id]}}}function v(L){for(let F in n){let D=n[F],k=L.isInstancedMesh===!0?L.id:0,H=D[k];if(H!==void 0){for(let Y in H){let V=H[Y];for(let Q in V)u(V[Q].object),delete V[Q];delete H[Y]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function w(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function mv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ii&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==On&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:S}}function xv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ei,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,T=y*4,M=g.clippingState||null;l.value=M,M=u(p,f,T,d);for(let A=0;A!==T;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=d;T!==_;++T,M+=4)a.copy(h[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Sp=256,_v=3,vv=20,Vp=256,Hp=16,yv=3,Mv=new N,Sv=new Ye,Jc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $c(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Sv));let m=new sa(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sp,Wc(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Ds?this._setSize(e.image.length===0?Sp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zc(e,!1,!1),n=Math.log2(e)-_v;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=wv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function bv(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function wv(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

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
	`)}function Tv(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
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
	`)}function Av(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===co||d===uo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Mo(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===co||d===uo,_=d===fs||d===Ds;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Jc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Jc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===co?f.mapping=fs:d===uo&&(f.mapping=Ds),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,T=m.count>=65535?er:Qs,M=new T(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let v=0,w=0;v<y;v+=3){let b=x[v+0],L=x[v+1],F=x[v+2];A[w++]=b,A[w++]=L,A[w++]=L,A[w++]=F,A[w++]=F,A[w++]=b}}else{g=m.version;for(let x=0,v=0;x<y;x+=3){let w=x+0,b=x+1,L=x+2;A[v++]=w,A[v++]=b,A[v++]=b,A[v++]=L,A[v++]=L,A[v++]=w}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Rv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Pv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*h),x=new Ua(S,M,A,h);x.type=On,x.needsUpdate=!0;let v=T*4;for(let b=0;b<h;b++){let L=m[b],F=g[b],D=y[b],k=M*A*4*b;for(let H=0;H<L.count;H++){let Y=H*v;d===!0&&(s.fromBufferAttribute(L,H),S[k+Y+0]=s.x,S[k+Y+1]=s.y,S[k+Y+2]=s.z,S[k+Y+3]=0),p===!0&&(s.fromBufferAttribute(F,H),S[k+Y+4]=s.x,S[k+Y+5]=s.y,S[k+Y+6]=s.z,S[k+Y+7]=0),_===!0&&(s.fromBufferAttribute(D,H),S[k+Y+8]=s.x,S[k+Y+9]=s.y,S[k+Y+10]=s.z,S[k+Y+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new be(M,A)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Dv={[vh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[lo]:"CUSTOM_TONE_MAPPING"};function Nv(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Pt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let h=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qe(u,h),d=new sr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,T=[],M=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let v=0;v<T.length;v++){let w=T[v];w.setSize&&w.setSize(S,x)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,v=a.height;T.length>0&&o===null&&(o=new yn(x,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(b=>b.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new yi(x,v),r===!0&&(c.format=Xi,c.type=lr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let b=0;b<T.length;b++){let L=T[b];L.setSize&&L.setSize(x,v),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Hi&&T.length===0)return!1;if(y=x,x!==null){let v=x.width,w=x.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),v=(x-A)/1e3;A=x;let w=a,b=o;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(S,b,w,v),F.needsSwap!==!1&&(w=b,b=b===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,h.defines={},Et.getTransfer(p)===Ft&&(h.defines.SRGB_TRANSFER="");let L=Dv[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(y),S.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Wp=new Un,Xp=new yi(1,1),qp=new za(1),Yp=new Ua,$p=new Nl,Zp=new ka,bp=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function ha(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),un(t,n)}}function zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),un(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),un(t,n)}}function Vv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Qc(i){return i.version===0&&(i.compareFunction=Uh,i.needsUpdate=!0),i}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(Xp):r=Wp,t.setTexture2D(e||r,s)}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$p,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(qp):r=Zp,t.setTextureCube(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yp,s)}function ey(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Gv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return $v;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function ty(i,e){i.uniform1fv(this.addr,e)}function ny(i,e){let t=ha(e,this.size,2);i.uniform2fv(this.addr,t)}function iy(i,e){let t=ha(e,this.size,3);i.uniform3fv(this.addr,t)}function sy(i,e){let t=ha(e,this.size,4);i.uniform4fv(this.addr,t)}function ry(i,e){let t=ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ay(i,e){let t=ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oy(i,e){let t=ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ly(i,e){i.uniform1iv(this.addr,e)}function cy(i,e){i.uniform2iv(this.addr,e)}function uy(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function dy(i,e){i.uniform1uiv(this.addr,e)}function fy(i,e){i.uniform2uiv(this.addr,e)}function py(i,e){i.uniform3uiv(this.addr,e)}function my(i,e){i.uniform4uiv(this.addr,e)}function gy(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(Xp):a=Wp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xy(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$p,r[a])}function _y(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(qp):a=Zp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vy(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yp,r[a])}function yy(i){switch(i){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return uy;case 35669:case 35673:return hy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ey(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yy(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Cp(i,e){i.seq.push(e),i.map[e.id]=e}function My(i,e,t){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cp(t,c===void 0?new Kh(o,i,e):new jh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Qh(o),Cp(t,h)),t=h}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);My(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sy=37297,by=0;function wy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pp=new Mt;function Ty(i){Et._getMatrix(Pp,Et.workingColorSpace,i);let e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wy(i.getShaderSource(e),o)}else return r}function Ay(i,e){let t=Ty(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ey={[vh]:"Linear",[yh]:"Reinhard",[Mh]:"Cineon",[Sh]:"ACESFilmic",[bh]:"AgX",[wh]:"Neutral",[lo]:"Custom"};function Cy(i,e){let t=Ey[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yc=new N;function Ry(){Et.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),e=Yc.y.toFixed(4),t=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Iy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ly(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function Lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(i){return i.replace(Dy,Ny)}function Ny(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ed(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(i){return i.replace(Uy,Fy)}function Fy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Oy={[rr]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function By(i){return Oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ky={[Ds]:"ENVMAP_MODE_REFRACTION"};function zy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gy={[oo]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function Vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gy[i.combine]||"ENVMAP_BLENDING_NONE"}function Hy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=By(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zy(t),h=Vy(t),f=Py(t),d=Iy(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(_=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Ay("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=ed(a),a=Lp(a,t),a=Dp(a,t),o=ed(o),o=Lp(o,t),o=Dp(o,t),a=Np(a),o=Np(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,T=g+m+o,M=Rp(s,s.VERTEX_SHADER,y),A=Rp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(b){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",k=L.trim(),H=F.trim(),Y=D.trim(),V=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let J=Ip(s,M,"vertex"),re=Ip(s,A,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+J+`
`+re)}else k!==""?pt("WebGLProgram: Program Info Log:",k):(H===""||Y==="")&&(Q=!1);Q&&(b.diagnostics={runnable:V,programLog:k,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new ca(s,p),v=Ly(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,Sy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var Wy=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nd(e),t.set(e,n)),n}},nd=class{constructor(e){this.id=Wy++,this.code=e,this.usedTimes=0}};function Xy(i){return i===Ns||i===go||i===xo}function qy(i,e,t,n,s,r){let a=new Xr,o=new td,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,w,b,L,F){let D=b.fog,k=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,Y),Q=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ye=re!==void 0?re.length:0,ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let Je,se,Ue,Ve;if(Q){let ie=Yi[Q];Je=ie.vertexShader,se=ie.fragmentShader}else{Je=x.vertexShader,se=x.fragmentShader;let ie=o.getVertexShaderStage(x),de=o.getFragmentShaderStage(x);o.update(x,ie,de),Ue=ie.id,Ve=de.id}let G=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,ht=L.isBatchedMesh===!0,Be=!!x.map,je=!!x.matcap,dt=!!V,ee=dt&&V.isPMREMTexture===!0,Ie=!!x.aoMap,_e=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,at=!!x.displacementMap,Ke=!!x.emissiveMap,xt=!!x.metalnessMap,mt=!!x.roughnessMap,q=x.anisotropy>0,P=x.clearcoat>0,we=x.diffuseRoughness>0,ve=x.dispersion>0,fe=x.retroreflectivity>0,ae=x.iridescence>0,Ne=x.sheen>0,Ae=x.transmission>0,Fe=q&&!!x.anisotropyMap,I=P&&!!x.clearcoatMap,E=P&&!!x.clearcoatNormalMap,X=P&&!!x.clearcoatRoughnessMap,pe=we&&!!x.diffuseRoughnessMap,he=ae&&!!x.iridescenceMap,Te=ae&&!!x.iridescenceThicknessMap,Re=Ne&&!!x.sheenColorMap,ce=Ne&&!!x.sheenRoughnessMap,le=!!x.specularMap,Ee=!!x.specularColorMap,Xe=!!x.specularIntensityMap,U=Ae&&!!x.transmissionMap,oe=Ae&&!!x.thicknessMap,Me=!!x.gradientMap,ne=!!x.alphaMap,Ce=x.alphaTest>0,Le=!!x.alphaHash,ot=!!x.extensions,Se=Hi;x.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Z=ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ue={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:se,defines:x.defines,customVertexShaderID:Ue,customFragmentShaderID:Ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:ht,batchingColor:ht&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:je,envMap:dt,envMapMode:dt&&V.mapping,envMapPMREM:ee,envMapMaxLod:ee?Z.length-1:null,envMapSize:ee?Z[0].width:null,aoMap:Ie,lightMap:_e,bumpMap:ke,normalMap:Pe,displacementMap:at,emissiveMap:Ke,normalMapObjectSpace:Pe&&x.normalMapType===Kf,normalMapTangentSpace:Pe&&x.normalMapType===_o,packedNormalMap:Pe&&x.normalMapType===_o&&Xy(x.normalMap.format),metalnessMap:xt,roughnessMap:mt,anisotropy:q,anisotropyMap:Fe,clearcoat:P,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:we,diffuseRoughnessMap:pe,dispersion:ve,retroreflection:fe,iridescence:ae,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:Ne,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:le,specularColorMap:Ee,specularIntensityMap:Xe,transmission:Ae,transmissionMap:U,thicknessMap:oe,gradientMap:Me,opaque:x.transparent===!1&&x.blending===aa&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:Ce,alphaHash:Le,combine:x.combine,mapUv:Be&&d(x.map.channel),aoMapUv:Ie&&d(x.aoMap.channel),lightMapUv:_e&&d(x.lightMap.channel),bumpMapUv:ke&&d(x.bumpMap.channel),normalMapUv:Pe&&d(x.normalMap.channel),displacementMapUv:at&&d(x.displacementMap.channel),emissiveMapUv:Ke&&d(x.emissiveMap.channel),metalnessMapUv:xt&&d(x.metalnessMap.channel),roughnessMapUv:mt&&d(x.roughnessMap.channel),anisotropyMapUv:Fe&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(x.sheenRoughnessMap.channel),specularMapUv:le&&d(x.specularMap.channel),specularColorMapUv:Ee&&d(x.specularColorMap.channel),specularIntensityMapUv:Xe&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:oe&&d(x.thicknessMap.channel),alphaMapUv:ne&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pe||q),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Be||ne),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ge,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ke&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)v.push(w),v.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let v=f[x.type],w;if(v){let b=Yi[v];w=gp.clone(b.uniforms)}else w=x.uniforms;return w}function T(x,v){let w=u.get(v);return w!==void 0?++w.usedTimes:(w=new Hy(i,v,x,s),c.push(w),u.set(v,w)),w}function M(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function Yy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let T=o(f,d,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(f,d,p,_,m,g){let y=o(f,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||$y),n.length>1&&n.sort(d||Fp),s.length>1&&s.sort(d||Fp)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Zy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Op,i.set(n,[a])):s>=r.length?(a=new Op,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ye};break;case"SpotLight":t={position:new N,direction:new N,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jy=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e1(i){let e=new Jy,t=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new bt,a=new bt;function o(c){let u=0,h=0,f=0,d=0,p=0,_=0,m=0,g=0,y=0,T=0,M=0,A=0,S=0,x=0,v=0,w=0;c.sort(Qy);for(let L=0,F=c.length;L<F;L++){let D=c[L],k=D.color,H=D.intensity,Y=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*H,h+=k.g*H,f+=k.b*H;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,re=t.get(D);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=re,n.sunShadowMap[p]=V;let ye=J.getViewportCount();for(let ge=0;ge<ye;ge++)n.sunShadowMatrix[_+ge]=J.getMatrix(ge),n.sunShadowCascade[_+ge]=J._cascadeData[ge];_+=ye,p++}n.sun[d]=Q,d++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,re=t.get(D);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=Q,m++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(H),Q.distance=Y,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[y]=Q;let J=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,J.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[y]=J.matrix,D.castShadow){let re=t.get(D);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,n.spotShadow[y]=re,n.spotShadowMap[y]=V,x++}y++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(k).multiplyScalar(H),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Q,T++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let J=D.shadow,re=t.get(D);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,re.shadowCameraNear=J.camera.near,re.shadowCameraFar=J.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(H),Q.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=Q,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==M||b.numSunShadows!==p||b.numDirectionalShadows!==A||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=M,b.numSunShadows=p,b.numDirectionalShadows=A,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=v,n.version=jy++)}function l(c,u){let h=0,f=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Bp(i){let e=new e1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bp(i),e.set(s,[o])):r>=a.length?(o=new Bp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,s1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],r1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],kp=new bt,vo=new N,Zh=new N;function a1(i,e,t){let n=new As,s=new be,r=new be,a=new Nt,o=new Wl,l=new Xl,c={},u=t.maxTextureSize,h={[Ls]:Sn,[Sn]:Ls,[kt]:kt},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(S,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===If&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ar),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=S.length;k<H;k++){let Y=S[k],V=Y.shadow;if(V===void 0){pt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ra){if(Y.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yn(s.x,s.y,{format:Ns,type:Rn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new yi(s.x,s.y,On),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt}else Y.isPointLight?(V.map=new Mo(s.x),V.map.depthTexture=new za(s.x,bi)):(V.map=new yn(s.x,s.y),V.map.depthTexture=new yi(s.x,s.y,bi)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Bi,this.type===rr?(V.map.depthTexture.compareFunction=J?Nh:Dh,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let re=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,v);let ye=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let ge=0;ge<re;ge++){let Je=V.getCamera(ge);if(Y.isPointLight){let se=V.camera,Ue=V.matrix,Ve=Y.distance||se.far;Ve!==se.far&&(se.far=Ve,se.updateProjectionMatrix()),vo.setFromMatrixPosition(Y.matrixWorld),se.position.copy(vo),Zh.copy(se.position),Zh.add(s1[ge]),se.up.copy(r1[ge]),se.lookAt(Zh),se.updateMatrixWorld(),Ue.makeTranslation(-vo.x,-vo.y,-vo.z),kp.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),V._frustum.setFromProjectionMatrix(kp,se.coordinateSystem,se.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(V.map),i.clear());let se=V.getViewport(ge);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),F.viewport(a)}n=V.getFrustum(ge),M(x,v,Je,Y,ye,this.type)}V.isPointLightShadow!==!0&&this.type===ra&&y(V,v),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,L)};function y(S,x){let v=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Ns,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,v,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,v,d,_,null)}function T(S,x,v,w){let b=null,L=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=b.uuid,D=x.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let H=k[D];H===void 0&&(H=b.clone(),k[D]=H,x.addEventListener("dispose",A)),b=H}if(b.visible=x.visible,b.wireframe=x.wireframe,w===ra?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=v}return b}function M(S,x,v,w,b,L){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ra)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let k=e.update(S),H=S.material;if(Array.isArray(H)){let Y=k.groups;for(let V=0,Q=Y.length;V<Q;V++){let J=Y[V],re=H[J.materialIndex];if(re&&re.visible){let ye=T(S,re,w,L);S.onBeforeShadow(i,S,x,v,k,ye,J),i.renderBufferDirect(v,null,k,ye,S,J),S.onAfterShadow(i,S,x,v,k,ye,J)}}}else if(H.visible){let Y=T(S,H,w,L);S.onBeforeShadow(i,S,x,v,k,Y,null),i.renderBufferDirect(v,null,k,Y,S,null),S.onAfterShadow(i,S,x,v,k,Y,null)}}let D=S.children;for(let k=0,H=D.length;k<H;k++)M(D[k],x,v,w,b,L)}function A(S){S.target.removeEventListener("dispose",A);for(let v in c){let w=c[v],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function o1(i,e){function t(){let U=!1,oe=new Nt,Me=null,ne=new Nt(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!U&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,Le,ot,Se,Z){Z===!0&&(Ce*=Se,Le*=Se,ot*=Se),oe.set(Ce,Le,ot,Se),ne.equals(oe)===!1&&(i.clearColor(Ce,Le,ot,Se),ne.copy(oe))},reset:function(){U=!1,Me=null,ne.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,Me=null,ne=null,Ce=null;return{setReversed:function(Le){if(oe!==Le){let ot=e.get("EXT_clip_control");Le?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),oe=Le;let Se=Ce;Ce=null,this.setClear(Se)}},getReversed:function(){return oe},setTest:function(Le){Le?xe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Le){Me!==Le&&!U&&(i.depthMask(Le),Me=Le)},setFunc:function(Le){if(oe&&(Le=op[Le]),ne!==Le){switch(Le){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=Le}},setLocked:function(Le){U=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,oe&&(Le=1-Le),i.clearDepth(Le))},reset:function(){U=!1,Me=null,ne=null,Ce=null,oe=!1}}}function s(){let U=!1,oe=null,Me=null,ne=null,Ce=null,Le=null,ot=null,Se=null,Z=null;return{setTest:function(ue){U||(ue?xe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(ue){oe!==ue&&!U&&(i.stencilMask(ue),oe=ue)},setFunc:function(ue,ie,de){(Me!==ue||ne!==ie||Ce!==de)&&(i.stencilFunc(ue,ie,de),Me=ue,ne=ie,Ce=de)},setOp:function(ue,ie,de){(Le!==ue||ot!==ie||Se!==de)&&(i.stencilOp(ue,ie,de),Le=ue,ot=ie,Se=de)},setLocked:function(ue){U=ue},setClear:function(ue){Z!==ue&&(i.clearStencil(ue),Z=ue)},reset:function(){U=!1,oe=null,Me=null,ne=null,Ce=null,Le=null,ot=null,Se=null,Z=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,T=null,M=null,A=null,S=null,x=null,v=new Ye(0,0,0),w=0,b=!1,L=null,F=null,D=null,k=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=Q>=1):J.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=Q>=2);let re=null,ye={},ge=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),se=new Nt().fromArray(ge),Ue=new Nt().fromArray(Je);function Ve(U,oe,Me,ne){let Ce=new Uint8Array(4),Le=i.createTexture();i.bindTexture(U,Le),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Me;ot++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(oe+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Le}let G={};G[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(zr),Pe(!1),at(mh),xe(i.CULL_FACE),_e(ar);function xe(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function We(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ht(U,oe){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===oe&&f[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),f[i.DRAW_FRAMEBUFFER]=oe,f[i.READ_FRAMEBUFFER]=oe,!0):f[U]===oe?!1:(i.bindFramebuffer(U,oe),f[U]=oe,!0)}function Be(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function je(U,oe){let Me=p,ne=!1;if(U){Me=d.get(oe),Me===void 0&&(Me=[],d.set(oe,Me));let Ce=U.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,ot=Ce.length;Le<ot;Le++)Me[Le]=i.COLOR_ATTACHMENT0+Le;Me.length=Ce.length,ne=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Me)}function dt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let ee={[or]:i.FUNC_ADD,[Lf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};ee[Nf]=i.MIN,ee[Uf]=i.MAX;let Ie={[rc]:i.ZERO,[ro]:i.ONE,[Ff]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(U,oe,Me,ne,Ce,Le,ot,Se,Z,ue){if(U===ar){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),U!==sc){if(U!==g||ue!==b){if((y!==or||A!==or)&&(i.blendEquation(i.FUNC_ADD),y=or,A=or),ue)switch(U){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",U);break}else switch(U){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",U);break}T=null,M=null,S=null,x=null,v.set(0,0,0),w=0,g=U,b=ue}return}Ce=Ce||oe,Le=Le||Me,ot=ot||ne,(oe!==y||Ce!==A)&&(i.blendEquationSeparate(ee[oe],ee[Ce]),y=oe,A=Ce),(Me!==T||ne!==M||Le!==S||ot!==x)&&(i.blendFuncSeparate(Ie[Me],Ie[ne],Ie[Le],Ie[ot]),T=Me,M=ne,S=Le,x=ot),(Se.equals(v)===!1||Z!==w)&&(i.blendColor(Se.r,Se.g,Se.b,Z),v.copy(Se),w=Z),g=U,b=!1}function ke(U,oe){U.side===kt?We(i.CULL_FACE):xe(i.CULL_FACE);let Me=U.side===Sn;oe&&(Me=!Me),Pe(Me),U.blending===aa&&U.transparent===!1?_e(ar):_e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ne=U.stencilWrite;o.setTest(ne),ne&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function at(U){U!==Rf?(xe(i.CULL_FACE),U!==F&&(U===mh?i.cullFace(i.BACK):U===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),F=U}function Ke(U){U!==D&&(V&&i.lineWidth(U),D=U)}function xt(U,oe,Me){U?(xe(i.POLYGON_OFFSET_FILL),(k!==oe||H!==Me)&&(k=oe,H=Me,a.getReversed()&&(oe=-oe,Me=-Me),i.polygonOffset(oe,Me))):We(i.POLYGON_OFFSET_FILL)}function mt(U){U?xe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function q(U){U===void 0&&(U=i.TEXTURE0+Y-1),re!==U&&(i.activeTexture(U),re=U)}function P(U,oe,Me){Me===void 0&&(re===null?Me=i.TEXTURE0+Y-1:Me=re);let ne=ye[Me];ne===void 0&&(ne={type:void 0,texture:void 0},ye[Me]=ne),(ne.type!==U||ne.texture!==oe)&&(re!==Me&&(i.activeTexture(Me),re=Me),i.bindTexture(U,oe||G[U]),ne.type=U,ne.texture=oe)}function we(){let U=ye[re];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function ae(){try{i.texSubImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function pe(){try{i.texImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function he(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function Te(U,oe){h[U]!==oe&&(i.pixelStorei(U,oe),h[U]=oe)}function Re(U){se.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),se.copy(U))}function ce(U){Ue.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ue.copy(U))}function le(U,oe){let Me=c.get(oe);Me===void 0&&(Me=new WeakMap,c.set(oe,Me));let ne=Me.get(U);ne===void 0&&(ne=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,ne,ne),Me.set(U,ne))}function Ee(U,oe,Me){let Ce=c.get(oe).get(U);l[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),l[Ce]=Me)}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,ye={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,T=null,M=null,A=null,S=null,x=null,v=new Ye(0,0,0),w=0,b=!1,L=null,F=null,D=null,k=null,H=null,se.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:We,bindFramebuffer:ht,getBoundFramebuffer:Be,drawBuffers:je,useProgram:dt,setBlending:_e,setMaterial:ke,setFlipSided:Pe,setCullFace:at,setLineWidth:Ke,setPolygonOffset:xt,setScissorTest:mt,activeTexture:q,bindTexture:P,unbindTexture:we,compressedTexImage2D:ve,compressedTexImage3D:fe,texImage2D:X,texImage3D:pe,pixelStorei:Te,getParameter:he,updateUBOMapping:le,uniformBlockBinding:Ee,texStorage2D:I,texStorage3D:E,texSubImage2D:ae,texSubImage3D:Ne,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Fe,scissor:Re,viewport:ce,reset:Xe}}function l1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Da("canvas")}function y(I,E,X){let pe=1,he=Fe(I);if((he.width>X||he.height>X)&&(pe=X/Math.max(he.width,he.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Te=Math.floor(pe*he.width),Re=Math.floor(pe*he.height);f===void 0&&(f=g(Te,Re));let ce=E?g(Te,Re):f;return ce.width=Te,ce.height=Re,ce.getContext("2d").drawImage(I,0,0,Te,Re),pt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Te+"x"+Re+")."),ce}else return"data"in I&&pt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function T(I){return I.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,X,pe,he,Te=!1){if(I!==null){if(i[I]!==void 0)return i[I];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Re;pe&&(Re=e.get("EXT_texture_norm16"),Re||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=E;if(E===i.RED&&(X===i.FLOAT&&(ce=i.R32F),X===i.HALF_FLOAT&&(ce=i.R16F),X===i.UNSIGNED_BYTE&&(ce=i.R8),X===i.UNSIGNED_SHORT&&Re&&(ce=Re.R16_EXT),X===i.SHORT&&Re&&(ce=Re.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ce=i.R8UI),X===i.UNSIGNED_SHORT&&(ce=i.R16UI),X===i.UNSIGNED_INT&&(ce=i.R32UI),X===i.BYTE&&(ce=i.R8I),X===i.SHORT&&(ce=i.R16I),X===i.INT&&(ce=i.R32I)),E===i.RG&&(X===i.FLOAT&&(ce=i.RG32F),X===i.HALF_FLOAT&&(ce=i.RG16F),X===i.UNSIGNED_BYTE&&(ce=i.RG8),X===i.UNSIGNED_SHORT&&Re&&(ce=Re.RG16_EXT),X===i.SHORT&&Re&&(ce=Re.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ce=i.RG8UI),X===i.UNSIGNED_SHORT&&(ce=i.RG16UI),X===i.UNSIGNED_INT&&(ce=i.RG32UI),X===i.BYTE&&(ce=i.RG8I),X===i.SHORT&&(ce=i.RG16I),X===i.INT&&(ce=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),X===i.UNSIGNED_INT&&(ce=i.RGB32UI),X===i.BYTE&&(ce=i.RGB8I),X===i.SHORT&&(ce=i.RGB16I),X===i.INT&&(ce=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),X===i.UNSIGNED_INT&&(ce=i.RGBA32UI),X===i.BYTE&&(ce=i.RGBA8I),X===i.SHORT&&(ce=i.RGBA16I),X===i.INT&&(ce=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGB16_EXT),X===i.SHORT&&Re&&(ce=Re.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),E===i.RGBA){let le=Te?La:Et.getTransfer(he);X===i.FLOAT&&(ce=i.RGBA32F),X===i.HALF_FLOAT&&(ce=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ce=le===Ft?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGBA16_EXT),X===i.SHORT&&Re&&(ce=Re.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(I,E){let X;return I?E===null||E===bi||E===lr?X=i.DEPTH24_STENCIL8:E===On?X=i.DEPTH32F_STENCIL8:E===oa&&(X=i.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===lr?X=i.DEPTH_COMPONENT24:E===On?X=i.DEPTH_COMPONENT32F:E===oa&&(X=i.DEPTH_COMPONENT16),X}function v(I,E){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),_.register(I,E,E)}function b(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function L(I){D(I.target)}function F(I){k(I.target)}function D(I){I.removeEventListener("dispose",L),b(I),Y(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function k(I){I.removeEventListener("dispose",F),b(I),Q(I)}function H(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):D(E))}p.clear(),h.clear()}function Y(I){let E=n.get(I);if(E.__webglInit===void 0)return;let X=I.source,pe=d.get(X);if(pe){let he=pe[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&V(I),Object.keys(pe).length===0&&d.delete(X)}n.remove(I)}function V(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let X=I.source,pe=d.get(X);delete pe[E.__cacheKey],a.memory.textures--}function Q(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&D(X),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let Te=0;Te<E.__webglFramebuffer[he].length;Te++)i.deleteFramebuffer(E.__webglFramebuffer[he][Te]);else i.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)i.deleteFramebuffer(E.__webglFramebuffer[he]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pe=I.textures;for(let he=0,Te=pe.length;he<Te;he++){let Re=n.get(pe[he]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(pe[he])}n.remove(I)}let J=0;function re(){J=0}function ye(){return J}function ge(I){J=I}function Je(){let I=J;return I>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,I}function se(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Ue(I,E){let X=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let pe=I.image;if(pe===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(X,I,E);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function Ve(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){_e(X,I,E);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function G(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){_e(X,I,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function xe(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ke(X,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let We={[Gr]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},ht={[jt]:i.NEAREST,[ac]:i.NEAREST_MIPMAP_NEAREST,[Ah]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Zf]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Be={[Qf]:i.NEVER,[Uh]:i.ALWAYS,[ep]:i.LESS,[Dh]:i.LEQUAL,[tp]:i.EQUAL,[Nh]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function je(I,E){let X=E.magFilter,pe=E.minFilter;if(E.type===On&&E.format!==Bi&&E.format!==Xi&&e.has("OES_texture_float_linear")===!1&&((X!==jt||pe!==jt&&pe!==ac)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=jt,pe=pe!==jt&&pe!==rn&&E.mipmaps.length>0?ac:jt),i.texParameteri(I,i.TEXTURE_WRAP_S,We[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,We[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,We[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ht[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ht[pe]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==Ah&&E.minFilter!==Wi||E.type===On&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function dt(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",L),w(E));let pe=E.source,he=d.get(pe);he===void 0&&(he={},d.set(pe,he));let Te=se(E);if(Te!==I.__cacheKey){he[Te]===void 0&&(he[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),he[Te].usedTimes++;let Re=he[I.__cacheKey];Re!==void 0&&(he[I.__cacheKey].usedTimes--,Re.usedTimes===0&&V(E)),I.__cacheKey=Te,I.__webglTexture=he[Te].texture}return X}function ee(I,E,X){return Math.floor(Math.floor(I/X)/E)}function Ie(I,E,X,pe){let Te=I.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,pe,E.data);else{Te.sort((Xe,U)=>Xe.start-U.start);let Re=0;for(let Xe=1;Xe<Te.length;Xe++){let U=Te[Re],oe=Te[Xe],Me=U.start+U.count,ne=ee(oe.start,E.width,4),Ce=ee(U.start,E.width,4);oe.start<=Me+1&&ne===Ce&&ee(oe.start+oe.count-1,E.width,4)===ne?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Re,Te[Re]=oe)}Te.length=Re+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Xe=0,U=Te.length;Xe<U;Xe++){let oe=Te[Xe],Me=Math.floor(oe.start/4),ne=Math.ceil(oe.count/4),Ce=Me%E.width,Le=Math.floor(Me/E.width),ot=ne,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Le,ot,Se,X,pe,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function _e(I,E,X){let pe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=i.TEXTURE_3D);let he=dt(I,E),Te=E.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+X);let Re=n.get(Te);if(Te.version!==Re.__version||he===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Se=Et.getPrimaries(Et.workingColorSpace),Z=E.colorSpace===ps?null:Et.getPrimaries(E.colorSpace),ue=E.colorSpace===ps||Se===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let le=y(E.image,!1,s.maxTextureSize);le=Ae(E,le);let Ee=r.convert(E.format,E.colorSpace),Xe=r.convert(E.type),U=S(E.internalFormat,Ee,Xe,E.normalized,E.colorSpace,E.isVideoTexture);je(pe,E);let oe,Me=E.mipmaps,ne=E.isVideoTexture!==!0,Ce=Re.__version===void 0||he===!0,Le=Te.dataReady,ot=v(E,le);if(E.isDepthTexture)U=x(E.format===Xi,E.type),Ce&&(ne?t.texStorage2D(i.TEXTURE_2D,1,U,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,U,le.width,le.height,0,Ee,Xe,null));else if(E.isDataTexture)if(Me.length>0){ne&&Ce&&t.texStorage2D(i.TEXTURE_2D,ot,U,Me[0].width,Me[0].height);for(let Se=0,Z=Me.length;Se<Z;Se++)oe=Me[Se],ne?Le&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ee,Xe,oe.data):t.texImage2D(i.TEXTURE_2D,Se,U,oe.width,oe.height,0,Ee,Xe,oe.data);E.generateMipmaps=!1}else ne?(Ce&&t.texStorage2D(i.TEXTURE_2D,ot,U,le.width,le.height),Le&&Ie(E,le,Ee,Xe)):t.texImage2D(i.TEXTURE_2D,0,U,le.width,le.height,0,Ee,Xe,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,Me[0].width,Me[0].height,le.depth);for(let Se=0,Z=Me.length;Se<Z;Se++)if(oe=Me[Se],E.format!==ii)if(Ee!==null)if(ne){if(Le)if(E.layerUpdates.size>0){let ue=Vh(oe.width,oe.height,E.format,E.type);for(let ie of E.layerUpdates){let de=oe.data.subarray(ie*ue/oe.data.BYTES_PER_ELEMENT,(ie+1)*ue/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,ie,oe.width,oe.height,1,Ee,de)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,oe.width,oe.height,le.depth,Ee,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,U,oe.width,oe.height,le.depth,0,oe.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,oe.width,oe.height,le.depth,Ee,Xe,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,U,oe.width,oe.height,le.depth,0,Ee,Xe,oe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ne&&Ce&&t.texStorage2D(i.TEXTURE_2D,ot,U,Me[0].width,Me[0].height);for(let Se=0,Z=Me.length;Se<Z;Se++)oe=Me[Se],E.format!==ii?Ee!==null?ne?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ee,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,U,oe.width,oe.height,0,oe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Le&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ee,Xe,oe.data):t.texImage2D(i.TEXTURE_2D,Se,U,oe.width,oe.height,0,Ee,Xe,oe.data)}else if(E.isDataArrayTexture)if(ne){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,le.width,le.height,le.depth),Le)if(E.layerUpdates.size>0){let Se=Vh(le.width,le.height,E.format,E.type);for(let Z of E.layerUpdates){let ue=le.data.subarray(Z*Se/le.data.BYTES_PER_ELEMENT,(Z+1)*Se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,le.width,le.height,1,Ee,Xe,ue)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ee,Xe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,le.width,le.height,le.depth,0,Ee,Xe,le.data);else if(E.isData3DTexture)ne?(Ce&&t.texStorage3D(i.TEXTURE_3D,ot,U,le.width,le.height,le.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ee,Xe,le.data)):t.texImage3D(i.TEXTURE_3D,0,U,le.width,le.height,le.depth,0,Ee,Xe,le.data);else if(E.isFramebufferTexture){if(Ce)if(ne)t.texStorage2D(i.TEXTURE_2D,ot,U,le.width,le.height);else{let Se=le.width,Z=le.height;for(let ue=0;ue<ot;ue++)t.texImage2D(i.TEXTURE_2D,ue,U,Se,Z,0,Ee,Xe,null),Se>>=1,Z>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Se){Se.appendChild(le),h.add(E),Se.onpaint=de=>{let nt=de.changedElements;for(let St of h)nt.includes(St.image)&&(St.needsUpdate=!0)},Se.requestPaint();return}let Z;try{Z=Se.getElementImageDefaultSize(le)}catch(de){if(de.name!=="InvalidStateError")throw de;Se.requestPaint();return}let ue=Math.ceil(Z.width),ie=Math.ceil(Z.height);if(ue===0||ie===0)return;(Ce||I.__width!==ue||I.__height!==ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ue,ie,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=ue,I.__height=ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:ue,height:ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ne&&Ce){let Se=Fe(Me[0]);t.texStorage2D(i.TEXTURE_2D,ot,U,Se.width,Se.height)}for(let Se=0,Z=Me.length;Se<Z;Se++)oe=Me[Se],ne?Le&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ee,Xe,oe):t.texImage2D(i.TEXTURE_2D,Se,U,Ee,Xe,oe);E.generateMipmaps=!1}else if(ne){if(Ce){let Se=Fe(le);t.texStorage2D(i.TEXTURE_2D,ot,U,Se.width,Se.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Xe,le)}else t.texImage2D(i.TEXTURE_2D,0,U,Ee,Xe,le);T(E)&&E.mipmapsAutoUpdate===!0&&M(pe),Re.__version=Te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ke(I,E,X){if(E.image.length!==6)return;let pe=dt(I,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Te=n.get(he);if(he.version!==Te.__version||pe===!0){t.activeTexture(i.TEXTURE0+X);let Re=Et.getPrimaries(Et.workingColorSpace),ce=E.colorSpace===ps?null:Et.getPrimaries(E.colorSpace),le=E.colorSpace===ps||Re===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,Xe=E.image[0]&&E.image[0].isDataTexture,U=[];for(let ie=0;ie<6;ie++)!Ee&&!Xe?U[ie]=y(E.image[ie],!0,s.maxCubemapSize):U[ie]=Xe?E.image[ie].image:E.image[ie],U[ie]=Ae(E,U[ie]);let oe=U[0],Me=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),Ce=S(E.internalFormat,Me,ne,E.normalized,E.colorSpace),Le=E.isVideoTexture!==!0,ot=Te.__version===void 0||pe===!0,Se=he.dataReady,Z=v(E,oe);je(i.TEXTURE_CUBE_MAP,E);let ue;if(E.isDepthTexture){if(Ce=x(E.format===Xi,E.type),ot)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let ie=0;ie<6;ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ce,oe.width,oe.height,0,Me,ne,null)}else if(Ee){Le&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Ce,oe.width,oe.height);for(let ie=0;ie<6;ie++){ue=U[ie].mipmaps;for(let de=0;de<ue.length;de++){let nt=ue[de];E.format!==ii?Me!==null?Le?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,0,0,nt.width,nt.height,Me,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,Ce,nt.width,nt.height,0,nt.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,0,0,nt.width,nt.height,Me,ne,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,Ce,nt.width,nt.height,0,Me,ne,nt.data)}}}else{if(ue=E.mipmaps,Le&&ot){ue.length>0&&Z++;let ie=Fe(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Ce,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Xe){Le?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,U[ie].width,U[ie].height,Me,ne,U[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ce,U[ie].width,U[ie].height,0,Me,ne,U[ie].data);for(let de=0;de<ue.length;de++){let St=ue[de].image[ie].image;Le?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,0,0,St.width,St.height,Me,ne,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,Ce,St.width,St.height,0,Me,ne,St.data)}}else{Le?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Me,ne,U[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ce,Me,ne,U[ie]);for(let de=0;de<ue.length;de++){let nt=ue[de];Le?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,0,0,Me,ne,nt.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,Ce,Me,ne,nt.image[ie])}}}T(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Te.__version=he.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Pe(I,E,X,pe,he,Te){let Re=r.convert(X.format,X.colorSpace),ce=r.convert(X.type),le=S(X.internalFormat,Re,ce,X.normalized,X.colorSpace),Ee=n.get(E),Xe=n.get(X);if(Xe.__renderTarget=E,!Ee.__hasExternalTextures){let U=Math.max(1,E.width>>Te),oe=Math.max(1,E.height>>Te);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Te,le,U,oe,E.depth,0,Re,ce,null):t.texImage2D(he,Te,le,U,oe,0,Re,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,he,Xe.__webglTexture,0,fe(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,he,Xe.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let pe=E.depthTexture,he=pe&&pe.isDepthTexture?pe.type:null,Te=x(E.stencilBuffer,he),Re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),Te,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),Te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,I)}else{let pe=E.textures;for(let he=0;he<pe.length;he++){let Te=pe[he],Re=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),le=S(Te.internalFormat,Re,ce,Te.normalized,Te.colorSpace);ae(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),le,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(I,E,X){let pe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let Te=pe?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||Te.width!==E.width||Te.height!==E.height)&&(Te.width=E.width,Te.height=E.height,E.depthTexture.needsUpdate=!0),pe?xe(E.depthTexture,0):Ue(E.depthTexture,0);let Re=he.__webglTexture,ce=fe(E),le=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ee=E.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bi)ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,le,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,le,Re,0);else if(E.depthTexture.format===Xi)ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,le,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,le,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(I){let E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",he)};pe.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=pe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let pe=0;pe<6;pe++)Ke(E.__webglFramebuffer[pe],I,pe);else I.texture.mipmaps.length>0?Ke(E.__webglFramebuffer[0],I,0):Ke(E.__webglFramebuffer,I,0);else if(X){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=i.createRenderbuffer(),at(E.__webglDepthbuffer[pe],I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=E.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),at(E.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(I,E,X){let pe=n.get(I);E!==void 0&&Pe(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&xt(I)}function q(I){let E=I.texture,X=n.get(I),pe=n.get(E);I.addEventListener("dispose",F),w(I);let he=I.textures,Te=I.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=E.version,a.memory.textures++),Te){X.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0){X.__webglFramebuffer[ce]=[];for(let le=0;le<E.mipmaps.length;le++)X.__webglFramebuffer[ce][le]=i.createFramebuffer()}else X.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)X.__webglFramebuffer[ce]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ce=0,le=he.length;ce<le;ce++){let Ee=n.get(he[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ae(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){let le=he[ce];X.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ce]);let Ee=r.convert(le.format,le.colorSpace),Xe=r.convert(le.type),U=S(le.internalFormat,Ee,Xe,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),oe=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,X.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),at(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),je(i.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)Pe(X.__webglFramebuffer[ce][le],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else Pe(X.__webglFramebuffer[ce],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);T(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ce=0,le=he.length;ce<le;ce++){let Ee=he[ce],Xe=n.get(Ee),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Xe.__webglTexture),je(U,Ee),Pe(X.__webglFramebuffer,I,Ee,i.COLOR_ATTACHMENT0+ce,U,0),T(Ee)&&M(U)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,pe.__webglTexture),je(ce,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)Pe(X.__webglFramebuffer[le],I,E,i.COLOR_ATTACHMENT0,ce,le);else Pe(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ce,0);T(E)?M(ce):E.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&xt(I)}function P(I){let E=I.textures;for(let X=0,pe=E.length;X<pe;X++){let he=E[X];if(T(he)&&he.mipmapsAutoUpdate===!0){let Te=A(I),Re=n.get(he).__webglTexture;t.bindTexture(Te,Re),M(Te),t.unbindTexture()}}}let we=[];function ve(I){if(I.samples>0){if(ae(I)===!1){let E=I.textures,X=I.width,pe=I.height,he=i.COLOR_BUFFER_BIT,Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(I),ce=E.length>1;if(ce)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let Xe=n.get(E[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,X,pe,0,0,X,pe,he,i.NEAREST),l===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&we.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let Xe=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function ae(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(I){let E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Ae(I,E){let X=I.colorSpace,pe=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Ia&&X!==ps&&(Et.getTransfer(X)===Ft?(pe!==ii||he!==qn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",X)),E}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=re,this.getTextureUnits=ye,this.setTextureUnits=ge,this.setTexture2D=Ue,this.setTexture2DArray=Ve,this.setTexture3D=G,this.setTextureCube=xe,this.rebindTextures=mt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ae,this.dispose=H}function c1(i,e){function t(n,s=ps){let r,a=Et.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Lh)return i.RGB;if(n===ii)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===ho||n===fo||n===po||n===mo)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===vc||n===yc||n===Mc||n===Sc||n===go||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===vc)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===kc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Vc||n===xo||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:u1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new id,g={},y=t.getContextAttributes(),T=null,M=null,A=[],S=[],x=new be,v=null,w=null,b=new gn;b.viewport=new Nt;let L=new gn;L.viewport=new Nt;let F=[b,L],D=new nc,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Ue=A[se];return Ue===void 0&&(Ue=new qr,A[se]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(se){let Ue=A[se];return Ue===void 0&&(Ue=new qr,A[se]=Ue),Ue.getGripSpace()},this.getHand=function(se){let Ue=A[se];return Ue===void 0&&(Ue=new qr,A[se]=Ue),Ue.getHandSpace()};function Y(se){let Ue=S.indexOf(se.inputSource);if(Ue===-1)return;let Ve=A[Ue];Ve!==void 0&&(Ve.update(se.inputSource,se.frame,c||a),Ve.dispatchEvent({type:se.type,data:se.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let se=0;se<A.length;se++){let Ue=S[se];Ue!==null&&(S[se]=null,A[se].disconnect(Ue))}k=null,H=null,m.reset();for(let se in g)delete g[se];if(e.setRenderTarget(T),d=null,f=null,h=null,s=null,M=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),w!==null){let se=w.camera;se.fov=w.fov,se.zoom=w.zoom,se.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,G=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=y.stencil?Xi:Bi,G=y.stencil?lr:bi);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:ii,type:qn,depthTexture:new yi(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(se){for(let Ue=0;Ue<se.removed.length;Ue++){let Ve=se.removed[Ue],G=S.indexOf(Ve);G>=0&&(S[G]=null,A[G].disconnect(Ve))}for(let Ue=0;Ue<se.added.length;Ue++){let Ve=se.added[Ue],G=S.indexOf(Ve);if(G===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(Ve),G=We;break}else if(S[We]===null){S[We]=Ve,G=We;break}if(G===-1)break}let xe=A[G];xe&&xe.connect(Ve)}}function J(se,Ue){Ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let Ue=se.near,Ve=se.far;m.texture!==null&&(m.depthNear>0&&(Ue=m.depthNear),m.depthFar>0&&(Ve=m.depthFar)),D.near=L.near=b.near=Ue,D.far=L.far=b.far=Ve,(k!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=se.layers.mask|6,b.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let G=se.parent,xe=D.cameras;J(D,G);for(let We=0;We<xe.length;We++)J(xe[We],G);D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&se.isPerspectiveCamera&&(w={camera:se,fov:se.fov,zoom:se.zoom}),re(se,D,G)};function re(se,Ue,Ve){Ve===null?se.matrix.copy(Ue.matrixWorld):(se.matrix.copy(Ve.matrixWorld),se.matrix.invert(),se.matrix.multiply(Ue.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Ue.projectionMatrix),se.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Il*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(se){l=se,f!==null&&(f.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(se){return g[se]};let ye=null;function ge(se,Ue){if(u=Ue.getViewerPose(c||a),p=Ue,u!==null){let Ve=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let G=!1;Ve.length!==D.cameras.length&&(D.cameras.length=0,G=!0);for(let Be=0;Be<Ve.length;Be++){let je=Ve[Be],dt=null;if(d!==null)dt=d.getViewport(je);else{let Ie=h.getViewSubImage(f,je);dt=Ie.viewport,Be===0&&(e.setRenderTargetTextures(M,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(M))}let ee=F[Be];ee===void 0&&(ee=new gn,ee.layers.enable(Be),ee.viewport=new Nt,F[Be]=ee),ee.matrix.fromArray(je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(dt.x,dt.y,dt.width,dt.height),Be===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),G===!0&&D.cameras.push(ee)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Be=h.getDepthInformation(Ve[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<Ve.length;Be++){let je=Ve[Be].camera;if(je){let dt=g[je];dt||(dt=new Ga,g[je]=dt);let ee=h.getCameraImage(je);dt.sourceTexture=ee}}}}for(let Ve=0;Ve<A.length;Ve++){let G=S[Ve],xe=A[Ve];G!==null&&xe!==void 0&&xe.update(G,Ue,c||a)}ye&&ye(se,Ue),Ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ue}),p=null}let Je=new zp;Je.setAnimationLoop(ge),this.setAnimationLoop=function(se){ye=se},this.dispose=function(){}}},d1=new bt,Jp=new Mt;Jp.set(-1,0,0,0,1,0,0,0,1);function f1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,kh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,e,t,n){let s={},r={};function a(y,T){let M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let T=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=M.length;S<x;S++){let v=M[S];if(Array.isArray(v))for(let w=0,b=v.length;w<b;w++)u(v[w],S,w,A);else u(v,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,M,A){if(f(y,T,M,A)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let v=0;for(let w=0;w<x.length;w++){let b=x[w],L=_(b,!0);h(b,y.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function h(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function f(y,T,M,A){let S=y.value,x=T+"_"+M;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let v=A[x],w=!1;for(let b=0;b<S.length;b++)d(S[b],v,b)===!0&&(w=!0);return w}return d(S,A,x)}function d(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let T=y.uniforms,M=0,A=16;for(let x=0,v=T.length;x<v;x++){let w=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,L=w.length;b<L;b++){let F=w[b],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(T[x])||Array.isArray(F.value),H=M;for(let V=0,Q=D.length;V<Q;V++){let J=D[V],re=_(J,k),ye=M%A,ge=ye%re.boundary,Je=ye+ge;M+=ge,Je!==0&&A-Je<re.storage&&(M+=A-Je),V===0&&(H=M),M+=re.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=M%A;return S>0&&(M+=A-S),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function g1(){return qi===null&&(qi=new Gi(m1,16,16,Ns,Rn),qi.name="DFG_LUT",qi.minFilter=rn,qi.magFilter=rn,qi.wrapS=Fi,qi.wrapT=Fi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Kc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([fc,dc,hc]),g=new Set([qn,bi,oa,lr,lc,cc]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1,F=null,D=null,k=null,H=null;this._outputColorSpace=Nn;let Y=0,V=0,Q=null,J=-1,re=null,ye=new Nt,ge=new Nt,Je=null,se=new Ye(0),Ue=0,Ve=t.width,G=t.height,xe=1,We=null,ht=null,Be=new Nt(0,0,Ve,G),je=new Nt(0,0,Ve,G),dt=!1,ee=new As,Ie=new Ul,_e=!1,ke=!1,Pe=new bt,at=new N,Ke=new Nt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function q(){return Q===null?xe:1}let P=n;function we(C,B){return t.getContext(C,B)}let ve,fe,ae,Ne,Ae,Fe,I,E,X,pe,he,Te,Re,ce,le,Ee,Xe,U,oe,Me,ne,Ce,Le;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){let B="webgl2";if(P=we(B,C),P===null)throw we(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(C){throw t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),ft("WebGLRenderer: "+C.message),C}function ot(){ve=new Ev(P),ve.init(),ne=new c1(P,ve),fe=new gv(P,ve,e,ne),ae=new o1(P,ve),fe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),D=P.createFramebuffer(),k=P.createFramebuffer(),H=P.createFramebuffer(),Ne=new Pv(P),Ae=new Yy,Fe=new l1(P,ve,ae,Ae,fe,ne,Ne),I=new Av(b),E=new Rg(P),Ce=new pv(P,E),X=new Cv(P,E,Ne,Ce),pe=new Lv(P,X,E,Ce,Ne),U=new Iv(P,fe,Fe),le=new xv(Ae),he=new qy(b,I,ve,fe,Ce,le),Te=new f1(b,Ae),Re=new Zy,ce=new t1(ve),Xe=new fv(b,I,ae,pe,p,l),Ee=new a1(b,pe,fe),Le=new p1(P,Ne,fe,ae),oe=new mv(P,ve,Ne),Me=new Rv(P,ve,Ne),Ne.programs=he.programs,b.capabilities=fe,b.extensions=ve,b.properties=Ae,b.renderLists=Re,b.shadowMap=Ee,b.state=ae,b.info=Ne}_!==qn&&(w=new Nv(_,t.width,t.height,o,s,r));let Se=new sd(b,P);this.xr=Se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(C){C===void 0||C===xe||(xe=C,this.setSize(Ve,G,!1))},this.getSize=function(C){return C.set(Ve,G)},this.setSize=function(C,B,te=!0){if(Se.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=C,G=B,t.width=Math.floor(C*xe),t.height=Math.floor(B*xe),te===!0&&(t.style.width=C+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(Ve*xe,G*xe).floor()},this.setDrawingBufferSize=function(C,B,te){Ve=C,G=B,xe=te,t.width=Math.floor(C*te),t.height=Math.floor(B*te),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(_===qn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ye)},this.getViewport=function(C){return C.copy(Be)},this.setViewport=function(C,B,te,K){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,B,te,K),ae.viewport(ye.copy(Be).multiplyScalar(q()).round())},this.getScissor=function(C){return C.copy(je)},this.setScissor=function(C,B,te,K){C.isVector4?je.set(C.x,C.y,C.z,C.w):je.set(C,B,te,K),ae.scissor(ge.copy(je).multiplyScalar(q()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){ae.setScissorTest(dt=C)},this.setOpaqueSort=function(C){We=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,te=!0){let K=0;if(C){let j=!1;if(Q!==null){let R=Q.texture.format;j=m.has(R)}if(j){let R=Q.texture.type,O=g.has(R),z=Xe.getClearColor(),$=Xe.getClearAlpha(),W=z.r,me=z.g,Ge=z.b;O?(y[0]=W,y[1]=me,y[2]=Ge,y[3]=$,P.clearBufferuiv(P.COLOR,0,y)):(T[0]=W,T[1]=me,T[2]=Ge,T[3]=$,P.clearBufferiv(P.COLOR,0,T))}else K|=P.COLOR_BUFFER_BIT}B&&(K|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),w!==null&&w.dispose(),Xe.dispose(),Re.dispose(),ce.dispose(),Fe.dispose(),Ae.dispose(),I.dispose(),pe.dispose(),X.dispose(),Ce.dispose(),Le.dispose(),he.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",on),Se.removeEventListener("sessionend",en),fn.stop()};function Z(C){C.preventDefault(),Na("WebGLRenderer: Context Lost."),L=!0}function ue(){Na("WebGLRenderer: Context Restored."),L=!1;let C=Ne.autoReset,B=Ee.enabled,te=Ee.autoUpdate,K=Ee.needsUpdate,j=Ee.type;ot(),Ne.autoReset=C,Ee.enabled=B,Ee.autoUpdate=te,Ee.needsUpdate=K,Ee.type=j}function ie(C){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function de(C){let B=C.target;B.removeEventListener("dispose",de),nt(B)}function nt(C){St(C),Ae.remove(C)}function St(C){let B=Ae.get(C).programs;B!==void 0&&(B.forEach(function(te){he.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,te,K,j,R){B===null&&(B=xt);let O=j.isMesh&&j.matrixWorld.determinantAffine()<0,z=yr(C,B,te,K,j);ae.setMaterial(K,O);let $=te.index,W=1;if(K.wireframe===!0){if($=X.getWireframeAttribute(te),$===void 0)return;W=2}let me=te.drawRange,Ge=te.attributes.position,De=me.start*W,st=(me.start+me.count)*W;R!==null&&(De=Math.max(De,R.start*W),st=Math.min(st,(R.start+R.count)*W)),$!==null?(De=Math.max(De,0),st=Math.min(st,$.count)):Ge!=null&&(De=Math.max(De,0),st=Math.min(st,Ge.count));let _t=st-De;if(_t<0||_t===1/0)return;Ce.setup(j,K,z,te,$);let Oe,it=oe;if($!==null&&(Oe=E.get($),it=Me,it.setIndex(Oe)),j.isMesh)K.wireframe===!0?(ae.setLineWidth(K.wireframeLinewidth*q()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if(j.isLine){let et=K.linewidth;et===void 0&&(et=1),ae.setLineWidth(et*q()),j.isLineSegments?it.setMode(P.LINES):j.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else j.isPoints?it.setMode(P.POINTS):j.isSprite&&it.setMode(P.TRIANGLES);if(j.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))it.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let et=j._multiDrawStarts,ze=j._multiDrawCounts,Wt=j._multiDrawCount,vt=$?E.get($).bytesPerElement:1,tn=Ae.get(K).currentProgram.getUniforms();for(let Rt=0;Rt<Wt;Rt++)tn.setValue(P,"_gl_DrawID",Rt),it.render(et[Rt]/vt,ze[Rt])}else if(j.isInstancedMesh)it.renderInstances(De,_t,j.count);else if(te.isInstancedBufferGeometry){let et=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,et);it.renderInstances(De,_t,ze)}else it.render(De,_t)};function zt(C,B,te,K){F!==null&&C.isNodeMaterial&&F.setObject(K,C),_e===!0&&le.setState(C,te,!1),C.transparent===!0&&C.side===kt&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Jn(C,B,K),C.side=Ls,C.needsUpdate=!0,Jn(C,B,K),C.side=kt):Jn(C,B,K)}this.compile=function(C,B,te=null){te===null&&(te=C),F!==null&&F.renderStart(C,B,te),S=ce.get(te),S.init(B),v.push(S),te.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),C!==te&&C.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),ke=this.localClippingEnabled,_e=le.init(this.clippingPlanes,ke),_e===!0&&le.setGlobalState(this.clippingPlanes,B),F!==null&&Ee.render(S.state.shadowsArray,te,B);let K=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let R=j.material;if(R)if(Array.isArray(R))for(let O=0;O<R.length;O++){let z=R[O];zt(z,te,B,j),K.add(z)}else zt(R,te,B,j),K.add(R)}),S=v.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(C,B,te=null){let K=this.compile(C,B,te);return new Promise(j=>{function R(){if(K.forEach(function(O){let $=Ae.get(O).currentProgram;($===void 0||$.isReady())&&K.delete(O)}),K.size===0){j(C);return}setTimeout(R,10)}ve.get("KHR_parallel_shader_compile")!==null?R():setTimeout(R,10)})};let $t=null;function Zt(C){$t&&$t(C)}function on(){fn.stop()}function en(){fn.start()}let fn=new zp;fn.setAnimationLoop(Zt),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(C){$t=C,Se.setAnimationLoop(C),C===null?fn.stop():fn.start()},Se.addEventListener("sessionstart",on),Se.addEventListener("sessionend",en),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(C,B);let te=Se.enabled===!0&&Se.isPresenting===!0,K=w!==null&&(Q===null||te)&&w.begin(b,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(B),B=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,B,Q),S=ce.get(C,v.length),S.init(B),S.state.textureUnits=Fe.getTextureUnits(),v.push(S),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ie.setFromArrayCamera(B):ee.setFromProjectionMatrix(Pe,oi,B.reversedDepth),ke=this.localClippingEnabled,_e=le.init(this.clippingPlanes,ke),A=Re.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let O=b.xr.getDepthSensingMesh();O!==null&&Dt(O,B,-1/0,b.sortObjects)}Dt(C,B,0,b.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),b.sortObjects===!0&&A.sort(We,ht),mt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,mt&&Xe.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&le.beginShadows();let j=S.state.shadowsArray;if(Ee.render(j,C,B),_e===!0&&le.endShadows(),(K&&w.hasRenderPass())===!1){let O=A.opaque,z=A.transmissive;if(S.setupLights(),B.isArrayCamera){let $=B.cameras;if(z.length>0)for(let W=0,me=$.length;W<me;W++){let Ge=$[W];Pi(O,z,C,Ge)}mt&&Xe.render(C);for(let W=0,me=$.length;W<me;W++){let Ge=$[W];pn(A,C,Ge,Ge.viewport)}}else z.length>0&&Pi(O,z,C,B),mt&&Xe.render(C),pn(A,C,B)}Q!==null&&V===0&&(Fe.updateMultisampleRenderTarget(Q),Fe.updateRenderTargetMipmap(Q)),K&&w.end(b),C.isScene===!0&&C.onAfterRender(b,C,B),Ce.resetDefaultState(),J=-1,re=null,v.pop(),v.length>0?(S=v[v.length-1],Fe.setTextureUnits(S.state.textureUnits),_e===!0&&le.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function Dt(C,B,te,K){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let O=B.isArrayCamera?Ie:ee;if(!C.frustumCulled||C.intersectsFrustum(O)){K&&Ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);let z=pe.update(C),$=C.material;$.visible&&A.push(C,z,$,te,Ke.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let O=B.isArrayCamera?Ie:ee;if(!C.frustumCulled||C.intersectsFrustum(O)){let z=pe.update(C),$=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ke.copy(C.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Ke.copy(z.boundingSphere.center)),Ke.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray($)){let W=z.groups;for(let me=0,Ge=W.length;me<Ge;me++){let De=W[me],st=$[De.materialIndex];st&&st.visible&&A.push(C,z,st,te,Ke.z,De,B)}}else $.visible&&A.push(C,z,$,te,Ke.z,null,B)}}}let R=C.children;for(let O=0,z=R.length;O<z;O++)Dt(R[O],B,te,K)}function pn(C,B,te,K){let{opaque:j,transmissive:R,transparent:O}=C;S.setupLightsView(te),_e===!0&&le.setGlobalState(b.clippingPlanes,te),K&&ae.viewport(ye.copy(K)),j.length>0&&mn(j,B,te),R.length>0&&mn(R,B,te),O.length>0&&mn(O,B,te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Pi(C,B,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let De=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new yn(1,1,{generateMipmaps:!0,type:De?Rn:qn,minFilter:Wi,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let R=S.state.transmissionRenderTarget[K.id],O=K.viewport||ye;R.setSize(O.z*b.transmissionResolutionScale,O.w*b.transmissionResolutionScale);let z=b.getRenderTarget(),$=b.getActiveCubeFace(),W=b.getActiveMipmapLevel();b.setRenderTarget(R),b.getClearColor(se),Ue=b.getClearAlpha(),Ue<1&&b.setClearColor(16777215,.5),b.clear(),mt&&Xe.render(te);let me=b.toneMapping;b.toneMapping=Hi;let Ge=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),_e===!0&&le.setGlobalState(b.clippingPlanes,K),mn(C,te,K),Fe.updateMultisampleRenderTarget(R),Fe.updateRenderTargetMipmap(R),ve.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let st=0,_t=B.length;st<_t;st++){let Oe=B[st],{object:it,geometry:et,material:ze,group:Wt}=Oe;if(ze.side===kt&&it.layers.test(K.layers)){let vt=ze.side;ze.side=Sn,ze.needsUpdate=!0,Hs(it,te,K,et,ze,Wt),ze.side=vt,ze.needsUpdate=!0,De=!0}}De===!0&&(Fe.updateMultisampleRenderTarget(R),Fe.updateRenderTargetMipmap(R))}b.setRenderTarget(z,$,W),b.setClearColor(se,Ue),Ge!==void 0&&(K.viewport=Ge),b.toneMapping=me}function mn(C,B,te){let K=B.isScene===!0?B.overrideMaterial:null;for(let j=0,R=C.length;j<R;j++){let O=C[j],{object:z,geometry:$,group:W}=O,me=O.material;me.allowOverride===!0&&K!==null&&(me=K),z.layers.test(te.layers)&&Hs(z,B,te,$,me,W)}}function Hs(C,B,te,K,j,R){F!==null&&j.isNodeMaterial&&F.setObject(C,j),C.onBeforeRender(b,B,te,K,j,R),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(b,B,te,K,C,R),j.transparent===!0&&j.side===kt&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,b.renderBufferDirect(te,B,K,j,C,R),j.side=Ls,j.needsUpdate=!0,b.renderBufferDirect(te,B,K,j,C,R),j.side=kt):b.renderBufferDirect(te,B,K,j,C,R),C.onAfterRender(b,B,te,K,j,R)}function Ii(C){let B=0;for(let te of C)te.texture!==null&&B++;return B}function Jn(C,B,te){B.isScene!==!0&&(B=xt);let K=Ae.get(C),j=S.state.lights,R=S.state.shadowsArray,O=j.state.version,z=he.getParameters(C,j.state,R,B,te,S.state.lightProbeGridArray),$=he.getProgramCacheKey(z),W=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let me=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=I.get(C.envMap||K.environment,me),K.envMapRotation=K.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,W===void 0&&(C.addEventListener("dispose",de),W=new Map,K.programs=W,K.programVariants=new Map);let Ge=W.get($);if(Ge!==void 0){if(K.currentProgram===Ge&&K.lightsStateVersion===O)return Xs(C,z),Ge}else z.uniforms=he.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,te,z),C.onBeforeCompile(z,b),Ge=he.acquireProgram(z,$),W.set($,Ge),K.uniforms=z.uniforms;let De=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=le.uniform),Xs(C,z),K.needsLights=Eu(C),K.lightsStateVersion=O,K.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.sunLights.value=j.state.sun,De.sunLightShadows.value=j.state.sunShadow,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.sunShadowMatrix.value=j.state.sunShadowMatrix,De.sunShadowCascade.value=j.state.sunShadowCascade,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Ii(S.state.lightProbeGridArray),K.currentProgram=Ge,K.uniformsList=null,Ge}function es(C,B,te,K,j){let R=Ae.get(C),O=R.currentProgram.id+","+K+","+j,z=R.programVariants.get(O);return z===void 0?(z=Jn(C,B,te),R.programVariants.set(O,z)):(R.currentProgram=z,R.uniformsList=null,R.outputColorSpace=K,R.toneMapping=j),z}function Ws(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=ca.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Xs(C,B){let te=Ae.get(C);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function yr(C,B,te,K,j){B.isScene!==!0&&(B=xt),Fe.resetTextureUnits();let R=B.fog,O=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,z=Q===null?b.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Et.workingColorSpace,$=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,W=I.get(K.envMap||O,$),me=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ge=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),De=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,_t=!!te.morphAttributes.color,Oe=Hi;K.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=b.toneMapping);let it=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,et=it!==void 0?it.length:0,ze=Ae.get(K),Wt=S.state.lights;if(_e===!0&&(ke===!0||C!==re)){let Vt=C===re&&K.id===J;le.setState(K,C,Vt)}let vt=!1,tn=!1;K.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Wt.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==W||K.fog===!0&&ze.fog!==R||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==me||ze.vertexTangents!==Ge||ze.morphTargets!==De||ze.morphNormals!==st||ze.morphColors!==_t||ze.morphTargetsCount!==et||ze.numLightProbeGrids!==Ii(S.state.lightProbeGridArray)?vt=!0:(ze.outputColorSpace!==z||ze.toneMapping!==Oe)&&(tn=!0):(vt=!0,ze.__version=K.version);let Rt=ze.currentProgram;(vt===!0||tn===!0)&&(Rt=tn===!0?es(K,B,j,z,Oe):Jn(K,B,j),F&&K.isNodeMaterial&&F.onUpdateProgram(K,Rt,ze));let ts=!1,Li=!1,ns=!1,Ct=Rt.getUniforms(),Jt=ze.uniforms;if(ae.useProgram(Rt.program)&&(ts=!0,Li=!0,ns=!0),K.id!==J&&(J=K.id,Li=!0),ts||re!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ct.setValue(P,"projectionMatrix",C.projectionMatrix),Ct.setValue(P,"viewMatrix",C.matrixWorldInverse);let ln=Ct.map.cameraPosition;ln!==void 0&&ln.setValue(P,at.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),re!==C&&(re=C,Li=!0,ns=!0)}if(ze.needsLights&&(Wt.state.sunShadowMap.length>0&&Ct.setValue(P,"sunShadowMap",Wt.state.sunShadowMap,Fe),Wt.state.directionalShadowMap.length>0&&Ct.setValue(P,"directionalShadowMap",Wt.state.directionalShadowMap,Fe),Wt.state.spotShadowMap.length>0&&Ct.setValue(P,"spotShadowMap",Wt.state.spotShadowMap,Fe),Wt.state.pointShadowMap.length>0&&Ct.setValue(P,"pointShadowMap",Wt.state.pointShadowMap,Fe)),j.isSkinnedMesh){Ct.setOptional(P,j,"bindMatrix"),Ct.setOptional(P,j,"bindMatrixInverse");let Vt=j.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ct.setValue(P,"boneTexture",Vt.boneTexture,Fe))}j.isBatchedMesh&&(Ct.setOptional(P,j,"batchingTexture"),Ct.setValue(P,"batchingTexture",j._matricesTexture,Fe),Ct.setOptional(P,j,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",j._indirectTexture,Fe),Ct.setOptional(P,j,"batchingColorTexture"),j._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",j._colorsTexture,Fe));let Kn=te.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&U.update(j,te,Rt),(Li||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,Ct.setValue(P,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=g1()),Li){if(Ct.setValue(P,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&zo(Jt,ns),R&&K.fog===!0&&Te.refreshFogUniforms(Jt,R),Te.refreshMaterialUniforms(Jt,K,xe,G,S.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Vt=M,ln=0;for(let Di of S.state.lightProbeGridArray)Di.texture!==null&&(Vt.textures[ln]=Di.texture,Vt.min[ln]=Di.boundingBox.min,Vt.max[ln]=Di.boundingBox.max,Vt.resolution[ln]=Di.resolution,Vt.intensity[ln]=Di.intensity,ln++);for(let Di in Vt)Vt[Di].length=ln;Jt.probesSH.value=Vt.textures,Jt.probesMin.value=Vt.min,Jt.probesMax.value=Vt.max,Jt.probesResolution.value=Vt.resolution,Jt.probesIntensity.value=Vt.intensity}ca.upload(P,Ws(ze),Jt,Fe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ca.upload(P,Ws(ze),Jt,Fe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ct.setValue(P,"center",j.center),Ct.setValue(P,"modelViewMatrix",j.modelViewMatrix),Ct.setValue(P,"normalMatrix",j.normalMatrix),Ct.setValue(P,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Vt=K.uniformsGroups;for(let ln=0,Di=Vt.length;ln<Di;ln++){let zd=Vt[ln];Le.update(zd,Rt),Le.bind(zd,Rt)}}return Rt}function zo(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Eu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,B,te){let K=Ae.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ae.get(C.texture).__webglTexture=B,Ae.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let te=Ae.get(C);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,te=0){Q=C,Y=B,V=te;let K=null,j=!1,R=!1;if(C){let z=Ae.get(C);if(z.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(P.FRAMEBUFFER,z.__webglFramebuffer),ye.copy(C.viewport),ge.copy(C.scissor),Je=C.scissorTest,ae.viewport(ye),ae.scissor(ge),ae.setScissorTest(Je),J=-1;return}else if(z.__webglFramebuffer===void 0)Fe.setupRenderTarget(C);else if(z.__hasExternalTextures)Fe.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let me=C.depthTexture;if(z.__boundDepthTexture!==me){if(me!==null&&Ae.has(me)&&(C.width!==me.image.width||C.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(C)}}let $=C.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(R=!0);let W=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(W[B])?K=W[B][te]:K=W[B],j=!0):C.samples>0&&Fe.useMultisampledRTT(C)===!1?K=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(W)?K=W[te]:K=W,ye.copy(C.viewport),ge.copy(C.scissor),Je=C.scissorTest}else ye.copy(Be).multiplyScalar(xe).round(),ge.copy(je).multiplyScalar(xe).round(),Je=dt;if(te!==0&&(K=D),ae.bindFramebuffer(P.FRAMEBUFFER,K)&&ae.drawBuffers(C,K),ae.viewport(ye),ae.scissor(ge),ae.setScissorTest(Je),j){let z=Ae.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,z.__webglTexture,te)}else if(R){let z=B;for(let $=0;$<C.textures.length;$++){let W=Ae.get(C.textures[$]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$,W.__webglTexture,te,z)}}else if(C!==null&&te!==0){let z=Ae.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,z.__webglTexture,te)}J=-1};function xa(C){let B=Ae.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=fe.textureFormatReadable(C.format),B.__typeReadable=fe.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,te,K,j,R,O,z=0){if(!(C&&C.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&O!==void 0&&($=$[O]),Array.isArray($)&&($=$[0]),$){let W=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,$);try{let me=C.textures[z],Ge=me.format,De=me.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+z);let st=xa(me);if(st.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-K&&te>=0&&te<=C.height-j&&P.readPixels(B,te,K,j,ne.convert(Ge),ne.convert(De),R)}finally{ae.bindFramebuffer(P.READ_FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(C,B,te,K,j,R,O,z=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&O!==void 0&&($=$[O]),Array.isArray($)&&($=$[0]),$)if(B>=0&&B<=C.width-K&&te>=0&&te<=C.height-j){let W=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,$);let me=C.textures[z],Ge=me.format,De=me.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+z);let st=xa(me);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,R.byteLength,P.STREAM_READ),P.readPixels(B,te,K,j,ne.convert(Ge),ne.convert(De),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(P.READ_FRAMEBUFFER,W);let Oe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ap(P,Oe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,R),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(_t),P.deleteSync(Oe),R}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,te=0){let K=Math.pow(2,-te),j=Math.floor(C.image.width*K),R=Math.floor(C.image.height*K),O=B!==null?B.x:0,z=B!==null?B.y:0;Fe.setTexture2D(C,0),ae.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,te,0,0,O,z,j,R),ae.unbindTexture()},this.copyTextureToTexture=function(C,B,te=null,K=null,j=0,R=0){let O,z,$,W,me,Ge,De,st,_t,Oe=C.isCompressedTexture?C.mipmaps[R]:C.image;if(te!==null)O=te.max.x-te.min.x,z=te.max.y-te.min.y,$=te.isBox3?te.max.z-te.min.z:1,W=te.min.x,me=te.min.y,Ge=te.isBox3?te.min.z:0;else{let Ct=Math.pow(2,-j);O=Math.floor(C.width*Ct),z=Math.floor(C.height*Ct),C.isDataArrayTexture?$=Oe.depth:C.isData3DTexture?$=Math.floor(Oe.depth*Ct):$=1,W=0,me=0,Ge=0}K!==null?(De=K.x,st=K.y,_t=K.z):(De=0,st=0,_t=0);let it=ne.convert(B.format),et=ne.convert(B.type),ze;B.isData3DTexture?(Fe.setTexture3D(B,0),ze=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),ze=P.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),ze=P.TEXTURE_2D),ae.activeTexture(P.TEXTURE0),ae.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),ae.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ae.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Wt=ae.getParameter(P.UNPACK_ROW_LENGTH),vt=ae.getParameter(P.UNPACK_IMAGE_HEIGHT),tn=ae.getParameter(P.UNPACK_SKIP_PIXELS),Rt=ae.getParameter(P.UNPACK_SKIP_ROWS),ts=ae.getParameter(P.UNPACK_SKIP_IMAGES);ae.pixelStorei(P.UNPACK_ROW_LENGTH,Oe.width),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Oe.height),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,W),ae.pixelStorei(P.UNPACK_SKIP_ROWS,me),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,Ge);let Li=C.isDataArrayTexture||C.isData3DTexture,ns=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let Ct=Ae.get(C),Jt=Ae.get(B),Kn=Ae.get(Ct.__renderTarget),Vt=Ae.get(Jt.__renderTarget);ae.bindFramebuffer(P.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let ln=0;ln<$;ln++)Li&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,j,Ge+ln),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,R,_t+ln)),P.blitFramebuffer(W,me,W+O,me+z,De,st,De+O,st+z,P.DEPTH_BUFFER_BIT,P.NEAREST);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Ae.has(C)){let Ct=Ae.get(C),Jt=Ae.get(B);ae.bindFramebuffer(P.READ_FRAMEBUFFER,k),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let Kn=0;Kn<$;Kn++)Li?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.__webglTexture,j,Ge+Kn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ct.__webglTexture,j),ns?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,R,_t+Kn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,R),j!==0?P.blitFramebuffer(W,me,W+O,me+z,De,st,De+O,st+z,P.COLOR_BUFFER_BIT,P.NEAREST):ns?P.copyTexSubImage3D(ze,R,De,st,_t+Kn,W,me,O,z):P.copyTexSubImage2D(ze,R,De,st,W,me,O,z);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ns?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(ze,R,De,st,_t,O,z,$,it,et,Oe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(ze,R,De,st,_t,Oe.width,Oe.height,$,it,Oe.data):P.texSubImage3D(ze,R,De,st,_t,O,z,$,it,et,Oe):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,De,st,O,z,it,et,Oe.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,De,st,Oe.width,Oe.height,it,Oe.data):P.texSubImage2D(P.TEXTURE_2D,R,De,st,O,z,it,et,Oe);ae.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,tn),ae.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,ts),R===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(ze),ae.unbindTexture()},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&Fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Fe.setTextureCube(C,0):C.isData3DTexture?Fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Fe.setTexture2DArray(C,0):Fe.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){Y=0,V=0,Q=null,ae.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function ms(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Kp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);let p=Kp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Kp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?On:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let _=u.getComponent(f,p);o.setComponent(f+h,p,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var em=new Float64Array(1),jp=new Int32Array(em.buffer);function So(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,u=new Float64Array(r*s),h=0;for(let S of n){let x=S.itemSize;for(let v=0;v<r;v++)for(let w=0;w<x;w++){let b=Math.trunc(S.getComponent(v,w)*l+c)+0;u[v*s+h+w]=b===b?b:.5}h+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),y=0;for(let S=0;S<a;S++){let x=t?t.getX(S):S,v=_[x];if(v===4294967295){let w=x*s,b=-2128831035;for(let F=0;F<s;F++)em[0]=u[w+F],b^=jp[0]^jp[1],b=Math.imul(b,2654435761),b^=b>>>16;b=Math.imul(b,2246822507),b^=b>>>13,b=Math.imul(b,3266489909),b^=b>>>16;let L=b&d;for(;;){let F=p[L];if(F===4294967295){m[y]=x,v=y++,p[L]=x;break}let D=F*s,k=!0;for(let H=0;H<s;H++)if(u[D+H]!==u[w+H]){k=!1;break}if(k){v=_[F];break}L=L+1&d}_[x]=v}g[S]=v}let T=m.subarray(0,y),M=new Map,A=i.clone();for(let S in i.attributes)A.setAttribute(S,Qp(i.attributes[S],T,M));for(let S in i.morphAttributes)A.morphAttributes[S]=i.morphAttributes[S].map(x=>Qp(x,T,M));return A.setIndex(y>65535?new er(g.buffer,1):new Qs(g,1)),A}function Qp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var{sin:Bn,cos:ur,PI:Os,sqrt:ud,min:$i,max:tm,abs:eu,floor:hr}=Math,ld=Os*2,bo=(i,e,t)=>i+(e-i)*t,nm=i=>i*i*(3-2*i),cd=(i,e)=>{let t=Bn(i*127.1+e*311.7)*43758.5453;return t-hr(t)},da=(i,e)=>(i%e+e)%e,sm=(i,e,t,n=0)=>{let s=hr(i),r=hr(e),a=nm(i-s),o=nm(e-r),l=(c,u)=>cd(da(c,t)+n,da(u,t)+n*3);return bo(bo(l(s,r),l(s+1,r),a),bo(l(s,r+1),l(s+1,r+1),a),o)},tu=(i,e,t,n,s=4)=>{let r=0,a=.5,o=t;for(let l=0;l<s;l++)r+=a*sm(i*o,e*o,o,n+l*7),a*=.5,o*=2;return r/(1-.5**s)},im=(i,e,t,n)=>{let s=i*t,r=e*t,a=hr(s),o=hr(r),l=9;for(let c=-1;c<2;c++)for(let u=-1;u<2;u++){let h=da(a+c,t)+n,f=da(o+u,t)+n,d=a+c+cd(h,f)-s,p=o+u+cd(f+31,h)-r;l=$i(l,d*d+p*p)}return $i(1,ud(l))},rm=(i,e)=>{let t=new Gi(e,i,i);return t.wrapS=t.wrapT=Gr,t.minFilter=Wi,t.magFilter=rn,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t},rd,ad;function nu(){if(rd)return rd;let i=256,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){let s=n/i,r=t/i,a=tu(s,r,4,1),o=tu(s,r,2,40,2),l=(t*i+n)*4,c=1-eu(tu(s,r,5,80)*2-1),u=.5+.5*Bn(ld*(9*r+2.4*o));e[l]=255*$i(1,.72*u**1.4+.28*a),e[l+1]=255*(.45*a+.55*(1-im(s,r,9,3))),e[l+2]=255*(.65*c**3+.35*a),e[l+3]=255*im(s,r,7,12)}return rd=rm(i,e)}function am(){if(ad)return ad;let i=256,e=new Float32Array(i*i),t=new Uint8Array(i*i*4),n=[[1,2,.3],[-2,3,1.9],[3,1,4],[4,-5,2.2],[-6,4,5.1],[7,7,.8],[-3,9,3.3]];for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=r/i,o=s/i,l=0;n.forEach(([c,u,h])=>{l+=(1-eu(Bn(Os*(c*a+u*o)+h+1.5*sm(a*4,o*4,4,c))))/ud(eu(c)+eu(u))}),e[s*i+r]=l*.35+.35*tu(a,o,8,21)}for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=(l,c)=>e[da(c,i)*i+da(l,i)],o=(s*i+r)*4;t[o]=tm(0,$i(255,128+900*(a(r-1,s)-a(r+1,s)))),t[o+1]=tm(0,$i(255,128+900*(a(r,s-1)-a(r,s+1)))),t[o+2]=255*$i(1,a(r,s)),t[o+3]=255}return ad=rm(i,t)}var Ti={palm:0,leaf:1,grass:2,sea:3,fan:4,vine:5,cluster:6,fern:7},od={};function x1(i){if(od[i])return od[i];let e=11,t=(d=0,p=1)=>(e=e*16807%2147483647,d+(p-d)*(e/2147483647)),n=document.createElement("canvas");n.width=i*4,n.height=i*2;let s=n.getContext("2d",{willReadFrequently:!0});s.lineCap=s.lineJoin="round";let r=d=>{let p=Math.round(255*d);return`rgb(${p},${p},${p})`},a=(d,p)=>{s.save(),s.beginPath(),s.rect(d%4*i,hr(d/4)*i,i,i),s.clip(),s.translate(d%4*i,hr(d/4)*i),s.scale(i,i),p(),s.restore()},o=(d,p,_,m,g,y,T)=>{let M=d+ur(_+y*.5)*m*.55,A=p+Bn(_+y*.5)*m*.55,S=d+ur(_+y)*m,x=p+Bn(_+y)*m,v=-Bn(_)*g,w=ur(_)*g;s.fillStyle=r(T),s.beginPath(),s.moveTo(d+v*.6,p+w*.6),s.quadraticCurveTo(M+v,A+w,S,x),s.quadraticCurveTo(M-v,A-w,d-v*.6,p-w*.6),s.fill(),s.strokeStyle=r($i(1,T+.14)),s.lineWidth=g*.22,s.beginPath(),s.moveTo(d,p),s.quadraticCurveTo(M,A,S,x),s.stroke()};a(0,()=>{for(let d=0;d<27;d++){let p=.05+d/27*.9,_=.5*Bn(Os*$i(1,.2+p*.78))**.7;[-1,1].forEach(m=>o(p*.93,.5,m*bo(1.15,.45,p),_*t(.9,1.04),.019,m*-.18,t(.72,.94)))}s.strokeStyle=r(1),s.lineWidth=.022,s.beginPath(),s.moveTo(0,.5),s.lineTo(.97,.5),s.stroke()}),a(1,()=>{s.fillStyle=r(.82),s.beginPath(),s.moveTo(0,.5);for(let d=1;d>=-1;d-=2)for(let p=0;p<=30;p++){let _=d>0?p/30:1-p/30,m=.44*Bn(Os*$i(1,.06+_*.94))**.62*(1-.1*(p%3===0?1:0));s.lineTo(_*.98,.5+d*m*(_>.99?0:1))}s.closePath(),s.fill(),s.strokeStyle=r(.98),s.lineWidth=.02,s.beginPath(),s.moveTo(0,.5),s.lineTo(.95,.5),s.stroke(),s.lineWidth=.008,s.strokeStyle=r(.66);for(let d=1;d<10;d++)[-1,1].forEach(p=>{let _=d*.085;s.beginPath(),s.moveTo(_,.5),s.quadraticCurveTo(_+.08,.5+p*.16,_+.17,.5+p*.34),s.stroke()})}),a(2,()=>{for(let d=0;d<26;d++){let p=t(.24,.76);o(p,1.01,-Os/2+(p-.5)*1.5+t(-.18,.18),t(.42,.93),t(.016,.027),(p-.5)*1.3,t(.8,1))}}),a(3,()=>{for(let d=0;d<11;d++){let p=.12+d*.076,_=t(.6,.98),m=t(-.09,.09),g=t(.62,.98);s.strokeStyle=r(g);for(let y=0;y<16;y++){let T=S=>[p+Bn(S*4.5+d)*.035*S+m*S*S,1.01-_*S],M=T(y/16),A=T((y+1.1)/16);s.lineWidth=.05*(1-(y/16)**3*.8),s.beginPath(),s.moveTo(...M),s.lineTo(...A),s.stroke()}}});let l=(d,p,_,m,g,y)=>{let T=d+ur(_)*m,M=p+Bn(_)*m;if(s.strokeStyle=r(bo(1,.62,y/9)),s.lineWidth=g,s.beginPath(),s.moveTo(d,p),s.lineTo(T,M),s.stroke(),y){let A=t(.2,.42);l(T,M,_-A,m*t(.8,.93),g*.74,y-1),l(T,M,_+t(.2,.42),m*t(.8,.93),g*.74,y-1)}};a(4,()=>{l(.5,1,-Os/2,.155,.055,9)}),a(5,()=>{s.strokeStyle=r(.6),s.lineWidth=.018,s.beginPath(),s.moveTo(.5,0),s.bezierCurveTo(.62,.3,.38,.6,.5,.97),s.stroke();for(let d=0;d<17;d++){let p=.02+d/17.5,_=.5+.055*Bn(p*ld),m=d%2?1:-1;[m,-m].forEach((g,y)=>o(_,p,Os/2-g*t(.8,1.2),t(.15,.24)*(1-p*.45)*(y?.7:1),.045*(1-p*.4),g*.5,t(.7,1)))}}),a(6,()=>{for(let d=0;d<46;d++){let p=t(0,ld),_=ud(t())*.3;o(.5+ur(p)*_,.5+Bn(p)*_,p+t(-.6,.6),t(.13,.2),.05,t(-.4,.4),t(.6,1))}});let c=(d,p,_,m,g)=>{let y=g?13:1;if(!g)return o(d,p,_,m,m*.2,.2,t(.72,.98));s.strokeStyle=r(.95),s.lineWidth=.007*g,s.beginPath(),s.moveTo(d,p);let T=d,M=p,A=_;for(let S=0;S<y;S++)T+=ur(A)*m/y,M+=Bn(A)*m/y,A+=.018,s.lineTo(T,M);s.stroke(),T=d,M=p,A=_;for(let S=0;S<y;S++){T+=ur(A)*m/y,M+=Bn(A)*m/y,A+=.018;let x=m*.4*Bn(Os*$i(1,.22+S/y*.76));[-1,1].forEach(v=>c(T,M,A+v*1.05,x,g-1))}};a(7,()=>c(0,.5,-.1,.98,2));let u=s.getImageData(0,0,i*4,i*2),h=u.data;for(let d=0;d<h.length;d+=4)h[d+3]<8&&(h[d]=h[d+1]=h[d+2]=205);let f=new Gi(new Uint8Array(h.buffer.slice(0)),i*4,i*2);return f.minFilter=Wi,f.magFilter=rn,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,od[i]=f}var _1=`
#ifdef USE_SSS
float sssK = SSS_K;
vec3 sssLight(vec3 L, vec3 N, vec3 V, vec3 c, vec3 alb) {
  float nl = dot(N, L); vec3 w = sssK * vec3(.6, .42, .36), wrap = clamp((nl + w) / (1. + w), 0., 1.) - max(nl, 0.);
  float back = max(-nl, 0.) * .4 + pow(max(dot(-V, normalize(L + N * .25)), 0.), 5.) * .8;
  vec3 deep = alb * alb / max(max(alb.r, max(alb.g, alb.b)), .06);
  return c * RECIPROCAL_PI * (max(wrap, 0.) * mix(alb, deep, .5) + back * sssK * deep * 1.5);
}
#endif
`,wi=wt,v1=`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	#ifdef USE_SSS
	reflectedLight.directDiffuse += sssLight(directLight.direction, geometryNormal, geometryViewDir, directLight.color, material.diffuseColor);
	#endif`;if(!wi.metiq){wi.tonemapping_pars_fragment=wi.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { float m = max(c.r, max(c.g, c.b)), k = m < .72 ? m : .72 + .28 * (1. - exp(-(m - .72) / .42)); return c * k / max(m, .0001); }"),wi.metiq="1",["lights_lambert_pars_fragment","lights_phong_pars_fragment"].forEach(t=>{wi[t]=_1+wi[t].replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",v1)});let i=wi.shadowmap_pars_fragment.indexOf(`shadow = (
`),e=wi.shadowmap_pars_fragment.indexOf(") * 0.2;",i);i>0&&e>i&&(wi.shadowmap_pars_fragment=wi.shadowmap_pars_fragment.slice(0,i)+`float farK = 0.; for (int i = 0; i < 4; i++) farK += 1. - texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 4, phi) * radius * 3., shadowCoord.z - .045));
				radius *= mix(.8, 3.2, farK * .25); shadow = 0.; for (int i = 0; i < 9; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 9, phi) * radius, shadowCoord.z)); shadow /= 9.;`+wi.shadowmap_pars_fragment.slice(e+8))}var fa=(i,e=.8)=>(i.defines={...i.defines,USE_SSS:"",SSS_K:e.toFixed(2)},i),iu={value:new N},om=`float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void veil(vec3 w,vec3 h){vec3 a=h-cameraPosition;float s=dot(w-cameraPosition,a)/dot(a,a);if(ign(floor(gl_FragCoord.xy))>smoothstep(2.2,5.,length(w-cameraPosition)))discard;if(s<.88){float d=length(w-cameraPosition-a*s);if(ign(floor(gl_FragCoord.xy))>smoothstep(.75,1.9,d/(.5+.6*s)))discard;}}
`,lm=`attribute float sway;attribute vec4 fx;varying vec4 vFx;varying vec3 vWP,vWN;uniform float uT;
`,cm=i=>i.replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx;
#ifdef USE_INSTANCING
vWP=(instanceMatrix*vec4(position,1.)).xyz;vWN=mat3(instanceMatrix)*normal;
#else
vWP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;
#endif
transformed+=vec3(sin(uT*1.6+vWP.x*.6+vWP.z*.4),.7*sin(uT*2.1+vWP.x),cos(uT*1.3+vWP.z*.7))*sway;`),um=`float caus(vec3 p,float up){float d=smoothstep(-.15,-.5,p.y);if(d<=0.)return 0.;vec2 q=p.xz+p.y*.3;float a=min(texture2D(uD,q*.13+uT*vec2(.021,.013)).a,texture2D(uD,q.yx*.16-uT*vec2(.017,.02)).a);return d*smoothstep(.3,.66,a)*max(up,0.);}
`,hm=`vec3 bumped(vec3 n,float h,float k){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*n-g);}
`,dm=`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vFx.w;reflectedLight.directDiffuse*=mix(1.,vFx.w,.4);`;function fm(i,e){let t=fa(new Xn({vertexColors:!0,side:kt}),0);return t.onBeforeCompile=n=>{n.uniforms.uT=i,n.uniforms.uD={value:nu()},n.uniforms.uM={value:new Ye(e)},n.uniforms.uHr=iu,n.vertexShader=lm+cm(n.vertexShader),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform sampler2D uD;uniform vec3 uM;uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;
${om}${hm}${um}vec4 tri(float k,vec3 b){return texture2D(uD,vWP.zy*k)*b.x+texture2D(uD,vWP.xz*k)*b.y+texture2D(uD,vWP.xy*k)*b.z;}
void main() {
veil(vWP,uHr);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
sssK=vFx.y;float kd=floor(vFx.x+.5);vec3 bw=pow(abs(normalize(vWN)),vec3(4.));bw/=bw.x+bw.y+bw.z;
if(kd==1.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=a.b*.7+b.b*.3;diffuseColor.rgb*=.5+.95*h;diffuseColor.rgb=mix(diffuseColor.rgb,mix(uM*(.55+.7*b.g),vec3(.86,.93,1.),smoothstep(8.5,11.,vWP.y)),smoothstep(.55,.85,normalize(vWN).y+(a.g-.5)*.9)*smoothstep(.1,.5,vWP.y)*.85);diffuseColor.rgb*=mix(.62,1.,abs(smoothstep(-.6,.2,vWP.y+(a.g-.5)*.2)-.5)*2.);normal=bumped(normal,h,.16);}
else if(kd==2.){float g=texture2D(uD,vec2(vWP.x+vWP.z,vWP.y*7.)*.16).b,f=texture2D(uD,vec2((vWP.x+vWP.z)*.5,vWP.y*3.)*.9).r;diffuseColor.rgb*=.62+.5*g+.22*f;normal=bumped(normal,g*.7+f*.3,.05);}
else if(kd==3.){float p=tri(1.5,bw).a,h=smoothstep(.5,.1,p);diffuseColor.rgb*=.8+.42*h;normal=bumped(normal,h,.022);}
else if(kd==4.){vec4 a=tri(.12,bw);float h=1.-a.a;diffuseColor.rgb*=.55+.75*h;normal=bumped(normal,h,.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,1.),smoothstep(.25,.6,normalize(vWN).y+(a.g-.5)*.6)*smoothstep(7.5,10.,vWP.y));}
else if(kd==5.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=.5+.5*sin(vWP.y*5.+a.g*4.);diffuseColor.rgb*=.66+.3*h+.3*b.b;normal=bumped(normal,h*.6+b.b*.4,.1);}
diffuseColor.rgb*=1.+caus(vWP,normalize(vWN).y)*1.3;
totalEmissiveRadiance+=diffuseColor.rgb*vFx.z*(.9+.18*sin(uT*1.4+vWP.x));`).replace("uniform sampler2D uD;","uniform float uT;uniform sampler2D uD;").replace("#include <aomap_fragment>",dm)},t.customProgramCacheKey=()=>"padat",t}function pm(i,e){let t=fa(new Xn({vertexColors:!0,side:kt,map:x1(e),alphaTest:.45,alphaToCoverage:!0}),.9);return t.onBeforeCompile=n=>{n.uniforms.uT=i,n.uniforms.uHr=iu,n.vertexShader=lm+cm(n.vertexShader),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;
`+om+`void main() {
veil(vWP,uHr);`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 tx=vMapUv*vec2(${e*4}.,${e*2}.);float lod=.5*log2(max(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))),1.));diffuseColor.a*=1.+lod*.3;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
sssK=vFx.y;totalEmissiveRadiance+=diffuseColor.rgb*vFx.z;`).replace("#include <aomap_fragment>",dm)},t.customProgramCacheKey=()=>"daun"+e,t.userData.keep=!0,t}function mm(i,e,t){let n=new Xn;return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:i,uD:{value:nu()},uH:t}),s.vertexShader=`attribute vec3 aS,aG,aR;attribute vec4 aM;varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=position;vWN=normal;cS=aS;cG=aG;cR=aR;vM=aM;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;uniform sampler2D uD;uniform float uT;uniform vec3 uH;
${hm}${um}void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up=normalize(vWN),bw=pow(abs(up),vec3(4.));bw/=bw.x+bw.y+bw.z;vec4 d1=texture2D(uD,vWP.xz*.2),d2=texture2D(uD,vWP.xz*.83),rk=texture2D(uD,vWP.zy*.24)*bw.x+texture2D(uD,vWP.xz*.24)*bw.y+texture2D(uD,vWP.xy*.24)*bw.z;
float br=(d1.g-.45)*.5+(d2.g-.45)*.3,g=smoothstep(.42,.58,vM.x+br*step(.01,vM.x)),r=smoothstep(.4,.62,vM.y+br*.7*step(.01,vM.y)),sn=smoothstep(.4,.6,vM.z+br*.8*step(.01,vM.z)-(1.-up.y)*.9*vM.z);
vec3 c=cS*(.92+.13*d2.r+.08*d1.r);c=mix(c,cG*(.62+.38*d2.g+.32*d1.g),g);c=mix(c,cR*(.5+.95*rk.b),r);c=mix(c,vec3(.84,.92,1.)*(.93+.1*d1.r),sn);
float hh=mix(mix(mix(d1.r*.05,d1.g*.1+d2.g*.03,g),rk.b*.22,r),d1.g*.05,sn);normal=bumped(normal,hh,1.);
float wt=smoothstep(.2,-.06,vWP.y)*smoothstep(-3.,-.6,vWP.y)*(1.-g);c*=1.-.22*wt;{float cu=smoothstep(-.3,-1.2,vWP.y);c*=1.-.1*cu+caus(vWP,up.y)*.95;}diffuseColor.rgb*=c;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vM.w;reflectedLight.directDiffuse*=mix(1.,vM.w,.5);`).replace("#include <opaque_fragment>",`float fr=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=uH*wt*step(${(e-.05).toFixed(2)},vWP.y)*fr*.4;
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"dunia",n}var{sin:Ut,cos:hn,PI:It,sqrt:vd,atan2:fr,min:yd,max:wo,abs:gs}=Math,ct=(i,e,t)=>i+(e-i)*t,tt=(i,e,t)=>{let n=yd(1,wo(0,(t-i)/(e-i)));return n*n*(3-2*n)},au=7,Bt=(i=0,e=1)=>(au=au*16807%2147483647,i+(e-i)*(au/2147483647)),dr=(i,e)=>{let t=Ut(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Xt(i,e){let t=Math.floor(i),n=Math.floor(e),s=tt(0,1,i-t),r=tt(0,1,e-n);return ct(ct(dr(t,n),dr(t+1,n),s),ct(dr(t,n+1),dr(t+1,n+1),s),r)}var In=()=>0,qe=(i,e,t,n=1,s=0,r=0,a=0)=>new bt().compose(new N(i,e,t),new Gn().setFromEuler(new Vn(r,s,a,"YXZ")),Array.isArray(n)?new N(...n):new N(n,n,n));function $e(i,e,t,n=[0,.1,0]){i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*3),o=new Float32Array(s.count),l=new Ye;for(let u=0;u<s.count;u++)typeof e=="function"?e(l,s.getX(u),s.getY(u),s.getZ(u),r.getY(u)):l.set(e),a.set([l.r,l.g,l.b],u*3),o[u]=t?t(s.getX(u),s.getY(u),s.getZ(u)):0;i.setAttribute("color",new Ot(a,3)),i.setAttribute("sway",new Ot(o,1));let c=new Float32Array(s.count*4);for(let u=0;u<s.count;u++)c.set([n[0],n[1],n[2],1],u*4);return i.setAttribute("fx",new Ot(c,4)),i}var y1=[1,0,0],bn=[2,0,0],lu=[3,.6,0];function xs(i,e,t,n,s=.9,r=0){i=i.index?i.toNonIndexed():i;let a=i.attributes.uv.clone();for(let o=0;o<a.count;o++)a.setXY(o,(e%4+.01+.98*a.getX(o))/4,(Math.floor(e/4)+.01+.98*a.getY(o))/2);return i=$e(i,t,n,[0,s,r]),i.setAttribute("uv",a),i.userData.cut=!0,i}function cu(i,e,t=.12,n=3){let s=[],r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let u of[-1,1]){let h=c/n;if(s.push(u*i/2,e*h,t*e*h*h),r.push(u/2+.5,1-h),a.push(u*.3,.85,.4),c<n&&u<0){let f=c*2;o.push(f,f+1,f+2,f+2,f+1,f+3)}}let l=new Pt;return l.setAttribute("position",new lt(s,3)),l.setAttribute("normal",new lt(a,3)),l.setAttribute("uv",new lt(r,2)),l.setIndex(o),l}var rt=(i,e)=>i.clone().applyMatrix4(e),_n=new Ye,vn=new Ye,kn=(i,e,t,n,s="y")=>(r,a,o,l)=>r.lerpColors(_n.set(i),vn.set(e),tt(t,n,s==="y"?o:vd(a*a+l*l))),hd=[];function Bs(i){if(hd[i])return hd[i];let e=new Cs(1,6);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=So(e,.001);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n),o=Xt(s*1.6+i*5+20,a*1.6+r*1.9+20),l=Xt(s*3.4-r*1.3+40+i,a*3.4+r*2.1+40),c=Xt(s*8+r*3+60,a*8-r*5+60),u=1-gs(l*2-1),h=gs(((r*3.2+o*1.5)%1+1)%1-.5)*2,f=.72+.38*o+.13*u*u+.05*c-.05*tt(.75,1,h);t.setXYZ(n,s*f,wo(-.3,r*f*.82),a*f)}return e.computeVertexNormals(),hd[i]=$e(e,(n,s,r,a,o)=>n.lerpColors(_n.set("#48707f"),vn.set("#a9c9c8"),tt(-.5,.95,o+.5*(Xt(s*4,a*4+r*3)-.5))),null,y1)}function si(i,e,t,n=7,s=2){let r=new Mi(i.map(h=>new N(...h))),a=i.length*s,o=new Vi(r,a,1,n),l=o.attributes.position,c=new N,u=new N;for(let h=0;h<=a;h++){r.getPointAt(h/a,u);let f=ct(e,t,h/a);for(let d=0;d<=n;d++){let p=h*(n+1)+d;c.fromBufferAttribute(l,p).sub(u).multiplyScalar(f).add(u),l.setXYZ(p,c.x,c.y,c.z)}}return o}function To(i,e,t,n=.35,s=8,r=!1){let a=[],o=[],l=[];for(let u=0;u<=s;u++){let h=u/s,f=r?e:e*Ut(It*yd(1,.12+h*.88))**.75*(u===s?0:1),d=i*h*(1-.18*t*h),p=.55*i*h*(1-h)-t*i*.42*h*h;if(a.push(d,p-f*n,-f,d,p,0,d,p-f*n,f),l.push(h,0,h,.5,h,1),u<s){let _=u*3;o.push(_,_+1,_+3,_+3,_+1,_+4,_+1,_+2,_+4,_+4,_+2,_+5)}}let c=new Pt;return c.setAttribute("position",new lt(a,3)),c.setAttribute("uv",new lt(l,2)),c.setIndex(o),c.computeVertexNormals(),c}function gm(i,e,t,n,s,r){let a=In(e,t)-.1,o=[hn(r)*s,n,Ut(r)*s],l=si([[0,0,0],[o[0]*.15,n*.35,o[2]*.15],[o[0]*.5,n*.7,o[2]*.5],o],.36,.19,9);i.push(rt($e(l,(h,f,d)=>{let p=d*2.1%1;h.lerpColors(_n.set("#9a5b2b"),vn.set("#cf8b4a"),tt(0,.75,p))},null,bn),qe(e,a,t)));let c=xs(To(3,.86,1.08,.34,10,!0),Ti.palm,(h,f,d,p)=>h.lerpColors(_n.set("#3aa03a"),vn.set("#b9e648"),tt(.2,2.8,f)),h=>h*.05);for(let h=0;h<13;h++)i.push(rt(c,qe(e+o[0],a+n,t+o[2],[1,.82,.92][h%3],h/13*It*2+r,0,[.02,.4,.75][h%3])));let u=$e(new At(.17,10,8),"#7a4a24");for(let h=0;h<3;h++)i.push(rt(u,qe(e+o[0]+hn(h*2.1)*.23,a+n-.2,t+o[2]+Ut(h*2.1)*.23)))}function dd(i,e,t,n,s,r,a,o=.7){let l=xs(To(1.1,.26,.6,.3,6,!0),e>0||r[1]==="d"?Ti.leaf:Ti.fern,kn(r,a,0,.95,"r"),c=>c*.05);for(let c=0;c<s;c++)i.push(rt(l,qe(e,In(e,t)-.03,t,n*(c%2?.8:1),c/s*It*2+e,0,o+(c%2?.4:0))))}var pr=(i,e,t)=>new N(i,e,t);function uu(i,e,t,n,s,r,a){let o=pr(Bt(-1,1),Bt(-1,1),Bt(-1,1)).cross(t).normalize(),l=e.clone().addScaledVector(t,n),c=e.clone().lerp(l,.5).addScaledVector(o,n*.09);if(i.push([si([e.toArray(),c.toArray(),l.toArray()],s,s*.8,wo(4,r+3),1),r]),!r){let f=new At(s*.98,6,4);f.translate(...l),i.push([f,0]),a.tip&&a.tip(l,t);return}let u=Bt()<a.split?3:2,h=Bt(0,It);for(let f=0;f<u;f++){let d=t.clone().applyAxisAngle(o,Bt(.7,1.2)*a.spread).applyAxisAngle(t,h+f/u*It*2);d.y+=a.lift,uu(i,l,d.normalize(),n*a.shrink*Bt(.88,1.1),s*.8*u**-.42,r-1,a)}}function fd(i,e,t,n,s,r,a,o=0){let l=[],c={split:.25,spread:.55,shrink:.8,lift:.16};[[0,1],[.95,.75],[-.95,.75],[.1,.6]].forEach(([u,h],f)=>uu(l,pr(u*.05,-.1,0),pr(Ut(u),hn(u),f===3?.9:Bt(-.3,.3)).normalize(),.5*h+.07,.13,3,c)),l.forEach(([u])=>i.push(rt($e(u,kn(s,r,.1,1.5),null,[3,.7,o]),qe(e,In(e,t),t,n,a))))}function pd(i,e,t,n,s,r,a,o=0){[[0,1],[.7,.72]].forEach(([l,c])=>i.push(rt(xs(cu(1.7,1.6,.1,4),Ti.fan,kn(s,r,0,1.5),(u,h)=>h*.03,.9,o),qe(e+l*.35,In(e,t)-.08,t-l*.3,n*c,a+l))))}function M1(i,e,t,n){let s=[],r=xs(To(1.15,.56,.35,.1,2,!0).translate(-.55,0,0),Ti.cluster,(o,l,c,u)=>o.lerpColors(_n.set("#3c9440"),vn.set("#a6dc56"),.5+.5*Ut(l*3+u*5)),()=>.035),a=qe(e,In(e,t),t,n);for(let o=0;o<9;o++){let l=o*.7+e,c=Bt(.7,1.15);s.push([si([[hn(l)*c,-.25,Ut(l)*c],[hn(l)*c*.75,.45,Ut(l)*c*.75],[0,Bt(.8,1.2),0]],.045,.085,6),2])}uu(s,pr(0,.75,0),pr(.12,1,.05).normalize(),.85,.2,4,{split:.35,spread:.72,shrink:.76,lift:.1,tip:(o,l)=>{for(let c=0;c<2;c++)i.push(rt(r,a.clone().multiply(qe(o.x+l.x*.15,o.y+.12*c,o.z+l.z*.15,Bt(.8,1.15),Bt(0,6.28),Bt(-.5,.5),Bt(-.4,.4)))))}}),s.forEach(([o])=>i.push(rt($e(o,kn("#6b4a35","#a5805c",0,2.6),null,bn),a)))}function xm(i,e,t,n,s,r){let a=[[.15,0],[.2,.3],[.27,.62],[.29,.7],[.25,.74],[.19,.68],[.15,.4],[0,.35]].map(l=>new be(...l)),o=$e(new Wn(a,12),(l,c,u)=>l.lerpColors(_n.set(s),vn.set(r),vd(c*c)<.2&&u<.67&&u>.33?0:tt(0,.75,u)),null,lu);[[0,0,1.25,.05],[.42,.12,.95,-.25],[-.36,.2,.8,.3],[.1,.42,.65,.1]].forEach(([l,c,u,h])=>i.push(rt(o,qe(e+l*n,In(e,t)-.05,t+c*n,n*u,0,.12,h))))}function S1(i,e,t,n,s,r){let a=new At(1,22,8),o=a.attributes.position;for(let c=0;c<o.count;c++){let u=fr(o.getZ(c),o.getX(c)),h=1+.1*Ut(u*5+e)+.05*Ut(u*9);o.setXYZ(c,o.getX(c)*h,o.getY(c)*.13,o.getZ(c)*h)}a.computeVertexNormals();let l=$e(a,kn(s,r,.4,1.05,"r"),null,lu);[[0,.28,0,1],[.55,.5,-.2,.62]].forEach(([c,u,h,f])=>i.push(rt(l,qe(e+c*n,In(e,t)+u*n,t+h*n,n*f,e,.08,.06)))),i.push(rt($e(new Cn(.2,.34,.6,9),s),qe(e,In(e,t)+.05,t,n)))}function b1(i,e,t,n,s,r){let a=new At(1,20,11),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=[o.getX(l),o.getY(l),o.getZ(l)],u=1+.045*Ut(c[0]*9+2*Ut(c[2]*5))*Ut(c[2]*8+c[1]*6);o.setXYZ(l,c[0]*u,wo(-.2,c[1]*u*.72),c[2]*u)}a.computeVertexNormals(),i.push(rt($e(a,kn(s,r,0,.75),null,lu),qe(e,In(e,t),t,n)))}var md=(i,e,t,n)=>{let s=In(e,t);for(let r=0;r<5;r++)i.push(rt($e(new At(.09,7,5),n),qe(e+hn(r*1.257)*.1,s+.24,t+Ut(r*1.257)*.1,[1,.6,1])));i.push(rt($e(new At(.07,7,5),"#ffd23f"),qe(e,s+.27,t)),rt($e(new Cn(.02,.02,.25,5),"#4a9b34"),qe(e,s+.11,t)))},su=(i,e,t,n,s,r,a=2)=>{let o=xs(cu(1.15,.9),Ti.grass,kn(s,r,-.35,.6),(u,h)=>h*.07),l=In(e,t)-.04,c=Bt(0,6.28);for(let u=0;u<a;u++)i.push(rt(o,qe(e,l,t,n,c+u/a*It)))},Mm=(i,e,t,n,s=.3)=>{let r=new At(1,20,8),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=fr(a.getZ(o),a.getX(o)),c=.62+.42*hn(l*5);a.setXYZ(o,a.getX(o)*c,a.getY(o)*.24,a.getZ(o)*c)}r.computeVertexNormals(),i.push(rt($e(r,kn(n,"#ffe0c2",0,.35),null,lu),qe(e,In(e,t)+.04,t,s,e)))},ou=(i,e,t)=>(n,s,r,a)=>n.lerpColors(_n.set(i),vn.set(e),.5+.5*Ut((s*.3+r)*t+3*Xt(s*2,a*2)));function w1(i,e,t,n,s){let r=[[0,0],[.3,0],[.36,.2],[.4,.45],[.36,.7],[.3,.9],[.26,.9],[0,.84]].map(a=>new be(...a));i.push(rt($e(new Wn(r,14),(a,o,l)=>a.set(gs(l-.22)<.05||gs(l-.68)<.05?"#5b5f66":"#a4683a"),null,bn),s?qe(e,In(e,t)+.36*n,t,n,s,0,It/2):qe(e,In(e,t)-.03,t,n)))}function T1(i,e,t,n,s){let r=In(e,t)+n*.45,a=(o,l,c,u,h,f,d)=>i.push(rt($e(new Fn(o,l,c),u,null,bn),qe(e,r,t,n,s).multiply(qe(h,f,d))));a(.86,.86,.86,"#b77b45",0,0,0),[-1,1].forEach(o=>{a(.94,.12,.94,"#8c5a30",0,o*.4,0),a(.12,.8,.94,"#8c5a30",o*.41,0,0)})}function _d(i,e,t,n,s,r,a,o=5){let l=$e(new Cn(.1,.22,1,6).translate(0,.5,0).toNonIndexed(),kn(r,a,0,1),null,[0,1,1.1]),c=$e(new Mn(.1,.24,6).translate(0,1.12,0).toNonIndexed(),a,null,[0,1,1.3]);for(let u=0;u<o;u++){let h=qe(e,t,n,s*(u?Bt(.45,.8):1),u*1.3+e,u?Bt(.35,.75):0);i.push(rt(l,h),rt(c,h))}}function A1(i,e,t){let n=In(e,t),s=qe(e,n+.55,t,1,.16,0,.17),r=(h,f)=>i.push(rt(h,s.clone().multiply(f))),a=new At(1,40,20,0,It*2,It/2,It/2),o=a.attributes.position;for(let h=0;h<o.count;h++){let f=o.getX(h),d=gs(f);o.setXYZ(h,f*3.7,o.getY(h)*1.25+1.15+.75*d**3*(f>0?1:.7),o.getZ(h)*1.5*(1-.25*d**4))}a.computeVertexNormals(),r($e(a,(h,f,d)=>{let p=d*4.6-gs(f/3.7)**3*3,_=p-Math.floor(p);h.lerpColors(_n.set("#5d3a22"),vn.set("#a86c3e"),tt(0,.22,_)*(.75+.25*dr(Math.floor(p),Math.floor(f*.7))))},null,bn),qe(0,0,0));let l=new li(1,30).rotateX(-It/2);r($e(l,(h,f,d,p)=>h.set(Math.floor(p*7+90)%2?"#8b5a34":"#7a4c2a"),null,bn),qe(0,.72,0,[3.2,1,1.32])),r($e(new Fn(1.5,.85,1.9,6,3,1),ou("#6d4427","#9c6338",22),null,bn),qe(-2.4,1.5,0)),r($e(new Fn(1.75,.14,2.15),"#5d3a22"),qe(-2.4,1.98,0)),[-.5,.5].forEach(h=>r($e(new Cn(.2,.2,.06,14).rotateX(It/2),"#ffc060",null,[0,0,2.6]),qe(-2.4+h*.8,1.5,.97))),r($e(si([[0,0,0],[.05,1.5,0],[.15,3.1,0]],.16,.11,8),ou("#6d4427","#9c6338",12),null,bn),qe(.5,.7,0)),r($e(si([[-1.5,0,0],[0,.05,0],[1.4,0,0]],.07,.06,7),"#7a4c2a"),qe(.62,3.25,.05,1,0,0,-.12));let c=new Si(2.5,1.7,16,10),u=c.attributes.position;for(let h=0;h<u.count;h++){let f=(u.getX(h)+1.25)/2.5,d=(.85-u.getY(h))/1.7;u.setXYZ(h,u.getX(h),d>.9?u.getY(h)+.5*Xt(f*7,3):u.getY(h),.38*Ut(d*It)*(.6+.4*Ut(f*It)))}c.computeVertexNormals(),r($e(c,(h,f)=>h.set(Math.floor((f+1.25)*2)%2?"#fff4df":"#ff8d6b"),(h,f)=>wo(0,.85-f)*.035,[0,.9,0]),qe(.62,2.35,.06,1,0,0,-.12)),r($e(si([[0,0,0],[.9,.35,0],[1.7,.8,0]],.12,.05,7),"#7a4c2a"),qe(3.1,1.75,0))}var E1=[5,0,0],C1=[4,.35,0],gd=(i,e,t)=>{let n=Bs(i).clone(),s=n.attributes.color,r=n.attributes.fx,a=n.attributes.normal,o=n.attributes.position,l=new Ye;for(let c=0;c<s.count;c++)l.lerpColors(_n.set(e),vn.set(t),tt(-.6,.9,a.getY(c)+.6*Ut(o.getY(c)*9))),s.setXYZ(c,l.r,l.g,l.b),r.setX(c,5);return n};function ru(i,e,t,n){let s=new Cn(1,1,1,30,16).translate(0,.5,0),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=fr(c,o),h=Xt(l*7+n,3)*.22,f=e*(1.16-.3*l+h)*(.86+.34*Xt(hn(u)*1.6+7+n,Ut(u)*1.6+7));r.setXYZ(a,o*f,l*t+(l>.99?.25*Xt(o*3,c*3):0)-.3,c*f)}s.computeVertexNormals(),i.push($e(s,(a,o,l,c,u)=>a.lerpColors(_n.set("#b5512f"),vn.set("#eba266"),tt(.25,.75,Xt(l*1.9+n,1))*.8+.2*u),null,E1))}function xd(i,e,t){i.push($e(si([[0,-.1,0],[.02,e*.4,0],[0,e*.8,0]],.17,.06,7),kn("#6b4630","#8b6243",0,e),null,bn));for(let n=0;n<5;n++){let s=n/5,r=ct(1.25,.42,s)*e/4.4,a=e*.34,o=new Mn(1,1,18,4,!0).translate(0,.5,0),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c),f=l.getZ(c),d=fr(f,u),p=1+.16*hn(d*9+n)*(1-h);l.setXYZ(c,u*r*p,h*a-.18*(1-h)**2*gs(hn(d*4.5+n)),f*r*p)}o.computeVertexNormals(),i.push(rt($e(o,(c,u,h)=>c.lerpColors(_n.set(t?"#2f7a63":"#1f6b3f"),vn.set(t?"#f4fbff":"#6fbb55"),tt(t?.05:0,a*(t?.5:.95),h)),(c,u)=>(e*.2+u)*.006,C1),qe(0,e*(.17+s*.62),0,1,n*1.3)))}}function _m(i,e,t,n){let s=[],r=xs(To(1.5,.75,.3,.1,2,!0).translate(-.72,0,0),Ti.cluster,(o,l,c,u)=>o.lerpColors(_n.set(t),vn.set(n),.5+.5*Ut(l*3+u*5)),()=>.03),a=qe(0,0,0,e);s.push([si([[0,-.2,0],[.05,.7,0],[0,1.4,0]],.34,.22,8),5]),uu(s,pr(0,1.35,0),pr(.08,1,.05).normalize(),.95,.21,3,{split:.5,spread:.75,shrink:.8,lift:.1,tip:(o,l)=>{for(let c=0;c<4;c++)i.push(rt(r,a.clone().multiply(qe(o.x+l.x*.2,o.y+.18*c,o.z+l.z*.2,Bt(.85,1.25),Bt(0,6.28),Bt(-.5,.5),Bt(-.4,.4)))))}}),s.forEach(([o])=>i.push(rt($e(o,kn("#6b4a35","#a5805c",0,2.6),null,bn),a)))}function vm(i,e,t){let n=r=>{let a=r.attributes.position,o=r.attributes.normal;return $e(r,(l,c,u,h)=>l.lerpColors(_n.set("#2f7d3c"),vn.set("#8ccc58"),.5+.5*Ut(fr(h,c)*9)),null,[0,.35,0])&&$e(r,(l,c,u,h,f)=>l.lerpColors(_n.set("#2f7d3c"),vn.set("#86c656"),.35+.5*dr(Math.floor((c+h)*14),1)*.6+.2*f),null,[0,.35,0])},s=(r,a)=>{i.push(n(si(r,a,a*.92,14,4)));let o=r[r.length-1];i.push(rt(n(new At(a*.92,14,9)),qe(...o)))};s([[0,-.2,0],[0,e*.5,0],[0,e,0]],.36),t.forEach(([r,a,o])=>s([[0,a,0],[r*.62,a+.06,.05],[r*.86,a+.4,.05],[r*.88,a+o,.05]],.23));for(let r=0;r<6;r++)i.push(rt($e(new At(.12,7,5),"#ff5f8f",null,[0,.8,0]),qe(hn(r*1.05)*.14,e+.36,Ut(r*1.05)*.14,[1,.7,1])))}function R1(i){let e=new Mn(2.1,2.9,10,8,!0,.42,It*2-.84).translate(0,1.45,0),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getY(n)/2.9,r=1-.18*Ut(It*s);t.setX(n,t.getX(n)*r),t.setZ(n,t.getZ(n)*r)}e.computeVertexNormals(),i.push($e(e,(n,s,r)=>n.set(r>.95&&r<1.3?"#d9483b":r>1.3&&r<1.42?"#ffe3a8":"#f7e6c4"),null,[0,.8,0])),i.push($e(si([[0,0,0],[0,1.6,0],[0,3.4,0]],.07,.06,7),"#8a5a34",null,bn),rt($e(new Mn(.2,.7,3),"#d9483b",()=>.03),qe(.34,3.2,0,1,0,0,-It/2))),i.push(rt($e(new li(1,24).rotateX(-It/2),(n,s,r,a)=>n.set(Math.floor(vd(s*s+a*a)*5)%2?"#c8463c":"#ffd9a0")),qe(0,.06,1.9,[1.1,1,.75])))}function P1(i){i.push(rt($e(new Fn(2.6,1.7,2.1,6,4,1),ou("#a9713f","#d9a468",20),null,bn),qe(0,1.05,0)),rt($e(new Fn(3,.2,2.7),"#8c5a30",null,bn),qe(0,.12,.1)),rt($e(new Fn(.72,1.2,.06),"#2fb3a5"),qe(0,.82,1.06)),rt($e(new At(.05,8,6),"#ffd23f"),qe(.24,.8,1.11))),[-.88,.88].forEach(e=>i.push(rt($e(new li(.25,18),"#ffd98a",null,[0,0,1.6]),qe(e,1.12,1.06)),rt($e(new ds(.26,.05,8,20),"#ffffff"),qe(e,1.12,1.06))));for(let e=0;e<3;e++){let t=new Mn(2.5-e*.62,.95,4,5,!0).rotateY(It/4);t.computeVertexNormals(),i.push(rt($e(t,(n,s,r,a)=>n.lerpColors(_n.set("#b98a3e"),vn.set("#f2d27c"),dr(Math.floor(s*9+a*9),e)),null,bn),qe(0,2.2+e*.48,0,[1,1,.86])))}}function I1(i){let e=[[0,0],[1.9,0],[1.9,.5],[1.5,.6],...[0,1,2,3,4].flatMap(t=>[.001,1.119].map(n=>{let s=1+t*1.12+n;return[1.35-(s-1)*.0714,s]})),[1.4,6.7],[1.4,6.9],[0,6.9]].map(t=>new be(...t));i.push($e(new Wn(e,28),(t,n,s)=>t.set(s<.62?"#8fa6ad":s<6.61&&Math.floor((s-1)/1.12)%2===0?"#e5493d":"#fffaf0"))),i.push(rt($e(new Cn(.62,.62,1.2,18,1,!0),"#d8f4ff",null,[0,.9,.15]),qe(0,7.5,0)),rt($e(new Mn(1.1,1,20),"#c8392f"),qe(0,8.6,0)),rt($e(new At(.14,10,8),"#ffd23f"),qe(0,9.2,0)),rt($e(new Fn(.8,1.35,.1),"#2f6f8f"),qe(0,1.15,1.4,1,0,-.07)));for(let t=0;t<12;t++)i.push(rt($e(new Cn(.035,.035,.6,5),"#ffffff"),qe(hn(t*It/6)*1.3,7.2,Ut(t*It/6)*1.3)));i.push(rt($e(new ds(1.3,.04,6,32).rotateX(It/2),"#ffffff"),qe(0,7.5,0))),[2.4,4.4].forEach(t=>i.push(rt($e(new li(.2,14),"#ffd98a",null,[0,0,1]),qe(0,t,1.38-t*.055))))}function L1(i){let e=[0,1,2,3].map(Bs),t=(n,s,r,a,o,l=0)=>i.push(rt(e[o],qe(n,s,r+6,a,l)));t(-2.7,.3,-4.7,[1.25,2.6,1.1],0),t(2.7,.3,-4.7,[1.25,2.6,1.1],1,2),t(-1.5,2.85,-4.9,[1.35,.95,1],2,1),t(1.5,2.9,-4.9,[1.4,.9,1],3),t(0,3.2,-5,[1.3,.85,1],0,3),t(-4,.2,-6.4,[1.3,2.7,1.3],1),t(4,.2,-6.4,[1.3,2.6,1.3],2),t(-3.8,.2,-8.3,[1.4,3.1,1.3],3),t(3.8,.2,-8.3,[1.4,3,1.3],0),t(-1.9,.3,-9.9,[1.5,3.4,1.1],2),t(1.9,.3,-9.9,[1.5,3.5,1.1],1),t(0,.4,-10.3,[1.5,3.9,1],3),[[-1.5,.3,-8.9,1.2,"#6d4be0","#c9b0ff"],[1.7,.3,-8.8,1.35,"#2f8fe0","#aee9ff"],[-2.4,.1,-7,.75,"#2f8fe0","#aee9ff"],[2.5,.1,-6.9,.8,"#d04bb8","#ffb8ec"],[-3.9,0,-3.2,.9,"#6d4be0","#c9b0ff"],[4,0,-3.2,.85,"#2f8fe0","#aee9ff"]].forEach(([n,s,r,...a])=>_d(i,n,s,r+6,...a));for(let n=0;n<17;n++){let s=-3.4+n*.42,r=gs(s)>1.7?Bt(1.3,2.3):Bt(.55,1);i.push(rt(xs(cu(.95,r,.05,5).translate(0,-r,0),Ti.vine,kn("#2f8f6a","#a9e07a",-r,0),(a,o)=>-o*.05),qe(s,3.65-.05*s*s+Bt(-.1,.1),2.38-.04*s*s-n%2*.16,1,Bt(-.4,.4))))}}function ym(i,e,t){let n="#1c7f52",s="#b7dc4e";for(let r=0;r<t;r++){let a=r/t*It*2,o=e*Bt(.7,1.05),l=Bt(.3,.6),c=si([[0,0,0],[.12,o*.35,0],[-.05,o*.7,0],[l,o,0]],.09,.03,5);c.scale(1.7,1,.5),i.push(rt($e(c,kn(n,s,0,e),(u,h)=>h*.045,[0,.8,0]),qe(hn(a)*.25,0,Ut(a)*.25,1,a)));for(let u=1;u<7;u++){let h=u/7;i.push(rt(xs(To(.62,.15,.4,.2,3,!0),Ti.leaf,kn(n,s,-.2,.7,"r"),f=>.045*h*o+f*.05),qe(hn(a)*(.25+l*h*h),o*h,Ut(a)*(.25-l*h*h),1,u*2.4+a,0,.5)))}}}function D1(i){i.push($e(si([[0,-.1,0],[.02,.8,0],[0,1.7,0]],.09,.08,7),ou("#7a4c2a","#a8743f",14),null,bn)),[[1.35,.25,"#f2b84b"],[.95,-.3,"#4fb6d8"]].forEach(([e,t,n],s)=>{let r=new hs;[[-.6,-.17],[.45,-.17],[.72,0],[.45,.17],[-.6,.17]].forEach(([a,o],l)=>l?r.lineTo(a,o):r.moveTo(a,o)),i.push(rt($e(new Es(r,{depth:.08,bevelEnabled:!1}),n,null,bn),qe(0,e,.06,s?[-1,1,1]:1,t)))})}function N1(i){i.push($e(si([[0,-.1,0],[0,1.2,0],[.1,2,0],[.5,2.1,0]],.08,.05,7),"#7a4c2a",null,bn),rt($e(new At(.17,12,9),"#ffc060",null,[0,0,2.2]),qe(.5,1.78,0,[1,1.25,1])),rt($e(new Mn(.2,.14,10),"#4a3b34"),qe(.5,2.03,0)))}var ks={palmA:{d:80,r:.6,make:i=>gm(i,0,0,4.4,1.2,.3)},palmB:{d:80,r:.55,make:i=>gm(i,0,0,3.3,.9,2.5)},treeA:{d:80,r:.7,make:i=>_m(i,1.25,"#3c9440","#a6dc56")},treeB:{d:80,r:.7,make:i=>_m(i,1,"#d8574a","#ffc06a")},mangrove:{d:70,r:.9,make:i=>M1(i,0,0,1)},pineA:{d:90,r:.55,make:i=>xd(i,4.6)},pineB:{d:90,r:.5,make:i=>xd(i,3.4)},pineS:{d:90,r:.5,make:i=>xd(i,3.8,!0)},rock0:{d:75,r:.95,make:i=>i.push(Bs(0))},rock1:{d:75,r:.95,make:i=>i.push(Bs(1))},rock2:{d:75,r:.95,make:i=>i.push(Bs(2))},rock3:{d:75,r:.95,make:i=>i.push(Bs(3))},red0:{d:80,r:.95,make:i=>i.push(gd(0,"#a34a2c","#e79a62"))},red1:{d:80,r:.95,make:i=>i.push(gd(2,"#a34a2c","#e79a62"))},mesaA:{d:200,r:2.5,make:i=>ru(i,2.3,5.2,1)},mesaB:{d:200,r:1.9,make:i=>ru(i,1.7,3.6,5)},arch:{d:200,r:0,make:i=>{let e=[];ru(e,1.3,4.6,2),ru(e,1.5,4.9,8),i.push(rt(e[0],qe(-3,0,0)),rt(e[1],qe(3,0,0)));let t=gd(1,"#b5512f","#eba266");[[-1.9,4.5,1.9],[0,5,1.9],[1.9,4.7,2]].forEach(([n,s,r],a)=>i.push(rt(t,qe(n,s,0,[r,.9,1.3],a*It))))}},cactusA:{d:70,r:.55,make:i=>vm(i,2.9,[[1,1,1.1],[-1,1.4,.9]])},cactusB:{d:70,r:.5,make:i=>vm(i,1.7,[[1,.7,.6]])},dry:{d:34,r:0,make:i=>su(i,0,0,1,"#b98b3e","#f3d987",3)},tuft:{d:34,r:0,make:i=>su(i,0,0,1,"#58ab36","#c9ec5e",3)},short:{d:26,r:0,make:i=>su(i,0,0,1,"#5fae38","#a9da55",2)},alpine:{d:28,r:0,make:i=>su(i,0,0,1,"#4f9a5a","#bfe08a",2)},fern:{d:45,r:0,make:i=>dd(i,0,0,1.1,9,"#3f9f2e","#c3ea4c")},red:{d:45,r:0,make:i=>dd(i,0,0,1,8,"#d8344a","#ff9a76",.8)},agave:{d:45,r:0,make:i=>dd(i,0,0,.8,11,"#3f8f78","#a9e0b0",.95)},flowA:{d:30,r:0,make:i=>md(i,0,0,"#ffffff")},flowB:{d:30,r:0,make:i=>md(i,0,0,"#ff9ec4")},flowC:{d:30,r:0,make:i=>md(i,0,0,"#c9a6ff")},seagrass:{d:34,r:0,make:i=>{let e=xs(cu(1,1.15,.1,5),Ti.sea,kn("#178a5a","#8fe07a",0,1.1),(t,n)=>n*.1);for(let t=0;t<3;t++)i.push(rt(e,qe(Bt(-.1,.1),-.12,Bt(-.1,.1),Bt(.85,1.1),t*1.05)))}},kelpA:{d:50,r:.45,make:i=>ym(i,5,5)},kelpB:{d:50,r:.45,make:i=>ym(i,3.2,5)},corA:{d:50,r:.7,make:i=>fd(i,0,0,1.2,"#d9434a","#ff8f7a",.4,.12)},corB:{d:50,r:.7,make:i=>fd(i,0,0,1.1,"#8a58d6","#d9b6ff",1.4,.35)},corC:{d:50,r:.7,make:i=>fd(i,0,0,1,"#e0527f","#ffa3bd",2.2,.12)},tube:{d:50,r:.6,make:i=>{xm(i,0,0,1,"#e08a1e","#ffd05a")}},tubeB:{d:50,r:.6,make:i=>{xm(i,0,0,1,"#c94fb0","#ffa8e2")}},table:{d:50,r:.8,make:i=>S1(i,0,0,1,"#1f9c97","#7fe6d0")},brain:{d:50,r:.7,make:i=>b1(i,0,0,.8,"#c77a1d","#ffd98a")},fanA:{d:50,r:0,make:i=>pd(i,0,0,1.1,"#b8327a","#ff8fc0",.2)},fanB:{d:50,r:0,make:i=>pd(i,0,0,1.1,"#5b45d8","#8fe6ff",-.2,.4)},fanC:{d:50,r:0,make:i=>pd(i,0,0,1,"#c9561c","#ffb85a",0)},crysA:{d:60,r:.5,make:i=>_d(i,0,-.1,0,1.2,"#6d4be0","#c9b0ff")},crysB:{d:60,r:.5,make:i=>_d(i,0,-.1,0,1.2,"#2f8fe0","#aee9ff")},star:{d:28,r:0,make:i=>Mm(i,0,0,"#ff7d4d",.36)},barrel:{d:45,r:.5,make:i=>w1(i,0,0,1.05)},crate:{d:45,r:.6,make:i=>T1(i,0,0,1,.4)},ship:{d:70,r:0,make:i=>A1(i,0,0)},tent:{d:90,r:2,make:R1},hut:{d:90,r:1.7,make:P1},tower:{d:260,r:1.9,make:I1},cave:{d:60,r:0,make:L1},sign:{d:45,r:.25,make:D1},lantern:{d:45,r:.2,make:N1}};function Sm(i){au=7;let e=[];ks[i].make(e);let t=n=>{let s=e.filter(c=>!!c.userData.cut===n);if(!s.length)return null;let r=ms(s),a=r.attributes.position,o=r.attributes.normal,l=r.attributes.fx;for(let c=0;c<a.count;c++)l.setW(c,ct(n?.72:.6,1,tt(-.1,n?.5:.8,a.getY(c)))*(o.getY(c)<-.2?.78:1));return r};return[t(!1),t(!0)]}function bm(){let i=[[0,0],[.2,0],[.34,.2],[.38,.42],[.28,.68],[.15,.78],[.15,.88],[.22,.94],[.14,.94],[0,.9]].map(t=>new be(...t)),e=new Qe($e(new Wn(i,24).translate(0,-.45,0),(t,n,s)=>t.set(s>-.1&&s<.02?"#35c9e0":s>.36?"#7a3f22":"#d9793f")),new nn({vertexColors:!0,shininess:40,specular:"#664433",side:kt}));return e.castShadow=!0,e}function wm(){let i=[];for(let n=0;n<2;n++)for(let s=0;s<6;s++)i.push(rt($e(new At(.24,12,8),(r,a)=>r.lerpColors(_n.set(n?"#ffb3e0":"#c05be0"),vn.set("#ffffff"),tt(.1,-.24,a)*.6),null,[0,1,.25]),qe(hn(s*1.047+n*.5)*(.34-n*.12),n*.08,Ut(s*1.047+n*.5)*(.34-n*.12),[1,.36,.62],-(s*1.047+n*.5),0,.5)));i.push(rt($e(new At(.15,14,10),"#ffd23f",null,[0,0,.6]),qe(0,.16,0)));let e=new Qe(ms(i),new nn({vertexColors:!0,shininess:30,emissive:"#3a1030"}));e.rotation.x=.9,e.castShadow=!0;let t=new yt;return t.add(e),t}function Tm(i){let e=[];Mm(e,0,0,i,.55);let t=new Qe(e[0],new nn({vertexColors:!0,shininess:40,emissive:"#402010"}));t.rotation.x=It/2-.2,t.castShadow=!0;let n=new yt;return n.add(t),n}function Am(i){let e=new yt,t=new hs;t.moveTo(-1.25,0),t.lineTo(-1.25,1.1),t.quadraticCurveTo(-1.25,1.75,-.6,1.8),t.lineTo(.6,1.8),t.quadraticCurveTo(1.25,1.75,1.25,1.1),t.lineTo(1.25,0);let n=new Qe(new Es(t,{depth:.5,bevelSize:.08,bevelThickness:.08,bevelSegments:3}),mr("#e8dcc4",{shininess:12})),s=[];n.position.z=-.25,n.castShadow=n.receiveShadow=!0,e.add(n);for(let r=0;r<3;r++){let a=new Qe(new ds(.25,.06,10,26),Md()),o=new Qe(new Cn(.2,.2,.1,24).rotateX(It/2),new nn({color:"#39406f",shininess:80}));a.position.set((r-1)*.74,.95,.36),o.position.copy(a.position),e.add(a,o),s.push(o)}return{g:e,locks:s,color:i}}function Em(i,e){let t=new yt,n=new Qe(new At(i+.17,32,24),new Qt({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2),s=smoothstep(.93,.99,dot(reflect(-v,n),normalize(vec3(-.45,.75,.5))));gl_FragColor=vec4(mix(vec3(.62,.9,1.),vec3(1.),s),.08+.6*f+.85*s);
#include <colorspace_fragment>
}`})),s=new Qe(new ds(i*.72,.09,12,36).rotateX(It/2),Md());return n.position.y=e,n.renderOrder=5,s.position.y=e-i*.86,t.add(n,s),[-1,1].forEach(r=>{let a=new Qe(new Va(.13,.4,6,14),mr("#ffb02e"));a.position.set(r*.16,e-i-.12,-.42),a.castShadow=!0,t.add(a)}),t}var Ao=i=>{i.removeFromParent(),i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.userData.free&&e.userData.free.dispose(),[].concat(e.material||[]).forEach(t=>{t.map&&!t.userData.keep&&t.map.dispose(),t.dispose()})})};function Cm(i){let e=n=>{let s=[],r=[];for(let c=0;c<=6;c++)for(let u=0;u<=42;u++){let h=c/6,f=ct(-1.25,1.25,u/42),d=hn(u/42*It*2*7),p=h*(.62+.03*d*h)*(1-.08*(f/1.25)**2);if(s.push(Ut(f)*p,hn(f)*p-.25,n*(.2*Ut(It*yd(1,h*.93+.07))*(1-.55*(f/1.25)**2)+.022*d*Ut(It*h))),c<6&&u<42){let _=c*43+u,m=_+42+1;n>0?r.push(_,_+1,m,m,_+1,m+1):r.push(_,m,_+1,m,m+1,_+1)}}let l=new Pt;return l.setAttribute("position",new lt(s,3)),l.setIndex(r),l.computeVertexNormals(),$e(l,(c,u,h)=>{let f=Math.hypot(u,h+.25);c.lerpColors(_n.set(i),vn.set("#fff6ea"),.5+.42*Ut(f*22)*tt(.1,.3,f)-.15)})},t=n=>rt($e(new At(.12,9,7),i),qe(n*.13,-.24,0,[1.1,.6,.55]));return ms([e(1),e(-1),t(1),t(-1)])}function Rm(i){let e=$e(new At(.3,14,10),(n,s,r,a)=>n.set(gs(a-.12)<.07?"#ffffff":i)),t=$e(new Mn(.2,.3,8),i);return ms([rt(e,qe(0,0,0,[.5,.75,1.25])),rt(t,qe(0,0,-.44,[.35,1,1],0,It/2))])}var mr=(i,e)=>fa(new nn({color:i,shininess:50,specular:"#555555",...e}),.5);function Pm(i){let e=new yt,t=new yt,n=i?"#ff9ec0":"#8f7bff",s=u=>{let h=new At(1,40,10,0,It*2,0,It/2),f=h.attributes.position;for(let d=0;d<f.count;d++){let p=fr(f.getZ(d),f.getX(d)),_=1+.07*hn(p*12);f.setXYZ(d,f.getX(d)*_*1.15,f.getY(d)*.46*u,f.getZ(d)*_*.85)}return u<0&&h.index.array.reverse(),h.computeVertexNormals(),$e(h,(d,p,_,m)=>d.lerpColors(_n.set(n),vn.set("#fff1e6"),.25+.5*(.5+.5*hn(fr(m,p)*12))))},r=new nn({vertexColors:!0,side:kt,shininess:50,specular:"#555555"}),a=new Qe(s(-1),r),o=new Qe(s(1),r);a.position.y=.44,o.position.z=.8,t.position.set(0,.46,-.8),t.add(o),e.add(a,t);let l=new Qe(new At(1,24,12),mr("#ffd9e2"));l.scale.set(.98,.1,.7),l.position.y=.42,e.add(l);let c=i?new Qe(new At(.3,28,20),new nn({color:"#fff8f2",emissive:"#ffd9f0",emissiveIntensity:.9,shininess:120,specular:"#ffffff"})):new Qe(new Cn(.11,.11,.7,14).rotateZ(It/2),mr("#ffe9b5"));return c.position.set(0,.68,.05),e.add(c),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),{g:e,lid:t,gem:c}}var Md=()=>mr("#ffc531",{emissive:"#ff9a10",emissiveIntensity:.42,shininess:90,specular:"#fff0b0"});function Im(){let i=new yt,e=new Qe(new Fn(3.3,3.3,.4),mr("#7c86c8",{shininess:10})),t=new Qe(new ds(.95,.09,10,36),Md());e.position.y=1.5,t.position.set(0,1.7,.22),e.castShadow=!0,i.add(e,t);let n=[-1,1].map(s=>{let r=mr("#39406f",{emissive:"#000000"}),a=new Qe(new At(.3,20,14),r);return a.scale.z=.45,a.position.set(s*.45,1.7,.24),i.add(a),r});return{g:i,locks:n}}var{sin:xr,cos:Sd,PI:bw,sqrt:ww,hypot:ci,min:zs,max:Ai,abs:Eo,floor:$n,exp:U1,log:F1}=Math,Lt=80,Gt=.5,Ze=Lt*2/Gt+1,an=-.12,bd=.62,hi={lumo:"isle",tito:"desert",nahla:"mount",meti:"sea"},fu={isle:"lumo",desert:"tito",mount:"nahla",sea:"meti"},Co=["isle","desert","mount","sea"],hu=11,Ln=(i=0,e=1)=>(hu=hu*16807%2147483647,i+(e-i)*(hu/2147483647)),Lm=[-6,-52],Dm=[46,-9],_r=[55,-17],O1=[-31,-30],B1=[[0,0,24],[46,-9,28],[-6,-48,29],[-27,11,13],[24,-28,17],[-25,-24,15],[30,8,13]];function k1(i,e){let t=0;for(let[n,s,r]of B1)t+=U1((r-ci(i-n,e-s))/4);return 4*F1(t)+(Xt(i*.09+5,e*.09+5)-.5)*6+(Xt(i*.31,e*.31)-.5)*1.6}var Ro=(i,e)=>tt(1.1,.86,ci(i-Dm[0],e-Dm[1])/28+(Xt(i*.12,e*.12+9)-.5)*.25),pu=(i,e)=>tt(36,10,ci(i-Lm[0],(e-Lm[1])*1.05)+(Xt(i*.1+3,e*.1)-.5)*7);function z1(i,e){let t=k1(i,e),n=tt(-1.5,7,t),s=tt(1,-21,t),r=Ro(i,e),a=pu(i,e),o=ct(-.32,.72,n)-9*s+(Xt(i*.13+30,e*.13)-.5)*2.2*tt(-6,-20,t);o+=(Xt(i*.16,e*.16)-.4)*1.1*tt(3,10,t)*(1-r)*(1-a);let l=1-Eo(Xt(i*.085+e*.05+40,e*.13-i*.03)*2-1);if(o+=r*tt(3,12,t)*(l**1.6*3.1-.3),a>0){let c=a*5,u=$n(c),h=(u+tt(.25,.95,c-u))/5;o+=ct(a,h,.55)*14.5*tt(1,9,t)+(Xt(i*.3,e*.3+60)-.5)*1.3*a*(1-tt(.9,1,a))}for(let[[c,u],h,f]of[[_r,5.2,1.5],[O1,7,1.7]]){let d=ci(i-c,(e-u)*1.25);d<h+5&&(o=ct(o,d<h?-.25-f*tt(h,h*.4,d):.42,tt(h+5,h+.6,d)))}return o}var ut={start:[0,6],npc:{lumo:[6,11],tito:[36,-4],nahla:[-11,-25],meti:[-2,45]},things:{lumo:[[-13,15],[18,9],[-4,19]],tito:[[45,6],[62,-3],[41,-23]],nahla:[[-23,-37],[7,-39],[-15,-44]],meti:[[-19,44],[12,40],[6,61]]},gate:{lumo:[-26,16.5],tito:[52,-9],nahla:[-6,-49.5],meti:[20,57]},mark:{lumo:[-29,10],tito:[55,-22.6],nahla:[-6,-54],meti:[20,49]}},Nm=[[...ut.start,3],...["lumo","tito","nahla","meti"].flatMap(i=>[[...ut.npc[i],3],[...ut.gate[i],3.2],...ut.things[i].map(e=>[...e,1.8])]),[...ut.mark.lumo,3.4],[20,47,8],[-27,53,6],[33,-9,3],[2,14.5,3]],G1=[[[0,6],[6,11]],[[0,6],[12,2],[24,-2],[36,-4]],[[36,-4],[45,-6],[52,-9]],[[0,6],[-4,-8],[-9,-17],[-11,-25]],[[-11,-25],[-17,-33],[-8,-38],[-12,-44],[-6,-49.5]],[[0,6],[-13,11],[-26,16.5]],[[6,11],[3,19]]],V1=(i,e,t,n)=>{let s=n[0]-t[0],r=n[1]-t[1],a=zs(1,Ai(0,((i-t[0])*s+(e-t[1])*r)/(s*s+r*r)));return ci(i-t[0]-s*a,e-t[1]-r*a)},du=(i,e)=>{let t=99,n=i+xr(e*.45)*.7,s=e+xr(i*.4)*.7;for(let r of G1)for(let a=1;a<r.length;a++)t=zs(t,V1(n,s,r[a-1],r[a]));return t},Yn=null,ui=i=>(i+Lt)/Gt;function Ht(i,e){let t=zs(Ze-1.001,Ai(0,ui(i))),n=zs(Ze-1.001,Ai(0,ui(e))),s=$n(t),r=$n(n),a=t-s,o=n-r,l=Yn.H,c=r*Ze+s;return a+o<=1?l[c]+(l[c+1]-l[c])*a+(l[c+Ze]-l[c])*o:l[c+Ze+1]+(l[c+Ze]-l[c+Ze+1])*(1-a)+(l[c+1]-l[c+Ze+1])*(1-o)}var Po=(i,e)=>Eo(i)<77&&e>-76&&(Ht(i,e)>-.42?e<75&&!(e<12&&Ht(i,e)<-.3):e>14&&e<72&&Eo(i)<50);function Gs(i,e){return Ht(i,e)<-1.1&&e>14?"sea":Ro(i,e)>.5?"desert":e<-20?"mount":"isle"}function Ei(){if(Yn)return Yn;let i=new Float32Array(Ze*Ze);Yn={H:i},hu=11;for(let v=0;v<Ze;v++)for(let w=0;w<Ze;w++)i[v*Ze+w]=z1(w*Gt-Lt,v*Gt-Lt);let e=Nm.map(([v,w,b])=>[v,w,b,Ht(v,w)]);for(let[v,w,b,L]of e){let F=b*1.9;for(let D=Ai(0,$n(ui(w-F)));D<=zs(Ze-1,ui(w+F));D++)for(let k=Ai(0,$n(ui(v-F)));k<=zs(Ze-1,ui(v+F));k++){let H=ci(k*Gt-Lt-v,D*Gt-Lt-w),Y=D*Ze+k;i[Y]=ct(i[Y],L,tt(F,b,H))}}let t=[],n=[],s=[...Nm.map(([v,w,b])=>[v,w,b*.95])],r=new Map,a=(v,w)=>$n(v/3)*1e3+$n(w/3),o=(v,w,b,L=1,F=Ln(0,6.28),D={})=>{let k=Ht(w,b)+(D.y||0),H=Array.isArray(L)?Ai(L[0],L[2]):L;t.push({n:v,x:w,y:k,z:b,s:L,ry:F,t:D.t||Ln(.86,1.1)});let Y=D.r===void 0?ks[v].r*H:D.r;Y&&n.push([w,b,Y]);let V=a(w,b);r.set(V,[...r.get(V)||[],[w,b,Ai(Y,.25)]])},l=(v,w,b)=>{for(let L=-1;L<2;L++)for(let F=-1;F<2;F++)for(let D of r.get(a(v+L*3,w+F*3))||[])if(ci(D[0]-v,D[1]-w)<D[2]+b)return!0;return!1},c=(v,w,b)=>s.some(L=>ci(L[0]-v,L[1]-w)<L[2]+b),u=[...Object.values(ut.npc),...Object.values(ut.gate),...Object.values(ut.things).flat()],h=/^(palm|tree|pine|mangrove|kelp|cactusA|mesa)/,f=(v,w,b)=>h.test(v)&&u.some(L=>b>L[1]&&b<L[1]+6.5&&Eo(w-L[0])<2.6),d=(v,w,[b,L,F,D],k,H,Y,V=.6,Q=!0)=>{for(let J=0,re=0;J<v&&re<v*12;re++){let ye=Ln(b,L),ge=Ln(F,D);if(!k(ye,ge,Ht(ye,ge))||Q&&(c(ye,ge,V)||du(ye,ge)<1.2+V)||Q&&l(ye,ge,V))continue;let Je=w[$n(Ln(0,w.length))];f(Je,ye,ge)||(J++,o(Je,ye,ge,Ln(H,Y)))}},p=Ro,_=pu,m=(v,w,b)=>b>.35&&p(v,w)<.25,g=[-42,34,-22,26],y=[18,76,-40,22],T=[-40,26,-78,-16],M=[-52,52,20,74],A=(v,w,b)=>b<-2;o("tower",...ut.mark.lumo,1,0),o("hut",-7,7.5,1,.25),o("sign",2.6,3.4,1,.1),o("sign",30,-5.2,1,.1),o("sign",-8,-22.5,1,-.2),o("lantern",-3.6,9.6),o("lantern",9,13.2,1,2.4),o("barrel",-9.6,8.8),o("crate",-9.4,10.2),o("tent",33,-9.5,1.15,.25),o("crate",36.2,-9.5),o("barrel",30.2,-8.6,.9),o("lantern",36.6,-7.4),o("arch",58,-31,1.25,.2,{y:-.2}),[[-3.75,1.9],[3.75,2.1]].forEach(([v,w])=>n.push([58+v*Sd(.2),-31-v*xr(.2),w])),[[70,-20,1.5,"mesaA"],[66,-33,1.3,"mesaB"],[72,-4,1.2,"mesaB"],[47,-33,1.25,"mesaA"],[70,8,1,"mesaB"],[30,-21,1,"mesaB"]].forEach(([v,w,b,L])=>o(L,v,w,b)),[[0,0,1.5,1.7],[-2.3,.6,1.2,1.1],[2.2,.5,1.3,1.2]].forEach(([v,w,b,L],F)=>o("red"+F%2,ut.mark.tito[0]+v,ut.mark.tito[1]+w,[b,L,b*.9]));for(let v=0;v<9;v++){let w=v/9*6.28+.4;xr(w)>.75||o(v%3?"palmA":"palmB",_r[0]+Sd(w)*Ln(7,8.4),_r[1]+xr(w)*Ln(5.8,6.8),Ln(.8,1.05))}for(let v=0;v<16;v++){let w=v*.39;o(v%3?"fern":"red",_r[0]+Sd(w)*6.2,_r[1]+xr(w)*5,Ln(.5,.85))}o("cave",ut.mark.meti[0],ut.mark.meti[1]-1.5,1,0);let S=[ut.mark.meti[0],ut.mark.meti[1]-7.5+6];[[-2.7,-4.6,1.25],[2.7,-4.6,1.25],[-3.8,-6.3,1.2],[3.8,-6.3,1.2],[-3.7,-8.1,1.3],[3.7,-8.1,1.3],[-1.9,-9.6,1.2],[1.9,-9.6,1.2],[0,-8.6,1.3]].forEach(([v,w,b])=>n.push([S[0]+v,S[1]+6+w,b])),o("ship",-27,51,1.5,.35);for(let v=-2;v<=2;v++)n.push([-27+v*2.1,51-v*.75,2.2]);o("barrel",-21,54.5,1.1),o("crate",-22.6,56,1.1),o("crate",-31,56.5,.9),d(34,["palmA","palmB"],g,(v,w,b)=>m(v,w,b)&&w>2,.8,1.1,1.4),d(34,["treeA","treeA","treeB"],g,(v,w,b)=>m(v,w,b)&&w<6&&ci(v,w-4)>7,.8,1.25,1.6),d(9,["mangrove"],[-42,24,8,32],(v,w,b)=>b<.15&&b>-.4,.8,1.1,1.2),d(30,["rock0","rock1","rock2","rock3"],g,(v,w,b)=>b>0,.5,1.2,.8),d(46,["fern","red","fern"],g,m,.6,1.1,.4),d(80,["flowA","flowB","flowC"],g,m,.9,1.3,.1),d(16,["star"],[-42,40,8,30],(v,w,b)=>b>-.3&&b<.3,.8,1.2,.2,!1),d(520,["tuft"],g,m,.5,.85,0,!1),d(2300,["short"],g,(v,w,b)=>m(v,w,b)&&Xt(v*.5,w*.5)>.34&&du(v,w)>1.1,.25,.45,0,!1),d(40,["cactusA","cactusB","cactusB"],y,(v,w,b)=>p(v,w)>.6&&b>.6,.8,1.25,1.4),d(34,["red0","red1"],y,(v,w,b)=>p(v,w)>.5&&b>.3,.5,1.7,1),d(260,["dry","dry","agave"],y,(v,w,b)=>p(v,w)>.45&&b>.3,.5,.95,0,!1),d(120,["pineA","pineB","pineA"],T,(v,w,b)=>b>.7&&b<9&&p(v,w)<.1,.8,1.3,1.2),d(34,["pineS"],T,(v,w,b)=>b>=8&&b<13.4,.7,1.1,1.2),d(70,["rock0","rock1","rock2","rock3"],T,(v,w,b)=>b>.5,.6,1.9,.9),d(60,["flowA","flowB","flowC"],T,(v,w,b)=>b>.6&&b<8,.9,1.4,.1),d(1300,["alpine"],T,(v,w,b)=>b>.5&&b<8.6&&du(v,w)>1.1,.35,.8,0,!1),d(44,["kelpA","kelpB","kelpA"],M,(v,w,b)=>b<-5&&Xt(v*.09+2,w*.09)>.42,.8,1.25,1.3),d(100,["corA","corB","corC","tube","tubeB","table","brain"],M,(v,w,b)=>A(v,w,b),.7,1.5,.8),d(70,["fanA","fanB","fanC"],M,A,.7,1.4,.4),d(22,["crysA","crysB"],M,(v,w,b)=>b<-7,.6,1.3,1),d(60,["rock0","rock1","rock2","rock3"],M,A,.6,2.1,1),d(420,["seagrass"],M,(v,w,b)=>b<-.8&&Xt(v*.12,w*.12+7)>.45,.7,1.3,0,!1),d(26,["star"],M,A,.9,1.6,.2,!1);for(let v=0;v<60;v++){let w=v/59,b=ct(-53,53,w),L=74-1.5*Eo(xr(v*2.1));o("rock"+v%4,b,L,[Ln(2,3),Ln(2.2,4.4),Ln(1.8,2.6)],void 0,{r:0})}for(let v=0;v<22;v++)[-52.5,52.5].forEach(w=>{let b=30+v*2;Ht(w,b)<-1&&o("rock"+v%4,w,b,[Ln(1.8,2.6),Ln(2.2,4),Ln(2,3)],void 0,{r:0})});Object.assign(Yn,{items:t,blocks:n,walk:new Uint8Array(Ze*Ze)}),wd([]);let x=v=>{let w=v,b=1e9;for(let L=-12;L<=12;L++)for(let F=-12;F<=12;F++){let D=Math.round(v[0]*2)/2+F*Gt,k=Math.round(v[1]*2)/2+L*Gt,H=ci(D-v[0],k-v[1]);H<b&&Io(D,k)&&(b=H,w=[D,k])}return w};ut.start=x(ut.start);for(let v in ut.npc)ut.npc[v]=x(ut.npc[v]),ut.things[v]=ut.things[v].map(x),ut.gate[v]=x(ut.gate[v]);return Yn}function wd(i){let e=Yn.walk;for(let t=0;t<Ze;t++)for(let n=0;n<Ze;n++)e[t*Ze+n]=Po(n*Gt-Lt,t*Gt-Lt)?1:0;Yn.near=new Map;for(let t of[...Yn.blocks,...i]){let[n,s,r]=t,a=r+bd+.04;for(let o=Ai(0,Math.ceil(ui(s-a)));o<=zs(Ze-1,ui(s+a));o++)for(let l=Ai(0,Math.ceil(ui(n-a)));l<=zs(Ze-1,ui(n+a));l++)ci(l*Gt-Lt-n,o*Gt-Lt-s)<a&&(e[o*Ze+l]=0);for(let o=$n((n-a)/4);o<=$n((n+a)/4);o++)for(let l=$n((s-a)/4);l<=$n((s+a)/4);l++){let c=o*1e3+l;Yn.near.has(c)||Yn.near.set(c,[]),Yn.near.get(c).push(t)}}}var Io=(i,e)=>{let t=Math.round(ui(i)),n=Math.round(ui(e));return t>=0&&n>=0&&t<Ze&&n<Ze&&Yn.walk[n*Ze+t]===1},Fm=(i,e)=>Yn.near.get($n(i/4)*1e3+$n(e/4))||[];var Om=(i,e)=>{let t=Ro(i,e);return[t,tt(.06,.3,pu(i,e))*(1-t)]},Um=[247,219,163],H1=[240,188,112],W1=[206,214,190],X1=[150,178,186],q1=[226,190,132],Y1=[116,188,64],$1=[104,170,98],Z1=[134,148,156],J1=[198,104,62],gr=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);function Bm(i,e,t,n){let s=Ro(i,e),r=pu(i,e),a=t>.1&&t<10.5?tt(1.25,.7,du(i,e))*tt(10.2,8.4,t):0,o=Xt(i*.4,e*.4),l=tt(9.5,7.5,ci(i-_r[0],(e-_r[1])*1.2))*tt(.15,.35,t);return[gr(gr(gr(Um,H1,s),t<-1?gr(W1,X1,tt(-3,-9,t)):Um,t<-1?tt(-.8,-2.5,t):0),q1,a),gr(gr(Y1,$1,tt(.1,.5,r)),[150,206,84],o*.5),gr(Z1,J1,s),Ai(tt(.3,.52,t+(o-.5)*.25)*tt(.5,.25,s),l)*(1-a),Ai(tt(.86,.72,n),0)*(t>-1?1-a*.7:.6),tt(8.6,10.6,t+(o-.5)*2)*(1-a*.55)]}var{max:pa,min:km,hypot:Td,atan2:Ew}=Math,mu=io.toHalfFloat;function zm(i,e,t,n,s,r=192){let a=new Uint16Array(r*r*4),o=(u,h)=>e-i(u,h),l=n.filter(([u,h])=>o(u,h)>-.25&&o(u,h)<1.6);for(let u=0;u<r;u++)for(let h=0;h<r;h++){let f=((h+.5)/r*2-1)*t,d=((u+.5)/r*2-1)*t,p=.45,_=o(f,d),m=o(f+p,d)-o(f-p,d),g=o(f,d+p)-o(f,d-p),y=Td(m,g)||1,T=1/(1+pa(0,_)*1.3),M=-g/y*.75*T+.38*Math.sin(d*.3+s),A=m/y*.75*T+.38*Math.cos(f*.27+s),S=1;for(let[w,b,L]of l){if(Math.abs(w-f)>5||Math.abs(b-d)>5)continue;let F=f-w,D=d-b,k=Td(F,D),H=Math.exp(-(((k-L)/.9)**2));M+=-D/(k||1)*H*.7,A+=F/(k||1)*H*.7,S=km(S,pa(0,(k-L*.8)/.8))}let x=pa(1,Td(M,A)),v=(u*r+h)*4;a[v]=mu(M/x),a[v+1]=mu(A/x),a[v+2]=mu(pa(-1,km(4,_))),a[v+3]=mu(S)}let c=new Gi(a,r,r,ii,Rn);return c.minFilter=c.magFilter=rn,c.needsUpdate=!0,c}function Gm({time:i,flow:e,reach:t,air:n,mirror:s,hero:r}){return new Qt({transparent:!0,depthWrite:!1,side:kt,uniforms:{uHero:r,uT:i,uF:{value:e},uW:{value:am()},uR:s.texture,uRM:s.matrix,uOn:s.on,reach:{value:t},sky:n.haze,top:n.top,sh:n.shallow,dp:n.deep,sunC:n.sun,sunD:n.dir},vertexShader:`varying vec3 w;varying vec4 rp;uniform float uT;uniform mat4 uRM;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vec3 p=w,fl=w;float far=smoothstep(60.,20.,length(position.xz));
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
      }`})}function Vm(i){let e=new gn,t=new yn(16,16,{type:Rn,samples:0}),n={value:new bt},s={value:t.texture},r={value:0},a=new ei,o=new Nt,l=new Nt,c=new N,u=new N,h=new N,f=0;return{matrix:n,texture:s,on:r,size(d,p){t.setSize(pa(16,Math.round(d)),pa(16,Math.round(p)))},dispose(){t.dispose()},render(d,p,_,m){if(f++%m)return;_.updateMatrixWorld(),h.setFromMatrixPosition(_.matrixWorld),_.getWorldDirection(c),u.set(0,1,0).applyQuaternion(_.quaternion),e.position.set(h.x,2*i-h.y,h.z),e.up.set(u.x,-u.y,u.z),e.lookAt(h.x+c.x,2*i-h.y-c.y,h.z+c.z),e.near=_.near,e.far=_.far,e.projectionMatrix.copy(_.projectionMatrix),e.updateMatrixWorld(),n.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse),a.setFromNormalAndCoplanarPoint(c.set(0,1,0),u.set(0,i-.02,0)).applyMatrix4(e.matrixWorldInverse),l.set(a.normal.x,a.normal.y,a.normal.z,a.constant);let g=e.projectionMatrix.elements;o.set((Math.sign(l.x)+g[8])/g[0],(Math.sign(l.y)+g[9])/g[5],-1,(1+g[10])/g[14]),l.multiplyScalar(2/l.dot(o)),g[2]=l.x,g[6]=l.y,g[10]=l.z+1,g[14]=l.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let y=d.getRenderTarget();d.setRenderTarget(t),d.clear(),d.render(p,e),d.setRenderTarget(y)}}}var{sin:wn,cos:Lo,PI:vr,min:_s,max:Zi,hypot:Do,abs:K1}=Math,Ad=(i,e)=>i.clone().applyMatrix4(e),Ed=i=>((i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4)*255;function Rd(){let i=Ei();if(i.paint)return i.paint;let e=Ze*Ze,t=new Uint8Array(e*3),n=new Uint8Array(e*3),s=new Uint8Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*3),o=new Float32Array(e).fill(1);for(let[c,u,h]of i.blocks){let f=h+1.1;for(let d=Zi(0,Math.ceil((u-f+Lt)/Gt));d<=_s(Ze-1,(u+f+Lt)/Gt);d++)for(let p=Zi(0,Math.ceil((c-f+Lt)/Gt));p<=_s(Ze-1,(c+f+Lt)/Gt);p++){let _=Do(p*Gt-Lt-c,d*Gt-Lt-u);_<f&&(o[d*Ze+p]*=ct(.55,1,tt(h*.7,f,_)))}}let l=i.H;for(let c=0;c<Ze;c++)for(let u=0;u<Ze;u++){let h=c*Ze+u,f=l[h],d=(l[c*Ze+_s(Ze-1,u+1)]-l[c*Ze+Zi(0,u-1)])/(2*Gt),p=(l[_s(Ze-1,c+1)*Ze+u]-l[Zi(0,c-1)*Ze+u])/(2*Gt),_=1/Do(d,1,p);a[h*3]=-d*_,a[h*3+1]=_,a[h*3+2]=-p*_;let[m,g,y,T,M,A]=Bm(u*Gt-Lt,c*Gt-Lt,f,_);for(let S=0;S<3;S++)t[h*3+S]=Ed(m[S]),n[h*3+S]=Ed(g[S]),s[h*3+S]=Ed(y[S]);r[h*4]=T*255,r[h*4+1]=_s(1,M)*255,r[h*4+2]=A*255,r[h*4+3]=Zi(.45,o[h])*255}return i.paint={S:t,G:n,R:s,M:r,No:a}}function j1(i){let e=Ei(),t=Rd(),n=[],s=40,r=[];for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*(s+1)+l;r.push(c,c+s+1,c+1,c+1,c+s+1,c+s+2)}let a=new Ot(new Uint16Array(r),1);for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=(s+1)**2,u=new Float32Array(c*3),h=new Float32Array(c*3),f={aS:new Uint8Array(c*3),aG:new Uint8Array(c*3),aR:new Uint8Array(c*3)},d=new Uint8Array(c*4),p=-99;for(let g=0;g<=s;g++)for(let y=0;y<=s;y++){let T=g*(s+1)+y,M=(o*s+g)*Ze+l*s+y,A=e.H[M];p=Zi(p,A),u[T*3]=(l*s+y)*Gt-Lt,u[T*3+1]=A,u[T*3+2]=(o*s+g)*Gt-Lt;for(let S=0;S<3;S++)h[T*3+S]=t.No[M*3+S],f.aS[T*3+S]=t.S[M*3+S],f.aG[T*3+S]=t.G[M*3+S],f.aR[T*3+S]=t.R[M*3+S];for(let S=0;S<4;S++)d[T*4+S]=t.M[M*4+S]}if(p<-4&&o<4)continue;let _=new Pt;_.setAttribute("position",new Ot(u,3)),_.setAttribute("normal",new Ot(h,3));for(let g in f)_.setAttribute(g,new Ot(f[g],3,!0));_.setAttribute("aM",new Ot(d,4,!0)),_.setIndex(a);let m=new Qe(_,i);m.receiveShadow=!0,n.push(m)}return n}var Cd={top:"#1c6fdc",low:"#9adcf2",haze:"#c9eefb",deep:"#0787b8",shallow:"#19d6d6",sun:"#fff0cf",sky:"#dff2ff",soil:"#9db96a",k:[2.5,1.45,.75,.42,50,170]},Ji={isle:Cd,desert:{...Cd,top:"#2f7fd6",low:"#ffe0ae",haze:"#ffeccb",sun:"#ffe0aa",sky:"#fff0d8",soil:"#d3a064",k:[2.7,1.35,.8,.5,45,160]},mount:{...Cd,top:"#2a6fd0",low:"#cfe6f7",haze:"#e2f0fb",sun:"#fff4e0",sky:"#dbe9ff",soil:"#8fae90",k:[2.4,1.45,.75,.4,45,160]},sea:{top:"#0a4a86",low:"#0f6fa6",haze:"#1179ad",deep:"#0b5d94",shallow:"#4fe0e6",sun:"#e2fbff",sky:"#a6e6ff",soil:"#4f9fae",k:[1.5,1.05,.75,.62,8,50]}},gu=["top","low","haze","deep","shallow","sun","sky","soil"];for(let i in Ji)Ji[i]={...Ji[i]},gu.forEach(e=>{Ji[i][e]=new Ye(Ji[i][e])});function Hm(i,{level:e,mirror:t,dust:n,glow:s}){let r=Ei(),a=new yt,o=e>1,l={dir:{value:new N(-13,14,1).normalize()},k:Ji.isle.k.slice()};gu.forEach(Z=>{l[Z]={value:Ji.isle[Z].clone()}});let c={value:new Nt};j1(mm(i,an,l.haze)).forEach(Z=>a.add(Z));let u=[fm(i,"#6fb43c"),pm(i,o?256:512)],h={},f=new bt,d=new Gn,p=new Vn,_=new N,m=new N,g=new Ye;for(let Z of r.items)(h[Z.n]||(h[Z.n]={list:[],d:ks[Z.n].d,name:Z.n})).list.push(Z);let y=new Set(["short","alpine","dry","tuft","seagrass"]);function T(Z){Z.mesh=Sm(Z.name).map((ue,ie)=>{if(!ue)return null;let de=new vi(ue,u[ie],Z.list.length);return de.frustumCulled=!1,de.receiveShadow=!0,de.castShadow=!y.has(Z.name)||Z.name==="tuft",de.count=0,de.userData={near:0,all:0},Z.list.forEach((nt,St)=>de.setColorAt(St,g.setScalar(nt.t))),de.onBeforeShadow=()=>{de.count=de.userData.near},de.onAfterShadow=()=>{de.count=de.userData.all},(y.has(Z.name)||ks[Z.name].d<32)&&de.layers.set(1),a.add(de),de}).filter(Boolean),Z.at=1}let M=[1,.85,.65,.5],A=new N(1e9,0,0),S=e;function x(Z,ue,ie,de){let nt=Z.x,St=Z.z+ie,zt=0;A.copy(Z);for(let $t in h){let Zt=h[$t],on=ks[$t].d>100?260:ks[$t].d*M[S],en=[];for(let Dt of Zt.list){let pn=St-Dt.z,Pi=K1(Dt.x-nt);if(pn<-4||Pi>pn*ue+9)continue;let mn=Do(Dt.x-Z.x,Dt.z-Z.z);mn<on&&en.push([mn,Dt])}if(!en.length){Zt.at&&Zt.mesh.forEach(Dt=>{Dt.count=Dt.userData.all=Dt.userData.near=0});continue}if(!Zt.at){if(!de&&zt&&en.every(Dt=>Dt[0]>30)){A.x=1e9;continue}T(Zt),zt++}y.has($t)===!1&&en.sort((Dt,pn)=>Dt[0]-pn[0]);let fn=0;en.forEach(([Dt,pn],Pi)=>{let mn=pn.s,Hs=tt(on,on*.82,Dt),Ii=Array.isArray(mn);_.set(Ii?mn[0]:mn,Ii?mn[1]:mn,Ii?mn[2]:mn).multiplyScalar(Zi(.01,Hs)),f.compose(m.set(pn.x,pn.y,pn.z),d.setFromEuler(p.set(0,pn.ry,0)),_),Zt.mesh.forEach(Jn=>{Jn.setMatrixAt(Pi,f),Jn.setColorAt(Pi,g.setScalar(pn.t))}),Dt<21&&(fn=Pi+1)}),Zt.mesh.forEach(Dt=>{Dt.count=Dt.userData.all=en.length,Dt.userData.near=fn,Dt.instanceMatrix.needsUpdate=Dt.instanceColor.needsUpdate=!0,Dt.instanceMatrix.clearUpdateRanges(),Dt.instanceMatrix.addUpdateRange(0,en.length*16)})}}let v=(()=>{let Z=[],ue=[];for(let St=0;St<=40;St++)for(let zt=0;zt<=72;zt++){let $t=St/40,Zt=zt/72*vr*2,on=$t<.7?36*$t/.7:36+150*(($t-.7)/.3)**2;if(Z.push(Lo(Zt)*on,0,wn(Zt)*on),St<40&&zt<72){let en=St*73+zt,fn=en+72+1;ue.push(en,en+1,fn,fn,en+1,fn+1)}}let nt=new Pt;return nt.setAttribute("position",new lt(Z,3)),nt.setIndex(ue),nt})(),w=zm(Ht,an,Lt,r.blocks,.5,o?320:512),b=new Qe(v,Gm({time:i,flow:w,reach:Lt,air:l,mirror:t,hero:c}));b.renderOrder=1,b.layers.set(1),b.frustumCulled=!1,b.userData.free=w,b.position.y=an,a.add(b);let L=new yt,F=new Qe(new At(230,24,14),new Qt({side:Sn,depthWrite:!1,uniforms:{a:l.low,b:l.top},vertexShader:"varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float y;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(-.02,.55,y)),1.);
#include <colorspace_fragment>
}`}));F.renderOrder=-1,L.add(F),a.add(L);let D=[],k=$e(new Cs(1,2),"#ffffff");[[-60,25,-120,8],[10,33,-140,10],[70,24,-115,8],[-115,28,-70,9],[115,30,-60,9]].forEach(([Z,ue,ie,de])=>[[0,0,1],[1.1,-.15,.72],[-1.15,-.2,.68],[.45,.5,.7],[2,-.35,.42],[-2,-.38,.4]].forEach(([nt,St,zt])=>D.push(Ad(k,qe(Z+nt*de,ue+St*de,ie,[de*zt,de*zt*.75,de*zt*.7])))));let H=new Qe(ms(D),new Hn({vertexColors:!0,transparent:!0,opacity:.93,fog:!1,toneMapped:!1}));H.layers.set(1),L.add(H);let Y=new Cs(1,9),V=Y.attributes.position;for(let Z=0;Z<V.count;Z++){let ue=V.getX(Z),ie=V.getY(Z),de=V.getZ(Z),nt=.82+.24*Xt(ue*3+9,de*3+ie*3+9)+.12*Xt(ue*9+30,de*9+ie*7+30);V.setXYZ(Z,ue*nt,ie*nt,de*nt)}Y.deleteAttribute("uv"),Y.deleteAttribute("normal");let Q=So(Y,.001);Q.computeVertexNormals();let J=Bs(2),re=new Ye,ye=new Ye,ge=$e(Q,(Z,ue,ie,de,nt)=>Z.lerpColors(re.set("#3a9465"),ye.set("#8fd07c"),tt(-.4,.9,nt)),null,[4,0,0]),Je=[];[[-66,-58,7],[-88,-30,8],[-74,4,5],[-96,22,7],[44,-82,6],[70,-98,8],[96,-60,8],[98,2,6],[-40,-104,8],[16,-110,7],[92,30,6]].forEach(([Z,ue,ie],de)=>Je.push(Ad(J,qe(Z,0,ue,[ie*.95,ie*.8,ie*.8],de)),Ad(ge,qe(Z,ie*.62,ue,[ie,ie*.62,ie*.85],de))));let se=new Qe(ms(Je),u[0]);a.add(se);let Ue=o?40:72,Ve=So(Rm("#ffffff")),G=new vi(Ve,new Xn({vertexColors:!0}),Ue),xe=["#ff8a2a","#ffd02e","#3f8cff","#ff6fa0","#7be0d0","#ffb14a"],We=[[-8,36,5],[10,48,6],[-20,40,4],[26,42,5],[4,60,6],[-34,58,5]];for(let Z=0;Z<Ue;Z++)G.setColorAt(Z,g.set(xe[Z%6]));G.frustumCulled=!1,a.add(G);let ht=(()=>{let Z=new Wn([[0,.55],[.3,.5],[.5,.28],[.56,0],[.46,.06],[.3,.16],[0,.2]].map(ie=>new be(...ie)),22),ue=[$e(Z,"#ffffff")];for(let ie=0;ie<7;ie++){let de=ie*.9;ue.push($e(new Vi(new Mi([0,1,2,3].map(nt=>new N(Lo(de)*(.36-nt*.04)+.07*wn(nt*2+ie),-nt*.36,wn(de)*(.36-nt*.04)))),9,.028,5),"#ffffff"))}return ue.forEach(ie=>["sway","fx","uv"].forEach(de=>ie.deleteAttribute(de))),ms(ue)})(),Be=12,je=new vi(ht,new nn({vertexColors:!0,transparent:!0,opacity:.72,shininess:80,side:kt,emissive:"#6a4a9a",emissiveIntensity:.9,depthWrite:!1}),Be),dt=[...Array(Be)].map((Z,ue)=>[-38+ue*29.7%76,30+ue*17.3%40,ue]);dt.forEach((Z,ue)=>je.setColorAt(ue,g.set(["#ffb8ec","#b9c4ff","#aef2ff"][ue%3]))),je.frustumCulled=!1,a.add(je);let ee={lumo:0,tito:0,nahla:0,meti:0},Ie={...ee},_e=(Z,ue,ie,de)=>(Z.position.set(ue,ie,de),a.add(Z),Z),ke=Z=>Ht(Z[0],Z[1]),[Pe,at]=ut.mark.lumo,Ke=ke(ut.mark.lumo)+7.5,xt=new Mn(2.6,22,24,1,!0).translate(0,-11,0).rotateZ(vr/2),mt=new Qt({transparent:!0,depthWrite:!1,side:kt,blending:so,uniforms:{k:{value:0}},vertexShader:"varying float d;void main(){d=abs(position.x)/22.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float d;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.86,.45)*k*.5*pow(max(1.-d,0.),1.4),1.);}"}),q=_e(new yt,Pe,Ke,at);q.add(new Qe(xt,mt));{let Z=new Qe(xt,mt);Z.rotation.y=vr,q.add(Z)}q.traverse(Z=>Z.layers.set(1));let P=_e(s(1),Pe,Ke,at),[we,ve]=ut.mark.tito,fe=ke(ut.mark.tito),ae=_e(new Qe(new Wn([[.34,0],[.24,.8],[.2,1.8],[.3,2.5],[.62,2.85],[.9,2.6],[1.1,2]].map(Z=>new be(...Z)),26),new nn({color:"#8fe9ff",transparent:!0,opacity:.72,shininess:140,specular:"#ffffff",side:kt,depthWrite:!1,emissive:"#1a7fa0",emissiveIntensity:.5})),we,fe+1.1,ve),[Ne,Ae]=ut.mark.nahla,Fe=_e(new yt,Ne,ke(ut.mark.nahla),Ae),I=[],E=(Z,ue)=>new nn({color:Z,emissive:ue||"#000000",shininess:30,side:kt}),X=(()=>{let Z=new At(1,18,14),ue=Z.attributes.position;for(let ie=0;ie<ue.count;ie++){let de=(ue.getY(ie)+1)/2,nt=wn(vr*_s(1,de*.92+.08))**.7;ue.setXYZ(ie,ue.getX(ie)*.42*(.4+nt*.6),de*1.75,ue.getZ(ie)*.12-.25*wn(vr*de))}return Z.computeVertexNormals(),Z})();Fe.add(new Qe(new Cn(.13,.2,2.3,12).translate(0,1.05,0),E("#3f9a4a")));for(let Z=0;Z<2;Z++)for(let ue=0;ue<7;ue++){let ie=new yt,de=new Qe(X,E(Z?"#ff9ad0":"#c65be8",Z?"#4a1030":"#2c0a40"));ie.position.y=2.15,ie.rotation.y=ue*vr*2/7+Z*.45,de.userData.k=Z,ie.add(de),I.push(de),Fe.add(ie)}for(let Z=0;Z<4;Z++){let ue=new yt,ie=new Qe(X,E("#5cba55"));ie.rotation.x=1.25,ie.scale.set(1.1,.95,1),ue.rotation.y=Z*vr/2+.4,ue.position.y=.25,ue.add(ie),Fe.add(ue)}let pe=new Qe(new At(.42,20,14),E("#ffd23f","#a86a00"));pe.position.y=2.35,Fe.add(pe),Fe.traverse(Z=>{Z.isMesh&&(Z.castShadow=!0)});let he=s(1);he.position.y=2.6,Fe.add(he);let[Te,Re]=ut.mark.meti,ce=ke([Te,Re-3]),le=Im(),Ee=Pm(!0),Xe=s(1),U=new to("#a070ff",0,11,1.6),oe=Re+.05;_e(le.g,Te,ce-.1,oe),_e(Ee.g,Te,ce,Re-3.2),Ee.g.add(Xe),_e(U,Te,ce+1.9,Re-2.6);let Me={};["lumo","tito","nahla","meti"].forEach(Z=>{let ue=Am();_e(ue.g,ut.gate[Z][0],ke(ut.gate[Z])-.05,ut.gate[Z][1]),Me[Z]=ue});let ne=0,Ce=null,Le=(Z,ue,ie)=>{for(let de in ee)ee[de]+=(Ie[de]-ee[de])*_s(1,ue*1.7);if(q.visible=P.visible=ee.lumo>.02,mt.uniforms.k.value=ee.lumo,q.rotation.y=Z*.7,P.scale.setScalar(ee.lumo*(5+wn(Z*3)*.3)),ae.visible=ee.tito>.02,ae.scale.set(1+wn(Z*7)*.04,Zi(.01,ee.tito)*(1+wn(Z*5)*.05),1+Lo(Z*6)*.04),ee.tito>.4&&Do(ie.x-we,ie.z-ve)<26&&(ne+=ue)>.1&&(ne=0,n.burst(7,[we,fe+3.8,ve],{color:"#e9fdff",up:1.6,out:2.1,size:.24,life:1.1,spread:.4,grav:-5})),I.forEach(de=>{de.rotation.x=ct(.02,de.userData.k?.75:1.2,ee.nahla)+wn(Z*1.3)*.02}),pe.scale.setScalar(Zi(.01,ee.nahla)),he.scale.setScalar(ee.nahla*6+.01),le.g.position.y=ce-.1-ee.meti*3.7,U.intensity=15*ee.meti,Ee.lid.rotation.x=ct(-.1,-1.15,ee.meti),Xe.visible=ee.meti>.05,Ce&&(m.copy(Ce).sub(Ee.g.position),Ee.gem.position.lerp(m,_s(1,ue*3)),Ee.gem.scale.setScalar(_s(1.7,Ee.gem.scale.x+ue))),Xe.position.copy(Ee.gem.position),Xe.scale.setScalar(ee.meti*3.6+.01),ie.z>8){for(let de=0;de<Ue;de++){let[nt,St,zt]=We[de%6],$t=Z*(.28+de%6*.03)*(de%2,1)+de*.33,Zt=zt+wn(de*2.3)*1.3,on=nt+Lo($t)*Zt,en=St+wn($t)*Zt,fn=Zi(-6.2+de%5*.55+wn(Z*.8+de)*.35,Ht(on,en)+1);f.compose(m.set(on,fn,en),d.setFromEuler(p.set(0,-$t+wn(Z*8+de)*.15,0)),_.setScalar(.85+de%4*.2)),G.setMatrixAt(de,f)}G.instanceMatrix.needsUpdate=!0,dt.forEach(([de,nt,St],zt)=>{let $t=wn(Z*1.8+St),Zt=.8+St%3*.3;f.compose(m.set(de+wn(Z*.2+St)*2,-4.4+wn(Z*.35+St*2)*1.2,nt+Lo(Z*.17+St)*2),d.setFromEuler(p.set(wn(Z*.4+St)*.15,St,0)),_.set(Zt*(1+$t*.09),Zt*(1-$t*.1),Zt*(1+$t*.09))),je.setMatrixAt(zt,f)}),je.instanceMatrix.needsUpdate=!0}G.visible=je.visible=ie.z>8},ot=(Z,ue)=>Z.locks.forEach((ie,de)=>{let nt=ie.material||ie;nt.color.set(ue>de?"#ffd23f":"#39406f"),nt.emissive.set(ue>de?"#ff9a1a":"#000000"),nt.emissiveIntensity=1.4}),Se=(Z,ue)=>{let ie=Ji[Z];gu.forEach(de=>l[de].value.lerp(ie[de],ue)),ie.k.forEach((de,nt)=>{l.k[nt]=ct(l.k[nt],de,ue)})};return{group:a,air:l,hero:c,clouds:H,door:[Te,oe,1.7],gates:Me,lamp:U,setLevel(Z){S=Z,A.x=1e9},lit(Z,ue){ot(Me[Z],ue),Z==="meti"&&ot(le,ue)},wake(Z,ue){Ie[Z]=1,ue&&(ee[Z]=1)},gem(Z){Ce=Z},breathe(Z,ue,ie){let[de,nt]=Om(Z,ue);gu.forEach(St=>l[St].value.copy(Ji.isle[St])),Ji.isle.k.forEach((St,zt)=>{l.k[zt]=St}),de&&Se("desert",de),nt&&Se("mount",nt),ie&&Se("sea",ie),H.visible=se.visible=ie<.9},update(Z,ue,ie,de,nt,St){Do(ie.x-A.x,ie.z-A.z)>1.6&&x(ie,nt,St),Le(Z,ue,ie),b.position.set(de.x,an,de.z-14),L.position.set(de.x,0,de.z)},refresh:x,resize(){A.x=1e9}}}var{sin:gt,cos:ri,PI:ys,sqrt:Vs,min:Q1,max:Ci,abs:Pd}=Math,Wm=new Ye("#12a39e"),Xm=new Ye("#2fc4b6"),eM="#0f7f82",qm=new Ye("#c4ecd9");function $m(i){let e=new nr(i.map(n=>new be(...n))).getPoints(56),t=n=>{for(let s=1;s<e.length;s++)if(e[s].y>=n){let r=e[s-1],a=e[s];return ct(r.x,a.x,(n-r.y)/(a.y-r.y||1))}return 0};return{P:e,surf:(n,s,r)=>{let a=t(s)+r;return Vs(Ci(1e-4,a*a-n*n))}}}var Zm=(i,e,t=0)=>(n,s,r)=>t+Vs(Ci(1e-4,(i+r)**2-n*n-(s-e)**2));function Fo(i,e,t,n,s,r,a=0){let o=[],l=[];for(let f=0;f<=7;f++)for(let d=0;d<=32;d++){let[p,_]=n(d/32*ys*2),m=f/7,g=e+p*m,y=t+_*m;if(o.push(g,y,i(g,y,s+a*(1-m*m))),f<7&&d<32){let T=f*33+d,M=T+32+1;l.push(T,M,T+1,M,M+1,T+1)}}let h=new Pt;return h.setAttribute("position",new lt(o,3)),h.setIndex(l),h.computeVertexNormals(),new Qe(h,new Hn({color:r,side:kt}))}var _u=(i,e)=>t=>[ri(t)*i,gt(t)*e];function xu(i,e,t,n,s){let r=new Mi(e.map(([l,c])=>new N(l,c,i(l,c,n)))),a=new Hn({color:s}),o=new yt;return o.add(new Qe(new Vi(r,16,t,6),a)),[0,1].forEach(l=>{let c=new Qe(new At(t,8,6),a);c.position.copy(r.getPoint(l)),o.add(c)}),o}var tM=(i,e)=>t=>{let n=gt(t),s=ri(t)*i;return[s,(n>0?0:n*e)+(s/i)**2*e*.25]};function vu(i,e,t){let n=new yt,s=new yt,{EX:r,EY:a,k:o}=t;if([-1,1].forEach(c=>{let u=c*(r-.035*o),h=(d,p,_,m,g,y,T)=>Fo(e,d,p,_u(_*o,m*o),g,y,T);n.add(h(c*r,a+.015*o,.222,.265,.006,t.lid,.02),h(c*r,a,.2,.24,.012,"#ffffff",.03),h(u,a-.015*o,.132,.17,.03,"#5a2f18",.022),h(u,a-.01*o,.085,.115,.04,"#160b07",.022),h(u+.04*o,a+.065*o,.038,.045,.066,"#ffffff"),h(u-.045*o,a-.075*o,.018,.02,.062,"#ffffff")),s.add(xu(e,[[c*r-.17*o,a-.02],[c*r,a+.09*o],[c*r+.17*o,a-.02]],.024,.012,t.lid));let f=a+.4*o;i.add(xu(e,[[c*.19*o,f],[c*.31*o,f+.045*o],[c*.44*o,f-.02*o]],.026,.012,t.lid)),t.lash&&[0,1].forEach(d=>{let p=.35+d*.4,_=c*r+c*ri(p)*.21*o,m=a+gt(p)*.25*o;i.add(xu(e,[[_,m],[_+c*.05,m+.02],[_+c*.085,m+.06]],.014,.02,t.lid))}),i.add(Fo(e,c*t.cheek[0],t.cheek[1],_u(.1*o,.065*o),.005,"#ff9d9a"))}),s.visible=!1,i.add(n,s),t.mouth){let[c,u]=t.mouth;i.add(Fo(e,0,c,tM(u,u*.8),.008,"#5b1220"),Fo(e,0,c-u*.54,_u(u*.5,u*.21),.014,"#ff7f87"),xu(e,[[-u*1.08,c+u*.24],[-u*.56,c+u*.04],[0,c-.002],[u*.56,c+u*.04],[u*1.08,c+u*.24]],.016,.008,t.lid))}let l=2;return(c,u)=>{l-=c;let h=l<.12||u>.6;l<0&&(l=2+Math.random()*3),n.visible=!h,s.visible=h}}var Id=(i,e="vec3(.10,.42,.38)")=>(fa(i,.85),i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rm=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.5);outgoingLight+=${e}*rm*.45;
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>e,i),No=8,di=14,vs=9,Uo=6;function nM(){let{P:i,surf:e}=$m([[0,.2],[.27,.21],[.4,.32],[.4,.52],[.41,.68],[.6,.86],[.8,1.12],[.87,1.42],[.8,1.74],[.6,1.99],[.32,2.13],[0,2.17]]),t=new yt,n=new yt;t.add(n);let s=Id(new nn({vertexColors:!0,shininess:28,specular:"#2b6a66"})),r=new Wn(i,40),a=r.attributes.position,o=[],l=new Ye;for(let Y=0;Y<a.count;Y++){let V=a.getX(Y),Q=a.getY(Y),J=a.getZ(Y);l.lerpColors(Wm,Xm,tt(.9,2.1,Q)*.55),l.lerp(qm,J>0?tt(1.15,.75,Vs((V/.24)**2+((Q-.45)/.3)**2)):0),o.push(l.r,l.g,l.b)}r.setAttribute("color",new lt(o,3));let c=new Qe(r,s);c.castShadow=!0,n.add(c);let u=Id(new nn({color:eM,shininess:20,specular:"#1c5552"})),h=new yt;h.position.set(0,2.1,0),[[.05,.1,.95],[.75,0,.8],[-.85,0,.72]].forEach(([Y,V,Q])=>{let J=new At(.16,14,12),re=J.attributes.position;for(let ge=0;ge<re.count;ge++){let Je=(re.getY(ge)+.16)/.32,se=ct(.35,1.05,tt(0,.7,Je));re.setXYZ(ge,re.getX(ge)*se,re.getY(ge)*1.45+.21,re.getZ(ge)*se*.8)}J.computeVertexNormals();let ye=new Qe(J,u);ye.rotation.set(V,0,-Y),ye.scale.setScalar(Q),ye.castShadow=!0,h.add(ye)}),n.add(h),[[-.52,1.86,.075],[-.38,1.96,.055],[-.66,1.72,.07],[-.55,1.68,.045],[-.74,1.54,.055],[-.24,2.03,.04]].forEach(([Y,V,Q])=>{let J=Fo(e,Y,V,_u(Q*.8,Q),.004,"#159494");n.add(J)});let f=vu(n,e,{EX:.33,EY:1.43,k:1,lid:"#0b4a4d",cheek:[.56,1.17],mouth:[1.15,.25]}),d=(di+1)*(vs+1),p=new Float32Array(No*d*3),_=new Float32Array(p.length),m=new Float32Array(p.length),g=[];for(let Y=0;Y<No;Y++)for(let V=0;V<=di;V++)for(let Q=0;Q<=vs;Q++){let J=Y*d+V*(vs+1)+Q,re=tt(.55,.9,-ri(Q/vs*ys*2));if(l.copy(Wm).lerp(Xm,V/di*.35).lerp(qm,re*tt(.12,.35,V/di)),m.set([l.r,l.g,l.b],J*3),V<di&&Q<vs){let ye=J+vs+1;g.push(J,J+1,ye,ye,J+1,ye+1)}}let y=new Pt;y.setAttribute("position",new Ot(p,3).setUsage(la)),y.setAttribute("normal",new Ot(_,3).setUsage(la)),y.setAttribute("color",new Ot(m,3)),y.setIndex(g);let T=s,M=new Qe(y,T);M.castShadow=!0,M.frustumCulled=!1,t.add(M);let A=new vi(new At(1,7,5),new Xn({color:"#e6f8ec"}),No*Uo);A.frustumCulled=!1,t.add(A);let S=new N,x=new N,v=new N,w=new N,b=new N,L=new bt,F=1.42;function D(Y,V,Q,J,re,ye){for(let ge=0;ge<No;ge++){let Je=(ge+.5)/No*ys*2,se=ge===0||ge===3,Ue=ge%2?0:ys,Ve=gt(V+Ue+ge*.35)*Q,G=ge===0?re:0,xe=Ci(J*(se?1:0),G);w.set(ri(Je)*.25,.43+ye,gt(Je)*.25);let We=Je+Ve*.16+gt(Y*1.3+ge)*.05;for(let ht=0;ht<=di;ht++){let Be=ht/di,je=Be<.5?ct(-.75,-.12,tt(0,.5,Be)):ct(-.12,2.35,tt(.5,1,Be));je+=gt(Y*1.7+ge*1.3-Be*3)*.13*Be+Ci(0,Ve)*.42*(1-Be)+J*.3*ye,xe&&(je=ct(je,.45+gt(Y*9+ge-Be*2.5)*.4*Be+Be*.75,xe));let dt=We+gt(Y*1.1+ge*2-Be*2.4)*.2*Be+Ve*.22*Be;S.set(ri(dt)*ri(je),gt(je),gt(dt)*ri(je)),v.set(-gt(dt),0,ri(dt)),x.crossVectors(v,S),x.dot(b.set(-ri(dt)*gt(je),ri(je),-gt(dt)*gt(je)))<0&&x.negate();let ee=ht===di?.012:ct(.19,.095,tt(0,.95,Be))*(ht===di-1?.72:1);ht&&w.addScaledVector(S,F/di*(ht===di?.55:1)),w.y<ee&&(w.y=ee);for(let _e=0;_e<=vs;_e++){let ke=_e/vs*ys*2,Pe=(ge*d+ht*(vs+1)+_e)*3;b.copy(x).multiplyScalar(ri(ke)).addScaledVector(v,gt(ke)),p[Pe]=w.x+b.x*ee,p[Pe+1]=w.y+b.y*ee,p[Pe+2]=w.z+b.z*ee,_[Pe]=b.x,_[Pe+1]=b.y,_[Pe+2]=b.z}let Ie=ht-(di-Uo-1);if(Ie>=0&&Ie<Uo){let _e=ct(.05,.028,Ie/Uo);L.makeScale(_e,_e,_e).setPosition(w.x-x.x*ee*.96,w.y-x.y*ee*.96,w.z-x.z*ee*.96),A.setMatrixAt(ge*Uo+Ie,L)}}}y.attributes.position.needsUpdate=y.attributes.normal.needsUpdate=A.instanceMatrix.needsUpdate=!0}let k=0,H=0;return{root:t,update(Y,V,Q){D(Y,Q.phase,Q.walk,Q.cheer,Q.wave,Q.lift);let J=Math.abs(gt(Q.phase))*.09*Q.walk+gt(Y*2)*.015,re=1+gt(Y*2)*.012+J*.25;n.position.y=J+Q.lift,n.scale.set(1/Vs(re),re,1/Vs(re)),n.rotation.set(ct(-.13,.13,Q.walk),0,gt(Q.phase)*.05*Q.walk+Q.wave*gt(Y*4)*.05),H+=(-k*90-H*7+(J-.04)*60*Q.walk)*V,k+=H*V,h.rotation.set(-k*.9-Q.walk*.2,0,gt(Y*1.8)*.05),f(V,Q.cheer)}}}var Ki=(i,e,t)=>Id(new nn({color:i,shininess:26,specular:"#444444",...t}),e),fi=(i,e,t,n,s,r=s,a=s)=>{let o=new Qe(new At(1,26,20),i);return o.position.set(e,t,n),o.scale.set(s,r,a),o};function ma(i,e,t,n,s,r){let a=new yt,o=new Mi([[0,0,0],...t].map(c=>new N(...c))),l=t[t.length-1];return a.position.set(...e),a.add(new Qe(new Vi(o,14,n,9),i),fi(i,0,0,0,n)),s&&a.add(fi(r||i,l[0],l[1],l[2],...s)),a}var Jm=(i,e,t)=>{let n=i.attributes.position,s=new Ye,r=[];for(let a=0;a<n.count;a++)s.set(t(n["get"+e](a))),r.push(s.r,s.g,s.b);return i.setAttribute("color",new lt(r,3)),i},Ld=i=>(i.traverse(e=>{e.isMesh&&e.material.type!=="MeshBasicMaterial"&&!e.material.transparent&&(e.castShadow=!0)}),i);function iM(){let i=new yt,e=new yt;i.add(e);let t="vec3(.55,.2,.12)",n=Ki("#d9483b",t),s=Ki("#a8322c",t),r=.66,a=1.62;e.add(fi(n,0,a,0,r,r,r),fi(n,0,.92,0,.29,.36,.27),fi(Ki("#ee7a62",t),0,.9,.06,.2,.27,.225));let o=new Qe(Jm(new At(1,28,40).rotateX(ys/2),"Z",f=>Math.floor((f+1)*3.4)%2?"#8e2624":"#d9483b"),Ki("#ffffff",t,{vertexColors:!0}));o.scale.set(.42,.4,.56),o.position.set(0,.86,-.68),e.add(o);let l=[-1,1].map(f=>ma(s,[f*.2,a+.58,.05],[[f*.06,.3,.02],[f*.24,.5,.08],[f*.42,.46,.14]],.045,[.1],n));e.add(...l);let c=vu(e,Zm(r,a),{EX:.27,EY:1.68,k:.86,lid:"#6d1b1b",cheek:[.45,1.42],mouth:[1.42,.2]}),u=[-1,1].map(f=>ma(n,[f*.22,1.06,.06],[[f*.22,-.1,.05],[f*.4,-.2,.18]],.075,[.11]));e.add(...u);let h=[];return[[.16,.24],[0,0],[-.16,-.26]].forEach(([f,d],p)=>[-1,1].forEach(_=>{let m=ma(s,[_*.18,.74,f],[[_*.28,.06,d*.4],[_*.42,-.28,d*.8],[_*.46,-.62,d]],.065,[.12,.085,.16],n);m.userData={s:_,k:(p+(_>0?1:0))%2},h.push(m),i.add(m)})),Ld(i),{root:i,body:e,ant:l,update(f,d,p){let _=Pd(gt(p.phase))*.07*p.walk+gt(f*2.1)*.012;e.position.y=_+p.lift,e.rotation.set(ct(-.1,.1,p.walk),0,gt(p.phase)*.05*p.walk),h.forEach(m=>{let g=p.phase+m.userData.k*ys,y=p.walk;m.position.y=.74+p.lift,m.rotation.set(-ri(g)*.4*y,0,m.userData.s*(Ci(0,gt(g))*.4*y+p.lift*.5))}),u.forEach((m,g)=>{let y=g?1:-1,T=Ci(p.cheer,g?p.wave:0);m.rotation.set(gt(p.phase+(g?0:ys))*.6*p.walk,0,y*ct(gt(f*2)*.05,1.5+gt(f*10)*.3,T))}),l.forEach((m,g)=>{m.rotation.set(-p.walk*.25-_,0,gt(f*2.4+g*2)*.09)}),o.rotation.set(gt(p.phase*2)*.06*p.walk,gt(f*1.6)*.07,0),c(d,p.cheer)}}}function sM(){let i=new yt,e=new yt;i.add(e);let t="vec3(.6,.4,.1)",n=Ki("#f5b52c",t),s=Ki("#3b2a3d","vec3(.3,.2,.35)"),r=.62,a=1.7;e.add(fi(n,0,a,0,r));let o=new Qe(Jm(new At(1,28,44),"Y",_=>_>.62||_>.02&&_<.34||_<-.24&&_>-.52?"#f5b52c":"#3b2a3d"),Ki("#ffffff",t,{vertexColors:!0}));o.scale.set(.42,.52,.42),o.position.set(0,.86,-.04),o.rotation.x=.12,e.add(o);let l=new Qe(new Mn(.08,.2,10),s);l.position.set(0,.3,-.12),l.rotation.x=ys+.2,e.add(l);let c=[-1,1].map(_=>ma(s,[_*.18,a+.56,.05],[[_*.05,.22,.02],[_*.2,.42,.1]],.035,[.1],n));e.add(...c);let u=new nn({color:"#e9f8ff",transparent:!0,opacity:.72,side:kt,shininess:90,depthWrite:!1}),h=[];[-1,1].forEach(_=>[[.62,.36,.55],[.42,.25,-.25]].forEach(([m,g,y])=>{let T=new yt,M=new Qe(new li(1,26),u);M.scale.set(m*.62,g,1),M.position.x=_*m*.6;let A=new yt;A.rotation.z=_*y,A.add(M),T.add(A),T.position.set(_*.12,1.2,-.38),T.userData.s=_,h.push(T),e.add(T)}));let f=vu(e,Zm(r,a),{EX:.26,EY:1.75,k:.84,lid:"#4a2b1c",cheek:[.42,1.51],mouth:[1.5,.19],lash:!0}),d=[-1,1].map(_=>ma(n,[_*.32,1.12,.08],[[_*.18,-.08,.06],[_*.34,-.12,.2]],.065,[.095]));e.add(...d);let p=[-1,1].map(_=>ma(s,[_*.16,.46,.06],[[_*.05,-.14,.03],[_*.07,-.26,.07]],.055,[.085,.065,.12]));return e.add(...p),Ld(i),{root:i,body:e,ant:c,update(_,m,g){e.position.y=.24+gt(_*2.6)*.06+g.lift,e.rotation.set(ct(-.08,.24,g.walk),0,gt(_*1.7)*.03),h.forEach((y,T)=>{y.rotation.y=y.userData.s*(.35+gt(_*42+T)*.55)}),d.forEach((y,T)=>{let M=T?1:-1,A=Ci(g.cheer,T?g.wave:0);y.rotation.z=M*ct(gt(_*2.2+T)*.1,1.35+gt(_*10)*.3,A)}),p.forEach((y,T)=>{y.rotation.x=g.walk*.6+gt(_*3+T)*.1}),c.forEach((y,T)=>{y.rotation.set(-g.walk*.3,0,gt(_*2.8+T*2)*.1)}),f(m,g.cheer)}}}function rM(){let i=new yt,e=new yt;i.add(e);let t="vec3(.15,.32,.62)",n=Ki("#2f66cf",t),s=Ki("#d3ebf2","vec3(.2,.3,.4)"),{P:r,surf:a}=$m([[0,.12],[.12,.14],[.2,.32],[.36,.66],[.5,1],[.59,1.34],[.62,1.66],[.52,1.98],[.29,2.18],[0,2.24]]),o=new Wn(r,40),l=o.attributes.position,c=[],u=new Ye,h=new Ye("#2f66cf"),f=new Ye("#5a92ea"),d=new Ye("#d8eef4"),p=M=>-.42*Ci(0,(1.05-M)/1.05)**2;for(let M=0;M<l.count;M++){let A=l.getX(M),S=l.getY(M),x=l.getZ(M),v=Vs(A*A+x*x)||1;u.lerpColors(h,f,tt(1.2,2.2,S)*.5),u.lerp(d,x>0?tt(.62,.42,Pd(A)/v*(S>1.1?1+(S-1.1)*2.2:1))*tt(1.5,1.38,S):0),c.push(u.r,u.g,u.b),l.setZ(M,x+p(S))}o.setAttribute("color",new lt(c,3)),o.computeVertexNormals(),e.add(new Qe(o,Ki("#ffffff",t,{vertexColors:!0}))),e.add(fi(n,0,1.42,.62,.25,.115,.32));let _=new yt;_.position.set(0,1.34,.48),_.add(fi(s,0,-.05,.13,.205,.07,.26),fi(new Hn({color:"#5b1220"}),0,.012,.12,.185,.03,.24),fi(new Hn({color:"#ff7f87"}),0,.03,.17,.1,.025,.14)),_.rotation.x=.3,e.add(_);let m=new Qe(new Mn(.3,.62,16),n);m.scale.x=.3,m.position.set(0,1.32,-.68),m.rotation.x=-1.15,e.add(m);let g=vu(e,a,{EX:.33,EY:1.72,k:.84,lid:"#17357c",cheek:[.47,1.47]}),y=[-1,1].map(M=>{let A=new yt,S=fi(n,M*.24,-.16,.02,.32,.075,.15);return S.rotation.z=-M*.6,A.position.set(M*.44,1.02,.08),A.add(S),A.userData.s=M,A});e.add(...y);let T=new yt;return T.position.set(0,.14,p(.14)),[-1,1].forEach(M=>{let A=fi(n,M*.24,0,-.08,.32,.055,.17);A.rotation.y=M*.45,T.add(A)}),e.add(T),Ld(i),{root:i,update(M,A,S){let x=Pd(gt(S.phase*.75)),v=x*.24*S.walk;e.position.y=v+S.lift;let w=1-(1-x)*.1*S.walk+gt(M*2)*.01;e.scale.set(1/Vs(w),w,1/Vs(w)),e.rotation.set(ct(-.1,.14,S.walk),0,gt(M*1.6)*.03),T.rotation.x=-v*2.2+gt(M*2.4)*.05-S.lift*.8,_.rotation.x=.26+gt(M*2)*.03+S.cheer*.12,y.forEach((b,L)=>{let F=Ci(S.cheer,L?S.wave:0);b.rotation.z=b.userData.s*ct(gt(M*2+L)*.08+S.walk*x*.7,1.25+gt(M*10)*.35,F)}),g(A,S.cheer)}}}function Ym(i,e,t){let n=new yt,s=new yt,r=Em(e,t);s.position.y=1.05,i.root.position.y=-1.05,s.add(i.root),n.add(s),i.body.add(r),r.visible=!1;let a=0;return{root:n,update(o,l,c){let u=c.swim||0,h=ct(c.walk,Ci(c.walk,.4),u),f={...c,walk:h,phase:c.phase*ct(1,.8,u)+(u?o*2.4*u:0)};i.update(o,l,f),a+=(u*ct(.12,.85,c.walk)*(1-c.cheer)-a)*Q1(1,l*5),s.rotation.set(a,0,u*gt(o*1.3)*.06),s.position.y=1.05+u*gt(o*1.8)*.12,r.visible=u>.02,r.scale.setScalar(Ci(.01,tt(0,.35,u))),i.ant.forEach(d=>d.scale.setScalar(ct(1,.42,tt(0,.35,u))))}}}var Dd=i=>i==="tito"?Ym(iM(),.66,1.62):i==="nahla"?Ym(sM(),.62,1.7):i==="lumo"?rM():nM();var aM="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",yu=i=>new yn(8,8,{type:Rn,depthBuffer:!1,...i});function Km(i,e,t,n,{samples:s,steps:r,ao:a}){let o=yu({samples:s,depthBuffer:!0,depthTexture:new yi(8,8)}),l=yu(),c=5,u=[...Array(c)].map(()=>yu()),h=[...Array(c-1)].map(()=>yu()),f=new sr(-1,1,1,-1,0,1),d=new Qe(new Si(2,2));d.frustumCulled=!1;let p=new js;p.add(d);let _=(w,b,L)=>new Qt({uniforms:w,vertexShader:aM,fragmentShader:b,defines:L||{},depthTest:!1,depthWrite:!1}),m=w=>({value:w}),g=()=>m(new be),y={beam:m(0),beamC:m(new Ye),glow:m(.5)},T=_({uZ:m(o.depthTexture),iP:m(new bt),P:m(new bt),cW:m(new bt),sM:m(new bt),sh:m(null),uD:m(nu()),sunD:m(new N),uT:m(0),px:g(),...y},`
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
      float g=dot(dir,sunD),ph=.35+.9*pow(max(.5+.5*g,0.),3.);gl_FragColor=vec4(beamC*lit*st*beam*ph*.05,occ); }`,{STEPS:r,...a?{AO:""}:{}}),M=_({t:m(null),px:g()},"varying vec2 u;uniform sampler2D t;uniform vec2 px;vec3 s(vec2 o){vec3 c=min(texture2D(t,u+o*px).rgb,vec3(12.));float m=max(c.r,max(c.g,c.b));return c*max(0.,m-1.02)/max(m,.001)/(1.+m*.15);}void main(){gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.);}"),A=_({t:m(null),px:g()},"varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(-1,-1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px);gl_FragColor=c*.125;}"),S=_({t:m(null),b:m(null),px:g()},"varying vec2 u;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(b,u+px*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(t,u).rgb+c/16.*1.1,1.);}"),x=_({t:m(o.texture),f:m(l.texture),b:m(h[0].texture),px:g(),...y},`varying vec2 u;uniform sampler2D t,f,b;uniform vec2 px;uniform float glow;
    void main(){vec3 c=texture2D(t,u).rgb;vec4 e=vec4(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)e+=texture2D(f,u+px*1.5*vec2(x,y));e/=9.; // ratakan pola titik
      c*=mix(vec3(1.),vec3(.42,.46,.62),e.a);c+=e.rgb+texture2D(b,u).rgb*glow;
      float m=max(c.r,max(c.g,c.b)),k=m<.72?m:.72+.28*(1.-exp(-(m-.72)/.42));c*=k/max(m,.0001);c=mix(c,vec3(k),smoothstep(1.2,5.,m)*.55);
      c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14),0.);c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`),v=(w,b)=>{d.material=w,i.setRenderTarget(b),i.render(p,f)};return{air:y,main:o,size(w,b){o.setSize(w,b);let L=Math.max(8,w>>1),F=Math.max(8,b>>1);l.setSize(L,F),u.forEach((D,k)=>D.setSize(Math.max(4,w>>k+1),Math.max(4,b>>k+1))),h.forEach((D,k)=>D.setSize(u[k].width,u[k].height)),T.uniforms.px.value.set(1/L,1/F),x.uniforms.px.value.set(1/L,1/F),M.uniforms.px.value.set(1/w,1/b)},render(w){i.setRenderTarget(o),i.clear(),i.render(e,t);let b=T.uniforms,L=n.shadow;b.iP.value.copy(t.projectionMatrixInverse),b.P.value.copy(t.projectionMatrix),b.cW.value.copy(t.matrixWorld),b.sM.value.copy(L.matrix),b.sh.value=L.map?L.map.depthTexture||L.map.texture:null,b.sunD.value.copy(n.position).sub(n.target.position).normalize(),b.uT.value=w,b.sh.value&&v(T,l),M.uniforms.t.value=o.texture,v(M,u[0]);for(let F=1;F<c;F++)A.uniforms.t.value=u[F-1].texture,A.uniforms.px.value.set(1/u[F-1].width,1/u[F-1].height),v(A,u[F]);for(let F=c-2;F>=0;F--){let D=F===c-2?u[c-1]:h[F+1];S.uniforms.t.value=u[F].texture,S.uniforms.b.value=D.texture,S.uniforms.px.value.set(1/D.width,1/D.height),v(S,h[F])}v(x,null)},dispose(){[o,l,...u,...h].forEach(w=>w.dispose()),o.depthTexture.dispose(),[T,M,A,S,x].forEach(w=>w.dispose()),d.geometry.dispose()}}}var oM=`attribute vec3 vel,tint;attribute vec4 dat;attribute float grav;uniform float uT,uS;uniform vec3 uC;varying vec4 vC;varying float vK;
void main(){float life=dat.y,age=uT-dat.x,kind=dat.w;bool loop=kind>=10.;if(loop){age=mod(age,life);kind-=10.;}float t=age/life;vec3 p=position+vel*age;if(loop){p.xz=uC.xz+mod(p.xz-uC.xz+14.,28.)-14.;p.y+=uC.y;}p.y+=.5*grav*age*age;
  if(kind==1.){p.x+=.5*sin(age*.9+position.z*3.);p.z+=.5*cos(age*.7+position.x*3.);p.y+=.25*sin(age*1.3+position.x*5.);}
  if(kind==2.){p.x+=.05*sin(age*6.+position.z*9.);}
  vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float a=t<0.||t>1.?0.:smoothstep(0.,.15,t)*(1.-smoothstep(.6,1.,t));if(kind==1.)a*=.35+.65*pow(.5+.5*sin(uT*2.3+position.x*17.),2.);
  gl_PointSize=a>0.?dat.z*(kind==3.?.6+t:1.)*uS/-m.z:0.;vC=vec4(tint,a);vK=kind;}`,lM=`varying vec4 vC;varying float vK;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a,add=1.;vec3 c=vC.rgb;if(r>1.)discard;
  if(vK==2.){a=smoothstep(.7,.92,r)*(1.-smoothstep(.92,1.,r))*.7+.1+smoothstep(.3,.0,length(q-vec2(-.35,-.35)));add=.4;}
  else if(vK==3.){a=(1.-smoothstep(.2,1.,r))*.7;add=0.;}
  else if(vK==1.){a=exp(-r*r*9.)*1.4+exp(-r*r*60.)*3.;}
  else a=(1.-smoothstep(0.,1.,r))*.6;
  a*=vC.a;gl_FragColor=vec4(c*a,min(a,1.)*(1.-add));
  #include <colorspace_fragment>
}`;function jm(i,e){let t=new Qt({uniforms:{uT:e,uS:{value:400},uC:{value:new N}},vertexShader:oM,fragmentShader:lM,transparent:!0,depthWrite:!1,blending:sc,blendSrc:ro,blendDst:ao,blendSrcAlpha:rc,blendDstAlpha:ro}),n=h=>{let f=new Pt,d={};[["position",3],["vel",3],["tint",3],["dat",4],["grav",1]].forEach(([_,m])=>{d[_]=new Ot(new Float32Array(h*m),m),d[_].setUsage(la),f.setAttribute(_,d[_])});for(let _=0;_<h;_++)d.dat.setXYZW(_,-99,1,0,0);let p=new Ba(f,t);return p.frustumCulled=!1,p.renderOrder=4,p.layers.set(1),i.add(p),{a:d,m:p,n:h}},s=new Ye,r=(h,f,d,p,_,m,g,y,T,M=0)=>{let{a:A}=h;s.set(_),A.position.setXYZ(f,...d),A.vel.setXYZ(f,...p),A.tint.setXYZ(f,s.r,s.g,s.b),A.dat.setXYZW(f,m,g,y,T),A.grav.setX(f,M)},a=n(220),o=n(340),l=0,c=!1,u=(h,f)=>h+Math.random()*(f-h);return{center:t.uniforms.uC.value,size(h){t.uniforms.uS.value=h},ambient(h,f=1){let d=0;for(h.forEach(p=>{for(let _=0;_<p.n*f&&d<o.n;_++,d++){let m=u(p.life*.7,p.life*1.3);r(o,d,p.at(),p.v(),[].concat(p.color)[_%[].concat(p.color).length],-u(0,m),m,u(p.size*.6,p.size*1.3),10+p.kind,p.grav||0)}});d<o.n;d++)o.a.dat.setXYZW(d,-99,1,0,0);Object.values(o.a).forEach(p=>{p.needsUpdate=!0})},burst(h,f,{spread:d=.15,up:p=1,out:_=.6,color:m="#ffffff",life:g=.6,size:y=.16,kind:T=3,grav:M=-3}){for(let A=0;A<h;A++){let S=Math.random()*6.283,x=Math.random()*_;r(a,l,[f[0]+Math.cos(S)*d,f[1],f[2]+Math.sin(S)*d],[Math.cos(S)*x,u(.4,1)*p,Math.sin(S)*x],m,e.value+u(0,.06),u(g*.6,g*1.2),u(y*.6,y*1.3),T,M),l=(l+1)%a.n}c=!0},update(){c&&(Object.values(a.a).forEach(h=>{h.needsUpdate=!0}),c=!1)}}}var{sin:Zn,cos:Mu,PI:Ri,min:qt,max:zn,hypot:Tn,atan2:Nd,floor:Su,abs:Ud}=Math,Qm=5.2,Fd=(i,e)=>(e-i+Ri*5)%(Ri*2)-Ri,cM={tito:1,nahla:1},bu=(i,e)=>{let t=Ht(i,e);return t<-1.1?t:zn(t,an)},wu=[{ratio:2,post:{samples:4,steps:14,ao:!0},mirror:.5,every:1,bits:1},{ratio:1.5,post:{samples:2,steps:8,ao:!1},mirror:.34,every:2,bits:.7},{ratio:1.25,bits:.4},{ratio:1,bits:.25}],e0="metiq_adv_mutu";function t0(i,{who:e,tone:t,low:n,force:s,onSlow:r,onLost:a}){let o=document.createElement("canvas");o.className="adv-canvas";let l=new Kc({canvas:o,antialias:!0,powerPreference:"high-performance"});i.prepend(o);let c=matchMedia("(pointer: coarse)").matches?1:0;try{c=zn(c,qt(3,+sessionStorage.getItem(e0)||0))}catch{}n&&(c=zn(2,c)),s!==void 0&&(c=s),l.shadowMap.type=rr,l.shadowMap.enabled=c<2,l.shadowMap.autoUpdate=!1,l.info.autoReset=!1,l.toneMapping=lo;let u=new js;u.fog=new Fa("#bfeaf8",45,150);let h=new gn(45,1,.5,320),f={value:0},d=new ja("#ffffff","#9db96a",1.6),p=new ia("#fff0cf",2.5),_=new ia("#eef4ff",.7);_.position.set(4,8,15),u.add(d,p,p.target,_),h.layers.enable(1);let m=Vm(an),g=jm(u,f),y=null;p.castShadow=c<2,p.shadow.mapSize.setScalar(c?1536:2048),p.shadow.radius=2.2,p.shadow.bias=-9e-4,p.shadow.normalBias=.045,Object.assign(p.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:52});let T=R=>(R.layers.set(1),R),M=(()=>{let R=document.createElement("canvas");R.width=R.height=64;let O=R.getContext("2d"),z=O.createRadialGradient(32,32,0,32,32,32);return z.addColorStop(0,"rgba(255,250,215,.95)"),z.addColorStop(.45,"rgba(255,236,150,.35)"),z.addColorStop(1,"rgba(255,230,120,0)"),O.fillStyle=z,O.fillRect(0,0,64,64),new jr(R)})(),A=R=>{let O=T(new Zr(new tr({map:M,depthWrite:!1,transparent:!0,color:new Ye(1.35,1.25,1.05),fog:!1})));return O.scale.setScalar(R),O},S=Ei(),x=Hm(f,{level:c,mirror:m,dust:g,glow:A});u.add(x.group);let v=Dd(e);u.add(v.root);let w=!!cM[e],b=new Qt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){gl_FragColor=vec4(.05,.2,.15,.42*smoothstep(.5,.1,length(u-.5)));}"}),L=()=>{let R=new Qe(new li(.95,28).rotateX(-Ri/2),b);return u.add(T(R)),R},F=L(),D={},k=R=>D[R]||(D[R]=(()=>{let O=document.createElement("canvas");O.width=O.height=128;let z=O.getContext("2d");z.fillStyle=R==="\u2665"?"#ff6f91":R==="\u2026"?"#ffffff":"#ffc21f",z.strokeStyle="#ffffff",z.lineWidth=8,z.beginPath(),z.arc(64,58,46,0,7),z.fill(),z.stroke(),z.beginPath(),z.moveTo(50,98),z.lineTo(64,122),z.lineTo(78,98),z.fill(),z.fillStyle=R==="\u2665"?"#ffffff":"#0b4a4d",z.font="900 72px system-ui, sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText(R,64,R==="\u2026"?44:62);let $=new jr(O);return $.colorSpace=Nn,new tr({map:$,depthWrite:!1,fog:!1,toneMapped:!1})})()),H=()=>new Hn({color:"#ffffff",transparent:!0,depthWrite:!1,opacity:0}),Y=new Qe(new ta(.36,.48,32).rotateX(-Ri/2),H());Y.renderOrder=3,u.add(T(Y));let V=1,Q=[...Array(6)].map(()=>{let R=new Qe(new ta(.86,1,32).rotateX(-Ri/2),H());return R.renderOrder=2,u.add(T(R)),{m:R,t:1}}),J=0,re=(()=>{let R=new hs;[[0,.42],[.34,0],[.13,0],[.13,-.3],[-.13,-.3],[-.13,0],[-.34,0]].forEach(([z,$],W)=>W?R.lineTo(z,$):R.moveTo(z,$));let O=new Qe(new Es(R,{depth:.1,bevelSize:.04,bevelThickness:.04,bevelSegments:2}).rotateX(Ri/2),new Xn({color:"#ffc21f",emissive:"#7a4a00"}));return O.scale.setScalar(1.25),O.visible=!1,u.add(O),O})(),ye=90,ge=new vi(new Si(.16,.1),new Hn({side:kt}),ye),Je=[...Array(ye)].map((R,O)=>(ge.setColorAt(O,new Ye(["#ffc21f","#ff6f91","#35e0bd","#4d96ff","#ffffff"][O%5])),{})),se=new xn;ge.frustumCulled=!1,ge.visible=!1,u.add(ge);let Ue=9,Ve=(R,O)=>{Je.forEach((z,$)=>{let W=Math.random()*6.28,me=Math.random()*O;Object.assign(z,{on:$<R,x:G.pos.x,y:G.y+1.6,z:G.pos.z,vx:Mu(W)*me,vz:Zn(W)*me,vy:2.5+Math.random()*O*1.3,r:Math.random()*6})}),Ue=0,ge.visible=!0},G={pos:new N,y:0,dir:0,speed:0,phase:0,target:null,path:[],idle:0,cheer:0,wave:0,lift:0,jump:0,best:1e9,stuck:0,swim:0,wet:0},xe=0,We=[],ht=[],Be=!0,je=!1,dt=()=>{},ee=()=>{},Ie=0,_e=null,ke=!1,Pe=!1,at=null,Ke=0,xt=[],mt={},q=R=>R*Gt-Lt,P=R=>qt(Ze-1,zn(0,Math.round((R+Lt)/Gt))),we=(R,O)=>{for(let z=0;z<3;z++)for(let[$,W,me]of Fm(R,O)){let Ge=Tn(R-$,O-W),De=me+bd;if(Ge<De){let st=De/(Ge||1);R=$+(R-$||.01)*st,O=W+(O-W)*st}}return[R,O]},ve=(R,O)=>{let z=Math.ceil(Tn(O.x-R.x,O.z-R.z)/.3);for(let $=1;$<=z;$++)if(!Io(ct(R.x,O.x,$/z),ct(R.z,O.z,$/z)))return!1;return!0},fe=new Int32Array(Ze*Ze),ae=new Int32Array(Ze*Ze);function Ne(R,O){if(Io(O.x,O.z)&&ve(R,O))return[O];fe.fill(-1);let z=P(R.z)*Ze+P(R.x);if(!S.walk[z]){let et=1e9,ze=P(R.x),Wt=P(R.z);for(let vt=zn(0,Wt-5);vt<=qt(Ze-1,Wt+5);vt++)for(let tn=zn(0,ze-5);tn<=qt(Ze-1,ze+5);tn++)if(S.walk[vt*Ze+tn]){let Rt=Tn(q(tn)-R.x,q(vt)-R.z);Rt<et&&(et=Rt,z=vt*Ze+tn)}}let $=1,W=z,me=1e9;ae[0]=z,fe[z]=z;let Ge=P(O.x),De=P(O.z);for(let et=0;et<$;et++){let ze=ae[et],Wt=ze%Ze,vt=Tn(Wt-Ge,(ze-Wt)/Ze-De);if(vt<me&&(me=vt,W=ze,vt<.5))break;for(let tn of[1,-1,Ze,-Ze,Ze+1,Ze-1,-Ze+1,-Ze-1]){let Rt=ze+tn;Rt>=0&&Rt<Ze*Ze&&S.walk[Rt]&&fe[Rt]<0&&Ud(Rt%Ze-Wt)<2&&(fe[Rt]=ze,ae[$++]=Rt)}}let st=[me<1.5&&Io(O.x,O.z)?O:{x:q(W%Ze),z:q(Su(W/Ze))}];for(let et=W;st.push({x:q(et%Ze),z:q(Su(et/Ze))}),et!==fe[et];et=fe[et]);st.reverse();let _t=[],Oe=R,it=0;for(;it<st.length;){let et=qt(st.length-1,it+90);for(;et>it&&!ve(Oe,st[et]);)et=et-it>12?et-6:et-1;_t.push(st[et]),Oe=st[et],it=et+1}return _t}function Ae(R,O,z){if(Be)return;let $=!z&&We.find(W=>W.on&&Tn(W.x-R,W.z-O)<1.1);$&&(R=$.x,O=$.z),ht.forEach(W=>{W.want=!1}),[R,O]=we(R,O),G.path=Ne({x:G.pos.x,z:G.pos.z},{x:R,z:O}),G.target=G.path[G.path.length-1],{x:R,z:O}=G.target,G.best=1e9,G.stuck=0,We.forEach(W=>{Tn(W.x-R,W.z-O)<W.r&&(W.armed=!0)}),Y.position.set(R,bu(R,O)+.06,O),V=0}function Fe(R){if(Tn(R.x-G.pos.x,R.z-G.pos.z)<2.6)return dt(R.id);Ae(R.x+Zn(R.dir)*1.8,R.z+Mu(R.dir)*1.8,!0),R.want=!0}let I=new no,E=new be,X=new N,pe=!1,he=0,Te=new AbortController,Re={signal:Te.signal};function ce(){let R=I.ray.origin,O=I.ray.direction,z=0,$=R.y<an;for(let me=1;me<190;me+=me<40?.4:1){let Ge=R.x+O.x*me,De=R.y+O.y*me,st=R.z+O.z*me;if(De<Ht(Ge,st)){let _t=z,Oe=me;for(let it=0;it<7;it++){let et=(_t+Oe)/2;R.y+O.y*et<Ht(R.x+O.x*et,R.z+O.z*et)?Oe=et:_t=et}return[R.x+O.x*Oe,R.z+O.z*Oe]}if($&&De>an)break;z=me}let W=qt(46,z);return[R.x+O.x*W,R.z+O.z*W]}function le(R,O){let z=o.getBoundingClientRect();E.set((R.clientX-z.left)/z.width*2-1,1-(R.clientY-z.top)/z.height*2);let $=(me,Ge)=>(X.copy(me.position),X.y+=Ge,X.project(h),X.z>1?1e9:Tn((X.x-E.x)*z.width/2,(X.y-E.y)*z.height/2));if(O){let me=ht.map(Ge=>[Ge,qt($(Ge.m.root,1.4),$(Ge.m.root,2.9))]).sort((Ge,De)=>Ge[1]-De[1])[0];if(me&&me[1]<54&&Tn(me[0].x-G.pos.x,me[0].z-G.pos.z)<26)return Fe(me[0])}let W=We.filter(me=>me.on).map(me=>[me,$(me.m,me.up)]).sort((me,Ge)=>me[1]-Ge[1])[0];if(W&&W[1]<W[0].px&&Tn(W[0].x-G.pos.x,W[0].z-G.pos.z)<26)return Ae(W[0].x,W[0].z,!0);I.setFromCamera(E,h),Ae(...ce())}o.addEventListener("pointerdown",R=>{if(!(!R.isPrimary||Be)){pe=!0,he=performance.now();try{o.setPointerCapture(R.pointerId)}catch{}le(R,!0)}},Re),o.addEventListener("pointermove",R=>{Ee=R},Re);let Ee=null,Xe=()=>{pe&&Ee&&!Be&&performance.now()-he>160&&(he=performance.now(),ht.some(R=>R.want)||le(Ee))};["pointerup","pointercancel"].forEach(R=>o.addEventListener(R,()=>{pe=!1,Ee=null},Re));let U={},oe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};addEventListener("keydown",R=>{oe[R.key]&&!Be&&!R.target.closest("input,select,textarea")&&(U[R.key]=1,R.preventDefault())},Re),addEventListener("keyup",R=>{delete U[R.key]},Re),addEventListener("blur",()=>{for(let R in U)delete U[R];pe=!1},Re);function Me(R){let O=0,z=0,$=9,W=G.pos;if(!Be)for(let Oe in U)O+=oe[Oe][0],z+=oe[Oe][1];if(Be)O=z=0;else if(O||z)G.target=null,ht.forEach(Oe=>{Oe.want=!1});else if(G.target){let Oe=G.path[0];G.path.length>1&&Tn(Oe.x-W.x,Oe.z-W.z)<.3&&(G.path.shift(),Oe=G.path[0],G.best=1e9),O=Oe.x-W.x,z=Oe.z-W.z,$=Tn(O,z),$<G.best-.02?(G.best=$,G.stuck=0):G.stuck+=R,(G.path.length<2&&$<.12||G.stuck>1.2)&&(G.target=null,O=z=0)}let me=Tn(O,z),Ge=me?Qm*ct(1,.88,G.wet)*qt(1,.35+(G.target&&G.path.length>1?9:$)/1.2):0;if(G.speed+=(Ge-G.speed)*qt(1,R*9),me){O/=me,z/=me,G.dir+=Fd(G.dir,Nd(O,z))*qt(1,R*11);let Oe=qt(G.speed*R,$),[it,et]=we(W.x+O*Oe,W.z+z*Oe);Po(it,et)||(Po(it,W.z)?et=W.z:Po(W.x,et)?it=W.x:(it=W.x,et=W.z)),W.x=it,W.z=et,G.idle=0}else G.idle+=R,(G.idle>.9||je)&&(G.dir+=Fd(G.dir,0)*qt(1,R*5));let De=qt(1,G.speed/Qm),st=G.phase;G.phase+=R*11.5*De;let _t=Ht(W.x,W.z);if(G.wet=tt(-.9,-2.3,_t),G.swim+=((w?G.wet:0)-G.swim)*qt(1,R*5),G.y+=(_t+G.swim*1.15-G.y)*qt(1,R*12),De>.3&&G.swim<.3&&Su(st/Ri)!==Su(G.phase/Ri)){let Oe=_t<an-.02&&_t>-1.3;if(t(Oe?420:G.wet?150:190,0,.07,Oe?.025:.03,"triangle"),Oe){let it=Q[J++%6];it.t=0,it.m.position.set(W.x,an+.05,W.z),g.burst(9,[W.x,an+.05,W.z],{color:"#f2ffff",up:2.1,out:.9,size:.13,grav:-7})}else{let it=Gs(W.x,W.z),et=it==="desert"?"#f0c888":it==="sea"?"#d8e8e0":_t>9.5?"#ffffff":_t<.42?"#f3dba6":null;et&&g.burst(6,[W.x,_t+.05,W.z],{color:et,up:.7,size:.28,life:.55,grav:-1})}}G.wet>.4&&(Ke-=R)<0&&(Ke=De>.3?.28:.9,g.burst(3,[W.x+Zn(G.dir)*.3,G.y+2,W.z+Mu(G.dir)*.3],{color:"#e6fdff",up:1.1,out:.25,size:.17,life:1.9,kind:2,grav:.7})),G.cheer+=((xe<G.jump?1:0)-G.cheer)*qt(1,R*9),G.lift=xe<G.jump?Ud(Zn((G.jump-xe)*7))*.55*G.cheer:G.lift*.8,G.wave+=((G.idle>1.6&&G.idle%9<3.2&&!Be?1:0)-G.wave)*qt(1,R*6),v.root.position.set(W.x,G.y,W.z),v.root.rotation.y=G.dir,v.update(xe,R,{phase:G.phase,walk:De,cheer:G.cheer,wave:G.wave,lift:G.lift,swim:G.swim}),F.position.set(W.x,bu(W.x,W.z)+.05,W.z),F.scale.setScalar(1.15-G.lift*.5-G.swim*.2),iu.value.set(W.x,G.y+1.2,W.z);for(let Oe of ht){let it=Tn(W.x-Oe.x,W.z-Oe.z);if(Oe.m.root.visible=it<60,it>60)continue;let et=it<9?Nd(W.x-Oe.x,W.z-Oe.z):0;Oe.dir+=Fd(Oe.dir,et)*qt(1,R*3),Oe.m.root.rotation.y=Oe.dir;let ze=xe<G.jump&&it<8?1:0;if(Oe.c+=(ze-Oe.c)*qt(1,R*8),Oe.m.update(xe+Oe.x,R,{phase:0,walk:0,cheer:Oe.c,wave:!Be&&xe%6<2.6&&it<22?1:0,lift:Oe.c*Ud(Zn(xe*7))*.4,swim:0}),Oe.sign.position.y=3.05+Zn(xe*3)*.1,!Be){if(it<2.7){if(Oe.want||Oe.armed&&Oe.auto){Oe.want=Oe.armed=!1,G.target=null,dt(Oe.id);return}}else it>3.4&&(Oe.armed=!0);if(Oe.want&&!G.target&&it<4){Oe.want=!1,dt(Oe.id);return}}}(Ie+=R)>.2&&(Ie=0,ee(W.x,W.z,Gs(W.x,W.z)))}let ne=R=>(R.scale.setScalar(1.15),R),Ce={shell:R=>{let O=new Qe(Cm(R.color),new nn({vertexColors:!0,shininess:60,specular:"#666666",side:kt}));return O.castShadow=!0,{spin:ne(O),glow:1.9,up:0,float:.7,r:1.15,px:46}},jar:()=>({spin:ne(bm()),glow:2,up:0,float:.72,r:1.15,px:46}),bloom:()=>({spin:ne(wm()),glow:2,up:0,float:.8,r:1.15,px:46}),star:R=>({spin:ne(Tm(R.color)),glow:2.2,up:0,float:.9,r:1.15,px:46}),gate:()=>({still:new yt,r:2.4,up:1,px:80})};function Le(R){let O=Ce[R.kind](R),z=new yt;if(z.add(O.spin||O.still),O.glow){let Ge=A(O.glow);O.g=Ge,z.add(Ge)}let[$,W]=R.at,me={...R,...O,m:z,x:$,z:W,on:!0,armed:!0,fly:0,y:bu($,W)};return z.position.set($,me.y+(O.float||0),W),u.add(z),We.push(me),me}let ot=R=>We.find(O=>O.id===R);function Se(R){let O=ot(R);O&&(O.on=!1,O.fly=1e-4,G.jump=xe+.45,Ve(16,1.6),g.burst(26,[O.x,O.y+.6,O.z],{color:O.color||"#ffd873",up:2.2,out:1.6,size:.3,life:1.1,kind:1,grav:-1.5}))}function Z(R){let O=G.pos;We=We.filter($=>!$.gone);for(let $=0;$<We.length;$++){let W=We[$];if(W.fly){W.fly+=R*1.7;let Ge=qt(1,W.fly);W.m.position.set(ct(W.x,O.x,Ge),W.y+.6+Zn(Ge*Ri*.6)*2.3,ct(W.z,O.z,Ge)),W.m.scale.setScalar(zn(.001,1-Ge**3)),W.spin&&(W.spin.rotation.y+=R*14),Ge>=1&&(W.fly=0,W.gone=!0,Ao(W.m));continue}let me=Tn(O.x-W.x,O.z-W.z);W.m.visible=me<70,!(me>70)&&(W.spin&&(W.m.position.y=W.y+W.float+Zn(xe*2.2+$)*.09,W.spin.rotation.y=Zn(xe*1.1+$)*.55),W.g&&W.g.scale.setScalar(W.glow*(1+Zn(xe*3+$)*.1)),!(!W.on||Be)&&(me<W.r?W.armed&&(W.armed=!1,G.target=null,dt(W.id)):me>W.r+.35&&(W.armed=!0)))}V+=R*1.6,Y.material.opacity=G.target?.55+.35*Zn(xe*8):zn(0,Y.material.opacity-R*4),Y.scale.setScalar(1+zn(0,.7-V)*1.2),Q.forEach($=>{$.t+=R*1.1,$.m.material.opacity=zn(0,.5*(1-$.t)),$.m.scale.setScalar(.5+$.t*1.1),$.m.visible=$.t<1});let z=_e?Tn(_e[0]-O.x,_e[1]-O.z):0;if(re.visible=!Be&&z>4.2,re.visible){let $=Nd(_e[0]-O.x,_e[1]-O.z),W=2+Zn(xe*5)*.12,me=O.x+Zn($)*W,Ge=O.z+Mu($)*W;re.position.set(me,zn(bu(me,Ge),G.y-.6)+.4,Ge),re.rotation.y=$}Ue<3?(Ue+=R,Je.forEach(($,W)=>{$.on&&($.vy=zn($.vy-5*R,-1.6),$.x+=$.vx*R,$.y+=$.vy*R,$.z+=$.vz*R),se.position.set($.x,$.y,$.z),se.rotation.set($.r+xe*5,$.r*2,xe*4+$.r),se.scale.setScalar($.on?qt(1,(3-Ue)*2):0),se.updateMatrix(),ge.setMatrixAt(W,se.matrix)}),ge.instanceMatrix.needsUpdate=!0):ge.visible=!1}let ue=new N,ie=new N,de=x.air.dir.value,nt=new N,St=new N,zt=1,$t=1,Zt=11,on=-1,en=0,fn=0;function Dt(){let R=i.clientWidth||innerWidth,O=i.clientHeight||innerHeight;zt=qt(1,zn(0,(1.25-R/O)/.75)),h.aspect=R/O,h.fov=ct(42,52,zt),h.updateProjectionMatrix(),$t=Math.tan(h.fov*Ri/360)*h.aspect*1.12;let z=wu[c];l.setPixelRatio(qt(devicePixelRatio||1,z.ratio)),l.setSize(R,O,!1);let $=o.width,W=o.height;g.size(W*.5*h.projectionMatrix.elements[5]),x.resize(),z.mirror&&m.size($*z.mirror,W*z.mirror),y&&y.level!==c&&(y.dispose(),y=null),z.post&&!y&&(y=Km(l,u,h,p,z.post),y.level=c),y&&y.size($,W)}let pn=0,Pi=()=>{for(let R=-20;R<=6;R+=3)for(let O=-12;O<=12;O+=3)if(Ht(G.pos.x+O,G.pos.z+R)<-.15)return!0;return!1};function mn(){l.info.reset(),l.shadowMap.needsUpdate=!0,fn++%20===0&&(pn=wu[c].mirror&&h.position.y>an+.3&&Pi()?1:0),m.on.value=pn,pn&&m.render(l,u,h,wu[c].every),y?y.render(xe):(l.setRenderTarget(null),l.render(u,h))}addEventListener("resize",Dt,Re),Dt();function Hs(R,O){let z=G.pos,$=je?.78:1,W=tt(-.7,-2.4,Ht(z.x,z.z)),me=tt(-4,-7.5,Ht(z.x,z.z)),Ge=ct(11.4,13.2,zt)*$*ct(1,.86,W),De=ct(6.6,7.9,zt)*$;De=ct(De,ct(2.1,4.3,me),W);let st=O?1:1-Math.exp(-R*3.2),_t=G.y+De,Oe=z.x,it=G.y+(je?ct(.9,-1.3,zt):ct(1.3,1.5,zt)),et=z.z-(je?0:1.1),ze=z.x,Wt=z.z+Ge;if(at){let[Jt,Kn,Vt]=at;Oe=ct(z.x,Jt,.7),it=ct(G.y+1,Kn,.7),et=ct(z.z,Vt,.7),Wt=z.z+Ge*1.25,_t=G.y+De*1.15}W>.9&&(_t=qt(_t,an-.7));for(let Jt of[.3,.5,.75,1])_t=zn(_t,G.y+1+(Ht(ze,ct(z.z,Wt,Jt))+.7-G.y-1)/Jt);ue.lerp(X.set(Oe,it,et),st),ie.lerp(X.set(ze,_t,Wt),st),h.position.copy(ie),h.position.y=zn(h.position.y,Ht(h.position.x,h.position.z)+.6),h.lookAt(ue),Zt=Ge;let vt=tt(.12,-.12,h.position.y-an);x.breathe(z.x,z.z,vt);let tn=x.air,Rt=tn.k;x.hero.value.set(z.x,G.y,z.z,W*(1-vt)),u.fog.color.copy(tn.haze.value),u.fog.near=Rt[4],u.fog.far=Rt[5],d.color.copy(tn.sky.value),d.groundColor.copy(tn.soil.value),d.intensity=Rt[1],p.color.copy(tn.sun.value),p.intensity=Rt[0],_.intensity=Rt[2],y&&(y.air.beam.value=Rt[3],y.air.beamC.value.copy(tn.sun.value),y.air.glow.value=.4);let ts=34/p.shadow.mapSize.x;nt.set(0,1,0).cross(de).normalize(),St.copy(de).cross(nt),X.set(z.x,G.y,z.z-3);let Li=X.dot(nt),ns=X.dot(St),Ct=X.dot(de);X.copy(nt).multiplyScalar(Math.round(Li/ts)*ts).addScaledVector(St,Math.round(ns/ts)*ts).addScaledVector(de,Ct),p.target.position.copy(X),p.position.copy(X).addScaledVector(de,25),p.target.updateMatrixWorld(),((on>=0?vt>.5:!0)!=on>.5||en!==Ii())&&(on=vt,en=Ii(),C()),on=vt}let Ii=()=>{let R=Gs(G.pos.x,G.pos.z);return on>.5?"sea":R==="mount"&&G.y>8.5?"snow":R==="sea"?"isle":R},Jn=0,es=[],Ws=0,Xs=0,yr={fps:0,get level(){return c}},zo=()=>{let R=c<2;l.shadowMap.enabled!==R&&(l.shadowMap.enabled=p.castShadow=R,u.traverse(O=>{[].concat(O.material||[]).forEach(z=>{z.needsUpdate=!0})})),x.setLevel(c),Dt(),C()};function Eu(R){if(R>1||document.hidden){es=[];return}if(Jn+=R,!(Jn<3)&&(es.push(R),!(es.length<30))){if(es.sort((O,z)=>O-z),yr.fps=Math.round(1/es[15]),es=[],Ws=yr.fps<27?Ws+1:0,Xs=c===3&&yr.fps<14?Xs+1:0,Xs>=4){Xs=-1e9,r();return}if(Ws>=2&&c<3&&s===void 0){c++,Ws=0,Jn=0;try{sessionStorage.setItem(e0,c)}catch{}zo()}}}let xa=R=>{xe+=R,f.value=xe,Xe(),Me(R),Z(R),Hs(R),x.update(xe,R,G.pos,h.position,$t,Zt),mt.meti===2&&e==="meti"&&x.gem(X.set(G.pos.x+1.15,G.y+G.lift+2.35+Zn(xe*2)*.06,G.pos.z+.2)),g.center.copy(G.pos).setY(G.y),g.update()};function C(){let R=(me,Ge)=>me+Math.random()*(Ge-me),O=(me,Ge)=>()=>[R(-14,14),R(me,Ge),R(-14,14)],z=me=>()=>[R(-me,me),R(-me,me)*.5,R(-me,me)],$=(me,Ge,De=.07)=>({n:me,at:O(.4,5),v:z(.18),color:Ge,life:9,size:De,kind:0}),W={n:26,at:O(2.5,5),v:()=>[R(.2,.6),R(-.5,-.3),R(-.1,.3)],color:["#ffd0e2","#fff1c4","#c8ee7a"],life:7,size:.11,kind:3};g.ambient({isle:[$(90,"#fff3c0"),W],desert:[$(80,"#ffe1a6"),{n:70,at:O(.1,1.6),v:()=>[R(1,2.4),R(-.05,.15),R(-.2,.3)],color:"#f6d49a",life:4,size:.3,kind:3}],mount:[$(80,"#f2ffd8"),{...W,color:["#9fd06a","#dff0a0","#ffd0e2"]}],snow:[{n:240,at:O(1,8),v:()=>[R(-.3,.5),R(-1.1,-.6),R(-.2,.3)],color:"#ffffff",life:7,size:.13,kind:3},$(40,"#ffffff")],sea:[{n:110,at:O(-.5,2),v:()=>[R(-.05,.05),R(.4,.9),0],color:"#dffcff",life:6,size:.17,kind:2},$(110,"#bff6ff",.08),{n:36,at:O(.4,4),v:z(.15),color:["#9fe8ff","#d9a8ff","#c8ffd8"],life:8,size:.32,kind:1}]}[Ii()],wu[c].bits)}let B=0,te=R=>{if(!Pe)return;let O=B?(R-B)/1e3:.016;B=R;let z=qt(O,.1);for(;z>0;){let $=qt(z,.034);xa($),z-=$}mn(),Eu(O)};l.setAnimationLoop(te),o.addEventListener("webglcontextlost",R=>{R.preventDefault(),ke||a()},Re);let K=(R,O)=>{G.pos.set(R,0,O),G.wet=tt(-.9,-2.3,Ht(R,O)),G.swim=w?G.wet:0,G.y=Ht(R,O)+G.swim*1.15,G.dir=0,G.target=null,G.speed=0,We.forEach(z=>{z.armed=Tn(z.x-R,z.z-O)>z.r+.35}),ht.forEach(z=>{z.armed=!0,z.want=!1}),on=Ht(R,O)<-2.6?1:0,en="",Hs(0,!0),x.refresh(G.pos,$t,Zt,!0),B=0,Jn=0,es=[]},j=()=>{xt=[...ht.map(R=>[R.x,R.z,.75]),...Object.values(ut.gate).map(([R,O])=>[R,O,1.15])],mt.meti||xt.push(x.door),wd(xt)};return{kind:"3d",walkTo:Ae,walkNpc:R=>Fe(ht.find(O=>O.id===R)),step:xa,info:yr,me:G,items:()=>We,npcs:()=>ht,loop:R=>l.setAnimationLoop(R?te:null),gl:l,render:mn,scene:u,cam:h,land:x,setLevel(R){s=c=R,zo()},get post(){return y},enter({pos:R,list:O,npcs:z,touch:$,moved:W,done:me,lit:Ge}){We.forEach(De=>Ao(De.m)),We=[],ht.forEach(De=>Ao(De.m.root)),dt=$,ee=W,ht=z.map(({id:De,at:[st,_t],sign:Oe,auto:it})=>{let et=Dd(De),ze=new Zr(k(Oe));return ze.scale.setScalar(1.15),ze.renderOrder=6,et.root.add(T(ze)),et.root.position.set(st,Ht(st,_t),_t),u.add(et.root),{id:De,m:et,x:st,z:_t,dir:0,c:0,sign:ze,auto:it,armed:!0,want:!1}});for(let De in me)me[De]&&(mt[De]=1,x.wake(De,!0));for(let De in Ge)x.lit(De,Ge[De]);j(),O.forEach(Le),Pe=!0,je=!1,at=null,K(...R)},travel(R,O){K(R,O),ee(R,O,Gs(R,O))},add:Le,collect:Se,aim(R){_e=R},lit:(R,O)=>x.lit(R,O),mark(R,O,z){let $=ht.find(W=>W.id===R);$&&($.sign.material=k(O),$.auto=z)},wake(R,O){let[z,$]=ut.mark[R];mt[R]=2,j(),x.wake(R),at=[z,Ht(z,$)+{lumo:6,tito:2.4,nahla:2.4,meti:1.4}[R],$];let W=setTimeout(()=>{ke||(at=null,je=!0,G.jump=xe+3.4,G.idle=1,Ve(ye,3.2),O())},2600);Te.signal.addEventListener("abort",()=>clearTimeout(W))},off(R){let O=ot(R);O&&(O.on=!1)},cheer(R){G.jump=xe+(R?3.6:.9),Ve(R?ye:24,R?3.2:2)},wide(){je=!1,at=null},pause(R){if(Be=R,R){G.target=null,pe=!1;for(let O in U)delete U[O]}},destroy(){ke=!0,Te.abort(),l.setAnimationLoop(null),Ao(u),y&&y.dispose(),m.dispose(),M.dispose(),Object.values(D).forEach(R=>{R.map.dispose(),R.dispose()}),l.dispose(),l.forceContextLoss(),o.remove()}}}var uM={isle:["lumo-islands.png",0,0,2,2],desert:["desert-islands.png",0,0,2,2],mount:["nahla-islands.png",0,0,2,2],sea:["sea-islands.png",1,0,2,2]},hM=[[26,60],[52,42],[76,62]],dM={shell:"\u{1F41A}",jar:"\u{1F3FA}",bloom:"\u{1F338}",star:"\u2B50",gate:"\u{1F512}"};function n0(i,{asset:e,svg:t,name:n,label:s,region:r}){let a=document.createElement("div");a.className="adv-flat",i.prepend(a);let o=!0,l=()=>{},c=()=>{},u="isle",h=[],f=[],d="",p={},_={};a.addEventListener("click",M=>{if(o)return;let A=M.target.closest("[data-it]"),S=M.target.closest("[data-r]");A?l(A.dataset.it):S&&m(S.dataset.r)});let m=M=>{u=M,g.region=M;let A=ut.npc[fu[M]];g.pos.x=A[0],g.pos.z=A[1],T(),c(A[0],A[1],M)},g={pos:{x:0,z:0},region:"isle"},y=(M,A,S)=>`<button type="button" class="adv-it ${M.kind}" data-it="${M.id}" aria-label="${s(M)}" style="left:${A}%;top:${S}%">${M.kind==="gate"&&(p[d]||0)>=3?"\u{1F513}":dM[M.kind]}</button>`;function T(){let[M,A,S,x,v]=uM[u],w=h.find(L=>hi[L.id]===u),b=f.filter(L=>L.region===u);a.dataset.p=u,a.innerHTML=`<div class="adv-isle" style="background-image:url('${e(M)}');background-size:${x*100}% ${v*100}%;background-position:${A*100}% ${S*100}%">${b.map(L=>y(L,...L.kind==="gate"?[50,48]:hM[L.n])).join("")}</div>${w?`<button type="button" class="adv-npc" data-it="${w.id}" aria-label="${n(w.id)}">${t(w.id,"hello",96)}<i>${w.sign}</i></button>`:`<div class="adv-npc">${t(d,"happy",96)}</div>`}<nav class="adv-regs">${Co.map(L=>`<button type="button" data-r="${L}" ${L===u?'aria-current="true"':""}>${r(L)}</button>`).join("")}</nav>`}return{kind:"flat",info:{},me:g,go:m,enter({pos:M,region:A,list:S,npcs:x,touch:v,moved:w,lit:b,hero:L}){l=v,c=w,d=L,p={...b},h=x,f=S.slice(),m(A||"isle")},add(M){f.push(M),T()},collect(M){let A=a.querySelector(`[data-it="${M}"]`);f=f.filter(S=>S.id!==M),A&&A.classList.add("gone")},off(){},aim(){},lit(M,A){p[M]=A,u===hi[M]&&T()},mark(M,A,S){let x=h.find(v=>v.id===M);x&&(x.sign=A,x.auto=S,T())},travel(M,A,S){m(S)},wide(){},wake(M,A){_[M]=1,a.classList.remove("hop"),a.offsetWidth,a.classList.add("hop"),setTimeout(A,300)},cheer(){a.classList.remove("hop"),a.offsetWidth,a.classList.add("hop")},pause(M){o=M},destroy(){a.remove()}}}var Ms=8,dn=Lt*2/Ms,{min:i0,max:eT,hypot:fM,floor:pM,round:mM}=Math,ji=[-62,78,-74,74],Tu=ji[1]-ji[0],kd=ji[3]-ji[2],Au={isle:[-4,-4],desert:[47,-13],mount:[-6,-46],sea:[0,44]},s0={isle:[-6,-13],desert:[47,-28],mount:[-6,-63],sea:[2,66]},Bd=0,r0=new Uint8Array(dn*dn);function gM(){if(Bd)return;let i=Ei();for(let e=0;e<dn;e++)for(let t=0;t<dn;t++){let n=0;for(let s=1;s<Ms*2;s+=3)for(let r=1;r<Ms*2;r+=3)n+=i.walk[(e*Ms*2+s)*Ze+t*Ms*2+r];n>5&&(r0[e*dn+t]=1,Bd++)}}function a0(i){gM();let e=new Uint8Array(dn*dn);return String(i||"").split("").forEach((t,n)=>{let s=parseInt(t,16)||0;for(let r=0;r<4;r++)s>>r&1&&n*4+r<dn*dn&&(e[n*4+r]=1)}),{on:e,look(t,n){let s=!1;for(let r=0;r<dn;r++)for(let a=0;a<dn;a++){let o=r*dn+a;!e[o]&&fM((a+.5)*Ms-Lt-t,(r+.5)*Ms-Lt-n)<11.5&&(e[o]=1,s=!0)}return s},text(){let t="";for(let n=0;n<dn*dn;n+=4)t+=(e[n]|e[n+1]<<1|e[n+2]<<2|e[n+3]<<3).toString(16);return t},share(){let t=0;for(let n=0;n<dn*dn;n++)r0[n]&&e[n]&&t++;return mM(t/Bd*100)}}}var xM=([i,e])=>[(i-ji[0])/Tu*100,(e-ji[2])/kd*100],o0=xM,l0=Tu/kd,Od=null;function _M(){if(Od)return Od;let i=Ei(),e=Rd(),t=document.createElement("canvas"),n=Tu*2,s=kd*2;t.width=n,t.height=s;let r=t.getContext("2d"),a=r.createImageData(n,s),o=a.data,l=(ji[0]+Lt)*2,c=(ji[2]+Lt)*2,u=f=>(f/=255,(f<=.0031308?f*12.92:1.055*f**(1/2.4)-.055)*255),h=Uint8Array.from({length:256},(f,d)=>u(d));for(let f=0;f<s;f++)for(let d=0;d<n;d++){let p=(f+c)*Ze+d+l,_=i.H[p],m=(f*n+d)*4,g=e.M[p*4]/255,y=e.M[p*4+1]/255,T=e.M[p*4+2]/255,M=1+(e.No[p*3]*-.55+e.No[p*3+2]*-.35)*.9;for(let A=0;A<3;A++){let S=h[e.S[p*3+A]];if(S+=(h[e.G[p*3+A]]-S)*g,S+=(h[e.R[p*3+A]]-S)*y*.8,S+=([244,250,255][A]-S)*T,S*=M,_<an){let x=i0(1,.45+(an-_)/9),v=[[120,220,222],[28,122,178]],w=v[0][A]+(v[1][A]-v[0][A])*i0(1,(an-_)/8);S+=(w*(.92+.08*M)-S)*x}else _<.05&&(S=252);o[m+A]=S}o[m+3]=255}return r.putImageData(a,0,0),Od=t}function c0(i,e){let t=_M(),n=3,s=i.width=t.width*n/1.5|0,r=i.height=t.height*n/1.5|0,a=i.getContext("2d"),o=s/Tu;a.imageSmoothingQuality="high",a.drawImage(t,0,0,s,r);let l=(p,_)=>[(p-ji[0])*o,(_-ji[2])*o],c=(p,_)=>{let m=Math.sin(p*127.1+_*311.7)*43758.5;return m-pM(m)},u=[];for(let p=0;p<dn;p++)for(let _=0;_<dn;_++)if(!e.on[p*dn+_])for(let m=0;m<3;m++)u.push([...l((_+c(_,p+m*7))*Ms-Lt,(p+c(p+40,_+m*5))*Ms-Lt),(5.4+2.6*c(_+m,p))*o]);let h=(p,_,m,g)=>{p.beginPath(),u.forEach(([y,T,M])=>{p.moveTo(y+_+M*g,T+m),p.arc(y+_,T+m,M*g,0,7)})},f=document.createElement("canvas");f.width=s,f.height=r;let d=f.getContext("2d");h(d,0,0,1),d.fill(),d.globalCompositeOperation="source-in",d.drawImage(t,0,0,s,r),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(214,232,242,.74)",d.fillRect(0,0,s,r),a.fillStyle="rgba(30,90,120,.35)",h(a,0,.9*o,1.02),a.fill(),a.drawImage(f,0,0),u.forEach(([p,_,m],g)=>{g%11||[[0,.5,"#b9d5e4"],[0,0,"#ffffff"]].forEach(([,y,T])=>{a.fillStyle=T,a.beginPath(),[[-.62,.1,.34],[0,-.12,.5],[.62,.08,.36]].forEach(([M,A,S])=>{a.moveTo(p+(M+S)*m,_+(A+y*.2)*m),a.arc(p+M*m,_+(A+y*.2)*m,S*m,0,7)}),a.fill()})})}var ga=[523,587,659,784,1047],Oo=["meti","tito","nahla","lumo"],Bo={lumo:"shell",tito:"jar",nahla:"bloom",meti:"star"},u0={lumo:["#ff8fb1","#ffb14a","#b58cff"],tito:["#d9793f","#d9793f","#d9793f"],nahla:["#c05be0","#c05be0","#c05be0"],meti:["#ff7d4d","#ffcf3f","#ff6fa0"]},vM={id:{title:"Dunia Metiq",pick:"Kamu mau jadi siapa?",go:"Berangkat",cont:"Lanjutkan",next:"Lanjut",check:"Periksa",again:"Main lagi",other:"Jadi tokoh lain",free:"Jelajahi dunia",home:"Ke halaman Main",close:"Tutup",exit:"Keluar",sound:"Suara",map:"Peta",hear:"Dengarkan soal",type:"Ketik jawaban",del:"Hapus",start:"Mulai",later:"Nanti dulu",yes:"Siap!",done:"Selesai",quest:{meti:"Mutiara yang Hilang",tito:"Mata Air yang Tidur",nahla:"Bunga di Puncak Gunung",lumo:"Mercusuar yang Padam"},region:{isle:"Pulau Lumo",desert:"Gurun Tito",mount:"Gunung Nahla",sea:"Laut Dalam Meti"},side:{isle:"di pulau tengah",desert:"di sebelah timur",mount:"di sebelah utara",sea:"di laut selatan"},gate:{meti:"gua mutiara",tito:"mata air",nahla:"puncak gunung",lumo:"mercusuar"},it:{shell:"Kerang",jar:"Guci air",bloom:"Bunga",star:"Bintang laut",gate:"Tugu kunci"},many:{shell:"3 kerang",jar:"3 guci air",bloom:"3 bunga",star:"3 bintang laut"},goal:{find:(i,e)=>`Cari ${i} ${e}`,meet:(i,e)=>`Temui ${i} di ${e}`,get:i=>`Kumpulkan ${i}`,back:i=>`Kembali ke ${i}`,gate:i=>`Pergi ke ${i}`,free:"Jelajahi dunia Metiq"},tip:"Ketuk tempat yang ingin dituju",tipFlat:"Pilih wilayah, lalu ketuk temanmu",fresh:"Tempat baru",need:i=>`Perlu 3 kunci. Kamu punya ${i}.`,intro:{meti:["Aku Meti. Mutiaraku terkunci di dalam gua, jadi laut dalam kehilangan cahayanya.","Tito, Nahla, dan Lumo masing-masing menyimpan satu kunci. Ayo temui mereka!"],tito:["Aku Tito. Mata air di gurunku berhenti mengalir.","Meti, Nahla, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"],nahla:["Aku Nahla. Bunga besar di puncak gunungku tidak mau mekar.","Meti, Tito, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"],lumo:["Aku Lumo. Mercusuarku padam, jadi perahu sulit mencari jalan pulang.","Meti, Tito, dan Nahla masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!"]},task:{lumo:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong carikan 3 kerang di pulauku, ya.`],tito:i=>[`Hai, ${i}! Kunci itu ada padaku. Tiga guci airku tertinggal di gurun. Tolong ambilkan, ya.`],nahla:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong petikkan 3 bunga di lereng gunung, ya.`],meti:i=>[`Hai, ${i}! Kunci itu ada padaku. Tolong carikan 3 bintang laut di dasar laut, ya.`]},each:i=>`Setiap benda punya satu soal dari bab ${i}. Ikuti panah kuning.`,left:(i,e)=>`Masih kurang ${i} ${e}. Ikuti panah kuning, ya.`,thanks:["Terima kasih! Ini kuncinya untukmu."],after:i=>`Terima kasih sudah membantu. Sekarang coba cari ${i}.`,afterAll:i=>`Kuncimu sudah lengkap. Pergilah ke ${i}!`,full:i=>["Tiga kunci sudah lengkap!",`Sekarang ayo ke ${i}.`],calm:["Senang bertemu kamu! Jelajahi dunia ini sesukamu."],helmet:"Aku pakai helm dulu supaya bisa berenang di bawah air!",walkSea:{meti:"Di dasar laut aku tetap berjalan dengan delapan lenganku!",lumo:"Aku melompat-lompat saja di dasar laut!"},ex:"Kunci pertama: lihat caraku",exNew:"Pelajaran baru: lihat caranya dulu",exBtn:"Aku mengerti",key2:"Kunci kedua: giliranmu",key3:"Kunci ketiga",ok:["Hebat!","Benar!","Pintar!","Mantap!"],no:"Belum tepat. Coba sekali lagi, ya.",near1:"Hampir! Selisihnya cuma 1. Hitung sekali lagi.",near2:"Hampir! Coba cek letak angka puluhan dan satuannya.",ans:"Jawabannya",how:"Begini caranya",saved:"Benda ini tetap untukmu. Lanjut, yuk!",opened:i=>`Terbuka juga di Belajar: ${i}`,openedCh:i=>`Bab baru terbuka di Belajar: ${i}`,gameT:i=>`Mainkan ${i}`,gameP:"Berapa pun poinmu, kunci ini akan terbuka.",gameEnd:i=>`Selesai! Kamu dapat ${i} poin.`,end:{meti:"Mutiaranya ketemu!",tito:"Mata airnya mengalir lagi!",nahla:"Bunganya mekar!",lumo:"Mercusuarnya menyala!"},gain:i=>`+${i} bintang`,noGain:"Bintang misi ini sudah pernah kamu dapat.",guest:"Masuk sebagai siswa agar bintang dan jawabanmu tersimpan.",trained:"Yang kamu latih",flat:"HP ini lebih lancar memakai peta datar. Misinya tetap sama.",count:(i,e)=>`${i} dari ${e}`,load:"Menyiapkan dunia",seen:i=>`${i}% sudah kamu jelajahi`,mapHelp:"Ketuk tempat yang sudah kamu temukan untuk pergi ke sana.",hidden:"Belum dijelajahi. Jalan ke sana dulu, ya.",you:"Kamu",unknown:"Belum dijelajahi"},en:{title:"World of Metiq",pick:"Who do you want to be?",go:"Set off",cont:"Continue",next:"Next",check:"Check",again:"Play again",other:"Be someone else",free:"Explore the world",home:"Back to Play",close:"Close",exit:"Leave",sound:"Sound",map:"Map",hear:"Listen to the question",type:"Type the answer",del:"Delete",start:"Start",later:"Not now",yes:"Ready!",done:"Done",quest:{meti:"The Lost Pearl",tito:"The Sleeping Spring",nahla:"The Mountaintop Flower",lumo:"The Dark Lighthouse"},region:{isle:"Lumo's Island",desert:"Tito's Desert",mount:"Nahla's Mountain",sea:"Meti's Deep Sea"},side:{isle:"on the middle island",desert:"in the east",mount:"in the north",sea:"in the southern sea"},gate:{meti:"the pearl cave",tito:"the spring",nahla:"the mountaintop",lumo:"the lighthouse"},it:{shell:"Shell",jar:"Water jar",bloom:"Flower",star:"Starfish",gate:"Key stone"},many:{shell:"3 shells",jar:"3 water jars",bloom:"3 flowers",star:"3 starfish"},goal:{find:(i,e)=>`Look for ${i} ${e}`,meet:(i,e)=>`Meet ${i} at ${e}`,get:i=>`Collect ${i}`,back:i=>`Go back to ${i}`,gate:i=>`Go to ${i}`,free:"Explore the world of Metiq"},tip:"Tap where you want to go",tipFlat:"Choose a place, then tap your friend",fresh:"New place",need:i=>`You need 3 keys. You have ${i}.`,intro:{meti:["I'm Meti. My pearl is locked in a cave, so the deep sea has lost its light.","Tito, Nahla and Lumo each keep one key. Let's go and meet them!"],tito:["I'm Tito. The spring in my desert has stopped flowing.","Meti, Nahla and Lumo each keep one key to its stone. Let's go and meet them!"],nahla:["I'm Nahla. The big flower on my mountaintop will not open.","Meti, Tito and Lumo each keep one key to its stone. Let's go and meet them!"],lumo:["I'm Lumo. My lighthouse has gone dark, so boats can't find their way home.","Meti, Tito and Nahla each keep one key to its stone. Let's go and meet them!"]},task:{lumo:i=>[`Hi, ${i}! I have the key. Please find 3 shells on my island.`],tito:i=>[`Hi, ${i}! I have the key. I left three water jars in the desert. Please bring them.`],nahla:i=>[`Hi, ${i}! I have the key. Please pick 3 flowers on the mountainside.`],meti:i=>[`Hi, ${i}! I have the key. Please find 3 starfish on the sea floor.`]},each:i=>`Each one has a question from the chapter ${i}. Follow the yellow arrow.`,left:(i,e)=>`Still to find: ${i} (${e}). Follow the yellow arrow.`,thanks:["Thank you! Here is the key."],after:i=>`Thanks for helping me. Now go and look for ${i}.`,afterAll:i=>`You have all the keys. Go to ${i}!`,full:i=>["We have all three keys!",`Now let's go to ${i}.`],calm:["Nice to see you! Explore this world as you like."],helmet:"I'll put on my helmet so I can swim under water!",walkSea:{meti:"On the sea floor I still walk with my eight arms!",lumo:"I'll just hop along the sea floor!"},ex:"First lock: watch how I do it",exNew:"Something new: see how it works first",exBtn:"I understand",key2:"Second lock: your turn",key3:"Third lock",ok:["Great!","Correct!","Clever!","Well done!"],no:"Not quite. Try once more.",near1:"So close! You are off by just 1. Count again.",near2:"So close! Check the tens and the ones.",ans:"The answer is",how:"Here is how",saved:"This one is still yours. Let's go on!",opened:i=>`Also unlocked in Learn: ${i}`,openedCh:i=>`New chapter unlocked in Learn: ${i}`,gameT:i=>`Play ${i}`,gameP:"Whatever your score, this lock will open.",gameEnd:i=>`Done! You got ${i} points.`,end:{meti:"You found the pearl!",tito:"The spring is flowing again!",nahla:"The flower is open!",lumo:"The lighthouse is shining!"},gain:i=>`+${i} stars`,noGain:"You already earned the stars for this quest.",guest:"Sign in as a student to save your stars and answers.",trained:"What you practised",flat:"This device runs better with the flat map. The quest is the same.",count:(i,e)=>`${i} of ${e}`,load:"Getting the world ready",seen:i=>`You have explored ${i}%`,mapHelp:"Tap a place you have found to go there.",hidden:"Not explored yet. Walk there first.",you:"You",unknown:"Not explored yet"}},ko='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',yM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',MM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="2.2"/></svg>',Qi=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function SM(i,e){let t=vM[e.en?"en":"id"],n="metiq_adv_"+(e.kid?e.kid.id:"tamu"),s="metiq_adv_datar",a=(()=>{try{let q=JSON.parse(localStorage.getItem(n));if(q&&q.v===2&&q.q&&Array.isArray(q.found))return q}catch{}return{v:2,who:null,q:{},seen:"",found:[],pos:null,said:{}}})(),o=()=>{try{localStorage.setItem(n,JSON.stringify(a))}catch{}},l=()=>({ask:[],got:[],key:[],lock:0,done:0,free:!1}),c=(q=a.who)=>{let P=a.q[q];return P&&Array.isArray(P.key)&&Array.isArray(P.got)&&Array.isArray(P.ask)?P:a.q[q]=l()},u=!1,h=null,f=null,d=null,p=!1,_={},m="meti",g=null,y=0,T=[],M=new Map,A=new Set,S=(q,P)=>{let we=setTimeout(()=>{A.delete(we),u||P()},q);A.add(we)},x=q=>new Promise(P=>S(q,P));i.innerHTML=`<div class="adv"><div class="adv-stage"></div><header class="adv-hud" hidden><button type="button" class="adv-ic" data-adv="exit" aria-label="${t.exit}">${ko}</button><button type="button" class="adv-goal" data-adv="map"><b></b><span class="adv-dots" aria-hidden="true"></span></button><span class="adv-pair"><button type="button" class="adv-ic" data-adv="map" aria-label="${t.map}">${MM}</button><button type="button" class="adv-ic" data-adv="sound" aria-label="${t.sound}" aria-pressed="${e.soundOn()}">${e.soundOn()?"\u{1F514}":"\u{1F515}"}</button></span></header><div class="adv-num" aria-hidden="true"></div><div class="adv-new" aria-hidden="true"><small></small><b></b></div><div class="adv-tip" hidden></div><p class="adv-live" role="status"></p><div class="adv-load" hidden>${t.load}\u2026</div><div class="adv-over" hidden></div></div>`;let v=q=>i.querySelector(q),w=v(".adv-over"),b=v(".adv-hud"),L=v(".adv-tip"),F=v(".adv-live");function D(q,P,we,ve=.14,fe="sine"){if(!e.soundOn())return;let ae=window.AudioContext||window.webkitAudioContext;if(ae)try{d=d||new ae,d.state==="suspended"&&d.resume();let Ne=d.currentTime+P,Ae=d.createOscillator(),Fe=d.createGain();Ae.type=fe,Ae.frequency.value=q,Fe.gain.setValueAtTime(1e-4,Ne),Fe.gain.exponentialRampToValueAtTime(ve,Ne+.015),Fe.gain.exponentialRampToValueAtTime(1e-4,Ne+we),Ae.connect(Fe).connect(d.destination),Ae.start(Ne),Ae.stop(Ne+we+.05)}catch{}}function k(q,P){p=!0,h&&h.pause(!0),w.className="adv-over "+(P||""),w.innerHTML=q,w.hidden=!1,b.inert=!0;let we=w.querySelector("[data-focus]");return we&&we.focus({preventScroll:!0}),w}function H(){w.hidden=!0,w.innerHTML="",b.inert=!1,p=!1,e.quiet(!1),h&&h.pause(!1)}let Y=(q,P,we=t.next)=>new Promise(ve=>{m=P;let fe=0,ae=()=>{let Ne=fe===q.length-1;k(`<div class="adv-talk"><div class="adv-face">${e.svg(P,fe?"happy":"hello",104)}</div><div class="adv-bub"><b>${e.name(P)}</b><p>${Qi(q[fe])}</p><button type="button" class="mq-btn" data-focus>${Ne?we:t.next}</button></div></div>`,"low"),e.say(P,q[fe]),w.querySelector(".mq-btn").onclick=()=>{u||(fe++,fe<q.length?ae():(H(),ve()))}};ae()}),V=async(q,P,we)=>{let ve=_[q]||(_[q]=e.next(we,_.skill));return _.skill=null,M.set(ve.sk.id,ve.sk.name),ve.fresh&&(ve.fresh=!1,await Q(t.exNew,e.next(we,ve.sk)),u)?!1:new Promise(fe=>{let{q:ae}=ve,Ne=ae.type==="choice",Ae=!Ne&&/^\d+$/.test(String(ae.answer).replace(/[.\s]/g,"")),Fe="",I=ve.tries||0,E=Date.now();e.quiet(!0);let X=Ne?ve.opts||(ve.opts=[...new Set([ae.answer,...ae.options].map(String))].sort(()=>Math.random()-.5)):[];k(`<div class="adv-q" role="dialog" aria-label="${Qi(P)}"><div class="adv-qh"><b>${Qi(P)}</b><button type="button" class="adv-ic sm" data-x aria-label="${t.later}">${ko}</button></div>
      <div class="adv-qb"><div class="adv-say">${e.svg(m,"ask",72)}<div class="mq-bubble"><button type="button" class="mq-spk" data-spk aria-label="${t.hear}">${yM}</button><span>${ae.text}</span></div></div>${ae.vis?`<div class="mq-vis">${ae.vis}</div>`:""}
      ${Ne?`<div class="mq-opts ${X.every(ne=>ne.replace(/<[^>]+>/g,"").length<=4)?"short":""}">${X.map((ne,Ce)=>`<button type="button" class="mq-opt" data-o="${Ce}" ${ve.out===ne?"disabled":""}>${ne}</button>`).join("")}</div>`:`<div class="mq-ans">${ae.unit?`<span class="u">${ae.unit}</span>`:""}${Ae?'<output class="mq-disp" aria-live="polite"></output>':`<input class="mq-disp mq-entry" type="text" autocomplete="off" spellcheck="false" aria-label="${t.type}">`}</div>`}<div class="adv-fb" role="status"></div></div>
      <div class="adv-qf">${Ne?"":`${ae.keys?`<div class="mq-keys extra">${ae.keys.map(ne=>`<button type="button" class="mq-key" data-k="${ne}">${ne}</button>`).join("")}</div>`:""}${Ae?`<div class="mq-keys">${[1,2,3,4,5,6,7,8,9].map(ne=>`<button type="button" class="mq-key" data-k="${ne}">${ne}</button>`).join("")}<button type="button" class="mq-key del" data-k="del" aria-label="${t.del}">\u232B</button><button type="button" class="mq-key" data-k="0">0</button><span></span></div>`:""}`}<button type="button" class="mq-btn" data-go disabled>${t.check}</button></div></div>`,"sheet");let pe=w.querySelector("[data-go]"),he=w.querySelector(".adv-fb"),Te=w.querySelector(".mq-disp"),Re=w.querySelector(".adv-qb"),ce=w.querySelector(".adv-say"),le=!1,Ee=ne=>{Fe=ne,Te&&(Ae?Te.textContent=ne:Te.value!==ne&&(Te.value=ne),Te.classList.toggle("has",ne!=="")),pe.disabled=ne===""},Xe=ne=>{H(),ne&&delete _[q],fe(ne)},U=ne=>{let Ce=ce.querySelector("svg");Ce&&(Ce.outerHTML=e.svg(m,ne,72))},oe=(ne,Ce,Le)=>{Le&&Le.opened&&(T.push(Le.opened),Ce+=`<p class="adv-open">\u{1F513} ${Qi(Le.opened.chapter?t.openedCh(Le.opened.chapter):t.opened(Le.opened.skill))}</p>`),le=!0,w.querySelectorAll(".mq-opt,.mq-key").forEach(Se=>{Se.disabled=!0}),w.querySelectorAll(".mq-keys").forEach(Se=>Se.remove()),Te&&Te.setAttribute("readonly",""),w.querySelector("[data-x]").hidden=!0,he.className="adv-fb "+ne,he.innerHTML=Ce,pe.disabled=!1,pe.textContent=t.next,pe.onclick=()=>Xe(!0),pe.focus({preventScroll:!0}),Re.scrollTo({top:Re.scrollHeight,behavior:"smooth"})},Me=()=>{if(le||Fe==="")return;let ne=e.answer(ve.sk,ae,Fe,Date.now()-E,I===0);I++,ve.tries=I,E=Date.now();let Ce=X.indexOf(String(ae.answer));if(ne.ok)return Ne&&w.querySelector(`[data-o="${Ce}"]`).classList.add("right"),e.sfx.correct(),U("cheer"),oe("ok",`<b>${t.ok[Math.floor(Math.random()*4)]}</b>`,ne);if(e.sfx.wrong(),U("think"),I<2){ve.out=Ne?Fe:null;let Le=w.querySelector(".mq-opt.sel");Le&&(Le.classList.remove("sel"),Le.classList.add("wrong"),Le.disabled=!0),Ee(""),he.className="adv-fb try",he.innerHTML=`<b>${ne.tag==="meleset-satu"?t.near1:ne.tag==="tertukar-digit"?t.near2:t.no}</b>`,Re.scrollTo({top:Re.scrollHeight,behavior:"smooth"});return}if(Ne){let Le=w.querySelector(".mq-opt.sel");Le&&Le.classList.replace("sel","wrong"),w.querySelector(`[data-o="${Ce}"]`).classList.add("right")}oe("show",`<p>${t.ans} <b class="big">${ae.answer}</b></p><p><b>${t.how}</b></p><div class="explain">${ae.explain||""}</div><p>${t.saved}</p>`)};if(pe.onclick=Me,w.querySelector("[data-x]").onclick=()=>Xe(!1),w.querySelector("[data-spk]").onclick=()=>e.speak(ae),w.querySelectorAll(".mq-opt").forEach(ne=>{ne.onclick=()=>{w.querySelectorAll(".mq-opt").forEach(Ce=>Ce.classList.toggle("sel",Ce===ne)),Ee(X[+ne.dataset.o])}}),w.querySelectorAll(".mq-key").forEach(ne=>{ne.onclick=()=>{let Ce=ne.dataset.k;Ee(Ce==="del"?Fe.slice(0,-1):Fe.length<12?Fe+Ce:Fe)}}),Te&&!Ae&&(Te.oninput=()=>{Fe=Te.value,pe.disabled=Fe.trim()===""},Te.onkeydown=ne=>{ne.key==="Enter"&&!le&&Me()}),w.onkeydown=ne=>{if(!(le||!Ae)){if(/^\d$/.test(ne.key))Ee(Fe.length<12?Fe+ne.key:Fe);else if(ne.key==="Backspace")Ee(Fe.slice(0,-1));else if(ne.key==="Enter"&&!ne.target.closest("button"))Me();else return;ne.preventDefault()}},Ae){let ne=w.querySelector(".adv-q");ne.tabIndex=-1,ne.focus({preventScroll:!0})}})},Q=(q,P)=>new Promise(we=>{let{q:ve}=P;e.quiet(!0),k(`<div class="adv-q" role="dialog" aria-label="${Qi(q)}"><div class="adv-qh"><b>${Qi(q)}</b></div><div class="adv-qb"><div class="adv-say">${e.svg(m,"happy",72)}<div class="mq-bubble"><span>${ve.text}</span></div></div>${ve.vis?`<div class="mq-vis">${ve.vis}</div>`:""}<div class="adv-fb show"><p>${t.ans} <b class="big">${ve.answer}</b></p><p><b>${t.how}</b></p><div class="explain">${ve.explain||""}</div></div></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus>${t.exBtn}</button></div></div>`,"sheet"),w.querySelector(".mq-btn").onclick=()=>{H(),we()}}),J=()=>new Promise(q=>{let P=e.game;e.quiet(!0),k(`<div class="adv-q" role="dialog" aria-label="${Qi(P.name)}"><div class="adv-qh"><b>${Qi(t.gameT(P.name))}</b><button type="button" class="adv-ic sm" data-x aria-label="${t.later}">${ko}</button></div><div class="adv-qb"><div class="adv-gart">${P.art}</div><div class="mq-ghow">${P.how}</div><p class="adv-note">${t.gameP}</p></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus data-go>${t.start}</button></div></div>`,"sheet");let we=()=>{f&&(f(),f=null),H(),q(!1)};w.querySelector("[data-x]").onclick=we,w.querySelector("[data-go]").onclick=()=>{let ve=w.querySelector(".adv-qb"),fe=w.querySelector(".adv-qf");fe.hidden=!0,ve.className="adv-qb mq-gplay adv-game",ve.innerHTML="",f=P.play(ve,ae=>{if(f=null,u)return;ve.className="adv-qb",ve.innerHTML=`<div class="adv-mid">${e.svg(m,"cheer",130)}<h2>${t.gameEnd(ae)}</h2></div>`,fe.hidden=!1,fe.innerHTML=`<button type="button" class="mq-btn">${t.next}</button>`,w.querySelector("[data-x]").hidden=!0;let Ne=fe.firstChild;Ne.onclick=()=>{H(),q(!0)},Ne.focus({preventScroll:!0})})}}),re=()=>Oo.filter(q=>q!==a.who),ye=(q,P)=>q+P,ge=q=>[0,1,2].filter(P=>!c().got.includes(ye(q,P))),Je=q=>{let P=c();return P.free||P.key.includes(q)?"done":P.ask.includes(q)?ge(q).length?"busy":"ready":"new"},se={new:"!",busy:"\u2026",ready:"?",done:"\u2665"},Ue=q=>ge(q).map(P=>({id:ye(q,P),kind:Bo[q],n:P,region:hi[q],color:u0[q][P],at:ut.things[q][P]})),Ve=()=>({id:"gate",kind:"gate",n:0,region:hi[a.who],at:ut.gate[a.who]}),G=(q,P)=>{let we=h&&h.me?h.me.pos:{x:0,z:0};return q.map(ve=>[ve,Math.hypot(P(ve)[0]-we.x,P(ve)[1]-we.z)]).sort((ve,fe)=>ve[1]-fe[1])[0][0]};function xe(){let q=c(),P=re(),we=Ae=>P.filter(Fe=>Je(Fe)===Ae),ve=Ae=>ut.npc[Ae],fe,ae=null,Ne;if(q.free)fe=t.goal.free;else if(we("ready").length){let Ae=G(we("ready"),ve);fe=t.goal.back(e.name(Ae)),ae=ve(Ae)}else if(we("busy").length){let Ae=G(we("busy"),ve),Fe=Ue(Ae),I=G(Fe,E=>E.at);fe=t.goal.get(t.many[Bo[Ae]]),ae=I.at,Ne=[0,1,2].map(E=>`<i class="${Bo[Ae]} ${q.got.includes(ye(Ae,E))?"on":""}" style="--c:${u0[Ae][E]}"></i>`).join("")}else if(we("new").length){let Ae=G(we("new"),ve),Fe=hi[Ae];fe=a.found.includes(Fe)?t.goal.meet(e.name(Ae),t.region[Fe]):t.goal.find(e.name(Ae),t.side[Fe]),ae=ve(Ae)}else fe=t.goal.gate(t.gate[a.who]),ae=ut.gate[a.who];v(".adv-goal b").textContent=fe,v(".adv-dots").innerHTML=Ne||(q.free?"":[0,1,2].map(Ae=>`<u class="${Ae<q.key.length?"on":""}">\u{1F5DD}\uFE0F</u>`).join("")),F.textContent=fe,h.aim(ae),P.forEach(Ae=>{let Fe=Je(Ae);h.mark(Ae,se[Fe],Fe==="new"||Fe==="ready")})}function We(q){let P=v(".adv-num");P.textContent=q,P.classList.remove("go"),P.offsetWidth,P.classList.add("go")}function ht(q){L.textContent=q,L.hidden=!1;let P=()=>{L.hidden=!0,i.removeEventListener("pointerdown",P)};S(60,()=>i.addEventListener("pointerdown",P))}async function Be(q){let P=c(),we=Je(q),ve=e.name(a.who),fe=Bo[q];if(we==="new"){if(await Y([...t.task[q](ve),t.each(e.chapter(q))],q,t.yes),u)return;P.ask.push(q),o(),Ue(q).forEach(Ne=>h.add(Ne)),[523,784].forEach((Ne,Ae)=>D(Ne,Ae*.1,.3)),xe();return}if(we==="busy"){let Ne=ge(q).length;await Y([t.left(Ne,t.it[fe].toLowerCase())],q);return}if(we==="ready"){if(await Y(t.thanks,q),u)return;P.key.push(q),o(),h.cheer(),ga.slice(0,4).forEach((Ne,Ae)=>D(Ne,Ae*.1,.4)),We("\u{1F5DD}\uFE0F"),xe(),P.key.length===3&&(p=!0,await x(1300),u||await Y(t.full(t.gate[a.who]),a.who));return}if(P.free){await Y(t.calm,q);return}let ae=re().filter(Ne=>Je(Ne)!=="done");await Y([ae.length?t.after(e.name(G(ae,Ne=>ut.npc[Ne]))):t.afterAll(t.gate[a.who])],q)}async function je(){let q=c(),P=a.who;if(q.free)return;if(q.key.length<3){ht(t.need(q.key.length));return}let we=fe=>{q.lock=fe,o(),h.lit(P,fe),D(ga[fe],0,.45)};if(m=G(re(),fe=>ut.npc[fe]),q.lock<1){let fe=_.ex||(_.ex=e.next(P));if(_.skill=fe.sk,await Q(t.ex,fe),u||(delete _.ex,we(1),p=!0,await x(600),u))return;p=!1}if(q.lock<2){if(!await V("lock",t.key2,P)||u||(we(2),p=!0,await x(600),u))return;p=!1}if(q.lock<3){if(!await J()||u)return;we(3)}p=!0,h.pause(!0),b.hidden=!0;let ve=e.finish(P);q.done++,q.free=!0,_={},o(),await x(500),!u&&(ga.forEach((fe,ae)=>D(fe,ae*.13,.5)),h.wake(P,()=>{u||(ga.forEach((fe,ae)=>D(fe*1.5,ae*.1,.4,.08)),S(2600,()=>ee(ve)))}))}async function dt(q){if(p||u)return;if(q==="gate")return je();if(Oo.includes(q))return Be(q);let P=Oo.find(ve=>q.startsWith(ve));if(!P||c().got.includes(q)||(m=P,!await V(q,t.it[Bo[P]],P)||u))return;c().got.push(q),o();let we=3-ge(P).length;h.collect(q),D(ga[we-1],0,.35),D(ga[we-1]*1.5,.09,.4,.09),We(we),F.textContent=t.count(we,3),xe()}function ee(q){let P=a.who,we=[...M.values()].slice(0,5);k(`<div class="adv-end" role="dialog" aria-label="${t.end[P]}"><h1>${t.end[P]}</h1>${q.gain?`<div class="adv-stars" aria-hidden="true">${"<i></i>".repeat(3)}</div><p><b>${t.gain(q.gain)}</b></p>`:`<p class="adv-note">${e.kid?t.noGain:t.guest}</p>`}${we.length?`<div class="adv-did"><b>${t.trained}</b><ul>${we.map(ve=>`<li>${Qi(ve)}</li>`).join("")}</ul>${T.map(ve=>`<p class="adv-open">\u{1F513} ${Qi(ve.chapter?t.openedCh(ve.chapter):t.opened(ve.skill))}</p>`).join("")}</div>`:""}<button type="button" class="mq-btn" data-focus data-o>${t.other}</button><button type="button" class="mq-btn ghost" data-f>${t.free}</button><button type="button" class="adv-link" data-h>${t.home}</button></div>`,"low"),T=[],M=new Map,w.querySelector("[data-h]").onclick=e.exit,w.querySelector("[data-o]").onclick=()=>{h.destroy(),h=null,mt()},w.querySelector("[data-f]").onclick=()=>{H(),h.wide(),b.hidden=!1,xe()}}function Ie(q,P,we){if(u)return;let ve=g.look(q,P);a.pos=[q,P],a.at=we;let fe=Date.now();(ve||fe-y>4e3)&&(y=fe,a.seen=g.text(),o()),!a.found.includes(we)&&(h.kind==="flat"||Math.hypot(Au[we][0]-q,Au[we][1]-P)<27)&&(a.found.push(we),o(),_e(t.fresh,t.region[we]),[392,523,659].forEach((ae,Ne)=>D(ae,Ne*.12,.4,.1)),xe()),h.kind==="3d"&&we==="sea"&&h.me.wet>.6&&!a.said[a.who]&&(a.said[a.who]=1,o(),ht(t.walkSea[a.who]||t.helmet),t.walkSea[a.who]||(D(300,0,.12,.12,"square"),D(900,.12,.3,.06)))}function _e(q,P){let we=v(".adv-new");we.firstChild.textContent=q,we.lastChild.textContent=P,we.classList.remove("go"),we.offsetWidth,we.classList.add("go"),F.textContent=`${q}: ${P}`}function ke(){if(p||!h)return;a.seen=g.text(),o();let q=([Ne,Ae])=>{let[Fe,I]=o0([Ne,Ae]);return`left:${Fe.toFixed(1)}%;top:${I.toFixed(1)}%`},P=re(),we=h.me.pos,ve=c(),fe=Ne=>a.found.includes(Ne),ae=P.filter(Ne=>Je(Ne)==="busy"&&fe(hi[Ne])).flatMap(Ue);k(`<div class="adv-map" role="dialog" aria-label="${t.map}"><div class="adv-qh"><b>${t.title}</b><button type="button" class="adv-ic sm" data-x data-focus aria-label="${t.close}">${ko}</button></div><div class="adv-mw" style="aspect-ratio:${l0.toFixed(3)}"><canvas></canvas>
      ${Co.map(Ne=>`<button type="button" class="adv-reg ${fe(Ne)?"":"no"}" data-r="${Ne}" style="${q(fe(Ne)?s0[Ne]:Au[Ne])}" ${fe(Ne)?"":`aria-label="${t.unknown}"`}>${fe(Ne)?t.region[Ne]:"?"}</button>`).join("")}
      ${P.filter(Ne=>fe(hi[Ne])).map(Ne=>`<span class="adv-pin" style="${q(ut.npc[Ne])}">${e.svg(Ne,"happy",38)}<i class="${Je(Ne)}">${se[Je(Ne)]}</i></span>`).join("")}${ae.map(Ne=>`<span class="adv-dot" style="${q(Ne.at)};--c:${Ne.color}"></span>`).join("")}${fe(hi[a.who])&&!ve.free?`<span class="adv-dot key" style="${q(ut.gate[a.who])}">\u{1F512}</span>`:""}
      <span class="adv-pin me" style="${q([we.x,we.z])}">${e.svg(a.who,"happy",46)}<b>${t.you}</b></span></div><p class="adv-mp"><b>${t.seen(g.share())}</b><span>${t.mapHelp}</span></p></div>`,"sheet mid"),c0(w.querySelector("canvas"),g),w.querySelector("[data-x]").onclick=H,w.querySelectorAll("[data-r]").forEach(Ne=>{Ne.onclick=()=>{let Ae=Ne.dataset.r;if(!fe(Ae))return e.toast(t.hidden);let Fe=Ae===hi[a.who]?ut.gate[a.who]:ut.npc[fu[Ae]],[I,E]=Fe;H(),h.travel(I,E+3.6>72?E:E+3.6,Ae),D(392,0,.2,.1),D(587,.12,.3,.1),xe()}}),w.onkeydown=Ne=>{Ne.key==="Escape"&&H()}}let Pe=()=>{h=n0(v(".adv-stage"),{asset:e.asset,svg:e.svg,name:e.name,label:q=>t.it[q.kind]||"",region:q=>t.region[q]})};function at(){let q=e.flat;try{q=q||localStorage.getItem(s)==="1"}catch{}let P=we=>{if(u||!h||h.kind==="flat")return;if(we)try{localStorage.setItem(s,"1")}catch{}let ve=p;h.destroy(),Pe(),Ke(),h.pause(ve),e.toast(t.flat)};if(q)return Pe();try{h=t0(v(".adv-stage"),{who:a.who,tone:D,low:e.low,force:e.level,onSlow:()=>P(!0),onLost:()=>P(!1)})}catch(we){console.error(we),v(".adv-stage").innerHTML="",Pe(),e.toast(t.flat)}}function Ke(){let q=c(),P=re().filter(fe=>Je(fe)==="busy").flatMap(Ue);q.free||P.push(Ve());let we={},ve={};Oo.forEach(fe=>{we[fe]=(a.q[fe]||{}).done>0&&(fe!==a.who||q.free),ve[fe]=we[fe]?3:fe===a.who?q.lock:0}),h.enter({pos:a.pos||ut.start,region:a.at,hero:a.who,list:P,npcs:re().map(fe=>({id:fe,at:ut.npc[fe],sign:se[Je(fe)],auto:!1})),touch:dt,moved:Ie,done:we,lit:ve}),b.hidden=!1,xe()}function xt(){let q=v(".adv-load");H(),p=!0,q.hidden=!1,_={},S(80,async()=>{Ei(),g||(g=a0(a.seen)),a.pos&&Gs(...a.pos)!==a.at&&a.at&&(a.pos=null),h||at();try{Ke()}catch(ve){if(h.kind==="flat")throw ve;console.error(ve),h.destroy(),v(".adv-stage").innerHTML="",Pe(),e.toast(t.flat),Ke()}h.pause(!0),q.hidden=!0;let P=c(),we=!P.ask.length&&!P.free;we?await Y(t.intro[a.who],a.who,t.start):H(),!u&&(we&&ht(h.kind==="flat"?t.tipFlat:t.tip),xe())})}function mt(){let q=a.who||"meti",P=fe=>{let ae=a.q[fe];return ae?ae.free?`\u2714 ${t.done}`:ae.key.length||ae.ask.length?`\u{1F5DD}\uFE0F ${ae.key.length}/3`:"":""};k(`<div class="adv-pick"><button type="button" class="adv-ic sm" data-adv="exit" aria-label="${t.exit}">${ko}</button><small>${t.title} \xB7 ${e.grade}</small><h1 id="advpick">${t.pick}</h1><div class="adv-who" role="radiogroup" aria-labelledby="advpick">${Oo.map(fe=>`<button type="button" role="radio" data-w="${fe}">${e.svg(fe,"happy",92)}<b>${e.name(fe)}</b><span>${t.quest[fe]}</span><em>${P(fe)}</em></button>`).join("")}</div><button type="button" class="mq-btn" data-go></button></div>`,"full");let we=w.querySelector("[data-go]"),ve=()=>{w.querySelectorAll("[data-w]").forEach(ae=>ae.setAttribute("aria-checked",ae.dataset.w===q));let fe=a.q[q];we.textContent=fe&&fe.free?t.again:fe&&(fe.ask.length||fe.key.length)?t.cont:t.go};ve(),w.querySelectorAll("[data-w]").forEach(fe=>{fe.onclick=()=>{q=fe.dataset.w,ve(),D(660,0,.15,.08)}}),we.onclick=()=>{a.who!==q&&(a.pos=null),a.who=q;let fe=c();fe.free&&(a.q[q]={...l(),done:fe.done}),o(),xt()}}return i.addEventListener("click",q=>{let P=q.target.closest("[data-adv]");if(P)if(P.dataset.adv==="exit")e.exit();else if(P.dataset.adv==="map")ke();else{let we=e.toggleSound();P.textContent=we?"\u{1F514}":"\u{1F515}",P.setAttribute("aria-pressed",we)}}),mt(),e.debug&&(window.ADV={G:a,Q:c,L:t,D:e,SPOT:ut,state:Je,map:ke,get seen(){return g},get stage(){return h},get busy(){return p},get held(){return _},touch:dt,ask:V}),()=>{u=!0,g&&(a.seen=g.text(),o()),A.forEach(clearTimeout),f&&f(),h&&h.destroy(),d&&d.close().catch(()=>{}),i.innerHTML=""}}window.METIQ_PETUALANGAN={mount:SM};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
