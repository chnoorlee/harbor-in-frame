(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,ee=35840,L=35841,te=35842,ne=35843,R=36196,re=37492,ie=37496,z=37488,ae=37489,oe=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,B=2301,Ae=2302,je=2303,Me=2400,V=2401,Ne=2402,Pe=3200,Fe=`srgb`,Ie=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,H(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ot(e,t,n){return e===t?0:(n-e)/(t-e)}function st(e,t,n){return(1-n)*e+n*t}function ct(e,t,n,r){return st(e,t,1-Math.exp(-n*r))}function lt(e,t=1){return t-Math.abs(it(e,t*2)-t)}function ut(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pt(e,t){return e+Math.random()*(t-e)}function mt(e){return e*(.5-Math.random())}function ht(e){e!==void 0&&(et=e);let t=et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gt(e){return e*tt}function _t(e){return e*nt}function vt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function yt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function St(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ct(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wt(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:W,euclideanModulo:it,mapLinear:at,inverseLerp:ot,lerp:st,damp:ct,pingpong:lt,smoothstep:ut,smootherstep:dt,randInt:ft,randFloat:pt,randFloatSpread:mt,seededRandom:ht,degToRad:gt,radToDeg:_t,isPowerOfTwo:vt,ceilPowerOfTwo:yt,floorPowerOfTwo:bt,setQuaternionFromProperEuler:xt,normalize:wt,denormalize:Ct},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Et.copy(this).projectOnVector(e),this.sub(Et)}reflect(e){return this.sub(Et.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Et=new q,Dt=new Tt,Ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(kt.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(kt.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(kt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kt=new Ot,At=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jt=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mt(){let e={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Pt(e.r),e.g=Pt(e.g),e.b=Pt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var Nt=Mt();function Pt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ft(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var It,Lt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{It===void 0&&(It=We(`canvas`)),It.width=e.width,It.height=e.height;let t=It.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=It}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Pt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Pt(t[e]/255)*255):t[e]=Pt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Rt=0,zt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Bt(r[t].image)):e.push(Bt(r[t]))}else e=Bt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Bt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Lt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Vt=0,Ht=new q,Ut=class e extends Qe{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vt++}),this.uuid=rt(),this.name=``,this.source=new zt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ht).x}get height(){return this.source.getSize(Ht).y}get depth(){return this.source.getSize(Ht).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null,Ut.DEFAULT_MAPPING=300,Ut.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ut({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Kt=class extends Gt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qt=class extends Ut{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jt=class extends Ut{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Yt.setFromMatrixColumn(e,0).length(),i=1/Yt.setFromMatrixColumn(e,1).length(),a=1/Yt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zt,e,Qt)}lookAt(e,t,n){let r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),$t.crossVectors(n,tn),$t.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),$t.crossVectors(n,tn)),$t.normalize(),en.crossVectors(tn,$t),r[0]=$t.x,r[4]=en.x,r[8]=tn.x,r[1]=$t.y,r[5]=en.y,r[9]=tn.y,r[2]=$t.z,r[6]=en.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Yt.set(r[0],r[1],r[2]).length(),o=Yt.set(r[4],r[5],r[6]).length(),s=Yt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Xt.copy(this);let c=1/a,l=1/o,u=1/s;return Xt.elements[0]*=c,Xt.elements[1]*=c,Xt.elements[2]*=c,Xt.elements[4]*=l,Xt.elements[5]*=l,Xt.elements[6]*=l,Xt.elements[8]*=u,Xt.elements[9]*=u,Xt.elements[10]*=u,t.setFromRotationMatrix(Xt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yt=new q,Xt=new J,Zt=new q(0,0,0),Qt=new q(1,1,1),$t=new q,en=new q,tn=new q,nn=new J,rn=new Tt,an=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rn.setFromEuler(this),this.setFromQuaternion(rn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER=`XYZ`;var on=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},sn=0,cn=new q,ln=new Tt,un=new J,dn=new q,fn=new q,pn=new q,mn=new Tt,hn=new q(1,0,0),gn=new q(0,1,0),_n=new q(0,0,1),vn={type:`added`},yn={type:`removed`},bn={type:`childadded`,child:null},xn={type:`childremoved`,child:null},Sn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new an,r=new Tt,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new Ot}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new on,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.multiply(ln),this}rotateOnWorldAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.premultiply(ln),this}rotateX(e){return this.rotateOnAxis(hn,e)}rotateY(e){return this.rotateOnAxis(gn,e)}rotateZ(e){return this.rotateOnAxis(_n,e)}translateOnAxis(e,t){return cn.copy(e).applyQuaternion(this.quaternion),this.position.add(cn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hn,e)}translateY(e){return this.translateOnAxis(gn,e)}translateZ(e){return this.translateOnAxis(_n,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dn.copy(e):dn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(fn,dn,this.up):un.lookAt(dn,fn,this.up),this.quaternion.setFromRotationMatrix(un),r&&(un.extractRotation(r.matrixWorld),ln.setFromRotationMatrix(un),this.quaternion.premultiply(ln.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yn),xn.child=e,this.dispatchEvent(xn),xn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,e,pn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,mn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Sn.DEFAULT_UP=new q(0,1,0),Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},wn={type:`move`},Tn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},En={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Dn={h:0,s:0,l:0},On={h:0,s:0,l:0};function kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var An=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=it(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=kn(i,r,e+1/3),this.g=kn(i,r,e),this.b=kn(i,r,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=En[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}copyLinearToSRGB(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Nt.workingToColorSpace(jn.copy(this),e),Math.round(W(jn.r*255,0,255))*65536+Math.round(W(jn.g*255,0,255))*256+Math.round(W(jn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(jn.copy(this),t);let n=jn.r,r=jn.g,i=jn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Fe){Nt.workingToColorSpace(jn.copy(this),e);let t=jn.r,n=jn.g,r=jn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(On);let n=st(Dn.h,On.h,t),r=st(Dn.s,On.s,t),i=st(Dn.l,On.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new An;An.NAMES=En;var Mn=class extends Sn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new q,Pn=new q,Fn=new q,In=new q,Ln=new q,Rn=new q,zn=new q,Bn=new q,Vn=new q,Hn=new q,Un=new Wt,Wn=new Wt,Gn=new Wt,Kn=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Nn.subVectors(r,t),Pn.subVectors(n,t),Fn.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(Pn),s=Nn.dot(Fn),c=Pn.dot(Pn),l=Pn.dot(Fn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In)!==null&&In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,In)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,In.x),s.addScaledVector(a,In.y),s.addScaledVector(o,In.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Un.setScalar(0),Wn.setScalar(0),Gn.setScalar(0),Un.fromBufferAttribute(e,t),Wn.fromBufferAttribute(e,n),Gn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Un,i.x),a.addScaledVector(Wn,i.y),a.addScaledVector(Gn,i.z),a}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),Pn.subVectors(e,t),Nn.cross(Pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),Nn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ln.subVectors(r,n),Rn.subVectors(i,n),Bn.subVectors(e,n);let s=Ln.dot(Bn),c=Rn.dot(Bn);if(s<=0&&c<=0)return t.copy(n);Vn.subVectors(e,r);let l=Ln.dot(Vn),u=Rn.dot(Vn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ln,a);Hn.subVectors(e,i);let f=Ln.dot(Hn),p=Rn.dot(Hn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Rn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return zn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(zn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ln,a).addScaledVector(Rn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Yn):Yn.fromBufferAttribute(r,t),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Xn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Xn.copy(e.boundingBox)),Xn.applyMatrix4(e.matrixWorld),this.union(Xn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),ir.subVectors(this.max,rr),Zn.subVectors(e.a,rr),Qn.subVectors(e.b,rr),$n.subVectors(e.c,rr),er.subVectors(Qn,Zn),tr.subVectors($n,Qn),nr.subVectors(Zn,$n);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-nr.z,nr.y,er.z,0,-er.x,tr.z,0,-tr.x,nr.z,0,-nr.x,-er.y,er.x,0,-tr.y,tr.x,0,-nr.y,nr.x,0];return!sr(t,Zn,Qn,$n,ir)||(t=[1,0,0,0,1,0,0,0,1],!sr(t,Zn,Qn,$n,ir))?!1:(ar.crossVectors(er,tr),t=[ar.x,ar.y,ar.z],sr(t,Zn,Qn,$n,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new q,new q,new q,new q,new q,new q,new q,new q],Yn=new q,Xn=new qn,Zn=new q,Qn=new q,$n=new q,er=new q,tr=new q,nr=new q,rr=new q,ir=new q,ar=new q,or=new q;function sr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){or.fromArray(e,a);let o=i.x*Math.abs(or.x)+i.y*Math.abs(or.y)+i.z*Math.abs(or.z),s=t.dot(or),c=n.dot(or),l=r.dot(or);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cr=new q,lr=new K,ur=0,dr=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ur++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:St(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix4(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyNormalMatrix(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.transformDirection(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.round(e*t)}},fr=class extends dr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pr=class extends dr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends dr{constructor(e,t,n){super(new Float32Array(e),t,n)}},mr=new qn,hr=new q,gr=new q,_r=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(gr)),this.expandByPoint(hr.copy(e.center).sub(gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vr=0,yr=new J,br=new Sn,xr=new q,Sr=new qn,Cr=new qn,wr=new q,Tr=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?pr:fr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ot().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yr.makeRotationFromQuaternion(e),this.applyMatrix4(yr),this}rotateX(e){return yr.makeRotationX(e),this.applyMatrix4(yr),this}rotateY(e){return yr.makeRotationY(e),this.applyMatrix4(yr),this}rotateZ(e){return yr.makeRotationZ(e),this.applyMatrix4(yr),this}translate(e,t,n){return yr.makeTranslation(e,t,n),this.applyMatrix4(yr),this}scale(e,t,n){return yr.makeScale(e,t,n),this.applyMatrix4(yr),this}lookAt(e){return br.lookAt(e),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sr.setFromBufferAttribute(n),this.morphTargetsRelative?(wr.addVectors(this.boundingBox.min,Sr.min),this.boundingBox.expandByPoint(wr),wr.addVectors(this.boundingBox.max,Sr.max),this.boundingBox.expandByPoint(wr)):(this.boundingBox.expandByPoint(Sr.min),this.boundingBox.expandByPoint(Sr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Sr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cr.setFromBufferAttribute(n),this.morphTargetsRelative?(wr.addVectors(Sr.min,Cr.min),Sr.expandByPoint(wr),wr.addVectors(Sr.max,Cr.max),Sr.expandByPoint(wr)):(Sr.expandByPoint(Cr.min),Sr.expandByPoint(Cr.max))}Sr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wr.fromBufferAttribute(a,t),o&&(xr.fromBufferAttribute(e,t),wr.add(xr)),r=Math.max(r,n.distanceToSquared(wr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wr.fromBufferAttribute(e,t),wr.normalize(),e.setXYZ(t,wr.x,wr.y,wr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Be,this.updateRanges=[],this.version=0,this.uuid=rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Or=new q,kr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:St(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix4(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyNormalMatrix(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.transformDirection(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new dr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.data.array):Math.round(e*t)}},Ar=new q,jr=new q,Mr=new Ot,Nr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ar.subVectors(n,t).cross(jr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ar),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mr.getNormalMatrix(e),r=this.coplanarPoint(Ar).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pr=0,Fr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new An(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new An().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Nr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ir=new q,Lr=new q,Rr=new q,zr=new q,Br=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Lr.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(Lr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=zr.dot(this.direction),s=-zr.dot(Rr),c=zr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Lr).addScaledVector(Rr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),r=Ir.dot(Ir)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,ie=R*ne-re*te,z=ee*re-L*R,ae=te*L-ne*ee;if(r){if(ie<0||z<0||ae<0)return null}else if((ie<0||z<0||ae<0)&&(ie>0||z>0||ae>0))return null;let oe=ie+z+ae;if(oe===0)return null;let se=I*(ie*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends Fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new An(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hr=new J,Ur=new Br,Wr=new _r,Gr=new q,Kr=new q,qr=new q,Jr=new q,Yr=new q,Xr=new q,Zr=new q,Qr=new q,X=class extends Sn{constructor(e=new Tr,t=new Vr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Yr.fromBufferAttribute(s,e),a?Xr.addScaledVector(Yr,r):Xr.addScaledVector(Yr.sub(t),r))}t.add(Xr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Ur.copy(e.ray).recast(e.near),Wr.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Wr,Gr)===null||Ur.origin.distanceToSquared(Gr)>(e.far-e.near)**2)||(Hr.copy(i).invert(),Ur.copy(e.ray).applyMatrix4(Hr),(n.boundingBox===null||Ur.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ei(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ei(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ei(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ei(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function $r(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qr.copy(s),Qr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qr);return l<n.near||l>n.far?null:{distance:l,point:Qr.clone(),object:e}}function ei(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Kr),e.getVertexPosition(c,qr),e.getVertexPosition(l,Jr);let u=$r(e,t,n,r,Kr,qr,Jr,Zr);if(u){let e=new q;Kn.getBarycoord(Zr,Kr,qr,Jr,e),i&&(u.uv=Kn.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=Kn.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=Kn.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Kn.getNormal(Kr,qr,Jr,t.normal),u.face=t,u.barycoord=e}return u}var ti=new Wt,ni=new Wt,ri=new Wt,ii=new Wt,ai=new J,oi=new q,si=new _r,ci=new J,li=new Br,ui=class extends X{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oi),this.boundingBox.expandByPoint(oi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _r),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oi),this.boundingSphere.expandByPoint(oi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),si.copy(this.boundingSphere),si.applyMatrix4(r),e.ray.intersectsSphere(si)!==!1&&(ci.copy(r).invert(),li.copy(e.ray).applyMatrix4(ci),(this.boundingBox===null||li.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ni.fromBufferAttribute(r.attributes.skinIndex,e),ri.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ti.copy(t),t.set(0,0,0,0)):(ti.set(t.x,t.y,t.z,1),t.set(0,0,0)),ti.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ri.getComponent(e);if(r!==0){let i=ni.getComponent(e);ai.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ii.copy(ti).applyMatrix4(ai),r)}}return t.isVector4&&(t.w=ti.w),t.applyMatrix4(this.bindMatrixInverse)}},di=class extends Sn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},fi=class extends Ut{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pi=new J,mi=new J,hi=class e{constructor(e=[],t=[]){this.uuid=rt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:mi;pi.multiplyMatrices(i,t[r]),pi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new di),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gi=class extends dr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new J,vi=new J,yi=[],bi=new qn,xi=new J,Si=new X,Ci=new _r,wi=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),bi.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(bi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),Ci.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Si.geometry=this.geometry,Si.material=this.material,Si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(n),e.ray.intersectsSphere(Ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_i),vi.multiplyMatrices(n,_i),Si.matrixWorld=vi,Si.raycast(e,yi);for(let e=0,n=yi.length;e<n;e++){let n=yi[e];n.instanceId=i,n.object=this,t.push(n)}yi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new _r,Ei=new K(.5,.5),Di=new q,Oi=class{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,i=new Nr,a=new Nr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476+Ei.distanceTo(e.center),Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Di.x=r.normal.x>0?e.max.x:e.min.x,Di.y=r.normal.y>0?e.max.y:e.min.y,Di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ki=new J,Ai=class e{constructor(){this.coordinateSystem=Ve,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ki.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Oi),n[e].setFromProjectionMatrix(ki,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ji=class extends Fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new An(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mi=new q,Ni=new q,Pi=new J,Fi=new Br,Ii=new _r,Li=new q,Ri=new q,zi=class extends Sn{constructor(e=new Tr,t=new ji){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Mi.fromBufferAttribute(t,e-1),Ni.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Mi.distanceTo(Ni);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Bi(this,e,Fi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Bi(this,e,Fi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Bi(this,e,Fi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Bi(this,e,Fi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Bi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Mi.fromBufferAttribute(s,i),Ni.fromBufferAttribute(s,a),n.distanceSqToSegment(Mi,Ni,Li,Ri)>r)return;Li.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Li);if(!(c<t.near||c>t.far))return{distance:c,point:Ri.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Vi=new q,Hi=new q,Ui=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Vi.fromBufferAttribute(t,e),Hi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Vi.distanceTo(Hi);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Wi=class extends Ut{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gi=class extends Ut{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ki=class extends Ut{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qi=class extends Ki{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ji=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yi=class e extends Tr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class e extends Tr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`normal`,new Y(o,3)),this.setAttribute(`uv`,new Y(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class e extends Tr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class e extends Zi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class e extends Tr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ea=class e extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ta=new q,na=new q,ra=new q,ia=new Kn,aa=class extends Tr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(tt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=ia;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),ia.getNormal(ra),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=ia[c[e]],o=ia[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(ra.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:ra.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ta.fromBufferAttribute(a,t),na.fromBufferAttribute(a,n),d.push(ta.x,ta.y,ta.z),d.push(na.x,na.y,na.z)}this.setAttribute(`position`,new Y(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends oa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends sa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function la(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ua=new q,da=new q,fa=new la,pa=new la,ma=new la,ha=class extends oa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(da.subVectors(r[0],r[1]).add(r[0]),c=da);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ua.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ua),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),pa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ma.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(fa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),pa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ma.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(fa.calc(s),pa.calc(s),ma.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ga(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _a(e,t){let n=1-e;return n*n*t}function va(e,t){return 2*(1-e)*e*t}function ya(e,t){return e*e*t}function ba(e,t,n,r){return _a(e,t)+va(e,n)+ya(e,r)}function xa(e,t){let n=1-e;return n*n*n*t}function Sa(e,t){let n=1-e;return 3*n*n*e*t}function Ca(e,t){return 3*(1-e)*e*e*t}function wa(e,t){return e*e*e*t}function Ta(e,t,n,r,i){return xa(e,t)+Sa(e,n)+Ca(e,r)+wa(e,i)}var Ea=class extends oa{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ta(e,r.x,i.x,a.x,o.x),Ta(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends oa{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ta(e,r.x,i.x,a.x,o.x),Ta(e,r.y,i.y,a.y,o.y),Ta(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends oa{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends oa{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends oa{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ba(e,r.x,i.x,a.x),ba(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends oa{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ba(e,r.x,i.x,a.x),ba(e,r.y,i.y,a.y),ba(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends oa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ga(o,s.x,c.x,l.x,u.x),ga(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},Na=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:ha,CubicBezierCurve:Ea,CubicBezierCurve3:Da,EllipseCurve:sa,LineCurve:Oa,LineCurve3:ka,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:ja,SplineCurve:Ma}),Pa=class extends oa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Na[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Na[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Fa=class extends Pa{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Aa(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ea(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ma([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class extends Fa{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Fa().fromJSON(n))}return this}};function La(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ra(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ga(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ba(a,o,n,s,c,l,0),o}function Ra(e,t,n,r,i){let a;if(i===go(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=po(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=po(i/r|0,e[i],e[i+1],a);return a&&io(a,a.next)&&(mo(a),a=a.next),a}function za(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(io(n,n.next)||ro(n.prev,n,n.next)===0)){if(mo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ba(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Xa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ha(e,r,i,a):Va(e))t.push(c.i,e.i,l.i),mo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ua(za(e),t),Ba(e,t,n,r,i,a,2)):o===2&&Wa(e,t,n,r,i,a):Ba(za(e),t,n,r,i,a,1);break}}}function Va(e){let t=e.prev,n=e,r=e.next;if(ro(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&to(i,s,a,c,o,l,m.x,m.y)&&ro(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ha(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ro(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Qa(p,m,t,n,r),v=Qa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&to(s,u,c,d,l,f,y.x,y.y)&&ro(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&to(s,u,c,d,l,f,b.x,b.y)&&ro(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&to(s,u,c,d,l,f,y.x,y.y)&&ro(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&to(s,u,c,d,l,f,b.x,b.y)&&ro(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ua(e,t){let n=e;do{let r=n.prev,i=n.next.next;!io(r,i)&&ao(r,n,n.next,i)&&lo(r,i)&&lo(i,r)&&(t.push(r.i,n.i,i.i),mo(n),mo(n.next),n=e=i),n=n.next}while(n!==e);return za(n)}function Wa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&no(o,e)){let s=fo(o,e);o=za(o,o.next),s=za(s,s.next),Ba(o,t,n,r,i,a,0),Ba(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ga(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ra(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push($a(o))}i.sort(Ka);for(let e=0;e<i.length;e++)n=qa(i[e],n);return n}function Ka(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function qa(e,t){let n=Ja(e,t);if(!n)return t;let r=fo(n,e);return za(r,r.next),za(n,n.next)}function Ja(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(io(e,n))return n;do{if(io(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&eo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ya(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ya(e,t){return ro(e.prev,e,t.prev)<0&&ro(t.next,e,e.next)<0}function Xa(e,t,n,r){let i=e;do i.z===0&&(i.z=Qa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Za(i)}function Za(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Qa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function $a(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function eo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function to(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&eo(e,t,n,r,i,a,o,s)}function no(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!co(e,t)&&(lo(e,t)&&lo(t,e)&&uo(e,t)&&(ro(e.prev,e,t.prev)||ro(e,t.prev,t))||io(e,t)&&ro(e.prev,e,e.next)>0&&ro(t.prev,t,t.next)>0)}function ro(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function io(e,t){return e.x===t.x&&e.y===t.y}function ao(e,t,n,r){let i=so(ro(e,t,n)),a=so(ro(e,t,r)),o=so(ro(n,r,e)),s=so(ro(n,r,t));return!!(i!==a&&o!==s||i===0&&oo(e,n,t)||a===0&&oo(e,r,t)||o===0&&oo(n,e,r)||s===0&&oo(n,t,r))}function oo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function so(e){return e>0?1:e<0?-1:0}function co(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ao(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lo(e,t){return ro(e.prev,e,e.next)<0?ro(e,t,e.next)>=0&&ro(e,e.prev,t)>=0:ro(e,t,e.prev)<0||ro(e,e.next,t)<0}function uo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function fo(e,t){let n=ho(e.i,e.x,e.y),r=ho(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function po(e,t,n,r){let i=ho(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ho(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function go(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _o=class{static triangulate(e,t,n=2){return La(e,t,n)}},vo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yo(e),bo(n,e);let a=e.length;t.forEach(yo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bo(n,t[e]);let o=_o.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xo=class e extends Tr{constructor(e=new Ia([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?So:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!vo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];vo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=vo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);R(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);R(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=vo.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),R(x.x,x.y,x.z)):R(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),R(x.x,x.y,x.z)):R(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);R(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?R(i.x,i.y+g[s-1].y,g[s-1].x+n):R(i.x,i.y,c+n)}}}L(),te();function L(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function R(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function ie(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Co(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Na[i.type]().fromJSON(i)),new e(r,t.options)}},So={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function Co(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var wo=class e extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},To=class e extends Tr{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Eo=class e extends Tr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Do=class e extends Tr{constructor(e=new Ia([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`normal`,new Y(i,3)),this.setAttribute(`uv`,new Y(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Oo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Oo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ko=class e extends Tr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ao=class e extends Tr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},jo=class e extends Tr{constructor(e=new ja(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Mo=class extends Tr{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new q,i=new q;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=l+u;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),No(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),No(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new Y(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function No(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}function Po(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Io(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Io(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Fo(e){let t={};for(let n=0;n<e.length;n++){let r=Po(e[n]);for(let e in r)t[e]=r[e]}return t}function Io(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Lo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ro(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}var zo={clone:Po,merge:Fo},Bo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ho=class extends Fr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bo,this.fragmentShader=Vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=Lo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new An().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Wt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uo=class extends Ho{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Wo=class extends Fr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new An(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new An(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Go=class extends Fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Jo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Yo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Xo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case V:i=e,o=2*t-n;break;case Ne:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case V:a=e,s=2*n-t;break;case Ne:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Zo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Qo=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends Yo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ns(n,t,g,y,r);i[p]=es(x,o,_,b,m)}return i}};function es(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ts(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ns(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=es(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ts(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Jo(e.settings)&&(n.settings={inTangents:qo(e.settings.inTangents,Array),outTangents:qo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case B:t=this.InterpolantFactoryMethodLinear;break;case Ae:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return B;case this.InterpolantFactoryMethodSmooth:return Ae;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Jo(this.settings)&&(is(this.settings.inTangents,e),is(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Jo(this.settings)&&(as(this.settings.inTangents,e),as(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ae,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Jo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function is(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function as(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rs.prototype.ValueTypeName=``,rs.prototype.TimeBufferType=Float32Array,rs.prototype.ValueBufferType=Float32Array,rs.prototype.DefaultInterpolation=B;var os=class extends rs{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName=`bool`,os.prototype.ValueBufferType=Array,os.prototype.DefaultInterpolation=ke,os.prototype.InterpolantFactoryMethodLinear=void 0,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};ss.prototype.ValueTypeName=`color`;var cs=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};cs.prototype.ValueTypeName=`number`;var ls=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tt.slerpFlat(i,0,a,c-o,a,c,s);return i}},us=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ls(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName=`quaternion`,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends rs{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName=`string`,ds.prototype.ValueBufferType=Array,ds.prototype.DefaultInterpolation=ke,ds.prototype.InterpolantFactoryMethodLinear=void 0,ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends rs{constructor(e,t,n,r){super(e,t,n,r)}};fs.prototype.ValueTypeName=`vector`;var ps=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new An(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ms=class extends ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new An(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hs=new J,gs=new q,_s=new q,vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gs.setFromMatrixPosition(e.matrixWorld),t.position.copy(gs),_s.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_s),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ys=new q,bs=new Tt,xs=new q,Ss=class extends Sn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ys,bs,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ys,bs,xs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ys,bs,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ys,bs,xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new q,ws=new K,Ts=new K,Es=class extends Ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,ws,Ts),t.subVectors(Ts,ws)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=class extends Ss{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Os=class extends vs{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Os}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},As=class extends Tr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},js=-90,Ms=1,Ns=class extends Sn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Es(js,Ms,e,t);r.layers=this.layers,this.add(r);let i=new Es(js,Ms,e,t);i.layers=this.layers,this.add(i);let a=new Es(js,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Es(js,Ms,e,t);o.layers=this.layers,this.add(o);let s=new Es(js,Ms,e,t);s.layers=this.layers,this.add(s);let c=new Es(js,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ps=class extends Es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fs=`\\[\\]\\.:\\/`,Is=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ls=`[^\\[\\]\\.:\\/]`,Rs=`[^`+Fs.replace(`\\.`,``)+`]`,zs=`((?:WC+[\\/:])*)`.replace(`WC`,Ls),Bs=`(WCOD+)?`.replace(`WCOD`,Rs),Vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ls),Hs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ls),Us=RegExp(`^`+zs+Bs+Vs+Hs+`$`),Ws=[`material`,`materials`,`bones`,`map`],Gs=class{constructor(e,t,n){let r=n||Ks.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ks=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Is,``)}static parseTrackName(e){let t=Us.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ws.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ks.Composite=Gs,Ks.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ks.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ks.prototype.GetterByBindingType=[Ks.prototype._getValue_direct,Ks.prototype._getValue_array,Ks.prototype._getValue_arrayElement,Ks.prototype._getValue_toArray],Ks.prototype.SetterByBindingTypeAndVersioning=[[Ks.prototype._setValue_direct,Ks.prototype._setValue_direct_setNeedsUpdate,Ks.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_array,Ks.prototype._setValue_array_setNeedsUpdate,Ks.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_arrayElement,Ks.prototype._setValue_arrayElement_setNeedsUpdate,Ks.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_fromArray,Ks.prototype._setValue_fromArray_setNeedsUpdate,Ks.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qs=class extends Er{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Js=new J,Ys=class{constructor(e,t,n=0,r=1/0){this.ray=new Br(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new on,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Js.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Js),this}intersectObject(e,t=!0,n=[]){return Zs(e,this,n,t),n.sort(Xs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Zs(e[r],this,n,t);return n.sort(Xs),n}};function Xs(e,t){return e.distance-t.distance}function Zs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Zs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Qs=new q,$s=new q,ec=new q,tc=new q,nc=new q,rc=new q,ic=new q,ac=class{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Qs.subVectors(e,this.start),$s.subVectors(this.end,this.start);let n=$s.dot($s);if(n===0)return 0;let r=$s.dot(Qs)/n;return t&&(r=W(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=rc,n=ic){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;ec.subVectors(c,o),tc.subVectors(l,s),nc.subVectors(o,s);let u=ec.dot(ec),d=tc.dot(tc),f=tc.dot(nc);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=W(a,0,1);else{let e=ec.dot(nc);if(d<=r)a=0,i=W(-e/u,0,1);else{let t=ec.dot(tc),n=u*d-t*t;i=n===0?0:W((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=W(-e/u,0,1)):a>1&&(a=1,i=W((t-e)/u,0,1))}}return t.copy(o).addScaledVector(ec,i),n.copy(s).addScaledVector(tc,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function oc(e,t,n,r){let i=sc(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ne:return Math.max(e,16)*Math.max(t,8)/4;case ee:case te:return Math.max(e,8)*Math.max(t,8)/2;case R:case re:case z:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function cc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var uc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new An(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new An(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new An(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new An(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},dc={basic:{uniforms:Fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:uc.meshbasic_vert,fragmentShader:uc.meshbasic_frag},lambert:{uniforms:Fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new An(0)},envMapIntensity:{value:1}}]),vertexShader:uc.meshlambert_vert,fragmentShader:uc.meshlambert_frag},phong:{uniforms:Fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new An(0)},specular:{value:new An(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uc.meshphong_vert,fragmentShader:uc.meshphong_frag},standard:{uniforms:Fo([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new An(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag},toon:{uniforms:Fo([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new An(0)}}]),vertexShader:uc.meshtoon_vert,fragmentShader:uc.meshtoon_frag},matcap:{uniforms:Fo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:uc.meshmatcap_vert,fragmentShader:uc.meshmatcap_frag},points:{uniforms:Fo([Z.points,Z.fog]),vertexShader:uc.points_vert,fragmentShader:uc.points_frag},dashed:{uniforms:Fo([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uc.linedashed_vert,fragmentShader:uc.linedashed_frag},depth:{uniforms:Fo([Z.common,Z.displacementmap]),vertexShader:uc.depth_vert,fragmentShader:uc.depth_frag},normal:{uniforms:Fo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:uc.meshnormal_vert,fragmentShader:uc.meshnormal_frag},sprite:{uniforms:Fo([Z.sprite,Z.fog]),vertexShader:uc.sprite_vert,fragmentShader:uc.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uc.background_vert,fragmentShader:uc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:uc.backgroundCube_vert,fragmentShader:uc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uc.cube_vert,fragmentShader:uc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uc.equirect_vert,fragmentShader:uc.equirect_frag},distance:{uniforms:Fo([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uc.distance_vert,fragmentShader:uc.distance_frag},shadow:{uniforms:Fo([Z.lights,Z.fog,{color:{value:new An(0)},opacity:{value:1}}]),vertexShader:uc.shadow_vert,fragmentShader:uc.shadow_frag}};dc.physical={uniforms:Fo([dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new An(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new An(0)},specularColor:{value:new An(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag};var fc={r:0,b:0,g:0},pc=new J,mc=new Ot;mc.set(-1,0,0,0,1,0,0,0,1);function hc(e,t,n,r,i,a){let o=new An(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new Yi(1,1,1),new Ho({name:`BackgroundCubeMaterial`,uniforms:Po(dc.backgroundCube.uniforms),vertexShader:dc.backgroundCube.vertexShader,fragmentShader:dc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mc),l.material.toneMapped=Nt.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new Eo(2,2),new Ho({name:`BackgroundMaterial`,uniforms:Po(dc.background.uniforms),vertexShader:dc.background.vertexShader,fragmentShader:dc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(fc,Ro(e)),n.buffers.color.setClear(fc.r,fc.g,fc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function gc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _c(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function yc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Nr,s=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bc=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yi(5,5,5),i=new Ho({name:`CubemapFromEquirect`,uniforms:Po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ns(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xc=256,Sc=3,Cc=20,wc=256,Tc=16,Ec=3,Dc=new q,Oc=new An,kc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new X(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Oc));let h=new Ns(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xc,bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-Sc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mc(),this._integrationMaterial=Nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ec)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ac(e,t,n){return new bc(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Ie,depthBuffer:n})}function jc(e,t,n){return new Ho({name:e,uniforms:t,vertexShader:uc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Mc(){return jc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wc}u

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
	`)}function Nc(){return jc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tc}},`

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
	`)}function Pc(){return jc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cc}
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
	`)}function Fc(){return jc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ic(){return jc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new bc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?pr:fr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Vc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hc(e,t,n){let r=new WeakMap,i=new Wt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new qt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new K(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Uc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gc(e,t,n,r,i,a){let o=new Kt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Tr;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new Ds(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Kt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ki(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Nt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Wc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kc=new Ut,qc=new Ki(1,1),Jc=new qi(1),Yc=new qt,Xc=new Jt,Zc=new Wi,Qc=[],$c=[],el=new Float32Array(16),tl=new Float32Array(9),nl=new Float32Array(4);function rl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qc[i];if(a===void 0&&(a=new Float32Array(i),Qc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function il(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function al(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ol(e,t){let n=$c[t];n===void 0&&(n=new Int32Array(t),$c[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2fv(this.addr,t),al(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(il(n,t))return;e.uniform3fv(this.addr,t),al(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4fv(this.addr,t),al(n,t)}}function dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;nl.set(r),e.uniformMatrix2fv(this.addr,!1,nl),al(n,r)}}function fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;tl.set(r),e.uniformMatrix3fv(this.addr,!1,tl),al(n,r)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;el.set(r),e.uniformMatrix4fv(this.addr,!1,el),al(n,r)}}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2iv(this.addr,t),al(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3iv(this.addr,t),al(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4iv(this.addr,t),al(n,t)}}function vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2uiv(this.addr,t),al(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3uiv(this.addr,t),al(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4uiv(this.addr,t),al(n,t)}}function Sl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc,n.setTexture2D(t||a,i)}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xc,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc,n.setTextureCube(t||a,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yc,i)}function Dl(e){switch(e){case 5126:return sl;case 35664:return cl;case 35665:return ll;case 35666:return ul;case 35674:return dl;case 35675:return fl;case 35676:return pl;case 5124:case 35670:return ml;case 35667:case 35671:return hl;case 35668:case 35672:return gl;case 35669:case 35673:return _l;case 5125:return vl;case 36294:return yl;case 36295:return bl;case 36296:return xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Cl;case 35679:case 36299:case 36307:return wl;case 35680:case 36300:case 36308:case 36293:return Tl;case 36289:case 36303:case 36311:case 36292:return El}}function Ol(e,t){e.uniform1fv(this.addr,t)}function kl(e,t){let n=rl(t,this.size,2);e.uniform2fv(this.addr,n)}function Al(e,t){let n=rl(t,this.size,3);e.uniform3fv(this.addr,n)}function jl(e,t){let n=rl(t,this.size,4);e.uniform4fv(this.addr,n)}function Ml(e,t){let n=rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nl(e,t){let n=rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pl(e,t){let n=rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fl(e,t){e.uniform1iv(this.addr,t)}function Il(e,t){e.uniform2iv(this.addr,t)}function Ll(e,t){e.uniform3iv(this.addr,t)}function Rl(e,t){e.uniform4iv(this.addr,t)}function zl(e,t){e.uniform1uiv(this.addr,t)}function Bl(e,t){e.uniform2uiv(this.addr,t)}function Vl(e,t){e.uniform3uiv(this.addr,t)}function Hl(e,t){e.uniform4uiv(this.addr,t)}function Ul(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xc,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yc,a[e])}function ql(e){switch(e){case 5126:return Ol;case 35664:return kl;case 35665:return Al;case 35666:return jl;case 35674:return Ml;case 35675:return Nl;case 35676:return Pl;case 5124:case 35670:return Fl;case 35667:case 35671:return Il;case 35668:case 35672:return Ll;case 35669:case 35673:return Rl;case 5125:return zl;case 36294:return Bl;case 36295:return Vl;case 36296:return Hl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ul;case 35679:case 36299:case 36307:return Wl;case 35680:case 36300:case 36308:case 36293:return Gl;case 36289:case 36303:case 36311:case 36292:return Kl}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dl(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ql(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Ql(e,t){e.seq.push(t),e.map[t.id]=t}function $l(e,t,n){let r=e.name,i=r.length;for(Zl.lastIndex=0;;){let a=Zl.exec(r),o=Zl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ql(n,l===void 0?new Jl(s,e,t):new Yl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xl(s),Ql(n,e)),n=e}}}var eu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$l(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nu=37297,ru=0;function iu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var au=new Ot;function ou(e){Nt._getMatrix(au,Nt.workingColorSpace,e);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(Nt.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function su(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iu(e.getShaderSource(t),r)}return i}function cu(e,t){let n=ou(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function uu(e,t){let n=lu[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var du=new q;function fu(){return Nt.getLuminanceCoefficients(du),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${du.x.toFixed(4)}, ${du.y.toFixed(4)}, ${du.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gu).join(`
`)}function mu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gu(e){return e!==``}function _u(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(e){return e.replace(yu,xu)}function xu(e,t){let n=uc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bu(n)}var Su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(e){return e.replace(Su,wu)}function wu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Du(e){return Eu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ou={302:`ENVMAP_MODE_REFRACTION`};function ku(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ou[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Au={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ju(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Au[e.combine]||`ENVMAP_BLENDING_NONE`}function Mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ku(n),d=ju(n),f=pu(n),p=mu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),g.length>0&&(g+=`
`)):(h=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gu).join(`
`),g=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uc.tonemapping_pars_fragment,n.toneMapping===0?``:uu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uc.colorspace_pars_fragment,cu(`linearToOutputTexel`,n.outputColorSpace),fu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gu).join(`
`)),o=bu(o),o=_u(o,n),o=vu(o,n),s=bu(s),s=_u(s,n),s=vu(s,n),o=Cu(o),s=Cu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tu(i,i.VERTEX_SHADER,v),x=tu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=su(i,b,`vertex`),n=su(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eu(i,m),w=hu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ru++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Nu=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Nu++,this.code=e,this.usedTimes=0}};function Iu(e){return e===1030||e===37490||e===36285}function Lu(e,t,n,r,i,a){let o=new on,s=new Pu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=dc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?V.length-1:null,envMapSize:ee?V[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:R,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&Iu(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Nt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=dc[t];n=zo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Mu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ru(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zu),r.length>1&&r.sort(t||Bu),i.length>1&&i.sort(t||Bu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vu,e.set(t,[i])):n>=r.length?(i=new Vu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new An};break;case`SpotLight`:n={position:new q,direction:new q,color:new An,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new An,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new An,groundColor:new An};break;case`RectAreaLight`:n={color:new An,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gu=0;function Ku(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qu(e){let t=new Uu,n=Wu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ku);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ju(e){let t=new qu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ju(e),t.set(n,[a])):r>=i.length?(a=new Ju(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zu=`uniform sampler2D shadow_pass;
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
}`,Qu=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],$u=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],ed=new J,td=new q,nd=new q;function rd(e,t,n){let r=new Oi,a=new K,o=new K,c=new Wt,l=new Go,u=new Ko,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ho({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Xu,fragmentShader:Zu}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Tr;y.setAttribute(`position`,new dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Kt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ki(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new bc(a.x),p.map.depthTexture=new qi(a.x,h)):(p.map=new Kt(a.x,a.y),p.map.depthTexture=new Ki(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),td.setFromMatrixPosition(d.matrixWorld),e.position.copy(td),nd.copy(e.position),nd.add(Qu[t]),e.up.copy($u[t]),e.lookAt(nd),e.updateMatrixWorld(),n.makeTranslation(-td.x,-td.y,-td.z),ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Kt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function id(e,t){function n(){let t=!1,n=new Wt,r=null,i=new Wt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new An(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Wt().fromArray(L),R=new Wt().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),z(e.CULL_FACE),de(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?ae(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?ae(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function _e(t){t?z(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ye(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function V(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new An(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:Fe}}function ad(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):We(`canvas`)}function O(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Le:Nt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),I(e),R(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),I(e),ie(e)}function R(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ie(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let z=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,n){let r=f.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function se(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ce={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ce[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ce[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ce[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,le[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,le[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ue[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Nt.getPrimaries(Nt.workingColorSpace),r=n.colorSpace===``?null:Nt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Te(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);de(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&me(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=oc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=oc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ee(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ee(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Nt.getPrimaries(Nt.workingColorSpace),s=n.colorSpace===``?null:Nt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Te(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h);de(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ee(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Se(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?se(n.depthTexture,0):oe(n.depthTexture,0);let s=a.__webglTexture,c=Se(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=z;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,L),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function od(e,t){function n(n,r=``){let i,a=Nt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cd=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ji(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ho({vertexShader:sd,fragmentShader:cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ld,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new K,k=null,A=null,j=new Es;j.viewport=new Wt;let M=new Es;M.viewport=new Wt;let N=[j,M],P=new Ps,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getHandSpace()};function ee(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Kt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Ki(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Kt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),R(e,P,i)};function R(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Es,o.layers.enable(n),o.viewport=new Wt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ji,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let z=new cc;z.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},dd=new J,fd=new Ot;fd.set(-1,0,0,0,1,0,0,0,1);function pd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ro(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function md(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var hd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gd=null;function _d(){return gd===null&&(gd=new fi(hd,16,16,A,_),gd.name=`DFG_LUT`,gd.minFilter=s,gd.magFilter=s,gd.wrapS=n,gd.wrapT=n,gd.generateMipmaps=!1,gd.needsUpdate=!0),gd}var vd=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,L=null,te=null,ne=null,R=null;this._outputColorSpace=Fe;let re=0,ie=0,z=null,ae=-1,oe=null,se=new Wt,ce=new Wt,le=null,ue=new An(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Wt(0,0,fe,pe),ve=new Wt(0,0,fe,pe),ye=!1,be=new Oi,xe=new Ai,Se=!1,Ce=!1,we=new J,Te=new q,Ee=new Wt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return z===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,Pe,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Ye,Ze,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}W()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),U(`WebGLRenderer: `+e.message),e}function W(){je=new Rc(B),je.init(),tt=new od(B,je),Me=new vc(B,je,e,tt),V=new id(B,je),Me.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),R=B.createFramebuffer(),Ne=new Vc(B),Pe=new Ru,Ie=new ad(B,je,V,Pe,Me,tt,Ne),Le=new Lc(I),Re=new lc(B),nt=new gc(B,Re),ze=new zc(B,Re,Ne,nt),Be=new Uc(B,ze,Re,nt,Ne),Qe=new Hc(B,Me,Ie),Je=new yc(Pe),He=new Lu(I,Le,je,Me,nt,Je),Ue=new pd(I,Pe),We=new Hu,Ke=new Yu(je),Ze=new hc(I,Le,V,Be,x,s),Ye=new rd(I,Be,Me),rt=new md(B,Ne,Me,V),$e=new _c(B,je,Ne),et=new Bc(B,je,Ne),Ne.programs=He.programs,I.capabilities=Me,I.extensions=je,I.properties=Pe,I.renderLists=We,I.shadowMap=Ye,I.state=V,I.info=Ne}S!==1009&&(F=new Gc(S,t.width,t.height,o,r,i));let it=new ud(I,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){it.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=C.has(t)}if(e){let e=z.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ze.dispose(),We.dispose(),Ke.dispose(),Ie.dispose(),Pe.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),nt.dispose(),rt.dispose(),He.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,mt),it.removeEventListener(`sessionend`,ht),gt.stop()};function at(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),ee=!0}function ot(){qe(`WebGLRenderer: Context Restored.`),ee=!1;let e=Ne.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;W(),Ne.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function st(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),Pe.remove(e)}function ut(e){let t=Pe.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=Pe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Se===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),A=Ke.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,Se=Je.init(this.clippingPlanes,Ce),Se===!0&&Je.setGlobalState(this.clippingPlanes,t),L!==null&&Ye.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),A=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Pe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new cc;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,it.setAnimationLoop(e),e===null?gt.stop():gt.start()},it.addEventListener(`sessionstart`,mt),it.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;L!==null&&L.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=F!==null&&(z===null||n)&&F.begin(I,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,z),A=Ke.get(e,P.length),A.init(t),A.state.textureUnits=Ie.getTextureUnits(),P.push(A),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,Ve,t.reversedDepth),Ce=this.localClippingEnabled,Se=Je.init(this.clippingPlanes,Ce),O=We.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,I.sortObjects)}_t(e,t,0,I.sortObjects),O.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(he,ge),Oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Oe&&Ze.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Je.beginShadows();let i=A.state.shadowsArray;if(Ye.render(i,e,t),Se===!0&&Je.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Oe&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Oe&&Ze.render(e),vt(O,e,t)}z!==null&&ie===0&&(Ie.updateMultisampleRenderTarget(z),Ie.updateRenderTargetMipmap(z)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),nt.resetDefaultState(),ae=-1,oe=null,P.pop(),P.length>0?(A=P[P.length-1],Ie.setTextureUnits(A.state.textureUnits),Se===!0&&Je.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,L!==null&&L.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Be.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Se===!0&&Je.setGlobalState(I.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Kt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ue),de=I.getClearAlpha(),de<1&&I.setClearColor(0xffffff,.5),I.clear(),Oe&&Ze.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Se===!0&&Je.setGlobalState(I.clippingPlanes,r),bt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(ue,de),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=De);let r=Pe.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return K(e,s),d}else s.uniforms=He.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),K(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=Pe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function G(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function K(e,t){let n=Pe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=De),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Nt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Pe.get(r),y=A.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ae&&(ae=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Ie),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Ie),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Ie));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=_d()),w){if(E.setValue(B,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Et(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,me,pe,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}eu.upload(B,G(v),O,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eu.upload(B,G(v),O,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=Pe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Pe.get(e.texture).__webglTexture=t,Pe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Pe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=Pe.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,Pe.get(e.texture).__webglTexture,Pe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Pe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Pe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?Pe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=Pe.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Pe.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Pe.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function Ot(e){let t=Pe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=z===null?null:Pe.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=z===null?null:Pe.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Pe.get(e),r=Pe.get(t),h=Pe.get(n.__renderTarget),g=Pe.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Pe.has(e)){let n=Pe.get(e),r=Pe.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ne),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,R);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){Pe.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,z=null,V.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function yd(e,t){let n=G.degToRad(e),r=G.degToRad(t),i=Math.cos(r);return new q(Math.sin(n)*i,Math.sin(r),Math.cos(n)*i)}var bd=[{id:`pier`,lon:-.3,lat:-15.15,name:`中環碼頭`,person:`周伯`,guide:`去舊郵筒旁找周伯，認領今晚的第一封信。`},{id:`tram`,lon:18.5,lat:-22.4,name:`叮叮電車`,person:`阿澄`,guide:`沿電車軌找阿澄，把信送到叮叮候車亭。`},{id:`blue`,lon:49,lat:-25.5,name:`灣仔藍屋`,person:`蓮姨`,guide:`在藍屋找蓮姨，認出信封上的那扇木門。`},{id:`market`,lon:32.5,lat:31.8,name:`街市夜檔`,person:`美姐`,guide:`乘天星小輪到九龍，趕在收檔前把信交給美姐。`},{id:`peak`,lon:-29,lat:-33.5,name:`太平山頂`,person:`守山人`,guide:`渡海回中環，循山徑送信給守山人。`},{id:`lighthouse`,lon:-65,lat:-20.8,name:`海角燈塔`,person:`航標阿新`,guide:`把最後一封信送給阿新，讓港灣聽見大家的晚安。`}],xd=[{id:`central-pier`,type:`ferry`,bank:`island`,region:`香港島`,name:`中環天星碼頭`,lon:0,lat:-14.1,berthLon:1.9,berthLat:-8.5,note:`走到碼頭登船，可搭天星小輪到尖沙咀。`},{id:`tsim-sha-tsui-pier`,type:`ferry`,bank:`kowloon`,region:`九龍`,name:`尖沙咀天星碼頭`,lon:8.6,lat:14.55,berthLon:6.6,berthLat:8.15,note:`碼頭旁是鐘樓，沿海濱向東可走到星光大道。`}],Sd=[...xd,{id:`central-promenade`,region:`香港島`,name:`中環海濱長廊`,lon:-9.3,lat:-14.35,note:`沿碼頭西面走，欄杆外便是維港。`},{id:`ifc`,region:`香港島`,name:`國際金融中心二期`,lon:-14,lat:-20.8,note:`看中環海濱後面那座收窄到塔冠的銀藍色高樓。`},{id:`bank-of-china`,region:`香港島`,name:`中銀大廈`,lon:10.2,lat:-25.8,note:`大廈把三角形玻璃立面疊成不同高度，塔頂有兩支天線。`},{id:`hsbc-main-building`,region:`香港島`,name:`滙豐總行大廈`,lon:6,lat:-38,note:`銀色鋼架托起一組組辦公樓層，樓下留出可以穿過的架空廣場。`},{id:`observation-wheel`,region:`香港島`,name:`香港摩天輪`,lon:13.6,lat:-13.5,note:`白色輪架和紅色車廂，從尖沙咀海邊也看得到。`},{id:`convention-centre`,region:`香港島`,name:`香港會議展覽中心`,lon:34,lat:-13.1,note:`灣仔海角上的會展中心有一層層向海伸出的弧形屋頂。`},{id:`bauhinia`,region:`香港島`,name:`金紫荊廣場`,lon:44,lat:-13.8,note:`海濱廣場上有一朵金色紫荊，位置就在會展中心旁。`},{id:`tamar-park`,region:`香港島`,name:`添馬公園`,lon:23,lat:-18.1,note:`開闊草坪接到維港南岸，可以在這裏歇一會。`},{id:`east-coast-boardwalk`,region:`香港島`,name:`東岸板道`,lon:63,lat:-19.6,note:`沿港島北岸向東，棧道跟着海岸轉彎。`},{id:`monster-building`,region:`香港島`,name:`鰂魚涌怪獸大廈`,lon:79,lat:-32,note:`五座相連的住宅圍出兩個天井，冷氣機、窗格與晾衣層層疊向天空。`},{id:`peak-tower`,region:`香港島`,name:`凌霄閣`,lon:-36.5,lat:-35.5,note:`凌霄閣的屋頂向兩側上揚，山腰的步道從這裡分岔。`},{id:`lugard-road`,region:`香港島`,name:`盧吉道觀景徑`,lon:-29,lat:-30.1,note:`循盧吉道和夏力道走一圈，可以從山上望向維港。`},{id:`peak-pavilion`,region:`香港島`,name:`獅子亭`,lon:-23,lat:-33.2,note:`靠山邊的亭子有紅柱和兩層綠色屋檐。`},{id:`clock-tower`,region:`九龍`,name:`前九廣鐵路鐘樓`,lon:11.95,lat:16.1,note:`紅磚鐘樓曾是九廣鐵路終點站的一部分，緊鄰天星碼頭。`},{id:`tsim-sha-tsui-promenade`,region:`九龍`,name:`尖沙咀海濱長廊`,lon:22,lat:16.3,note:`從碼頭沿這條步道走，可依次經過文化中心和海旁博物館。`},{id:`cultural-centre`,region:`九龍`,name:`香港文化中心`,lon:18.4,lat:20.4,note:`沿海濱抬頭，可看到文化中心粉色斜屋頂接成的輪廓。`},{id:`space-museum`,region:`九龍`,name:`香港太空館`,lon:29.5,lat:23.1,note:`太空館的半球天象廳像一枚白色的蛋。`},{id:`art-museum`,region:`九龍`,name:`香港藝術館`,lon:32.5,lat:18.2,note:`階梯形石紋外牆層層伸向海濱，旁邊就是星光大道。`},{id:`avenue-of-stars`,region:`九龍`,name:`星光大道`,lon:46,lat:16.6,note:`沿着海旁欄杆找電影人的掌印，再看看旁邊的電影攝影機雕塑。`},{id:`m-plus`,region:`九龍`,name:`M+ 博物館`,lon:-41,lat:24.5,note:`西九海旁的深色橫樓上托着一整塊發光立面。`},{id:`icc`,region:`九龍`,name:`環球貿易廣場`,lon:-30.8,lat:35.7,note:`西九天際線最高的一筆，玻璃外牆在塔身轉角處向內收。`},{id:`west-kowloon-art-park`,region:`九龍`,name:`西九藝術公園`,lon:-46,lat:18.5,note:`沿着草坡、步道和樹蔭走，可以望到對岸港島。`},{id:`palace-museum`,region:`九龍`,name:`香港故宮文化博物館`,lon:-55,lat:23,note:`博物館在西九文化區向海的一端，以層層外挑的輪廓面向海港。`}];function Cd(e,t,n){return Math.exp(-(((e-t)/n)**2))}function wd(e){let t=((e+180)%360+360)%360-180;return{south:-13.2+2.9*Cd(t,1,20)+4.15*Cd(t,34,13)-5.2*Cd(t,-57,19)-3.3*Cd(t,72,16),north:18.1-7.4*Cd(t,8.4,19)-4.5*Cd(t,46,17)-2.7*Cd(t,-36,19)+3.1*Cd(t,69,18)}}var Td={pier:{title:`第一封 · 碼頭留個位`,npc:`周伯`,greeting:`舊郵袋的夾層藏着六封信，上年大雨退回來，竟一直沒送到。周伯拆開寫着自己名字的一封：「阿新約我收更飲茶……都遲咗成年。」他把另外五封交給你。「幫我問清今晚尾班船，再替街坊送一趟，好嗎？」`,action:`接通碼頭對講機`,prompt:`船期表被雨水暈開了，對講機旁寫着「船期及留位，請聯絡船務台」。應轉到哪個頻道？`,choices:[{id:`weather`,label:`天氣報告`},{id:`ferry`,label:`船務台`},{id:`tram`,label:`電車總站`}],answer:[`ferry`],clue:`周伯想問船期和留位。對講機旁的字條寫着負責這兩件事的頻道。`,retry:`對面傳來另一段廣播。周伯指指船期表：「我哋要搵管船期嗰位。」`,success:`「尾班船照常，等埋你哋。」周伯把信摺好，留下第一句晚安：「碼頭有位，慢慢嚟。」下一封寫着「電車街，阿澄收」，裏面是他曾答應送給阿澄的一張舊車票。你把信放進郵袋，沿着叮叮聲出發。`,keepsake:{name:`周伯的留位回信`,icon:`✉`},next:`tram`},tram:{title:`第二封 · 車票上的叮叮`,npc:`阿澄`,greeting:`阿澄拆信，看見自己第一天開電車時給周伯的車票。「原來佢一直留住。」信背寫着當年的約定：兩聲短鈴，停一拍，就是「我收工喇」。她把小車鈴遞給你：「幫我回佢一句。」`,action:`替阿澄敲回信`,prompt:`用車票背面的節拍回信：兩聲短鈴，然後停一拍。相同動作可以連着按。`,choices:[{id:`ding`,label:`敲一下短鈴`},{id:`rest`,label:`停一拍`},{id:`long`,label:`敲一聲長鈴`}],answer:[`ding`,`ding`,`rest`],clue:`先敲兩下短鈴，再停一拍，讓最後一聲慢慢散開。`,retry:`阿澄用指尖敲兩下車票，停住，笑着等你再試。`,success:`叮、叮，街角安靜了一拍。阿澄記下第二句晚安：「今日順路，陪你返去。」她認出下一封是自己寫給蓮姨的信，舊地址只畫着一扇藍門，門把繫了紅線。「藍屋嗰盆花，唔知開咗未？」`,keepsake:{name:`阿澄的叮叮車票`,icon:`♫`},next:`blue`},blue:{title:`第三封 · 藍門旁的花`,npc:`蓮姨`,greeting:`「信封得幅畫？嗰陣我搬上搬落，門牌都未釘好。」蓮姨指着騎樓下三道門。「阿澄話怕認錯，幫我喺門把繫咗條紅線。你搵到嗰道門，我哋就坐低拆信。」`,action:`認一認信上的門`,prompt:`信封畫着藍門，門把上垂下一條紅線。三道門裏，哪道與畫上的記號相同？`,choices:[{id:`brass`,label:`門環有銅牌的木門`},{id:`red`,label:`把手繫着紅線的木門`},{id:`bead`,label:`門邊掛着珠簾的小門`}],answer:[`red`],clue:`找門把上的紅線，別把銅牌和珠簾當成信上的記號。`,retry:`蓮姨把畫轉正：「睇門把呢度。條線仲喺度㗎。」`,success:`蓮姨在門旁拆開信。阿澄只寫了幾行，問她搬屋累不累、那盆花開了沒有。窗台的花已經開過兩回。她留下第三句晚安：「花開咗，留一盆俾你。」下一封是她寄給九龍美姐的茶聚邀請；渡過海，就能在夜檔找到人。`,keepsake:{name:`蓮姨的花箋`,icon:`✿`},next:`market`},market:{title:`第四封 · 等你收檔`,npc:`美姐`,greeting:`美姐把信靠在磅秤邊，先抹乾手才拆。「蓮姨約我飲茶，我以為佢搬遠咗唔記得我。」客人還在等最後一包魚蛋。她笑起來：「幫我磅好交俾客，等佢出去先落閘。今晚唔趕你走。」`,action:`幫美姐完成最後一單`,prompt:`先完成客人的訂單，再收檔。按順序選出兩件事，讓美姐安心去赴約。`,choices:[{id:`shutter`,label:`等客人離開，拉低鐵閘`},{id:`sweep`,label:`先把門邊的招牌收走`},{id:`scale`,label:`磅好魚蛋，交給客人`}],answer:[`scale`,`shutter`],clue:`客人仍在等魚蛋。先磅好交貨，等他離開，再把鐵閘拉下。`,retry:`美姐扶住磅秤：「最後一位都要招呼好，唔急。」`,success:`客人拎着魚蛋走了，美姐拉下鐵閘，添上第四句晚安：「留咗熱嘢，返到就食。」下一封是她寫給山頂守山人的，信裏夾着一張維港相片。她替你指向對岸：「搭船返中環，再沿山路上去。佢又會睇海睇到唔記得食飯。」`,keepsake:{name:`美姐的暖食便箋`,icon:`▤`},next:`peak`},peak:{title:`第五封 · 相片以外的燈`,npc:`守山人`,greeting:`守山人拆開美姐的信，摸摸相片的邊角。「呢張係我哋第一次一齊搭尾班船。」相片背面寫着：「下次別只看照片，找水面上那點會移動的暖白燈，一齊落山。」他把望遠鏡讓給你。`,action:`找相片裏的那班船`,prompt:`海港亮起三處燈光。哪一道符合信上「貼着水面移動，身後拖着倒影」的描述？`,choices:[{id:`ridge`,label:`山腰公路上排成一線的燈`},{id:`water`,label:`水面上移動的暖白小光`},{id:`street`,label:`街角招牌閃動的紅燈`}],answer:[`water`],clue:`山路和招牌都不會隨水移動。留意暖白小光後面那一截倒影。`,retry:`守山人把望遠鏡移低一點：「相片下面嗰片海，今晚都仲喺度。」`,success:`小輪從海面緩緩駛過。守山人收起相片，寫下第五句晚安：「一齊落山，唔使等我。」最後一封是他寄給海角阿新的。信背還記着舊聚會的開場：先用對講機叫街坊，敲兩聲短鈴，再亮起燈塔的燈。他請你把這個約定也帶去。`,keepsake:{name:`守山人的維港相片`,icon:`◇`},next:`lighthouse`},lighthouse:{title:`第六封 · 未寄出的晚安`,npc:`航標阿新`,greeting:`阿新讀完守山人的信，從櫃裏取出一套舊茶杯。「原來嗰晚唔係冇人記得。」五句晚安已記在你的手簿上。他添上最後一句：「燈留住，你慢慢返。」今晚就照舊約定，叫街坊一起到碼頭喝茶。`,action:`把六句晚安送出去`,prompt:`按信背的約定召集街坊：先讓大家聽見呼喚，再敲熟悉的車鈴，最後亮燈。`,choices:[{id:`light`,label:`亮起燈塔的燈`},{id:`bell`,label:`敲兩下短鈴`},{id:`radio`,label:`用對講機呼喚街坊`}],answer:[`radio`,`bell`,`light`],clue:`對講機先叫齊大家，短鈴回應阿澄的約定，最後亮燈，讓晚歸的人看見海岸。`,retry:`阿新把手放在燈掣旁：「先叫一聲，等大家聽到，再一齊亮燈。」`,success:`六句晚安沿着港灣傳開。燈塔亮起，小輪慢慢靠岸；周伯在對講機裏數好座位，美姐說熱茶正好。六封晚了一年的信，終於都有了回音。阿新把空郵袋還給你：「多謝郵差。你嗰杯都留咗。」今晚，輪到你坐下來聽街坊聊天。`,keepsake:{name:`街坊的六句晚安`,icon:`✷`},next:null}},Ed=[{id:`ferry-token`,lon:29,lat:-15,name:`欄杆下的舊票根`,title:`多買的一程`,greeting:`票根夾在欄杆下面，背面寫着：「返程嗰張都買埋，唔使急住講再見。」旁邊畫了兩個並排的小人。你把這句話記進手簿，將票根放回避雨的簷下。`,keepsake:{name:`留給同行人的票根`,icon:`▧`}},{id:`sign-painter`,lon:151,lat:3,name:`招牌油漆未乾`,person:`棠叔`,title:`寫給夜歸人的字`,greeting:`棠叔替茶餐廳補上「歡迎」兩個字，筆尖還沾着朱紅色。「老闆話唔使寫收工時間。有人夜返，見到盞燈，知仲有杯熱奶茶。」他給你在手簿角落蓋了一個小小的「安」字。`,keepsake:{name:`棠叔手寫的安字`,icon:`✎`}},{id:`ridge-postcard`,lon:331,lat:-30.8,name:`石牆上的壓花明信片`,title:`寄給下一個行山的人`,greeting:`明信片用小石壓在山徑旁，收件人一欄寫着「下一個走到這裏的人」。背面是一朵壓平的小花，和一句「行攰就抖吓，個海唔會走」。你記下花的模樣，把卡片留給下一位。`,keepsake:{name:`山徑的壓花晚安`,icon:`✿`}}],Dd=Math.PI*2,Od=(e,t,n)=>Math.max(t,Math.min(n,e)),kd=e=>e?.isVector3&&Number.isFinite(e.x+e.y+e.z),Ad=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function jd({legReach:e=.28,maxAnchorDistance:t=e*.66,maxStepHeight:n=e*.42,turnRelease:r=.78,blendIn:i=34,blendOut:a=22,maxPelvisDrop:o=e*.12,maxPelvisRise:s=e*.07,resolveSupport:c=()=>null}={}){let l=new J,u=new Ot,d=new Tt,f=new q,p=new q,m=new q,h=new q,g=[0,1].map(e=>({index:e,target:new q,normal:new q,weight:0,lockWeight:0,phase:0,stance:!1,contact:!1,mode:`free`,reason:null,anchor:new q,anchorNormal:new q,anchorHeading:new q,localPoint:new q,localNormal:new q,localHeading:new q,supportId:null,actual:new q,measured:!1,stableSupport:!1,totalDrift:0,hasAnchor:!1,releaseTime:0,age:0,drift:null,maxDrift:0,samples:0})),_={feet:g,pelvisOffset:0,state:`idle`},v=0;function y(e,t){e.hasAnchor&&e.mode!==`releasing`&&(e.mode=`releasing`,e.reason=t,e.releaseTime=0)}function b(e,t){if(e.anchor.copy(t.point),e.anchorNormal.copy(t.normal).normalize(),e.anchorHeading.copy(p),e.supportId=t.supportId??null,e.supportId!==null){if(!t.matrixWorld?.isMatrix4||!t.matrixWorld.elements.every(Number.isFinite)||Math.abs(t.matrixWorld.determinant())<1e-10)return!1;l.copy(t.matrixWorld).invert(),e.localPoint.copy(t.point).applyMatrix4(l),e.localNormal.copy(e.anchorNormal).applyMatrix3(u.getNormalMatrix(l)).normalize(),e.localHeading.copy(p).transformDirection(l)}return e.hasAnchor=!0,e.mode=`planted`,e.reason=null,e.age=0,e.drift=null,!0}function x(e){if(!e.hasAnchor||e.supportId===null)return!0;let t=c(e.supportId),n=t?.isMatrix4?t:t?.matrixWorld;return!n?.isMatrix4||!n.elements.every(Number.isFinite)||Math.abs(n.determinant())<1e-10?!1:(e.anchor.copy(e.localPoint).applyMatrix4(n),e.anchorNormal.copy(e.localNormal).applyMatrix3(u.getNormalMatrix(n)).normalize(),e.anchorHeading.copy(e.localHeading).transformDirection(n),!0)}function S(){_.pelvisOffset=0,_.state=`idle`,v=0;for(let e of g)e.hasAnchor=e.contact=e.stance=!1,e.mode=`free`,e.reason=null,e.supportId=null,e.weight=e.lockWeight=e.age=e.releaseTime=e.maxDrift=e.samples=0,e.drift=null,e.measured=e.stableSupport=!1,e.totalDrift=0}function C({feet:c,normal:l,heading:u,phase:C=0,strength:w=0,run:T=0,delta:E=0,speed:D=0,angularSpeed:O=0,active:k=!0,grounded:A=!0,interacting:j=!1,hips:M=null,querySurface:N,canReach:P}={}){let F=Number.isFinite(E)?Od(E,0,.25):0;if(!Array.isArray(c)||c.length!==2||!c.every(kd)||!kd(l)||l.lengthSq()<.1)return S(),_;f.copy(l).normalize(),kd(u)?p.copy(u).addScaledVector(f,-u.dot(f)):p.set(1,0,0).addScaledVector(f,-f.x),p.lengthSq()<1e-8&&p.set(0,0,1).addScaledVector(f,-f.z),p.normalize();let I=k&&A&&Number.isFinite(D)&&D>.005,ee=k&&A&&!I&&Number.isFinite(O)&&Math.abs(O)>.45,L=I||ee,te=Number.isFinite(C)?(C/Dd%1+1)%1:0,ne=.52-.02*Od(Number.isFinite(T)?T:0,0,1);_.state=j?`interact`:A?I?`walking`:ee?`turning`:`standing`:`airborne`;let R=[null,null],re=c.map((e,t)=>{let r=N?.(e,f,t),i=r&&kd(r.point)&&kd(r.normal)&&r.normal.lengthSq()>.1&&r.normal.clone().normalize().dot(f)>.25&&Math.abs(m.subVectors(r.point,e).dot(f))<=n;return i&&P?.(r.point,r.normal,t)===!1?(R[t]=`leg-reach`,null):i?r:null}),ie=[];for(let n of g){n.phase=(te+n.index*.5)%1,n.stance=A&&(!L||n.phase<=ne);let i=re[n.index];if(!A)y(n,`airborne`);else if(!x(n))y(n,`support-lost`);else if(!n.stance)y(n,`swing`);else if(!i)y(n,R[n.index]??`no-surface`);else if(n.hasAnchor&&n.mode===`planted`){d.setFromUnitVectors(n.anchorNormal,f),h.copy(n.anchorHeading).applyQuaternion(d).normalize();let i=Math.acos(Od(h.dot(p),-1,1)),a=n.anchor.distanceTo(c[n.index]),o=P?.(n.anchor,n.anchorNormal,n.index)===!1||kd(M?.[n.index])&&n.anchor.distanceTo(M[n.index])>e*.985;o||a>t?y(n,o?`leg-reach`:`stride-reach`):i>r&&ie.push({foot:n,error:a+i*e,reason:`turn`})}}!g.some(e=>e.mode===`releasing`)&&ie.length&&(ie.sort((e,t)=>t.error-e.error||(e.foot.index===v?-1:1)),y(ie[0].foot,ie[0].reason),v=1-ie[0].foot.index);let z=0,ae=0;for(let e of g){let t=c[e.index],r=re[e.index];if(e.mode===`releasing`&&(e.releaseTime+=F,e.lockWeight=Ad(e.lockWeight,0,a,F),(e.lockWeight<.015||e.releaseTime>.24)&&(e.lockWeight=0,e.hasAnchor=!1,e.supportId=null,e.mode=`free`)),!e.hasAnchor&&e.stance&&r&&e.mode===`free`&&b(e,r),e.mode===`planted`&&(e.age+=F,e.lockWeight=Ad(e.lockWeight,1,i,F),e.lockWeight>.999&&(e.lockWeight=1)),e.target.copy(t),e.normal.copy(r?.normal??f).normalize(),A&&r){let i=m.subVectors(r.point,t).dot(e.normal);i>0&&e.target.addScaledVector(e.normal,Math.min(n,i))}e.hasAnchor&&(e.target.lerp(e.anchor,e.lockWeight),e.normal.lerp(e.anchorNormal,e.lockWeight).normalize()),e.weight=A&&(r||e.hasAnchor)?1:0,e.contact=e.mode===`planted`&&e.lockWeight>.95,e.stableSupport=e.contact&&(!L||e.phase>.1&&e.phase<ne-.1),e.contact&&(z+=m.subVectors(e.target,t).dot(f),ae++),e.stableSupport||(e.drift=null)}let oe=ae?Od(z/ae,-o,s):0;return _.pelvisOffset=Ad(_.pelvisOffset,oe,15,F),_}function w(e){for(let t of g){let n=e?.[t.index];t.measured=kd(n),t.measured&&t.actual.copy(n),!t.stableSupport||!t.measured?t.drift=null:(m.subVectors(n,t.anchor),m.addScaledVector(t.anchorNormal,-m.dot(t.anchorNormal)),t.drift=m.length(),t.maxDrift=Math.max(t.maxDrift,t.drift),t.totalDrift+=t.drift,t.samples++)}}function T(){return{state:_.state,pelvisOffset:_.pelvisOffset,feet:g.map(e=>({index:e.index,phase:e.phase,stance:e.stance,mode:e.mode,reason:e.reason,lockWeight:e.lockWeight,contact:e.contact,stableSupport:e.stableSupport,anchor:e.hasAnchor?e.anchor.toArray():null,normal:e.normal.toArray(),target:e.target.toArray(),supportId:e.supportId,drift:e.drift,actual:e.measured?e.actual.toArray():null,maxDrift:e.maxDrift,meanDrift:e.samples?e.totalDrift/e.samples:null,measuredSamples:e.samples}))}}return{update:C,measure:w,reset:S,snapshot:T,get result(){return _}}}function Md({surfaceRadius:e,queryGround:t}={}){let n=new J,r=new J,i=new q,a=new q,o=new q,s=new q,c=new q,l=`passenger-ferry-deck`,u=!1;function d(t){if(u=!!(t&&t.rider.speed<=.005),!u)return;let c=t.boat;i.copy(c.direction).normalize(),a.copy(c.heading).addScaledVector(i,-c.heading.dot(i)).normalize(),o.crossVectors(i,a).normalize(),s.copy(i).multiplyScalar(e(i)+(c.lift??.08)),n.makeBasis(o,i,a).setPosition(s),r.copy(n).invert()}function f(e){return u&&(c.copy(e).applyMatrix4(r),Math.abs(c.x)<=.533&&c.z>=-.28&&c.z<=1.2&&Math.abs(c.y-.8405)<.16)?{point:new q(c.x,.8405,c.z).applyMatrix4(n),normal:i.clone(),supportId:l,matrixWorld:n}:t?.(e)??null}return{update:d,query:f,resolve:e=>u&&e===l?n:null,get active(){return u},get matrixWorld(){return u?n:null}}}function Nd(e){let t=new Cn;t.name=`foot-support-debug`,t.visible=!1,t.userData.cameraObstacle=!1,e.add(t);let n=new ko(.013,6,4),r=[5758932,7658874,0xffad54].map(e=>new Vr({color:e,depthTest:!1,transparent:!0,opacity:.9})),i=new ji({color:0xf9eab5,depthTest:!1,transparent:!0,opacity:.9}),a=[0,1].map(()=>{let e=new X(n,r[0]),a=new X(n,r[1]),o=new Tr;o.setAttribute(`position`,new Y(new Float32Array(9),3));let s=new zi(o,i);return t.add(e,a,s),{target:e,anchor:a,line:s}});return{setVisible(e){t.visible=!!e},update(e){t.visible&&e&&e.feet.forEach((e,t)=>{let{target:n,anchor:i,line:o}=a[t];if(n.position.fromArray(e.actual??e.target),i.visible=o.visible=!!e.anchor,!e.anchor)return;i.position.fromArray(e.anchor),i.material=e.contact?r[1]:r[2];let s=o.geometry.attributes.position;s.setXYZ(0,...e.actual??e.target),s.setXYZ(1,...e.anchor),s.setXYZ(2,...e.anchor.map((t,n)=>t+e.normal[n]*.085)),s.needsUpdate=!0,o.geometry.computeBoundingSphere()})},dispose(){e.remove(t),n.dispose(),r.forEach(e=>e.dispose()),i.dispose(),a.forEach(({line:e})=>e.geometry.dispose())}}}var Pd=3.2,Fd=1.9,Id=4,Ld=.12;function Rd(e,t){let n=G.clamp(e.dot(t),-1,1),r=Math.acos(n),i=t.clone().addScaledVector(e,-n);return i.lengthSq()<1e-12&&(i.set(0,1,0),Math.abs(e.y)>.95&&i.set(1,0,0),i.addScaledVector(e,-i.dot(e))),{from:e,angle:r,direction:i.normalize()}}function zd(e,t,n,r){let i=Math.cos(t),a=Math.sin(t);n.copy(e.from).multiplyScalar(i).addScaledVector(e.direction,a),r?.copy(e.direction).multiplyScalar(i).addScaledVector(e.from,-a)}function Bd(e,t,n){let r=new q,i=e.y*t.y>0,a=t.y<0,o=e=>G.radToDeg(Math.atan2(e.x,e.z));function s(e){let t=o(e);if(Math.abs(t)>76)return 1/0;let n=G.radToDeg(Math.asin(G.clamp(e.y,-1,1))),r=wd(t);return a?r.south-n:n-r.north}function c(e,t){let a=Rd(e,t),o=Math.max(1,Math.ceil(a.angle*18/Ld)),c=i?s(e):1/0,l=i?s(t):1/0,u=G.radToDeg(a.angle)/o;for(let e=1;e<=o;e+=1){if(zd(a,a.angle*e/o,r),!n(r))return!1;let t=Math.min(Fd,c+u*e*.55,l+u*(o-e)*.55);if(i&&s(r)+.015<t)return!1}return!0}if(c(e,t)||!i)return[t];let l=o(e),u=o(t),d=G.euclideanModulo(u-l+180,360)-180,f=Math.max(1,Math.ceil(Math.abs(d)/Id)),p=[e];for(let e=0;e<=f;e+=1){let t=l+d*e/f,n=wd(t),r=a?n.south-Pd:n.north+Pd;p.push(yd(t,r))}p.push(t);let m=[];for(let e=0;e<p.length-1;){let n=p.length-1;for(;n>e&&!c(p[e],p[n]);)--n;if(n===e)return[t];m.push(p[n]),e=n}return m}var Vd=.36,Hd=.04,Ud=new q(0,1,0),Wd=new q(1,0,0),Gd=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Kd=class{items=[];push(e,t){let n={id:e,score:t},r=this.items.length;for(this.items.push(n);r>0;){let e=r-1>>1;if(this.items[e].score<=t)break;this.items[r]=this.items[e],r=e}this.items[r]=n}pop(){let e=this.items[0],t=this.items.pop();if(this.items.length){let e=0;for(;e*2+1<this.items.length;){let n=e*2+1;if(n+1<this.items.length&&this.items[n+1].score<this.items[n].score&&(n+=1),this.items[n].score>=t.score)break;this.items[e]=this.items[n],e=n}this.items[e]=t}return e}};function qd(e){let t=new q,n=new q,r=new q,i=new q,a=new q,o=null,s=[];function c(i,a){let o=Rd(i,a),s=Math.max(1,Math.ceil(o.angle*18/.035));n.crossVectors(o.from,o.direction).normalize();for(let i=1;i<=s;i+=1){if(zd(o,o.angle*i/s,t),!e(t))return!1;let a=Math.min(.045,o.angle*18*Math.min(i,s-i)/s*.5)/18;if(a>1e-8&&(r.copy(t).multiplyScalar(Math.cos(a)).addScaledVector(n,Math.sin(a)),!e(r)||(r.copy(t).multiplyScalar(Math.cos(a)).addScaledVector(n,-Math.sin(a)),!e(r))))return!1}return!0}function l(e,t){let n=e;for(let e of t){if(!c(n,e))return!1;n=e}return t.length>0}function u(t,n=2.2){if(!t||!Number.isFinite(t.lengthSq())||t.lengthSq()<1e-12)return null;let r=t.clone().normalize(),o=(Math.abs(r.y)>.95?Wd:Ud).clone();o.addScaledVector(r,-o.dot(r)).normalize();let s=new q().crossVectors(o,r).normalize();function c(t){if(!e(t))return!1;let n=.16/18;for(let r=0;r<8;r+=1){let i=r*Math.PI/4;if(a.copy(t).multiplyScalar(Math.cos(n)).addScaledVector(o,Math.cos(i)*Math.sin(n)).addScaledVector(s,Math.sin(i)*Math.sin(n)).normalize(),!e(a))return!1}return!0}if(c(r))return r;if(!Number.isFinite(n)||n<=0)return null;let l=Math.ceil(n/Hd);for(let e=1;e<=l;e+=1){let t=Math.min(n,e*Hd),a=t/18,l=Math.max(8,Math.ceil(2*Math.PI*t/Hd));for(let e=0;e<l;e+=1){let t=e*2*Math.PI/l;if(i.copy(r).multiplyScalar(Math.cos(a)).addScaledVector(o,Math.cos(t)*Math.sin(a)).addScaledVector(s,Math.sin(t)*Math.sin(a)),c(i))return i.clone()}}return null}function d(e,t){let n=[],r=e;for(let e=0;e<t.length;){let i=t.length-1;for(;i>e&&!c(r,t[i]);)--i;if(!c(r,t[i]))return[];n.push(t[i]),r=t[i],e=i+1}return n}function f(t,n,r){let i=t.clone().add(n);i.lengthSq()<1e-8&&i.copy(Math.abs(t.y)>.95?Wd:Ud).addScaledVector(t,-i.dot(t)),i.normalize();let a=(Math.abs(i.y)>.95?Wd:Ud).clone();a.addScaledVector(i,-a.dot(i)).normalize();let o=new q().crossVectors(a,i).normalize();function s(e){let t=G.clamp(i.dot(e),-1,1),n=Math.acos(t),r=n<1e-9?18:n*18/Math.sin(n);return{x:e.dot(o)*r,y:e.dot(a)*r}}let l=s(t),u=s(n),f=Math.floor((Math.min(l.x,u.x)-r)/Vd)*Vd,p=Math.floor((Math.min(l.y,u.y)-r)/Vd)*Vd,m=Math.ceil((Math.max(l.x,u.x)+r-f)/Vd)+1,h=Math.ceil((Math.max(l.y,u.y)+r-p)/Vd)+1,g=m*h;if(g>65e3)return[];let _=Array(g),v=new Int8Array(g),y=new Uint8Array(g),b=new Float64Array(g).fill(1/0),x=new Int32Array(g).fill(-1),S=new Kd;function C(t){if(!_[t]){let n=f+t%m*Vd,r=p+Math.floor(t/m)*Vd,s=Math.hypot(n,r);if(s>=Math.PI*18*.98)return v[t]=-1,null;let c=s/18,l=s>1e-9?Math.sin(c)/s:1/18,u=i.clone().multiplyScalar(Math.cos(c)).addScaledVector(o,n*l).addScaledVector(a,r*l).normalize();_[t]=u,v[t]=e(u)?1:-1}return v[t]===1?_[t]:null}function w(e,t){return Math.acos(G.clamp(e.dot(t),-1,1))*18}let T=Math.round((l.x-f)/Vd),E=Math.round((l.y-p)/Vd);for(let e=-2;e<=2;e+=1)for(let r=-2;r<=2;r+=1){let i=T+r,a=E+e;if(i<0||i>=m||a<0||a>=h)continue;let o=a*m+i,s=C(o);s&&c(t,s)&&(b[o]=w(t,s),S.push(o,b[o]+w(s,n)))}let D=0;for(;S.items.length&&D<24e3;){let{id:e}=S.pop();if(y[e])continue;y[e]=1,D+=1;let r=_[e];if(w(r,n)<Vd*2.5&&c(r,n)){let r=[n.clone()];for(let t=e;t!==-1;t=x[t])r.push(_[t]);return r.reverse(),d(t,r)}let i=e%m,a=Math.floor(e/m);for(let[t,o]of Gd){let s=i+t,l=a+o;if(s<0||s>=m||l<0||l>=h)continue;let u=l*m+s;if(y[u])continue;let d=C(u);if(!d)continue;let f=b[e]+w(r,d);f>=b[u]||!c(r,d)||(b[u]=f,x[u]=e,S.push(u,f+w(d,n)))}}return[]}function p(t,n){if(!e(t)||!e(n))return[];if(t.distanceToSquared(n)<1e-12)return[n.clone()];if(o?.distanceToSquared(n)<1e-10){for(let e=s.length-1;e>=0;--e)if(c(t,s[e]))return s.slice(e).map(e=>e.clone())}let r=Bd(t,n,e),i=l(t,r)?r:[];if(!i.length){for(let e of[3.2,6.4,9.6])if(i=f(t,n,e),i.length)break}return i.length?(o=n.clone(),s=i.map(e=>e.clone()),i):[]}return{nearestWalkable:u,findRoute:p}}var Jd=.34,Yd=Jd/.98,Xd=2.15*Yd,Zd=.46*Yd,Qd=.1,$d=.64,ef=.085,tf=.095,nf=.035,rf=.065,af=.8*Yd,of=.7,sf=4.2*Yd,cf=6.1*Yd,lf=1.05,uf=.035,df=Math.PI*2,ff=.393,pf=.398,mf=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),hf=(e,t,n)=>e+(t-e)*n,gf=e=>{let t=mf(e);return t*t*(3-2*t)};function _f(e={}){return{thigh:Number.isFinite(e.thigh)&&e.thigh>0?e.thigh:ff,shin:Number.isFinite(e.shin)&&e.shin>0?e.shin:pf}}function vf(e,t={}){let{thigh:n,shin:r}=_f(t),i=(n+r)/.791,a=Number.isFinite(t.strideScale)&&t.strideScale>0?t.strideScale:1;return{reach:(t.reach??hf(.46,.54,e)*i)*a,stance:hf(.52,.5,e),clearance:t.clearance??hf(.056,.095,e)*i}}function yf(e=1,t=0,n={}){let{reach:r,stance:i}=vf(mf(t),n);return 2*r*mf(e)/i}function bf(e,t,n){let r=2*t/n;if(e<=n)return t-r*e;let i=(e-n)/(1-n),a=i*i,o=a*i,s=-r*(1-n);return(2*o-3*a+1)*-t+(-2*o+3*a)*t+(2*o-3*a+i)*s}function xf(e,t){return e<.1?hf(-.12,0,gf(e/.1)):e<t-.1?0:e<=t?.22*gf((e-t+.1)/.1):hf(.22,-.12,gf((e-t)/(1-t)))}function Sf(e,t,n=0,r={}){let{thigh:i,shin:a}=_f(r),o=mf(t),s=mf(n)*o,c=o>0&&Number.isFinite(e)?(e%df+df)%df:0,{reach:l,stance:u,clearance:d}=vf(s,r),f={x:-.022*o-.018*s,y:.02*Math.cos(c)*o,z:hf(.009,.012*Math.sin(c),o)},p=[0,1].map(e=>{let t=e===0?-1:1,n=(c/df+e*.5)%1,r=n<=u,p=e===0?-.028:-.012,m=e===0?.055:.085,h=(-i*Math.sin(p)-a*Math.sin(p+m))*(1-o)+bf(n,l*o,u),g=hf(m,.075+.07*Math.sin(Math.PI*Math.min(n,u)/u)**2,o),_=i**2+a**2+2*i*a*Math.cos(g),v=r?0:d*o*Math.sin(Math.PI*(n-u)/(1-u))**2,y=-Math.sqrt(Math.max(.01,_-h*h))+v,b=Math.max(-1,Math.min(1,(y*y+h*h-i**2-a**2)/(2*i*a))),x=Math.acos(b),S=Math.atan2(-h,-y)-Math.atan2(a*Math.sin(x),i+a*Math.cos(x))-f.x,C=xf(n,u)*o,w=c+e*Math.PI-.24;return{phase:n,stance:r,ankle:{y,z:h},hip:S,knee:x,foot:C-S-x-f.x,solePitch:C,roll:t*.01,arm:hf(e===0?-.105:-.055,-.075+hf(.29,.39,s)*Math.cos(w),o),armYaw:-t*.035,armRoll:t*hf(e===0?.065:.045,.045,o),elbow:-(e===0?.23:.28)-(.5-.5*Math.cos(w))*hf(.16,.28,s)*o}});return{body:f,shift:{x:-.012*Math.sin(c)*o,z:0},head:{x:.008*o,y:-f.y*.55,z:-f.z*.5},bag:{x:.015*o*Math.sin(c*2-.35),z:-.022*Math.sin(c-.22)*o},legs:p}}var Cf=Math.PI*2,wf=e=>Math.max(0,Math.min(1,e)),Tf=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function Ef(e){let t=Number.isFinite(e)?Math.max(0,Math.min(.25,e)):0,n=Math.ceil(t*60);return{elapsed:t,steps:n,stepDelta:n?t/n:0}}function Df(e,t,n){let r=Math.hypot(e,t);if(!Number.isFinite(r+n)||r<1e-8||n<=0)return[];let i=[];return Math.abs(e)>1e-8&&i.push({x:Math.sign(e),y:0,speed:n*Math.abs(e)/r}),Math.abs(t)>1e-8&&i.push({x:0,y:Math.sign(t),speed:n*Math.abs(t)/r}),i.sort((e,t)=>t.speed-e.speed)}function Of({scale:e=Jd,walkSpeed:t=sf,runSpeed:n=cf,gait:r={},phase:i=0}={}){let a=Number.isFinite(i)?(i%Cf+Cf)%Cf:0,o=0,s=0,c=`idle`,l=`idle`,u=0;return{get phase(){return a},get strength(){return o},get run(){return s},get state(){return c},get transition(){return{from:l,to:c,progress:Math.min(1,u/.16)}},reset(){a=0,o=0,s=0,c=l=`idle`,u=0},advance(i,d,{active:f=!0,grounded:p=!0,reducedMotion:m=!1,angularSpeed:h=0,interacting:g=!1}={}){let _=Number.isFinite(d)?Math.max(0,Math.min(.25,d)):0,v=Number.isFinite(i)?Math.max(0,i):0,y=f&&p&&v>.005,b=f&&p&&!y&&Number.isFinite(h)&&Math.abs(h)>.45,x=y?Math.sqrt(wf(v/t)):b?Math.min(.26,Math.abs(h)*.08):0;if(o=Tf(o,x,y?15:22,_),s=Tf(s,y?wf((v-t)/Math.max(.001,n-t)):0,12,_),y){let t=yf(Math.max(.08,o),s*o,r)*e;a=(a+v*_*Cf/t)%Cf}else b&&(a=(a+Math.abs(h)*_*1.5)%Cf);o<1e-4&&(o=0);let S=g?`interact`:p?y?o<x*.8?`start`:s>.35?`run`:`walk`:b?`turn`:o>.015?`stop`:`idle`:`airborne`;return S===c?u+=_:(l=c,c=S,u=0),Math.sin(a)*o*(m?.28:.59)}}}var kf=G.clamp,Af=[{id:`pier-waiting`,activity:`等船、看船、離開候船處`,points:[{name:`碼頭入口`,at:[-4,-19.5]},{name:`候船點`,at:[.5,-20]},{name:`碼頭外側`,at:[5,-20]}]},{id:`promenade`,activity:`沿海散步、欄杆旁停留、折返`,points:[{name:`海邊步道`,at:[-14,-19]},{name:`望海欄杆`,at:[-9,-18.5]},{name:`步道出口`,at:[-4.5,-21.5]}]},{id:`tram-market`,activity:`店門、街邊攤位、返回街角`,points:[{name:`電車街店門`,at:[14,-26.5]},{name:`街邊停留處`,at:[19,-26]},{name:`候車亭外側`,at:[24,-27.5]}]}],jf=[{coat:0xa57453,pants:5071452,hat:7693129,skin:0xc99170},{coat:7046801,pants:4541779,hat:0xddd0a7,skin:0xddaa83},{coat:9990507,pants:5790792,hat:0x9a8059,skin:0xb7805e},{coat:9015654,pants:4741988,hat:6188388,skin:0xd6a27a},{coat:0xc2a36b,pants:6840936,hat:9268828,skin:0xbd8c6d},{coat:6847859,pants:5984337,hat:0xc4ad7a,skin:0xe1b291}],Mf=(e,t,n)=>Math.acos(kf(e.dot(t),-1,1))*n;function Nf({id:e,normal:t,heading:n,peers:r=[],playerNormal:i,radius:a=18,lastArrivalAt:o=0}){let s=new q().crossVectors(t,n).normalize(),c=new q,l=1,u=0,d=null;if(i?.isVector3){let e=Mf(t,i,a);c.copy(i).addScaledVector(t,-i.dot(t)),e<.85&&(c.dot(n)>=-.005||e<.28)&&(l=Math.min(l,kf((e-.28)/.52,0,1)),u=c.dot(s)>=0?-1:1,d=`player`)}for(let i of r){if(i.id===e||!i.normal?.isVector3||i.enabled===!1)continue;let r=Mf(t,i.normal,a);if(r>.72||(c.copy(i.normal).addScaledVector(t,-i.normal.dot(t)),c.dot(n)<-.003&&r>.23))continue;let s=i.lastArrivalAt??0,f=o>s||o===s&&e>i.id,p=f?kf((r-.31)/.4,0,.75):kf((r-.22)/.27,0,1);p<l&&(l=p,u=+!!f,d=f?`neighbour-priority`:`personal-space`)}return{speedScale:l,side:u,reason:d}}function Pf({scene:e,makeCharacter:t,groundRadius:n,querySurface:r,canWalk:i,protectedZones:a=[],radius:o=18}={}){if(!e||typeof t!=`function`||typeof i!=`function`)throw TypeError(`Street life needs scene, character factory and walkability`);let s=new Map,c=new Map,l=[],u=new J;new Tt;let d=new Tt,f=new q,p=new q,m=new q,h=new q,g=new q,_=new q,v=new q,y=new q,b=new q,x=new q,S=0,C=.25,w=0,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=e=>a.every(t=>!t.normal?.isVector3||Mf(e,t.normal,o)>=(t.radius??.48)),N=e=>M(e)&&i(e);function P(e){if(!M(e))return!1;let t=`${Math.round(e.x*5e4)},${Math.round(e.y*5e4)},${Math.round(e.z*5e4)}`;return s.has(t)||s.set(t,!!i(e)),s.get(t)}let F=qd(P),I=performance.now(),ee=Af.map(e=>({...e,points:e.points.map((t,n)=>({id:`${e.id}:${n}`,name:t.name,normal:F.nearestWalkable(yd(...t.at),2.2)})).filter(e=>e.normal)})).filter(e=>e.points.length>=2);for(let e of ee)e.graph=ne(e.points);A=performance.now()-I;let L=[];for(let n=0;n<6&&ee.length;n++){let r=ee[Math.floor(n/2)%ee.length],i=n%2,a=t({...jf[n],variant:`pedestrian-${n}`,accessory:null,scale:[.32,.35,.31,.34,.33,.36][n]});a.root.name=`street-neighbour-${n}`,a.root.userData.cameraObstacle=!1,a.root.userData.pedestrianId=n,e.add(a.root);let o=a.dimensions??{},s=o.scale??[.32,.35,.31,.34,.33,.36][n],c=o.gait??{thigh:o.thigh??.393,shin:o.shin??.398},l={id:n,actor:a,family:r,node:i,destination:i,direction:n%2?-1:1,normal:r.points[i].normal.clone(),heading:new q,enabled:!0,route:[],routeIndex:0,state:`waiting`,wait:1.3+n*.7,waited:0,waitReason:null,recoveryUntil:0,recoveries:0,distanceTravelled:0,maxFrameTravel:0,arrivals:0,lastArrivalAt:0,destinationsVisited:new Set([i]),cornerBest:1/0,stalledFor:0,speed:.33+n%3*.055,actualSpeed:0,poseTime:1,cycle:Of({scale:s,walkSpeed:4.2*s,runSpeed:6.1*s,gait:c,phase:n*1.37}),support:jd({legReach:((c.thigh??.393)+(c.shin??.398))*s,maxPelvisDrop:.035*s,maxPelvisRise:.035*s})};l.heading.copy(Rd(l.normal,r.points[(i+1)%r.points.length].normal).direction),L.push(l),ie(l),a.pose(0,0,0,{phase:l.cycle.phase,strength:0,run:0})}function te(e,t){let n=Rd(e,t),r=Math.max(1,Math.ceil(n.angle*o/.035));for(let e=1;e<=r;e++)if(zd(n,n.angle*e/r,g),!N(g))return!1;return!0}function ne(e){let t=e.reduce((e,t)=>e.add(t.normal),new q).normalize(),n=new q(0,1,0).addScaledVector(t,-t.y).normalize(),r=new q().crossVectors(n,t).normalize(),i=e.map(({normal:e})=>{let i=Math.acos(kf(t.dot(e),-1,1)),a=i<1e-9?o:i*o/Math.sin(i);return{x:e.dot(r)*a,y:e.dot(n)*a}}),a=.32,s=1.15,c=Math.floor((Math.min(...i.map(e=>e.x))-s)/a)*a,l=Math.floor((Math.min(...i.map(e=>e.y))-s)/a)*a,u=Math.ceil((Math.max(...i.map(e=>e.x))+s-c)/a)+1,d=Math.ceil((Math.max(...i.map(e=>e.y))+s-l)/a)+1;if(u*d>1600)throw RangeError(`Pedestrian district exceeds its static graph budget`);let f=e.map(e=>({normal:e.normal,edges:[]})),p=new Int32Array(u*d).fill(-1);for(let e=0;e<d;e++)for(let i=0;i<u;i++){let s=c+i*a,d=l+e*a,m=Math.hypot(s,d),h=m/o,g=m>1e-9?Math.sin(h)/m:1/o,_=t.clone().multiplyScalar(Math.cos(h)).addScaledVector(r,s*g).addScaledVector(n,d*g).normalize();P(_)&&(p[e*u+i]=f.length,f.push({normal:_,edges:[]}))}let m=(e,t)=>{if(e<0||t<0||!te(f[e].normal,f[t].normal))return;let n=Mf(f[e].normal,f[t].normal,o);f[e].edges.push({to:t,cost:n}),f[t].edges.push({to:e,cost:n})};for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=p[e*u+t];if(!(n<0))for(let[r,i]of[[1,0],[0,1],[1,1],[-1,1]]){let a=t+r,o=e+i;a>=0&&o>=0&&a<u&&o<d&&m(n,p[o*u+a])}}for(let t=0;t<e.length;t++)f.map((n,r)=>({index:r,distance:Mf(n.normal,e[t].normal,o)})).filter(e=>e.index!==t&&e.distance<.85).sort((e,t)=>e.distance-t.distance).slice(0,10).forEach(e=>m(t,e.index));return{nodes:f,endpointIds:new Map(e.map((e,t)=>[e.id,t])),edges:f.reduce((e,t)=>e+t.edges.length,0)/2}}function R(e,t,n){if(!n?.length)return!0;let r=Rd(e,t);return n.every(n=>{let i=Mf(e,n.normal,o),a=kf(Math.atan2(n.normal.dot(r.direction),n.normal.dot(e)),0,r.angle),s=Math.cos(a)*n.normal.dot(e)+Math.sin(a)*n.normal.dot(r.direction);return Math.acos(kf(s,-1,1))*o>=.38||i<.38&&a<1e-8&&Mf(t,n.normal,o)>i+.001})}function re(e,t,n,r=[]){let{nodes:i,endpointIds:a}=e.graph,s=a.get(n.id),c=new Float64Array(i.length).fill(1/0),l=new Int32Array(i.length).fill(-1),u=new Uint8Array(i.length),d=0,f=i.map((e,n)=>({index:n,distance:Mf(e.normal,t,o)})).filter(e=>e.distance<1.15).sort((e,t)=>e.distance-t.distance).slice(0,20);for(let e of f)te(t,i[e.index].normal)&&R(t,i[e.index].normal,r)&&(c[e.index]=e.distance,d++);if(!d)return[];let p=0;for(;p<i.length;){let e=-1,t=1/0;for(let n=0;n<i.length;n++)!u[n]&&c[n]<t&&(e=n,t=c[n]);if(e<0)break;if(u[e]=1,p++,e===s){let e=[];for(let t=s;t!==-1;t=l[t])e.push(i[t].normal);return j=Math.max(j,p),e.reverse()}for(let t of i[e].edges)!u[t.to]&&c[e]+t.cost<c[t.to]&&R(i[e].normal,i[t.to].normal,r)&&(c[t.to]=c[e]+t.cost,l[t.to]=e)}return j=Math.max(j,p),[]}function ie(e){e.heading.addScaledVector(e.normal,-e.heading.dot(e.normal)).normalize(),f.crossVectors(e.normal,e.heading).normalize(),u.makeBasis(f,e.normal,e.heading),e.actor.root.quaternion.setFromRotationMatrix(u),e.actor.root.position.copy(e.normal).multiplyScalar(typeof n==`function`?n(e.normal):n??o)}function z(e,t){return!t.length||!te(e.normal,t[0])?!1:(e.route=t,e.routeIndex=0,e.state=`walking`,e.waitReason=null,e.cornerBest=1/0,e.stalledFor=0,!0)}function ae(e,t=!1){t||(e.destination=(e.node+e.direction+e.family.points.length)%e.family.points.length);let n=e.family.points[e.node],r=e.family.points[e.destination],i=`${Mf(e.normal,n.normal,o)<.12?n.id:e.normal.toArray().map(e=>e.toFixed(4)).join(`,`)}>${r.id}`;if(!(!t&&c.has(i)&&z(e,c.get(i)))){for(let[n,i]of c){if(t)break;if(n.endsWith(`>${r.id}`)){for(let t=i.length-1;t>=0;t--)if(Mf(e.normal,i[t],o)<.85&&z(e,i.slice(t)))return}}l.some(t=>t.person===e)||l.push({person:e,key:i,from:e.normal.clone(),destination:r,avoidPeers:t}),e.state=`planning`}}function oe(){k=0;let e=l.shift();if(!e)return;let{person:t,key:n,from:r,destination:i,avoidPeers:a}=e;if(!t.enabled||t.state!==`planning`){t.state===`planning`&&(t.state=`waiting`,t.wait=.5);return}let s=performance.now(),u=a?L.filter(e=>e!==t&&e.enabled&&Mf(r,e.normal,o)<2).map(e=>({normal:e.normal.clone()})):[],d=re(t.family,r,i,u),f=performance.now()-s;w++,k++,a&&T++,E+=f,D=Math.max(D,f),O=Math.max(O,k),d.length&&z(t,d)?a||(c.size>=48&&c.delete(c.keys().next().value),c.set(n,d)):(t.direction*=-1,t.state=`waiting`,t.wait=2+t.id*.17,t.waitReason=`route-unavailable`)}function se(e,t,n){let r=(n,r)=>{let i=Mf(e.normal,n,o),a=Mf(t,n,o);return a>=r||i<r&&a>i+1e-7};return n?.isVector3&&!r(n,.21)?!1:L.every(t=>t===e||!t.enabled||r(t.normal,.19))}function ce(e,t,n){let r=e.normal.clone(),i=e.waited;if(e.actualSpeed=0,e.state!==`walking`&&e.state!==`yielding`)return;let a=e.route[e.routeIndex];if(!a){le(e);return}let s=Rd(e.normal,a),c=e.route[e.routeIndex+1];if(s.angle*o<.1&&(!c||te(e.normal,c))){e.routeIndex++,e.cornerBest=1/0,e.stalledFor=0,e.routeIndex>=e.route.length&&le(e);return}let l=s.angle*o;l<e.cornerBest-.025?(e.cornerBest=l,e.stalledFor=0):e.stalledFor+=t;let u=Nf({id:e.id,normal:e.normal,heading:s.direction,peers:L,playerNormal:n,radius:o,lastArrivalAt:e.lastArrivalAt});e.waitReason=u.reason;let h=u.speedScale<.18;if(e.state=h?`yielding`:`walking`,e.waited=h?e.waited+t:Math.max(0,e.waited-t*2),(e.waited>1.7||e.stalledFor>2.5)&&S>=e.recoveryUntil){e.recoveryUntil=S+3,e.recoveries++,e.waited=0,ae(e,!0);return}let g=e.speed*u.speedScale*t;p.copy(s.direction).multiplyScalar(u.speedScale),f.crossVectors(e.normal,s.direction).normalize(),u.side&&u.speedScale<.6&&p.addScaledVector(f,u.side*.48);for(let t of L){if(t===e||!t.enabled)continue;let n=Mf(e.normal,t.normal,o);n>=.22||n<1e-8||(v.copy(e.normal).sub(t.normal).addScaledVector(e.normal,t.normal.dot(e.normal)-1).normalize(),p.addScaledVector(v,(1-n/.22)*1.5))}if(p.lengthSq()>1e-10){let i=Math.min(e.speed*t*p.length(),Math.max(g,e.speed*t*.48));p.normalize();let c=Math.min(i/o,u.side?1/0:s.angle);if(m.copy(e.normal).multiplyScalar(Math.cos(c)).addScaledVector(p,Math.sin(c)).normalize(),se(e,m,n)&&te(e.normal,m))d.setFromUnitVectors(e.normal,m),e.heading.applyQuaternion(d).normalize(),e.normal.copy(m);else if(u.side){let r=e.speed*t*.36/o;_.copy(e.normal).multiplyScalar(Math.cos(r)).addScaledVector(f,-u.side*Math.sin(r)).normalize(),se(e,_,n)&&te(e.normal,_)&&e.normal.copy(_)}if(e.normal.distanceToSquared(r)<1e-14&&u.reason){let r=-1/0,i=e.speed*t*.44/o;for(let t of[Math.PI/2,-Math.PI/2,Math.PI,Math.PI/4,-Math.PI/4,Math.PI*.75,-Math.PI*.75]){if(y.copy(s.direction).applyAxisAngle(e.normal,t),b.copy(e.normal).multiplyScalar(Math.cos(i)).addScaledVector(y,Math.sin(i)).normalize(),!se(e,b,n)||!te(e.normal,b))continue;let c=1;for(let t of L)t!==e&&t.enabled&&(c=Math.min(c,Mf(b,t.normal,o)));n?.isVector3&&(c=Math.min(c,Mf(b,n,o)));let l=c*4-Mf(b,a,o);l>r&&(r=l,x.copy(b))}r>-1/0&&e.normal.copy(x)}}let C=Mf(r,e.normal,o);e.actualSpeed=t>0?C/t:0,e.distanceTravelled+=C,e.maxFrameTravel=Math.max(e.maxFrameTravel,C),!h&&C<1e-5&&(e.waited=i+t);let w=s.direction;e.heading.lerp(w,1-Math.exp(-7*t)).addScaledVector(e.normal,-e.heading.dot(e.normal)).normalize(),(e.waited>5||e.stalledFor>5)&&(e.direction*=-1,e.state=`waiting`,e.wait=.4,e.waited=0,e.recoveries++,e.stalledFor=0,e.cornerBest=1/0)}function le(e){e.destination!==e.node&&(e.arrivals++,e.lastArrivalAt=S,e.destinationsVisited.add(e.destination)),e.node=e.destination,e.state=`waiting`,e.wait=2.5+e.id*.42+(e.node===1?2.4:0),e.route=[],e.routeIndex=0,e.waitReason=null,e.waited=0,e.stalledFor=0,e.cornerBest=1/0}function ue(e,{playerNormal:t=null,camera:i=null,active:a=!0,motion:s=!0,count:c=6,portrait:l=!1}={}){let u=Number.isFinite(e)?kf(e,0,.25):0,d=kf(Math.floor(Number.isFinite(c)?c:6),0,6);a&&(S+=u,C+=u);let f=a&&C>=.25;f&&(C%=.25);for(let e of L)e.enabled=e.id<d,e.enabled?a&&e.state===`waiting`&&(e.wait=Math.max(0,e.wait-u),f&&e.wait===0&&ae(e)):e.actor.root.visible=!1;f&&oe(),i?.position&&h.copy(i.position).normalize();for(let e of L){if(!e.enabled)continue;a?ce(e,u,t):e.actualSpeed=0,ie(e);let c=!l&&(!i||e.normal.dot(h)>.05);e.actor.root.visible=c,e.poseTime+=u;let d=!i||i.position.distanceTo(e.actor.root.position)<9,f=e.cycle.advance(e.actualSpeed,u,{active:a,reducedMotion:!s});if(!c||!d&&e.poseTime<.16)continue;let p=e.poseTime;e.poseTime=0;let m=s&&e.state===`waiting`?Math.sin(S*.9+e.id*1.7)*.018:0;if(e.actor.pose(f,m,0,{phase:e.cycle.phase,strength:e.cycle.strength*(s?1:.28/.59),run:e.cycle.run,state:e.cycle.state}),e.actor.root.updateMatrixWorld(!0),d&&e.actor.getFootContacts&&e.actor.applyFootSupport){let t=typeof r==`function`?e=>r(e):e=>{let t=e.clone().normalize();return{point:t.clone().multiplyScalar(typeof n==`function`?n(t):n??o),normal:t}},i=e.support.update({feet:e.actor.getFootContacts(),normal:e.normal,heading:e.heading,phase:e.cycle.phase,strength:e.cycle.strength,run:e.cycle.run,speed:e.actualSpeed,delta:p,active:a,grounded:!0,querySurface:t,canReach:e.actor.canReachFootTarget});e.actor.applyFootSupport(i),e.actor.root.updateMatrixWorld(!0),e.support.measure(e.actor.getFootContacts())}else e.support.reset()}}function de(){return{count:L.filter(e=>e.enabled).length,queueLength:l.length,searchCount:w,avoidanceSearchCount:T,maxSearchesPerTick:O,cachedSegments:c.size,cachedWalkabilityCells:s.size,graphBuildMilliseconds:A,maximumExpandedNodes:j,pathSearchMilliseconds:{maximum:D,mean:w?E/w:0},routes:ee.map(e=>({id:e.id,activity:e.activity,graphNodes:e.graph.nodes.length,graphEdges:e.graph.edges,points:e.points.map(e=>({name:e.name,normal:e.normal.toArray(),lon:G.radToDeg(Math.atan2(e.normal.x,e.normal.z)),lat:G.radToDeg(Math.asin(e.normal.y))}))})),people:L.map(e=>({id:e.id,family:e.family.id,state:e.state,activity:e.family.activity,normal:e.normal.toArray(),heading:e.heading.toArray(),destination:e.family.points[e.destination].name,speed:e.actualSpeed,nextCorner:e.route[e.routeIndex]?.toArray()??null,routeIndex:e.routeIndex,recoveryRemaining:Math.max(0,e.recoveryUntil-S),phase:e.cycle.phase,motionState:e.cycle.state,waitReason:e.waitReason,waited:e.waited,recoveries:e.recoveries,travelled:e.distanceTravelled,arrivals:e.arrivals,destinationsVisited:[...e.destinationsVisited],stalledFor:e.stalledFor,maximumFrameTravel:e.maxFrameTravel,footSupport:e.support.snapshot()}))}}function fe(){S=0,C=.25,l.length=0;for(let e of L)e.node=e.destination=e.id%2,e.direction=e.id%2?-1:1,e.normal.copy(e.family.points[e.node].normal),e.route=[],e.routeIndex=0,e.state=`waiting`,e.wait=1.3+e.id*.7,e.waited=e.actualSpeed=e.distanceTravelled=e.maxFrameTravel=0,e.arrivals=e.lastArrivalAt=0,e.destinationsVisited=new Set([e.node]),e.stalledFor=0,e.cornerBest=1/0,e.recoveryUntil=e.recoveries=0,e.waitReason=null,e.cycle.reset(),e.support.reset(),ie(e)}return{update:ue,snapshot:de,reset:fe}}var Ff=[`pier`,`tram`,`blue`,`market`,`peak`,`lighthouse`],If={notice:.65,retrieve:.9,unfold:.8,read:1.8,putaway:.55,collect:.65,offer:1.25,receive:.55,stow:.6};function Lf(){let e=null,t=!1,n=`idle`,r=0,i=0,a=0,o={},s=new Set,c=null,l=()=>{o=Object.fromEntries(Ff.map(e=>[e,e===`pier`?`tray`:s.has(e)?`recipient-`+e:t?`bag`:`bundle-tray`]))};l();function u(e){let t=c;c=null,t?.(e)}function d(){t=!0;for(let e of Ff.slice(1))o[e]=`bag`;o.pier=`tray`,n=`idle`,r=0,a++,u(!0)}function f(){n=`idle`,r=0,l(),a++,u(!1)}return{sync(r){s=new Set(r.completed??[]),r.run===e?r.accepted&&!t?(t=!0,l(),n!==`idle`&&(n=`idle`,u(!0))):n===`idle`&&l():(f(),e=r.run,t=!!r.accepted,l())},begin(){return t||n!==`idle`?!1:(n=`notice`,r=0,i=0,a++,!0)},setPage(e){i=e},accept(){return t?Promise.resolve(!0):c?Promise.resolve(!1):(n=`putaway`,r=0,a++,new Promise(e=>{c=e}))},skip(){return c?(d(),!0):!1},cancel:f,update(e,t=!0){if(!t||!Number.isFinite(e)||e<=0)return;let i=Math.min(e,.25);for(;i>0&&If[n];){let e=Math.min(i,If[n]-r);if(r+=e,i-=e,r+1e-9<If[n])break;if(r=0,a++,n===`notice`)n=`retrieve`;else if(n===`retrieve`)n=`unfold`,o.pier=`npc-left`;else if(n===`unfold`)n=`read`;else if(n===`read`)n=`respond`;else if(n===`putaway`)n=`collect`,o.pier=`tray`;else if(n===`collect`){n=`offer`;for(let e of Ff.slice(1))o[e]=`npc-right`}else if(n===`offer`){n=`receive`;for(let e of Ff.slice(1))o[e]=`hero-right`}else n===`receive`?n=`stow`:n===`stow`&&d()}},get snapshot(){return{phase:n,elapsed:r,fraction:If[n]?r/If[n]:0,page:i,accepted:t,pending:!!c,run:e,revision:a,owners:{...o}}}}}var Rf=new qn,zf=new q,Bf=class extends As{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new Y([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new Y([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new qs(t,6,1);return this.setAttribute(`instanceStart`,new kr(n,3,0)),this.setAttribute(`instanceEnd`,new kr(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new qs(t,6,1);return this.setAttribute(`instanceColorStart`,new kr(n,3,0)),this.setAttribute(`instanceColorEnd`,new kr(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Mo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Rf.setFromBufferAttribute(t),this.boundingBox.union(Rf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)zf.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(zf)),zf.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(zf));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};Z.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new K},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},dc.line={uniforms:zo.merge([Z.common,Z.fog,Z.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Vf=class extends Ho{constructor(e){super({type:`LineMaterial`,uniforms:zo.clone(dc.line.uniforms),vertexShader:dc.line.vertexShader,fragmentShader:dc.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},Hf=new Wt,Uf=new q,Wf=new q,Gf=new Wt,Kf=new Wt,qf=new Wt,Jf=new q,Yf=new J,Xf=new ac,Zf=new q,Qf=new qn,$f=new _r,ep=new Wt,tp,np;function rp(e,t,n){return ep.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),ep.multiplyScalar(1/ep.w),ep.x=np/n.width,ep.y=np/n.height,ep.applyMatrix4(e.projectionMatrixInverse),ep.multiplyScalar(1/ep.w),Math.abs(Math.max(ep.x,ep.y))}function ip(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){Xf.start.fromBufferAttribute(i,r),Xf.end.fromBufferAttribute(a,r),Xf.applyMatrix4(n);let o=new q,s=new q;tp.distanceSqToSegment(Xf.start,Xf.end,s,o),s.distanceTo(o)<np*.5&&t.push({point:s,pointOnLine:o,distance:tp.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ap(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;tp.at(1,qf),qf.w=1,qf.applyMatrix4(t.matrixWorldInverse),qf.applyMatrix4(r),qf.multiplyScalar(1/qf.w),qf.x*=i.x/2,qf.y*=i.y/2,qf.z=0,Jf.copy(qf),Yf.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(Gf.fromBufferAttribute(s,t),Kf.fromBufferAttribute(c,t),Gf.w=1,Kf.w=1,Gf.applyMatrix4(Yf),Kf.applyMatrix4(Yf),Gf.z>u&&Kf.z>u)continue;if(Gf.z>u){let e=Gf.z-Kf.z,t=(Gf.z-u)/e;Gf.lerp(Kf,t)}else if(Kf.z>u){let e=Kf.z-Gf.z,t=(Kf.z-u)/e;Kf.lerp(Gf,t)}Gf.applyMatrix4(r),Kf.applyMatrix4(r),Gf.multiplyScalar(1/Gf.w),Kf.multiplyScalar(1/Kf.w),Gf.x*=i.x/2,Gf.y*=i.y/2,Kf.x*=i.x/2,Kf.y*=i.y/2,Xf.start.copy(Gf),Xf.start.z=0,Xf.end.copy(Kf),Xf.end.z=0;let o=Xf.closestPointToPointParameter(Jf,!0);Xf.at(o,Zf);let l=G.lerp(Gf.z,Kf.z,o),d=l>=-1&&l<=1,f=Jf.distanceTo(Zf)<np*.5;if(d&&f){Xf.start.fromBufferAttribute(s,t),Xf.end.fromBufferAttribute(c,t),Xf.start.applyMatrix4(a),Xf.end.applyMatrix4(a);let r=new q,i=new q;tp.distanceSqToSegment(Xf.start,Xf.end,i,r),n.push({point:i,pointOnLine:r,distance:tp.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var op=class extends X{constructor(e=new Bf,t=new Vf({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Uf.fromBufferAttribute(t,e),Wf.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Uf.distanceTo(Wf);let i=new qs(r,2,1);return e.setAttribute(`instanceDistanceStart`,new kr(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new kr(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;tp=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;np=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),$f.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?np*.5:rp(r,Math.max(r.near,$f.distanceToPoint(tp.origin)),s.resolution),$f.radius+=c,tp.intersectsSphere($f)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Qf.copy(o.boundingBox).applyMatrix4(a);let l;l=n?np*.5:rp(r,Math.max(r.near,Qf.distanceToPoint(tp.origin)),s.resolution),Qf.expandByScalar(l),tp.intersectsBox(Qf)!==!1&&(n?ip(this,t):ap(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Hf),this.material.uniforms.resolution.value.set(Hf.z,Hf.w))}},sp=new fi(new Uint8Array([38,68,105,146,183,219,250]),7,1,O);sp.magFilter=i,sp.minFilter=i,sp.generateMipmaps=!1,sp.needsUpdate=!0;var cp={value:new q};function lp(e,t,n){cp.value.set(e,t,n)}var up=Object.freeze({soft:{strength:[.08,.018],wash:[5,2.8,5],bristle:[31,8,24],shadow:.58},skin:{strength:[.035,.005],wash:[8,5.5,7],bristle:[22,12,18],shadow:.57},cloth:{strength:[.115,.02],wash:[7,2.8,6],bristle:[46,6,30],shadow:.49},hair:{strength:[.12,.024],wash:[9,2.5,7],bristle:[55,5,38],shadow:.59},wood:{strength:[.145,.023],wash:[1.4,9,8],bristle:[4,48,31],shadow:.57},paper:{strength:[.04,.006],wash:[4,5,4],bristle:[22,24,16],shadow:.71},plaster:{strength:[.18,.025],wash:[2.6,1.7,2.6],bristle:[16,7,15],shadow:.53},foliage:{strength:[.12,.014],wash:[5.8,6.5,5.4],bristle:[16,13,17],shadow:.59},landscape:{strength:[.085,.012],wash:[2.3,1.1,2.3],bristle:[15,5,16],shadow:.62}});function dp(e={}){let{surface:t=`soft`,...n}=e,r=new Wo({...n,gradientMap:sp}),i=up[t]??up.soft,a=new K(...i.strength);return r.userData.paintSurface=t,r.userData.paintCoordinates=`bind-position`,r.onBeforeCompile=e=>{e.uniforms.paintStrength={value:a},e.uniforms.paintWashScale={value:new q(...i.wash)},e.uniforms.paintBristleScale={value:new q(...i.bristle)},e.uniforms.paintShadow={value:i.shadow},e.uniforms.paintAtmosphere=cp,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPaintPoint;
varying float vPaintSeed;
varying float vNightGlow;
#ifdef USE_INSTANCING
attribute float nightGlow;
#endif`),e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
// Instance-local coordinates keep plaster attached to each wall, including
// buildings laid radially over the planet. Moving vehicles do not crawl in grain.
vec3 paintScale;
#ifdef USE_INSTANCING
  vNightGlow = nightGlow;
  paintScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vPaintSeed = dot(instanceMatrix[3].xyz, vec3(0.73, 1.17, 0.41));
#else
  vNightGlow = 0.0;
  paintScale = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  vPaintSeed = 0.0;
#endif
vPaintPoint = position * paintScale;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPaintPoint;
varying float vPaintSeed;
varying float vNightGlow;
uniform vec3 paintAtmosphere;
uniform vec3 paintWashScale;
uniform vec3 paintBristleScale;
uniform float paintShadow;
uniform vec2 paintStrength;
float paintHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float paintNoise(vec3 p) {
  vec3 cell = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(paintHash(cell), paintHash(cell + vec3(1.,0.,0.)), f.x),
        mix(paintHash(cell + vec3(0.,1.,0.)), paintHash(cell + vec3(1.,1.,0.)), f.x), f.y),
    mix(mix(paintHash(cell + vec3(0.,0.,1.)), paintHash(cell + vec3(1.,0.,1.)), f.x),
        mix(paintHash(cell + vec3(0.,1.,1.)), paintHash(cell + vec3(1.,1.,1.)), f.x), f.y), f.z);
}`),e.fragmentShader=e.fragmentShader.replace(`#include <gradientmap_pars_fragment>`,`
uniform sampler2D gradientMap;
vec3 getGradientIrradiance(vec3 surfaceNormal, vec3 lightDirection) {
  float coordinate=clamp(dot(surfaceNormal,lightDirection)*.5+.5,0.,1.)*6.;
  float lower=floor(coordinate);
  float upper=min(6.,lower+1.);
  float low=texture2D(gradientMap,vec2((lower+.5)/7.,.5)).r;
  float high=texture2D(gradientMap,vec2((upper+.5)/7.,.5)).r;
  // Flat centers and broad joins preserve chosen paint values without stripes
  // when a rounded cheek or elbow crosses one of the seven light levels.
  return vec3(mix(low,high,smoothstep(.08,.92,fract(coordinate))));
}`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 paintPoint = vPaintPoint + vec3(vPaintSeed, vPaintSeed * 0.37, vPaintSeed * 0.71);
float paintWash = paintNoise(paintPoint * paintWashScale) - 0.5;
float paintGrain = paintNoise(paintPoint * paintBristleScale) - 0.5;
vec3 paintFootprint = fwidth(vPaintPoint) * paintBristleScale;
float grainVisibility = 1.0 - smoothstep(0.45, 1.4, max(max(paintFootprint.x, paintFootprint.y), paintFootprint.z));
// Low-frequency loaded-brush planes carry most of the effect. Fine bristles
// are subordinate and disappear once their footprint would alias.
float paintPlane = smoothstep(-.13, .13, paintWash) - .5;
float dryBristle = smoothstep(-.08, .12, paintGrain) - .5;
float pigment = paintPlane * paintStrength.x + dryBristle * paintStrength.y * grainVisibility;
diffuseColor.rgb *= 1.0 + pigment;
diffuseColor.rgb += vec3(.012, .005, -.009) * paintPlane * paintStrength.x;`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
// Retain coherent shadow / half-tone / light planes, with broad transitions
// across cheeks and cloth. The material itself supplies the painterly style.
// The key light describes the form. Ambient color supports the shadow without
// pushing every normal into the same half-tone plateau.
vec3 paintedIrradiance = (reflectedLight.directDiffuse * 0.90
  + reflectedLight.indirectDiffuse * 0.32) / max(material.diffuseColor, vec3(0.0001));
float paintedLight = dot(paintedIrradiance, vec3(0.2126, 0.7152, 0.0722));
float halfTone = smoothstep(.22, .53, paintedLight);
float lightTone = smoothstep(.52, .89, paintedLight);
float paintedTone = mix(paintShadow, .82, halfTone) + .18 * lightTone;
float lightWeight = clamp(halfTone * .66 + lightTone * .34, 0., 1.);
vec3 lightTemperature = mix(vec3(.80, .88, 1.01), vec3(1.035, 1.0, .91), lightWeight);
vec3 twilight = vec3(1.04, 0.94, 0.83);
vec3 moonlight = mix(vec3(0.18, 0.24, 0.38), vec3(0.43, 0.51, 0.66), lightWeight);
vec3 daylight = vec3(paintedTone) * lightTemperature * mix(vec3(1.), twilight, paintAtmosphere.z * .32);
vec3 paintedWeather = mix(daylight, moonlight, paintAtmosphere.x);
paintedWeather *= mix(1.0, .84, paintAtmosphere.y);
reflectedLight.directDiffuse = material.diffuseColor * paintedWeather;
// Explicit window instances light up, without turning amber masonry into lamps.
float lamplight = smoothstep(.12, .68, paintAtmosphere.x) * vNightGlow;
reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, vec3(1.0, .66, .30), lamplight * .92);
reflectedLight.indirectDiffuse = vec3(0.0);`)},r.customProgramCacheKey=()=>`harbour-oil-planes-v2`,r.defaultAttributeValues={nightGlow:[0]},r}function fp(e,t,{color:n=`#566258`,opacity:r=.56,wobble:i=.0045,width:a=.85}={}){let o=new aa(e,38),s=o.getAttribute(`position`),c=[],l=[],u=new q,d=new q,f=new q,p=new q,m=new q,h=new q,g=new qn,_=new q(0,1,0),v=new q(1,0,0);e.boundingBox||e.computeBoundingBox();let y=e=>{let t=Math.sin(e*91.345+17.431)*47453.5453;return t-Math.floor(t)};function b(e,t,n){c.push(e.x,e.y,e.z,t.x,t.y,t.z),l.push(n,n,n,n,n,n)}for(let n of t){g.copy(e.boundingBox).applyMatrix4(n);for(let e=0;e<s.count;e+=2){u.fromBufferAttribute(s,e).applyMatrix4(n),d.fromBufferAttribute(s,e+1).applyMatrix4(n),p.subVectors(d,u);let t=p.length();if(t<1e-7)continue;p.divideScalar(t),m.crossVectors(p,Math.abs(p.y)>.9?v:_).normalize();let r=u.x*3.31+u.y*7.17+u.z*5.71+e*.19,a=Math.max(2,Math.min(7,Math.ceil(t/.45)));h.copy(u);for(let e=1;e<=a;e++){let t=e/a;f.lerpVectors(u,d,t),e<a&&f.addScaledVector(m,(y(r+e)-.5)*i*2*Math.sin(t*Math.PI)),f.clamp(g.min,g.max),(e===1||e===a||y(r+e*2.1)<.83)&&b(h,f,.88+y(r+e*1.7)*.22),h.copy(f)}t>.7&&y(r+.7)>.87&&(h.lerpVectors(u,d,.18).addScaledVector(m,i*1.4).clamp(g.min,g.max),f.lerpVectors(u,d,.69).addScaledVector(m,i*.7).clamp(g.min,g.max),b(h,f,1.35))}}o.dispose();let x=new Bf;x.setPositions(c),x.setColors(l),x.computeBoundingSphere();let S=new Vf({color:n,vertexColors:!0,linewidth:a,worldUnits:!1,transparent:!0,opacity:r,depthWrite:!1});S.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vPaintEdgeDepth;`),e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
vPaintEdgeDepth = max(0.0, -mvPosition.z);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vPaintEdgeDepth;`),e.fragmentShader=e.fragmentShader.replace(`gl_FragColor = vec4( diffuseColor.rgb, alpha );`,`gl_FragColor = vec4( diffuseColor.rgb, alpha * (1.0 - .72 * smoothstep(5.0, 26.0, vPaintEdgeDepth)) );`)},S.customProgramCacheKey=()=>`harbour-selective-painted-edges-v1`;let C=new op(x,S);return C.userData.handDrawnInk=!0,C.userData.cameraObstacle=!1,C}function pp(e,{hero:t,zhou:n,performance:r}){let i=new Cn;i.name=`pier-six-story-letters`,i.userData.cameraObstacle=!1,e.add(i);let a=dp({color:0xe8d9b3,surface:`paper`}),o=dp({color:0xa88b70,surface:`paper`}),s=dp({color:0xa4554c,surface:`paper`}),c=[`pier`,`tram`,`blue`,`market`,`peak`,`lighthouse`].map((e,t)=>{let n=new Cn;n.name=`letter-`+e,n.userData.letterId=e;let r=new X(new Yi(.074,.003,.108),a);n.add(r);let c=new X(new Yi(.064,.001,.0012),o);c.position.set(0,.002,.009),n.add(c);let l=new X(new Yi(.012,.001,.015),s);if(l.position.set(.021,.002,-.032),n.add(l),e===`pier`){let e=new Cn;e.name=`pier-paper-hinge`,e.position.set(0,.0035,-.054),n.add(e);let t=new X(new Yi(.074,.002,.108),a);t.position.set(0,.001,.054),e.add(t);for(let e=0;e<5;e++){let n=new X(new Yi(.047-e%3*.004,6e-4,.0011),o);n.position.set(-.006+e%2*.002,-.0014,-.03+e*.013),t.add(n)}let r=new X(l.geometry,s);r.position.set(.021,.0025,.076),e.add(r),n.userData.foldHinge=e}return n.userData.bundleIndex=t,i.add(n),n}),l=new Sn,u=new Sn;l.name=`zhou-letter-tray`,u.name=`zhou-outgoing-tray`,n.root.add(l,u),l.position.set(-.43,.94,.18),u.position.set(-.43,.97,.18);let d=new X(new Yi(.16,.014,.15),dp({color:8677455,surface:`wood`}));d.name=`letter-rest`,i.add(d);for(let e of[-.06,.06])for(let t of[-.055,.055]){let n=new X(new Yi(.013,.28,.013),d.material);n.position.set(e,-.14,t),d.add(n)}let f=new q,p=new q,m=new q,h=new q,g=new q,_=new q,v=new q,y=new Tt,b=new Tt().setFromAxisAngle(new q(1,0,0),Math.PI*.12),x=r.snapshot;function S(e,i=!0){x=r.snapshot,n.root.updateMatrixWorld(!0),t.root.updateMatrixWorld(!0),f.set(0,1,0).applyQuaternion(n.root.quaternion),p.set(0,0,1).applyQuaternion(n.root.quaternion),m.set(1,0,0).applyQuaternion(n.root.quaternion),h.copy(n.root.position).addScaledVector(f,.4).addScaledVector(p,.14),n.rig.arms[1].getWorldPosition(g),t.rig.arms[1].getWorldPosition(_),g.lerp(_,.5).addScaledVector(f,-.035);let a=x.phase,o=[`unfold`,`read`,`respond`].includes(a),s=[`putaway`,`collect`,`offer`,`receive`,`stow`].includes(a),c={},d={};return a===`retrieve`&&(c.left=l.getWorldPosition(new q)),o&&(c.left=h.clone().addScaledVector(m,-.04),c.right=h.clone().addScaledVector(m,.04)),a===`putaway`&&(c.left=h.clone().addScaledVector(m,-.04).lerp(l.getWorldPosition(new q),x.fraction)),a===`collect`&&(c.right=u.getWorldPosition(new q)),[`offer`,`receive`,`stow`].includes(a)&&i&&(c.right=g.clone(),d.right=g.clone(),a===`offer`&&(c.right=u.getWorldPosition(new q).lerp(g,G.smoothstep(x.fraction,0,.65))),a===`stow`&&(t.handAnchors.bag.getWorldPosition(v),d.right.lerp(v,G.smoothstep(x.fraction,0,1)))),n.setPerformance({kind:o?`read`:s?`offer`:a===`retrieve`?`operate`:a===`idle`?`idle`:`listen`,weight:1,time:e,handTargets:c}),n.setExpression({time:e,read:+!!o,lookPitch:o?.3:0,smile:a===`respond`?.35:.1}),s&&t.setPerformance({kind:`receive`,weight:1,time:e,handTargets:d}),x}function C(){n.root.updateMatrixWorld(!0),t.root.updateMatrixWorld(!0);let e={tray:l,"bundle-tray":u,"npc-left":n.handAnchors.left,"npc-right":n.handAnchors.right,"hero-right":t.handAnchors.right,bag:t.handAnchors.bag};for(let t of c){let n=x.owners[t.userData.letterId],r=e[n];if(t.userData.owner=n,t.visible=!!r&&n!==`bag`&&!n.startsWith(`recipient-`),!r)continue;r.getWorldPosition(t.position),r.getWorldQuaternion(y),t.quaternion.copy(y).multiply(b),t.userData.letterId!==`pier`&&t.position.addScaledVector(f,(t.userData.bundleIndex-1)*.0035);let i=t.userData.foldHinge;if(i){let e=x.phase===`unfold`?G.smoothstep(x.fraction,0,1):[`read`,`respond`].includes(x.phase)?1:x.phase===`putaway`?1-G.smoothstep(x.fraction,0,1):0;i.rotation.x=G.lerp(-.035,-Math.PI+.14,e),t.userData.openFraction=e}}l.getWorldPosition(d.position),d.position.addScaledVector(f,-.014),d.quaternion.copy(n.root.quaternion)}function w(){return n.handAnchors.right.getWorldPosition(_),t.handAnchors.right.getWorldPosition(v),{phase:x.phase,owners:{...x.owners},handSeparation:_.distanceTo(v),letters:c.map(e=>({id:e.userData.letterId,owner:e.userData.owner,visible:e.visible,...e.userData.foldHinge?{openFraction:e.userData.openFraction}:{}}))}}return{prepare:S,update:C,snapshot:w}}var mp=Object.freeze({postie:{shoulder:.233,waist:.19,hip:.199,depth:.123,hipHeight:.976,thigh:.43,shin:.43,headY:1.698,headWidth:.137,headHeight:.344,jaw:.085,cheek:.131,arm:.292,forearm:.274,age:0},pier:{shoulder:.259,waist:.23,hip:.211,depth:.147,hipHeight:.954,thigh:.421,shin:.414,headY:1.677,headWidth:.15,headHeight:.35,jaw:.104,cheek:.145,arm:.29,forearm:.268,age:1},tram:{shoulder:.225,waist:.183,hip:.195,depth:.124,hipHeight:.96,thigh:.42,shin:.425,headY:1.69,headWidth:.137,headHeight:.342,jaw:.085,cheek:.134,arm:.285,forearm:.273,age:.12},blue:{shoulder:.224,waist:.191,hip:.211,depth:.131,hipHeight:.942,thigh:.409,shin:.418,headY:1.673,headWidth:.141,headHeight:.35,jaw:.09,cheek:.139,arm:.283,forearm:.262,age:.72},market:{shoulder:.247,waist:.231,hip:.228,depth:.145,hipHeight:.94,thigh:.409,shin:.416,headY:1.675,headWidth:.148,headHeight:.347,jaw:.099,cheek:.147,arm:.284,forearm:.269,age:.47},peak:{shoulder:.24,waist:.192,hip:.201,depth:.128,hipHeight:.985,thigh:.431,shin:.437,headY:1.71,headWidth:.14,headHeight:.35,jaw:.092,cheek:.134,arm:.299,forearm:.284,age:.36},lighthouse:{shoulder:.247,waist:.199,hip:.209,depth:.135,hipHeight:.97,thigh:.427,shin:.429,headY:1.704,headWidth:.144,headHeight:.351,jaw:.097,cheek:.141,arm:.292,forearm:.275,age:.24}});function hp(e,t=24,n=1){let r=[],i=[],a=[],o=Math.min(...e.map(e=>e[0])),s=Math.max(...e.map(e=>e[0]));for(let[a,c,l,u=l,d=0,f=0]of e)for(let e=0;e<=t;e++){let p=e/t*Math.PI*2,m=Math.sin(p),h=Math.cos(p);r.push(d+Math.sign(m)*Math.abs(m)**n*c,a,f+Math.sign(h)*Math.abs(h)**n*(h>=0?l:u)),i.push(e/t,(a-o)/Math.max(.001,s-o))}let c=t+1;for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let t=n*c+e,r=t+1;a.push(t,r,r+c,t,r+c,t+c)}for(let n=1;n<t-1;n++){a.push(0,n+1,n);let t=(e.length-1)*c;a.push(t,t+n,t+n+1)}if(e[0][0]>e.at(-1)[0])for(let e=0;e<a.length;e+=3)[a[e+1],a[e+2]]=[a[e+2],a[e+1]];let l=new Tr;l.setAttribute(`position`,new Y(r,3)),l.setAttribute(`uv`,new Y(i,2)),l.setIndex(a),l.computeVertexNormals();let u=l.attributes.normal,d=new q,f=new q;for(let n=0;n<e.length;n++){let e=n*c,r=e+t;d.fromBufferAttribute(u,e).add(f.fromBufferAttribute(u,r)).normalize(),u.setXYZ(e,d.x,d.y,d.z),u.setXYZ(r,d.x,d.y,d.z)}return l}function gp(e,t=.003){let n=new Ia;n.moveTo(...e[0]);for(let t of e.slice(1))n.lineTo(...t);n.closePath();let r=new xo(n,{depth:t,bevelEnabled:!0,bevelSegments:1,bevelSize:t*.3,bevelThickness:t*.3,steps:1});return r.translate(0,0,-t/2),r}function _p(e,t=32){let n=[],r=[],i=[],a=t+1,o=e.length;for(let i of[0,.009])for(let[a,o,s,c,l=.018]of e){let e=Math.asin(Math.min(.85,l/o));for(let l=0;l<=t;l++){let u=e+(Math.PI*2-e*2)*l/t,d=Math.cos(u);n.push(Math.sin(u)*(o-i),a,d*((d>=0?s:c)-i)),r.push(l/t,(a-.9)/.65)}}let s=o*a;for(let e=0;e<o-1;e++){for(let n=0;n<t;n++){let t=e*a+n,r=t+1,o=t+a,c=o+1;i.push(t,r,c,t,c,o,t+s,c+s,r+s,t+s,o+s,c+s)}for(let n of[0,t]){let t=e*a+n,r=t+a;n===0?i.push(t,r,r+s,t,r+s,t+s):i.push(t,r+s,r,t,t+s,r+s)}}for(let e of[0,o-1])for(let n=0;n<t;n++){let t=e*a+n,r=t+1;e===0?i.push(t,t+s,r+s,t,r+s,r):i.push(t,r+s,t+s,t,r,r+s)}let c=new Tr;return c.setAttribute(`position`,new Y(n,3)),c.setAttribute(`uv`,new Y(r,2)),c.setIndex(i),c.computeVertexNormals(),c}function vp(e,t,n){let r=e.headWidth,i=Math.min(.9999,Math.abs(t)/r),a=.109*Math.sqrt(Math.max(0,1-i*i*.88)),o=.023*Math.exp(-(((Math.abs(t)-r*.54)/.04)**2+((n+.035)/.04)**2)),s=-.013*Math.exp(-(((Math.abs(t)-r*.42)/.027)**2+((n-.028)/.024)**2)),c=.032*Math.exp(-((t/.021)**2+((n-.005)/.061)**2)),l=(.03+e.age*.006)*Math.exp(-((t/.03)**2+((n+.031)/.022)**2)),u=.007*Math.exp(-((t/.042)**2+((n+.086)/.027)**2));return a+o+s+c+l+u}function yp(e){let t=e.headHeight/2,n=[[-t,.055,.049],[-t+.012,e.jaw*.87,.071],[-.133,e.jaw,.087],[-.106,e.jaw*1.18,.103],[-.075,e.cheek*.94,.116],[-.054,e.cheek*.99,.121],[-.031,e.cheek,.123],[-.016,e.headWidth,.128],[.014,e.headWidth,.131],[.043,e.headWidth*.99,.133],[.08,e.headWidth*.97,.13],[.119,e.headWidth*.89,.115],[t-.013,e.headWidth*.49,.066],[t,.018,.018]],r=[],i=[],a=[],o=[];for(let[o,s,c]of n)for(let n=0;n<=48;n++){let l=n/48*Math.PI*2,u=Math.sin(l)*s,d=Math.cos(l),f=vp(e,u,o),p=G.lerp(.7,1,G.smoothstep(o,-t,-.105)),m=d>=0?f*Math.sqrt(d)*p:d*c;r.push(u,o,m),i.push(n/48,(o+t)/(t*2));let h=Math.exp(-(((Math.abs(u)-e.cheek*.64)/.035)**2+((o+.043)/.035)**2))*Math.max(0,d),g=G.smoothstep(-o,.11,.18)*Math.max(0,d)*.055;a.push(1-g,1-.16*h-g,1-.2*h-g)}for(let e=0;e<n.length-1;e++)for(let t=0;t<48;t++){let n=e*49+t,r=n+1;o.push(n,r,r+48+1,n,r+48+1,n+48+1)}for(let e=1;e<47;e++)o.push(0,e+1,e);let s=new Tr;s.setAttribute(`position`,new Y(r,3)),s.setAttribute(`uv`,new Y(i,2)),s.setAttribute(`color`,new Y(a,3)),s.setIndex(o),s.computeVertexNormals();let c=s.attributes.normal;for(let e=0;e<c.count;e++)Math.hypot(c.getX(e),c.getY(e),c.getZ(e))<.5&&c.setXYZ(e,0,1,0);return s}function bp(e){let t=[],n=[],r=[],i=e.headHeight/2;for(let r=0;r<=10;r++)for(let a=0;a<=48;a++){let o=a/48*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=r/10,u=Math.max(0,s)>.28?.06+e.age*.044+.015*Math.sin(o*5+.5):-.072+.018*Math.cos(o*3),d=G.lerp(i+.018,u,l),f=Math.sin(Math.min(1,l*1.2)*Math.PI/2),p=e.headWidth+.012+.003*Math.sin(o*4+l);t.push(c*p*f,d,s*(s>0?.123:.144)*f-.003),n.push(a/48,l)}for(let e=0;e<10;e++)for(let t=0;t<48;t++){let n=e*49+t,i=n+1;r.push(n,n+48+1,i,i,n+48+1,i+48+1)}let a=new Tr;a.setAttribute(`position`,new Y(t,3)),a.setAttribute(`uv`,new Y(n,2)),a.setIndex(r),a.computeVertexNormals();let o=a.attributes.normal;for(let e=0;e<o.count;e++)Math.hypot(o.getX(e),o.getY(e),o.getZ(e))<.5&&o.setXYZ(e,0,1,0);return a}function xp(e,t){let n=[],r=[],i=e.attributes.position;for(let e=0;e<i.count;e++){let a=t(i.getX(e),i.getY(e),i.getZ(e));for(let e=0;e<4;e++)n.push(a[e]?.[0]??0),r.push(a[e]?.[1]??0)}return e.setAttribute(`skinIndex`,new fr(n,4)),e.setAttribute(`skinWeight`,new Y(r,4)),e}var Sp=(e,t,n)=>[[e,1-G.clamp(n,0,1)],[t,G.clamp(n,0,1)]],Cp=new q(0,1,0),wp=new q(0,-1,0),Tp=new q(1,0,0),Ep=G.clamp,Dp=G.smoothstep,Op=0xe6ddc8,kp=5260862;function Ap(){let e=new Map,t=(t,n)=>(e.has(t)||e.set(t,n()),e.get(t)),n=t(`sphere`,()=>new ko(1,16,10)),r=t(`box`,()=>new Yi(1,1,1)),i=t(`sole`,()=>hp([[-.075,.078,.157,.078,0,.025],[-.059,.08,.159,.08,0,.025],[-.044,.078,.153,.078,0,.024]],24,.79)),a=t(`shoe`,()=>hp([[-.045,.076,.151,.074,0,.025],[-.015,.074,.14,.072,0,.018],[.028,.061,.095,.064,0,.001],[.067,.048,.048,.049,0,-.016]],24,.8));return function(e={}){let{coat:o=0xa98152,hat:s=9133127,pants:c=4479058,skin:l=0xd1a17c,accessory:u,scale:d=1,variant:f=``}=e,p=u===`mail`,m=/^pedestrian-(\d+)$/.exec(f),h=p?`postie`:mp[f]?f:m?[`tram`,`blue`,`market`,`peak`,`lighthouse`,`pier`][Number(m[1])%6]:`tram`,g=mp[h],_=h===`pier`,v=new Cn;v.name=p?`little-postie`:`neighbour-`+(f||`walker`),v.userData.actorRoot=!0,v.scale.setScalar(d);let y=new Cn;y.name=`VisualRoot`,v.add(y);let b=[],x=[];function S(e,t,n){let r=new di;return r.name=e,r.position.set(...n),t.add(r),b.push(r),x.push(r.position.clone()),r}let C=S(`body-pivot`,y,[0,0,0]),w=S(`chest`,C,[0,1.23,0]),T=S(`head`,w,[0,g.headY-1.23,0]),E=[],D=[],O=[],k=[],A=[],j=[],M=[],N=[],P=1.438-(_?.012:0),F=g.hip*.57;for(let[e,t]of[-1,1].entries()){let n=e?`right`:`left`,r=S(n+`-leg`,C,[t*F,g.hipHeight,0]),i=S(n+`-knee`,r,[0,-g.thigh,0]),a=S(n+`-foot`,i,[0,-g.shin,0]),o=S(n+`-arm`,w,[t*g.shoulder,P-1.23,0]),s=S(n+`-elbow`,o,[0,-g.arm,0]),c=S(n+`-hand`,s,[0,-g.forearm,0]),l=S(n+`-fingers`,c,[0,-.044,.003]),u=S(n+`-thumb`,c,[-t*.03,-.011,.009]);E.push(r),D.push(i),O.push(a),k.push(o),A.push(s),j.push(c),N.push(l),M.push(u)}v.updateMatrixWorld(!0);let I=new hi(b),ee=v.matrixWorld.clone(),L={coat:dp({surface:`cloth`,color:o}),pants:dp({surface:`cloth`,color:c}),skin:dp({surface:`skin`,color:new An(l).lerp(new An(0xe2bd9b),.22)}),face:dp({surface:`skin`,color:new An(l).lerp(new An(0xe2bd9b),.22),vertexColors:!0}),hair:dp({surface:`hair`,color:_?0x9e9e8f:h===`blue`?5985616:4274999}),shoes:dp({surface:`cloth`,color:4543822}),cream:dp({surface:`cloth`,color:Op}),hat:dp({surface:`cloth`,color:s}),lip:dp({surface:`skin`,color:new An(l).multiplyScalar(.69)}),dark:dp({surface:`hair`,color:kp}),leather:dp({surface:`cloth`,color:8414023})},te=L.coat,ne=L.skin;function R(e,t,n,r=[0,0,0],i=[1,1,1],a=``){let o=new X(t,n);return o.position.set(...r),o.scale.set(...i),o.name=a,o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function re(e,t,n,i,a){return R(e,r,t,i,n,a)}function ie(e,t,n,r=y){let i=new ui(e,t);return i.name=n,i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,r.add(i),i.bind(I,ee),i}let z=(e,t)=>Sp(0,1,Dp(t,1.04,1.37));ie(t(h+`:coat`,()=>xp(_p([[1.005,g.hip*1.045,g.depth*1.09,g.depth,.02],[1.021,g.hip*1.05,g.depth*1.09,g.depth,.018],[1.057,g.waist*1.025,g.depth*1.045,g.depth*.96,.018],[1.13,g.waist,g.depth*1.02,g.depth*.94,.017],[1.24,g.waist*1.025,g.depth*1.045,g.depth*.96,.018],[1.35,g.shoulder*.96,g.depth,g.depth*.94,.022],[1.425,g.shoulder*1.14,g.depth*.91,g.depth*.87,.027],[1.47,g.shoulder*1.02,g.depth*.78,g.depth*.73,.034],[1.515,g.shoulder*.57,.071,.067,.042],[1.545,.068,.058,.055,.035]],32),z)),te,`jacket`),ie(t(h+`:hips`,()=>xp(hp([[.84,g.hip*.85,g.depth*.84],[.91,g.hip,g.depth*.94],[.966,g.hip*.94,g.depth*.93]]),()=>[[0,1]])),L.pants,`trouser-waist`),R(w,t(h+`:neck`,()=>hp([[-.042,_?.087:.077,.068],[.014,_?.081:.073,.064],[.048,.075,.063]],24)),ne,[0,.315,-.018],[1,1,1],`neck`),R(w,t(h+`:shirt-front`,()=>{let e=gp([[-.055,.27],[.055,.27],[.026,-.181],[-.026,-.181]],.008),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,t.getZ(e)+g.depth*.94-Math.max(0,t.getY(e))*.23);return e.computeVertexNormals(),e}),L.cream,[0,0,.01],[1,1,1],`shirt-opening`);let ae=t(`collar`,()=>{let e=gp([[.022,.307],[.084,.284],[.114,.226],[.069,.182],[.022,.26]],.012),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,t.getZ(e)+.15-(t.getY(e)-.18)*.67);return e.computeVertexNormals(),e});for(let e of[-1,1])R(w,ae,L.cream,[0,0,0],[e,1,1],`folded-collar`);let oe=Array.from({length:4},(e,t)=>{let n=new Cn;return n.name=`postie-top-`+t,n.visible=t===0,w.add(n),n}),se=t(`pocket`,()=>gp([[-.045,.04],[.045,.04],[.042,-.032],[0,-.045],[-.042,-.032]],.006)),ce=t(`pocket-flap`,()=>gp([[-.048,.016],[.048,.016],[.042,-.012],[0,-.021],[-.042,-.012]],.005));for(let e=0;e<4;e++)for(let t of[-1,1])(e!==1||t!==1)&&(R(oe[e],se,te,[t*g.shoulder*.53,.065,g.depth*.98]).rotation.y=t*.26,e!==2&&(R(oe[e],ce,e===3?L.cream:te,[t*g.shoulder*.53,.109,g.depth*.98]).rotation.y=t*.26));for(let e of[-.15,-.018,.116])R(w,n,L.cream,[.028,e,g.depth*1.04],[.006,.008,.004],`shirt-button`);R(T,t(h+`:face`,()=>yp(g)),L.face,[0,0,0],[1,1,1],`face`),R(T,t(h+`:hair`,()=>bp(g)),L.hair,[0,0,0],[1,1,1],`sculpted-hair`);let le=[],ue=[],de=[],fe=[],pe=dp({surface:`skin`,color:0xd4c9b4}),me=dp({surface:`skin`,color:L.skin.color.clone().multiplyScalar(.91)}),he=t(`brow`,()=>gp([[-.029,-.002],[-.016,.006],[.014,.007],[.028,.002],[.021,-.003],[-.017,0]],.001)),ge=t(`eye`,()=>gp([[-.025,-.001],[-.012,.01],[.012,.009],[.025,0],[.011,-.008],[-.013,-.008]],.0015)),_e=t(`lid`,()=>gp([[-.027,-.002],[-.013,.012],[.013,.011],[.027,0],[.022,.001],[.011,.007],[-.012,.008]],.0013)),ve=g.headWidth*.43,ye=_?.021:.031;for(let e of[-1,1]){let t=R(T,n,ne,[e*(g.headWidth+.006),-.025,-.003],[_?.028:.023,_?.043:.035,.023],`ear`);t.rotation.z=-e*.1,R(T,n,me,[e*(g.headWidth+.019),-.026,.01],[.009,.021,.01],`ear-fold`);let r=new Cn;r.name=e<0?`left-eye`:`right-eye`,r.position.set(e*ve,ye,vp(g,e*ve,ye)+.003),r.rotation.y=e*.2,T.add(r),R(r,ge,pe,[0,0,0],[1,1,1],`eye-white`);let i=R(r,n,L.dark,[e*.001,-5e-4,.003],[.01,.01,.0035],`iris`);R(r,n,pe,[-.003,.003,.006],[.0021,.0021,.001],`eye-glint`),R(r,_e,L.dark,[0,0,.003],[1,1,1],`upper-eyelid`);let a=R(T,he,_?L.hair:L.dark,[e*ve,ye+.033,vp(g,e*ve,ye+.033)+.004],[1,1,1],`eyebrow`);a.rotation.z=e*(_?-.1:.035),a.rotation.y=e*.22,(_||g.age>.5)&&R(T,_e,me,[e*ve,ye-.016,vp(g,e*ve,ye-.016)+.001],[1,-.4,1],`lower-eyelid`),le.push(r),ue.push(i),de.push(a);let o=R(T,ge,me,[e*ve,ye,vp(g,e*ve,ye)+.005],[1,1.08,1],`blink-lid`);o.rotation.y=e*.2,o.visible=!1,fe.push(o)}let be=gp([[-.026,.001],[-.01,-.002],[.007,-.002],[.026,.001],[.014,-.004],[-.013,-.005]],.0015),xe=be.attributes.position,Se=new Float32Array(xe.array.length);for(let e=0;e<xe.count;e++)Se[e*3]=0,Se[e*3+1]=.009*(Math.abs(xe.getX(e))/.026)**2,Se[e*3+2]=0;be.morphAttributes.position=[new Y(Se,3)],be.morphTargetsRelative=!0;let Ce=R(T,be,L.lip,[0,-.09,vp(g,0,-.09)+.002],[1,1,1],`mouth`);if(_){R(T,t(`zhou-moustache`,()=>gp([[-.052,0],[-.024,.008],[0,.004],[.024,.008],[.052,0],[.03,-.009],[0,-.005],[-.03,-.009]],.004)),L.hair,[0,-.074,vp(g,0,-.074)+.006],[1,1,1],`zhou-moustache`);let e=t(`age-crease`,()=>gp([[-.002,.02],[.003,.006],[.001,-.019],[-.002,-.012]],.001));for(let t of[-1,1])R(T,e,me,[t*.057,-.071,vp(g,t*.057,-.071)+.001],[t,1,1],`smile-fold`)}let we=new Cn,Te=new Cn;if(T.add(we,Te),we.name=`cap`,Te.name=`tied-hair`,Te.visible=h===`blue`,R(Te,n,L.hair,[0,-.061,-.163],[.067,.074,.052],`hair-knot`),h===`blue`){let e=t(`spectacles`,()=>new Ao(.033,.0025,6,20));for(let t of[-1,1])R(T,e,L.leather,[t*ve,ye,.137],[1,.88,1],`spectacle`).rotation.y=t*.2;re(T,L.leather,[.034,.004,.004],[0,ye+.005,.145])}else h===`market`?R(we,t(h+`:headscarf`,()=>hp([[.091,.145,.125,.139],[.112,.143,.128,.141],[.133,.134,.124,.135]],32)),L.hat,[0,0,0],[1,1,1],`headscarf`):(R(we,t(h+`:cap`,()=>hp([[.114,g.headWidth+.016,.135,.146],[.135,g.headWidth+.021,.141,.149],[.178,g.headWidth*.82,.106,.12],[.195,g.headWidth*.39,.049,.063],[.197,.01,.012,.012]],32,.86)),L.hat,[0,0,-.003],[1,1,1],`cap-crown`),R(we,t(`cap-brim`,()=>hp([[.002,.117,.106,.054,0,.058],[.01,.119,.112,.055,0,.058],[.018,.112,.102,.048,0,.054]],24,.75)),_?L.dark:L.hat,[0,.105,.038],[h===`peak`?1.3:1,1,1],`cap-brim`),R(we,t(h+`:hat-band`,()=>hp([[.108,g.headWidth+.017,.138,.148],[.12,g.headWidth+.019,.139,.149]],32)),_?L.dark:L.hat,[0,0,-.003],[1,1,1],`cap-band`),re(we,L.cream,[.038,.026,.005],[0,.147,.135],`cap-badge`));let Ee=[],De=[],Oe=k.map(e=>b.indexOf(e)),ke=A.map(e=>b.indexOf(e)),B=j.map(e=>b.indexOf(e));for(let[e,r]of[-1,1].entries()){let o=b.indexOf(E[e]),s=b.indexOf(D[e]),c=g.hipHeight,l=c-g.thigh,u=l-g.shin;ie(t(h+`:trouser-`+e,()=>xp(hp([[c+.025,.096,.112,.109,r*F,0],[c-.055,.105,.118,.108,r*F,.003],[l+.16,.096,.106,.096,r*F,.004],[l+.085,.089,.102,.091,r*F,.012],[l+.041,.093,.092,.094,r*F,.02],[l+.014,.086,.099,.087,r*F,.024],[l-.024,.087,.088,.087,r*F,.02],[l-.092,.081,.083,.085,r*F,.007],[u+.16,.071,.077,.074,r*F,-.003],[u+.096,.067,.069,.067,r*F,-.001],[u+.077,.072,.07,.07,r*F,.001],[u+.048,.069,.068,.068,r*F,.001]],24,.9),(e,t)=>Sp(o,s,1-Dp(t,l-.065,l+.065)))),L.pants,`continuous-trouser-`+e),R(O[e],a,L.shoes,[0,0,0],[1,1,1],`shoe`),R(O[e],i,L.cream,[0,0,0],[1,1,1],`shoe-sole`),R(O[e],n,L.shoes,[0,.043,-.023],[.05,.042,.049],`shoe-tongue`);for(let t of[.021,.042,.063])re(O[e],L.cream,[.061,.005,.008],[0,.039-t*.2,t],`shoelace`);let d=r*g.shoulder,f=P-g.arm,m=f-g.forearm,v=(t,n)=>n>m+.04?Sp(Oe[e],ke[e],1-Dp(n,f-.052,f+.052)):Sp(ke[e],B[e],1-Dp(n,m-.015,m+.04));ie(t(h+`:arm-`+e,()=>xp(hp([[P+.01,.035,.035,.033,d-r*.012,0],[P-.035,.069,.067,.065,d,0],[f+.04,.056,.056,.052,d,0],[f,.052,.052,.049,d,0],[f-.045,.052,.054,.049,d,0],[m+.048,.039,.039,.035,d,0],[m-.01,.033,.029,.03,d,0]],24),v)),ne,`continuous-arm-`+e);let y=n=>t(h+`:sleeve-`+e+`-`+n,()=>xp(hp([[P+.033,.021,.025,.025,d-r*.024,0],[P+.012,.059,.064,.061,d-r*.012,0],[P-.035,.074,.075,.071,d,.002],[f+.092,.072,.071,.065,d,.008],[f+.045,.064,.063,.062,d,.012],[f+.01,.068,.064,.061,d,.013],[f-.015,.064,.062,.058,d,.012],[f-.029,.064,.062,.058,d,.011],...n?[[m+.085,.053,.051,.048,d,.003],[m+.034,.048,.046,.044,d,.003]]:[]],24,.93),v)),x=ie(y(!1),te,`rolled-sleeve-`+e),S=ie(y(!0),te,`long-sleeve-`+e);x.visible=p||[`market`,`peak`].includes(h),S.visible=!x.visible,Ee.push(x),De.push(S),R(j[e],t(`palm`,()=>hp([[.013,.028,.02],[-.021,.036,.022],[-.049,.033,.02],[-.062,.028,.017]],20,.9)),ne,[0,0,0],[1,_?1.08:1,1],`palm`);let C=t(`fingers`,()=>hp([[.01,.029,.019],[0,.031,.02],[-.025,.028,.018],[-.046,.022,.015],[-.052,.009,.008]],20,.9));R(N[e],C,ne,[0,0,0],[1,1,1],`fingers`);let w=t(`thumb`,()=>hp([[.012,.013,.014],[-.009,.018,.017],[-.031,.015,.014],[-.049,.01,.01],[-.055,.003,.004]],16));R(M[e],w,ne,[0,0,0],[1,1,1],`thumb`);for(let t of[-.013,.01])R(N[e],n,L.lip,[t,-.039,.015],[.0012,.006,8e-4],`finger-fold`)}let Ae=new Cn;Ae.name=`mailbag`,w.add(Ae);let je=new Sn;if(je.position.set(.285,-.16,.02),w.add(je),p||h===`peak`){R(Ae,t(`mailbag`,()=>hp([[-.154,.082,.046],[-.128,.11,.058],[.1,.113,.057],[.14,.095,.048]],24,.77)),L.leather,[.275,-.18,-.065],[1,1,1],`satchel`);let e=t(`mailbag-flap`,()=>gp([[-.108,.056],[.108,.056],[.103,-.021],[.06,-.05],[-.068,-.05],[-.107,-.022]],.009));R(Ae,e,L.leather,[.275,-.115,-.128],[1,1,1],`satchel-flap`).rotation.y=Math.PI,re(Ae,L.cream,[.026,.039,.008],[.275,-.154,-.132],`satchel-buckle`),R(w,t(h+`:strap`,()=>new jo(new ha([[-.15,.265,-.055],[-.16,.28,.005],[-.14,.258,.068],[-.06,.15,g.depth+.012],[.06,.025,g.depth+.015],[.19,-.1,.092],[.275,-.17,-.04]].map(e=>new q(...e))),24,.01,6,!1)),L.leather,[0,0,0],[1,1,1],`satchel-strap`)}if(h===`market`&&ie(xp(t(`apron`,()=>hp([[.91,.203,.155,.002],[1.04,.196,.153,.002],[1.24,.169,.145,.002],[1.37,.126,.118,.002]],24,.85)).clone(),z),L.cream,`market-apron`),(_||h===`tram`)&&re(w,L.cream,[.07,.023,.006],[-g.shoulder*.5,.112,g.depth*1.01],`work-badge`),h===`lighthouse`)for(let e of[.03,.09,.15])re(w,L.cream,[.27,.014,.006],[0,e,g.depth*.99],`sailor-stripe`);let Me=new Vr({color:3688511,transparent:!0,opacity:.15,depthWrite:!1}),V=R(v,t(`shadow`,()=>new Xi(1,32)),Me,[0,.012,0],[.22,.16,1],`contact-shadow`);V.rotation.x=-Math.PI/2,V.castShadow=!1;let Ne={};for(let[e,t]of[`left`,`right`].entries()){let n=new Sn;n.name=t+`-grip`,n.position.set(0,-.057,.022),j[e].add(n),Ne[t]=n}Ne.bag=je;let Pe={height:g.headY+.205,halfWidth:Math.max(g.shoulder+.09,p?.39:0),hipHeight:g.hipHeight,thigh:g.thigh,shin:g.shin,stanceWidth:F*2,soleHeight:.075},Fe=Object.fromEntries(Object.entries(Pe).map(([e,t])=>[e,t*d])),Ie={scale:d,authored:Pe,world:Fe,gait:{thigh:g.thigh,shin:g.shin,reach:.46*(g.thigh+g.shin)/.791,clearance:.056}};v.userData.dimensions=Fe;let Le={body:C,chest:w,head:T,legs:E,knees:D,feet:O,arms:k,elbows:A,wrists:j,leftHand:j[0],rightHand:j[1],leftFoot:O[0],rightFoot:O[1],hips:C,skeleton:I},Re={blink:0,lookYaw:0,lookPitch:0,smile:0,read:0,time:0},ze={kind:`idle`,weight:0,time:0,handTargets:null},Be={hair:0,top:0,bottom:0,shoes:0},Ve=[o,0xa96661,0xd9d3be,6455171],He=[c,4343889,7893855,9599584],Ue=[4543822,0xa86759,0xd4ccba,6587506],We=[new q,new q],Ge=new q,Ke=new J,qe=new q,Je=new q,H=new Tt,U=new Tt,Ye=new Tt,Xe=new q,Ze=new q,Qe=new q,$e=new J,et=[0,0],tt=new q,nt=new q,rt=[new Tt,new Tt,new Tt],W=i.attributes.position;function it(e){let t=typeof e==`number`?{hair:e%3,top:e%4,bottom:e%4,shoes:e%4}:e??{};for(let e of Object.keys(Be))Number.isInteger(t[e])&&(Be[e]=Ep(t[e],0,e===`hair`?2:3));return te.color.setHex(Ve[Be.top]),L.pants.color.setHex(He[Be.bottom]),L.shoes.color.setHex(Ue[Be.shoes]),p&&(we.visible=Be.hair===0,Te.visible=Be.hair===2,L.hair.color.setHex(Be.hair===2?6574148:4274999),oe.forEach((e,t)=>{e.visible=t===Be.top}),Ee.forEach(e=>{e.visible=Be.top===0||Be.top===2}),De.forEach(e=>{e.visible=Be.top===1||Be.top===3})),{...Be}}function at(e={}){for(let t of Object.keys(Re))Number.isFinite(e[t])&&(Re[t]=t===`time`?e[t]:Ep(e[t],t.startsWith(`look`)?-1:0,1))}function ot(e={}){ze={kind:typeof e.kind==`string`?e.kind:`idle`,weight:Ep(e.weight??1,0,1),time:Number.isFinite(e.time)?e.time:0,handTargets:e.handTargets??null}}function st(){let e=(Re.time+(_?.7:0))%4.8,t=e>4.5?Math.sin((e-4.5)/.3*Math.PI):0,n=Ep(Math.max(Re.blink,t),0,1);for(let e=0;e<2;e++)le[e].scale.y=Math.max(.04,1-n),fe[e].visible=n>.85,ue[e].position.x=(e?1:-1)*.001+Re.lookYaw*.004,ue[e].position.y=-5e-4-Re.lookPitch*.003,de[e].position.y=ye+.033+Re.smile*.003-Re.read*.002;Ce.morphTargetInfluences[0]=Re.smile}function ct(){y.updateMatrixWorld(!0),Ke.copy(v.matrixWorld).invert();let e=1/0;for(let t of O)for(let n=0;n<W.count;n++)Ge.fromBufferAttribute(W,n).applyMatrix4(t.matrixWorld).applyMatrix4(Ke),e=Math.min(e,Ge.y);return e}function lt(e,t,n){if(!t?.isVector3||n<=0)return;v.updateMatrixWorld(!0);let r=k[e],i=A[e],a=j[e],o=Ne[e?`right`:`left`];rt[0].copy(r.quaternion),rt[1].copy(i.quaternion),rt[2].copy(a.quaternion),Ke.copy(r.parent.matrixWorld).invert(),tt.copy(t).applyMatrix4(Ke).sub(r.position),a.rotation.x=-.35,nt.copy(o.position).applyQuaternion(a.quaternion).add(a.position);let s=nt.length(),c=Ep(tt.length(),Math.abs(g.arm-s)+.002,(g.arm+s)*.997);Xe.copy(tt).normalize();let l=(g.arm**2-s**2+c**2)/(2*c),u=Math.sqrt(Math.max(1e-5,g.arm**2-l**2));Qe.set(e?-.2:.2,-.15,.7).addScaledVector(Xe,-Qe.dot(Xe)).normalize(),Ze.copy(Xe).multiplyScalar(l).addScaledVector(Qe,u),r.quaternion.setFromUnitVectors(wp,Ge.copy(Ze).normalize()),U.copy(r.quaternion).invert(),Ge.copy(Xe).multiplyScalar(c).sub(Ze).applyQuaternion(U).normalize(),i.quaternion.setFromUnitVectors(nt.normalize(),Ge),n<1&&(r.quaternion.slerpQuaternions(rt[0],r.quaternion,n),i.quaternion.slerpQuaternions(rt[1],i.quaternion,n),a.quaternion.slerpQuaternions(rt[2],a.quaternion,n))}function ut(e=0,t=0,n=0,r=null){let i=Ep(e,-1,1),a=Sf(r?.phase??Math.acos(Ep(-i/.59,-1,1)),r?.strength??Math.min(1,Math.abs(i)/.59),r?.run??0,Ie.gait);C.rotation.set(a.body.x,a.body.y,a.body.z),C.position.set(a.shift.x,0,a.shift.z),w.rotation.set(0,-a.body.y*.42,0),T.rotation.set(a.head.x+t*.13+Re.lookPitch*.23+Re.read*.2,a.head.y+Re.lookYaw*.4,a.head.z+t*.08);for(let e=0;e<2;e++){let t=a.legs[e],n=e?1:-1;et[e]=t.solePitch,E[e].rotation.set(t.hip,0,t.roll),D[e].rotation.set(t.knee,0,0),O[e].rotation.set(t.foot,0,0),k[e].rotation.set(t.arm,t.armYaw,t.armRoll),A[e].rotation.set(t.elbow,0,0),j[e].rotation.set(-.05,n*.12,n*.025),N[e].rotation.set(-.16,0,0),M[e].rotation.set(-.08,-n*.22,-n*.3)}let o=ze.weight,s=ze.kind,c=Math.sin(ze.time*2.1)*.025,l=s===`read`,u=[`offer`,`receive`].includes(s),d=[`operate`,`tune`,`strike`].includes(s);if(l||u||d){for(let e=0;e<2;e++){let t=e?1:-1,n=o*(d&&e===0?.28:1);k[e].rotation.x=G.lerp(k[e].rotation.x,l?-.45:u?-.73:-.82,n),k[e].rotation.z=G.lerp(k[e].rotation.z,t*(l?.12:u?.04:.08),n),A[e].rotation.x=G.lerp(A[e].rotation.x,l?-1.15:u?-.6:-.65,n),j[e].rotation.x=G.lerp(j[e].rotation.x,l?-.25:-.3,n),N[e].rotation.x=G.lerp(-.16,-.67,n),M[e].rotation.y=G.lerp(-t*.22,-t*.65,n)}T.rotation.x+=o*(l?.19:.055),T.rotation.y+=c*o}else s===`listen`?T.rotation.x+=Math.sin(ze.time*1.6)*.022*o:_&&s===`idle`&&(k[0].rotation.x-=o*.19,A[0].rotation.x-=o*.34,T.rotation.y+=Math.sin(ze.time*.32)*.055*o);if(n>0&&!l&&!u&&!d){let e=Math.sin(Math.min(1,n)*Math.PI);k[1].rotation.z-=e*1.65,A[1].rotation.x-=e*.75}if(Ae.rotation.set(a.bag.x,0,a.bag.z),v.updateMatrixWorld(!0),C.position.y=.012-ct()+Math.abs(t)*.008,ze.handTargets)for(let[e,t]of[`left`,`right`].entries())lt(e,ze.handTargets[t],o);st(),v.updateMatrixWorld(!0),I.update()}function dt(){v.updateMatrixWorld(!0);for(let e=0;e<2;e++)We[e].set(0,-.075,.025).applyMatrix4(O[e].matrixWorld);return We}function ft(e,t,n){if(!e?.isVector3||!t?.isVector3||!E[n])return!1;$e.copy(C.matrixWorld).invert(),v.getWorldQuaternion(Ye).invert(),Je.copy(t).applyQuaternion(Ye).normalize();let r=Math.atan2(Je.z,Je.y)+et[n];return qe.copy(e).applyMatrix4($e).sub(E[n].position),Ge.set(0,-.075,.025).applyAxisAngle(Tp,r-C.rotation.x),qe.sub(Ge),H.copy(C.quaternion).invert(),Ge.copy(Cp).applyQuaternion(H),qe.addScaledVector(Ge,-Ep(qe.dot(Ge),-.035,.035)),qe.length()<=(g.thigh+g.shin)*.997+.003/d}function pt(e){if(e?.feet){C.position.y+=Ep(e.pelvisOffset??0,-.035*d,.035*d)/d,v.updateMatrixWorld(!0),$e.copy(C.matrixWorld).invert();for(let t=0;t<2;t++){let n=e.feet[t],r=Ep(n?.weight??0,0,1);if(!n?.target||r<=0)continue;v.getWorldQuaternion(Ye).invert(),Je.copy(n.normal??Cp).applyQuaternion(Ye).normalize();let i=Math.atan2(Je.z,Je.y)+et[t];qe.copy(n.target).applyMatrix4($e).sub(E[t].position),Ge.set(0,-.075,.025).applyAxisAngle(Tp,i-C.rotation.x),qe.sub(Ge);let a=Ep(qe.length(),.08,(g.thigh+g.shin)*.997),o=Math.hypot(qe.y,qe.z),s=Math.acos(Ep((a**2-g.thigh**2-g.shin**2)/(2*g.thigh*g.shin),-1,1)),c=Math.atan2(-qe.z,-qe.y)-Math.atan2(g.shin*Math.sin(s),g.thigh+g.shin*Math.cos(s)),l=Math.atan2(qe.x,Math.max(.04,o));E[t].rotation.x=G.lerp(E[t].rotation.x,c,r),E[t].rotation.z=G.lerp(E[t].rotation.z,l,r),D[t].rotation.x=G.lerp(D[t].rotation.x,s,r),O[t].rotation.x=G.lerp(O[t].rotation.x,i-c-s-C.rotation.x,r),O[t].rotation.z=G.lerp(O[t].rotation.z,-Math.atan2(Je.x,Je.y)-l-C.rotation.z,r)}v.updateMatrixWorld(!0),I.update()}}return ut(0,0),{root:v,visualRoot:y,rig:Le,dimensions:Ie,handAnchors:Ne,pose:ut,setOutfit:it,setExpression:at,setPerformance:ot,getFootContacts:dt,canReachFootTarget:ft,applyFootSupport:pt}}}var jp=[{variant:`pier`,coat:3563363,hat:0xf6ebc5,pants:4281177,skin:0xc78962,accessory:0xe0b965},{variant:`tram`,coat:5930316,hat:3559242,pants:3951430,skin:0xe8ac76,accessory:0xf0d570},{variant:`blue`,coat:5472162,hat:0xf1d98d,pants:4348793,skin:0xb4775a,accessory:0xe7ecba},{variant:`market`,coat:0xb35c62,hat:0xd77571,pants:5070945,skin:0xd8a274,accessory:0xfddec3},{variant:`peak`,coat:0xf1d572,hat:5602385,pants:6388309,skin:0xd19062,accessory:0xf5e9b3},{variant:`lighthouse`,coat:7045273,hat:0xf5f2df,pants:4739688,skin:0xda986b,accessory:0xf0c654}],{clamp:Mp,lerp:Np,smoothstep:Pp}=G,Fp=4.4,Ip=.08,Lp=.84,Rp=.53;function zp(e,t){let n=Mp(e.dot(t),-1,1);return{from:e,angle:Math.acos(n),tangent:t.clone().addScaledVector(e,-n).normalize()}}function Bp(e,t,n,r){let i=t*e.angle,a=Math.cos(i),o=Math.sin(i);n.copy(e.from).multiplyScalar(a).addScaledVector(e.tangent,o),r.copy(e.tangent).multiplyScalar(a).addScaledVector(e.from,-o)}function Vp(e,t,n,r,i={}){let a=n.clone(),o=i.fromLand?.clone()??yd(e.lon,e.lat),s=i.toLand?.clone()??yd(t.lon,t.lat),c=zp(yd(e.berthLon,e.berthLat),yd(t.berthLon,t.berthLat)),l=zp(a,o),u=l.angle*18/sf,d={direction:new q,heading:new q,lift:Ip},f={normal:new q,heading:new q,lift:0,speed:0},p=0;function m(e,t,n){return e.copy(d.direction).multiplyScalar(r(d.direction)+d.lift+t).addScaledVector(d.heading,n)}function h(e,t){let n=e.clone().multiplyScalar(r(e)),i=new q().crossVectors(d.direction,d.heading),a=Math.sign(n.dot(i))||1,o=n.dot(d.heading),s=Math.sign(o)*Math.max(2.1,Math.abs(o)),c=[n,m(new q,.23,s).addScaledVector(i,a*1.12),m(new q,Lp,Rp).addScaledVector(i,a*1.12),m(new q,Lp,Rp)].map(e=>({radius:e.length(),direction:e.normalize()}));t||c.reverse();let l=0;return{segments:c.slice(1).map((e,t)=>{let n=c[t],r=zp(n.direction,e.direction),i=l;return l+=r.angle,{leg:r,start:i,end:l,floorFrom:n.radius,floorTo:e.radius}}),length:l}}Bp(c,0,d.direction,d.heading);let g=h(o,!0);Bp(c,1,d.direction,d.heading);let _=h(s,!1),v=Math.max(.88,g.length*18/sf),y=Math.max(.88,_.length*18/sf),b=u+v,x=b+Fp,S=x+y;function C(e,t,n){let i=e.length*t,{leg:a,start:o,floorFrom:s,floorTo:c}=e.segments.find(({end:e})=>i<=e)??e.segments.at(-1),l=Mp((i-o)/a.angle,0,1);Bp(a,l,f.normal,f.heading),f.lift=Np(s,c,l)-r(f.normal),f.speed=e.length*18/n}function w(e,t){p=Math.min(S,p+e);let n=Mp((p-b)/Fp,0,1);Bp(c,Pp(n,0,1),d.direction,d.heading);let i=Math.sin(n*Math.PI)*Math.sin(n*21);if(d.lift=Ip+(t?0:i*.045),p<u)Bp(l,p/u,f.normal,f.heading),f.lift=0,f.speed=sf;else if(p<b)C(g,(p-u)/v,v);else if(p<x){let e=m(f.normal,Lp,Rp).length();f.normal.divideScalar(e),f.heading.copy(d.heading).addScaledVector(f.normal,-d.heading.dot(f.normal)).normalize(),f.lift=e-r(f.normal),f.speed=0}else C(_,(p-x)/y,y);return p/S}return w(0,!0),{boat:d,rider:f,departure:a,landing:s,advance:w}}var Hp=new q;function Up(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Hp.copy(t),Hp[r]=0,Hp.normalize();let l=.5*o/(o+s),u=1-Hp.angleTo(e)/c;return Math.sign(Hp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Wp=class e extends Yi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Up(m,c,`z`,`y`,i,n),f[a+1]=1-Up(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Up(m,c,`z`,`y`,i,n),f[a+1]=1-Up(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Up(m,c,`x`,`z`,i,e),f[a+1]=Up(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Up(m,c,`x`,`z`,i,e),f[a+1]=1-Up(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Up(m,c,`x`,`y`,i,e),f[a+1]=1-Up(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Up(m,c,`x`,`y`,i,e),f[a+1]=1-Up(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Gp=`#324855`,Kp=`#d4d5bf`,qp=`#dabb82`,Jp=`#527d90`;function Yp(e,t,n,r){let i=0;for(let[a,o,s,c=0]of t){e.box(c,i+o/2,0,a,o,s,n);for(let t of[-1,1]){e.box(c+t*a*.42,i+o/2,t*s*.39,.046,o+.012,.075,Kp);for(let n=.15;n<o-.04;n+=.233){let o=i+n;e.box(c,o,t*(s/2+.007),a*.97,.028,.034,Gp),e.box(c+t*(a/2+.011),o,0,.033,.028,s*.97,Gp),Math.round(n*21)%3!=1&&e.window(c+t*a*.19,o+.063,t*(s/2+.029),a*.24,.077,.033,r)}}i+=o}return i}function Xp(e){e.box(0,.17,0,2.15,.38,1.7,`#728787`),e.box(0,.46,.75,1.93,.86,.57,`#aeb1a1`),e.box(0,.42,1.045,.66,.75,.035,`#375967`);for(let t of[-.68,.68])e.window(t,.47,1.048,.39,.64,.033,`#e3bb80`);e.box(0,.91,.88,2.03,.08,.93,Kp);let t=Yp(e,[[1.22,3.45,1.13],[1.15,1.08,1.02],[1.04,.7,.91],[.88,.42,.72]],`#6c8f9b`,`#e3bb80`);for(let t of[-1,1]){for(let n of[-.43,-.215,0,.215,.43])e.box(n,2.08,t*.584,.026,3.96,.035,`#b7c9c1`);for(let n of[-.35,0,.35])e.box(n,4.52,t*.527,.024,1.31,.035,`#c1cec3`)}e.box(0,t+.12,0,.78,.25,.65,Jp);for(let n of[-.35,.35])for(let r of[-.28,.28])e.box(n,t+.32,r,.1,.63,.11,Kp)}function Zp(e,t,n){e.box(0,.14,0,1.96,.31,1.58,`#9aa990`),e.box(0,1.4,0,1.35,2.4,1.1,`#416d83`);let r=`#b8d5ce`,i=[[-.85,.3,-.69],[.83,.3,-.69],[.83,.3,.69],[-.85,.3,.69],[-.85,3.03,-.69],[.83,4.28,-.69],[.49,4.95,.69],[-.85,2.64,.69],[.15,4.95,-.69],[.15,4.95,.69]].map(e=>new q(...e));[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,8],[5,6,9,8],[6,7,9],[7,4,8,9]].forEach((e,r)=>{let a=[];for(let t=1;t<e.length-1;t++)for(let n of[e[0],e[t],e[t+1]])a.push(...i[n].toArray());let o=new Tr;o.setAttribute(`position`,new Y(a,3)),o.computeVertexNormals(),t.add(new X(o,n([`#416d83`,`#4d8294`,`#648a99`,`#487183`][r%4])))});let a=(e,i,a)=>{let o=new X(new Yi(a,e.distanceTo(i),a),n(r));o.position.copy(e).lerp(i,.5),o.quaternion.setFromUnitVectors(new q(0,1,0),i.clone().sub(e).normalize()),t.add(o)};for(let e of[-1,1]){let t=e*.705,n=[[-.82,.32,t],[.81,.32,t]],r=[[-.82,1.48,t],[.72,1.48,t]],i=[[-.82,2.6,t],[.65,2.6,t]];for(let[e,t]of[[n,r],[r,i]])a(new q(...e[0]),new q(...t[1]),.041),a(new q(...e[1]),new q(...t[0]),.041);let o=e>0?[.49,4.92,t]:[.15,4.92,t];a(new q(...i[0]),new q(...o),.046),a(new q(...i[1]),new q(...o),.046)}e.box(.19,5.32,-.53,.055,.89,.056,r),e.box(.43,5.39,.53,.052,1.05,.053,r)}function Qp(e,t,n){e.box(0,.055,0,2.66,.13,1.37,`#bab197`),e.box(0,.18,0,2.29,.14,1.01,`#759594`);let r=new Cn;r.position.y=1.65,t.add(r);for(let e of[-.13,.13]){let t=new X(new Ao(1.11,.027,7,50),n(`#e9e2cd`));t.position.z=e,r.add(t)}for(let e=0;e<16;e++){let t=e*Math.PI/8,i=new X(new Yi(.018,1.09,.016),n(`#b9d4c6`));i.position.set(-Math.sin(t)*.55,Math.cos(t)*.55,0),i.rotation.z=t,r.add(i);let a=new Cn;a.position.set(-Math.sin(t)*1.11,Math.cos(t)*1.11,.012);let o=new X(new Yi(.184,.135,.31),n(`#b25e54`)),s=new X(new Yi(.162,.07,.318),n(`#738d90`));s.position.y=.032,a.add(o,s),r.add(a)}for(let e of[-.23,.23]){let r=new X(new Yi(.083,1.65,.093),n(Kp)),i=new q(e*3.75,.1,e*1.57),a=new q(0,1.68,e*.37);r.scale.y=i.distanceTo(a)/1.65,r.position.copy(i).lerp(a,.5),r.quaternion.setFromUnitVectors(new q(0,1,0),a.clone().sub(i).normalize()),t.add(r)}e.drum(0,1.65,0,.13,.13,.365,`#ca7863`,10)}function $p(e,t,n){e.box(0,.17,0,3.55,.37,2.31,`#b7b39d`),e.box(0,.52,0,3.19,.75,1.91,`#78948f`);for(let t of[-1.2,-.8,-.4,0,.4,.8,1.2])e.box(t,.55,.98,.032,.65,.045,Kp),e.window(t,.39,1.02,.28,.18,.052,qp);for(let e=0;e<3;e++){let r=[];for(let t=0;t<=26;t++){let n=t/26*Math.PI,i=Math.cos(n)*(1.9-e*.19),a=Math.sin(n)*(.48+e*.028),o=.83+e*.24+a,s=1.24+Math.sin(n)*.35-e*.17,c=-1.11+e*.11;r.push(i,o,s,i,o+.1,c)}let i=new Tr;i.setAttribute(`position`,new Y(r,3));let a=[];for(let e=0;e<52;e+=2)a.push(e,e+1,e+2,e+1,e+3,e+2);i.setIndex(a),i.computeVertexNormals(),t.add(new X(i,n([`#9bb2aa`,`#b6cbc0`,`#cccebb`][e])));let o=new ha(Array.from({length:27},(e,t)=>new q(...r.slice(t*6,t*6+3))));t.add(new X(new jo(o,34,.029,5,!1),n(`#e0d9bb`)))}}function em(e,t,n){e.box(0,.15,0,.92,.32,.87,`#be916c`),e.box(0,1.28,0,.57,2.04,.55,`#ab624d`);for(let t of[.29,.49,1.08,1.76,2.12,2.35])e.box(0,t,0,.66,.07,.63,`#d5ae83`);e.box(0,2.25,0,.64,.47,.65,`#ad7159`),e.roof(0,2.64,0,.7,.37,.7,`#467366`),e.drum(0,2.89,0,.027,.038,.25,qp,8),e.box(0,.52,.293,.16,.35,.051,`#644c43`);for(let e=0;e<4;e++){let r=new Cn;r.rotation.y=e*Math.PI/2,t.add(r);let i=new X(new Xi(.198,36),n(`#f0d9a4`));i.position.set(0,2.245,.334),r.add(i);for(let e=0;e<12;e++){let t=e*Math.PI/6,i=new X(new Yi(.014,e%3?.022:.039,.009),n(Gp));i.position.set(Math.sin(t)*.158,2.245+Math.cos(t)*.158,.342),i.rotation.z=-t,r.add(i)}for(let[e,t]of[[-.55,.1],[1.1,.145]]){let i=new X(new Yi(.02,t,.009),n(Gp));i.rotation.z=e,i.position.set(-Math.sin(e)*t*.5,2.245+Math.cos(e)*t*.5,.349),r.add(i)}}}function tm(e,t,n,r){if(t===`space`){e.box(0,.125,0,2.97,.29,2.19,`#a5a494`);let t=new X(new ko(1,46,23,0,Math.PI*2,0,Math.PI/2),r(`#e4ddc9`));t.position.y=.28,t.scale.set(1.14,1.26,1.06),n.add(t),e.box(0,.3,.84,1.35,.32,.34,`#718b88`);for(let t of[-.48,-.16,.16,.48])e.box(t,.28,1.02,.047,.31,.042,Kp);return}if(t===`art`){for(let t=0;t<4;t++){let n=2.48-t*.12,r=.27+t*.32;e.box(0,r,0,n,.38,1.45-t*.075,t%2?`#9f9c90`:`#b1ad9b`),e.box(0,r-.14,.79-t*.036,n-.18,.092,.18,`#64787c`);for(let n=0;n<10;n++)e.box((n-4.5)*.209,r,.75-t*.035,.028,.22,.052,`#c6bda7`)}return}e.box(0,.23,0,3.29,.47,1.96,`#a77868`),e.box(0,.47,.94,2.9,.52,.14,`#80685c`);for(let t=-1.27;t<=1.3;t+=.18)e.box(t,.46,1.03,.034,.52,.045,`#cca98c`);let i=[[-1.7,.48],[-1.2,1.31],[-.62,1.51],[.23,.91],[.76,1.17],[1.53,.75]],a=[];for(let e=1;e<i.length;e++){let[t,n]=i[e-1],[r,o]=i[e];a.push(t,n,1.06,r,o,1.06,r,o,-1.08,t,n,1.06,r,o,-1.08,t,n,-1.08),a.push(t,n,1.06,t,.46,1.06,r,.46,1.06,t,n,1.06,r,.46,1.06,r,o,1.06)}let o=new Tr;o.setAttribute(`position`,new Y(a,3)),o.computeVertexNormals(),n.add(new X(o,r(`#c59c89`)))}function nm(e,t){if(e.box(0,.16,0,2.71,.34,1.79,`#95a194`),t===`icc`){let t=Yp(e,[[1.65,1.2,1.49],[1.53,3.71,1.29],[1.42,1.11,1.17],[1.27,.32,1.07]],`#4d7789`,`#d1c594`);e.box(0,t+.1,0,1.26,.27,1.04,`#9aaead`);for(let n of[-1,1])e.box(n*.56,t-.16,.54,.049,.75,.042,`#c3c6b1`);for(let t of[-1,1]){for(let n of[-.58,-.29,0,.29,.58])e.box(n,3.16,t*.661,.021,3.72,.028,`#a5b8b3`);e.box(t*.706,5.42,0,.031,1,1.18,`#9aafb1`)}}else{e.box(0,.38,0,3.11,.55,1.47,`#697a73`),e.box(0,1.11,0,2.84,1.18,.97,`#465f60`),e.box(0,1.7,0,2.94,.11,1.04,`#87958a`);for(let t=0;t<22;t++){let n=(t-10.5)*.128;e.box(n,1.116,.497,.029,1.12,.035,`#a2a48d`);for(let r=0;r<4;r++)(r+t)%4<2&&e.window(n+.06,.72+.24*r,.507,.078,.12,.029,[`#b6ab83`,`#d39261`,`#788d7d`][t%3])}}}function rm(e,t,n){e.box(0,.12,0,2.83,.29,1.88,`#a6a78b`),e.box(0,.62,0,1.13,1.03,1.2,`#787b76`),e.box(0,.95,.59,1.18,.58,.13,`#6b8c8d`);for(let t=0;t<6;t++)e.box((t-2.5)*.19,.96,.67,.031,.54,.028,Kp);let r=[];for(let e=0;e<=36;e++){let t=(e/36-.5)*3.12,n=(Math.abs(t)/1.56)**2.9,i=.97-.29*Math.abs(t)/1.56;r.push(t,1.33+n*.68,i,t,1.33+n*.68,-i)}let i=new Tr;i.setAttribute(`position`,new Y(r,3));let a=[];for(let e=0;e<72;e+=2)a.push(e,e+2,e+1,e+1,e+2,e+3);i.setIndex(a),i.computeVertexNormals(),t.add(new X(i,n(`#9fac9d`)));for(let e of[-1,1]){let i=new ha(Array.from({length:37},(t,n)=>new q(r[n*6],r[n*6+1]+.034,e*r[n*6+2])));t.add(new X(new jo(i,45,.052,7,!1),n(`#d7cec0`)))}e.box(0,1.45,0,1.63,.1,1.01,`#d4c4a3`)}function im(e,t,n,r){e.box(0,.075,1.13,1.16,.15,2.34,`#827771`),e.box(0,.16,1.12,1.15,.08,2.32,`#c4aa85`);for(let t=0;t<13;t++)e.box(0,.204,t*.16+.13,1.12,.025,.146,t%3?`#c4a681`:`#d9ba92`);for(let t of[-1,1]){for(let n of[.08,.46,.84,1.23,1.6,1.98])e.box(t*.56,.302,n,.05,.28,.05,`#446e62`);e.box(t*.56,.421,1.015,.041,.052,2.05,`#779485`),e.box(t*.63,.4,-.35,.11,.8,.12,`#537969`),e.box(t*.63,.4,.23,.11,.8,.12,`#537969`)}e.box(0,.8,-.07,1.62,.12,1.02,r?`#5a7c6b`:`#5c7d6d`),e.roof(0,.97,-.07,1.66,.28,1.06,r?`#6a8e78`:`#789786`),e.box(0,.62,.45,1.12,.21,.06,`#dcc59b`);let i=r?-.98:.98;e.box(i,.1,-.2,.64,.19,.74,`#9f8d73`),e.box(i,.5,-.2,.57,.7,.66,`#d7c7a3`),e.box(i,.44,.141,.46,.34,.028,`#426b5b`),e.window(i,.68,.145,.39,.16,.035,`#82998c`),e.box(i,.58,.2,.51,.045,.14,`#b89463`),e.box(i,.91,-.2,.69,.11,.79,`#48725e`),e.box(i,.92,.22,.56,.09,.035,`#e0be7d`);for(let t of[-.15,0,.15])e.box(i+t,.92,.243,.075,.042,.012,`#6b8065`);e.box(i,.31,.163,.19,.14,.019,`#e8d6b3`);for(let t of[.84,1.42])e.box(-i*.47,.3,t,.19,.065,.34,`#866f50`),e.box(-i*.47,.19,t,.06,.18,.26,`#537567`);for(let[e,r]of[[-.61,.81],[.61,1.72]]){let i=new X(new Ao(.105,.035,5,10),n(`#394d46`));i.position.set(e,.13,r),i.rotation.y=Math.PI/2,t.add(i)}let a=new X(new Ao(.126,.035,6,12),n(`#e7c7a0`));if(a.position.set(-i*.64,.6,.252),t.add(a),e.box(-i*.64,.73,.256,.052,.066,.07,`#be6d51`),e.box(-i*.64,.47,.256,.052,.066,.07,`#be6d51`),r){e.box(-.65,1.1,-.24,.34,.38,.34,`#e0cba8`),e.roof(-.65,1.4,-.24,.38,.26,.38,`#527969`);let r=new X(new Xi(.09,18),n(`#dea974`));r.position.set(-.65,1.11,-.063),t.add(r),e.box(-.65,1.14,-.055,.011,.069,.009,`#3d6354`),e.box(-.626,1.11,-.055,.055,.011,.009,`#3d6354`)}}function am(e,t,n){let r=new Do(new Ia([[-.043,-.088],[-.074,-.045],[-.108,-.018],[-.113,.006],[-.097,.018],[-.061,-.003],[-.077,.075],[-.071,.096],[-.057,.098],[-.043,.081],[-.029,.04],[-.032,.112],[-.024,.13],[-.009,.131],[.001,.113],[.007,.047],[.016,.109],[.027,.121],[.039,.114],[.042,.101],[.04,.042],[.056,.085],[.067,.089],[.077,.077],[.077,.052],[.071,.01],[.057,-.054],[.039,-.089]].map(([e,t])=>new K(e,t))));e.box(0,.415,.62,3.55,.046,.067,`#507c78`);for(let t of[-1.74,-.87,0,.87,1.74])e.box(t,.218,.62,.049,.44,.063,`#507c78`);for(let[i,a]of[-1.47,-.9,-.33,.24,.81,1.38].entries()){e.box(a,.435,.5,.44,.049,.32,`#7d6757`),e.box(a,.463,.5,.41,.015,.29,`#a68262`);let o=new X(r,n(`#5f5349`));o.rotation.x=-Math.PI/2,o.scale.x=i%2==0?1:-1,o.position.set(a,.474,.5),t.add(o)}let i=2.24;e.box(i,.104,.09,.74,.25,.62,`#9b9384`),e.box(i,.27,.09,.64,.12,.54,`#c0ab8d`),e.box(i,.48,.09,.44,.36,.27,`#976747`),e.box(i,.46,-.075,.33,.2,.08,`#ba8a59`);for(let[e,r,i]of[[2.1100000000000003,.765,.155],[2.3800000000000003,.756,.131]]){let a=new Ia;a.absarc(0,0,i,0,Math.PI*2,!1);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=new Fa;n.absarc(Math.cos(t)*i*.49,Math.sin(t)*i*.49,i*.21,0,Math.PI*2,!0),a.holes.push(n)}let o=new X(new xo(a,{depth:.056,bevelEnabled:!1,curveSegments:12}),n(`#b88a58`));o.position.set(e,r,.06),t.add(o)}e.box(2.49,.49,.09,.14,.17,.17,`#c09460`)}function om(e,t,n){let r=`#c8d0c3`,i=`#738991`;e.box(0,.012,.12,3.54,.055,2.18,`#bcbda8`,0,!0);let a=[2.55,3.48,2.98];for(let[t,n]of[-1.03,0,1.03].entries()){let o=a[t];e.box(n,.92+o/2,0,.88,o,1.24,`#536d74`),e.box(n,.94+o,0,.99,.11,1.39,r);for(let r=0;r<Math.floor(o/.22);r++){let a=1.03+r*.22;for(let o of[-1,1]){e.box(n,a,o*.638,.9,.037,.041,i);for(let i of[-.27,0,.27]){let s=(r+t+Math.round(i*10))%3!=0;(s?e.window:e.box)(n+i,a+.087,o*.642,.235,.1,.025,s?`#dcc796`:`#425d69`)}}}}let o=(e,i,a=.046)=>{let o=new q(...e),s=new q(...i),c=new X(new Yi(a,o.distanceTo(s),a),n(r));c.position.copy(o).lerp(s,.5),c.quaternion.setFromUnitVectors(new q(0,1,0),s.sub(o).normalize()),c.name=`hsbc-external-steel`,c.castShadow=!0,t.add(c)};for(let t of[-1,1]){let n=t*.72;for(let t of[-1.55,-.515,.515,1.55]){let a=Math.abs(t)>1?3.68:4.55;e.box(t,a/2,n,.105,a,.13,r),e.box(t,.19,n,.19,.35,.23,i)}for(let t of[1,1.88,2.77,3.48]){e.box(0,t,n,3.18,.073,.094,r);for(let e of[-1.03,0,1.03])o([e-.47,t+.03,n],[e,t+.39,n]),o([e,t+.39,n],[e+.47,t+.03,n])}}for(let t of[-1.33,1.33])e.box(t,.1,1.03,.31,.19,.38,`#9a947c`),e.box(t,.29,1,.16,.26,.24,`#796d4d`),e.drum(t,.45,1.08,.086,.086,.15,`#887956`),e.box(t,.25,1.18,.22,.09,.16,`#887956`)}function sm(e){let t=.82,n=`#b6b7a2`,r=`#415f63`,i=`#dfc491`;e.box(0,.013,.2,3.69,.055,2.72,`#b8b6a1`,0,!0);for(let[a,o]of[{x:-.85,z:-.91,w:1.7,d:.68,h:4.12,color:`#a7b5a4`},{x:.85,z:-.91,w:1.7,d:.68,h:4.45,color:`#b5a291`},{x:-1.36,z:.25,w:.68,d:2.17,h:4.12,color:`#b7a28f`},{x:0,z:.1,w:.67,d:1.87,h:4.04,color:`#a6b7ac`},{x:1.36,z:.25,w:.68,d:2.17,h:4.45,color:`#b5b09a`}].entries()){e.box(o.x,o.h/2,o.z,o.w,o.h,o.d,o.color),e.box(o.x,o.h+.044,o.z,o.w+.1,.088,o.d+.1,n),e.box(o.x,.46,o.z+o.d/2+.017,o.w*.56,.78,.035,r);for(let s=0;s<4;s++){let c=1.22+s*t;if(!(c+.29>o.h)){for(let t of[-1,1]){let l=Math.max(2,Math.round(o.w/.33));for(let u=0;u<l;u++){let d=o.x+(u-(l-1)/2)*(o.w-.12)/l,f=o.z+t*(o.d/2+.025),p=(a+s+u)%3!=0;(p?e.window:e.box)(d,c,f,(o.w-.14)/l*.72,.31,.028,p?i:r),e.box(d,c-.19,f+t*.025,(o.w-.1)/l,.055,.1,n),(u+s)%3==0&&e.box(d,c+.21,f+t*.032,.15,.1,.12,`#929e92`)}}if(a>=2)for(let t of[-1,1])for(let l=0;l<4;l++){let u=o.x+t*(o.w/2+.022),d=o.z+(l-1.5)*.46,f=(a+s+l)%4!=1;(f?e.window:e.box)(u,c,d,.027,.31,.29,f?i:r),e.box(u+t*.03,c-.19,d,.1,.055,.38,n),(l+s+a)%3==0&&e.box(u+t*.06,c+.21,d,.13,.1,.15,`#8c9c91`)}}}for(let t of[-1,1])e.box(o.x+t*(o.w/2-.03),o.h/2,o.z+o.d/2+.048,.024,o.h-.1,.026,`#7e9188`);a>=2&&(e.box(o.x,o.h+.16,o.z-.3,.36,.24,.34,`#9ba498`),e.box(o.x,o.h+.29,o.z-.3,.4,.04,.38,`#c0bda4`))}for(let[n,r]of[-.68,.68].entries()){e.box(r,1.02,1.36,.67,.1,.4,n?`#7c9b8f`:`#ad7970`),e.box(r,.94,1.58,.67,.07,.035,`#dfc69a`);for(let t of[-1,1])e.box(r+t*.29,.49,1.35,.035,.98,.035,`#6f887c`);for(let n of[1,3]){e.box(r,1.11+n*t,.48,.55,.017,.018,`#738879`);for(let[i,a]of[`#c3a37c`,`#7c9c9d`].entries())e.box(r-.15+i*.25,1.02+n*t,.48,.17,.19,.018,a)}}}function cm(e,t){let n=new Map,r=e=>(n.has(e)||n.set(e,dp({color:e,side:2,surface:`plaster`})),n.get(e)),i={ifc:Xp,"bank-of-china":Zp,"observation-wheel":Qp,"convention-centre":$p,"clock-tower":em,"cultural-centre":(e,t,n)=>tm(e,`culture`,t,n),"space-museum":(e,t,n)=>tm(e,`space`,t,n),"art-museum":(e,t,n)=>tm(e,`art`,t,n),"m-plus":e=>nm(e,`m+`),icc:e=>nm(e,`icc`),"peak-tower":rm,"central-pier":(e,t,n)=>im(e,t,n,!0),"tsim-sha-tsui-pier":(e,t,n)=>im(e,t,n,!1),"avenue-of-stars":am,"hsbc-main-building":om,"monster-building":sm};for(let{id:n,lon:a,lat:o,region:s}of Sd){if(!i[n])continue;let c=s===`香港島`?Math.PI:0,l=t(a,o,c);i[n](e(a,o,c),l,r);let u=[];l.traverse(e=>{if(!e.isMesh||e.geometry.type!==`BufferGeometry`)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.getSize(new q);Math.max(t.x,t.y,t.z)<.8||(e.updateMatrix(),u.push({parent:e.parent,ink:fp(e.geometry,[e.matrix],{opacity:.62,color:`#273b36`,wobble:.004})}))});for(let{parent:e,ink:t}of u)e.add(t)}}var lm=`#b9ae93`,um=`#829b51`,dm=`#617e47`;function fm({drum:e,taper:t},n,r,i,a){e(n,i*.22,r,.037,.055,i*.62,`#776149`,6),t(n,i*.68,r,i*.52,i*.59,i*.46,a),t(n+.07,i*.49,r-.045,i*.36,i*.4,i*.38,a)}function pm({box:e}){let t=`#c8a372`,n=`#495e60`;e(0,-.015,.04,2.06,.1,1.43,lm),e(0,.01,-1.44,2.43,.27,1.6,`#8e8979`),e(0,.28,-1.5,1.97,.58,1.31,`#9b8974`),e(0,.3,-.826,.63,.54,.045,`#635146`),e(0,.28,-.797,.44,.42,.018,`#a25243`),e(0,.51,-.75,.68,.06,.15,`#d7b394`),e(-.66,.35,-.823,.42,.18,.026,n),e(.66,.35,-.823,.42,.18,.026,n),e(-.14,.66,-1.44,2.29,.24,1.48,`#936a50`),e(-.19,.89,-1.51,2.49,.29,1.62,t),e(.27,1.08,-1.56,1.8,.18,1.41,n),e(.06,1.3,-1.63,2.76,.31,1.74,`#d3ad73`),e(.18,1.54,-1.68,2.6,.2,1.62,t),e(.28,1.67,-1.7,2.43,.1,1.56,`#e0c092`);for(let t of[1.24,1.34])e(.06,t,-.754,2.76,.025,.02,`#af895e`),e(-1.326,t,-1.63,.024,.025,1.74,`#ad845f`)}function mm(e){let{box:t,drum:n}=e;t(0,-.02,.1,2.27,.12,.5,lm,-.13),t(-.13,.063,-.4,1.6,.22,.69,um,.16),n(-.71,.069,-.58,.43,.43,.24,um,10),n(.31,.071,-.57,.38,.38,.23,um,10),fm(e,-.96,-.57,.56,`#64844e`),fm(e,-.68,-.91,.67,`#779751`),fm(e,-.29,-.92,.47,`#5e7f4e`);for(let e of[-.7,.42]){t(e,.12,-.14,.34,.055,.13,`#97714f`,-.17);for(let n of[-.11,.11])t(e+n,.015,-.14,.043,.16,.08,`#8c8875`)}t(.74,.064,-1.08,1.04,.25,.68,`#a09b88`),t(.77,.46,-1.09,.82,.25,.56,`#607774`);for(let e of[.46,1.06])t(e,.27,-1.13,.09,.29,.09,`#adb6a5`);t(.74,.61,-1.09,1.08,.11,.68,`#ddd9bd`),t(.55,.45,-.793,.19,.21,.02,`#a4b7a2`),t(.99,.45,-.793,.12,.21,.02,`#a4b7a2`)}function hm(e){let{box:t}=e;t(0,-.03,-.01,1.15,.12,2.16,um),t(0,-.025,.84,1.15,.125,.34,dm);for(let n of[-.78,.78])t(n,-.035,-.02,.36,.12,2.2,lm),fm(e,n*1.35,-.1,.53,`#77924d`),fm(e,n*1.35,-.68,.67,`#68854b`);let n=-1.61;for(let e of[-.88,.88]){t(e,.79,n,.48,1.83,.63,`#667e83`);for(let n of[-.14,0,.14])t(e+n,.85,-1.2870000000000001,.025,1.62,.027,`#9cad9f`)}t(0,1.83,n,2.22,.45,.66,`#789799`),t(0,2.08,n,2.27,.08,.69,`#b3b9a5`);for(let e of[1.74,1.88,2])t(0,e,-1.2730000000000001,2.19,.019,.022,`#b6bda9`)}function gm({box:e,drum:t}){let n=-.62,r=-.49;e(0,-.025,0,1.76,.12,1.27,`#bcb099`),t(n,.065,r,.32,.36,.17,`#915e54`,8),t(n,.16,r,.23,.26,.08,`#a87a66`,8),t(n,.35,r,.071,.11,.33,`#bf904a`,8);for(let t=0;t<5;t++){let i=t*Math.PI*2/5,a=Math.cos(i),o=Math.sin(i);e(n+a*.095,.48,r+o*.095,.29,.12,.14,`#c59750`,-i),e(n+a*.151,.56,r+o*.151,.25,.1,.18,`#e1b85e`,-i),e(n+a*.182,.63,r+o*.182,.19,.075,.195,`#f0c96d`,-i)}t(n,.62,r,.073,.075,.1,`#c7984e`,8)}function _m(e){pm(e(-55,23)),mm(e(-46,18.5)),hm(e(23,-18.1,Math.PI)),gm(e(44,-13.8,Math.PI))}var vm=new Set([`story`,`day`,`dusk`,`night`]),ym=new Set([`clear`,`rain`]);function bm(e){return{time:vm.has(e?.time)?e.time:`story`,weather:ym.has(e?.weather)?e.weather:`clear`}}function xm(e,t=0){let n=bm(e),r=n.time===`night`?1:n.time===`day`?0:n.time===`dusk`?.28:[.2,.32,.48,.66,.84,1,1][Math.max(0,Math.min(6,Math.floor(Number(t)||0)))];return{night:r,rain:Number(n.weather===`rain`),dusk:Math.max(0,1-Math.abs(r-.28)/.28)}}var Sm=new q(0,1,0),Cm=new q(0,0,1),wm=e=>{let t=Math.sin(e*127.1+31.7)*43758.5453;return t-Math.floor(t)};function Tm(e,{sky:t,groundRadius:n,surfaceRadius:r}){let i=new Cn;i.name=`harbour-weather`;let a=new Sn;function o(e,t,n,r){let o=new wi(t,new Vr({color:r,transparent:!0,opacity:0,depthWrite:!1,side:2}),n.length);o.name=e,o.userData.cameraObstacle=!1;for(let[e,t]of n.entries())a.position.copy(t.normal).multiplyScalar(t.radius),a.quaternion.setFromUnitVectors(Cm,t.normal),a.scale.set(t.width,t.length,1),a.updateMatrix(),o.setMatrixAt(e,a.matrix),t.color&&o.setColorAt(e,new An(t.color));return i.add(o),o}let s=[];for(let e=0;e<2;e++)for(let t=0;t<14;t++){let n=-48+t*7+e*2,i=wd(n);for(let a=0;a<9;a++){let o=yd(n+(wm(t*39+a)-.5)*.9,e?i.north-2-a*.64:i.south+2+a*.64);r(o)>18.015||s.push({normal:o,radius:18.025,width:.12+wm(a+t*13)*.39,length:.016+wm(a+t*7)*.025,color:t%3?`#f4bc76`:`#8ac3c8`})}}let c=o(`painted-harbour-reflections`,new Eo(1,1),s,`#ffffff`),l=[];for(let e of bd)for(let t=0;t<8;t++){let r=yd(e.lon+(wm(t+e.lon)-.5)*5,e.lat+(wm(t+e.lat)-.5)*4);l.push({normal:r,radius:n(r)+.012,width:.09+wm(t+12)*.19,length:.035+wm(t+22)*.07})}let u=o(`wet-paving`,new Xi(.5,9),l,`#a2bfbd`),d=bd.map(e=>{let t=yd(e.lon+1.8,e.lat-1.2);return{normal:t,radius:n(t)+.014,width:.42,length:.32}}),f=o(`warm-pavement-light`,new Xi(.5,12),d,`#f1bf7b`),p=[],m=[],h=[];for(let e=0;e<440;e++)for(let t=0;t<2;t++)p.push((wm(e*3)-.5)*8,0,(wm(e*3+1)-.5)*8),m.push(wm(e*3+2)),h.push(t);let g=new Tr;g.setAttribute(`position`,new Y(p,3)),g.setAttribute(`phase`,new Y(m,1)),g.setAttribute(`endpoint`,new Y(h,1));let _=new Ho({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},opacity:{value:0},tint:{value:new An(`#cee0dc`)}},vertexShader:`attribute float phase, endpoint; uniform float time;
      void main(){ vec3 p=position; float fall=fract(phase-time*.64);
        p.y=fall*5.5+endpoint*.115; p.x+=fall*.30+endpoint*.012;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform vec3 tint; uniform float opacity;
      void main(){
        gl_FragColor=vec4(tint,opacity);
        #include <colorspace_fragment>
      }`}),v=new Ui(g,_);v.name=`local-rain`,v.frustumCulled=!1,v.userData.cameraObstacle=!1,i.add(v),i.traverse(e=>{e.userData.cameraObstacle=!1}),e.add(i);let y={skyColor:[`#68bdb9`,`#b4afa3`,`#182b45`,`#546d7b`],cloudColor:[`#a4e3d2`,`#e0c6a5`,`#34485f`,`#7d939b`],contourColor:[`#6ca9a5`,`#aaa591`,`#1b3049`,`#627782`]};for(let e in y)y[e]=y[e].map(e=>new An(e));let b={night:0,rain:0,dusk:0},x=!1;function S(n,r={}){let i=xm(r.atmosphere,r.completed?.length??0),a=x?1-Math.exp(-2.5*Math.max(0,n)):1;x=!0;for(let e of[`night`,`rain`,`dusk`])b[e]=G.lerp(b[e],i[e],a);lp(b.night,b.rain,b.dusk);for(let e in y){let[n,r,i,a]=y[e];t[e].value.copy(n).lerp(r,b.dusk*.48).lerp(i,b.night).lerp(a,b.rain*(1-b.night*.8)*.56)}return e.background.copy(t.skyColor.value),c.material.opacity=b.night*(.33+b.rain*.13),u.material.opacity=b.rain*(.16+b.night*.1),f.material.opacity=b.night*.22,r.motion!==!1&&(_.uniforms.time.value+=n),_.uniforms.opacity.value=b.rain*.36,v.visible=b.rain>.01&&r.motion!==!1&&!!r.actorPosition,r.actorPosition&&v.position.copy(r.actorPosition),r.actorNormal&&v.quaternion.setFromUnitVectors(Sm,r.actorNormal),b}return{update:S,state:b,root:i}}function Em(e,t,n,r,i){return(a,o,s,c,l,u,d,f,p=0)=>e(a,o,t+s*i,r+c*i,n+l*i,u*i,d*i,f*i,p,!0)}function Dm(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);for(let e of[-1,1])a(`box`,`#526f61`,e*.24,.34,0,.035,.68,.035);for(let e of[0,1,2]){let t=.12+e*.2;a(`box`,`#788477`,0,t,.045,.54,.045,.27);for(let n of[-1,1]){let r=n*.13;a(`box`,`#e8dab7`,r,t+.075,.08,.22,.14,.055),a(`box`,e===1?`#a05d48`:`#42645c`,r,t+.12,.112,.18,.024,.009),a(`box`,`#9b9a81`,r,t+.08,.112,.17,.012,.009),a(`box`,`#9b9a81`,r,t+.05,.112,.17,.012,.009)}}a(`softbox`,`#49695c`,0,.72,0,.6,.1,.12)}function Om(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);a(`softbox`,`#b9c6b6`,0,.18,0,.39,.34,.22);for(let[e,t]of[`#5e8c9c`,`#e2d7bc`,`#ab6457`,`#e2d7bc`,`#5e8c9c`].entries())for(let n of[-1,1])a(`box`,t,(e-2)*.073,.18,n*.113,.073,.28,.009);for(let e of[-1,1])a(`box`,`#557f8a`,e*.105,.395,0,.035,.11,.034);a(`box`,`#557f8a`,0,.445,0,.24,.035,.035)}function km(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);a(`box`,`#8a6c4d`,0,.035,0,.52,.07,.38);for(let e of[-1,1]){for(let t of[0,1])a(`box`,`#b49261`,0,.1+t*.09,e*.18,.54,.055,.033),a(`box`,`#aa895b`,e*.25,.1+t*.09,0,.035,.055,.37);for(let t of[-1,1])a(`box`,`#80694e`,e*.235,.15,t*.16,.042,.28,.042)}for(let e=0;e<5;e++){let t=(e%3-1)*.15,n=e<3?-.065:.07;a(`leaf`,e%2?`#82a177`:`#b9b682`,t,.2,n,.16,.17,.16,e*.7),a(`leaf`,`#4e7b59`,t+.025,.275,n,.11,.08,.11,e*.7)}}function Am(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);for(let e of[0,1])a(`drum`,`#b7905e`,0,.065+e*.115,0,.41,.105,.41),a(`drum`,`#d6b37e`,0,.115+e*.115,0,.43,.028,.43);a(`drum`,`#e0c398`,0,.244,0,.37,.025,.37);for(let e of[-.105,0,.105])a(`box`,`#b09064`,e,.26,0,.018,.012,.29);for(let[e,t]of[[-.075,-.025],[.06,-.065],[.03,.07]])a(`leaf`,`#f0dcba`,e,.293,t,.13,.1,.13)}function jm(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);a(`box`,`#e5ceb0`,0,.025,0,.27,.045,.33,-.12);for(let e=0;e<3;e++)for(let t=0;t<3;t++)a(`leaf`,(t+e)%2?`#d99e55`:`#e3b369`,-.08+t*.08,.065,-.1+e*.09,.085,.065,.093)}function Mm(e,t=0,n=0,r=0,i=1){let a=Em(e,t,n,r,i);a(`softbox`,`#ad6150`,0,.28,0,.32,.075,.27);for(let e of[-1,1])a(`box`,`#64756a`,e*.115,.135,0,.035,.24,.23),a(`box`,`#b8bca3`,e*.115,.13,0,.05,.035,.24);a(`box`,`#526c60`,0,.065,0,.25,.028,.031)}function Nm(){let e=new Cn;e.name=`harbour-work-props`;let t=new Yi(1,1,1),n=dp({color:`#9a7750`,surface:`wood`}),r=dp({color:`#715f48`,surface:`wood`}),i=dp({color:`#e7dfc8`,surface:`paper`}),a=dp({color:`#9e9064`,surface:`soft`}),o=dp({color:`#b8a077`,surface:`cloth`});function s(n,r,i,a){let o=new X(t,r);return o.name=n,o.position.set(...i),o.scale.set(...a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}s(`ticket-tray-base`,n,[-.21,.548,.09],[.27,.025,.23]);for(let e of[-1,1])s(`ticket-tray-side`,r,[-.21+e*.136,.569,.09],[.016,.055,.25]),s(`ticket-tray-end`,n,[-.21,.569,.09+e*.12],[.28,.055,.015]);for(let e=0;e<4;e++){let t=s(`blank-ticket-stock`,i,[-.21+e*.004,.568+e*.008,.09],[.2,.007,.13]);t.rotation.y=e*.025}s(`ticket-clip`,a,[-.21,.608,.045],[.07,.016,.035]);let c=new Ao(.075,.012,5,20);for(let t=0;t<3;t++){let n=new X(c,o);n.name=`mooring-rope-coil`,n.rotation.x=Math.PI/2,n.position.set(.19,.55+t*.017,-.15),n.castShadow=!0,e.add(n)}let l=new X(new jo(new ha([new q(.24,.56,-.11),new q(.3,.55,-.02),new q(.31,.53,.15),new q(.32,.38,.27)]),12,.009,5,!1),o);l.name=`mooring-rope-end`,l.castShadow=!0,e.add(l),s(`cargo-crate-floor`,r,[.05,.046,0],[.46,.04,.34]);for(let e of[-1,1])for(let t=0;t<3;t++)s(`cargo-crate-slat`,n,[.05,.085+t*.075,e*.17],[.47,.055,.026]),s(`cargo-crate-end`,r,[.05+e*.23,.085+t*.075,0],[.026,.055,.32]);for(let e of[-.25,.25])s(`waiting-bench-leg`,r,[e,.115,-.64],[.055,.23,.23]);for(let e of[-.7,-.61])s(`waiting-bench-seat`,n,[0,.245,e],[.66,.055,.075]);return e.userData.activityAnchors={ticketTray:new q(-.21,.61,.09),waitingSeat:new q(0,.28,-.65)},e}var Pm=Math.PI/180,Fm=new q(0,1,0),Im=yd(-35,-40),Lm=yd(10,57),Rm=yd(-39,56),zm=yd(42,63),Bm=yd(315,37),Vm=yd(16,-37),Hm=yd(144,-35),Um=yd(269,-48),Wm=[`#397758`,`#528c61`,`#679b6d`,`#75a675`,`#86b17d`,`#9abb8c`],Gm=1.4,Km=[[`#d3d8c6`,`#eff0dd`,`#9ca799`,`#34464a`],[`#c5a29a`,`#ede0c7`,`#947d79`,`#3b4b4a`],[`#b4c6af`,`#e7e8d5`,`#829482`,`#344b47`],[`#85a9ad`,`#dbe4d4`,`#63828b`,`#30474e`],[`#d7c699`,`#efe6bf`,`#a59a7d`,`#414b4a`],[`#c7cbc0`,`#e4e4d5`,`#9c9e98`,`#405052`]];function qm(e,t){let n=Math.sin(e*147.34+t*91.37)*43515.1238;return n-Math.floor(n)}function Jm(e){return[Math.atan2(e.x,e.z),Math.asin(G.clamp(e.y,-1,1))]}function Ym(e){return(-5+8*Math.cos(e*2)+4.7*Math.sin(e*3+.38)+2.3*Math.sin(e*7))*Pm}function Xm(e,t,n,r){return n+.045*Math.sin(e.x*19-e.z*13+r)+.025*Math.sin(e.y*21+e.z*28+r)-Math.acos(G.clamp(e.dot(t),-1,1))}function Zm(e){let[t,n]=Jm(e),r=n-Ym(t),i=Xm(e,Vm,.391,1.7),a=Xm(e,Hm,.416,2.9),o=Xm(e,Um,.48,.74),s=Math.max(r,i,a,o),c=t/Pm,{south:l,north:u}=wd(c),d=-61+8*Math.cos((c+17)*Pm*2.2),f=Math.max(Math.min(l*Pm-n,n-d*Pm),n-u*Pm);return G.lerp(f,s,G.smoothstep(Math.abs(c),67,97))}function Qm(e,t,n){return Math.exp(-(1-e.dot(t))/n)}function $m(e){let t=G.smoothstep(Zm(e),-.012,.085),n=.11*Math.sin(e.x*11+e.y*7)*Math.cos(e.z*12),r=2.35*Qm(e,Im,.026)+.85*Qm(e,Bm,.023)+.55*Qm(e,Vm,.02)+.96*Qm(e,Um,.017)+1.65*Qm(e,Lm,.014)+.96*Qm(e,Rm,.018)+1.11*Qm(e,zm,.019);return 18+t*(.26+n+r)}function eh(e){let[t,n]=Jm(e).map(e=>e/Pm);return Math.abs(t)>76||Math.abs(n)>26||Zm(e)>=.009||xd.some(e=>{let r=e.bank===`island`?1:-1,i=(n-e.lat)*r;return Math.abs(t-e.lon)<1.32&&i>-.75&&i<4.05})}function th(e,t=0){let n=new q().crossVectors(Fm,e);n.lengthSq()<1e-6?n.set(1,0,0):n.normalize();let r=new q().crossVectors(n,e),i=new Tt().setFromRotationMatrix(new J().makeBasis(n,e,r));return t&&i.multiply(new Tt().setFromAxisAngle(Fm,t)),i}function nh(e,t,n){return new q(t,0,n).applyQuaternion(th(e)).addScaledVector(e,18).normalize()}function rh(e,t=0){return e.clone().multiplyScalar($m(e)+t)}function ih(e){let t=new ko(1,184,132),n=t.attributes.position,r=new q,i=[],a=new An(`#67bdb9`),o=new An(`#519fa4`),s=new An(`#a3dfcb`),c=new An(`#c8d0b5`),l=new An(`#8fac79`),u=new An(`#527e5d`);for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e).normalize();let t=Zm(r),d=$m(r);n.setXYZ(e,r.x*d,r.y*d,r.z*d);let f=.5+.22*Math.sin(r.x*18+r.y*5)+.18*Math.sin(r.z*14-r.y*17),p=o.clone().lerp(a,.52+f*.3).lerp(s,G.smoothstep(t,-.24,.003)*.79),m=l.clone().lerp(u,.1+f*.29+G.smoothstep(d,18.38,20.18)*.52).lerp(c,(1-G.smoothstep(t,.018,.1))*.83);i.push(...p.lerp(m,G.smoothstep(t,-.016,.035)).toArray())}t.setAttribute(`color`,new Y(i,3)),t.computeVertexNormals();let d=new X(t,dp({vertexColors:!0,surface:`landscape`}));d.receiveShadow=!0,d.userData.terrainSurface=!0,e.add(d)}function ah(e){e.background=new An(`#68bdb9`);let t=new X(new ko(210,32,20),new Ho({uniforms:{skyColor:{value:new An(`#68bdb9`)},cloudColor:{value:new An(`#a4e3d2`)},contourColor:{value:new An(`#6ca9a5`)}},vertexShader:`varying vec3 vDirection;
      void main(){ vDirection = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`
      varying vec3 vDirection;
      uniform vec3 skyColor, cloudColor, contourColor;
      float hash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      void main(){
        vec3 p=normalize(vDirection)*5.;
        float n=noise(p)+.18*noise(p*3.1);
        // A narrow antialiased silhouette keeps the sky a painted shape. The
        // former wide noise blend looked like out-of-focus bokeh behind faces.
        float width=max(fwidth(n)*.8,.003);
        float fill=smoothstep(.65-width,.65+width,n);
        float cloudPlane=smoothstep(.735-width*2.,.765+width*2.,n);
        float brush=noise(p*vec3(3.5,15.,3.5))-.5;
        vec3 cloud=mix(mix(cloudColor,contourColor,.12),cloudColor,cloudPlane);
        cloud*=1.+brush*.022;
        vec3 color=mix(skyColor,cloud,fill);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,side:1,depthWrite:!1}));return t.renderOrder=-100,t.userData.cameraObstacle=!1,t.frustumCulled=!1,t.onBeforeRender=(e,n,r)=>{t.position.copy(r.position),t.updateMatrixWorld()},e.add(t),t.material.uniforms}function oh(e,t,n,r,i=.028){let a=[],o=[];for(let e=0;e<t.length;e++){let r=t[e],s=t[Math.min(e+1,t.length-1)].clone().sub(t[Math.max(0,e-1)]).normalize(),c=new q().crossVectors(r,s).normalize();for(let e of[-1,1]){let t=r.clone().addScaledVector(c,e*n/36).normalize();a.push(...rh(t,i).toArray())}let l=e*2;e<t.length-1&&o.push(l,l+1,l+3,l,l+3,l+2)}let s=new Tr;s.setAttribute(`position`,new Y(a,3)),s.setIndex(o),s.computeVertexNormals();let c=new X(s,dp({color:r,surface:`landscape`,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));c.receiveShadow=!0,c.userData.walkableSurface=!0,e.add(c)}function sh(e){let t=new Map,n=new Map,r=e=>Math.max(0,Math.min(31,Math.floor((e+1)*32*.5))),i=(e,t,n)=>(e*32+t)*32+n,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q,d=new J,f=new J;function p(e,n,d=t){let f=e.attributes.position,p=e.index,m=p?p.count:f.count;for(let e=0;e<m;e+=3){a.fromBufferAttribute(f,p?p.getX(e):e).applyMatrix4(n),o.fromBufferAttribute(f,p?p.getX(e+1):e+1).applyMatrix4(n),s.fromBufferAttribute(f,p?p.getX(e+2):e+2).applyMatrix4(n),c.copy(a).normalize(),l.copy(o).normalize(),u.copy(s).normalize();let t=1-Math.min(c.dot(l),l.dot(u),u.dot(c))+1e-6,m=r(Math.min(c.x,l.x,u.x)-t),h=r(Math.max(c.x,l.x,u.x)+t),g=r(Math.min(c.y,l.y,u.y)-t),_=r(Math.max(c.y,l.y,u.y)+t),v=r(Math.min(c.z,l.z,u.z)-t),y=r(Math.max(c.z,l.z,u.z)+t),b=[a.clone(),o.clone(),s.clone()];for(let e=m;e<=h;e++)for(let t=g;t<=_;t++)for(let n=v;n<=y;n++){let r=i(e,t,n);d.has(r)||d.set(r,[]),d.get(r).push(b)}}}e.updateMatrixWorld(!0),e.traverse(e=>{e.userData.walkableSurface&&p(e.geometry,e.matrixWorld),e.userData.terrainSurface&&p(e.geometry,e.matrixWorld,n);for(let t of e.userData.walkableInstances??[])e.getMatrixAt(t,f),d.multiplyMatrices(e.matrixWorld,f),p(e.geometry,d)});let m=new Br,h=new q,g=new q,_=new q,v=new q,y=e=>{let n=$m(e),a=t.get(i(r(e.x),r(e.y),r(e.z)));if(!a)return n;m.direction.copy(e);for(let[t,r,i]of a)m.intersectTriangle(t,r,i,!1,h)&&(n=Math.max(n,h.dot(e)));return n};return y.sample=(e,a={point:new q,normal:new q,surfaceId:`harbour-ground`})=>{if(!e||!Number.isFinite(e.x+e.y+e.z)||e.lengthSq()<1e-10||(v.copy(e).normalize(),!eh(v)))return null;let o=i(r(v.x),r(v.y),r(v.z));m.direction.copy(v);let s=-1/0;for(let e of[n.get(o),t.get(o)])for(let t of e??[]){let[e,n,r]=t;if(!m.intersectTriangle(e,n,r,!1,h))continue;let i=h.dot(v);i<=s||(s=i,a.point.copy(h),_.subVectors(n,e).cross(g.subVectors(r,e)).normalize(),_.dot(v)<0&&_.negate(),a.normal.copy(_))}return Number.isFinite(s)?(a.surfaceId=`harbour-ground`,a):null},y}function ch(e,t,n){return Array.from({length:n+1},(r,i)=>G.lerp(e,t,i/n))}function lh(e){let t=uh();for(let n of[`south`,`north`]){let r=n===`south`?-1:1,i=(e,t)=>yd(e,wd(e)[n]+r*t),a=n===`south`?-66:-62,o=n===`south`?72:65,s=ch(a,o,240).map(e=>i(e,2.7));oh(e,s,1.31,`#74857c`,.044),oh(e,s,1.06,n===`south`?`#d2ba92`:`#d4b29c`,.077),oh(e,ch(a,o,240).map(e=>i(e,1.01)),.14,`#d8c7a5`,.072);for(let e of ch(a,o,93)){let r=i(e,1.19);if(t.bind(rh(r,.045),th(r))(`box`,`#4b7470`,0,.11,0,.043,.25,.047,0,!0),Math.abs(e-(n===`south`?0:8.6))>2.1){let n=i(e+1.45,1.19),a=rh(r,.28),o=rh(n,.28),s=a.clone().lerp(o,.5),c=new Tt().setFromUnitVectors(new q(1,0,0),o.clone().sub(a).normalize());t.bind(s,c)(`box`,`#638682`,0,0,0,a.distanceTo(o),.046,.035,0,!0)}}}t.flush(e);for(let t of[[[-65,-20.8],[-54,-27],[-44,-26],[-32,-21],[-21,-19],[-8.6,-17.6],[0,-14.1],[3.5,-17],[11.5,-19],[18.5,-22.4],[27,-20.6],[38,-18],[49,-25.5],[58,-23],[65,-19]],[[-42,25],[-30,28],[-23,23],[-12,16],[0,15],[8.6,14.55],[12,16.1],[20,20.8],[23.5,26],[32.5,31.8],[41,23],[46,16.6]],[[-37,-27],[-35,-31],[-36.5,-35.5]]]){let n=[];for(let e=1;e<t.length;e++){let[r,i]=t[e-1],[a,o]=t[e];for(let e of ch(0,1,10).slice(0,-1))n.push(yd(G.lerp(r,a,e),G.lerp(i,o,e)))}n.push(yd(...t.at(-1))),oh(e,n,.64,`#a98b6c`,.055),oh(e,n,.51,`#bfb596`,.068)}let n=ch(0,Math.PI*2,124).map(e=>yd(-32+8.8*Math.cos(e),-35.9+5.8*Math.sin(e)));oh(e,n,.75,`#706d55`,.06),oh(e,n,.57,`#d3b17e`,.085);let r=ch(-52,60,128).map(e=>yd(e,30+7*Math.cos((e+5)*Pm*2.75)-1.3*Math.sin(e*Pm*9)));oh(e,r,.53,`#8b8f6c`,.055),oh(e,r,.36,`#aaa483`,.067),oh(e,ch(-58,66,124).map(e=>yd(e,46.5+4.5*Math.cos((e-2)*Pm*4.8))),.26,`#9ba684`,.05),oh(e,ch(78,278,155).map(e=>yd(e,14.4+7.5*Math.sin(e*Pm*2))),.41,`#9caa82`)}function uh(){let e=new Map,t={box:new Yi(1,1,1),softbox:new Wp(1,1,1,1,.035),drum:new Zi(.5,.5,1,10),taper:new Zi(.28,.5,1,8),prism:new Zi(.4,.71,1,4).rotateY(Math.PI/4),roof:new Qi(.71,1,4).rotateY(Math.PI/4),leaf:new wo(.56,1),rock:new ea(.54,0)},n=new Sn,r=new Tt;function i(t,i,a,o,s,c,l,u,d,f,p=0,m=!1,h=!1,g=0,_=null){let v=a+(m?`-details`:``)+(_?`-`+_:``);e.has(v)||e.set(v,{shape:a,detail:m,surface:_,items:[]}),n.position.set(s,c,l).applyQuaternion(i).add(t),n.quaternion.copy(i),p&&n.quaternion.multiply(r.setFromAxisAngle(Fm,p)),n.scale.set(u,d,f),n.updateMatrix(),e.get(v).items.push([o,n.matrix.clone(),h,g])}function a(e,t){return(...n)=>i(e,t,...n)}function o(n){let r=new An;for(let{shape:i,detail:a,surface:o,items:s}of e.values()){let e=t[i].clone();e.setAttribute(`nightGlow`,new gi(new Float32Array(s.map(e=>e[3])),1));let c=new wi(e,dp({surface:o??([`leaf`,`rock`].includes(i)?`foliage`:a?`soft`:`plaster`)}),s.length);for(let e=0;e<s.length;e++)c.setColorAt(e,r.set(s[e][0])),c.setMatrixAt(e,s[e][1]);if(c.castShadow=!a,c.receiveShadow=!0,c.userData.walkableInstances=s.flatMap((e,t)=>e[2]?[t]:[]),n.add(c),!a&&[`box`,`softbox`,`prism`,`roof`].includes(i)){let e=new q,r=s.filter(([,t])=>{e.setFromMatrixScale(t);let n=Math.max(e.x,e.z)>.55&&e.y>.45,r=Math.max(e.x,e.z)>.75&&e.y>.09&&Math.min(e.x,e.z)>.12;return n||r||i===`roof`}).map(([,e])=>e);r.length&&n.add(fp(t[i],r,{opacity:.43,color:`#626957`,wobble:.0045,width:.8}))}}}return{bind:a,flush:o}}function dh(e,t,n,r,i,a,o,s,c=`#285b54`,l=0,u=0,{vertical:d=!1,neon:f=!1,subtitle:p=``}={}){let m=document.createElement(`canvas`);m.width=d?96:320,m.height=d?320:96;let h=m.getContext(`2d`);h.fillStyle=c,h.fillRect(0,0,m.width,m.height),h.strokeStyle=f?`#ffad8d`:`#deb477`,h.lineWidth=f?4:2,h.strokeRect(6,6,m.width-12,m.height-12),h.fillStyle=f?`#ffcf9c`:`#ffe3a9`,h.font=`bold ${d?58:53}px "Microsoft JhengHei", "PingFang TC", sans-serif`,h.textAlign=`center`,h.textBaseline=`middle`,f&&(h.shadowColor=`#ff895b`,h.shadowBlur=9),d?[...s].forEach((e,t)=>h.fillText(e,48,30+(t+.5)*260/s.length,76)):(h.fillText(s,160,p?37:48,300),p&&(h.font=`bold 18px sans-serif`,h.fillText(p,160,76,285)));let g=new Gi(m);g.colorSpace=Fe;let _=new X(new Eo(a,o),new Vr({map:g}));_.quaternion.copy(th(t,u)),_.position.set(n,r,i).applyQuaternion(_.quaternion).add(rh(t,l)),e.add(_)}function fh(e){return(t,n,r,i,a,o,s,c,...l)=>e(t,n,r,i*Gm,a,o,s*Gm,c,...l)}function ph(e,t,n,r,i,a,o,...s){dh(e,t,n,r*Gm,i,a,o*Gm,...s)}function mh(e,t,n,r,i,{awning:a=!1,balcony:o=!1,roof:s=!1,shop:c=!1}={}){let l=fh(e),u=(...e)=>l(`box`,...e),[d,f,p,m]=i,h=r*.63+.14;u(p,0,-.06,0,t+.1,.28,n+.11,0,!1,!0),l(`softbox`,d,0,h*.5-.08,0,t,h+.16,n),u(p,0,h-.025,0,t+.18,.1,n+.16),u(f,0,h+.06,0,t+.23,.13,n+.21);for(let e of[-1,1])u(f,e*(t*.5-.045),h*.5,n*.5+.026,.09,h,.075,0,!0);if(s)l(`roof`,p,0,h+.26,0,t+.31,.48,n+.29),u(f,0,h+.51,0,.73,.08,.12);else{for(let e of[-1,1])u(f,0,h+.19,e*n*.48,t,.23,.085,0,!0),u(f,e*t*.48,h+.19,0,.085,.23,n,0,!0);u(p,t*.12,h+.16,-n*.2,t*.4,.22,n*.38),u(f,t*.12,h+.29,-n*.2,t*.44,.05,n*.42),l(`drum`,`#8f9e91`,-t*.27,h+.39,-n*.2,.38,.43,.38,0,!0);for(let e of[h+.22,h+.39,h+.6])l(`drum`,`#c2c7ae`,-t*.27,e,-n*.2,.4,.035,.4,0,!0);if(o||c){for(let e of[-t*.34,t*.34])u(`#64796b`,e,h+.5,n*.25,.027,.67,.027,0,!0);u(`#c3b996`,0,h+.74,n*.25,t*.7,.014,.014,0,!0);for(let e=0;e<3;e++){let r=(e-1)*t*.2;u([`#c48269`,`#e0d5ac`,`#7da99c`][e],r,h+.59-e%2*.035,n*.25,t*.15,.27,.023,0,!0),e!==1&&u([`#c48269`,`#e0d5ac`,`#7da99c`][e],r,h+.67,n*.25,t*.23,.085,.023,0,!0),u(`#d1bd8f`,r,h+.74,n*.25,.025,.035,.033,0,!0)}}u(`#55705e`,-t*.33,h+.16,n*.28,.21,.16,.24,0,!0)}let g=Math.max(2,Math.round(t/.45)),_=Math.max(2,Math.round(n/.48));for(let e=0;e<r;e++){let r=.35+e*.63;for(let i=0;i<g;i++){let a=(i+.5-g*.5)*t/g;u(p,a,r-.012,n*.5+.018,t/g*.83,.37,.052,0,!0),u(f,a,r,n*.5+.046,t/g*.75,.32,.043,0,!0),u((i+e)%6==1?`#eac589`:m,a,r,n*.5+.073,t/g*.56,.235,.018,0,!0,!1,(i+e)%3==0?0:1),u(f,a,r,n*.5+.088,.021,.24,.018,0,!0),u(m,a,r,-n*.5-.026,t/g*.6,.235,.029,0,!0,!1,+((i+e)%4==0)),e>0&&(u(f,a,r-.18,n*.5+.079,t/g*.84,.065,.13,0,!0),(i+e)%2==0&&(l(`softbox`,`#b0af98`,a,r-.14,n*.5+.149,.18,.13,.18,0,!0),u(`#637970`,a,r-.14,n*.5+.215,.115,.063,.018,0,!0)))}for(let i=0;i<_;i++){let a=(i+.5-_*.5)*n/_;u((i+e)%7==1?`#e6bb83`:m,t*.5+.018,r,a,.039,.24,n/_*.62,0,!0,!1,+((i+e)%3==1)),u(m,-t*.5-.018,r,a,.039,.24,n/_*.62,0,!0,!1,+((i+e)%3==1))}if(o&&e>0){u(p,0,r-.24,n*.5+.18,t,.1,.43),u(p,0,r-.1,n*.5+.382,t,.14,.028);for(let e=0;e<9;e++)u(f,(e-4)*t*.107,r-.11,n*.5+.415,.026,.21,.034,0,!0)}}if(r>2&&(u(`#aaaf90`,t*.44,h*.48,n*.5+.11,.035,h*.93,.035,0,!0),u(`#aaaf90`,t*.39,.16,n*.5+.11,.14,.035,.035,0,!0)),c){u(p,0,.29,n*.5+.027,t*.85,.52,.07,0,!0);for(let e of[-t*.29,t*.29])u(`#f0c782`,e,.31,n*.5+.074,t*.24,.35,.018,0,!0,!1,1),u(f,e,.29,n*.5+.087,.024,.39,.025,0,!0);let e=.75/Gm;u(`#315f58`,0,.3028571428571428,n*.5+.078,t*.21,e,.026,0,!0),u(`#e6c994`,t*.07,.27,n*.5+.1,.019,.1,.026,0,!0);for(let e of[-t*.47,t*.47])u(f,e,.34,n*.5+.17,.095,.68,.25,0,!0);u(f,0,.06,n*.5+.18,t+.14,.095,.37,0,!0,!0)}if(a){let e=Math.ceil(t/.12);for(let r=0;r<e;r++){let i=r%2?`#e4b581`:p,a=(r+.5-e*.5)*t/e;u(i,a,.67,n*.5+.16,t/e+.009,.055,.37,0,!0),u(i,a,.63,n*.5+.35,t/e+.009,.13,.047,0,!0)}}}function hh(e,t=`#326b57`){e(`box`,`#4a6054`,0,.045,0,.4,.1,.37,0,!0),e(`box`,t,0,.39,0,.32,.64,.29,0,!0),e(`roof`,t,0,.76,0,.37,.14,.34,0,!0),e(`box`,`#183f3b`,0,.57,.151,.23,.045,.018,0,!0),e(`box`,`#edcf97`,0,.36,.155,.18,.14,.02,0,!0),e(`box`,`#b28f58`,0,.21,.155,.22,.025,.02,0,!0)}function gh(e,t,n){let r=n(t),i=fh(r);mh(r,2.44,1.52,2,[`#d4b879`,`#efe0b8`,`#517465`,`#3c6663`],{awning:!0,balcony:!0,shop:!0}),ph(e,t,0,.85,.95,2.15,.29,`海風茶餐廳`,`#416c61`),ph(e,t,1.25,1.4,.91,.3,1.05,`茶餐廳`,`#70443e`,0,0,{vertical:!0,neon:!0}),r(`drum`,`#d9bf91`,-.7,.47,1.33,.49,.065,.49,0,!0),r(`drum`,`#51685b`,-.7,.25,1.33,.055,.42,.055,0,!0);for(let e of[-1.12,-.29]){r(`drum`,`#af5e4d`,e,.24,1.46,.24,.08,.24,0,!0);for(let t of[-.065,.065])r(`box`,`#7a6755`,e+t,.12,1.46,.031,.2,.15,0,!0)}r(`drum`,`#f4dcb2`,-.81,.545,1.34,.075,.1,.075,0,!0),r(`drum`,`#a4744f`,-.81,.596,1.34,.062,.008,.062,0,!0),r(`leaf`,`#dca35c`,-.59,.54,1.32,.14,.075,.14,0,!0),r(`box`,`#31594f`,.74,.29,1.19,.38,.51,.08,-.12,!0),dh(e,t,.74,.32,1.245,.3,.35,`奶茶`,`#31594f`),Am(r,.45,1.25,.51,.65),r(`box`,`#8a6d4d`,.45,.255,1.25,.45,.51,.37,0,!0),Om(r,1.18,1.1,0,.86),jm(r,-.58,1.34,.56,.58);for(let e=0;e<8;e++)i(`drum`,e%2?`#cfb58b`:`#557e6b`,-.98+e*.28,.54,1.12,.25,.09,.15,0,!0);r(`box`,`#ad9d7e`,-1.08,.35,.86,.06,.7,.08,0,!0),dh(e,t,-1.08,.63,.91,.32,.39,`凍啡`,`#31594f`)}function _h(e,t=1){let n=(n,r,i,a,o,s,c,l)=>e(n,r,i*t,a*t,o*t,s*t,c*t,l*t),r=`#afbaa1`,i=`#6f9897`;n(`box`,`#718575`,0,.12,0,2.6,.36,2.05),n(`box`,`#476e71`,0,1.75,0,2.38,3.37,1.71),n(`prism`,i,0,4.02,0,2.31,1.42,1.68),n(`box`,`#a5b5a1`,0,4.71,0,1.3,.13,.94),n(`box`,`#b4bbaa`,.29,4.93,-.1,.042,.38,.042);for(let e=0;e<10;e++){let t=.39+e*.29;for(let a of[-1,1])n(`box`,e%3==0?r:i,0,t,a*.865,2.34,e%3==0?.081:.116,.03),n(`box`,i,a*1.195,t,0,.03,.116,1.64)}for(let e of[-.74,0,.74])n(`box`,r,e,1.81,.891,.038,3.16,.04);n(`box`,`#9a6d50`,0,.56,.92,1.75,.37,.36)}function vh(e,t,n){e(`taper`,`#755d43`,0,t*.32,0,.15*t,t*.74,.16*t,0,!1,!1,0,`wood`),e(`leaf`,Wm[n%6],0,t*.87,0,t*.82,t*.97,t*.82,n*.39),e(`leaf`,Wm[(n+2)%6],t*.22,t*.91,-t*.07,t*.65,t*.72,t*.63,n*.29),n%4!=1&&e(`leaf`,Wm[(n+1)%6],-t*.19,t*1.04,t*.08,t*.59,t*.69,t*.65,n*.81)}function yh(e,t=1.08){e(`drum`,`#385b52`,0,t*.5,0,.067,t,.067),e(`box`,`#35584d`,.083,t-.014,0,.23,.043,.055,0,!0),e(`box`,`#ffcd7f`,.174,t-.074,0,.145,.111,.133),e(`roof`,`#385d50`,.174,t+.017,0,.184,.075,.19,0,!0)}function bh(e,t,n){e(`rock`,n,0,t*.14,0,t,t*.52,t*.8,.37),e(`rock`,`#536951`,t*.26,t*.1,-t*.31,t*.56,t*.33,t*.42,1.95)}function xh(e){let t=uh(),n=(e,n=0,r=0)=>t.bind(rh(e,r),th(e,n)),r=(e,t,n)=>nh(yd(e.lon,e.lat),t,n),i=(e,t,r=0)=>{let i=n(yd(e,t),r);return{box:(e,t,n,r,a,o,s,c=0,l=!1,u=0)=>i(`box`,s,e,t,n,r,a,o,c,!0,l,u),window:(e,t,n,r,a,o,s,c=0)=>i(`box`,s,e,t,n,r,a,o,c,!0,!1,1),drum:(e,t,n,r,a,o,s)=>i(`drum`,s,e,t,n,r+a,o,r+a,0,!0),taper:(e,t,n,r,a,o,s)=>i(`taper`,s,e,t,n,r,a,o,0,!0),roof:(e,t,n,r,a,o,s,c=0)=>i(`roof`,s,e,t,n,r,a,o,c,!0)}};cm(i,(t,n,r)=>{let i=yd(t,n),a=new Cn;return a.position.copy(rh(i)),a.quaternion.copy(th(i,r)),e.add(a),a}),_m(i);let a=[...bd,...Sd].map(({lon:e,lat:t})=>yd(e,t));for(let[t,[r,i,o]]of[[-61,-28,2],[-49,-29,3],[-37,-25,3],[-23,-22,5],[-17,-33,4],[-7,-27,4],[1,-27,4],[7,-34,4],[15,-31,5],[21,-28,4],[29,-26,5],[33,-23,4],[39,-26,5],[47,-31,4],[54,-21,3],[58,-32,4],[66,-25,3],[-61,29,3],[-51,28,3],[-42,33,5],[-37,43,5],[-26,28,3],[-19,27,5],[-13,24,4],[-7,30,5],[-2,23,3],[6,27,5],[11,31,5],[19,33,4],[25,35,5],[33,38,4],[39,29,3],[47,27,4],[57,26,4],[62,33,3],[-48,37,4],[-42,46,3],[-34,47,2],[-27,47,4],[-20,43,3],[-15,39,4],[-10,45,3],[-4,39,4],[3,43,3],[10,41,4],[16,45,3],[22,42,4],[28,46,2],[36,48,3],[42,39,4],[48,40,4],[56,39,3],[114,21,3],[123,26,3],[133,18,2],[147,14,2],[211,31,3],[221,44,2],[245,46,3],[265,30,3]].entries()){let s=yd(r,i);if(Zm(s)<.05||a.some(e=>s.dot(e)>.9965))continue;let c=1.34+qm(t,11)*.56,l=1.14+qm(t,16)*.57,u=(i<0?Math.PI:0)+(qm(t,28)-.5)*.19;if(r===29&&i===-26){gh(e,s,n);continue}let d=t%3!=1;if(mh(n(s,u),c,l,o,Km[t%Km.length],{awning:d,balcony:t%3==0,roof:o<3,shop:d}),d&&t%8==0&&(ph(e,s,0,.81,l*.5+.39,c*.88,.23,[`昌記士多`,`海記冰室`,`永安書局`][Math.floor(t/8)%3],`#5c6853`,0,u),Dm(n(s,u),-c*.57,l*.5+.19,0,.65)),d&&t%9==2&&km(n(s,u),c*.52,l*.5+.16,0,.7),d&&t%13==0&&Om(n(s,u),c*.53,l*.5+.21,0,.72),t===5||t===25||t===32){let r=t===25?`#315c60`:`#78463f`;ph(e,s,c*.5+.13,1.52,l*.5+.11,.28,1.02,t===25?`涼茶`:`押`,r,0,u,{vertical:!0,neon:!0}),fh(n(s,u))(`box`,`#5c7163`,c*.5,1.99,l*.5,.4,.035,.035,0,!0)}t%11==3&&Math.abs(r)>70&&_h(n(nh(s,1.45,-.3)),.62)}for(let[e,t]of bd.entries()){let r=yd(t.lon,t.lat);for(let[e,t]of[[-1.28,1.04],[1.28,1.04]]){let i=nh(r,e,t);Zm(i)>.023&&yh(n(i))}let i=n(r,0,.025);if(hh(n(nh(r,-.85,-.65)),e===0?`#326b57`:`#6b8770`),i(`drum`,`#978c75`,0,.02,0,e===0?1.13:1.35,.065,e===0?1.13:1.35,0,!1,!0),i(`drum`,`#c1aa83`,0,.052,0,e===0?1.03:1.23,.042,e===0?1.03:1.23,0,!0,!0),e!==0)for(let e=0;e<8;e++){let t=e*Math.PI/4;i(`box`,`#ddc095`,Math.cos(t)*.52,.08,Math.sin(t)*.52,.085,.017,.07,t,!0,!0)}}let[,o,s,c,l,u]=bd,d=n(r(bd[0],-1.38,-1.16));d(`box`,`#80664e`,0,.24,0,.86,.46,.49),d(`box`,`#d1ab79`,0,.49,0,.94,.07,.57);for(let e=0;e<3;e++)d(`box`,`#eddbb7`,-.23+e*.2,.54+e*.006,0,.17,.023,.12,e*.11,!0),d(`box`,`#a36551`,-.18+e*.2,.556+e*.006,.018,.03,.006,.035,e*.11,!0);d(`box`,`#537d63`,.31,.64,-.13,.21,.27,.22,0,!0),dh(e,r(bd[0],-1.38,-1.16),0,.3,.254,.69,.2,`街坊郵局`,`#477462`);let f=n(r(bd[0],1.18,-1.1));Dm(f,0,0,0,.95),Mm(f,.58,-.05,0,.85),Om(f,.55,.3,0,.72),dh(e,r(bd[0],1.18,-1.1),0,.74,.075,.5,.1,`今日報紙`,`#3b645a`);for(let{lon:t,lat:n,bank:r}of xd){let i=r===`island`?Math.PI:0;dh(e,yd(t,n),0,.626,.485,1.07,.18,`天星小輪`,`#45715f`,0,i)}let p=r(o,1.02,2.47),m=n(p);m(`box`,`#d2bb8f`,0,.04,0,1.89,.1,.84),m(`box`,`#547464`,0,1.12,0,1.83,.1,.79),m(`box`,`#d6c8a0`,0,1.2,0,1.92,.07,.85);for(let e of[-.77,.77])m(`box`,`#698577`,e,.54,0,.065,1.06,.069);m(`box`,`#688e82`,0,.6,-.29,1.45,.69,.035,0,!0);for(let e of[-.39,.39])m(`box`,`#a1815b`,e,.29,-.07,.58,.07,.25,0,!0),m(`box`,`#426458`,e,.16,-.07,.045,.23,.19,0,!0);m(`box`,`#d4c39b`,.79,.68,.33,.28,.47,.049,0,!0);for(let e=0;e<4;e++)m(`box`,`#557666`,.79,.82-e*.085,.36,.2,.017,.012,0,!0);dh(e,p,0,.98,.421,1.38,.22,`叮叮電車`),dh(e,p,-.82,.76,.43,.22,.3,`西行`,`#527464`),m(`box`,`#506b60`,1.08,.69,-.19,.05,1.38,.05,0,!0),dh(e,p,1.08,1.31,-.16,.74,.24,`莊士敦道`,`#315c52`,0,0,{subtitle:`JOHNSTON ROAD`}),m(`drum`,`#697e66`,1.13,.22,.24,.27,.44,.27,0,!0),m(`drum`,`#a8aa82`,1.13,.45,.24,.29,.04,.29,0,!0);for(let t of[-.26,.26])oh(e,ch(-6.9,6.9,100).map(e=>r(o,e,2.92+t)),.062,`#58645a`,.079);for(let e of ch(-6.8,6.8,32))n(r(o,e,2.92))(`box`,`#776b56`,0,.047,0,.1,.057,.83,0,!0);let h=r(s,-2.3,-2.48);mh(n(h),2.62,1.74,3,[`#477f9d`,`#add0c2`,`#376f8a`,`#224d68`],{awning:!0,balcony:!0,shop:!0}),ph(e,h,0,.81,1.24,1.68,.27,`藍屋生活館`,`#214f69`);let g=n(h),_=fh(g);for(let e of[-1.2,1.2])g(`drum`,`#9b6652`,e,.13,1.12,.2,.24,.2,0,!0),g(`leaf`,`#6f9b71`,e,.34,1.12,.32,.35,.29,0,!0);_(`box`,`#d38469`,.31,.28,.99,.016,.15,.019,0,!0),Mm(g,.86,1.17,0,.85),Om(g,.48,1.16,0,.72);for(let e of[-1,1]){_(`box`,`#b59d6b`,e*.92,1.22,1.36,.035,.66,.035,0,!0),_(`box`,`#876a51`,e*.91,.93,1.09,.41,.12,.18,0,!0);for(let t=0;t<3;t++)_(`leaf`,t%2?`#7e9c67`:`#b59675`,e*.91+(t-1)*.11,1.04,1.09,.16,.17,.15,0,!0)}_(`box`,`#a3a480`,0,1.53,1.36,1.88,.021,.021,0,!0);for(let[e,t]of[`#d0bc8d`,`#af7160`,`#769b91`].entries())_(`box`,t,-.49+e*.47,1.38,1.36,.29,.29,.025,0,!0),_(`box`,`#d6c99b`,-.49+e*.47,1.53,1.36,.023,.05,.031,0,!0);for(let t=0;t<6;t++){let i=r(c,(t-2.5)*1.22,1.93+t%2*.65),a=n(i),o=[`#ab5d49`,`#c89c5f`,`#6f9980`][t%3];a(`box`,`#886549`,0,.23,0,1.03,.47,.69),a(`box`,`#dda675`,0,.507,0,1.1,.09,.78);for(let e of[-.48,.48])for(let t of[-.29,.29])a(`box`,`#5d7260`,e,.71,t,.047,1.25,.047,0,!0);for(let e=0;e<7;e++)a(`box`,e%2?o:`#dfbb82`,(e-3)*.16,1.3,0,.16,.063,.88,0,!0);for(let e=0;e<4;e++)a(`leaf`,e%2?`#df9b58`:`#a96342`,(e-1.5)*.16,.6,.24,.17,.16,.16,0,!0);for(let e of[-.42,.42])a(`box`,`#5c6550`,e,1.5,0,.023,.37,.023,0,!0),a(`drum`,`#c46b51`,e,1.38,.36,.15,.17,.15,0,!0),a(`box`,`#dfb26f`,e,1.27,.36,.026,.08,.026,0,!0);(t===1||t===4)&&dh(e,i,0,1.06,.452,.83,.2,t===1?`美姐魚蛋`:`街坊鮮果`,`#845341`),(t===0||t===4)&&(km(a,-.63,.2,0,.84),km(a,-.63,-.19,0,.84)),t===1&&(Am(a,.22,-.08,.55,.74),Mm(a,.64,.15,0,.84),Om(a,.61,-.18,0,.73)),t===3&&(jm(a,-.2,.12,.57,.85),jm(a,.15,-.06,.57,.85),dh(e,i,0,1.06,.452,.83,.2,`雞蛋仔`,`#416c61`))}let v=Sd.find(e=>e.id===`peak-pavilion`),y=yd(v.lon,v.lat),b=n(y);b(`box`,`#96926b`,0,-.05,0,2.72,.19,2.13),b(`box`,`#cfb680`,0,.1,0,2.43,.14,1.85);for(let e of[-.91,.91])for(let t of[-.57,.57])b(`drum`,`#be664c`,e,.68,t,.105,1.2,.105),b(`drum`,`#dab989`,e,.18,t,.14,.15,.14,0,!0);b(`box`,`#376d5a`,0,1.22,0,2.47,.16,1.76),b(`roof`,`#427d64`,0,1.44,0,2.63,.49,1.84),b(`roof`,`#56886b`,0,1.72,0,1.52,.4,1.26),b(`box`,`#cf945e`,0,1.94,0,.64,.068,.09,0,!0),dh(e,y,0,1.142,.895,.95,.24,`山頂`),oh(e,ch(0,1,24).map(e=>yd(G.lerp(l.lon,v.lon,e),G.lerp(l.lat,v.lat,e))),.59,`#bea578`,.04);let x=r(u,2.5,2.35),S=n(x);S(`rock`,`#778267`,0,-.2,0,2.35,.95,1.97,.21),S(`drum`,`#bfa77c`,0,.1,0,1.66,.31,1.65),S(`taper`,`#e2ceb0`,0,1.14,0,1.03,1.96,1.03),S(`drum`,`#a45b48`,0,1.57,0,.78,.32,.78),S(`drum`,`#d7c3a2`,0,2.03,0,1.15,.19,1.15),S(`drum`,`#f2be76`,0,2.28,0,.72,.43,.72,0,!0),S(`roof`,`#9e5947`,0,2.61,0,.93,.32,.93),S(`drum`,`#e4b872`,0,2.8,0,.084,.13,.084,0,!0),S(`box`,`#553e36`,0,.43,.48,.25,.53,.058,0,!0),S(`box`,`#dfc8a3`,1.09,.36,-.2,.76,.72,.72),S(`roof`,`#6c876b`,1.09,.87,-.2,.94,.36,.91),S(`box`,`#517564`,1.09,.29,.172,.24,.53,.035,0,!0),S(`box`,`#efc789`,1.37,.48,.172,.14,.18,.036,0,!0);for(let e of[-.51,.51])S(`box`,`#526b5e`,e,2.25,.49,.035,.32,.035,0,!0);S(`box`,`#c9b58b`,0,2.37,.49,1.07,.035,.036,0,!0),dh(e,x,1.09,.67,.19,.59,.14,`海角郵亭`,`#4d6f60`);let C=n(nh(yd(29,-15),-.72,.18));C(`box`,`#a88e68`,0,.02,0,1.62,.1,.82),C(`box`,`#a5a083`,0,.49,.32,1.57,.08,.07);for(let e of[-.68,.68])C(`box`,`#738372`,e,.25,.32,.072,.53,.067);C(`box`,`#ffdfa1`,-.22,.54,.315,.19,.029,.091,-.18,!0);let w=nh(yd(151,3),-.82,.18),T=n(w);T(`box`,`#7b684c`,0,.39,0,.69,.73,.48),T(`box`,`#c3a87a`,0,.61,.269,.65,.39,.075),T(`drum`,`#a45441`,.45,.12,.16,.19,.24,.19),dh(e,w,0,.61,.313,.61,.31,`街坊`,`#875345`);let E=n(nh(yd(331,-30.8),-.63,.25));E(`box`,`#807c66`,0,.26,.12,1.35,.56,.43),E(`box`,`#b6a888`,0,.55,.12,1.42,.095,.49),E(`box`,`#f2d49a`,.11,.61,.17,.28,.026,.18,-.24,!0),E(`rock`,`#997d5b`,.15,.638,.19,.087,.071,.08);for(let[e,[t,r,i,o]]of[[-50,52,8.7,14],[-30,54,8.4,15],[-15,61,7.9,10],[6,55,8.2,19],[22,58,6.7,12],[38,54,7.2,16],[57,55,7.6,16],[-39,-43,10.5,16],[-26,-46,9.3,17],[-46,-40,7.1,12],[-18,-52,9.1,10]].entries()){let s=yd(t,r);for(let t=0;t<o;t++){let r=nh(s,(qm(t,e+21)-.5)*i*.52,(qm(t,e+51)-.5)*i*.43);Zm(r)>.055&&a.every(e=>r.dot(e)<.996)&&vh(n(r),.39+qm(t,e+77)*.71,t+e*2)}}for(let e=0;e<170;e++){let t=yd(qm(e,71)*360,-68+qm(e,54)*145),r=Zm(t);a.some(e=>t.dot(e)>.994)||(r>.052&&qm(e,19)>.1?vh(n(t),.58+qm(e,74)*1.01,e+27):r>-.026&&r<.048&&bh(n(t),.45+qm(e,12)*.85,e%2?`#8e9673`:`#77896e`))}for(let[e,t]of[[18,-37],[144,-34],[270,-47]]){for(let r=0;r<9;r++){let i=e===18?r===2?-1.6:r===5?1.6:0:0,a=nh(yd(e,t),(qm(r,e)-.5)*8+i,(qm(r,t)-.5)*7);Zm(a)>.072&&vh(n(a),.79+qm(r,t+15)*.81,r+42)}let r=n(yd(e,t));r(`drum`,`#827d5e`,0,.03,0,1.32,.15,1.32),r(`taper`,`#baa583`,0,.57,0,.34,1.12,.34),r(`roof`,`#6b8c6f`,0,1.2,0,.75,.62,.75)}return t.flush(e),x}function Sh(e,t){let n=[],r=new ko(.08,9,6);for(let t of bd){let i=nh(yd(t.lon,t.lat),1.28,1.04),a=new X(r,new Vr({color:`#eac48e`}));a.position.copy(new q(.174,1.008,0).applyQuaternion(th(i)).add(rh(i))),e.add(a),n.push({id:t.id,lamp:a})}let i=new Cn;i.position.copy(rh(t,2.34)),i.quaternion.copy(th(t));let a=new Cn;i.add(a);let o=new X(new ko(.425,15,10),new Vr({color:`#ffcd79`,transparent:!0,opacity:.85,depthWrite:!1}));i.add(o);let s=new X(new Qi(1.9,7.4,24,1,!0),new Ho({vertexShader:`
      varying float fade;
      void main(){
        fade = smoothstep(-3.7,3.7,position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying float fade;
      void main(){
        gl_FragColor=vec4(1.,.65,.31,fade*.22);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:2,blending:2}));return s.rotation.z=Math.PI/2,s.position.set(3.69,.12,0),a.add(s),e.add(i),(e,t)=>{i.visible=!!t.beaconLit,a.rotation.y=t.motion===!1?.67:e*.91;for(let{id:e,lamp:r}of n)r.material.color.set(t.completed?.includes(e)?`#ffd990`:`#b48d68`)}}function Ch(e){let t=[];for(let n=0;n<3;n++){let r=[];for(let e=0;e<242;e++){let t=e>=171,i=t?-72+qm(e,n+14)*145:(e*11.25+qm(e,62)*4.2+n*2)%360,a=yd(i,t?wd(i).south+3+qm(e,n+80)*13:-75+qm(e,n+70)*85);if(Zm(a)>-.045)continue;let o=.19+qm(e,n+31)*.55;for(let e=0;e<5;e++)for(let t of[e,e+1]){let e=(t/5-.5)*o;r.push(...rh(nh(a,e,Math.sin(t/5*Math.PI)*.053),.054+n*.009).toArray())}}let i=new Tr;i.setAttribute(`position`,new Y(r,3));let a=new ji({color:n===0?`#abcfb0`:`#77b5ad`,transparent:!0,opacity:.46,depthWrite:!1});e.add(new Ui(i,a)),t.push(a)}for(let n=0;n<4;n++){let r=[];for(let e=0;e<124;e++){if(qm(e,n+37)<.26)continue;let t=-67+e*1.12+n*.52,i=e=>{let t=wd(e),r=n%2==0?1.4:2.24;return yd(e,n<2?t.south+r:t.north-r)},a=i(t),o=i(t+.9),s=i(t+1.9);if(!(Zm(a)>-.015||Zm(s)>-.015))for(let e of[a,o,o,s])r.push(...rh(e,.055).toArray())}let i=new Tr;i.setAttribute(`position`,new Y(r,3));let a=new ji({color:`#8fc9b2`,transparent:!0,opacity:.36,depthWrite:!1});e.add(new Ui(i,a)),t.push(a)}return e=>t.forEach((t,n)=>{t.opacity=.34+Math.sin(e*.83+n*1.55)*.17})}function wh(e,t){let n=new Cn;n.userData.cameraObstacle=!1;let r=uh(),i=r.bind(new q,new Tt),a=(...e)=>i(`box`,...e),o=`#316356`,s=`#dfcba3`,c=`#59777a`,l=`#294850`;if(t===`tram`){a(l,0,.17,0,1.65,.22,.64),a(o,0,.56,0,1.63,.63,.65),a(s,0,1.06,0,1.64,.5,.66),a(o,0,1.35,0,1.74,.11,.78),a(o,0,1.44,0,1.53,.08,.69);for(let e of[.61,1.11])for(let t of[-1,1]){for(let n=0;n<6;n++)a(c,(n-2.5)*.25,e,t*.337,.2,.218,.023,0,!0,!1,1);for(let n of[-.17,.17])a(c,t*.837,e,n,.027,.224,.249,0,!0,!1,1)}a(`#e9ba7b`,0,.28,.337,1.59,.08,.046,0,!0),a(l,0,1.52,0,.13,.14,.13,0,!0)}else{let e=new Ia;e.moveTo(0,-1.77),e.bezierCurveTo(.53,-1.69,.606,-1.4,.606,-1.07),e.lineTo(.59,1.11),e.bezierCurveTo(.55,1.4,.32,1.54,0,1.57),e.bezierCurveTo(-.32,1.54,-.55,1.4,-.59,1.11),e.lineTo(-.606,-1.07),e.bezierCurveTo(-.606,-1.4,-.53,-1.69,0,-1.77);for(let[t,r,i]of[[o,.18,.42],[s,.6,.067]]){let a=new xo(e,{depth:i,curveSegments:10,steps:1,bevelEnabled:!0,bevelThickness:.027,bevelSize:.027,bevelSegments:1});a.rotateX(-Math.PI/2);let o=new X(a,dp({color:t,surface:`plaster`}));o.position.y=r,n.add(o)}i(`rock`,`#263d46`,0,.025,0,1.27,.48,3.54),a(`#b3a67d`,0,.79,.48,1.1,.1,1.72);for(let e=0;e<12;e++)a(e%3?`#bdaa83`:`#bdac8e`,0,.837,e*.117-.23,1.066,.007,.106,0,!0);a(`#8a8d66`,0,.853,.86,.66,.07,.31),a(s,0,1.005,-.82,1,.48,1.24),a(o,0,1.25,-.82,1.16,.11,1.38),a(`#d0c4a1`,0,1.47,-.83,.8,.35,.82),a(o,0,1.684,-.83,.96,.094,.96),a(l,-.22,1.81,-1.02,.182,.26,.19),a(`#b48456`,-.22,1.944,-1.02,.216,.023,.235,0,!0),a(`#d8c4a1`,.138,1.836,-.602,.048,.28,.047,0,!0),a(`#b8a983`,.138,1.927,-.6,.284,.039,.045,0,!0),a(`#dfa962`,0,1.08,1.369,.132,.13,.115,0,!0,!1,1);for(let e of[-1,1]){for(let t of[-1.29,-1.05,-.81,-.57,-.33])a(c,e*.508,1.018,t,.037,.16,.176,0,!0,!1,1),a(c,e*.415,1.485,t,.038,.121,.167,0,!0,!1,1);for(let t of[-.14,.19,.82,1.09,1.34])a(s,e*.579,.908,t,.045,.29,.042,0,!0);a(s,e*.58,1.02,.025,.041,.043,.35,0,!0),a(s,e*.58,1.02,1.08,.041,.043,.54,0,!0),a(`#d4bc8a`,e*.599,.814,.51,.15,.062,.6,0,!0),a(`#a26751`,e*.611,.629,-.42,.024,.087,.535,0,!0),a(`#dfd4ad`,e*.615,.649,-.42,.029,.032,.29,0,!0),a(c,e*.21,1.045,-.184,.337,.201,.033,0,!0,!1,1),a(c,e*.18,1.49,-.403,.292,.155,.032,0,!0,!1,1)}}return r.flush(n),e.add(n),n}function Th(e){let t=new ms(`#e9ecd9`,`#798e92`,1.65),n=new ks(`#fff0cf`,2.6);n.position.set(-12,27,25),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:105}),n.shadow.bias=-12e-5,n.shadow.normalBias=.022;let r=new ks(`#c5e6da`,.52);r.position.set(12,-8,-21);let i=new ks(`#e9eddf`,.28);i.position.set(6,1,14),e.add(t,n,r,i);let a=ah(e);ih(e),lh(e);let o=xh(e),s=Nm(),c=nh(yd(bd[0].lon,bd[0].lat),-1.38,-1.16);s.position.copy(rh(c)),s.quaternion.copy(th(c)),e.add(s);let l=sh(e),u=Sh(e,o),d=Ch(e),f=wh(e,`ferry`),p=wh(e,`ride`),m=new Cn,h=new Vr({color:`#aedcca`,transparent:!0,opacity:.3,depthWrite:!1});for(let e of[-1,1])for(let t=0;t<5;t++){let n=new X(new Yi(.04+t*.009,.018,.37-t*.016),h);n.position.set(e*(.31+t*.145),-.028,-1.61-t*.27),n.rotation.y=-e*.3,m.add(n)}p.add(m);let g=m.clone(!0);f.add(g);let _=wh(e,`tram`),v=Tm(e,{sky:a,groundRadius:l,surfaceRadius:$m}),y=yd(bd[1].lon,bd[1].lat),b=0,x=0,S=0;function C(e,t={}){let n=t.motion===!1?0:e,r=G.clamp(e-x,0,.1),i=Number(!(!t.beaconLit||t.awaitingArrival));x=e,t.ferryArrival>0&&t.ferryArrival!==S&&(S=t.ferryArrival,b=0),b=t.motion===!1||e===0?i:G.damp(b,i,.96,r),v.update(r,t),u(n,t),d(n);let a=nh(y,Math.sin(n*.42)*5.1,2.92);_.position.copy(rh(a,.11)),_.quaternion.copy(th(a));let o=xd[0],s=yd(G.lerp(11+Math.sin(n*.12)*9,o.berthLon,b),G.lerp(4.2+Math.cos(n*.15)*1.1,o.berthLat,b));f.position.copy(rh(s,Math.sin(n*1.8)*.032+.04)),f.quaternion.copy(th(s,G.lerp(-1.22,-.05,b))),g.visible=b<.82;let c=t.ferryRide;if(p.visible=!!c,f.visible=!c,c){let e=c.direction,t=c.heading.clone().addScaledVector(e,-c.heading.dot(e)).normalize(),r=new q().crossVectors(e,t);p.position.copy(rh(e,c.lift??.08)),p.quaternion.setFromRotationMatrix(new J().makeBasis(r,e,t)),h.opacity=.25+.18*Math.sin(n*2.9)}}return C(0),{animate:C,surfaceRadius:$m,groundRadius:l,sampleGround:l.sample,canWalk:eh,atmosphere:v,workProps:s}}var Eh=`#33413b`,Dh=`#eddbac`,Oh=new Set([`sealed`,`active`,`ready`,`complete`]),kh=e=>(2-e)*Math.PI/5;function Ah(e,{paper:t=Dh,ink:n=Eh,size:r=512}={}){let i=typeof document<`u`?document.createElement(`canvas`):null,a=i?.getContext?.(`2d`);if(!a)return new Vr({color:t,side:2});i.width=r,i.height=256,a.fillStyle=t,a.fillRect(0,0,r,256),a.strokeStyle=n,a.lineWidth=5,a.strokeRect(13,13,r-26,230),a.fillStyle=n,a.textAlign=`center`,a.textBaseline=`middle`,e.forEach((t,n)=>{a.font=`bold ${e.length===1?103:72}px "Microsoft JhengHei", "PingFang TC", sans-serif`,a.fillText(t,r/2,128+(n-(e.length-1)/2)*92,r-35)});let o=new Gi(i);return o.colorSpace=Fe,new Vr({map:o,side:2,toneMapped:!1})}function jh(e,t,n,r,i){let a=new X(t,n);return a.position.set(...r),a.castShadow=!0,a.receiveShadow=!0,i&&(a.name=i),e.add(a),a}function Mh(e,t,n,r,i){return jh(e,new Yi(...r),t,n,i)}function Nh(e,t,n,r,i,a){let o=jh(e,new Eo(r,i),t,n,a);return o.castShadow=!1,o.receiveShadow=!1,o}function Ph(e,t,n,r){let i=new Cn;i.name=r,i.position.set(...n),i.rotation.z=-.09,e.add(i),Mh(i,t.blue,[0,0,0],[.135,.084,.012]);for(let e of[-1,1]){let n=Mh(i,t.ink,[e*.029,.013,.007],[.073,.003,.002]);n.rotation.z=e*.51}return Mh(i,t.red,[0,0,.009],[.008,.088,.004]),Mh(i,t.red,[0,-.01,.011],[.138,.005,.003]),i.visible=!1,i}function Fh(e,t,n,r){let i=n.normal.clone().normalize();if(!i.lengthSq())throw Error(`Missing surface normal for ${t}`);let a=n.forward.clone().addScaledVector(i,-n.forward.dot(i));a.lengthSq()<1e-8&&(a.set(Math.abs(i.y)<.9?0:1,+(Math.abs(i.y)<.9),0),a.addScaledVector(i,-a.dot(i))),a.normalize();let o=new q().crossVectors(i,a).normalize(),s=new Cn;s.name=t,s.userData.deviceId=t,s.userData.cameraObstacle=!1;let c=typeof r==`function`?r(i):r;if(!Number.isFinite(c))throw Error(`Invalid ground radius for ${t}`);return s.position.copy(i).multiplyScalar(c),s.quaternion.setFromRotationMatrix(new J().makeBasis(o,i,a)),e.add(s),{root:s,normal:i}}function Ih(e,t){Mh(e,t.green,[0,.12,0],[.045,.24,.045]),Mh(e,t.ink,[0,.013,0],[.19,.026,.15]),Mh(e,t.cream,[0,.265,0],[.32,.025,.19]),jh(e,new Wp(.29,.166,.12,2,.012),t.green,[0,.362,0]),Mh(e,t.cream,[0,.362,.062],[.264,.14,.007]),Mh(e,t.green,[0,.455,0],[.144,.013,.026]);for(let n of[-.066,.066])Mh(e,t.green,[n,.441,0],[.013,.032,.026]);let n=jh(e,new Zi(.003,.003,.13,6),t.ink,[-.112,.485,-.03]);n.rotation.z=.16;for(let n=0;n<5;n++)Mh(e,t.ink,[-.068,.325+n*.017,.069],[.078,.005,.003]);let r=new Cn;r.name=`radio-dial`,r.position.set(.066,.348,.076),e.add(r);let i=jh(r,new Zi(.031,.031,.022,12),t.green,[0,0,0]);i.rotation.x=Math.PI/2;let a=new Sn;a.name=`radio-hand-contact`,a.position.set(0,0,.014),r.add(a),Mh(r,t.cream,[0,.018,.013],[.005,.016,.003]);for(let n=0;n<5;n++){let r=kh(n),i=Mh(e,t.ink,[.066-Math.sin(r)*.043,.348+Math.cos(r)*.043,.068],[.003,.007,.003]);i.rotation.z=r}Nh(e,Ah([`0  1  2  3  4`]),[.066,.411,.069],.117,.025,`radio-channels`),Mh(e,t.ink,[.055,.299,.069],[.091,.018,.003]);let o=Mh(e,t.brass,[.055,.299,.073],[.002,.014,.002],`radio-needle`),s=Nh(e,Ah([`—`]),[-.076,.412,.071],.063,.025,`radio-signal`),c=jh(e,new ko(.009,8,6),t.lamp,[.116,.411,.072],`radio-lamp`);Mh(e,t.green,[-.245,.205,-.007],[.019,.41,.025]),Nh(e,Ah([`船務台`,`頻道 2`]),[-.245,.414,.013],.172,.103,`radio-channel-clue`);let l=new Cn;l.name=`radio-reservation`,l.position.set(-.245,.31,.02),e.add(l),Nh(l,Ah([`留位 ✓`],{paper:`#b6c8aa`}),[0,0,0],.152,.059);let u=Ph(l,t,[0,-.069,.006],`radio-reservation-envelope`);return u.visible=!0,l.visible=!1,{dial:r,needle:o,signal:s,lamp:c,reservation:l,contact:a}}function Lh(e,t){Mh(e,t.ink,[0,.012,0],[.17,.024,.13]),Mh(e,t.green,[0,.243,0],[.035,.486,.035]),Mh(e,t.green,[.035,.487,.022],[.12,.022,.078]);let n=new Cn;n.name=`bell-pivot`,n.position.set(.052,.474,.041),e.add(n),jh(n,new To([new K(0,0),new K(.018,-.004),new K(.03,-.02),new K(.038,-.047),new K(.065,-.066),new K(.065,-.075),new K(.057,-.075),new K(.027,-.027),new K(0,-.022)],16),t.brass,[0,0,0]);let r=jh(n,new Ao(.062,.005,6,16),t.cream,[0,-.071,0]);r.rotation.x=Math.PI/2;let i=new Cn;i.name=`bell-striker`,i.position.y=-.015,n.add(i),Mh(i,t.ink,[0,-.034,0],[.005,.068,.005]),jh(i,new ko(.012,8,6),t.ink,[0,-.065,0]);let a=Mh(i,t.red,[0,-.106,0],[.006,.06,.006]);a.name=`bell-pull-handle`,a.rotation.z=-.07;let o=new Sn;o.name=`bell-hand-contact`,o.position.set(0,-.012,.005),a.add(o),Nh(e,Ah([`叮  叮`,`· · ·`],{paper:`#d3bb87`}),[-.107,.282,.03],.145,.105,`bell-ticket-clue`),Mh(e,t.cream,[-.107,.337,.028],[.018,.015,.004]);let s=Nh(e,Ah([`—`]),[0,.178,.024],.081,.043,`bell-signal`),c=new Cn;c.name=`bell-pulse`,c.position.set(.052,.427,.041);let l=new Vr({color:`#f4dc9a`,transparent:!0,opacity:0,depthWrite:!1});for(let e of[-1,1]){let t=jh(c,new Ao(.093,.004,4,18,Math.PI*.63),l,[0,0,.009]);t.rotation.z=e<0?Math.PI*.68:-Math.PI*.32,t.castShadow=!1}return e.add(c),c.visible=!1,{pivot:n,striker:i,pulse:c,pulseMaterial:l,status:s,letter:Ph(e,t,[.105,.164,.039],`bell-envelope`),contact:o}}function Rh(e,{groundRadius:t,anchors:n}){let r=e=>dp({color:e}),i={ink:r(Eh),green:r(`#52776a`),cream:r(Dh),brass:r(`#caa75e`),blue:r(`#7098a2`),red:r(`#a65b48`),lamp:dp({color:`#807f67`,emissive:`#000000`})},a=Fh(e,`pier-radio`,n.pier,t),o=Fh(e,`tram-bell`,n.tram,t),s=Ih(a.root,i),c=Lh(o.root,i),l=Object.fromEntries(Object.entries({sealed:`—`,active:`· · ·`,ready:`✓`,complete:`✓`}).map(([e,t])=>[e,Ah([t])])),u={pier:{phase:`sealed`,channel:0},tram:{phase:`sealed`}},d=kh(0),f=1/0,p=1/0,m=1/0,h=[{id:`pier-radio`,quest:`pier`,...a,contact:s.contact,label:`碼頭對講機`,height:.365},{id:`tram-bell`,quest:`tram`,...o,contact:c.contact,label:`舊電車鈴`,height:.425}].map(({height:e,...t})=>(t.root.traverse(e=>{e.userData.cameraObstacle=!1}),t.root.updateMatrixWorld(!0),{...t,focus:t.root.localToWorld(new q(0,e,.04))}));function g(e={}){for(let t of[`pier`,`tram`]){let n=e[t];if(!n)continue;let r=Oh.has(n.phase)?n.phase:u[t].phase;u[t]={...u[t],phase:r},t===`pier`&&Number.isFinite(n.channel)&&(u.pier.channel=G.clamp(Math.round(n.channel),0,4))}d=kh(u.pier.channel),s.signal.material=l[u.pier.phase],s.reservation.visible=u.pier.phase===`complete`,c.status.material=l[u.tram.phase],c.letter.visible=u.tram.phase===`complete`;let t=u.pier.phase===`ready`||u.pier.phase===`complete`;i.lamp.color.set(t?`#e4c475`:u.pier.phase===`active`?`#a9b88a`:`#807f67`),i.lamp.emissive.set(t?`#674b1a`:`#000000`),a.root.userData.storyState={...u.pier},o.root.userData.storyState={...u.tram}}function _(e,t){e===`pier`&&[`tune`,`receive`,`complete`].includes(t)&&(p=0),e===`tram`&&t===`strike`&&(f=0),e===`tram`&&t===`complete`&&(m=0)}function v(e,{motion:t=!0}={}){let n=Number.isFinite(e)?G.clamp(e,0,.25):0;p+=n,f+=n,m+=n,s.dial.rotation.z=t?G.damp(s.dial.rotation.z,d,18,n):d,s.needle.position.x=.026+u.pier.channel*.0145,s.needle.rotation.z=t&&p<.55?Math.sin(p*43)*.23*Math.exp(-p*7):0;let r=f<1.3;c.pivot.rotation.z=t&&r?Math.sin(f*25)*.25*Math.exp(-f*3.4):0,c.striker.rotation.z=t&&r?-Math.sin(f*30)*.36*Math.exp(-f*3.8):0,c.pulse.visible=f<.65,c.pulse.scale.setScalar(t?1+Math.min(f,.65)*.85:1),c.pulseMaterial.opacity=c.pulse.visible?t?.8*(1-f/.65):.65:0,c.letter.rotation.z=-.09+(t&&m<1?Math.sin(m*7)*.08*(1-m):0)}return g(),v(0,{motion:!1}),{items:h,setState:g,trigger:_,update:v}}var zh=.18,Bh=.12,Vh=1.42,{clamp:Hh,lerp:Uh}=G;function Wh({wide:e=1,zoom:t=1,ferry:n=0}={}){return-.085*Hh(e,0,1)*Hh((1.32-t)/.32,0,1)*(1-Hh(n,0,1))||0}function Gh(){let e=new q,t=new q,n=new q,r=new Tt,i=new J;return{focus:e,eye:t,back:n,rotation:r,sample({position:a,normal:o,forward:s,aspect:c=1.4,zoom:l=1,elevation:u=zh,ferry:d=0}){let f=Hh((1-c)/.55,0,1),p=Uh(58,66,f),m=Uh(4.2,5.8,f)*Yd*Uh(1,1.32,d)/Hh(l,.72,1.32),h=Hh(u,Bh,Vh),g=Uh(1.35,1.22,Hh((l-1)/.32,0,1))*Yd;return e.copy(a).addScaledVector(o,g).addScaledVector(s,.35*Yd),n.copy(o).multiplyScalar(Math.sin(h)).addScaledVector(s,-Math.cos(h)).normalize(),t.copy(e).addScaledVector(n,m),i.lookAt(t,e,o),r.setFromRotationMatrix(i),{focus:e,eye:t,back:n,rotation:r,distance:m,fov:p}}}}function Kh(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=r*r+i*i+a*a;if(o<1e-10)return!0;let s=Hh(-(e.x*r+e.y*i+e.z*a)/o,0,1),c=e.x+r*s,l=e.y+i*s,u=e.z+a*s;return c*c+l*l+u*u>=n*n}var qh=e=>Math.atan2(Math.sin(e),Math.cos(e));function Jh(e,t){let n=Number.isFinite(e)?qh(e):0,r=Number.isFinite(t)?Math.max(0,Math.min(.25,t)):0,i=Math.abs(n),a=Math.min(r,Math.max(0,(i-1.6/3.5)/1.6)),o=Math.sign(n)*(i-1.6*a)*Math.exp(-3.5*(r-a));return Math.abs(o)<.001?0:o}function Yh(){let e=new q,t=new q,n=new Tt,r=!1;return{reset(){r=!1},update({position:i,normal:a,focus:o,rotation:s,enabled:c=!0}){let l=c&&r&&i.distanceToSquared(e)<4&&a.dot(t)>.5;return l&&(n.setFromUnitVectors(t,a),o.sub(e).applyQuaternion(n).add(i),s.premultiply(n).normalize()),e.copy(i),t.copy(a),r=c,l}}}var Xh=[0,.35,-.35,.7,-.7,1.13,-1.13,Math.PI/2,-Math.PI/2,2.05,-2.05,2.55,-2.55,Math.PI],Zh=[.34,.48,.65,.88,1.12,Vh],Qh=[1,.9,.8],$h=[.25,1.05,1.95].map(e=>e*Yd);function eg(e,{sightObstacles:t=e}={}){let n=Gh(),r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q,d={},f={focus:new q,eye:new q,back:new q,rotation:new Tt,viewForward:new q,distance:0,minDistance:0,fov:48,yaw:0,elevation:zh,clear:!1};function p(e,n,r,i=t){s.subVectors(e,n),o.crossVectors(r,s),o.lengthSq()<1e-10&&o.set(1,0,0).addScaledVector(r,-r.x),o.lengthSq()<1e-10&&o.set(0,0,1).addScaledVector(r,-r.z),o.normalize();let l=1;for(let t of $h)for(let s of[-Zd,0,Zd]){a.copy(n).addScaledVector(r,t).addScaledVector(o,s),c.subVectors(a,e);let u=c.length();if(u<1e-8)continue;let d=i.constrainSightline??i.constrainDistance;l=Math.min(l,d(e,c,u)/u)}return l}function m(e,n,r){return p(e,n,r,t.querySphere?.(n,e.distanceTo(n)+.7459183673469388)??t)>=.995}function h(e,t,n,i){let a=Math.tan(G.degToRad(e.fov*.5));l.copy(t.normal).multiplyScalar(Math.cos(n)).addScaledVector(r,Math.sin(n));let o=nf*1.25;for(let n=0;n<2;n++){u.copy(t.position).addScaledVector(t.normal,n?Xd:0).sub(e.focus);let r=u.dot(e.back);o=Math.max(o,r+Math.abs(u.dot(l))/(.95*a),r+Zd/(.88*a*i),r+nf*1.25)}return o+.001}function g(e,t,n,i,a,o){f.focus.copy(e.focus),f.back.copy(e.back),f.eye.copy(e.focus).addScaledVector(e.back,t),f.rotation.copy(e.rotation),f.viewForward.copy(r),f.distance=t,f.minDistance=n,f.fov=e.fov,f.yaw=i,f.elevation=a,f.clear=o}function _(a){let o=G.clamp(a.elevation??.18,Bh,Vh),s=Math.atan2(Math.sin(a.preferredYaw??0),Math.cos(a.preferredYaw??0)),c=Math.max(.1,a.aspect??1.4),l=a.delta??1/60,u=a.immediate?0:Jh(s,l),m=G.clamp(l*3,.015,.2),_=a.manualOrbit?[0]:[u,s,...Xh,s+m,s-m,s+2*m,s-2*m];Object.assign(d,a);let v=n.sample(a),y=v.distance+v.focus.distanceTo(a.position)+Xd,b=e.querySphere?.(a.position,y)??e,x=t.querySphere?.(a.position,y)??t,S=-1/0,C=!1,w=-1/0;for(let e=-1;e<Zh.length;e++){let t=Math.max(o,e<0?o:Zh[e]);if(t<=w+1e-5)continue;w=t;let s=1/0;for(let e of _){let l=Math.atan2(Math.sin(e),Math.cos(e));r.copy(a.forward).addScaledVector(a.normal,-a.forward.dot(a.normal)).normalize(),r.applyAxisAngle(a.normal,l),d.forward=r,d.elevation=t;let f=n.sample(d),m=b.constrainDistance(f.focus,f.back,f.distance),_=h(f,a,t,c);for(let e=0;e<Qh.length;e++){let n=Math.max(Math.min(2.9*Yd,f.distance),f.distance*Qh[e]);if(n>m+.015||n<_)continue;i.copy(f.focus).addScaledVector(f.back,n);let r=p(i,a.position,a.normal,x),c=r>=.995,d=Math.abs(Math.atan2(Math.sin(l-u),Math.cos(l-u))),h=Math.abs(l)*.035+d*.3+(1-n/f.distance)*.45;if(c&&h<s)s=h,g(f,n,_,l,t,!0),C=!0;else if(!C){let e=r*8-(t-o)*.6-h;e>S&&(S=e,g(f,n,_,l,t,!1))}}}if(C)break}if(S===-1/0&&!C){r.copy(a.forward),d.forward=r,d.elevation=o;let e=n.sample(d);g(e,Math.max(af,b.constrainDistance(e.focus,e.back,e.distance)),h(e,a,o,c),0,o,!1)}return f}return{solve:_,isBodyVisible:m}}function tg(e){if(!e.isMesh||e.isSkinnedMesh||!e.visible||e.userData.cameraObstacle===!1)return!1;let t=Array.isArray(e.material)?e.material:[e.material];if(!t.length||t.some(e=>!e||!e.visible||!(e.isMeshStandardMaterial||e.isMeshToonMaterial)||e.transparent||e.opacity<.99||!e.depthWrite))return!1;let n=e.geometry;if(!n||/Sphere|Icosahedron|Dodecahedron|Plane|Circle|Torus|Tube/.test(n.type))return!1;let r=n.parameters;return!(r?.radiusTop<r?.radiusBottom*.75&&r.radialSegments>4)}function ng(e,{radius:t=.28,minDistance:n=.8,minThickness:r=.06,minFaceSize:i=.65,minLength:a=.9,maxSize:o=16,ignoreInside:s=!0}={}){let c=[],l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new qn,g=new qn,_=Math.max(0,t);e.updateMatrixWorld(!0);function v(e,t){if(Math.abs(t.determinant())<1e-10||(e.boundingBox||e.computeBoundingBox(),!e.boundingBox||e.boundingBox.isEmpty()))return;g.copy(e.boundingBox),g.getSize(f),p.setFromMatrixScale(t),f.multiply(p);let n=[f.x,f.y,f.z].sort((e,t)=>e-t);if(n.some(e=>!Number.isFinite(e))||n[0]<r||n[1]<i||n[2]<a||n[2]>o)return;d.copy(t).invert();let s=d.elements,l=Math.hypot(s[0],s[4],s[8]),u=Math.hypot(s[1],s[5],s[9]),v=Math.hypot(s[2],s[6],s[10]),y=_*l,b=_*u,x=_*v;h.copy(g).applyMatrix4(t),h.getCenter(m);let S=h.getSize(f).length()*.5,C=S+_;c.push({inverse:Float64Array.from(s),centerX:m.x,centerY:m.y,centerZ:m.z,radiusSq:C*C,worldRadius:S,inverseScaleX:l,inverseScaleY:u,inverseScaleZ:v,minX:g.min.x-y,maxX:g.max.x+y,minY:g.min.y-b,maxY:g.max.y+b,minZ:g.min.z-x,maxZ:g.max.z+x,bounds:g.clone()})}function y(e){if(e.visible&&e.userData.cameraObstacle!==!1){if(tg(e)){if(e.isInstancedMesh)for(let t=0;t<e.count;t++)e.getMatrixAt(t,l),u.multiplyMatrices(e.matrixWorld,l),v(e.geometry,u);else v(e.geometry,e.matrixWorld)}for(let t of e.children)y(t)}}y(e);function b(e,t,r,i=!1,a=c){if(!Number.isFinite(r)||r<=0)return 0;let o=t.length();if(!Number.isFinite(o)||o<1e-10)return r;let l=t.x/o,u=t.y/o,d=t.z/o,f=r;for(let t of a){let r=t.centerX-e.x,a=t.centerY-e.y,o=t.centerZ-e.z,c=Math.max(0,Math.min(f,r*l+a*u+o*d)),p=r-l*c,m=a-u*c,h=o-d*c;if(p*p+m*m+h*h>t.radiusSq)continue;let g=t.inverse,_=g[0]*e.x+g[4]*e.y+g[8]*e.z+g[12],v=g[1]*e.x+g[5]*e.y+g[9]*e.z+g[13],y=g[2]*e.x+g[6]*e.y+g[10]*e.z+g[14],{min:b,max:x}=t.bounds,S=i?b.x:t.minX,C=i?x.x:t.maxX,w=i?b.y:t.minY,T=i?x.y:t.maxY,E=i?b.z:t.minZ,D=i?x.z:t.maxZ;if(_>=b.x&&_<=x.x&&v>=b.y&&v<=x.y&&y>=b.z&&y<=x.z){if(s&&!i)continue;return 0}let O=g[0]*l+g[4]*u+g[8]*d,k=g[1]*l+g[5]*u+g[9]*d,A=g[2]*l+g[6]*u+g[10]*d,j=0,M=f;if(Math.abs(O)<1e-12){if(_<S||_>C)continue}else{let e=(S-_)/O,t=(C-_)/O;j=Math.max(j,Math.min(e,t)),M=Math.min(M,Math.max(e,t))}if(Math.abs(k)<1e-12){if(v<w||v>T)continue}else{let e=(w-v)/k,t=(T-v)/k;j=Math.max(j,Math.min(e,t)),M=Math.min(M,Math.max(e,t))}if(Math.abs(A)<1e-12){if(y<E||y>D)continue}else{let e=(E-y)/A,t=(D-y)/A;j=Math.max(j,Math.min(e,t)),M=Math.min(M,Math.max(e,t))}if(!(j>M||M<0)){if(j===0){let e=0,t=f;if(Math.abs(O)<1e-12){if(_<b.x||_>x.x)continue}else{let n=(b.x-_)/O,r=(x.x-_)/O;e=Math.max(e,Math.min(n,r)),t=Math.min(t,Math.max(n,r))}if(Math.abs(k)<1e-12){if(v<b.y||v>x.y)continue}else{let n=(b.y-v)/k,r=(x.y-v)/k;e=Math.max(e,Math.min(n,r)),t=Math.min(t,Math.max(n,r))}if(Math.abs(A)<1e-12){if(y<b.z||y>x.z)continue}else{let n=(b.z-y)/A,r=(x.z-y)/A;e=Math.max(e,Math.min(n,r)),t=Math.min(t,Math.max(n,r))}if(e>t||t<0)continue}f=Math.min(f,Math.max(i?0:n,j))}}return f}function x(e,t,n){let r=n?.height??1.9,i=n?.radius??.32,a=t.length();if(!Number.isFinite(r)||!Number.isFinite(i)||i<0||r<i*2||!Number.isFinite(a)||a<1e-10||!Number.isFinite(e.x+e.y+e.z))return!1;let o=t.x/a,s=t.y/a,l=t.z/a,u=e.x+o*i,d=e.y+s*i,f=e.z+l*i,p=r-2*i;for(let e of c){let t=e.centerX-u,n=e.centerY-d,r=e.centerZ-f,a=Math.max(0,Math.min(p,t*o+n*s+r*l)),c=t-o*a,m=n-s*a,h=r-l*a,g=e.worldRadius+i;if(c*c+m*m+h*h>=g*g)continue;let _=e.inverse,v=_[0]*u+_[4]*d+_[8]*f+_[12],y=_[1]*u+_[5]*d+_[9]*f+_[13],b=_[2]*u+_[6]*d+_[10]*f+_[14],x=_[0]*o+_[4]*s+_[8]*l,S=_[1]*o+_[5]*s+_[9]*l,C=_[2]*o+_[6]*s+_[10]*l,{min:w,max:T}=e.bounds,E=w.x-i*e.inverseScaleX,D=T.x+i*e.inverseScaleX,O=w.y-i*e.inverseScaleY,k=T.y+i*e.inverseScaleY,A=w.z-i*e.inverseScaleZ,j=T.z+i*e.inverseScaleZ;if(p<1e-10){if(v>E&&v<D&&y>O&&y<k&&b>A&&b<j)return!1;continue}let M=0,N=p;if(Math.abs(x)<1e-12){if(v<=E||v>=D)continue}else{let e=(E-v)/x,t=(D-v)/x;M=Math.max(M,Math.min(e,t)),N=Math.min(N,Math.max(e,t))}if(Math.abs(S)<1e-12){if(y<=O||y>=k)continue}else{let e=(O-y)/S,t=(k-y)/S;M=Math.max(M,Math.min(e,t)),N=Math.min(N,Math.max(e,t))}if(Math.abs(C)<1e-12){if(b<=A||b>=j)continue}else{let e=(A-b)/C,t=(j-b)/C;M=Math.max(M,Math.min(e,t)),N=Math.min(N,Math.max(e,t))}if(N-M>1e-8)return!1}return!0}let S=(e,t,n)=>b(e,t,n,!0);function C(e,t){let n=c.filter(n=>{let r=n.centerX-e.x,i=n.centerY-e.y,a=n.centerZ-e.z,o=n.worldRadius+_+t;return r*r+i*i+a*a<=o*o});return{constrainDistance:(e,t,r)=>b(e,t,r,!1,n),constrainSightline:(e,t,r)=>b(e,t,r,!0,n),count:n.length}}return{constrainDistance:b,constrainSightline:S,canOccupy:x,querySphere:C,count:c.length}}function rg(...e){return{constrainDistance:(...t)=>Math.min(...e.map(e=>e.constrainDistance(...t))),constrainSightline:(...t)=>Math.min(...e.map(e=>(e.constrainSightline??e.constrainDistance)(...t))),canOccupy:(...t)=>e.every(e=>e.canOccupy(...t)),querySphere:(...t)=>rg(...e.map(e=>e.querySphere(...t)))}}function ig(e,t=null){let n=new Cn;for(let r of e)if(r.id!==t){let e=r.root.clone(!0);e.traverse(e=>{e.userData.cameraObstacle=!0}),n.add(e)}return ng(n,{radius:.025,minDistance:.035,minThickness:.015,minFaceSize:.03,minLength:.1,ignoreInside:!1})}var ag=[.13,.32,.58,.88,1.12,1.42],og=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.8,-1.8,2.2,-2.2,2.7,-2.7,Math.PI],sg=ag.map(e=>({elevation:e,offsets:og})),cg=og.filter(e=>Math.abs(e)<=1.05),lg=[...ag.slice(0,3).map(e=>({elevation:e,offsets:cg})),...sg],ug=[[.02,.24],[.25,.46],[.45,.3],[1.1,.46],[1.55,.4],[1.95,.46],[2.05,.24]].map(([e,t])=>[e*Yd,t*Yd]),dg=[0,Xd];function fg(e,{soloObstacles:t=e,dialogueObstacles:n=t}={}){let r={focus:new q,eye:new q,rotation:new Tt,distance:0,minDistance:0,fov:48,clear:!1,elevation:.13,yaw:0},i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q,d=new q,f=new q,p=new q,m=new q,h=new q,g=new q,_=new J,v={valid:!1,hero:new q,other:new q,normal:new q,heading:new q,hasOther:!1,aspect:0,preferredFacing:new q,hasPreferred:!1};function y(e,t,n,a,o){r.focus.copy(f),r.eye.copy(p),r.distance=e,r.minDistance=t,r.elevation=n,r.yaw=a,r.clear=o,_.lookAt(p,f,i),r.rotation.setFromRotationMatrix(_)}return{sample({hero:e,other:_=null,normal:b,heading:x,aspect:S=1.5,preferredFacing:C=null}){if(v.valid&&v.hasPreferred===!!C&&(!C||v.preferredFacing.equals(C))&&v.aspect===S&&v.hasOther===!!_&&v.hero.equals(e)&&v.normal.equals(b)&&v.heading.equals(x)&&(!_||v.other.equals(_)))return r;let w=_?n:t,T=w.constrainSightline??w.constrainDistance,E=Math.max(.1,S),D=G.clamp((1-E)/.55,0,1);r.fov=G.lerp(48,64,D),a.copy(b).normalize(),i.copy(a),_?(o.copy(_).normalize(),i.add(o).normalize(),s.subVectors(_,e).addScaledVector(i,-s.dot(i)),f.copy(e).lerp(_,.56).addScaledVector(i,1.05*Yd)):(s.crossVectors(i,x),f.copy(e).addScaledVector(i,1.08*Yd)),s.lengthSq()<1e-10&&s.crossVectors(i,x),s.lengthSq()<1e-10&&(s.set(+(Math.abs(i.x)<.9),Math.abs(i.x)<.9?0:1,0),s.addScaledVector(i,-s.dot(i))),s.normalize();let O=_?2:1,k=_?-1.35:-Math.PI/2,A=Math.tan(G.degToRad(r.fov/2)),j=-1/0,M=!1;for(let{elevation:t,offsets:n}of _?sg:lg){let r=1/0;for(let v of n){let n=k+v;if(c.copy(s).applyAxisAngle(i,n).multiplyScalar(Math.cos(t)).addScaledVector(i,Math.sin(t)).normalize(),C&&c.dot(C)<.2)continue;l.crossVectors(i,c).normalize(),u.crossVectors(c,l).normalize();let b=nf*1.25;for(let t=0;t<O;t++){let n=t?_:e,r=t?o:a;for(let e of dg){g.copy(n).addScaledVector(r,e).sub(f);let t=g.dot(c),i=g.dot(l),a=g.dot(u);b=Math.max(b,t+(Math.abs(i)+Zd)/(.88*A*E),t+Math.abs(a)/((a<0?.6:.73)*A),t+nf*1.25)}}b+=.035*Yd;let x=Math.max((_?4.3:3.8)*Yd,b),S=w.constrainDistance(f,c,x),D=S>=b?Math.min(x,S):x;p.copy(f).addScaledVector(c,D);let N=Math.min(1,S/D),P=0,F=0;for(let t=0;t<O;t++){let n=t?_:e,r=t?o:a;d.subVectors(p,n).crossVectors(r,d).normalize();for(let[e,t]of ug)for(let i of[-t,0,t]){m.copy(n).addScaledVector(r,e).addScaledVector(d,i),h.subVectors(m,p);let t=h.length();t>1e-8&&(N=Math.min(N,T(p,h,t)/t))}g.copy(n).addScaledVector(r,1.3*Yd).sub(f);let i=g.dot(l)/((D-g.dot(c))*A*E);t?F=i:P=i}let I=N>=.995,ee=_?F-P:1,L=_&&ee<0?.8:0,te=_?Math.max(0,.2-Math.abs(ee))*6:0,ne=Math.abs(v)*.12+L+te+D*.012;if(I&&ne<r)r=ne,y(D,b,t,n,!0),M=!0;else if(!M){let e=N*10-t*.5-ne;e>j&&(j=e,y(D,b,t,n,!1))}}if(M)break}return v.valid=!0,v.hasPreferred=!!C,C&&v.preferredFacing.copy(C),v.hero.copy(e),_&&v.other.copy(_),v.hasOther=!!_,v.normal.copy(b),v.heading.copy(x),v.aspect=S,r}}}function pg(e){let t=new K,n=new Kt(1,1,{minFilter:s,magFilter:s,depthBuffer:!0,stencilBuffer:!1,samples:4});n.depthTexture=new Ki(1,1,h),n.depthTexture.minFilter=i,n.depthTexture.magFilter=i;let r={image:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:new K(1,1)},cameraNear:{value:.12},cameraFar:{value:320},ink:{value:new An(`#586357`)}},a=new Ho({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D image, depth;
      uniform vec2 pixel;
      uniform float cameraNear,cameraFar;
      uniform vec3 ink;
      float viewDepth(float d){ return cameraNear*cameraFar/(cameraFar-(cameraFar-cameraNear)*d); }
      void main(){
        vec4 source=texture2D(image,vUv);
        float d=texture2D(depth,vUv).x;
        float z=viewDepth(d);
        float edge=0.;
        float detail=0.;
        for(int i=0;i<4;i++){
          vec2 direction=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);
          vec2 uv=clamp(vUv+direction*pixel,vec2(0.),vec2(1.));
          float neighbour=texture2D(depth,uv).x;
          float nz=viewDepth(neighbour);
          // A depth discontinuity is an object contour; gradual sloping roads
          // and continuous rounded heads stay clear of a triangulated wireframe.
          float difference=abs(z-nz)/max(cameraNear*4.,min(z,nz));
          float discontinuity=smoothstep(.018,.050,difference);
          edge=max(edge,discontinuity);
          vec3 nc=texture2D(image,uv).rgb;
          float contrast=length(source.rgb-nc);
          // Ink material changes such as window frames, but leave the two
          // illumination tones clear: a cel shadow is not a drawn polygon edge.
          float pigment=length(normalize(source.rgb+vec3(.001))-normalize(nc+vec3(.001)));
          detail=max(detail,smoothstep(.20,.48,contrast)*smoothstep(.10,.28,pigment)*.12);
        }
        // Form and temperature already live in the materials. Keep only a soft
        // close-range contour; don't apply moving world-space grain to actors.
        float distant=1.-smoothstep(3.,22.,z)*.78;
        float strength=max(edge*.32,detail)*distant;
        if(d>.999999) strength=0.;
        vec3 outlined=mix(source.rgb,min(source.rgb,ink),strength);
        gl_FragColor=vec4(outlined,source.a);
        #include <colorspace_fragment>
      }`}),o=new Mn,c=new Ds(-1,1,1,-1,0,1),l=new X(new Eo(2,2),a);l.frustumCulled=!1,o.add(l);let u=!1,d=!0;function f(){e.getDrawingBufferSize(t);let i=Math.max(1,Math.round(t.x)),a=Math.max(1,Math.round(t.y));n.setSize(i,a);let o=.8*e.getPixelRatio();r.pixel.value.set(o/i,o/a)}f();function p(t,i){if(u)return;if(!d){e.render(t,i);return}r.cameraNear.value=i.near,r.cameraFar.value=i.far;let a=e.getRenderTarget();e.setRenderTarget(n),e.render(t,i),e.setRenderTarget(a),e.render(o,c)}function m(){u||(u=!0,n.dispose(),a.dispose(),l.geometry.dispose())}return{render:p,setSize:f,dispose:m,setEnabled(e){d=e!==!1},get enabled(){return d}}}var mg=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowLeft`,`ArrowDown`,`ArrowRight`]),hg=new Set([`ShiftLeft`,`ShiftRight`]),gg=8,_g=350;function vg(){let e=new Set,t=()=>[...e].some(e=>mg.has(e));return{get active(){return t()},press(n,{pointerActive:r=!1}={}){let i=mg.has(n);if(!i&&!hg.has(n))return{handled:!1,started:!1};let a=i&&!e.has(n)&&!t()&&!r;return e.add(n),{handled:!0,started:a}},release(t){return e.delete(t)},read(){let t=e.has(`KeyD`)||e.has(`ArrowRight`),n=e.has(`KeyA`)||e.has(`ArrowLeft`),r=e.has(`KeyW`)||e.has(`ArrowUp`),i=e.has(`KeyS`)||e.has(`ArrowDown`),a=Number(t)-Number(n),o=Number(r)-Number(i),s=Math.max(1,Math.hypot(a,o));return{x:a/s,y:o/s,running:e.has(`ShiftLeft`)||e.has(`ShiftRight`)}},clear(){e.clear()}}}function yg(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))throw TypeError(`Pointer coordinates must be finite.`);let n=0,r=!1,i=0,a=0;return{get moved(){return n},get dragging(){return r},update(o,s){if(!Number.isFinite(o)||!Number.isFinite(s))return{x:i,y:a};let c=o-e,l=s-t,u=Math.hypot(c,l);n=Math.max(n,u),r||=u>=gg;let d=Math.min(1,Math.max(0,(u-gg)/57));return i=d>0?c/u*d:0,a=d>0?l/u*d:0,{x:i,y:a}},canTap(e=0){return!r&&Number.isFinite(e)&&e>=0&&e<=_g}}}var bg=.005,xg=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function Sg(){let e=new q,t=new q,n=new q,r=0,i=0;return{direction:e,get speed(){return i},reset(){r=i=0,e.set(0,0,0)},stop(){r=i=0},transport(t){e.applyQuaternion(t)},accept(t,n){e.copy(t),i=n},advance({input:a,normal:o,heading:s,targetSpeed:c,delta:l}){let u=Number.isFinite(l)?Math.max(0,Math.min(.25,l)):0;if(u===0)return i;let d=Number.isFinite(c)?Math.max(0,c):0;t.copy(a).addScaledVector(o,-a.dot(o));let f=d>0&&t.lengthSq()>1e-10;if(f){t.normalize();let a=Math.max(-1,Math.min(1,s.dot(t))),c=n.crossVectors(s,t).dot(o),l=a<0&&Math.abs(c)<1e-10?Math.PI:Math.atan2(c,a);s.applyAxisAngle(o,l*(1-Math.exp(-26*u))).normalize(),r=xg(r,d,d>r?18:26,u);let f=Math.max(0,s.dot(t));i=r*f*f,e.copy(s)}else i=xg(i,0,26,u),r=i;return i<bg&&(i=0),!f&&i===0&&(r=0),i}}}var{clamp:Cg,damp:wg,lerp:Tg}=G,Eg=new q(0,1,0),Dg=new q(1,0,0),Og=new q,kg=yd(-22,-8),Ag=new J().makeRotationZ(-.19),jg=yd(10,-7),Mg=yd(-8.6,-17.6),Ng=zh,Pg=6.3,Fg=2.35,Ig=Math.cos(1.3/18),Lg=Math.cos(.04/18);function Rg(e,t){let n=Math.abs(e.y)>.99?Dg:Eg;return t.copy(n).addScaledVector(e,-n.dot(e)).normalize()}function zg({canvas:e,onFrame:t,onReviewFrame:n,onInteract:r,onFerryArrival:i,onError:a}){let o=()=>{},s={setMode:o,setPosition:o,setJoystick:o,resetView:o,setTarget:o,setFlags:o,showArrival:o,startFerry:()=>!1,setGuidedWalk:()=>!1,acceptLetter:()=>Promise.resolve(!1),skipPerformance:o,setDialoguePage:o,setConversation:o,setOutfit:o,emote:o,jump:o,triggerDevice:o},c,l,u,d=new Mn;try{c=new vd({canvas:e,alpha:!0,antialias:!0}),c.info.autoReset=!1,c.shadowMap.enabled=!0,c.shadowMap.type=1,l=Th(d),u=pg(c)}catch(e){return c?.dispose(),a?.(e),s}let f=l.canWalk??(()=>!0),p=l.groundRadius??l.surfaceRadius,m=e=>Math.max(l.surfaceRadius(e)+Qd,p(e)),h=new Es(20,1,nf,320),g=ng(d,{radius:rf,minDistance:af}),_=Yh(),v=ng(d,{radius:rf,minDistance:nf,minThickness:.015,minFaceSize:.03,minLength:.25,ignoreInside:!1}),y=eg(v),b=new q,x=ef,S=$d;function C(e,t=x){return f(e)?(b.copy(e).multiplyScalar(m(e)),g.canOccupy(b,e,{radius:t,height:S})):!1}let w=qd(e=>C(e,tf)),T=new q,E=qd(e=>C(e,.095)&&v.canOccupy(T.copy(e).multiplyScalar(p(e)),e,{radius:.1595918367346939,height:.7459183673469388})),D=new J,O=new Tt,k=new Tt,A=new q,j=new q,M=new q,N=new q,P=new q,F=new q,I=Mg.clone(),ee=new q,L=Rg(I,new q),te=L.clone(),ne=L.clone(),R=L.clone(),re=new q,ie=new q,z=new q,ae=new q,oe=new q,se=new q,ce=new K,le=new K,ue=vg(),de=Sg(),fe=new Ys,pe=new K,me=matchMedia(`(prefers-reduced-motion: reduce)`),he=Ap(),ge=he({coat:0xf0bd58,hat:0xc94c43,pants:2648934,skin:0xdda57b,accessory:`mail`,scale:Jd});d.add(ge.root),x=ge.dimensions.world.halfWidth*.64,S=ge.dimensions.world.height*.94;let _e=(ge.dimensions.authored.thigh+ge.dimensions.authored.shin)*ge.dimensions.scale,ve=Md({surfaceRadius:l.surfaceRadius,queryGround:e=>l.sampleGround(e)}),ye=jd({legReach:_e,maxAnchorDistance:_e*.66,resolveSupport:ve.resolve,maxPelvisDrop:.035*ge.dimensions.scale,maxPelvisRise:.035*ge.dimensions.scale}),be=n?Nd(d):null,xe=Lf(),Se=new q,Ce=0,we=null,Te=new q,Ee=new q,De=new q,Oe=[...bd,...Ed,...Sd].map((e,t)=>{let n=yd(e.lon,e.lat),r=e.type===`ferry`?yd(e.lon,e.lat+(e.bank===`island`?-3.2:3.2)):n,i=w.nearestWalkable(r,3.5)??n;if(!e.person)return{...e,radial:n,walkRadial:i};let a=new q().crossVectors(Eg,n).normalize(),o=bd.includes(e)?uf:0,s=n.clone().multiplyScalar(Math.cos(o)).addScaledVector(a,Math.sin(o));s.copy(E.nearestWalkable(s,3)??w.nearestWalkable(s,3)??s);let c=he({...jp[t%jp.length],scale:.89*Yd}),l=Rg(s,new q).negate();return d.add(c.root),{...e,radial:n,walkRadial:s,residentRadial:s,actor:c,actorForward:l}}),ke=Oe.filter(e=>e.actor);for(let e of ke)e.actor.root.userData.residentId=e.id;let B={};for(let e of[`pier`,`tram`]){let t=ke.find(t=>t.id===e),n=new q().crossVectors(t.residentRadial,t.actorForward).normalize(),r=.56/18,i=t.residentRadial.clone().multiplyScalar(Math.cos(r)).addScaledVector(n,Math.sin(r)),a=w.nearestWalkable(i,.8)??i;B[e]={normal:E.nearestWalkable(a,.8)??a,forward:t.actorForward.clone()}}let Ae=Rh(d,{groundRadius:p,anchors:B});for(let e of Ae.items)Oe.push({id:e.id,name:e.label,radial:e.normal,walkRadial:e.normal,focus:e.focus,device:e});let je=rg(v,ig(Ae.items));y=eg(je);let Me=fg(g,{soloObstacles:v,dialogueObstacles:je}),V=new Map(Ae.items.map(e=>[e.id,fg(g,{soloObstacles:v,dialogueObstacles:rg(v,ig(Ae.items,e.id))})])),Ne=new q,Pe=pp(d,{hero:ge,zhou:ke.find(e=>e.id===`pier`).actor,performance:xe}),Fe=Pf({scene:d,makeCharacter:he,groundRadius:p,querySurface:e=>l.sampleGround(e),canWalk:e=>C(e,.105),radius:18,protectedZones:[...ke.map(e=>({normal:e.residentRadial,radius:.46})),...Ae.items.map(e=>({normal:e.normal,radius:.44}))]}),Ie=[...ke.map(e=>e.actor.root),...Ae.items.map(e=>e.root)],Le=new Cn,Re=new Qi(.175,.4,3);Re.rotateX(Math.PI/2);let ze=new Vr({color:0xf7ba63});for(let e=0;e<7;e+=1)Le.add(new X(Re,ze));d.add(Le);let Be=e.getBoundingClientRect(),Ve=`intro`,He=!0,Ue=Ng,We=1,Ge=1,Ke=4.2*Yd,qe=0,Je=-1/0,H=0,U=0,Ye=null,Xe=0,Ze=null,Qe=0,$e=null,et=0,tt,nt={shot:`game`,ink:!0,debug:!1,rate:1,crowd:6},rt=e=>{n&&(nt={...nt,...e},u.setEnabled(nt.ink),be?.setVisible(nt.debug))},W=Of({scale:ge.dimensions.scale,walkSpeed:sf,runSpeed:cf,gait:ge.dimensions.gait}),it=null,at=null,ot=!1,st=null,ct=-1/0,lt=[],ut={},dt=!1,ft=0,pt=null,mt=0,ht=null,gt=0,_t=0,vt=null;D.lookAt(kg,Og,Eg).multiply(Ag),h.quaternion.setFromRotationMatrix(D);function yt(){Be=e.getBoundingClientRect(),c.setPixelRatio(n?1:Math.min(devicePixelRatio||1,Be.width<760?1.45:1.75)),c.setSize(Math.max(1,Be.width),Math.max(1,Be.height),!1),u.setSize()}function bt(e,t,n,r=0){e.position.copy(t).multiplyScalar(p(t)+r),ae.crossVectors(t,n).normalize(),D.makeBasis(ae,t,n),e.quaternion.setFromRotationMatrix(D)}function xt(){if(!it)return;let t=it.id;it=null,le.set(0,0),e.hasPointerCapture(t)&&e.releasePointerCapture(t)}function St(){ue.clear(),de.reset(),le.set(0,0),dt=!1,xt()}function Ct(e){Ve!==e&&(e===`intro`&&Ze&&wt(Ze.voyage.departure.toArray()),Ve=e,e!==`paused`&&(He=e===`intro`),e!==`play`&&(Ye=null),St())}function wt(e){Array.isArray(e)&&e.length===3&&e.every(Number.isFinite)&&(se.fromArray(e),se.lengthSq()<.01||(ye.reset(),xe.cancel(),_.reset(),qe=0,Ze=null,pt=null,mt=0,dt=!1,st=null,se.normalize(),I.copy(E.nearestWalkable(se,5)??w.nearestWalkable(se,5)??se),L.crossVectors(Eg,I).normalize(),L.lengthSq()<.01&&Rg(I,L),R.copy(L),te.copy(L),ne.copy(L),gt=_t=0,de.reset(),W.reset(),ot=!0,At()))}function Et(){ne.copy(mt>.01||H<.995?L:te)}function Dt(e,t){Ve===`play`&&!Ze&&Number.isFinite(e)&&Number.isFinite(t)&&(le.lengthSq()===0&&(e||t)&&!ue.active&&Et(),le.set(e,t).clampLength(0,1),le.lengthSq()>0&&(Ye=null,dt=!1))}function Ot(){Ye=null,L.copy(R),Ue=Ng,We=1,qe=0,Je=et}function kt(e){let t=Oe.find(t=>t.id===e)??null;at!==t&&(dt=!1),at=t,At()}function At(){ot&&at&&(re.copy(at.walkRadial).addScaledVector(I,-I.dot(at.walkRadial)),re.lengthSq()>1e-6&&(L.copy(re).normalize(),R.copy(L),te.copy(L)),ot=!1)}function jt(e){return dt=!!(e&&at&&Ve===`play`&&!Ze),ft=0,Ye=null,dt}function Mt(e){ut={...ut,...e},Ae.setState(ut.deviceProgress),xe.sync({run:ut.storyRun,completed:ut.completed,accepted:ut.questStep>0||[`active`,`ready`,`complete`].includes(ut.deviceProgress?.pier?.phase)})}function Nt(e){let t=pt?.id;pt=e===`hero`?{id:`hero`}:Oe.find(t=>t.id===e&&(t.actor||t.device))??null,pt?.id!==t&&(Ce=0,t===`pier`&&xe.cancel(),pt?.id===`pier`&&ut.questStep===0&&xe.begin()),pt&&St()}function Pt(e,t){e===`pier`&&xe.setPage(t)}function Ft(){return xe.accept()}function It(){return xe.skip()}function Lt(e,t){Ae.trigger(e,t),e===`pier`&&[`tune`,`receive`].includes(t)}function Rt(e){ge.setOutfit?.(e)}function zt(e=`👋`){vt={symbol:String(e).slice(0,8),started:et}}function Bt(){Ve!==`play`||Ze||pt||gt>.005||(_t=4.4*Yd)}function Vt(e){pe.set((e.clientX-Be.left)/Be.width*2-1,1-(e.clientY-Be.top)/Be.height*2),fe.setFromCamera(pe,h);let t=fe.intersectObjects(Ie,!0);for(let e of t){let t=e.object,n=!0;for(;t&&!t.userData.residentId&&!t.userData.deviceId;)n&&=t.visible,t=t.parent;if(!n||!t?.visible)continue;let i=Oe.find(e=>e.id===(t.userData.residentId??t.userData.deviceId));if(v.constrainSightline(h.position,fe.ray.direction,e.distance)>=e.distance-.025&&i&&Math.acos(Cg(I.dot(i.residentRadial??i.radial),-1,1))*18<=1.05){r?.(i.id);return}break}Bt()}function Ht(){He||Ze||!ut.beaconLit||(St(),Ye=et,Xe+=1)}function Ut(e){if(Ve!==`play`||Ze||Ye!==null)return!1;let t=xd.find(({id:t})=>t===e),n=xd.find(({id:t})=>t!==e);if(!t||!n)return!1;let r=Oe.find(({id:t})=>t===e);if(Math.acos(Cg(I.dot(r.walkRadial),-1,1))*18>Fg)return!1;let i=Oe.find(({id:e})=>e===n.id);return Ze={voyage:Vp(t,n,I,p,{fromLand:r.walkRadial,toLand:i.walkRadial}),fromId:e,toId:n.id,progress:0},St(),!0}window.addEventListener(`resize`,yt),window.addEventListener(`blur`,()=>{St(),tt=void 0}),document.addEventListener(`visibilitychange`,()=>{tt=void 0,document.hidden&&St()}),window.addEventListener(`keydown`,t=>{if(Ve!==`play`||t.ctrlKey||t.altKey||t.metaKey)return;let n=t.target;if(n instanceof HTMLElement&&(n.isContentEditable||n.matches(`input, textarea, select`)))return;let i=t.code;if(Ze||i!==`ShiftLeft`&&i!==`ShiftRight`||ue.press(i),mg.has(i)){if(t.preventDefault(),Ze)return;Ye=null,dt=!1,ue.press(i,{pointerActive:!(!it||it.orbit)||le.lengthSq()>0}).started&&Et(),n!==e&&e.focus({preventScroll:!0})}let a=i===`Space`&&n instanceof HTMLElement&&n.closest(`button, a, [role="button"]`);if(i===`Space`&&!a&&(t.preventDefault(),t.repeat||Bt()),i===`KeyE`){if(t.preventDefault(),Ze)return;Ye===null?t.repeat||r?.():Ye=null}}),window.addEventListener(`keyup`,e=>{ue.release(e.code)}),e.addEventListener(`pointerdown`,t=>{if(Ve!==`play`||it||![0,2].includes(t.button))return;Ye=null,t.preventDefault(),e.focus({preventScroll:!0});let n=t.button===2;!n&&!ue.active&&le.lengthSq()===0&&Et(),n&&(L.copy(te),qe=0,Je=et),it={id:t.pointerId,x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,started:t.timeStamp,gesture:yg(t.clientX,t.clientY),orbit:n},e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(Ve===`play`&&it?.id===e.pointerId){if(it.orbit)L.applyAxisAngle(I,(e.clientX-it.x)*.005),Ue=Cg(Ue+(e.clientY-it.y)*.004,Bh,Vh),Je=et;else{dt=!1;let t=it.gesture.update(e.clientX,e.clientY);le.set(t.x,t.y)}it.x=e.clientX,it.y=e.clientY}});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{if(it?.id!==e.pointerId)return;t===`pointerup`&&!it.orbit&&it.gesture.update(e.clientX,e.clientY);let n=t===`pointerup`&&!it.orbit&&it.gesture.canTap(e.timeStamp-it.started);xt(),n&&Vt(e)});e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{if(Ve!==`play`)return;Ye=null,e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?Be.height:1;We=Cg(We*Math.exp(-e.deltaY*t*.0012),.72,1.32)},{passive:!1}),e.addEventListener(`webglcontextlost`,()=>{c.setAnimationLoop(null),Ct(`paused`),a?.(Error(`The WebGL context was lost.`))});function Wt(e,t,n){if(O.setFromUnitVectors(I,e),I.copy(e),L.applyQuaternion(O).normalize(),te.applyQuaternion(O).normalize(),ne.applyQuaternion(O).normalize(),R.applyQuaternion(O),de.transport(O),t){let e=Math.atan2(se.crossVectors(R,t).dot(I),R.dot(t));R.applyAxisAngle(I,e*(1-Math.exp(-16*n))).normalize()}}function Gt(e,t,n,r){z.copy(e).normalize();let i=t*n/18,a=Math.cos(i),o=Math.sin(i);return ee.copy(I).multiplyScalar(a).addScaledVector(z,o).normalize(),!C(ee)&&!r||gt>.01&&(b.copy(ee).multiplyScalar(m(ee)+gt),!g.canOccupy(b,ee,{radius:x,height:S}))?!1:(re.copy(z).multiplyScalar(a).addScaledVector(I,-o),Wt(ee,null,n),de.accept(re,t),!0)}function Kt(e){let t=ue.read();if(ce.set(t.x+le.x,t.y-le.y).clampLength(0,1),dt&&at){if(Math.acos(Cg(I.dot(at.walkRadial),-1,1))*18<.5)return de.stop(),dt=!1,0;if(at===st&&lt.length||(lt=w.findRoute(I,at.walkRadial),st=at,ie.copy(I)),!lt.length)return dt=!1,de.stop(),0;for(;lt.length>1&&I.distanceTo(lt[0])*18<.04;)lt.shift();re.copy(lt[0]).addScaledVector(I,-I.dot(lt[0])).normalize(),ae.crossVectors(ne,I).normalize(),ce.set(re.dot(ae),re.dot(ne)).normalize()}let n=ce.length()*(t.running&&!dt?cf:sf);ae.crossVectors(ne,I).normalize(),z.copy(ne).multiplyScalar(ce.y).addScaledVector(ae,ce.x);let r=de.advance({input:z,normal:I,heading:R,targetSpeed:n,delta:e});if(dt&&e>0&&(r=Math.min(r,Math.acos(Cg(I.dot(lt[0]),-1,1))*18/e)),r<.005)return 0;let i=!f(I);if(Gt(de.direction,r,e,i))return ft=0,r;dt&&(ft+=e,ft>1.2&&(dt=!1)),at&&et-ct>=.13&&(st=null,ct=et);let a=de.direction.dot(ae),o=de.direction.dot(ne);if(Math.abs(a)>1e-6&&Math.abs(o)>1e-6){for(let t of Df(a,o,r))if(z.copy(ne).multiplyScalar(t.y).addScaledVector(ae,t.x),Gt(z,t.speed,e,!1))return t.speed}return de.stop(),0}function qt(e,t){let n=0,r=0;if(Ze){let{voyage:i}=Ze,a=Ve===`play`?e:0;Ze.progress=i.advance(a,t);let{rider:o}=i;Wt(o.normal,o.heading,a),n=Ve===`play`?o.speed:0,r=o.lift,Ze.progress>=1&&(I.copy(i.landing),$e={fromId:Ze.fromId,toId:Ze.toId,position:I.toArray()},Ze=null)}else if(Ve===`play`){if(n=Kt(e),_t!==0||gt>0){let t=Math.max(0,gt+_t*e-6*Yd*e*e);b.copy(I).multiplyScalar(m(I)+t),g.canOccupy(b,I,{radius:x,height:S})?gt=t:_t>0&&(_t=0),_t-=12*Yd*e,gt<=0&&(gt=_t=0)}r+=gt}let i=xe.snapshot.pending,a=!0;if(pt?.actor||pt?.device){let t=pt.residentRadial??pt.radial;pt.device?.contact&&(pt.device.root.updateMatrixWorld(!0),pt.device.contact.getWorldPosition(Te),De.set(0,0,1).applyQuaternion(pt.device.root.quaternion),Ee.copy(Te).addScaledVector(De,.12).normalize(),t=Ee);let r=Math.acos(Cg(I.dot(t),-1,1))*18;re.copy(t).addScaledVector(I,-I.dot(t)).normalize();let o=pt.device?Te.clone().normalize().addScaledVector(I,-Te.clone().normalize().dot(I)).normalize():re,s=Math.atan2(se.crossVectors(R,o).dot(I),R.dot(o));R.applyAxisAngle(I,Cg(s,-2.6*e,2.6*e)).normalize();let c=pt.device?.contact?.008:.32;if((i||pt.device)&&r>c+.015){a=!1;let t=Math.min(.55,(r-c)/Math.max(e,.001));n=Gt(re,t,e)?t:0,Ce=n>0?0:Ce+e,Ce>3&&i&&xe.cancel()}}xe.update(e,a);let o=Se.lengthSq()?Se.angleTo(R)/Math.max(e,.001):0;Se.copy(R),bt(ge.root,I,R,r),ge.setExpression({time:et,lookYaw:0,lookPitch:0,read:0,smile:.12}),ge.setPerformance({kind:pt?`listen`:`idle`,time:et,weight:1});for(let[t,n]of ke.entries()){let r=n.residentRadial,i=Math.acos(Cg(r.dot(I),-1,1))*18,a=pt?.id===n.id||i<1.7;if(a){let t=re.copy(I).addScaledVector(r,-I.dot(r));t.lengthSq()>1e-7&&n.actorForward.lerp(t.normalize(),1-Math.exp(-2.8*e)).normalize()}bt(n.actor.root,r,n.actorForward),n.actor.setExpression({time:et+t*.73,lookPitch:0,lookYaw:a?0:Math.sin(et*.27+t)*.12,read:0,smile:a?.2:0}),n.actor.setPerformance({kind:a?`listen`:`idle`,time:et+t,weight:1})}if(Pe.prepare(et,a),pt?.device&&a){pt.device.root.updateMatrixWorld(!0);let e=pt.device.contact.getWorldPosition(new q);ge.setPerformance({kind:`operate`,time:et,weight:1,handTargets:{right:e}})}ve.update(Ze?.voyage);let s=ve.active?0:o,c=Ve===`play`||n>0||!!pt&&s>.45,l=W.advance(n,e,{active:c,grounded:gt<=.005,reducedMotion:t,angularSpeed:s,interacting:!!pt&&n<.01});ge.pose(l,0,0,{phase:W.phase,strength:W.strength*(t?.28/.59:1),run:W.run}),ge.root.updateMatrixWorld(!0);let u=ye.update({feet:ge.getFootContacts(),normal:I,heading:R,phase:W.phase,strength:W.strength,run:W.run,speed:n,delta:e,angularSpeed:s,grounded:gt<=.005,active:c,interacting:!!pt&&n<.01,querySurface:ve.query,canReach:ge.canReachFootTarget});ge.applyFootSupport(pt?{...u,pelvisOffset:0}:u),ye.measure(ge.getFootContacts()),we=pt?.device&&a?ge.handAnchors.right.getWorldPosition(new q).distanceTo(pt.device.contact.getWorldPosition(new q)):null,nt.debug&&be?.update(ye.snapshot());for(let[e,n]of ke.entries())n.actor.pose(0,t?0:Math.sin(et*1.3+e*1.7)*.025);Pe.update()}function Jt(e,t){let n=t?1:1-Math.exp(-12*e);H=t?Number(!He):wg(H,Number(!He),6.3,e),Ge=wg(Ge,We,14,e);let r=Ye===null?0:et-Ye;r>=Pg&&(Ye=null);let i=Ye!==null;if(U=t?Number(i):wg(U,Number(i),5.6,e),Qe=t?Number(!!Ze):wg(Qe,Number(!!Ze),4.4,e),_.update({position:ge.root.position,normal:I,focus:M,rotation:h.quaternion,enabled:Ve===`play`&&!He&&!i&&!pt&&!Ze&&H>.995&&U<.005&&mt<.005&&Qe<.005}),Ve===`play`&&!He&&!i&&!it?.orbit&&et-Je>1.2&&(dt||Ze||!t)){let t=Cg(Math.atan2(se.crossVectors(L,R).dot(I),L.dot(R))*(1-Math.exp(-2.4*e)),-.65*e,.65*e);L.applyAxisAngle(I,t).normalize()}let a=Math.max(.1,Be.width/Math.max(1,Be.height)),o=Tg(Ue,Math.max(Ue,of),Qe),s=y.solve({position:ge.root.position,normal:I,forward:L,aspect:a,zoom:Ge,elevation:o,ferry:Qe,preferredYaw:qe,delta:e,immediate:t,manualOrbit:!!it?.orbit||et-Je<1.2});qe=s.yaw;let c=s.distance;Ke=c<Ke||t?c:wg(Ke,c,3.5,e),s.clear&&(Ke=Cg(Ke,s.minDistance,c)),s.eye.copy(s.focus).addScaledVector(s.back,Ke);let l;if(He)A.copy(kg).applyAxisAngle(Eg,t?0:Math.sin(et*.19)*.045),D.lookAt(A,Og,Eg).multiply(Ag),N.set(0,0,0),l=20;else if(i){let e=t?0:Tg(.11,-.11,r/Pg);A.copy(jg).applyAxisAngle(Eg,e),D.lookAt(A,Og,Eg),N.set(0,0,0),l=24}else D.lookAt(s.eye,s.focus,I),N.copy(s.focus),l=s.fov;k.setFromRotationMatrix(D),h.quaternion.slerp(k,n),M.lerp(N,n),j.set(0,0,1).applyQuaternion(h.quaternion);let u=Cg((Be.width-680)/400,0,1)*Cg((a-.92)/.48,0,1),d=Math.max(49,48/a),f=Math.max(48,44/a),m=d/(2*Math.tan(G.degToRad(10))),g=f/(2*Math.tan(G.degToRad(12))),b=Tg(m,Tg(Ke,g,U),H);P.copy(M).addScaledVector(j,b),se.copy(P).normalize();let x=p(se)+.14;if(P.length()<x&&P.copy(se).multiplyScalar(x),h.position.copy(P),H>.995&&U<.005){F.subVectors(h.position,s.focus);let e=F.length();F.normalize();let t=v.constrainDistance(s.focus,F,e);s.clear&&(t<s.minDistance||!y.isBodyVisible(h.position,ge.root.position,I))?(h.position.copy(s.eye),h.quaternion.copy(s.rotation),M.copy(s.focus)):t<e&&h.position.copy(s.focus).addScaledVector(F,t)}if(mt=t?Number(!!pt):wg(mt,Number(!!pt),7,e),pt){let e=pt.device;e&&Ne.set(0,0,1).applyQuaternion(e.root.quaternion),ht=(e?V.get(e.id):Me).sample({hero:ge.root.position,other:pt.actor?.root.position??e?.root.position,normal:I,heading:R,aspect:a,preferredFacing:e?Ne:null})}ht&&mt>.001&&(h.position.lerp(ht.eye,mt),h.quaternion.slerp(ht.rotation,mt),l=Tg(l,ht.fov,mt)),h.fov=t?l:wg(h.fov,l,6.3,e),h.aspect=a;let S=Be.width*.11*u*H*(1-U)*(1-mt),C=Wh({wide:u,zoom:Math.max(Ge,4.2*Yd/Math.max(Ke,nf)),ferry:Qe})*H*(1-U)*(1-mt),w=pt?.device&&Be.width>600?Be.width*.12*mt:0;h.setViewOffset(Be.width,Be.height,S+w,Be.height*(C+.1*mt),Be.width,Be.height),h.updateProjectionMatrix(),h.updateMatrixWorld(),te.set(0,0,-1).applyQuaternion(h.quaternion),te.addScaledVector(I,-te.dot(I)),te.lengthSq()<1e-8?te.copy(L):te.normalize()}function Yt(){let e=null,t=0;if(Le.visible=Ve===`play`&&!Ze&&Ye===null&&!!at&&ut.trail!==!1,at&&!Ze){let n=Cg(I.dot(at.walkRadial),-1,1);if(e=Math.acos(n)*18,!Le.visible&&!dt)return{distance:e,bearing:t};if((at!==st||!dt&&ie.dot(I)<Ig||lt.length>1&&lt[0].dot(I)>Lg)&&(lt=w.findRoute(I,at.walkRadial),ie.copy(I),st=at),!lt.length)return Le.visible=!1,{distance:e,bearing:t};let r=Rd(I,lt[0]);if(re.copy(r.angle>1e-5?r.direction:te),ae.crossVectors(te,I).normalize(),t=Math.atan2(re.dot(ae),re.dot(te)),Le.visible){let e=r,t=0,n=0,i=!0;for(let[r,a]of Le.children.entries()){let o=(1.85+r*1.42)/18;for(;o>n+e.angle&&t<lt.length-1;)n+=e.angle,e=Rd(lt[t],lt[t+1]),t+=1;let s=t===lt.length-1;a.visible=i&&(!s||o<n+e.angle-.03662131519274377),a.visible&&(zd(e,o-n,se,z),i=C(se),a.visible=i,i&&bt(a,se,z,.12))}}}return{distance:e,bearing:t}}function Xt(){return Oe.map(e=>{let{id:t,radial:n}=e,r=e.residentRadial??n;e.focus?se.copy(e.focus):se.copy(r).multiplyScalar(p(r)+2.4*Yd);let i=Kh(h.position,se,18.08);return oe.copy(se).project(h),{id:t,x:Be.left+(oe.x+1)*Be.width*.5,y:Be.top+(1-oe.y)*Be.height*.5,visible:i&&oe.z>=-1&&oe.z<=1&&Math.abs(oe.x)<1.02&&Math.abs(oe.y)<1.02,distance:Math.acos(Cg(I.dot(e.residentRadial??e.walkRadial),-1,1))*18}})}function Zt(){return se.copy(ge.root.position).addScaledVector(I,2.35*Yd),oe.copy(se).project(h),{x:Be.left+(oe.x+1)*Be.width*.5,y:Be.top+(1-oe.y)*Be.height*.5,visible:oe.z>-1&&oe.z<1&&Math.abs(oe.x)<1&&Math.abs(oe.y)<1}}return yt(),c.setAnimationLoop(r=>{let o=Ef(tt===void 0?0:(r-tt)/1e3*(n?nt.rate:1)),s=o.elapsed;tt=r,et+=s;try{let r=me.matches||ut.motion===!1;for(let e=0;e<Math.max(1,o.steps);e++)qt(o.stepDelta,r);if(Ae.update(s,{motion:!r}),Fe.update(s,{playerNormal:I,camera:h,active:Ve===`play`,motion:!r,count:n?nt.crowd:6,portrait:pt?.id===`hero`}),Jt(s,r),n&&nt.shot!==`game`){let e=R.clone(),t=new q().crossVectors(I,e).normalize(),n=nt.shot===`feet`,r=ge.root.position.clone().addScaledVector(I,n?.12:.36),i=nt.shot===`side`||n?t:e.multiplyScalar(nt.shot===`back`?-1:1);nt.shot===`back`&&i.addScaledVector(t,.55).normalize(),h.position.copy(r).addScaledVector(i,n?.62:1.34).addScaledVector(I,.055),h.up.copy(I),h.lookAt(r),h.fov=40,h.clearViewOffset(),h.updateProjectionMatrix()}let a=Yt();if(l.animate(et,{...ut,motion:!r,ferryArrival:Xe,ferryRide:Ze?.voyage.boat??null,actorPosition:ge.root.position,actorNormal:I,playing:Ve===`play`}),c.info.reset(),u.render(d,h),vt&&et-vt.started>2.8&&(vt=null),t?.({delta:s,position:(Ze?.voyage.departure??I).toArray(),waypoints:Xt(),arrival:Ye!==null,guidedWalk:dt,heroScreen:Zt(),emote:vt?{symbol:vt.symbol,progress:(et-vt.started)/2.8}:null,pointerControl:it&&!it.orbit&&it.gesture.dragging?{x:it.startX,y:it.startY,dx:le.x*42,dy:le.y*42}:null,ferry:Ze?{fromId:Ze.fromId,toId:Ze.toId,progress:Ze.progress}:null,...a}),n?.({position:I.toArray(),heading:R.toArray(),worldTime:et,mode:Ve,viewport:{width:Be.width,height:Be.height,deviceDpr:devicePixelRatio,renderDpr:c.getPixelRatio(),drawingWidth:e.width,drawingHeight:e.height},camera:{eye:h.position.toArray(),quaternion:h.quaternion.toArray(),fov:h.fov,aspect:h.aspect,near:h.near,view:h.view},reducedMotion:r,footSupport:ye.snapshot(),performance:{...Pe.snapshot(),deviceContactError:we},crowd:Fe.snapshot(),animationState:W.state,animation:{state:W.state,phase:W.phase,strength:W.strength},render:{calls:c.info.render.calls,triangles:c.info.render.triangles}}),$e){let e=$e;$e=null,i?.(e)}}catch(e){c.setAnimationLoop(null),Ct(`paused`),a?.(e)}}),{setMode:Ct,setPosition:wt,setJoystick:Dt,resetView:Ot,setTarget:kt,setFlags:Mt,showArrival:Ht,startFerry:Ut,setGuidedWalk:jt,setConversation:Nt,setOutfit:Rt,emote:zt,jump:Bt,triggerDevice:Lt,setReview:rt,setDialoguePage:Pt,acceptLetter:Ft,skipPerformance:It}}function Bg(){let e=[[48,52,55,59],[45,48,52,55],[41,45,48,52],[43,47,50,55]],t=[7,2,4,0,9,4,2,7],n,r,i,a=!1,o=!1,s=0,c=0,l=0,u=new Set,d=e=>440*2**((e-69)/12);function f(){if(o)return null;if(!n){let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;n=new e,r=n.createGain(),r.gain.value=0,r.connect(n.destination)}return n}function p(e,t,i,a,o=`sine`){let s=n.createOscillator(),c=n.createGain();s.type=o,s.frequency.value=d(e),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+.18),c.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(c).connect(r),u.add(s),s.onended=()=>{u.delete(s),s.disconnect(),c.disconnect()},s.start(t),s.stop(t+i+.03)}function m(){if(!(!a||o||document.hidden||n.state!==`running`)){for(;l<n.currentTime+.45;){let n=e[Math.floor(c/4)%e.length];if(c%4==0)for(let e of n)p(e,l,7.7,.025);c%2==1&&p(60+t[Math.floor(c/2)%t.length],l,2.4,.035,`triangle`),l+=2,c+=1}i=setTimeout(m,200)}}function h(){if(s+=1,clearTimeout(i),i=null,n){r.gain.cancelScheduledValues(n.currentTime),r.gain.setValueAtTime(0,n.currentTime);for(let e of u)try{e.stop()}catch{}u.clear(),n.state!==`closed`&&n.suspend().catch(()=>{})}}function g(e){if(a=!!e,h(),!(!a||o||document.hidden))try{if(!f())return;let e=s;n.resume().then(()=>{e!==s||!a||o||document.hidden||(r.gain.setValueAtTime(.32,n.currentTime),l=n.currentTime+.08,m())}).catch(()=>{})}catch{}}let _=()=>document.hidden?h():g(a);document.addEventListener(`visibilitychange`,_);function v(){h(),o=!0,document.removeEventListener(`visibilitychange`,_),n&&n.state!==`closed`&&n.close().catch(()=>{})}return{getContext:f,setEnabled:g,pause:h,dispose:v}}var Vg=Object.freeze({tune:.8,bellGap:3,bellRest:1}),Hg=Object.freeze([{id:`weather`,label:`天氣台`,noise:`沙沙……海面吹東風，能見度良好。`},{id:`neighbours`,label:`街坊廣播`,noise:`滋……街坊點唱，下首是今晚的晚安曲。`},{id:`ferry`,label:`船務台`,noise:`沙沙……正在接通船務台。`,response:`船務台收到。最後一班渡輪，替你留一個位。`},{id:`tram`,label:`電車台`,noise:`滋滋……電車沿線，一切如常。`},{id:`test`,label:`測試訊號`,noise:`沙沙……嘟……沙沙……`}].map(Object.freeze)),Ug=Object.freeze({pier:0,tram:1}),Wg=(e,t)=>typeof e==`object`&&e&&!Array.isArray(e)&&Object.hasOwn(e,t)?e[t]:void 0,Gg=e=>Number.isSafeInteger(e)&&e>=0&&e<=6,Kg=e=>Number.isInteger(e)&&e>=0&&e<Hg.length,qg=e=>Object.hasOwn(Ug,e);function Jg(e,t,n){let r=Wg(e,`phase`),i=n??([`sealed`,`active`,`ready`].includes(r)?r:r===`complete`?`active`:`sealed`),a=Kg(Wg(e,`channel`))?e.channel:0;return i===`sealed`&&(a=0),t===`pier`&&i===`ready`&&a!==2&&(i=`active`),t===`pier`?{phase:i,channel:a}:{phase:i}}function Yg(e,t){let n=Gg(t)?t:0;return Object.fromEntries(Object.entries(Ug).map(([t,r])=>{let i=Wg(e,t);return[t,Jg(i,t,n>r?`complete`:n<r||!i?`sealed`:void 0)]}))}function Xg(e,t,n){let r=Yg(e,n),i=Yg(t,n),a={sealed:0,active:1,ready:2,complete:3};return Object.fromEntries(Object.keys(Ug).map(e=>[e,a[i[e].phase]>a[r[e].phase]?i[e]:r[e]]))}function Zg(e,t,n){let r=Yg(e,n);return qg(t)&&Gg(n)&&Ug[t]===n&&r[t].phase===`sealed`&&(r[t].phase=`active`),r}function Qg(e,t,n){return qg(e)&&Gg(t)&&Ug[e]===t&&n===`ready`}function $g(e,t,n,r){return typeof e?.run==`string`&&t?.run===e.run&&Gg(t.step)&&t.step<=e.step&&Qg(n,e.step,r)}function e_({id:e,progress:t,assisted:n=!1}={}){if(!qg(e))throw TypeError(`Unknown delivery device`);let r=Jg(t,e,Wg(t,`phase`)===`complete`?`complete`:t?void 0:`sealed`),{phase:i}=r,a=r.channel??0,o=n===!0,s=0,c=0,l=0,u=0,d=i===`ready`?`ready`:`idle`,f=``;function p(){return i===`sealed`?`先和街坊聊聊，再試試這件小機器。`:i===`complete`?`這一站的心意已經送到。`:i===`ready`?e===`pier`?Hg[a].response:`叮、叮——餘音輕輕落下，這就是熟悉的晚安。`:f||(e===`pier`?Hg[a].noise:`輕敲兩下，然後讓餘音自然落下。`)}function m(e=!1){c=0,l=0,u=0,d=e?`retry`:`idle`,f=e?`沒關係，再輕敲兩下，讓餘音慢慢落下。`:``}return Object.freeze({get progress(){return e===`pier`?{phase:i,channel:a}:{phase:i}},get snapshot(){return Object.freeze({id:e,phase:i,channel:e===`pier`?a:null,hits:c,waiting:e===`tram`&&i===`active`&&c===2,status:d,feedback:p(),assisted:o,canConfirm:i===`ready`,tuningProgress:e===`pier`&&a===2?i===`ready`?1:Math.min(1,s/Vg.tune):0,waitProgress:e===`tram`?i===`ready`?1:Math.min(1,u/Vg.bellRest):0})},tune(t){return e!==`pier`||![`active`,`ready`].includes(i)||!Kg(t)||a===t?!1:(a=t,i=`active`,s=0,d=a===2?`tuning`:`noise`,f=``,!0)},strike(){return e!==`tram`||i!==`active`?!1:c===2?(m(!0),!0):(c+=1,c===1?(l=0,d=`first`,f=`叮——再輕輕敲一下。`):(u=0,d=`waiting`,f=`叮、叮——讓餘音自然落下。`),!0)},tick(t,{active:n=!0}={}){return n!==!0||i!==`active`||!Number.isFinite(t)||t<=0?!1:e===`pier`?a===2&&(s=Math.min(Vg.tune,s+t),d=`tuning`,s+1e-9>=Vg.tune&&(i=`ready`,d=`ready`),!0):c===1?(l=Math.min(Vg.bellGap+1,l+t),!o&&l>Vg.bellGap+1e-9&&m(!0),!0):c===2&&(u=Math.min(Vg.bellRest,u+t),u+1e-9>=Vg.bellRest&&(i=`ready`,d=`ready`,f=``),!0)},retry(){return i===`active`&&(e===`tram`?m():(s=0,f=``,d=a===2?`tuning`:`noise`),!0)},setAssisted(t){return o=t===!0,e===`tram`&&i===`active`&&c===1&&!o&&l>Vg.bellGap+1e-9&&m(!0),o}})}function t_({id:e,progress:t,onProgress:n,onEffect:r,onConfirm:i,onExit:a}){let o=e_({id:e,progress:t}),s=document.createElement(`div`);s.className=`device-controls`;let c=document.createElement(`p`);c.className=`device-clue`,c.textContent=e===`pier`?`周伯指了指機旁的小牌：「刻度 2，船務台。」`:`舊車票上畫着兩個短記號，後面留了一小段空白。`;let l=document.createElement(`p`);l.className=`device-status`,l.setAttribute(`role`,`status`),l.setAttribute(`aria-live`,`polite`);let u=document.createElement(`progress`);u.max=1,u.setAttribute(`aria-label`,e===`pier`?`訊號接通`:`車鈴餘音`);let d=document.createElement(`div`);d.className=`device-inputs`;let f=(e,t,n=`quiet`)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.className=n,r.addEventListener(`click`,t),r},p,m,h,g;if(e===`pier`){m=document.createElement(`output`),m.id=`radio-channel`,p=document.createElement(`input`),p.type=`range`,p.min=`0`,p.max=`4`,p.step=`1`,p.setAttribute(`aria-label`,`對講機頻道`),p.setAttribute(`aria-describedby`,`radio-channel`);let e=e=>{o.tune(e)&&(r(`tune`),S())};p.addEventListener(`input`,()=>e(Number(p.value))),d.append(f(`上一格`,()=>e(Math.max(0,o.snapshot.channel-1))),p,f(`下一格`,()=>e(Math.min(4,o.snapshot.channel+1)))),s.append(c,m,d)}else{h=f(`輕敲車鈴`,()=>{o.strike()&&(r(`strike`),S())},`primary device-strike`),g=document.createElement(`div`),g.className=`bell-marks`,g.setAttribute(`aria-hidden`,`true`);let e=document.createElement(`label`);e.className=`device-assist`;let t=document.createElement(`input`);t.type=`checkbox`,t.addEventListener(`change`,()=>{o.setAssisted(t.checked),S()}),e.append(t,document.createTextNode(`慢慢來 · 兩次敲擊之間不限時`)),d.append(h),s.append(c,d,g,e)}s.append(u,l);let _=f(e===`pier`?`把回音帶給周伯`:`把晚安交給阿澄`,()=>{o.snapshot.canConfirm&&i(o.progress)},`primary`),v=f(`重新試試`,()=>{o.retry(),S()}),y=f(`先放下`,a),b=``,x=t.phase;function S(){let e=o.snapshot;if(l.textContent!==e.feedback&&(l.textContent=e.feedback),p){for(let t of d.children)t.disabled=e.canConfirm;p.value=String(e.channel),p.setAttribute(`aria-valuetext`,`${e.channel} · ${Hg[e.channel].label}`),m.textContent=`${e.channel} · ${Hg[e.channel].label}`,u.value=e.tuningProgress}else h.disabled=e.canConfirm,g.textContent=e.canConfirm?`●  ●  —`:`${e.hits>0?`●`:`○`}  ${e.hits>1?`●`:`○`}  ${e.waiting?`…`:``}`,u.value=e.waitProgress;_.disabled=!e.canConfirm,v.hidden=e.canConfirm;let t=JSON.stringify(o.progress);t!==b&&(b=t,n(o.progress)),e.phase===`ready`&&x!==`ready`&&r(`receive`),x=e.phase}return S(),{content:s,actions:[_,v,y],focus(){(p??h).focus({preventScroll:!0})},tick(e,t){o.tick(e,{active:t})&&S()}}}function n_({code:e,repeat:t=!1,active:n=!1,panelOpen:r=!1,kind:i,ferryRide:a=!1,interactiveTarget:o=!1,hasAdvance:s=!1}={}){return t?null:e===`Tab`&&n&&!r&&!a?`journal`:r&&i===`dialogue`&&s&&(e===`KeyE`||!o&&(e===`Enter`||e===`Space`))?`advance`:null}var Q=e=>document.getElementById(e),r_=Q(`stage`),i_=Q(`panel`),a_=Q(`world`),o_=Q(`joystick`),s_=yd(-8.6,-17.6).toArray(),c_=bd.slice(0,2).map((e,t)=>({...e,id:t?`tram-bell`:`pier-radio`,quest:e.id,person:null,name:t?`阿澄的車鈴`:`碼頭對講機`,guide:t?`到阿澄身旁輕敲車鈴兩下，再讓餘音自然落下。`:`轉動周伯身旁的對講機旋鈕，聽聽船務台的回音。`})),l_=[...bd,...Ed,...Sd,...c_],u_=new Set(Ed.map(({id:e})=>e)),d_=new Map(Sd.map(e=>[e.id,e])),f_=new Map(xd.map(e=>[e.id,e])),p_=lf,m_=2,h_=`little-hong-kong:letters:v1`,g_=`little-hong-kong:last-ferry:v1`,$=I_()??F_(),__=!1,v_=!1,y_=null,b_=null,x_=null,S_,C_=0,w_,T_=Bg(),E_,D_=!1,O_=$.position,k_=!1,A_=null,j_=null,M_=``,N_=null,P_=!1;function F_(){return{run:`first-voyage`,step:0,deviceProgress:Yg(null,0),found:[],visited:[],mapVersion:m_,position:s_,started:!1,sound:!1,atmosphere:bm(),outfit:{hair:0,top:0,bottom:0,shoes:0}}}function I_(){let e=F_();try{let t=JSON.parse(localStorage.getItem(h_));if(!t||typeof t!=`object`){let t=JSON.parse(localStorage.getItem(g_));return e.sound=t?.sound===!0,Array.isArray(t?.visited)&&(e.visited=[...new Set(t.visited.filter(e=>d_.has(e)))]),e}if(typeof t.run==`string`&&(e.run=t.run),Number.isInteger(t.step)&&t.step>=0&&t.step<=bd.length&&(e.step=t.step),e.deviceProgress=Yg(t.deviceProgress,e.step),Array.isArray(t.found)&&(e.found=[...new Set(t.found.filter(e=>u_.has(e)))]),Array.isArray(t.visited)&&(e.visited=[...new Set(t.visited.filter(e=>d_.has(e)))]),t.mapVersion===m_&&Array.isArray(t.position)&&t.position.length===3&&t.position.every(Number.isFinite)){let n=Math.hypot(...t.position);n>.9&&n<1.1&&(e.position=t.position.map(e=>e/n))}else if(e.step>0){let t=bd[e.step-1];e.position=yd(t.lon,t.lat).toArray()}e.started=t.started===!0||e.step>0,e.sound=t.sound===!0,e.atmosphere=bm(t.atmosphere);for(let n of[`hair`,`top`,`bottom`,`shoes`]){let r=n===`hair`?3:4;Number.isInteger(t.outfit?.[n])&&(e.outfit[n]=(t.outfit[n]%r+r)%r)}return e}catch{return null}}function L_({report:e=!1,reset:t=!1,soundOnly:n=!1}={}){try{let r=I_()??$;if(n){localStorage.setItem(h_,JSON.stringify({...r,sound:$.sound}));return}if(!t&&r.run!==$.run){e&&R_(`另一個分頁已重新開始。返回出發畫面可載入新的旅程。`);return}let i=$.step,a=y_,o=Math.hypot(...$.position.map((e,t)=>e-O_[t]))>.002;t||($.step=Math.max(r.step,$.step),$.deviceProgress=Xg($.deviceProgress,r.deviceProgress,$.step),$.found=[...new Set([...r.found,...$.found])],$.visited=[...new Set([...r.visited,...$.visited])],$.found.includes(y_)&&(y_=null),$.started||=r.started,$.sound=r.sound),$.deviceProgress=Yg($.deviceProgress,$.step),localStorage.setItem(h_,JSON.stringify({...$,position:o||t?$.position:r.position})),(o||t)&&(O_=$.position),D_=!1,$.step!==i||y_!==a?($.step!==i&&i_.open&&i_.dataset.kind===`device`&&i_.close(),Y_()):q_()}catch{n||(D_=!0),e&&R_(`這個瀏覽器暫時無法保存進度。`)}}function R_(e){Q(`notice`).textContent=e,clearTimeout(w_),w_=setTimeout(()=>{Q(`notice`).textContent=``},3600)}function z_(e){if($.sound)try{let t=T_.getContext();if(!t||document.hidden)return;t.state===`suspended`&&t.resume().catch(()=>{}),e.forEach((e,n)=>{let r=t.createOscillator(),i=t.createGain(),a=t.currentTime+.02+n*.13;r.type=`sine`,r.frequency.value=e,i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.13,a+.021),i.gain.exponentialRampToValueAtTime(1e-4,a+.38),r.connect(i).connect(t.destination),r.start(a),r.stop(a+.39)})}catch{}}var B_=new Map(l_.map(e=>{let t=document.createElement(`span`);return t.className=`marker`+(u_.has(e.id)?` secondary`:``),d_.has(e.id)&&t.classList.add(`landmark`),t.hidden=!0,t.textContent=e.person??e.name,Q(`markers`).append(t),[e.id,t]}));function V_(e,t,n=`quiet`){let r=document.createElement(`button`);return r.type=`button`,r.className=n,r.textContent=e,r.addEventListener(`click`,t),r}function H_(e,t=``){let n=document.createElement(`p`);return n.className=t,n.textContent=e,n}function U_(){let e=bd[$.step],t=c_.find(({quest:t})=>t===e?.id&&[`active`,`ready`].includes($.deviceProgress[t]?.phase));return l_.find(({id:e})=>e===y_)??t??e??null}function W_(e,t){if(!e||!t)return e;let n=t[1]>0&&t[2]>0,r=e.region===`九龍`||e.id===`market`;return r&&t[1]<0?f_.get(`central-pier`)??e:!r&&n&&e.lat<0?f_.get(`tsim-sha-tsui-pier`)??e:e}function G_(e){return`乘天星小輪去`+(e.bank===`island`?`尖沙咀`:`中環`)}function K_(){let e=Q(`board-ferry`);e.hidden=!__||i_.open||!!A_||!x_||x_===b_,e.hidden||(e.textContent=G_(x_))}function q_(){let e=U_(),t=d_.has(e?.id);Q(`start-label`).textContent=v_?`無法載入`:$.started?`繼續`:`開始`,Q(`sound`).setAttribute(`aria-pressed`,String($.sound)),Q(`sound`).title=$.sound?`關閉音樂與音效`:`開啟音樂與音效`,Q(`sound`).setAttribute(`aria-label`,Q(`sound`).title),Q(`progress`).textContent=$.step+` / `+bd.length+` 封`,Q(`quest-kind`).textContent=y_?t?`地標導覽`:`追蹤街坊故事`:e?`目前任務`:`旅程完成`,Q(`quest-title`).textContent=e?.name??`晚安，信已送到`,Q(`quest-guide`).textContent=A_?`乘天星小輪前往`+f_.get(A_.toId).name+`。`:j_&&j_!==e?`先去`+j_.name+`，乘渡輪到對岸。`:t?`跟着光點走，靠近後即可互動。`:y_?`沿光點去找街坊，或在手記切回主線。`:e?.guide??`六封信都已送到。打開郵袋重讀晚安，或繼續探索兩岸。`,Q(`compass`).hidden=!e||!!A_,Q(`follow-route`).hidden=!e||!!A_,Q(`mail-progress`).replaceChildren(...bd.map((e,t)=>{let n=document.createElement(`span`);return n.className=`mail-stamp`+(t<$.step?` delivered`:t===$.step?` current`:``),n.textContent=t<$.step?`✓`:`✉`,n.title=e.name+(t<$.step?` · 已送達`:` · 未送達`),n.setAttribute(`aria-label`,n.title),n}))}function J_(e){let t=Q(`follow-route`);t.setAttribute(`aria-pressed`,String(e)),t.textContent=e?`停下來看看`:`沿郵路走`}function Y_(){if(r_.dataset.view=__?`play`:`intro`,r_.dataset.panel=String(i_.open),Q(`intro`).hidden=__,Q(`hud`).hidden=!__,Q(`home`).title=__?`返回出發畫面`:`香港小星球`,Q(`interact`).hidden=!b_||!__||i_.open||!!A_,K_(),o_.hidden=!0,!__||i_.open){J_(!1);for(let e of B_.values())e.hidden=!0}E_?.setMode(i_.open?`paused`:__?`play`:`intro`),j_=W_(U_(),S_?.position??$.position),E_?.setTarget(j_?.id??null),E_?.setFlags({storyRun:$.run,questStep:$.step,completed:bd.slice(0,$.step).map(({id:e})=>e),deviceProgress:$.deviceProgress,beaconLit:$.step===bd.length,awaitingArrival:k_,trail:!1,atmosphere:$.atmosphere}),q_()}function X_(e,t,n,r,{focusClose:i=!1,kind:a=`menu`,conversationId:o=null}={}){A_||(a!==`device`&&(N_=null),i_.dataset.kind=a,i_.dataset.speaker=o===`hero`?`hero`:`neighbour`,E_?.setConversation?.(o),Q(`panel-kicker`).textContent=e,Q(`panel-title`).textContent=t,Q(`panel-content`).replaceChildren(...n),Q(`panel-actions`).replaceChildren(...r),i_.open||i_.showModal(),i_.scrollTop=0,i_.querySelector(i?`form button`:`#panel-actions button`)?.focus({preventScroll:!0}),Y_())}function Z_(e){let t=e.textContent;e.classList.add(`advance`),e.setAttribute(`aria-label`,t),e.title=t;let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`viewBox`,`0 0 30 36`),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return r.setAttribute(`d`,`M5 3Q3 2 3 6V30Q3 34 6 32L26 20Q29 18 26 16Z`),n.append(r),e.replaceChildren(n),e}function Q_(e,t,n,r,i){let a=r.match(/[^。！？!?]+[。！？!?]?/g)??[r],o=[],s=``;for(let e of a)s&&s.length+e.length>76&&(o.push(s),s=``),s+=e;s&&o.push(s);let c=0;function l(){let r=c<o.length-1?[V_(`繼續`,()=>{c+=1,l()},`primary`)]:i;r.forEach((e,t)=>t?e.classList.add(`secondary-action`):Z_(e)),X_(t,n,[H_(o[c])],r,{kind:`dialogue`,conversationId:e}),E_?.setDialoguePage?.(e,c)}l()}function $_(e,t){if(bd[$.step]!==e)return!1;let n=I_();if(n&&(n.run!==$.run||n.step>$.step))return e1(n),R_(`已載入另一個分頁保存的旅程。`),!1;$.step=Math.max($.step,bd.indexOf(e)+1),$.deviceProgress=Yg($.deviceProgress,$.step),S_&&($.position=S_.position),y_=null,b_=null,L_({report:!0});let r=$.step===bd.length;return k_=r&&e.id===`lighthouse`,z_(r?[392,523,659,784]:[523,659,784]),Q_(e.id,t.npc,r?`晚安，信已送到`:t.title,t.success,[r?V_(`看晚歸的船靠岸`,r1,`primary`):V_(`送下一封信`,()=>i_.close(),`primary`),V_(`翻開手記`,g1)]),!0}function e1(e){let t=e.run!==$.run;N_=null,i_.open&&i_.close(),$=e,y_=b_=null,t&&(k_=!1,__&&=e.started,S_=null,O_=e.position,x_=null,u1(null),E_.setPosition(e.position),E_.setOutfit(e.outfit),E_.resetView()),T_.setEnabled(__&&$.sound),Y_()}function t1(e,t){let n=document.createElement(`div`);n.className=`letter-card`;let r=document.createElement(`span`);r.className=`letter-address`,r.textContent=`致 `+e.npc+` · `+t.name;let i=document.createElement(`span`);i.className=`letter-seal`,i.textContent=`已送達`;let a=document.createElement(`strong`);return a.textContent=e.title,n.append(r,a,i),n}function n1(e,t){X_(`郵袋 · 已送達的信`,t.title,[t1(t,e),H_(t.success)],[V_(`放回郵袋`,g1,`primary`),V_(`繼續走`,()=>i_.close())])}function r1(){k_=!1,i_.open&&i_.close(),__||S1(),Y_(),__&&E_.showArrival()}function i1(e,t){let n=c_.find(({quest:t})=>t===e.id),r=!1,i=$.run;Q_(e.id,t.npc,t.title,t.greeting,[V_(n?`接過這封信`:t.action,async()=>{if(!n)return o1(e,t);if(e.id===`pier`){if(r){E_.skipPerformance();return}r=!0,R_(`周伯把其餘五封信交給你。再按一次可略過動作。`);let t=await E_.acceptLetter();if(r=!1,!t||$.run!==i||bd[$.step]!==e)return}$.deviceProgress=Zg($.deviceProgress,e.id,$.step),y_=null,L_({report:!0}),E_.triggerDevice(e.id,`receive`),b_=null,i_.close(),Y_(),R_(n.guide)},`primary`),V_(`稍後再來`,()=>i_.close())])}function a1(e){let t=e.quest,n=bd[$.step];if(n?.id!==t||![`active`,`ready`].includes($.deviceProgress[t]?.phase))return;let r=$.run,i=()=>$.run===r&&bd[$.step]?.id===t,a=t_({id:t,progress:$.deviceProgress[t],onProgress(e){i()&&($.deviceProgress[t]=e,L_(),E_.setFlags({deviceProgress:$.deviceProgress}))},onEffect(e){i()&&(E_.triggerDevice(t,e),e===`strike`?z_([880]):e===`tune`?z_([220]):e===`receive`&&z_([440,587]))},onConfirm(e){if(!i())return;let r=I_()??$;$g($,r,t,e.phase)?(N_=null,$_(n,Td[t])&&E_.triggerDevice(t,`complete`),E_.setFlags({deviceProgress:$.deviceProgress})):e1(r)},onExit:()=>i_.close()});i()&&(X_(t===`pier`?`轉一轉，聽回音`:`叮、叮，晚安`,e.name,[a.content],a.actions,{kind:`device`,conversationId:e.id}),N_=a,P_=!0,a.focus())}function o1(e,t){let n=[],r=t.answer.length>1,i=H_(``,`feedback`);i.setAttribute(`role`,`status`);let a=document.createElement(`div`);a.className=`choices`;let o=document.createElement(`div`);o.className=`track`,o.hidden=!r,o.setAttribute(`aria-label`,`已選步驟`);let s=document.createElement(`details`),c=document.createElement(`summary`);c.textContent=`看提示`,s.append(c,H_(t.clue));function l(){o.replaceChildren(...t.answer.map((e,t)=>{let r=document.createElement(`span`);return r.textContent=n[t]?.label??String(t+1),r.className=n[t]?`filled`:``,r}));for(let e of a.children)e.disabled=n.length===t.answer.length}function u(){n.every(({id:e},n)=>e===t.answer[n])&&n.length===t.answer.length?$_(e,t):(n.length=0,l(),i.textContent=t.retry,z_([196]),a.firstElementChild?.focus({preventScroll:!0}))}for(let e of t.choices){let r=V_(e.label,()=>{n.push(e),(e.id===`ding`||e.id===`bell`)&&z_(e.id===`bell`?[880,880]:[880]),l(),n.length===t.answer.length&&u()},`choice`);r.dataset.choice=e.id,a.append(r)}l(),X_(t.npc,t.title,[H_(t.prompt,`prompt`),a,o,i,s],[...r?[V_(`重新排次序`,()=>{n.length=0,i.textContent=``,l(),a.firstElementChild.focus({preventScroll:!0})})]:[],V_(`稍後再來`,()=>i_.close())],{kind:`dialogue`,conversationId:e.id}),a.firstElementChild?.focus({preventScroll:!0})}function s1(e){$.found.includes(e.id)||($.found.push(e.id),S_&&($.position=S_.position),y_===e.id&&(y_=null),L_({report:!0}),z_([494,660])),Q_(e.id,e.person??`街坊`,e.title,e.greeting,[V_(`繼續走`,()=>i_.close(),`primary`)])}function c1(e){d_.has(e)&&!$.visited.includes(e)&&$.visited.push(e)}function l1(e){y_===e.id&&(y_=null),c1(e.id),S_&&($.position=S_.position),L_({report:!0}),z_([392,587]),Q_(`hero`,`郵差`,e.name,e.note,[V_(`繼續走`,()=>i_.close(),`primary`)])}function u1(e){let t=!!A_;A_=e;let n=!!e;if(Q(`crossing`).hidden=!n,e&&(t||(Q(`crossing-route`).textContent=`天星小輪　駛向`+f_.get(e.toId).name),Q(`crossing-progress`).value=e.progress),n!==t){for(let e of[`home`,`atlas`,`journal`,`help`])Q(e).disabled=n;n&&(b_=null),Y_()}}function d1(e){if(!E_.startFerry(e.id))return;let t=xd.find(({id:t})=>t!==e.id);Q(`notice`).textContent.startsWith(`到岸了`)&&(Q(`notice`).textContent=``),y_===e.id&&(y_=null),c1(e.id),S_&&($.position=S_.position),L_({report:!0}),u1({fromId:e.id,toId:t.id,progress:0}),z_([262,330])}function f1({toId:e,position:t}){S_=null,$.position=t,y_===e&&(y_=null),c1(e),L_({report:!0}),u1(null),R_(`到岸了　`+f_.get(e).name),a_.focus({preventScroll:!0})}function p1(e){if(typeof e==`string`){let t=l_.find(({id:t})=>t===e),n=S_?.waypoints.find(({id:t})=>t===e)?.distance;t&&n<1.05&&(b_=t)}if(__&&!i_.open&&b_&&!A_){if(b_.quest)return a1(b_);if(f_.has(b_.id))return d1(b_);if(d_.has(b_.id))return l1(b_);u_.has(b_.id)?s1(b_):b_===bd[$.step]&&i1(b_,Td[b_.id])}}function m1(e){y_=e.id,i_.close(),__||S1(),Y_()}function h1(){let e=[...new Set(Sd.map(({region:e})=>e))],t=document.createElement(`div`);t.className=`atlas-banks`,t.append(H_(`九龍 · 尖沙咀與西九`),H_(`↕　維多利亞港　·　天星小輪`),H_(`香港島 · 中環、灣仔與山頂`));let n=document.createElement(`div`);n.className=`atlas-filters`,n.setAttribute(`aria-label`,`按地區瀏覽地標`);let r=document.createElement(`div`);r.className=`atlas-list`;let i=new Map;function a(e){for(let[t,n]of i)n.setAttribute(`aria-pressed`,String(t===e));r.replaceChildren(...Sd.filter(t=>t.region===e).map(e=>{let t=document.createElement(`article`),n=document.createElement(`h3`);n.textContent=e.name;let r=document.createElement(`div`);if(r.className=`atlas-card-actions`,$.visited.includes(e.id)){let e=document.createElement(`small`);e.textContent=`已到訪`,r.append(e)}let i=V_(y_===e.id?`追蹤中`:`帶路`,()=>m1(e));return i.setAttribute(`aria-label`,`帶路去`+e.name),r.append(i),t.append(n,H_(e.note),r),t}))}for(let t of e){let e=V_(t,()=>a(t));n.append(e),i.set(t,e)}a(d_.get(y_)?.region??($.position[1]>0&&$.position[2]>0&&e.includes(`九龍`)?`九龍`:e[0])),X_(`地標圖鑑 · 已到訪 `+$.visited.length+` / `+Sd.length,`維港兩岸`,[t,n,r],[V_(`繼續走`,()=>i_.close(),`primary`),...y_?[V_(`返回主線`,()=>{y_=null,i_.close(),Y_()})]:[]],{focusClose:!0})}function g1(){let e=document.createElement(`ul`);e.className=`stop-list`;function t(e,t,n){let r=document.createElement(`li`),i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`span`);return a.textContent=t,r.append(i,a,n),r}function n(e){let t=document.createElement(`small`);return t.textContent=e,t}for(let[r,i]of bd.entries()){let a=r<$.step,o=Td[i.id];e.append(t(a?`✓`:`□`,o.npc+` · `+i.name,a?V_(`重讀`,()=>n1(i,o)):n(r===$.step?`待送達`:`在郵袋裏`)))}let r=bd[$.step],i=H_(r?`下一封：`+Td[r.id].npc+`。`+r.guide:`六封信都已送達。可以重讀街坊的回信，或繼續在維港兩岸走走。`);X_($.step+` / `+bd.length,`送信清單`,[i,e,...r?[H_($.step<2?`走近街坊後按 E 或點對話泡泡。接過信後，試試他身旁的對講機或車鈴；機旁的小牌和舊車票留着線索。`:`走近街坊後按 E 或點對話泡泡。解謎時可展開「看提示」；上一封回信也留着下一站的線索。`)]:[]],[V_(`繼續走`,()=>i_.close(),`primary`),...$.step===bd.length?[V_(`重看晚歸的船靠岸`,r1)]:[],V_(`操作`,v1),V_(`時段與天氣`,_1),V_(`回到開始`,()=>{i_.close(),Q(`home`).click()})],{focusClose:!0})}function _1(){let e=document.createElement(`div`);e.className=`weather-settings`;for(let[t,n,r]of[[`time`,`時段`,[[`story`,`隨郵路入夜`],[`day`,`白晝`],[`dusk`,`黃昏`],[`night`,`夜晚`]]],[`weather`,`天氣`,[[`clear`,`晴朗`],[`rain`,`細雨`]]]]){let i=document.createElement(`fieldset`),a=document.createElement(`legend`);a.textContent=n;let o=r.map(([e,n])=>{let r=V_(n,()=>{$.atmosphere={...$.atmosphere,[t]:e};for(let t of o)t.setAttribute(`aria-pressed`,String(t.dataset.value===e));Y_(),L_({report:!0})});return r.dataset.value=e,r.setAttribute(`aria-pressed`,String($.atmosphere[t]===e)),r});i.append(a,...o),e.append(i)}X_(`維港`,`時段與天氣`,[H_(`隨着六封信送達，黃昏漸漸變成港灣的夜晚。也可以選一個喜歡的時段，留在這裏走走。`),e],[V_(`回到街上`,()=>i_.close(),`primary`),V_(`送信清單`,g1)],{focusClose:!0})}function v1(){X_(`操作`,`走走，聊聊`,[H_(`按住畫面並拖動，郵差會朝那個方向走。也可以使用 WASD 或方向鍵。`),H_(`空格跳一下。走近街坊後，點人物、對話泡泡或按 E 聊天；對話中按 E、空格或箭頭繼續。`),H_(`右上角是送信清單，右下角可以開關音樂與音效、換衣服和做表情。Tab 開關清單，Esc 關閉視窗。`),H_(`到了天星碼頭，點乘船按鈕就能渡過維港。`),H_(`送信清單裏的「時段與天氣」可以切換白晝、黃昏、夜晚與細雨。`)],[V_(`知道了`,()=>i_.close(),`primary`),...$.started?[V_(`重新開始`,x1)]:[]])}function y1(){let e=document.createElement(`div`);e.className=`outfit-list`;for(let[t,n]of[[`hair`,`髮型`],[`top`,`上衣`],[`bottom`,`下裝`],[`shoes`,`鞋子`]]){let r=document.createElement(`div`);r.className=`outfit-row`;let i=document.createElement(`span`);i.textContent=n;let a=document.createElement(`output`);a.textContent=String($.outfit[t]+1);function o(e){let n=t===`hair`?3:4;$.outfit[t]=($.outfit[t]+e+n)%n,a.textContent=String($.outfit[t]+1),E_?.setOutfit?.($.outfit),L_()}let s=V_(`‹`,()=>o(-1));s.setAttribute(`aria-label`,`上一款`+n);let c=V_(`›`,()=>o(1));c.setAttribute(`aria-label`,`下一款`+n),r.append(i,s,a,c),e.append(r)}X_(`郵差`,`換裝`,[e],[V_(`好了`,()=>i_.close(),`primary`)],{kind:`wardrobe`,conversationId:`hero`})}function b1(){let e=document.createElement(`div`);e.className=`emoji-picker`;for(let[t,n]of[[`♥`,`喜歡`],[`😀`,`開心`],[`😂`,`大笑`],[`😮`,`驚訝`],[`😢`,`傷心`],[`😠`,`生氣`],[`👍`,`讚`],[`👋`,`你好`],[`✨`,`閃亮`],[`💩`,`便便`]]){let r=V_(t,()=>{i_.close(),E_?.emote?.(t)});r.setAttribute(`aria-label`,n),e.append(r)}X_(``,`表情`,[e],[],{kind:`emotes`,focusClose:!0})}function x1(){X_(`重新開始`,`重新送一次晚安？`,[H_(`這會清除這趟郵路的送信進度、手記與位置。`)],[V_(`重新開始`,()=>{$={...F_(),run:String(Date.now())+`-`+Math.random().toString(36).slice(2),sound:$.sound,atmosphere:$.atmosphere},__=!1,y_=null,b_=null,S_=null,k_=!1,E_.setPosition(s_),E_.resetView(),L_({report:!0,reset:!0}),i_.close(),Y_(),Q(`start`).focus()},`primary`),V_(`保留進度`,v1)])}function S1(){if(v_||__||!E_)return;let e=I_();e&&(!D_||e.run!==$.run)&&($=e),O_=$.position;let t=!$.started;__=!0,$.started=!0,S_=null,E_.setPosition($.position),E_.resetView(),E_.setOutfit?.($.outfit),T_.setEnabled($.sound),Y_(),L_(),a_.focus({preventScroll:!0}),t&&Q_(`hero`,`郵差`,`未寄出的晚安`,`碼頭的舊郵袋裏，躺着六封未送到的信。穿過唐樓、渡過維港，把街坊的晚安送回家。`,[V_(`出發`,()=>i_.close(),`primary`)])}function C1(e){if(N_&&i_.open&&i_.dataset.kind===`device`&&(N_.tick(P_?0:e.delta,!document.hidden),P_=!1),!__||i_.open)return;S_=e;let t=e.pointerControl;if(o_.hidden=!t,t){o_.style.left=t.x-44+`px`,o_.style.top=t.y-44+`px`;let e=Math.max(26,Math.hypot(t.dx,t.dy));o_.firstElementChild.style.transform=`translate(`+t.dx/e*26+`px,`+t.dy/e*26+`px)`}let n=Q(`hero-emote`);n.hidden=!e.emote||!e.heroScreen?.visible,n.hidden||(n.textContent=e.emote.symbol,n.style.left=e.heroScreen.x+`px`,n.style.top=e.heroScreen.y-24-e.emote.progress*35+`px`,n.style.transform=`translate(-50%, -100%) scale(`+(.85+Math.sin(Math.min(1,e.emote.progress*5)*Math.PI/2)*.15)+`)`,n.style.opacity=String(Math.min(1,(1-e.emote.progress)*4))),J_(e.guidedWalk),e.ferry&&u1(e.ferry);let r=W_(U_(),e.position);r!==j_&&(j_=r,E_.setTarget(j_?.id??null),q_());let i=!!(e.arrival||A_),a=new Map(e.waypoints.map(e=>[e.id,e])),o=null,s=1/0;for(let e of[...bd,...Sd]){let t=a.get(e.id)?.distance??1/0;t<s&&(s=t,o=e)}let c=A_?`維多利亞港`:o?.name??`香港小星球`;if(c!==M_){M_=c;let e=[`尖沙咀`,`油麻地`,`維多利亞`,`鰂魚涌`,`中環`,`灣仔`,`西九`,`香港`].find(e=>c.startsWith(e)&&c.length>e.length)?.length??(c.length>4?Math.ceil(c.length/2):2),t=[c.slice(0,e),c.slice(e)].map(e=>{let t=document.createElement(`span`);return t.textContent=e,t});Q(`place-name`).replaceChildren(...t)}let l=[bd[$.step],...c_.filter(({quest:e})=>e===bd[$.step]?.id&&[`active`,`ready`].includes($.deviceProgress[e]?.phase)),...Ed.filter(({id:e})=>!$.found.includes(e)),...f_.values()];d_.has(y_)&&!f_.has(y_)&&l.push(d_.get(y_));let u=1/0;if(b_=null,x_=i?null:xd.find(({id:e})=>a.get(e)?.distance<1.45)??null,!i){for(let e of l){if(!e)continue;let t=a.get(e.id),n=f_.has(e.id)?1.45:d_.has(e.id)?1.55:p_;if(!t||t.distance>=n)continue;let i=e===r?1:5+t.distance;i>=u||(u=i,b_=e)}if(!b_)for(let e of Sd){if(f_.has(e.id)||$.visited.includes(e.id))continue;let t=a.get(e.id)?.distance;t===void 0||t>=Math.min(.78,u)||(u=t,b_=e)}}let d=Q(`interact`);if(d.hidden=!b_,b_){Q(`interact-label`).textContent=b_.quest?b_.quest===`pier`?`轉動對講機`:`輕敲車鈴`:f_.has(b_.id)?G_(b_):b_.person?`跟`+b_.person+`談談`:d_.has(b_.id)?`看看`+b_.name:`看一看`;let e=a.get(b_.id);d.hidden=!e?.visible,e?.visible&&(d.style.left=e.x+`px`,d.style.top=e.y+`px`)}K_();for(let t of e.waypoints){let e=B_.get(t.id);if(!e)continue;let n=t.id===r?.id;e.hidden=i||!t.visible||!n&&t.id!==b_?.id,e.hidden||(e.style.left=t.x+`px`,e.style.top=t.y+`px`)}Q(`compass`).hidden=i||!r,r&&!i&&Number.isFinite(e.distance)&&(Q(`arrow`).style.transform=`rotate(`+e.bearing+`rad)`,Q(`distance`).textContent=e.distance<p_?`已到附近`:`距離 `+Math.ceil(e.distance)+` 步`),!A_&&performance.now()-C_>4e3&&($.position=e.position,L_(),C_=performance.now())}E_=zg({canvas:a_,onFrame:C1,onReviewFrame:void 0,onInteract:p1,onFerryArrival:f1,onError(e){v_=!0,__=!1,A_&&u1(null),Q(`start`).disabled=!0,Q(`error`).hidden=!1,i_.open&&i_.close(),Y_(),console.error(e)}}),Q(`start`).disabled=v_,Q(`start`).addEventListener(`click`,S1),Q(`interact`).addEventListener(`click`,p1),Q(`board-ferry`).addEventListener(`click`,()=>{x_&&d1(x_)}),Q(`atlas`).addEventListener(`click`,h1),Q(`journal`).addEventListener(`click`,g1),Q(`outfit`).addEventListener(`click`,y1),Q(`emote`).addEventListener(`click`,b1),Q(`help`).addEventListener(`click`,v1),Q(`recenter`).addEventListener(`click`,()=>E_.resetView()),Q(`follow-route`).addEventListener(`click`,()=>{J_(E_.setGuidedWalk(Q(`follow-route`).getAttribute(`aria-pressed`)!==`true`)),a_.focus({preventScroll:!0})}),Q(`sound`).addEventListener(`click`,()=>{$.sound=!$.sound,T_.setEnabled($.sound),z_([440,659]),L_({soundOnly:!0}),q_()}),Q(`home`).addEventListener(`click`,()=>{__&&!A_&&(S_&&($.position=S_.position),L_({report:!0}),__=!1,b_=null,Y_(),Q(`start`).focus())}),i_.addEventListener(`close`,()=>{N_=null,k_=!1,E_.setConversation?.(null),Y_(),__&&a_.focus({preventScroll:!0})}),window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;let t=n_({code:e.code,repeat:e.repeat,active:__,panelOpen:i_.open,kind:i_.dataset.kind,ferryRide:!!A_,interactiveTarget:!!e.target.closest?.(`button, a, input, select, textarea, summary, [contenteditable="true"]`),hasAdvance:!!i_.querySelector(`.advance`)});if(t===`journal`){e.preventDefault(),g1();return}if(t!==`advance`||e.target.matches?.(`input, select, textarea, [contenteditable="true"]`))return;let n=i_.querySelector(`.advance`);n&&(e.preventDefault(),e.stopImmediatePropagation(),n.click())},!0),document.addEventListener(`visibilitychange`,()=>{P_=!0,document.hidden&&i_.open&&i_.dataset.kind===`device`&&i_.close()}),window.addEventListener(`storage`,e=>{if(e.key!==h_)return;let t=I_();t&&(t.run===$.run&&(t.step=Math.max(t.step,$.step),t.deviceProgress=Xg($.deviceProgress,t.deviceProgress,t.step),t.found=[...new Set([...$.found,...t.found])],t.visited=[...new Set([...$.visited,...t.visited])]),(t.run!==$.run||t.step!==$.step||JSON.stringify(t.deviceProgress)!==JSON.stringify($.deviceProgress))&&(e1(t),R_(`旅程已與另一個分頁同步。`)))}),window.addEventListener(`pagehide`,e=>{e.persisted?T_.pause():T_.dispose(),__&&S_&&($.position=S_.position,L_())}),window.addEventListener(`pageshow`,e=>{e.persisted&&__&&T_.setEnabled($.sound)}),E_.setPosition($.position),E_.setOutfit?.($.outfit),Y_();