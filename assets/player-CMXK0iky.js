import{g as e}from"./format-5sFAYiP_.js";import{c as t,f as n,n as r,t as i,u as a}from"./styles-DrdfmBwJ.js";var o=`attached`,s=1e3,c=1001,l=1002,u=1003,d=1004,f=1005,p=1006,m=1007,h=1008,g=1009,_=1010,v=1011,y=1012,b=1013,x=1014,S=1015,C=1016,w=1017,T=1018,E=1020,D=35902,O=35899,k=1021,A=1022,ee=1023,te=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,ge=36196,_e=37492,ve=37496,ye=37808,j=37809,be=37810,xe=37811,Se=37812,M=37813,Ce=37814,N=37815,we=37816,Te=37817,Ee=37818,De=37819,Oe=37820,ke=37821,Ae=36492,je=36494,Me=36495,Ne=36283,Pe=36284,Fe=36285,Ie=36286,Le=2300,Re=2301,ze=2302,Be=2400,Ve=2401,He=2402,Ue=2500,We=3200,Ge=3201,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=35048,$e=2e3,et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=1234567,rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function P(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(nt=e);let t=nt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*rt}function yt(e){return e*it}function bt(e){return!(e&e-1)&&e!==0}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Tt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Et={DEG2RAD:rt,RAD2DEG:it,generateUUID:at,clamp:P,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Tt,denormalize:wt},F=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},I=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(P(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this.z=P(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this.z=P(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dt.copy(this).projectOnVector(e),this.sub(Dt)}reflect(e){return this.sub(Dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dt=new L,Ot=new I,R=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kt.makeScale(e,t)),this}rotate(e){return this.premultiply(kt.makeRotation(-e)),this}translate(e,t){return this.premultiply(kt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kt=new R;function At(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function jt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Mt(){let e=jt(`canvas`);return e.style.display=`block`,e}var Nt={};function Pt(e){e in Nt||(Nt[e]=!0,console.warn(e))}function Ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var It=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Pt(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Pt(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=jt(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=jt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new L,Yt=class e extends et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=c,i=c,a=p,o=h,s=ee,l=g,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=at(),this.name=``,this.source=new Gt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case s:e.x-=Math.floor(e.x);break;case c:e.x=e.x<0?0:1;break;case l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case s:e.y-=Math.floor(e.y);break;case c:e.y=e.y<0?0:1;break;case l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this.z=P(this.z,e.z,t.z),this.w=P(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this.z=P(this.z,e,t),this.w=P(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:p,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let r=new Yt({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:p,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rn):rn.fromBufferAttribute(r,t),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),an.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),an.copy(e.boundingBox)),an.applyMatrix4(e.matrixWorld),this.union(an)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fn),pn.subVectors(this.max,fn),on.subVectors(e.a,fn),sn.subVectors(e.b,fn),cn.subVectors(e.c,fn),ln.subVectors(sn,on),un.subVectors(cn,sn),dn.subVectors(on,cn);let t=[0,-ln.z,ln.y,0,-un.z,un.y,0,-dn.z,dn.y,ln.z,0,-ln.x,un.z,0,-un.x,dn.z,0,-dn.x,-ln.y,ln.x,0,-un.y,un.x,0,-dn.y,dn.x,0];return!gn(t,on,sn,cn,pn)||(t=[1,0,0,0,1,0,0,0,1],!gn(t,on,sn,cn,pn))?!1:(mn.crossVectors(ln,un),t=[mn.x,mn.y,mn.z],gn(t,on,sn,cn,pn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,an=new tn,on=new L,sn=new L,cn=new L,ln=new L,un=new L,dn=new L,fn=new L,pn=new L,mn=new L,hn=new L;function gn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hn.fromArray(e,a);let o=i.x*Math.abs(hn.x)+i.y*Math.abs(hn.y)+i.z*Math.abs(hn.z),s=t.dot(hn),c=n.dot(hn),l=r.dot(hn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _n=new tn,vn=new L,yn=new L,bn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_n.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vn.subVectors(e,this.center);let t=vn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vn.copy(e.center).add(yn)),this.expandByPoint(vn.copy(e.center).sub(yn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xn=new L,Sn=new L,Cn=new L,wn=new L,Tn=new L,En=new L,Dn=new L,On=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sn.copy(e).add(t).multiplyScalar(.5),Cn.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(Sn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cn),o=wn.dot(this.direction),s=-wn.dot(Cn),c=wn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sn).addScaledVector(Cn,d),f}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),r=xn.dot(xn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,r,i){Tn.subVectors(t,e),En.subVectors(n,e),Dn.crossVectors(Tn,En);let a=this.direction.dot(Dn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,e);let s=o*this.direction.dot(En.crossVectors(wn,En));if(s<0)return null;let c=o*this.direction.dot(Tn.cross(wn));if(c<0||s+c>a)return null;let l=-o*wn.dot(Dn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},z=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/kn.setFromMatrixColumn(e,0).length(),i=1/kn.setFromMatrixColumn(e,1).length(),a=1/kn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jn,e,Mn)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Nn.crossVectors(n,Fn),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Nn.crossVectors(n,Fn)),Nn.normalize(),Pn.crossVectors(Fn,Nn),r[0]=Nn.x,r[4]=Pn.x,r[8]=Fn.x,r[1]=Nn.y,r[5]=Pn.y,r[9]=Fn.y,r[2]=Nn.z,r[6]=Pn.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*re,i[8]=a*C+o*D+s*ee+c*ie,i[12]=a*w+o*O+s*te+c*ae,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*re,i[9]=l*C+u*D+d*ee+f*ie,i[13]=l*w+u*O+d*te+f*ae,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*re,i[10]=p*C+m*D+h*ee+g*ie,i[14]=p*w+m*O+h*te+g*ae,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*re,i[11]=_*C+v*D+y*ee+b*ie,i[15]=_*w+v*O+y*te+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=kn.set(r[0],r[1],r[2]).length(),a=kn.set(r[4],r[5],r[6]).length(),o=kn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],An.copy(this);let s=1/i,c=1/a,l=1/o;return An.elements[0]*=s,An.elements[1]*=s,An.elements[2]*=s,An.elements[4]*=c,An.elements[5]*=c,An.elements[6]*=c,An.elements[8]*=l,An.elements[9]*=l,An.elements[10]*=l,t.setFromRotationMatrix(An),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=$e,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=$e,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kn=new L,An=new z,jn=new L(0,0,0),Mn=new L(1,1,1),Nn=new L,Pn=new L,Fn=new L,In=new z,Ln=new I,Rn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(P(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-P(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(P(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-P(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(P(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-P(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return In.makeRotationFromQuaternion(e),this.setFromRotationMatrix(In,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER=`XYZ`;var zn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Bn=0,Vn=new L,Hn=new I,Un=new z,Wn=new L,Gn=new L,Kn=new L,qn=new I,Jn=new L(1,0,0),Yn=new L(0,1,0),Xn=new L(0,0,1),Zn={type:`added`},Qn={type:`removed`},$n={type:`childadded`,child:null},er={type:`childremoved`,child:null},tr=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bn++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new Rn,r=new I,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new z},normalMatrix:{value:new R}}),this.matrix=new z,this.matrixWorld=new z,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.premultiply(Hn),this}rotateX(e){return this.rotateOnAxis(Jn,e)}rotateY(e){return this.rotateOnAxis(Yn,e)}rotateZ(e){return this.rotateOnAxis(Xn,e)}translateOnAxis(e,t){return Vn.copy(e).applyQuaternion(this.quaternion),this.position.add(Vn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jn,e)}translateY(e){return this.translateOnAxis(Yn,e)}translateZ(e){return this.translateOnAxis(Xn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wn.copy(e):Wn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Gn,Wn,this.up):Un.lookAt(Wn,Gn,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),Hn.setFromRotationMatrix(Un),this.quaternion.premultiply(Hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zn),$n.child=e,this.dispatchEvent($n),$n.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qn),er.child=e,this.dispatchEvent(er),er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zn),$n.child=e,this.dispatchEvent($n),$n.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,e,Kn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,qn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};tr.DEFAULT_UP=new L(0,1,0),tr.DEFAULT_MATRIX_AUTO_UPDATE=!0,tr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nr=new L,rr=new L,ir=new L,ar=new L,or=new L,sr=new L,cr=new L,lr=new L,ur=new L,dr=new L,fr=new Xt,pr=new Xt,mr=new Xt,hr=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nr.subVectors(e,t),r.cross(nr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nr.subVectors(r,t),rr.subVectors(n,t),ir.subVectors(e,t);let a=nr.dot(nr),o=nr.dot(rr),s=nr.dot(ir),c=rr.dot(rr),l=rr.dot(ir),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)!==null&&ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ar)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ar.x),s.addScaledVector(a,ar.y),s.addScaledVector(o,ar.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fr,i.x),a.addScaledVector(pr,i.y),a.addScaledVector(mr,i.z),a}static isFrontFacing(e,t,n,r){return nr.subVectors(n,t),rr.subVectors(e,t),nr.cross(rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),nr.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;or.subVectors(r,n),sr.subVectors(i,n),lr.subVectors(e,n);let s=or.dot(lr),c=sr.dot(lr);if(s<=0&&c<=0)return t.copy(n);ur.subVectors(e,r);let l=or.dot(ur),u=sr.dot(ur);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(or,a);dr.subVectors(e,i);let f=or.dot(dr),p=sr.dot(dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(or,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},vr={h:0,s:0,l:0};function yr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=ot(e,1),t=P(t,0,1),n=P(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yr(i,r,e+1/3),this.g=yr(i,r,e),this.b=yr(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=gr[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return zt.workingToColorSpace(br.copy(this),e),Math.round(P(br.r*255,0,255))*65536+Math.round(P(br.g*255,0,255))*256+Math.round(P(br.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(br.copy(this),t);let n=br.r,r=br.g,i=br.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(br.copy(this),t),e.r=br.r,e.g=br.g,e.b=br.b,e}getStyle(e=Ke){zt.workingToColorSpace(br.copy(this),e);let t=br.r,n=br.g,r=br.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(vr);let n=lt(_r.h,vr.h,t),r=lt(_r.s,vr.s,t),i=lt(_r.l,vr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},br=new B;B.NAMES=gr;var xr=0,Sr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wr=new L,Tr=new F,Er=0,Dr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=S,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix4(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyNormalMatrix(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.transformDirection(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Or=class extends Dr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},kr=class extends Dr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ar=class extends Dr{constructor(e,t,n){super(new Float32Array(e),t,n)}},jr=0,Mr=new z,Nr=new tr,Pr=new L,Fr=new tn,Ir=new tn,Lr=new L,Rr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(At(e)?kr:Or)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mr.makeRotationFromQuaternion(e),this.applyMatrix4(Mr),this}rotateX(e){return Mr.makeRotationX(e),this.applyMatrix4(Mr),this}rotateY(e){return Mr.makeRotationY(e),this.applyMatrix4(Mr),this}rotateZ(e){return Mr.makeRotationZ(e),this.applyMatrix4(Mr),this}translate(e,t,n){return Mr.makeTranslation(e,t,n),this.applyMatrix4(Mr),this}scale(e,t,n){return Mr.makeScale(e,t,n),this.applyMatrix4(Mr),this}lookAt(e){return Nr.lookAt(e),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ar(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Lr.addVectors(this.boundingBox.min,Fr.min),this.boundingBox.expandByPoint(Lr),Lr.addVectors(this.boundingBox.max,Fr.max),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(Fr.min),this.boundingBox.expandByPoint(Fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ir.setFromBufferAttribute(n),this.morphTargetsRelative?(Lr.addVectors(Fr.min,Ir.min),Fr.expandByPoint(Lr),Lr.addVectors(Fr.max,Ir.max),Fr.expandByPoint(Lr)):(Fr.expandByPoint(Ir.min),Fr.expandByPoint(Ir.max))}Fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Lr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Lr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Lr.fromBufferAttribute(a,t),o&&(Pr.fromBufferAttribute(e,t),Lr.add(Pr)),r=Math.max(r,n.distanceToSquared(Lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Dr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let c=new L,l=new L,u=new L,d=new F,f=new F,p=new F,m=new L,h=new L;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new L,y=new L,b=new L,x=new L;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Dr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lr.fromBufferAttribute(e,t),Lr.normalize(),e.setXYZ(t,Lr.x,Lr.y,Lr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Dr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},zr=new z,Br=new On,Vr=new bn,Hr=new L,Ur=new L,Wr=new L,Gr=new L,Kr=new L,qr=new L,Jr=new L,Yr=new L,V=class extends tr{constructor(e=new Rr,t=new Cr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){qr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Kr.fromBufferAttribute(s,e),a?qr.addScaledVector(Kr,r):qr.addScaledVector(Kr.sub(t),r))}t.add(qr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Br.copy(e.ray).recast(e.near),Vr.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Vr,Hr)===null||Br.origin.distanceToSquared(Hr)>(e.far-e.near)**2)||(zr.copy(i).invert(),Br.copy(e.ray).applyMatrix4(zr),(n.boundingBox===null||Br.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Zr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Zr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Zr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Zr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Xr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Yr.copy(s),Yr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Yr);return l<n.near||l>n.far?null:{distance:l,point:Yr.clone(),object:e}}function Zr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ur),e.getVertexPosition(c,Wr),e.getVertexPosition(l,Gr);let u=Xr(e,t,n,r,Ur,Wr,Gr,Jr);if(u){let e=new L;hr.getBarycoord(Jr,Ur,Wr,Gr,e),i&&(u.uv=hr.getInterpolatedAttribute(i,s,c,l,e,new F)),a&&(u.uv1=hr.getInterpolatedAttribute(a,s,c,l,e,new F)),o&&(u.normal=hr.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};hr.getNormal(Ur,Wr,Gr,t.normal),u.face=t,u.barycoord=e}return u}var Qr=class e extends Rr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ar(c,3)),this.setAttribute(`normal`,new Ar(l,3)),this.setAttribute(`uv`,new Ar(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $r(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function ei(e){let t={};for(let n=0;n<e.length;n++){let r=$r(e[n]);for(let e in r)t[e]=r[e]}return t}function ti(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ni(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var ri={clone:$r,merge:ei},ii=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ai=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ii,this.fragmentShader=ai,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=ti(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},si=class extends tr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new z,this.projectionMatrix=new z,this.projectionMatrixInverse=new z,this.coordinateSystem=$e,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new L,li=new F,ui=new F,di=class extends si{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,li,ui),t.subVectors(ui,li)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fi=-90,pi=1,mi=class extends tr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(fi,pi,e,t);r.layers=this.layers,this.add(r);let i=new di(fi,pi,e,t);i.layers=this.layers,this.add(i);let a=new di(fi,pi,e,t);a.layers=this.layers,this.add(a);let o=new di(fi,pi,e,t);o.layers=this.layers,this.add(o);let s=new di(fi,pi,e,t);s.layers=this.layers,this.add(s);let c=new di(fi,pi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hi=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gi=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qr(5,5,5),i=new oi({name:`CubemapFromEquirect`,uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=p),new mi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_i=class extends tr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi=class extends tr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ze,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=at()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=at()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Si=new L,Ci=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Si.fromBufferAttribute(this,t),Si.applyMatrix4(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Si.fromBufferAttribute(this,t),Si.applyNormalMatrix(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Si.fromBufferAttribute(this,t),Si.transformDirection(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Dr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wi=new L,Ti=new Xt,Ei=new Xt,Di=new L,Oi=new z,ki=new L,Ai=new bn,ji=new z,Mi=new On,Ni=class extends V{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=o,this.bindMatrix=new z,this.bindMatrixInverse=new z,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ki),this.boundingBox.expandByPoint(ki)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ki),this.boundingSphere.expandByPoint(ki)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ai.copy(this.boundingSphere),Ai.applyMatrix4(r),e.ray.intersectsSphere(Ai)!==!1&&(ji.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(ji),(this.boundingBox===null||Mi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Mi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ti.fromBufferAttribute(r.attributes.skinIndex,e),Ei.fromBufferAttribute(r.attributes.skinWeight,e),wi.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Ei.getComponent(e);if(r!==0){let i=Ti.getComponent(e);Oi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Di.copy(wi).applyMatrix4(Oi),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},Pi=class extends tr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Fi=class extends Yt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=u,l=u,d,f){super(null,a,o,s,c,l,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ii=new z,Li=new z,Ri=class e{constructor(e=[],t=[]){this.uuid=at(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new z)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new z;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Li;Ii.multiplyMatrices(i,t[r]),Ii.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fi(t,e,e,ee,S);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new Pi),this.bones.push(i),this.boneInverses.push(new z().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},zi=class extends Dr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bi=new z,Vi=new z,Hi=[],Ui=new tn,Wi=new z,Gi=new V,Ki=new bn,qi=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Wi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Ui.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ui)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Ki.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(Ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gi.geometry=this.geometry,Gi.material=this.material,Gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(n),e.ray.intersectsSphere(Ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Bi),Vi.multiplyMatrices(n,Bi),Gi.matrixWorld=Vi,Gi.raycast(e,Hi);for(let e=0,n=Hi.length;e<n;e++){let n=Hi[e];n.instanceId=i,n.object=this,t.push(n)}Hi.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(r*this.count),r,this.count,re,S));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ji=new L,Yi=new L,Xi=new R,Zi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ji.subVectors(n,t).cross(Yi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ji),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xi.getNormalMatrix(e),r=this.coplanarPoint(Ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new bn,$i=new F(.5,.5),ea=new L,ta=class{constructor(e=new Zi,t=new Zi,n=new Zi,r=new Zi,i=new Zi,a=new Zi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$e,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476+$i.distanceTo(e.center),Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ea.x=r.normal.x>0?e.max.x:e.min.x,ea.y=r.normal.y>0?e.max.y:e.min.y,ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},na=class extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new B(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ra=new L,ia=new L,aa=new z,oa=new On,sa=new bn,ca=new L,la=new L,ua=class extends tr{constructor(e=new Rr,t=new na){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ra.fromBufferAttribute(t,e-1),ia.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ra.distanceTo(ia);e.setAttribute(`lineDistance`,new Ar(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=i,e.ray.intersectsSphere(sa)===!1)return;aa.copy(r).invert(),oa.copy(e.ray).applyMatrix4(aa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=da(this,e,oa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=da(this,e,oa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=da(this,e,oa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=da(this,e,oa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function da(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ra.fromBufferAttribute(s,i),ia.fromBufferAttribute(s,a),n.distanceSqToSegment(ra,ia,ca,la)>r)return;ca.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ca);if(!(c<t.near||c>t.far))return{distance:c,point:la.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fa=new L,pa=new L,ma=class extends ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+fa.distanceTo(pa);e.setAttribute(`lineDistance`,new Ar(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ha=class extends ua{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ga=class extends Sr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a=new z,va=new On,ya=new bn,ba=new L,xa=class extends tr{constructor(e=new Rr,t=new ga){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=i,e.ray.intersectsSphere(ya)===!1)return;_a.copy(r).invert(),va.copy(e.ray).applyMatrix4(_a);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ba.fromBufferAttribute(l,n),Sa(ba,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ba.fromBufferAttribute(l,a),Sa(ba,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sa(e,t,n,r,i,a,o){let s=va.distanceSqToPoint(e);if(s<n){let n=new L;va.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends Yt{constructor(e,t,n=x,r,i,a,o=u,s=u,c,l=te,d=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ea=class e extends Rr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ar(a,3)),this.setAttribute(`normal`,new Ar(o,3)),this.setAttribute(`uv`,new Ar(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Da=class e extends Rr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ar(u,3)),this.setAttribute(`normal`,new Ar(d,3)),this.setAttribute(`uv`,new Ar(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new F,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class e extends Rr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ar(p,3)),this.setAttribute(`normal`,new Ar(m,3)),this.setAttribute(`uv`,new Ar(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ka=class e extends Rr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new L,u=new L,d=new L;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Ar(o,3)),this.setAttribute(`normal`,new Ar(s,3)),this.setAttribute(`uv`,new Ar(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Aa=class extends Sr{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new B(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},ja=class extends Sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ma=class extends ja{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new F(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return P(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Na=class extends Sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pa=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=We,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function La(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ra(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function za(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ba(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Va=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ha=class extends Va{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Be,endingEnd:Be}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ve:i=e,o=2*t-n;break;case He:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ve:a=e,s=2*n-t;break;case He:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ua=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ga=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Le:t=this.InterpolantFactoryMethodDiscrete;break;case Re:t=this.InterpolantFactoryMethodLinear;break;case ze:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Le;case this.InterpolantFactoryMethodLinear:return Re;case this.InterpolantFactoryMethodSmooth:return ze}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&La(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ze,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ga.prototype.ValueTypeName=``,Ga.prototype.TimeBufferType=Float32Array,Ga.prototype.ValueBufferType=Float32Array,Ga.prototype.DefaultInterpolation=Re;var Ka=class extends Ga{constructor(e,t,n){super(e,t,n)}};Ka.prototype.ValueTypeName=`bool`,Ka.prototype.ValueBufferType=Array,Ka.prototype.DefaultInterpolation=Le,Ka.prototype.InterpolantFactoryMethodLinear=void 0,Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Ga{constructor(e,t,n,r){super(e,t,n,r)}};qa.prototype.ValueTypeName=`color`;var Ja=class extends Ga{constructor(e,t,n,r){super(e,t,n,r)}};Ja.prototype.ValueTypeName=`number`;var Ya=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)I.slerpFlat(i,0,a,c-o,a,c,s);return i}},Xa=class extends Ga{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName=`quaternion`,Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ga{constructor(e,t,n){super(e,t,n)}};Za.prototype.ValueTypeName=`string`,Za.prototype.ValueBufferType=Array,Za.prototype.DefaultInterpolation=Le,Za.prototype.InterpolantFactoryMethodLinear=void 0,Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Ga{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName=`vector`;var $a=class{constructor(e=``,t=-1,n=[],r=Ue){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=at(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(to(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ga.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ra(o);o=za(o,1,c),s=za(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Ja(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(console.warn(`THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185`),!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];Ba(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new Ja(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(Qa,a+`.position`,i,`pos`,r),n(Xa,a+`.quaternion`,i,`rot`,r),n(Qa,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function eo(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Ja;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Qa;case`color`:return qa;case`quaternion`:return Xa;case`bool`:case`boolean`:return Ka;case`string`:return Za}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function to(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=eo(e.type);if(e.times===void 0){let t=[],n=[];Ba(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var no={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},ro=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},io=class{constructor(e){this.manager=e===void 0?ro:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ao={},oo=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends io{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=no.get(`file:${e}`);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(ao[e]!==void 0){ao[e].push({onLoad:t,onProgress:n,onError:r});return}ao[e]=[],ao[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ao[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new oo(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{no.add(`file:${e}`,t);let n=ao[e];delete ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ao[e];if(n===void 0)throw this.manager.itemError(e),t;delete ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},co=new WeakMap,lo=class extends io{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=no.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=co.get(a);e===void 0&&(e=[],co.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=jt(`img`);function s(){l(),t&&t(this);let n=co.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}co.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),no.remove(`image:${e}`);let n=co.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}co.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},uo=class extends io{constructor(e){super(e)}load(e,t,n,r){let i=new Yt,a=new lo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fo=class extends tr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},po=class extends fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(tr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mo=new z,ho=new L,go=new L,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=g,this.map=null,this.mapPass=null,this.matrix=new z,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ho.setFromMatrixPosition(e.matrixWorld),t.position.copy(ho),go.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(go),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=class extends _o{constructor(){super(new di(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=it*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},yo=class extends fo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(tr.DEFAULT_UP),this.updateMatrix(),this.target=new tr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bo=new z,xo=new L,So=new L,Co=class extends _o{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new F(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),So.copy(n.position),So.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(So),n.updateMatrixWorld(),r.makeTranslation(-xo.x,-xo.y,-xo.z),bo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo,n.coordinateSystem,n.reversedDepth)}},wo=class extends fo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Co}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},To=class extends si{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eo=class extends _o{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tr.DEFAULT_UP),this.updateMatrix(),this.target=new tr,this.shadow=new Eo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Oo=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ko=new WeakMap,Ao=class extends io{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=no.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{if(ko.has(a)===!0)r&&r(ko.get(a)),i.manager.itemError(e),i.manager.itemEnd(e);else return t&&t(n),i.manager.itemEnd(e),n});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return no.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ko.set(s,t),no.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});no.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jo=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Mo=`\\[\\]\\.:\\/`,No=RegExp(`[\\[\\]\\.:\\/]`,`g`),Po=`[^\\[\\]\\.:\\/]`,Fo=`[^`+Mo.replace(`\\.`,``)+`]`,Io=`((?:WC+[\\/:])*)`.replace(`WC`,Po),Lo=`(WCOD+)?`.replace(`WCOD`,Fo),Ro=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Po),zo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Po),Bo=RegExp(`^`+Io+Lo+Ro+zo+`$`),Vo=[`material`,`materials`,`bones`,`map`],Ho=class{constructor(e,t,n){let r=n||Uo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Uo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(No,``)}static parseTrackName(e){let t=Bo.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Vo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Uo.Composite=Ho,Uo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Uo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Uo.prototype.GetterByBindingType=[Uo.prototype._getValue_direct,Uo.prototype._getValue_array,Uo.prototype._getValue_arrayElement,Uo.prototype._getValue_toArray],Uo.prototype.SetterByBindingTypeAndVersioning=[[Uo.prototype._setValue_direct,Uo.prototype._setValue_direct_setNeedsUpdate,Uo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_array,Uo.prototype._setValue_array_setNeedsUpdate,Uo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_arrayElement,Uo.prototype._setValue_arrayElement_setNeedsUpdate,Uo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_fromArray,Uo.prototype._setValue_fromArray_setNeedsUpdate,Uo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Wo(e,t,n,r){let i=Go(r);switch(n){case k:return e*t;case re:return e*t/i.components*i.byteLength;case ie:return e*t/i.components*i.byteLength;case ae:return e*t*2/i.components*i.byteLength;case oe:return e*t*2/i.components*i.byteLength;case A:return e*t*3/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case j:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case M:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case N:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ke:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ae:case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Go(e){switch(e){case g:case _:return{byteLength:1,components:1};case y:case v:case C:return{byteLength:2,components:1};case w:case T:return{byteLength:2,components:4};case x:case b:case S:return{byteLength:4,components:1};case D:case O:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Ko(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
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
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
#include <packing>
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
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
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
#include <packing>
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
#include <packing>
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
#include <packing>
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
}`},U={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Jo={basic:{uniforms:ei([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:ei([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:ei([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:ei([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:ei([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:ei([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:ei([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:ei([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:ei([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:ei([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:ei([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distanceRGBA:{uniforms:ei([U.common,U.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distanceRGBA_vert,fragmentShader:H.distanceRGBA_frag},shadow:{uniforms:ei([U.lights,U.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};Jo.physical={uniforms:ei([Jo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var Yo={r:0,b:0,g:0},Xo=new Rn,Zo=new z;function Qo(e,t,n,r,i,a,o){let s=new B(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new V(new Qr(1,1,1),new oi({name:`BackgroundCubeMaterial`,uniforms:$r(Jo.backgroundCube.uniforms),vertexShader:Jo.backgroundCube.vertexShader,fragmentShader:Jo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Xo.copy(n.backgroundRotation),Xo.x*=-1,Xo.y*=-1,Xo.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Xo.y*=-1,Xo.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zo.makeRotationFromEuler(Xo)),u.material.toneMapped=zt.getTransfer(r.colorSpace)!==Ye,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new V(new Oa(2,2),new oi({name:`BackgroundMaterial`,uniforms:$r(Jo.background.uniforms),vertexShader:Jo.background.vertexShader,fragmentShader:Jo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=zt.getTransfer(r.colorSpace)!==Ye,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Yo,ni(e)),r.buffers.color.setClear(Yo.r,Yo.g,Yo.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function $o(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function es(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function ts(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ns(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Zi,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function rs(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new gi(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var is=4,as=[.125,.215,.35,.446,.526,.582],os=20,ss=new To,cs=new B,ls=null,us=0,ds=0,fs=!1,ps=(1+Math.sqrt(5))/2,ms=1/ps,hs=[new L(-ps,ms,0),new L(ps,ms,0),new L(-ms,0,ps),new L(ms,0,ps),new L(0,ps,-ms),new L(0,ps,ms),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],gs=new L,_s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gs}=i;ls=this._renderer.getRenderTarget(),us=this._renderer.getActiveCubeFace(),ds=this._renderer.getActiveMipmapLevel(),fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ss(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ls,us,ds),this._renderer.xr.enabled=fs,e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ls=this._renderer.getRenderTarget(),us=this._renderer.getActiveCubeFace(),ds=this._renderer.getActiveMipmapLevel(),fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:p,minFilter:p,generateMipmaps:!1,type:C,format:ee,colorSpace:qe,depthBuffer:!1},r=ys(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ys(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vs(r)),this._blurMaterial=xs(r,e,t)}return r}_compileMaterial(e){let t=new V(this._lodPlanes[0],e);this._renderer.compile(t,ss)}_sceneToCubeUV(e,t,n,r,i){let a=new di(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(cs),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Cr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new V(new Qr,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(cs),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;bs(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ss());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new V(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;bs(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ss)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=hs[(r-t-1)%hs.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new V(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):os;m>os&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let h=[],g=0;for(let e=0;e<os;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];bs(t,3*v*(r>_-is?r-_+is:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ss)}};function vs(e){let t=[],n=[],r=[],i=e,a=e-is+1+as.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-is?s=as[o-e+is-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Rr;h.setAttribute(`position`,new Dr(f,3)),h.setAttribute(`uv`,new Dr(p,2)),h.setAttribute(`faceIndex`,new Dr(m,1)),t.push(h),i>is&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function ys(e,t,n){let r=new Qt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function bs(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function xs(e,t,n){let r=new Float32Array(os),i=new L(0,1,0);return new oi({name:`SphericalGaussianBlur`,defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ws(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ss(){return new oi({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ws(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cs(){return new oi({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ws(){return`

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
	`}function Ts(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new _s(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new _s(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Es(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Pt(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ds(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(At(n)?kr:Or)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Os(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ks(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function As(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new $t(h,p,m,u);g.type=S,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new F(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function js(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ms=new Yt,Ns=new wa(1,1),Ps=new $t,Fs=new en,Is=new hi,Ls=[],Rs=[],zs=new Float32Array(16),Bs=new Float32Array(9),Vs=new Float32Array(4);function Hs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ls[i];if(a===void 0&&(a=new Float32Array(i),Ls[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Us(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ws(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Gs(e,t){let n=Rs[t];n===void 0&&(n=new Int32Array(t),Rs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ks(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Us(n,t))return;e.uniform2fv(this.addr,t),Ws(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Us(n,t))return;e.uniform3fv(this.addr,t),Ws(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Us(n,t))return;e.uniform4fv(this.addr,t),Ws(n,t)}}function Xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Us(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ws(n,t)}else{if(Us(n,r))return;Vs.set(r),e.uniformMatrix2fv(this.addr,!1,Vs),Ws(n,r)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Us(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ws(n,t)}else{if(Us(n,r))return;Bs.set(r),e.uniformMatrix3fv(this.addr,!1,Bs),Ws(n,r)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Us(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ws(n,t)}else{if(Us(n,r))return;zs.set(r),e.uniformMatrix4fv(this.addr,!1,zs),Ws(n,r)}}function $s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Us(n,t))return;e.uniform2iv(this.addr,t),Ws(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Us(n,t))return;e.uniform3iv(this.addr,t),Ws(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Us(n,t))return;e.uniform4iv(this.addr,t),Ws(n,t)}}function rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Us(n,t))return;e.uniform2uiv(this.addr,t),Ws(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Us(n,t))return;e.uniform3uiv(this.addr,t),Ws(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Us(n,t))return;e.uniform4uiv(this.addr,t),Ws(n,t)}}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ns.compareFunction=515,a=Ns):a=Ms,n.setTexture2D(t||a,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Fs,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Is,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ps,i)}function dc(e){switch(e){case 5126:return Ks;case 35664:return qs;case 35665:return Js;case 35666:return Ys;case 35674:return Xs;case 35675:return Zs;case 35676:return Qs;case 5124:case 35670:return $s;case 35667:case 35671:return ec;case 35668:case 35672:return tc;case 35669:case 35673:return nc;case 5125:return rc;case 36294:return ic;case 36295:return ac;case 36296:return oc;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}function fc(e,t){e.uniform1fv(this.addr,t)}function pc(e,t){let n=Hs(t,this.size,2);e.uniform2fv(this.addr,n)}function mc(e,t){let n=Hs(t,this.size,3);e.uniform3fv(this.addr,n)}function hc(e,t){let n=Hs(t,this.size,4);e.uniform4fv(this.addr,n)}function gc(e,t){let n=Hs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _c(e,t){let n=Hs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vc(e,t){let n=Hs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yc(e,t){e.uniform1iv(this.addr,t)}function bc(e,t){e.uniform2iv(this.addr,t)}function xc(e,t){e.uniform3iv(this.addr,t)}function Sc(e,t){e.uniform4iv(this.addr,t)}function Cc(e,t){e.uniform1uiv(this.addr,t)}function wc(e,t){e.uniform2uiv(this.addr,t)}function Tc(e,t){e.uniform3uiv(this.addr,t)}function Ec(e,t){e.uniform4uiv(this.addr,t)}function Dc(e,t,n){let r=this.cache,i=t.length,a=Gs(n,i);Us(r,a)||(e.uniform1iv(this.addr,a),Ws(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Ms,a[e])}function Oc(e,t,n){let r=this.cache,i=t.length,a=Gs(n,i);Us(r,a)||(e.uniform1iv(this.addr,a),Ws(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Fs,a[e])}function kc(e,t,n){let r=this.cache,i=t.length,a=Gs(n,i);Us(r,a)||(e.uniform1iv(this.addr,a),Ws(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Is,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Gs(n,i);Us(r,a)||(e.uniform1iv(this.addr,a),Ws(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ps,a[e])}function jc(e){switch(e){case 5126:return fc;case 35664:return pc;case 35665:return mc;case 35666:return hc;case 35674:return gc;case 35675:return _c;case 35676:return vc;case 5124:case 35670:return yc;case 35667:case 35671:return bc;case 35668:case 35672:return xc;case 35669:case 35673:return Sc;case 5125:return Cc;case 36294:return wc;case 36295:return Tc;case 36296:return Ec;case 35678:case 36198:case 36298:case 36306:case 35682:return Dc;case 35679:case 36299:case 36307:return Oc;case 35680:case 36300:case 36308:case 36293:return kc;case 36289:case 36303:case 36311:case 36292:return Ac}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dc(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jc(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Ic(e,t){e.seq.push(t),e.map[t.id]=t}function Lc(e,t,n){let r=e.name,i=r.length;for(Fc.lastIndex=0;;){let a=Fc.exec(r),o=Fc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ic(n,l===void 0?new Mc(s,e,t):new Nc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pc(s),Ic(n,e)),n=e}}}var Rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lc(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bc=37297,Vc=0;function Hc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Uc=new R;function Wc(e){zt._getMatrix(Uc,zt.workingColorSpace,e);let t=`mat3( ${Uc.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hc(e.getShaderSource(t),r)}return i}function Kc(e,t){let n=Wc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function qc(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jc=new L;function Yc(){return zt.getLuminanceCoefficients(Jc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jc.x.toFixed(4)}, ${Jc.y.toFixed(4)}, ${Jc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($c).join(`
`)}function Zc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $c(e){return e!==``}function el(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nl=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(e){return e.replace(nl,al)}var il=new Map;function al(e,t){let n=H[t];if(n===void 0){let e=il.get(t);if(e!==void 0)n=H[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return rl(n)}var ol=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(e){return e.replace(ol,cl)}function cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ll(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ul(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function dl(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function fl(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function pl(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function ml(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function hl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ul(n),l=dl(n),u=fl(n),d=pl(n),f=ml(n),p=Xc(n),m=Zc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($c).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($c).join(`
`),_.length>0&&(_+=`
`)):(g=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($c).join(`
`),_=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:qc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,Kc(`linearToOutputTexel`,n.outputColorSpace),Yc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($c).join(`
`)),o=rl(o),o=el(o,n),o=tl(o,n),s=rl(s),s=el(s,n),s=tl(s,n),o=sl(o),s=sl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=zc(i,i.VERTEX_SHADER,y),S=zc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Gc(i,x,`vertex`),n=Gc(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Rc(i,h),T=Qc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Bc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var gl=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vl(e),t.set(e,n)),n}},vl=class{constructor(e){this.id=gl++,this.code=e,this.usedTimes=0}};function yl(e,t,n,r,i,a,o){let s=new zn,c=new _l,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Jo[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,ie=!!a.map,ae=!!a.matcap,oe=!!x,se=!!a.aoMap,ce=!!a.lightMap,le=!!a.bumpMap,ue=!!a.normalMap,de=!!a.displacementMap,fe=!!a.emissiveMap,pe=!!a.metalnessMap,me=!!a.roughnessMap,he=a.anisotropy>0,ge=a.clearcoat>0,_e=a.dispersion>0,ve=a.iridescence>0,ye=a.sheen>0,j=a.transmission>0,be=he&&!!a.anisotropyMap,xe=ge&&!!a.clearcoatMap,Se=ge&&!!a.clearcoatNormalMap,M=ge&&!!a.clearcoatRoughnessMap,Ce=ve&&!!a.iridescenceMap,N=ve&&!!a.iridescenceThicknessMap,we=ye&&!!a.sheenColorMap,Te=ye&&!!a.sheenRoughnessMap,Ee=!!a.specularMap,De=!!a.specularColorMap,Oe=!!a.specularIntensityMap,ke=j&&!!a.transmissionMap,Ae=j&&!!a.thicknessMap,je=!!a.gradientMap,Me=!!a.alphaMap,Ne=a.alphaTest>0,Pe=!!a.alphaHash,Fe=!!a.extensions,Ie=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:ne,instancingColor:ne&&_.instanceColor!==null,instancingMorph:ne&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:qe,alphaToCoverage:!!a.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:f&&de,emissiveMap:fe,normalMapObjectSpace:ue&&a.normalMapType===1,normalMapTangentSpace:ue&&a.normalMapType===0,metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:be,clearcoat:ge,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:M,dispersion:_e,iridescence:ve,iridescenceMap:Ce,iridescenceThicknessMap:N,sheen:ye,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:j,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:a.combine,mapUv:ie&&h(a.map.channel),aoMapUv:se&&h(a.aoMap.channel),lightMapUv:ce&&h(a.lightMap.channel),bumpMapUv:le&&h(a.bumpMap.channel),normalMapUv:ue&&h(a.normalMap.channel),displacementMapUv:de&&h(a.displacementMap.channel),emissiveMapUv:fe&&h(a.emissiveMap.channel),metalnessMapUv:pe&&h(a.metalnessMap.channel),roughnessMapUv:me&&h(a.roughnessMap.channel),anisotropyMapUv:be&&h(a.anisotropyMap.channel),clearcoatMapUv:xe&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Se&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:N&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Te&&h(a.sheenRoughnessMap.channel),specularMapUv:Ee&&h(a.specularMap.channel),specularColorMapUv:De&&h(a.specularColorMap.channel),specularIntensityMapUv:Oe&&h(a.specularIntensityMap.channel),transmissionMapUv:ke&&h(a.transmissionMap.channel),thicknessMapUv:Ae&&h(a.thicknessMap.channel),alphaMapUv:Me&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ie||Me),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ie&&a.map.isVideoTexture===!0&&zt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&a.emissiveMap.isVideoTexture===!0&&zt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Fe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Jo[t];n=ri.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new hl(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function bl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function xl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||xl),r.length>1&&r.sort(t||Sl),i.length>1&&i.sort(t||Sl)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function wl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Cl,e.set(t,[i])):n>=r.length?(i=new Cl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new L,color:new B};break;case`SpotLight`:n={position:new L,direction:new L,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function El(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Dl=0;function Ol(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function kl(e){let t=new Tl,n=El(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new z,o=new z;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ol);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Dl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Al(e){let t=new kl(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function jl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Al(e),t.set(n,[a])):r>=i.length?(a=new Al(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ml=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Pl(e,t,n){let r=new ta,i=new F,a=new F,o=new Xt,s=new Pa({depthPacking:Ge}),c=new Fa,l={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:Ml,fragmentShader:Nl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Rr;h.setAttribute(`position`,new Dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new V(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:u,magFilter:u};f.map!==null&&f.map.dispose(),f.map=new Qt(i.x,i.y,e),f.map.texture.name=l.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(o),f.updateMatrices(l,e),r=f.getFrustum(),x(n,s,f.camera,l,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,s),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Qt(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Fl={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Il(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Fl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new B(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new Xt().fromArray(oe),le=new Xt().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),fe(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),fe(e.CULL_FACE),ye(0);function fe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function he(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return m!==t&&(e.useProgram(t),m=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(pe(e.BLEND),h=!1);else if(h===!1&&(fe(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(_e[n],_e[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function j(t,n){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),M(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function xe(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function Se(t){t!==O&&(te&&e.lineWidth(t),O=t)}function M(t,n,r){t?(fe(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):pe(e.POLYGON_OFFSET_FILL)}function Ce(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function N(t){t===void 0&&(t=e.TEXTURE0+ee-1),ie!==t&&(e.activeTexture(t),ie=t)}function we(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ee-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function Te(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ie(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function ze(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ie=null,ae={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new B(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:fe,disable:pe,bindFramebuffer:me,drawBuffers:he,useProgram:ge,setBlending:ye,setMaterial:j,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:M,setScissorTest:Ce,activeTexture:N,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Ie,viewport:Le,reset:Be}}function Ll(e,t,n,r,i,a,o){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new F,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):jt(`canvas`)}function w(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?Je:zt.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),re(t),t.isVideoTexture&&y.delete(t)}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),ae(t)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],o.memory.textures--}function ae(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let oe=0;function se(){oe=0}function ce(){let e=oe;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[s]:e.REPEAT,[c]:e.CLAMP_TO_EDGE,[l]:e.MIRRORED_REPEAT},he={[u]:e.NEAREST,[d]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[p]:e.LINEAR,[m]:e.LINEAR_MIPMAP_NEAREST,[h]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function j(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=zt.getPrimaries(zt.workingColorSpace),r=o.colorSpace===``?null:zt.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=w(o.image,!1,i.maxTextureSize);p=Ne(o,p);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=O(o.internalFormat,m,h,o.colorSpace,o.isVideoTexture);_e(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=d.__version===void 0||l===!0,x=u.dataReady,S=A(o,p);if(o.isDepthTexture)g=k(o.format===ne,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,p.width,p.height),x&&j(o,p,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,p.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(x){if(o.layerUpdates.size>0){let r=Wo(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,p.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,p.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,p.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,p.depth,0,m,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,p.width,p.height,p.depth),x){if(o.layerUpdates.size>0){let t=Wo(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,p.width,p.height,p.depth,0,m,h,p.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,p.width,p.height,p.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):n.texImage3D(e.TEXTURE_3D,0,g,p.width,p.height,p.depth,0,m,h,p.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,m,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=Pe(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=Pe(p);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,p);T(o)&&E(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=zt.getPrimaries(zt.workingColorSpace),r=o.colorSpace===``?null:zt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ne(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=O(o.internalFormat,g,_,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=A(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(o)&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=O(o.internalFormat,u,d,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),je(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,Ae(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=Ae(n);je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=O(o.internalFormat,s,c,o.colorSpace),u=Ae(n);r&&je(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,n.width,n.height):je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,u,l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),ue(i.depthTexture,0);let o=a.__webglTexture,s=Ae(i);if(i.depthTexture.format===1026)je(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)je(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function N(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?Ce(i.__webglFramebuffer[0],t):Ce(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),M(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),M(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&N(t)}function Te(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&je(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=Ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),M(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)&&E(r),n.unbindTexture()}t.depthBuffer&&N(t)}function Ee(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}}let De=[],Oe=[];function ke(t){if(t.samples>0){if(je(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(De.length=0,Oe.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(De.push(c),Oe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ae(e){return Math.min(i.maxSamples,e.samples)}function je(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Me(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ne(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ce,this.resetTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=je}function Rl(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var zl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bl=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:zl,fragmentShader:Bl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Vl,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new F,T=null,D=new di;D.viewport=new Xt;let O=new di;O.viewport=new Xt;let k=[D,O],A=new jo,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getHandSpace()};function ae(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}re=null,ie=null,h.reset();for(let e in _)delete _[e];e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ne:te,a=v.stencil?E:x);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Qt(d.textureWidth,d.textureHeight,{format:ee,type:g,depthTexture:new wa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Qt(f.framebufferWidth,f.framebufferHeight,{format:ee,type:g,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let ce=new L,le=new L;function ue(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&3,O.layers.mask=A.layers.mask&5;let i=e.parent,a=A.cameras;de(A,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?ue(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),fe(e,A,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let pe=null;function me(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new di,o.layers.enable(n),o.viewport=new Xt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Ta,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let he=new Ko;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},Ul=new Rn,Wl=new z;function Gl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ni(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ul.copy(o),Ul.x*=-1,Ul.y*=-1,Ul.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Ul.y*=-1,Ul.z*=-1),e.envMapRotation.value.setFromMatrix4(Wl.makeRotationFromEuler(Ul)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Kl(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var ql=class{constructor(e={}){let{canvas:t=Mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Ke;let w=0,T=0,E=null,D=-1,O=null,k=new Xt,A=new Xt,ee=null,te=new B(0),ne=0,re=t.width,ie=t.height,ae=1,oe=null,se=null,ce=new Xt(0,0,re,ie),le=new Xt(0,0,re,ie),ue=!1,de=new ta,fe=!1,pe=!1,me=new z,he=new L,ge=new Xt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return E===null?ae:1}let j=n;function be(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Je,!1),t.addEventListener(`webglcontextcreationerror`,Ye,!1),j===null){let t=`webgl2`;if(j=be(t,e),j===null)throw be(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let xe,Se,M,Ce,N,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;function Ue(){xe=new Es(j),xe.init(),Be=new Rl(j,xe),Se=new ts(j,xe,e,Be),M=new Il(j,xe),Se.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),Ce=new ks(j),N=new bl,we=new Ll(j,xe,M,N,Se,Be,Ce),Te=new rs(x),Ee=new Ts(x),De=new qo(j),Ve=new $o(j,De),Oe=new Ds(j,De,Ce,Ve),ke=new js(j,Oe,De,Ce),Le=new As(j,Se,we),Pe=new ns(N),Ae=new yl(x,Te,Ee,xe,Se,Ve,Pe),je=new Gl(x,N),Me=new wl,Ne=new jl(xe),Ie=new Qo(x,Te,Ee,M,ke,f,s),Fe=new Pl(x,ke,Se),He=new Kl(j,Ce,Se,M),Re=new es(j,xe,Ce),ze=new Os(j,xe,Ce),Ce.programs=Ae.programs,x.capabilities=Se,x.extensions=xe,x.properties=N,x.renderLists=Me,x.shadowMap=Fe,x.state=M,x.info=Ce}Ue();let We=new Hl(x,j);this.xr=We,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(re,ie,!1))},this.getSize=function(e){return e.set(re,ie)},this.setSize=function(e,n,r=!0){We.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,ie=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*ae,ie*ae).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,ie=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),M.viewport(k.copy(ce).multiplyScalar(ae).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),M.scissor(A.copy(le).multiplyScalar(ae).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){M.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,j.clearBufferuiv(j.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,j.clearBufferiv(j.COLOR,0,m))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Je,!1),t.removeEventListener(`webglcontextcreationerror`,Ye,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),N.dispose(),Te.dispose(),Ee.dispose(),ke.dispose(),Ve.dispose(),He.dispose(),Ae.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,rt),We.removeEventListener(`sessionend`,it),at.stop()};function Ge(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function Je(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=Ce.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Ce.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function Ye(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Xe(e){let t=e.target;t.removeEventListener(`dispose`,Xe),Ze(t)}function Ze(e){Qe(e),N.remove(e)}function Qe(e){let t=N.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pt(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=De.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*ye()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)Pt(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=N.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,n),e.side=0,e.needsUpdate=!0,ut(e,t,n),e.side=2):ut(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Ne.get(n),v.init(t),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];et(a,n,e),r.add(a)}else et(t,n,e),r.add(t)}}),v=b.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){N.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new Ko;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,We.setAnimationLoop(e),e===null?at.stop():at.start()},We.addEventListener(`sessionstart`,rt),We.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,E),v=Ne.get(e,b.length),v.init(t),b.push(v),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,$e,t.reversedDepth),pe=this.localClippingEnabled,fe=Pe.init(this.clippingPlanes,pe),_=Me.get(e,y.length),_.init(),y.push(_),We.enabled===!0&&We.isPresenting===!0){let e=x.xr.getDepthSensingMesh();e!==null&&P(e,t,-1/0,x.sortObjects)}P(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(oe,se),ve=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,ve&&Ie.addToRenderList(_,e),this.info.render.frame++,fe===!0&&Pe.beginShadows();let n=v.state.shadowsArray;Fe.render(n,e,t),fe===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];st(r,i,e,a)}ve&&Ie.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ot(_,e,r,r.viewport)}}else i.length>0&&st(r,i,e,t),ve&&Ie.render(e),ot(_,e,t);E!==null&&T===0&&(we.updateMultisampleRenderTarget(E),we.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(x,e,t),Ve.resetDefaultState(),D=-1,O=null,b.pop(),b.length>0?(v=b[b.length-1],fe===!0&&Pe.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null};function P(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||de.intersectsSprite(e)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let t=ke.update(e),i=e.material;i.visible&&_.push(e,t,i,n,ge.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||de.intersectsObject(e))){let t=ke.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ge.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,ge.z,o)}}else i.visible&&_.push(e,t,i,n,ge.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)P(i[e],t,n,r)}function ot(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),fe===!0&&Pe.setGlobalState(x.clippingPlanes,n),r&&M.viewport(k.copy(r)),i.length>0&&ct(i,t,n),a.length>0&&ct(a,t,n),o.length>0&&ct(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function st(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`)?C:g,minFilter:h,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||k;a.setSize(o.z*x.transmissionResolutionScale,o.w*x.transmissionResolutionScale);let s=x.getRenderTarget(),c=x.getActiveCubeFace(),l=x.getActiveMipmapLevel();x.setRenderTarget(a),x.getClearColor(te),ne=x.getClearAlpha(),ne<1&&x.setClearColor(16777215,.5),x.clear(),ve&&Ie.render(n);let u=x.toneMapping;x.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),fe===!0&&Pe.setGlobalState(x.clippingPlanes,r),ct(e,n,r),we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,lt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a))}x.setRenderTarget(s,c,l),x.setClearColor(te,ne),d!==void 0&&(r.viewport=d),x.toneMapping=u}function ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&lt(o,t,n,s,l,c)}}function lt(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function ut(e,t,n){t.isScene!==!0&&(t=_e);let r=N.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ee:Te).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Xe),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ft(e,s),u}else s.uniforms=Ae.getUniforms(e),e.onBeforeCompile(s,x),u=Ae.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Pe.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=N.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=_e),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qe,c=(r.isMeshStandardMaterial?Ee:Te).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=N.get(r),y=v.state.lights;if(fe===!0&&(pe===!0||e!==O)){let t=e===O&&r.id===D;Pe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Pe.numPlanes||_.numIntersection!==Pe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=ut(r,t,i));let C=!1,w=!1,T=!1,k=S.getUniforms(),A=_.uniforms;if(M.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||O!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(j,`projectionMatrix`,e.projectionMatrix),k.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(j,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&k.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,w=!0,T=!0)}if(i.isSkinnedMesh){k.setOptional(j,i,`bindMatrix`),k.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(j,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(k.setOptional(j,i,`batchingTexture`),k.setValue(j,`batchingTexture`,i._matricesTexture,we),k.setOptional(j,i,`batchingIdTexture`),k.setValue(j,`batchingIdTexture`,i._indirectTexture,we),k.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(j,`batchingColorTexture`,i._colorsTexture,we));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Le.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(j,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),w&&(k.setValue(j,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&mt(A,T),a&&r.fog===!0&&je.refreshFogUniforms(A,a),je.refreshMaterialUniforms(A,r,ae,ie,v.state.transmissionRenderTarget[e.id]),Rc.upload(j,dt(_),A,we)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rc.upload(j,dt(_),A,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(j,`center`,i.center),k.setValue(j,`modelViewMatrix`,i.modelViewMatrix),k.setValue(j,`normalMatrix`,i.normalMatrix),k.setValue(j,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,S),He.bind(n,S)}}return S}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=N.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),N.get(e.texture).__webglTexture=t,N.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=N.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let gt=j.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=N.get(e);if(s.__useDefaultFramebuffer!==void 0)M.bindFramebuffer(j.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(s.__hasExternalTextures)we.rebindTextures(e,N.get(e.texture).__webglTexture,N.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&N.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=N.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&we.useMultisampledRTT(e)===!1?N.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),A.copy(e.scissor),ee=e.scissorTest}else k.copy(ce).multiplyScalar(ae).floor(),A.copy(le).multiplyScalar(ae).floor(),ee=ue;if(n!==0&&(i=gt),M.bindFramebuffer(j.FRAMEBUFFER,i)&&r&&M.drawBuffers(e,i),M.viewport(k),M.scissor(A),M.setScissorTest(ee),a){let r=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=N.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Se.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Se.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a))}finally{let e=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Se.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Se.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0);let f=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,f);let p=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Ft(j,p,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.deleteBuffer(d),j.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()};let _t=j.createFramebuffer(),vt=j.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(Pt(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=j.getParameter(j.UNPACK_ROW_LENGTH),b=j.getParameter(j.UNPACK_IMAGE_HEIGHT),x=j.getParameter(j.UNPACK_SKIP_PIXELS),S=j.getParameter(j.UNPACK_SKIP_ROWS),C=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,l),j.pixelStorei(j.UNPACK_SKIP_ROWS,u),j.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=N.get(e),r=N.get(t),h=N.get(n.__renderTarget),g=N.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,o,s,f,p,o,s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||N.has(e)){let n=N.get(e),r=N.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,_t),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,vt);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,o,s,f,p,o,s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);j.pixelStorei(j.UNPACK_ROW_LENGTH,y),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),j.pixelStorei(j.UNPACK_SKIP_PIXELS,x),j.pixelStorei(j.UNPACK_SKIP_ROWS,S),j.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){N.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,M.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return $e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},Jl=[`hips`,`spine`,`chest`,`upperChest`,`neck`,`head`],Yl=[`shoulder`,`upperArm`,`lowerArm`,`foreTwist`,`hand`,`fingers1`,`fingers2`,`fingers3`,`thumb1`,`thumb2`,`upperLeg`,`lowerLeg`,`foot`,`toes`],Xl=[...Jl,...Yl.map(e=>`${e}L`),...Yl.map(e=>`${e}R`)],Zl={shoulder:`upperChest`,upperArm:`shoulder`,lowerArm:`upperArm`,foreTwist:`lowerArm`,hand:`lowerArm`,fingers1:`hand`,fingers2:`fingers1`,fingers3:`fingers2`,thumb1:`hand`,thumb2:`thumb1`,upperLeg:`hips`,lowerLeg:`upperLeg`,foot:`lowerLeg`,toes:`foot`},Ql={hips:null,spine:`hips`,chest:`spine`,upperChest:`chest`,neck:`upperChest`,head:`neck`},$l=e=>Jl.includes(e),eu=Object.fromEntries(Xl.map(e=>{if($l(e))return[e,Ql[e]];let t=e.slice(-1),n=Zl[e.slice(0,-1)];return[e,$l(n)?n:`${n}${t}`]})),tu=e=>[-e[0],e[1],e[2]];function nu(e){let t=e===`female`,n=t?.932:1,r=e=>e*n,i=t?.158:.188,a=t?.915:1,o=t?.088:.092,s=r(1.462),c=-.012*n,l=e=>[i+e*a,s,c],u={shoulder:[.025*n,r(1.465),.02*n],upperArm:l(0),lowerArm:l(.3),foreTwist:l(.3+.264*.55),hand:l(.3+.264),fingers1:l(.658),fingers2:l(.7040000000000001),fingers3:l(.7320000000000001),thumb1:[i+.5940000000000001*a,s-.008*a,c+.03*a],thumb2:[i+.6300000000000001*a,s-.011*a,c+.056*a],upperLeg:[o,r(.935),0],lowerLeg:[o+.026*n,r(.505),.005*n],foot:[o+.05*n,r(.082),-.012*n],toes:[o+.058*n,r(.022),.112*n]},d={hips:[0,r(.985),-.005*n],spine:[0,r(1.065),-.01*n],chest:[0,r(1.19),-.012*n],upperChest:[0,r(1.32),-.014*n],neck:[0,r(1.505),-.014*n],head:[0,r(1.598),-.002*n]};for(let e of Yl)d[`${e}L`]=u[e],d[`${e}R`]=tu(u[e]);return{joints:d,tips:{headTop:[0,r(1.8),.01*n],fingertipL:l(.756),thumbTipL:[i+.658*a,s-.012*a,c+.072*a],toeTipL:[o+.062*n,r(.014),.192*n],heelL:[o+.048*n,r(0),-.062*n]},height:r(1.8),scale:n}}var ru=Xl.length,iu={most:.012,rate:3.2,damping:.42},au=.005,ou=[`head`,`upperChest`],su=Xl.length+1,cu={limp:.97,most:3,rate:1.9,damping:.5},lu=`
#ifdef USE_SKINNING
  // How far this point gives to gravity (soft tissue). Absent from a character that has none, and then it reads 0.
  attribute float _soft;
  // A part that hangs: (the length it bends over, where it hangs from) and (which way it lies at rest, whose gravity it answers to).
  // Absent from everything that does not hang: the first number then reads 0, and nothing is bent.
  attribute vec4 _hang0;
  attribute vec4 _hang1;
  vec4 auraQuat(mat3 m) {
    float t = m[0][0] + m[1][1] + m[2][2];
    if (t > 0.0) { float s = sqrt(t + 1.0) * 2.0; return vec4((m[1][2] - m[2][1]) / s, (m[2][0] - m[0][2]) / s, (m[0][1] - m[1][0]) / s, 0.25 * s); }
    if (m[0][0] > m[1][1] && m[0][0] > m[2][2]) { float s = sqrt(1.0 + m[0][0] - m[1][1] - m[2][2]) * 2.0; return vec4(0.25 * s, (m[1][0] + m[0][1]) / s, (m[2][0] + m[0][2]) / s, (m[1][2] - m[2][1]) / s); }
    if (m[1][1] > m[2][2]) { float s = sqrt(1.0 + m[1][1] - m[0][0] - m[2][2]) * 2.0; return vec4((m[1][0] + m[0][1]) / s, 0.25 * s, (m[2][1] + m[1][2]) / s, (m[2][0] - m[0][2]) / s); }
    float s = sqrt(1.0 + m[2][2] - m[0][0] - m[1][1]) * 2.0;
    return vec4((m[2][0] + m[0][2]) / s, (m[2][1] + m[1][2]) / s, 0.25 * s, (m[0][1] - m[1][0]) / s);
  }
  vec4 auraMul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
  // One bone's movement, as a turn and (in the second half) where it carries things to.
  void auraDual(mat4 m, float w, vec4 like, inout vec4 turn, inout vec4 carry, inout float size) {
    if (w <= 0.0) return;
    float s = length(m[0].xyz);
    vec4 q = auraQuat(mat3(m[0].xyz / s, m[1].xyz / s, m[2].xyz / s));
    // The same turn can be written two ways; take the one on the side of the first bone, or the blend goes the long way round.
    if (dot(q, like) < 0.0) q = -q;
    turn += w * q;
    carry += w * 0.5 * auraMul(vec4(m[3].xyz, 0.0), q);
    size += w * s;
  }
  mat4 auraBlend(mat4 a, mat4 b, mat4 c, mat4 d, vec4 w) {
    float sa = length(a[0].xyz);
    vec4 like = auraQuat(mat3(a[0].xyz / sa, a[1].xyz / sa, a[2].xyz / sa));
    vec4 turn = vec4(0.0), carry = vec4(0.0);
    float size = 0.0;
    auraDual(a, w.x, like, turn, carry, size);
    auraDual(b, w.y, like, turn, carry, size);
    auraDual(c, w.z, like, turn, carry, size);
    auraDual(d, w.w, like, turn, carry, size);
    float n = length(turn);
    if (n < 1e-6) return a;
    turn /= n; carry /= n;
    float total = w.x + w.y + w.z + w.w;
    size /= max(total, 1e-6);
    float x = turn.x, y = turn.y, z = turn.z, r = turn.w;
    vec3 at = 2.0 * auraMul(carry, vec4(-turn.xyz, turn.w)).xyz;
    return mat4(
      vec4(1.0 - 2.0 * (y * y + z * z), 2.0 * (x * y + z * r), 2.0 * (x * z - y * r), 0.0) * size,
      vec4(2.0 * (x * y - z * r), 1.0 - 2.0 * (x * x + z * z), 2.0 * (y * z + x * r), 0.0) * size,
      vec4(2.0 * (x * z + y * r), 2.0 * (y * z - x * r), 1.0 - 2.0 * (x * x + y * y), 0.0) * size,
      vec4(at, 1.0));
  }
#endif
`,uu=`
#ifdef USE_SKINNING
  {
    mat4 auraSkin = auraBlend(boneMatX, boneMatY, boneMatZ, boneMatW, skinWeight);
    // Soft tissue hangs the way gravity pulls it. Standing is how the body was made, so only the difference from
    // standing is added: nothing upright, towards the head when upside down, a little flatter lying on the back.
    // The upper chest is bone 3; its second column is which way "up along the chest" points now.
    // On top of that, how far it has swung with the last movement (worked out by the app, a spring: Actor.sway).
    if (_soft > 0.0) auraSkin[3].xyz += _soft * (${au.toFixed(4)} * (vec3(0.0, -1.0, 0.0) + normalize(getBoneMatrix(3.0)[1].xyz)) + getBoneMatrix(${ru}.0)[3].xyz);
    if (_hang0.x > 0.0) {
      mat4 downs = getBoneMatrix(${su}.0);
      vec3 down = _hang1.w < 0.5 ? downs[0].xyz : downs[1].xyz;
      float heavy = length(down);
      vec3 lie = _hang1.xyz, from = _hang0.yzw;
      float far = max(0.0, dot(position - from, lie));
      if (heavy > 0.5 && far > 0.0) {
        down /= heavy;
        // It bends in the plane of how it lies and which way is down, towards down; made pointing straight up, it falls forward.
        vec3 across = down - lie * dot(lie, down);
        float wide = length(across);
        vec3 fore = abs(lie.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 toward = wide > 1e-3 ? across / wide : normalize(fore - lie * dot(lie, fore));
        float angle = min(acos(clamp(dot(lie, down), -1.0, 1.0)) * ${cu.limp.toFixed(2)}, ${cu.most.toFixed(2)});
        if (angle > 0.002) {
          // An even curve over the first stretch, straight from there on.
          float curved = min(far, _hang0.x), turn = angle * curved / _hang0.x;
          vec3 k = cross(lie, toward);
          float c = cos(turn), s = sin(turn), ic = 1.0 - c;
          mat3 spin = mat3(
            c + k.x * k.x * ic, k.y * k.x * ic + k.z * s, k.z * k.x * ic - k.y * s,
            k.x * k.y * ic - k.z * s, c + k.y * k.y * ic, k.z * k.y * ic + k.x * s,
            k.x * k.z * ic + k.y * s, k.y * k.z * ic - k.x * s, c + k.z * k.z * ic);
          vec3 line = from + (_hang0.x / angle) * (lie * sin(turn) + toward * (1.0 - cos(turn))) + (far - curved) * (lie * cos(angle) + toward * sin(angle));
          auraSkin = auraSkin * mat4(vec4(spin[0], 0.0), vec4(spin[1], 0.0), vec4(spin[2], 0.0), vec4(line - spin * (from + lie * far), 1.0));
        }
        // It cannot hang through the floor: lying down, it lies on it.
        float low = (modelMatrix * (auraSkin * vec4(position, 1.0))).y;
        if (low < 0.012) auraSkin[3].y += 0.012 - low;
      }
    }
    boneMatX = auraSkin; boneMatY = auraSkin; boneMatZ = auraSkin; boneMatW = auraSkin;
  }
#endif
`,du=e=>e.replace(`#include <skinning_pars_vertex>`,`#include <skinning_pars_vertex>\n${lu}`).replace(`#include <skinbase_vertex>`,`#include <skinbase_vertex>\n${uu}`),fu=[`none`,`galaxy`,`bolt`,`sun`,`aurora`,`pillar`,`wheel`,`eclipse`,`nimbus`,`sphere`,`pulse`,`ripple`,`steam`,`strike`,`blaze`,`frost`,`crystal`,`snow`,`hearth`,`solstice`],pu=[`crystal`,`rime`,`aurora`,`lights`],mu={breath:.22,flow:1,body:.7,shell:{level:1,from:.03,reach:1,flame:.25},halo:{level:1,from:.05,size:1},rays:{level:.6,from:.55,count:9,sharp:3},ribbons:{level:1,from:.2,count:9,turns:.75,spread:1,width:.15,speed:1,ripple:.5},motes:{level:1,from:.08,count:150,rise:.22,size:1,swirl:1,twinkle:.5},streams:{level:.8,from:.4,count:16,height:1},rings:{level:1,from:.25,dashes:36,spin:.25},sparks:{level:1,from:.7,count:90,speed:1,crackle:0},arcs:{level:0,from:1,count:0},act:{sign:`none`,manner:0,with:[`rays`,`motes`,`rings`,`sparks`]}};function hu(e,t,n,r,i={}){let a={id:e,name:t,blurb:n,palette:r,...structuredClone(mu)};for(let[e,t]of Object.entries(i)){let n=e;t&&typeof t==`object`?Object.assign(a[n],structuredClone(t)):a[n]=t}return a}var gu=[hu(`cosmic`,`Cosmic`,`Flowing violet, blue, pink and orange. Expansive and atmospheric.`,[`#9a6bff`,`#3f9dff`,`#ff5fcf`,`#ff9a45`,`#6a5cff`],{act:{sign:`galaxy`,manner:0,with:[`motes`]}}),hu(`electric`,`Electric`,`Sharp arcs, sparks and fast pulses.`,[`#c9f6ff`,`#49c6ff`,`#6f7dff`,`#ffffff`],{act:{sign:`bolt`,manner:0,with:[`arcs`,`sparks`,`rings`]},breath:.55,flow:2.2,body:.85,shell:{level:1,reach:.7,flame:.05},halo:{level:.55,size:.8},rays:{level:.35,from:.7,count:14,sharp:7},ribbons:{level:.7,count:5,turns:1.7,width:.028,speed:2.6,spread:.8,ripple:1.6},motes:{level:.6,count:90,rise:.6,size:.55,swirl:2.4,twinkle:1},streams:{level:.4,count:10,height:.7},rings:{dashes:64,spin:1.4},sparks:{count:130,speed:1.6,crackle:1},arcs:{level:1,from:.12,count:8}}),hu(`solar`,`Solar`,`Warm gold and orange. Radiant, bright, powerful.`,[`#ffd66b`,`#ff9b2f`,`#fff1c2`,`#ff6a21`],{act:{sign:`sun`,manner:0,with:[`rays`,`motes`]},breath:.18,flow:.85,body:.9,shell:{level:1,reach:1.5,flame:.75},halo:{level:1.25,size:1.2},rays:{level:1.15,from:.18,count:12,sharp:2.2},ribbons:{level:.5,count:4,turns:.45,width:.16,speed:.6,ripple:.3},motes:{level:1,count:170,rise:.5,size:.9,swirl:.4,twinkle:.9},streams:{level:.5,count:10},rings:{dashes:0,spin:.1}}),hu(`ethereal`,`Ethereal`,`Soft flowing light and slow, elegant particles.`,[`#c8f4ec`,`#d9c9ff`,`#ffffff`,`#93d6ff`],{act:{sign:`aurora`,manner:0,with:[`motes`]},breath:.12,flow:.4,body:.5,shell:{level:.7,reach:1.2,flame:.1},halo:{level:.9,size:1.25},rays:{level:0,from:1},ribbons:{level:.75,count:5,turns:.5,width:.22,speed:.4,spread:1.15,ripple:.25},motes:{level:1.1,count:240,rise:.1,size:1.25,swirl:.5,twinkle:.7},streams:{level:0,from:1},rings:{level:.5,dashes:0,spin:.05},sparks:{level:.35,count:50,speed:.5}}),hu(`primal`,`Primal`,`Raw, organic energy with heavy pulses.`,[`#ff3d4f`,`#ff7b2b`,`#b5122f`,`#ffc56c`],{act:{sign:`pillar`,manner:1,with:[`streams`,`sparks`,`rings`]},breath:.32,flow:1.4,body:.8,shell:{level:1.3,reach:2.1,flame:1},halo:{level:1,size:.95},rays:{level:0,from:1},ribbons:{level:.75,count:7,turns:.6,width:.07,speed:1.6,spread:.85,ripple:1.4},motes:{level:1,count:160,rise:.65,size:.8,swirl:.6,twinkle:1},streams:{level:1.1,count:22,height:1.3},rings:{level:1.2,dashes:0,spin:.2},sparks:{count:120,speed:1.2,crackle:.25}}),hu(`signature`,`Signature`,`Aura's own six colours, one for each discipline.`,[`#f2c46b`,`#78aeff`,`#ff8463`,`#b79dff`,`#b5db68`,`#56d6bc`],{act:{sign:`wheel`,manner:0,with:[`motes`,`rings`]},body:.6,ribbons:{count:6,turns:.9,width:.085},rays:{level:.4},rings:{dashes:6,spin:.35}}),hu(`lunar`,`Lunar`,`Silver and white: a quiet, precise light.`,[`#ffffff`,`#cfd8ec`,`#8f9ab5`,`#e9eeff`],{act:{sign:`eclipse`,manner:0,with:[`motes`,`rings`]},breath:.16,flow:.7,body:.65,shell:{level:1.1,reach:.6,flame:0},halo:{level:.6,size:.9},rays:{level:.3,from:.7,count:16,sharp:8},ribbons:{level:.7,count:6,turns:1.1,width:.022,speed:.8,ripple:.2},motes:{level:.9,count:200,rise:.12,size:.5,swirl:.8,twinkle:.9},streams:{level:.3,count:8},rings:{dashes:90,spin:.15},sparks:{count:60,speed:.8}}),{...hu(`ignition`,`Ignition`,`Gold fire, close to the body.`,[`#ffd23a`,`#ff9a1f`,`#fff0a8`,`#ff5a1f`],{act:{sign:`blaze`,manner:0,with:[`arcs`,`streams`,`sparks`,`rings`]},breath:.4,flow:1.6,body:.7,shell:{level:1.2,reach:1.1,flame:1},halo:{level:.7,size:.9},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.8,count:120,rise:.8,size:.7,swirl:.3,twinkle:1},streams:{level:1,from:.15,count:18,height:1.1},rings:{level:.8,dashes:0,spin:.2},sparks:{count:130,speed:1.6,crackle:.6},arcs:{level:1,from:.1,count:9}}),universe:`power`},{...hu(`awakened`,`Awakened`,`Jade fire that climbs well above the head.`,[`#7dffcf`,`#1fe0a0`,`#eafff6`,`#16b3d6`],{act:{sign:`nimbus`,manner:0,with:[`streams`,`motes`]},breath:.42,flow:1.8,body:.8,shell:{level:1.3,reach:1.3,flame:1},halo:{level:.8,size:1},rays:{level:.5,from:.5,count:10,sharp:4},ribbons:{level:0,from:1},motes:{level:.9,count:150,rise:.9,size:.7,swirl:.3,twinkle:1},streams:{level:1.2,from:.1,count:24,height:1.5},rings:{level:1,dashes:0,spin:.25},sparks:{count:110,speed:1.4}}),universe:`power`},{...hu(`ascended`,`Ascended`,`Violet and magenta, with the first lightning.`,[`#d07bff`,`#8a4dff`,`#ff6be6`,`#f3e1ff`],{act:{sign:`sphere`,manner:0,with:[`arcs`,`sparks`]},breath:.46,flow:2,body:.85,shell:{level:1.3,reach:1.4,flame:1},halo:{level:.9,size:1.05},rays:{level:.4,from:.6,count:12,sharp:5},ribbons:{level:.5,count:4,turns:1.2,width:.05,speed:2.2,ripple:1.4},motes:{level:.9,count:150,rise:.9,size:.7,swirl:.6,twinkle:1},streams:{level:1.1,from:.1,count:22,height:1.5},rings:{level:1,dashes:24,spin:.8},sparks:{count:120,speed:1.5,crackle:.5},arcs:{level:.6,from:.3,count:5}}),universe:`power`},{...hu(`overdrive`,`Overdrive`,`Crimson fire and white lightning, at full speed.`,[`#ff3355`,`#ff8a5c`,`#ffffff`,`#ff2bd6`],{act:{sign:`pulse`,manner:0,with:[`arcs`,`sparks`,`streams`]},breath:.6,flow:2.4,body:.9,shell:{level:1.4,reach:1.5,flame:1},halo:{level:.9,size:1.05},rays:{level:.5,from:.5,count:14,sharp:6},ribbons:{level:.4,count:4,turns:1.6,width:.03,speed:2.8,ripple:1.8},motes:{level:.9,count:150,rise:1,size:.65,swirl:1.2,twinkle:1},streams:{level:1.2,from:.1,count:26,height:1.6},rings:{level:1.1,dashes:48,spin:1.6},sparks:{count:140,speed:1.8,crackle:1},arcs:{level:1,from:.1,count:10}}),universe:`power`},{...hu(`transcendent`,`Transcendent`,`Silver and blue-white, and quiet: power that no longer needs to shout.`,[`#dfe8ff`,`#8fb0ff`,`#ffffff`,`#5f86ea`,`#c3cfe8`],{act:{sign:`ripple`,manner:0,with:[`motes`]},breath:.14,flow:.8,body:1,shell:{level:1.2,reach:1.2,flame:.5},halo:{level:1.4,size:1.4},rays:{level:1.2,from:.15,count:16,sharp:3},ribbons:{level:.7,count:5,turns:.6,width:.12,speed:.6,ripple:.3},motes:{level:1.1,count:260,rise:.2,size:1,swirl:.5,twinkle:.8},streams:{level:.8,count:18,height:1.3},rings:{level:1,dashes:48,spin:.2},sparks:{count:90,speed:.8}}),universe:`power`},{...hu(`zeno`,`Zeno`,`A galaxy in the shape of a body: violet cloud, stars, and a white edge.`,[`#efe6ff`,`#7a4dff`,`#ffffff`,`#ff6fd0`,`#5f8cff`],{act:{sign:`galaxy`,manner:1,with:[`motes`]},breath:.1,flow:.6,body:.3,shell:{level:.55,reach:1.5,flame:.15},halo:{level:.8,size:1.5},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:1.6,count:260,rise:.12,size:1.25,swirl:.35,twinkle:1.6},streams:{level:0,from:1},rings:{level:.7,dashes:64,spin:.1},sparks:{count:60,speed:.4}}),universe:`power`,cosmos:1},{...hu(`pressure`,`Pressure`,`Heat coming off a body at work. Pale steam, close to the skin.`,[`#e9e2d6`,`#b8ada0`,`#8a8078`,`#ffffff`],{act:{sign:`steam`,manner:0,with:[`streams`]},breath:.26,flow:.9,body:.35,shell:{level:.8,reach:.5,flame:.35},halo:{level:.25,size:.7},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.4,count:60,rise:.5,size:.6,swirl:.2,twinkle:.2},streams:{level:1,from:.1,count:14,height:1.2},rings:{level:.6,dashes:0,spin:0},sparks:{level:0,from:1}}),universe:`iron`},{...hu(`tempered`,`Tempered`,`Ember red under the skin. The floor answers each rep.`,[`#ff5a3c`,`#c2281c`,`#ffb08a`,`#7a1410`],{act:{sign:`steam`,manner:1,with:[`rings`,`sparks`]},breath:.28,flow:1,body:.5,shell:{level:.9,reach:.8,flame:.6},halo:{level:.3,size:.75},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.5,count:70,rise:.6,size:.6,swirl:.2,twinkle:.4},streams:{level:1.1,from:.1,count:16,height:1.2},rings:{level:1,dashes:0,spin:0},sparks:{level:.5,count:50,speed:1}}),universe:`iron`},{...hu(`forged`,`Forged`,`Molten orange and flying sparks.`,[`#ff8a2b`,`#ff3d1f`,`#ffd9a0`,`#a31a0c`],{act:{sign:`strike`,manner:0,with:[`sparks`,`rings`]},breath:.3,flow:1.2,body:.6,shell:{level:1,reach:1.1,flame:.8},halo:{level:.35,size:.8},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.7,count:100,rise:.9,size:.55,swirl:.3,twinkle:.8},streams:{level:1.1,from:.1,count:18,height:1.3},rings:{level:1.1,dashes:0,spin:0},sparks:{level:1,from:.3,count:110,speed:1.4,crackle:.2}}),universe:`iron`},{...hu(`unbroken`,`Unbroken`,`White-hot and still. A hard edge of light.`,[`#ffffff`,`#ffe9dc`,`#ff6b4a`,`#c9c2ba`],{act:{sign:`ripple`,manner:1,with:[`rings`]},breath:.2,flow:.8,body:.75,shell:{level:1.3,reach:.7,flame:.2},halo:{level:.4,size:.8},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.5,count:80,rise:.4,size:.5,swirl:.2,twinkle:.5},streams:{level:.9,from:.1,count:14,height:1.1},rings:{level:1.3,dashes:0,spin:0},sparks:{level:.6,count:60,speed:1}}),universe:`iron`},{...hu(`apex`,`Apex`,`Red and white, in heavy beats. Nothing held back.`,[`#ff1f2e`,`#ffffff`,`#8f0a14`,`#ff7a66`],{act:{sign:`pulse`,manner:1,with:[`streams`,`sparks`,`rings`]},breath:.34,flow:1.5,body:.8,shell:{level:1.4,reach:1.5,flame:1},halo:{level:.45,size:.85},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.7,count:110,rise:.9,size:.6,swirl:.3,twinkle:.8},streams:{level:1.2,from:.1,count:24,height:1.4},rings:{level:1.4,dashes:0,spin:0},sparks:{level:1,from:.3,count:120,speed:1.4,crackle:.3},arcs:{level:.4,from:.6,count:3}}),universe:`iron`},{...hu(`frostbite`,`Frostbite`,`Hard blue ice. Shards thrown out and frozen where they stop.`,[`#9fe8ff`,`#2f9dff`,`#ffffff`,`#0b4fd6`],{act:{sign:`frost`,manner:0,with:[`sparks`,`rings`]},breath:.3,flow:1.3,body:.75,shell:{level:1.2,reach:.7,flame:.1},halo:{level:.7,size:.9},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.7,count:120,rise:.3,size:.7,swirl:.6,twinkle:1,flake:.4},streams:{level:0,from:1},rings:{level:1.1,dashes:6,spin:.1},sparks:{count:130,speed:1.5,crackle:.2}}),universe:`winter`,frost:{kind:`crystal`,level:1}},{...hu(`northern`,`Northern Lights`,`Green, violet and blue, hung in curtains across the dark.`,[`#7dffb2`,`#39d6c8`,`#a56bff`,`#4f8dff`,`#e8fff4`],{act:{sign:`aurora`,manner:1,with:[`motes`]},breath:.12,flow:.5,body:.55,shell:{level:.8,reach:1.3,flame:.1},halo:{level:1,size:1.3},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:.9,count:200,rise:.1,size:.9,swirl:.4,twinkle:.9},streams:{level:0,from:1},rings:{level:.5,dashes:0,spin:.05},sparks:{level:.3,count:50,speed:.5}}),universe:`winter`,frost:{kind:`aurora`,level:.85}},{...hu(`snowstorm`,`Snowstorm`,`Snow on a turning wind, and frost settling on the shoulders.`,[`#f4faff`,`#bfe0ff`,`#8fb8e8`,`#ffffff`],{act:{sign:`snow`,manner:0,with:[`motes`]},breath:.2,flow:1,body:.6,shell:{level:.9,reach:.9,flame:.1},halo:{level:.8,size:1.1},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:1.4,count:260,rise:.22,size:1.5,swirl:1.6,twinkle:.3,fall:1,flake:1},streams:{level:0,from:1},rings:{level:.6,dashes:0,spin:.1},sparks:{level:0,from:1}}),universe:`winter`,frost:{kind:`rime`,level:.75}},{...hu(`crystal`,`Crystal Ice`,`A snow crystal grown arm by arm, clear and exact.`,[`#d8f6ff`,`#7fd6ff`,`#b9a6ff`,`#ffffff`],{act:{sign:`crystal`,manner:0,with:[`rays`,`rings`]},breath:.16,flow:.7,body:.7,shell:{level:1.1,reach:.6,flame:0},halo:{level:.6,size:.9},rays:{level:.5,from:.5,count:6,sharp:9},ribbons:{level:0,from:1},motes:{level:.8,count:160,rise:.12,size:.8,swirl:.5,twinkle:1,flake:1},streams:{level:0,from:1},rings:{dashes:6,spin:.08},sparks:{count:60,speed:.8}}),universe:`winter`,frost:{kind:`crystal`,level:.9}},{...hu(`spirit`,`Christmas Spirit`,`Gold, red and green. A garland of lights, and a warm room behind it.`,[`#ffd27a`,`#e8343a`,`#2fae62`,`#fff3d6`],{act:{sign:`hearth`,manner:0,with:[`motes`,`sparks`]},breath:.18,flow:.8,body:.6,shell:{level:.9,reach:1.1,flame:.3},halo:{level:1.1,size:1.15},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:1,count:170,rise:.25,size:.9,swirl:.5,twinkle:1.2},streams:{level:0,from:1},rings:{level:.7,dashes:12,spin:.2},sparks:{level:.7,count:70,speed:.8}}),universe:`winter`,frost:{kind:`lights`,level:1},muscle:`#ffae3d`},{...hu(`frozen-galaxy`,`Frozen Galaxy`,`Deep blue and white. A sky of ice, in the shape of a body.`,[`#e6f1ff`,`#2a5bd6`,`#ffffff`,`#7fd0ff`,`#5a3fd0`],{act:{sign:`galaxy`,manner:1,with:[`motes`]},breath:.1,flow:.6,body:.35,shell:{level:.6,reach:1.4,flame:.1},halo:{level:.8,size:1.4},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:1.5,count:260,rise:.1,size:1.2,swirl:.35,twinkle:1.6,flake:.6},streams:{level:0,from:1},rings:{level:.7,dashes:64,spin:.1},sparks:{count:60,speed:.4}}),universe:`winter`,cosmos:.92},{...hu(`blizzard`,`Blizzard`,`White and silver, driven flat. Nothing stands still in it.`,[`#ffffff`,`#dfe8f2`,`#a9b8c8`,`#f2f7ff`],{act:{sign:`snow`,manner:1,with:[`motes`,`sparks`]},breath:.5,flow:2.2,body:.85,shell:{level:1.3,reach:1.2,flame:.4},halo:{level:.9,size:1.1},rays:{level:0,from:1},ribbons:{level:0,from:1},motes:{level:1.6,count:260,rise:.7,size:1.2,swirl:3.4,twinkle:.2,fall:1,flake:.7},streams:{level:0,from:1},rings:{level:1,dashes:0,spin:.6},sparks:{count:140,speed:1.9,crackle:.4}}),universe:`winter`,frost:{kind:`rime`,level:1}},{...hu(`solstice`,`Winter Solstice`,`Violet and blue under a low sun in its ring of ice. The longest night, and the turn of it.`,[`#c9b8ff`,`#6f6bff`,`#ffd9f2`,`#3fa0ff`,`#f4eeff`],{act:{sign:`solstice`,manner:0,with:[`motes`,`rings`]},breath:.1,flow:.45,body:.6,shell:{level:.9,reach:1.2,flame:.1},halo:{level:1.1,size:1.3},rays:{level:.4,from:.6,count:8,sharp:5},ribbons:{level:0,from:1},motes:{level:1,count:220,rise:.08,size:1.1,swirl:.3,twinkle:1.2,flake:.3},streams:{level:0,from:1},rings:{level:.9,dashes:90,spin:.06},sparks:{level:.3,count:40,speed:.4}}),universe:`winter`,frost:{kind:`aurora`,level:.6}}],_u=Object.fromEntries(gu.map(e=>[e.id,e])),vu=`
uniform vec3 uPal[6];
uniform float uPalN, uTime, uIntensity, uPulse, uBurst, uSurge, uBase, uFloor, uPaint;
uniform vec3 uSize;
vec3 pal(float x) {
  float f = fract(x) * uPalN;
  int i = int(floor(f));
  int j = int(mod(float(i + 1), uPalN));
  return mix(uPal[i], uPal[j], smoothstep(0.0, 1.0, fract(f)));
}
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`;function yu(e,t,n,r,i={}){let a={...e};for(let[e,n]of Object.entries(t))a[e]={value:n};let o=`${r.replace(`void main()`,`void lit()`)}
    void main() {
      lit();
      if (uPaint > 0.5) {
        vec3 c = gl_FragColor.rgb;
        float pale = min(c.r, min(c.g, c.b));
        // What was a white-hot core has no white to be on paper: it takes the colour, deepened.
        c = mix(c, c * c * 0.9, 0.55) * (1.0 - 0.35 * pale);
        gl_FragColor = vec4(c, min(1.0, gl_FragColor.a * 1.1));
      }
    }`;return new oi({uniforms:a,vertexShader:`${vu}\n${n}`,fragmentShader:`${vu}\n${o}`,transparent:!0,depthWrite:!1,blending:2,side:2,...i})}var bu=(e,t)=>{let n=new Float32Array(e*t);for(let e=0;e<n.length;e++)n[e]=Math.random();return n},xu=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Su=1.2,Cu=[`rays`,`ribbons`,`motes`,`streams`,`rings`,`arcs`,`sparks`],wu=2.8,Tu=.75,Eu=12,Du=56,Ou=260,ku=140,Au=4,ju=24,Mu=10,Nu=14,Pu=class{group=new _i;world=new _i;actor;shared;parts={};waves=[-99,-99,-99,-99];theme;tuning={};time=0;clock=0;level=0;pulse=0;burstAge=99;chargeAge=-1;arcClock=0;centre=new L;size=new L(.45,1.9,.45);heading=0;base=0;measured=!1;shells=[];sign;arcs;constructor(e){this.actor=e;let t=this.shared={uPal:{value:Array.from({length:6},()=>new B(1,1,1))},uPalN:{value:4},uTime:{value:0},uIntensity:{value:0},uPulse:{value:0},uBurst:{value:99},uSurge:{value:0},uBase:{value:0},uFloor:{value:.004},uSize:{value:this.size},uPaint:{value:0}},n=(e,...t)=>{let n={value:0};for(let e of t)e.material.uniforms.uGain=n,e.frustumCulled=!1,e.visible=!1;this.parts[e]={objects:t,gain:n}},r=e=>yu(t,{uReach:.01,uFlame:0,uPower:e?2.2:1.4,uInner:+!!e},`
      #include <common>
      #include <skinning_pars_vertex>
      ${lu}
      uniform float uReach, uFlame, uInner;
      varying float vEdge, vY, vLick;
      void main() {
        vec3 objectNormal = normal;
        #include <skinbase_vertex>
        ${uu}
        #include <skinnormal_vertex>
        vec3 transformed = position;
        #include <skinning_vertex>
        vec3 n = normalize(objectNormal);
        vec4 w = modelMatrix * vec4(transformed, 1.0);
        float lick = noise(vec3(w.xz * 6.0, w.y * 3.4 - uTime * 1.9));
        float reach = uReach * mix(2.6, 1.0, uInner) * (1.0 + uFlame * (lick * 2.6 - 0.6) * (1.0 - uInner));
        transformed += n * reach + vec3(0.0, uFlame * uReach * lick * 2.2 * (1.0 - uInner), 0.0);
        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
        vEdge = 1.0 - abs(dot(normalize(normalMatrix * n), normalize(-mv.xyz)));
        vY = w.y; vLick = lick;
        gl_Position = projectionMatrix * mv;
      }`,`
      uniform float uGain, uPower, uFlame, uInner;
      varying float vEdge, vY, vLick;
      void main() {
        float a = pow(vEdge, uPower) * uGain * mix(0.55 + 0.75 * mix(1.0, vLick, uFlame), 1.0, uInner);
        vec3 c = mix(pal(vY * 0.3 + uTime * 0.04 + vLick * 0.25), uPal[0], uInner * 0.6);
        gl_FragColor = vec4(c, a);
      }`),i=[];for(let t of e.meshes)for(let e of[!0,!1]){let n=new Ni(t.geometry,r(e));n.bind(t.skeleton,t.bindMatrix),t.parent.add(n),this.shells.push(n),i.push(n)}n(`shell`,...i);let a=(e,n)=>new V(new Oa(1,1),yu(t,n,`varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,e)),o=a(`
      uniform float uGain; varying vec2 vP;
      void main() {
        float r = length(vP * vec2(1.0, 0.86));
        float n = noise(vec3(vP * 2.4 + vec2(0.0, -uTime * 0.32), uTime * 0.11));
        float a = exp(-r * r * 4.2) * (0.5 + 0.7 * n) * uGain * (0.75 + 0.25 * uPulse) * smoothstep(1.0, 0.72, max(abs(vP.x), abs(vP.y)));
        gl_FragColor = vec4(mix(uPal[0], pal(0.28 + 0.3 * n + r * 0.3), smoothstep(0.05, 0.75, r)), a * 0.42);
      }`,{}),s=a(`
      uniform float uGain, uCount, uSharp; varying vec2 vP;
      void main() {
        float r = length(vP), ang = atan(vP.y, vP.x);
        float ray = pow(0.5 + 0.5 * sin(ang * uCount + uTime * 0.22) * sin(ang * (uCount * 0.618 + 2.0) - uTime * 0.16 + 1.3), uSharp);
        float fall = exp(-r * (3.8 - 2.0 * uSurge)) * smoothstep(0.03, 0.22, r) * smoothstep(1.0, 0.7, r);
        gl_FragColor = vec4(mix(pal(ang * 0.159 + 0.1), vec3(1.0), 0.35), ray * fall * uGain * 0.9);
      }`,{uCount:9,uSharp:3});o.renderOrder=-3,s.renderOrder=-3,n(`halo`,o),n(`rays`,s),this.world.add(o,s);let c=a(`
      uniform float uGain, uKind, uManner; varying vec2 vP;
      float band(float r, float R, float w) { float d = (r - R) / w; return exp(-d * d); }
      void main() {
        if (uKind < 0.5) discard;
        vec2 q = vP * 1.6;
        float b = uBurst;
        float inn = smoothstep(0.0, 0.12, b);
        float fade = 1.0 - smoothstep(1.5, 2.7, b);
        float grow = 1.0 - exp(-b * 2.4);
        float r = length(q), ang = atan(q.y, q.x);
        vec3 col = vec3(1.0); float a = 0.0;

        if (uKind > 14.5) {
          // ── Winter ──
          if (uKind < 15.5) {
            // Frost: shards of ice are thrown out of the body and freeze where they stop; a moment later light runs out along them and they break up.
            vec2 d2 = q - vec2(0.0, 0.05);
            float er = length(d2), eth = atan(d2.y, d2.x);
            float ice = 0.0, lit = 0.0;
            for (int i = 0; i < 14; i++) {
              float fi = float(i);
              float h1 = hash(vec3(fi, 3.0, 1.0)), h2 = hash(vec3(fi, 8.0, 5.0));
              float at = (fi + 0.7 * h1) / 14.0 * 6.2832;
              float reach = (0.42 + 0.78 * h2) * (1.0 - exp(-b * (5.0 + 5.0 * h1)));
              float turn = mod(eth - at + 3.1416, 6.2832) - 3.1416;
              float across = abs(turn) * er, along = er / max(reach, 0.001);
              // A spike: wide where it leaves the body, a point at its tip.
              float w = (0.04 + 0.035 * h1) * (1.0 - along);
              float shard = smoothstep(w, w * 0.6, across) * step(along, 1.0) * smoothstep(0.03, 0.12, er);
              // One face of it is in the light, the other in its own shadow, with a bright edge between them.
              float face = turn > 0.0 ? 1.0 : 0.42;
              float ridge = exp(-across * 150.0) * step(along, 1.0);
              float run = band(along, fract(b * 0.9 + h2), 0.08);
              ice = max(ice, shard * face);
              lit = max(lit, shard * (ridge * 0.9 + run * 0.8));
            }
            float breakup = 1.0 - 0.6 * smoothstep(1.4, 2.4, b) * noise(vec3(q * 22.0, 1.0));
            float flash = exp(-b * 6.0) * exp(-er * er * 3.0);
            float chill = exp(-er * er * 2.2) * 0.22;
            col = mix(mix(uPal[3], uPal[1], ice), vec3(1.0), min(1.0, lit + flash));
            a = ((ice * 0.85 + lit) * breakup + flash + chill) * inn * fade;
          } else if (uKind < 16.5) {
            // Crystal: a snow crystal grows behind the body, six arms at once, each putting out its branches as it passes them.
            vec2 d2 = q - vec2(0.0, 0.12);
            float cr = length(d2), ca = atan(d2.y, d2.x) + 1.5708 + 0.05 * sin(uTime * 0.2);
            float a6 = abs(mod(ca, 1.0472) - 0.5236);
            vec2 f = vec2(cos(a6), sin(a6)) * cr;
            float R = 1.02 * grow;
            float line = smoothstep(0.013, 0.004, f.y) * step(f.x, R);
            float soft = exp(-f.y * 26.0) * step(f.x, R) * 0.22;
            for (int i = 1; i <= 5; i++) {
              float s0 = float(i) * 0.165;
              float len = (0.26 - 0.036 * float(i)) * smoothstep(s0, s0 + 0.16, R);
              vec2 o = f - vec2(s0, 0.0);
              vec2 dir = vec2(0.5, 0.866);
              float t = clamp(dot(o, dir), 0.0, len);
              float dist = length(o - dir * t);
              line = max(line, smoothstep(0.011, 0.003, dist) * step(0.001, len));
              soft += exp(-dist * 30.0) * 0.1 * step(0.001, len);
              // A second, smaller twig halfway along each branch.
              vec2 o2 = o - dir * len * 0.55;
              float t2 = clamp(o2.x, 0.0, len * 0.4);
              line = max(line, smoothstep(0.009, 0.003, length(o2 - vec2(t2, 0.0))) * step(0.001, len) * 0.9);
            }
            // The plate at its heart: two six-sided rings.
            float hex = max(f.x, f.x * 0.5 + f.y * 0.866);
            line = max(line, max(band(hex, 0.13 * grow, 0.006), band(hex, 0.07 * grow, 0.005) * 0.8));
            float shine = 0.75 + 0.25 * sin(cr * 26.0 - uTime * 2.0 - b * 5.0);
            float tips = exp(-pow((cr - R) * 16.0, 2.0)) * smoothstep(0.02, 0.0, f.y) * 1.5;
            col = mix(pal(cr * 0.5 + 0.1), vec3(1.0), min(1.0, line * 0.85 + tips));
            a = (line * shine + soft + tips) * inn * fade;
          } else if (uKind < 17.5) {
            // Snow: the air round the body starts to turn and the snow goes with it. (Manner 1: a blizzard, driven flat across the picture.)
            vec2 d2 = q - vec2(0.0, 0.05);
            float sr = length(d2), sa = atan(d2.y, d2.x);
            float wind = 0.0, flakes = 0.0;
            if (uManner < 0.5) {
              float spin = sa + sr * 2.6 - uTime * 1.5 - b * 1.6;
              float gust = noise(vec3(cos(spin) * 2.0, sin(spin) * 2.0, sr * 3.0 - uTime * 0.3));
              wind = pow(0.5 + 0.5 * sin(spin * 3.0 + gust * 5.0), 3.0) * smoothstep(0.12, 0.4, sr) * smoothstep(1.3 * (0.35 + 0.65 * grow), 0.25, sr);
              for (int l = 0; l < 2; l++) {
                float K = l == 0 ? 26.0 : 44.0;
                vec2 g = vec2((spin + float(l) * 1.7) / 6.2832 * K, sr * (l == 0 ? 11.0 : 19.0) - uTime * 0.25);
                vec2 id = vec2(mod(floor(g.x), K), floor(g.y));
                vec2 fr = fract(g) - 0.5;
                float hh = hash(vec3(id, 3.0 + float(l)));
                vec2 off = (vec2(hash(vec3(id, 11.0)), hash(vec3(id, 17.0))) - 0.5) * 0.6;
                flakes += step(0.5, hh) * smoothstep(0.26, 0.0, length(fr - off)) * (0.5 + 0.5 * hh);
              }
              flakes *= smoothstep(0.1, 0.3, sr) * smoothstep(1.45 * (0.35 + 0.65 * grow), 0.5, sr);
            } else {
              float lean = q.y + q.x * 0.22;
              float gust = noise(vec3(q.x * 1.6 - uTime * 2.6, lean * 3.0, uTime * 0.5));
              wind = pow(noise(vec3(q.x * 2.4 - uTime * 4.2, lean * 9.0 + gust * 2.0, 2.0)), 2.2) * 1.5;
              for (int l = 0; l < 3; l++) {
                float sp = 5.0 + 3.5 * float(l);
                vec2 g = vec2(q.x * (5.0 + 3.0 * float(l)) - uTime * sp, lean * (15.0 + 8.0 * float(l)) + gust * 1.5);
                // Each row starts somewhere of its own along the wind, so the streaks never line up in columns.
                g.x += hash(vec3(floor(g.y), 21.0, float(l))) * 9.0;
                vec2 id = floor(g), fr = fract(g) - 0.5;
                float hh = hash(vec3(id, 5.0 + float(l)));
                float off = (hash(vec3(id, 13.0)) - 0.5) * 0.6;
                // Driven snow is a streak, not a flake.
                flakes += step(0.45, hh) * smoothstep(0.42, 0.0, abs(fr.x)) * smoothstep(0.16, 0.0, abs(fr.y - off * 0.5)) * (0.4 + 0.6 * hh);
              }
              float whiteout = exp(-b * 1.6) * 0.5;
              wind += whiteout;
              float span = smoothstep(1.6 * (0.3 + 0.7 * grow), 0.2, abs(q.x)) * smoothstep(1.15, 0.5, abs(q.y - 0.05));
              wind *= span; flakes *= span;
            }
            col = mix(uPal[1], vec3(1.0), min(1.0, flakes + wind * 0.3));
            a = (wind * 0.42 + min(flakes, 1.4) * 0.95) * inn * fade;
          } else if (uKind < 18.5) {
            // Hearth: a warm light comes up behind the body, a garland of small lights is lit round it one after another, and a star above.
            vec2 d2 = q - vec2(0.0, 0.08);
            float hr = length(d2), ha = atan(d2.y, d2.x);
            float warm = exp(-hr * hr * 2.6) * (0.5 + 0.08 * sin(uTime * 2.3) + 0.05 * noise(vec3(uTime * 5.0, 1.0, 2.0)));
            float t = fract(0.25 - ha / 6.2832);
            float N = 20.0, k = floor(t * N), u = fract(t * N) - 0.5;
            // The garland hangs in shallow loops between the lights.
            float R = (0.42 + 0.26 * grow) * (1.0 - 0.035 * cos(u * 6.2832));
            float cord = band(hr, R, 0.006) * 0.3;
            float arc = u * 6.2832 * R / N, radial = hr - R * (1.0 + 0.035);
            float dd = arc * arc + radial * radial;
            float h = hash(vec3(k, 4.0, 9.0));
            float on = smoothstep(k / N, k / N + 0.05, b * 0.9) * (0.72 + 0.28 * sin(uTime * (2.0 + 4.0 * h) + h * 30.0));
            float bulb = (exp(-dd * 2600.0) + 0.5 * exp(-dd * 260.0)) * on;
            float which = mod(k, 3.0);
            vec3 hue = which < 0.5 ? uPal[1] : which < 1.5 ? uPal[0] : uPal[2];
            vec2 s2 = q - vec2(0.0, 0.2 + 0.7 * grow);
            float star = min(2.0, 0.0016 / (abs(s2.x) * abs(s2.y) + 0.0009)) * exp(-length(s2) * 7.0) * smoothstep(0.7, 1.3, b + 0.3) + exp(-dot(s2, s2) * 500.0);
            vec3 sum = uPal[0] * warm + hue * bulb * 1.6 + vec3(1.0) * bulb * 0.5 + uPal[2] * cord + mix(uPal[0], vec3(1.0), 0.6) * star;
            a = max(sum.r, max(sum.g, sum.b));
            col = sum / max(a, 0.001);
            a *= inn * fade;
          } else {
            // Solstice: a low pale sun rises behind the body in its ring of ice, with a mock sun either side and a pillar of light through it.
            vec2 c0 = vec2(0.0, mix(-0.12, 0.2, grow));
            vec2 d2 = q - c0;
            float sr = length(d2), R = 0.64;
            float disc = smoothstep(0.15, 0.13, sr);
            float glow = exp(-sr * sr * 7.0) * 0.55;
            float ring = band(sr, R, 0.016) + 0.35 * band(sr, R + 0.02, 0.07);
            float dogs = exp(-pow(d2.y * 8.0, 2.0)) * band(abs(d2.x), R, 0.04) * 1.6;
            float tails = exp(-abs(d2.y) * 22.0) * smoothstep(R, R + 0.05, abs(d2.x)) * exp(-(abs(d2.x) - R) * 3.2) * 0.6;
            float pillar = exp(-abs(d2.x) * 24.0) * exp(-abs(d2.y) * 1.5) * 0.7;
            float upper = band(length(q - c0 - vec2(0.0, R * 2.0)), R, 0.012) * smoothstep(R * 0.72, R * 1.02, d2.y) * 0.9;
            float haze = 0.75 + 0.25 * noise(vec3(q * 5.0, uTime * 0.15));
            // The inside of the ring is warm, the outside cold, as ice breaks the light.
            vec3 ringCol = mix(uPal[2], uPal[3], smoothstep(R - 0.02, R + 0.03, sr));
            vec3 sum = mix(uPal[4], vec3(1.0), 0.6) * (disc + glow + pillar) + ringCol * (ring + upper) * haze + mix(uPal[2], vec3(1.0), 0.5) * (dogs + tails);
            a = max(sum.r, max(sum.g, sum.b));
            col = sum / max(a, 0.001);
            a *= inn * fade;
          }
        } else if (uKind < 1.5) {
          // Galaxy: a spiral disc seen at a slant opens behind the body, and its stars come out. (Manner 1: wider, slower, more stars.)
          vec2 g = vec2(q.x, (q.y - 0.05) * mix(2.1, 1.7, uManner));
          float gr = length(g) / ((0.4 + 0.8 * grow) * mix(1.0, 1.3, uManner)), ga = atan(g.y, g.x);
          float arms = pow(0.5 + 0.5 * cos(2.0 * (ga + log(gr + 0.06) * 2.6) - uTime * 0.9 - b * 2.0), 2.5);
          float dust = 0.55 + 0.45 * noise(vec3(g * 6.0, uTime * 0.2));
          float disc = exp(-gr * gr * 2.6) * arms * dust;
          float core = exp(-gr * gr * 26.0);
          float cells = mix(40.0, 54.0, uManner);
          float h = hash(vec3(floor(q * cells), 7.0));
          float star = step(mix(0.975, 0.955, uManner), h) * (0.5 + 0.5 * sin(uTime * (2.0 + 6.0 * h) + h * 90.0)) * smoothstep(0.4, 0.0, length(fract(q * cells) - 0.5)) * exp(-gr * 0.8);
          col = mix(pal(gr * 0.5 + ga * 0.159), vec3(1.0), min(1.0, core * 0.8 + star));
          a = (disc * 1.5 + core * 0.9 + star) * inn * fade;
        } else if (uKind < 2.5) {
          // Bolt: the body is where the lightning comes from. Forked arcs leap out of the chest in every direction, never the same twice, with a flash.
          vec2 d2 = q - vec2(0.0, 0.1);
          float er = length(d2), eth = atan(d2.y, d2.x);
          float flick = floor(b * 13.0);
          float sum = 0.0;
          for (int i = 0; i < 8; i++) {
            float fi = float(i);
            float seed = fi * 5.17 + flick * 2.3;
            float h1 = hash(vec3(seed, 1.0, 2.0)), h2 = hash(vec3(seed, 4.0, 9.0));
            float reach = (0.5 + 0.85 * h2) * (0.55 + 0.45 * grow);
            // Each arc wanders off its line more the further out it gets, in large kinks and small ones.
            float wander = ((noise(vec3(er * 4.5, seed, 0.0)) - 0.5) * 1.1 + (noise(vec3(er * 15.0, seed, 3.0)) - 0.5) * 0.3) * smoothstep(0.0, 0.35, er);
            float at = (fi + h1) / 8.0 * 6.2832 + wander;
            float da = abs(mod(eth - at + 3.1416, 6.2832) - 3.1416);
            float d = da * er;
            float taper = smoothstep(reach, reach * 0.55, er) * smoothstep(0.03, 0.12, er);
            sum += step(0.22, h1) * (0.0075 / (d + 0.005)) * exp(-d * 6.0) * taper;
            // A fork leaves it part of the way out.
            float fat = at + (h2 - 0.5) * 1.3 * smoothstep(reach * 0.4, reach, er);
            float fd = abs(mod(eth - fat + 3.1416, 6.2832) - 3.1416) * er;
            sum += step(0.5, h2) * (0.0035 / (fd + 0.004)) * exp(-fd * 9.0) * taper * smoothstep(reach * 0.4, reach * 0.5, er);
          }
          float flash = exp(-b * 7.0) * exp(-er * er * 2.4);
          float charge = exp(-er * er * 9.0) * 0.25 * (0.6 + 0.4 * sin(uTime * 40.0));
          col = mix(uPal[1], vec3(1.0), 0.72);
          a = (min(sum, 2.5) * 0.9 * (1.0 - smoothstep(1.2, 1.9, b)) + flash + charge * fade) * inn;
        } else if (uKind < 3.5) {
          // Sun: it rises behind the shoulders, a bright disc with a turning corona, and the body stands against it.
          vec2 d2 = q - vec2(0.0, mix(-0.3, 0.2, grow));
          float R = 0.46, sr = length(d2), sa = atan(d2.y, d2.x);
          float disc = smoothstep(R + 0.012, R - 0.012, sr);
          float limb = 0.5 + 0.5 * sqrt(max(0.0, 1.0 - (sr / R) * (sr / R)));
          float boil = 0.8 + 0.2 * noise(vec3(d2 * 9.0, uTime * 0.6));
          float beams = pow(0.5 + 0.5 * sin(sa * 12.0 + uTime * 0.35) * sin(sa * 7.0 - uTime * 0.22 + 1.0), 2.0);
          float corona = step(R, sr) * exp(-(sr - R) * (5.5 - 3.0 * beams)) * (0.4 + 0.6 * beams);
          col = mix(uPal[1], uPal[2], disc * limb);
          a = (disc * limb * boil * 0.8 + corona * 0.85) * inn * fade;
        } else if (uKind < 4.5) {
          // Aurora: curtains of light hang in an arch behind the shoulders, like wings, and sway.
          // (Manner 1: the northern lights themselves. Three curtains across the whole sky, each bright along its hem and fading upward in rays.)
          if (uManner > 0.5) {
            float acc = 0.0; vec3 sum = vec3(0.0);
            for (int l = 0; l < 3; l++) {
              float fl = float(l);
              float hem = -0.2 + 0.2 * fl + 0.16 * sin(q.x * (1.6 + 0.5 * fl) + uTime * (0.35 + 0.1 * fl) + fl * 2.1) + 0.1 * noise(vec3(q.x * 3.0 + fl * 9.0, uTime * 0.25, fl));
              float h = q.y - hem;
              float tall = (0.55 + 0.5 * noise(vec3(q.x * 2.0 - uTime * 0.15, fl * 5.0, 1.0))) * (0.3 + 0.7 * grow);
              float rays = 0.5 + 0.5 * noise(vec3(q.x * 24.0 + fl * 13.0, uTime * 0.5, fl));
              float v = (smoothstep(-0.02, 0.02, h) * exp(-max(h, 0.0) / tall * 2.4) * rays + exp(-pow(h * 36.0, 2.0)) * 0.55) * smoothstep(1.75, 1.0, abs(q.x));
              sum += mix(uPal[0], mix(uPal[2], uPal[3], fl * 0.5), smoothstep(0.0, tall * 0.75, h)) * v;
              acc += v;
            }
            col = sum / max(acc, 0.001);
            a = min(acc, 1.5) * 0.9 * inn * fade;
          } else {
          float arch = q.y + 0.22 * q.x * q.x;
          float sway = q.x * 2.2 + 0.35 * sin(q.y * 2.4 + uTime * 0.7) + uTime * 0.12;
          float fold = noise(vec3(sway * 1.3, uTime * 0.18, 0.0));
          float streak = 0.5 + 0.5 * noise(vec3(sway * 9.0, q.y * 0.6, uTime * 0.3));
          float top = 0.5 + 0.9 * fold * grow;
          float curtain = smoothstep(-0.3, 0.35, arch) * smoothstep(top, top - 0.8, arch) * pow(fold, 1.3) * streak;
          col = pal(fold * 0.9 + q.x * 0.15 + 0.1);
          a = curtain * (0.3 + 0.7 * smoothstep(0.08, 0.3, abs(q.x))) * 1.7 * smoothstep(1.6, 1.1, abs(q.x)) * inn * fade;
          }
        } else if (uKind < 5.5) {
          // Pillar: fire goes up from the floor through the body, far above the head. (Manner 1: an eruption, wider and rougher.)
          float y0 = q.y + 0.5;
          float H = (0.8 + 1.3 * grow) * (1.0 - 0.6 * smoothstep(1.3, 2.6, b));
          float n = noise(vec3(q.x * 5.0, q.y * 2.6 - uTime * 3.4, uTime * 0.5));
          float n2 = noise(vec3(q.x * 14.0, q.y * 6.0 - uTime * 6.5, 2.0));
          float w = mix(0.3, 0.52, uManner) * (1.0 - 0.6 * smoothstep(0.0, H + 0.5, y0));
          float edge = abs(q.x) + (n - 0.5) * mix(0.2, 0.5, uManner) + (n2 - 0.5) * 0.08;
          float column = smoothstep(w, w * 0.2, edge) * (1.0 - smoothstep(H * 0.5, H + 0.45, y0 + (n - 0.5) * 0.7));
          col = mix(pal(0.08 + y0 * 0.3), vec3(1.0), pow(column, 3.0) * 0.6);
          a = min(1.0, column * 1.25) * inn * fade;
        } else if (uKind < 6.5) {
          // Wheel: the six discipline colours light one after another round a ring, each with its beam.
          vec2 d2 = q - vec2(0.0, 0.22);
          float wr = length(d2);
          float t = fract(0.25 - atan(d2.y, d2.x) / 6.2832);
          float seg = floor(t * 6.0), sc = fract(t * 6.0) - 0.5;
          float lit = smoothstep(seg / 6.0, seg / 6.0 + 0.1, b * 1.9);
          float R = 0.44 + 0.2 * grow;
          float rim = (band(wr, R, 0.013) + 0.35 * band(wr, R, 0.05)) * smoothstep(0.5, 0.44, abs(sc));
          float beam = exp(-sc * sc * 70.0) * smoothstep(R, R + 0.04, wr) * exp(-(wr - R) * 2.4);
          float wedge = step(wr, R) * exp(-(R - wr) * 5.0) * 0.16;
          col = mix(uPal[int(seg)], vec3(1.0), 0.25 * rim);
          a = lit * (rim + beam * 0.85 + wedge) * inn * fade;
        } else if (uKind < 7.5) {
          // Eclipse: a full moon rises, a shadow crosses it, and what is left is a ring of white fire.
          vec2 d2 = q - vec2(0.0, mix(-0.05, 0.3, grow));
          float R = 0.44, mr = length(d2);
          float slide = mix(0.8, 0.0, smoothstep(0.15, 1.15, b));
          float moon = smoothstep(R + 0.01, R - 0.01, mr);
          float shadow = smoothstep(R * 0.97 + 0.01, R * 0.97 - 0.01, length(d2 - vec2(slide, slide * 0.25)));
          float face = moon * (1.0 - shadow) * (0.7 + 0.3 * noise(vec3(d2 * 7.0, 3.0)));
          float total = smoothstep(0.9, 1.2, b);
          float rim = band(mr, R, 0.012) * (0.6 + 2.2 * total);
          float glow = step(R, mr) * exp(-(mr - R) * 5.0) * 0.4 * total;
          col = mix(uPal[1], vec3(1.0), 0.65);
          a = (face * 0.7 + rim * 0.8 + glow) * inn * fade;
        } else if (uKind < 8.5) {
          // Nimbus: a ring of fine light opens behind the head, ring within ring, turning slowly.
          vec2 d2 = q - vec2(0.0, 0.3);
          float nr = length(d2) / (0.3 + 0.7 * grow), na = atan(d2.y, d2.x) + uTime * 0.12;
          float circles = band(nr, 0.42, 0.012) + band(nr, 0.6, 0.008) + 0.7 * band(nr, 0.86, 0.006);
          float fine = pow(abs(cos(na * 12.0)), 40.0) * smoothstep(0.42, 0.46, nr) * smoothstep(0.86, 0.8, nr);
          float points = pow(abs(cos(na * 6.0 + 0.26)), 14.0) * smoothstep(0.86, 0.9, nr) * exp(-(nr - 0.86) * 4.0);
          col = mix(uPal[0], vec3(1.0), 0.45);
          a = (circles + fine * 0.8 + points * 0.6 + exp(-nr * nr * 5.0) * 0.3) * inn * fade;
        } else if (uKind < 9.5) {
          // Sphere: a ball of force grows out of the chest until it is past the edge of sight, cracked through with light.
          vec2 d2 = q - vec2(0.0, 0.08);
          float sr = length(d2), R = 0.12 + 1.05 * (1.0 - exp(-b * 1.7));
          float rim = band(sr, R, 0.016 + 0.02 * R);
          float cracks = pow(1.0 - abs(noise(vec3(d2 * 4.0, uTime * 0.8)) * 2.0 - 1.0), 14.0);
          float inside = smoothstep(R, R - 0.05, sr) * (0.08 + 0.55 * cracks) * (0.35 + 0.65 * sr / R);
          col = mix(uPal[1], uPal[3], rim);
          a = (rim * 1.1 + inside) * inn * (1.0 - smoothstep(1.3, 2.4, b));
        } else if (uKind < 10.5) {
          // Pulse: ring after ring races out of the body, faster than they can be counted. (Manner 1: three heavy beats.)
          float pr = length(q * vec2(1.0, 0.85));
          float freq = mix(22.0, 8.0, uManner), speed = mix(2.6, 1.25, uManner);
          float waves = pow(0.5 + 0.5 * cos((pr - b * speed) * freq), mix(7.0, 3.5, uManner));
          float front = smoothstep(b * speed + 0.05, b * speed - 0.1, pr);
          float rush = pow(noise(vec3(q.x * 26.0, q.y * 1.5 - uTime * 7.0, 1.0)), 5.0) * exp(-abs(q.x) * 2.4) * (1.0 - uManner);
          col = mix(uPal[0], vec3(1.0), 0.2 + 0.5 * waves * uManner);
          a = (waves * front * exp(-pr * mix(1.5, 1.0, uManner)) * mix(0.9, 1.5, uManner) + rush * 1.2) * inn * fade;
        } else if (uKind < 11.5) {
          // Ripple: one ring leaves the body, quietly, and a veil of silver shimmers where it stood. (Manner 1: a hard white edge and nothing else.)
          float R = 0.2 + 1.2 * (1.0 - exp(-b * 1.5));
          float line = mix(band(r, R, 0.03), smoothstep(R - 0.04, R - 0.034, r) * smoothstep(R + 0.006, R, r) + 0.7 * smoothstep(R * 0.72 - 0.014, R * 0.72 - 0.01, r) * smoothstep(R * 0.72 + 0.004, R * 0.72, r), uManner);
          float haze = noise(vec3(q.x * 5.0, q.y * 2.0 - uTime * 1.1, uTime * 0.25));
          float veil = exp(-q.x * q.x * 9.0) * smoothstep(-0.5, 0.0, q.y) * smoothstep(1.5, 0.4, q.y) * haze * 0.5 * (1.0 - uManner);
          float glint = step(0.975, hash(vec3(floor(q * 30.0), floor(uTime * 4.0)))) * pow(max(0.0, 1.0 - 2.4 * length(fract(q * 30.0) - 0.5)), 2.0) * exp(-r * 1.2) * (1.0 - uManner);
          col = mix(uPal[0], vec3(1.0), 0.5);
          a = (line * (1.0 - smoothstep(0.9, 1.4, R)) + veil + glint * 0.8) * inn * fade;
        } else if (uKind < 12.5) {
          // Steam: it comes off the body in a rush and climbs, widening, the way it does off hot iron. (Manner 1: lit red from below, as at a quench.)
          float y0 = q.y + 0.5;
          float rise = uTime * 1.5 + b * 0.8;
          float n1 = noise(vec3(q.x * 3.4, q.y * 1.1 - rise, uTime * 0.3));
          float n2 = noise(vec3(q.x * 6.5 + n1 * 1.5, q.y * 2.2 - rise * 1.8, 4.0));
          float n3 = noise(vec3(q.x * 5.5 - n1, q.y * 1.6 - rise * 1.3, 9.0));
          float billow = smoothstep(0.2, 0.62, n1 * 0.5 + n2 * 0.2 + n3 * 0.4);
          float spread = 0.28 + 0.5 * smoothstep(0.0, 1.6, y0);
          float mask = smoothstep(spread, spread * 0.3, abs(q.x)) * smoothstep(0.0, 0.25, y0) * (1.0 - smoothstep(0.5 + 1.3 * grow, 0.9 + 1.4 * grow, y0));
          col = mix(mix(uPal[0], uPal[1], n2), mix(uPal[0], vec3(1.0), 0.7), uManner * smoothstep(0.2, 1.2, y0));
          a = billow * mask * 0.85 * inn * fade;
        } else if (uKind > 13.5) {
          // Blaze: a wall of fire stands round the body in spikes, beating, far above the head, with white lightning through it and down the sky behind.
          float y0 = q.y + 0.5;
          float beat = 0.5 + 0.5 * sin(uTime * 17.0);
          float swell = (0.72 + 0.28 * grow) * (1.0 + 0.07 * beat);
          // Its outline: widest at the hips and shoulders, drawn up to a point well above the head.
          float H = 1.95 * swell;
          float body = 0.46 * swell * pow(max(0.0, 1.0 - y0 / H), 0.62) * smoothstep(-0.03, 0.2, y0);
          // Spikes: teeth that lean up and out, large ones and small ones, climbing all the time.
          // The two sides are out of step and never quite regular, so it reads as fire and not as a pattern.
          float side = step(0.0, q.x);
          float lean = y0 * 3.1 - abs(q.x) * 2.3 + side * 0.41 + (noise(vec3(y0 * 1.7, side * 5.0, uTime * 0.6)) - 0.5) * 0.9;
          float big = abs(fract(lean - uTime * 1.7) - 0.5) * 2.0;
          float small = abs(fract(lean * 2.7 + 0.3 - uTime * 2.9) - 0.5) * 2.0;
          float teeth = (pow(big, 1.6) * 0.17 + pow(small, 1.4) * 0.06) * (0.55 + y0 * 0.6) * smoothstep(H * 1.02, H * 0.6, y0);
          float d = body + teeth - abs(q.x);
          float flame = smoothstep(0.0, 0.035, d);
          float core = smoothstep(0.05, 0.3, d);
          float edge = flame * (1.0 - smoothstep(0.0, 0.07, d));
          // White lightning: short forks that jump about inside the fire, and two great bolts behind it.
          float flick = floor(uTime * 15.0);
          float forks = 0.0;
          for (int i = 0; i < 6; i++) {
            float fi = float(i), seed = fi * 3.7 + flick * 1.3;
            float h1 = hash(vec3(seed, 2.0, 5.0)), h2 = hash(vec3(seed, 7.0, 1.0));
            vec2 c = vec2((h1 - 0.5) * 1.1, -0.4 + h2 * 1.6);
            vec2 e = q - c;
            float tilt = (hash(vec3(seed, 9.0, 4.0)) - 0.5) * 1.6;
            float along = e.x * sin(tilt) + e.y * cos(tilt), across = e.x * cos(tilt) - e.y * sin(tilt) + (noise(vec3(along * 13.0, seed, 0.0)) - 0.5) * 0.16;
            forks += step(0.3, h1) * (0.007 / (abs(across) + 0.005)) * exp(-abs(across) * 9.0) * smoothstep(0.27, 0.16, abs(along));
          }
          float sky = 0.0;
          for (int i = 0; i < 2; i++) {
            float fi = float(i), seed = fi * 9.1 + floor(uTime * 7.0) * 2.1;
            float px = (fi * 2.0 - 1.0) * (0.72 + 0.22 * hash(vec3(seed, 3.0, 3.0))) + (noise(vec3(q.y * 3.0, seed, 0.0)) - 0.5) * 0.4 + (noise(vec3(q.y * 12.0, seed, 4.0)) - 0.5) * 0.08;
            float bd = abs(q.x - px);
            sky += step(0.4, hash(vec3(seed, 5.0, 8.0))) * (0.009 / (bd + 0.007)) * exp(-bd * 4.0);
          }
          // Gold through and through: a darker rim, and near white where it is deepest.
          vec3 fire = mix(uPal[1], uPal[0], smoothstep(0.0, 0.07, d));
          fire = mix(fire, uPal[2], core * (0.5 + 0.3 * beat));
          col = mix(fire, vec3(1.0), min(1.0, forks * 0.9 + sky));
          a = (flame * (0.66 + 0.26 * core + 0.12 * beat) + min(forks, 2.0) * (0.35 + 0.65 * flame) + min(sky, 2.0) * 0.85 * (1.0 - flame)) * inn * fade;
        } else {
          // Strike: one blow at the floor, as a hammer on an anvil: a white line, spikes of light, and the red of struck metal left behind.
          vec2 d2 = q - vec2(0.0, -0.46);
          float life = exp(-b * 1.9);
          float sa = atan(d2.y, d2.x), sl = length(d2);
          float streak = exp(-abs(d2.y) * 40.0) * exp(-abs(d2.x) * 1.0);
          float up = exp(-abs(d2.x) * 26.0) * exp(-max(0.0, d2.y) * 1.6) * step(0.0, d2.y);
          float spikes = pow(0.5 + 0.5 * cos(sa * 9.0), 30.0) * exp(-sl * 2.4) * step(0.0, d2.y);
          // Sparks leave along their own lines and fall short one after another.
          float lane = floor(sa * 14.0), far = 0.5 + 1.1 * hash(vec3(lane, 3.0, 1.0));
          spikes += pow(0.5 + 0.5 * cos(sa * 14.0 * 6.2832), 8.0) * band(sl, far * (1.0 - exp(-b * 2.6)), 0.05) * step(0.02, d2.y) * 1.6;
          float heat = exp(-length(d2 * vec2(0.6, 2.2)) * 2.6) * 0.5 * (1.0 - smoothstep(1.0, 2.4, b));
          col = mix(uPal[0], uPal[2], life);
          a = ((streak + up * 0.8 + spikes) * life * 2.0 + heat) * inn;
        }
        // Nothing of it shows below the floor the body stands on.
        a *= smoothstep(-0.6, -0.5, q.y);
        gl_FragColor = vec4(col, a * uGain);
      }`,{uKind:0,uManner:0,uGain:0});c.renderOrder=-4,c.frustumCulled=!1,c.visible=!1,this.sign=c,this.world.add(c);{let e=1368,r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e*4),s=[],c=bu(Eu,4);for(let e=0,t=0;e<Eu;e++){c[e*4]=(e+.3*c[e*4])/Eu,c[e*4+3]=e%2;for(let n=0;n<=Du;n++)for(let l of[-1,1])r[t]=n/Du,i[t]=l,a[t]=e,o.set(c.subarray(e*4,e*4+4),t*4),n<Du&&l===-1&&s.push(t,t+1,t+2,t+1,t+3,t+2),t++}let l=new Rr;l.setAttribute(`position`,new Dr(new Float32Array(e*3),3)),l.setAttribute(`aU`,new Dr(r,1)),l.setAttribute(`aV`,new Dr(i,1)),l.setAttribute(`aIdx`,new Dr(a,1)),l.setAttribute(`aSeed`,new Dr(o,4)),l.setIndex(s);let u=new V(l,yu(t,{uTurns:.75,uSpread:1,uWidth:.1,uSpeed:1,uRipple:.5,uCount:0},`
        attribute float aU, aV, aIdx; attribute vec4 aSeed;
        uniform float uTurns, uSpread, uWidth, uSpeed, uRipple, uCount;
        varying float vU, vV, vShow; varying vec4 vSeed;
        vec3 path(float u, vec4 s) {
          float dir = s.w > 0.5 ? 1.0 : -1.0;
          float th = s.x * 6.2832 + dir * (uTurns * u * 6.2832 + uTime * uSpeed * (0.18 + 0.3 * s.y));
          float flare = pow(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.7);
          float r = (0.32 + uSpread * (0.4 + 0.8 * s.z) * flare) * (1.0 + 0.4 * uSurge) * (0.72 + 0.28 * uIntensity);
          float y = mix(-0.02, 1.1 + 0.22 * s.y, pow(u, 0.85)) + uRipple * 0.07 * sin(u * 9.0 + s.y * 20.0 + uTime * 1.3 * uSpeed) * flare;
          return vec3(cos(th) * r * uSize.x, uBase + y * uSize.y, sin(th) * r * uSize.z);
        }
        void main() {
          vec4 a = modelMatrix * vec4(path(aU, aSeed), 1.0), b = modelMatrix * vec4(path(aU + 0.012, aSeed), 1.0);
          vec3 side = normalize(cross(normalize(b.xyz - a.xyz), normalize(cameraPosition - a.xyz)));
          a.xyz += side * aV * uWidth * (0.45 + 0.9 * aSeed.z) * pow(sin(3.14159 * aU), 0.6);
          vU = aU; vV = aV; vSeed = aSeed; vShow = clamp(uCount - aIdx, 0.0, 1.0);
          gl_Position = projectionMatrix * viewMatrix * a;
        }`,`
        uniform float uGain, uSpeed; varying float vU, vV, vShow; varying vec4 vSeed;
        void main() {
          float across = 1.0 - abs(vV);
          float core = pow(across, 9.0);
          float flow = 0.55 + 0.45 * sin(vU * 14.0 - uTime * 3.0 * uSpeed + vSeed.x * 30.0);
          float ends = smoothstep(0.0, 0.14, vU) * smoothstep(1.0, 0.78, vU);
          float a = (pow(across, 1.5) * 0.62 * flow + core * 0.8) * ends * uGain * vShow;
          gl_FragColor = vec4(mix(pal(vSeed.x + vU * 0.3), vec3(1.0), core * 0.55), a);
        }`));n(`ribbons`,u),this.group.add(u)}{let e=new Rr;e.setAttribute(`position`,new Dr(new Float32Array(Ou*3),3)),e.setAttribute(`aSeed`,new Dr(bu(Ou,4),4)),e.setAttribute(`aIdx`,new Dr(Float32Array.from({length:Ou},(e,t)=>t/Ou),1));let r=new xa(e,yu(t,{uRise:.22,uSwirl:1,uTwinkle:.5,uDot:1,uShow:1,uPx:800,uFall:0,uFlake:0},`
        attribute vec4 aSeed; attribute float aIdx;
        uniform float uRise, uSwirl, uTwinkle, uDot, uShow, uPx, uFall, uFlake;
        varying float vA, vHue, vTurn;
        void main() {
          vec4 s = aSeed;
          float life = fract(uTime * uRise * (0.4 + 0.9 * s.y) + s.x);
          float th = s.z * 6.2832 + life * uSwirl * 2.5 + uTime * 0.12 * uSwirl;
          float r = (0.25 + 0.95 * sqrt(s.w)) * (0.85 + 0.5 * life) * (1.0 + 0.3 * uSurge);
          // Snow comes down where light goes up: from above the head to the floor, drifting as it falls.
          float up = mix(life * 1.3 - 0.03, 1.28 - life * 1.31, uFall);
          vec3 p = vec3(cos(th) * r * uSize.x, uBase + up * uSize.y, sin(th) * r * uSize.z);
          p.x += (0.04 + 0.05 * uFall) * sin(uTime * 1.7 + s.x * 40.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float fade = sin(3.14159 * life);
          float tw = 1.0 - uTwinkle * 0.7 * (0.5 + 0.5 * sin(uTime * (3.0 + 5.0 * s.y) + s.z * 50.0));
          vA = fade * tw * step(aIdx, uShow);
          vHue = s.z + s.x * 0.3;
          // A flake is larger than a point of light, and turns as it comes.
          vTurn = s.x * 6.2832 + uTime * (0.4 + s.w) * (s.z > 0.5 ? 1.0 : -1.0);
          gl_PointSize = uPx * 0.04 * uDot * (0.45 + s.y) * fade * (1.0 + 1.3 * uFlake) / max(0.1, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,`
        uniform float uGain, uFlake; varying float vA, vHue, vTurn;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c) * 2.0;
          float dot0 = pow(max(0.0, 1.0 - d), 2.2);
          // Six arms, each with a pair of barbs, and a small bright middle.
          float ang = atan(c.y, c.x) + vTurn;
          float six = abs(mod(ang, 1.0472) - 0.5236);
          float arm = smoothstep(0.11, 0.02, six * d) * smoothstep(1.0, 0.82, d);
          float barb = smoothstep(0.1, 0.03, abs(six * d - (d - 0.45) * 0.9)) * step(0.45, d) * smoothstep(0.8, 0.7, d);
          float flake = max(max(arm, barb * 0.8), smoothstep(0.3, 0.0, d));
          float a = mix(dot0, flake, uFlake) * vA * uGain;
          gl_FragColor = vec4(mix(pal(vHue), vec3(1.0), max(0.5 * pow(max(0.0, 1.0 - d), 4.0), 0.6 * uFlake)), a);
        }`));n(`motes`,r),this.group.add(r)}{let e=new Float32Array(2240),r=new Float32Array(1680),i=new Float32Array(560),a=bu(ku,4);for(let t=0;t<ku;t++){let n=Math.random()*1.5-.5,o=Math.random()*Math.PI*2,s=Math.sqrt(Math.max(0,1-Math.min(1,n*n)));for(let c=0;c<Au;c++){let l=t*Au+c;e.set(a.subarray(t*4,t*4+4),l*4),r.set([Math.cos(o)*s,n,Math.sin(o)*s],l*3),i[l]=c/Au}}let o=new Rr;o.setAttribute(`position`,new Dr(new Float32Array(1680),3)),o.setAttribute(`aSeed`,new Dr(e,4)),o.setAttribute(`aDir`,new Dr(r,3)),o.setAttribute(`aLag`,new Dr(i,1));let s=new xa(o,yu(t,{uSpeed:1,uCrackle:0,uPx:800},`
        attribute vec4 aSeed; attribute vec3 aDir; attribute float aLag;
        uniform float uSpeed, uCrackle, uPx;
        varying float vA, vHue;
        void main() {
          vec4 s = aSeed;
          float life = 0.8 + 0.9 * s.y;
          // Either the time since the last release, or a loop of its own.
          float loop = fract(uTime * (0.5 + 0.9 * s.x) + s.z) * life * 0.55;
          float loopy = step(s.w, uCrackle * 0.6);
          float t = mix(uBurst, loop, loopy) - aLag * 0.07;
          float u = t / life;
          float reach = uSpeed * (0.7 + 1.9 * s.x) * mix(1.0, 0.32, loopy);
          vec3 from = vec3((s.z - 0.5) * 0.3 * uSize.x, uBase + uSize.y * (0.3 + 0.4 * s.w), (s.x - 0.5) * 0.3 * uSize.z);
          vec3 p = from + aDir * reach * (1.0 - exp(-t * 2.4)) * 0.62 * vec3(uSize.x * 2.0, 1.0, uSize.z * 2.0) + vec3(0.0, -0.55 * t * t, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = step(0.0, t) * step(u, 1.0) * pow(max(0.0, 1.0 - u), 1.4) * (1.0 - aLag * 0.8);
          vHue = s.z;
          gl_PointSize = uPx * 0.02 * (0.5 + s.y) * (1.0 - aLag * 0.6) / max(0.1, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,`
        uniform float uGain; varying float vA, vHue;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(mix(pal(vHue), vec3(1.0), 0.65), pow(max(0.0, 1.0 - d), 2.0) * vA * uGain);
        }`));n(`sparks`,s),this.group.add(s)}{let e=new Float32Array(192),r=new Float32Array(384),i=new Float32Array(96),a=[],o=bu(ju,4);for(let t=0;t<ju;t++)[[-1,0],[1,0],[-1,1],[1,1]].forEach(([n,a],s)=>{let c=t*4+s;e.set([n,a],c*2),r.set(o.subarray(t*4,t*4+4),c*4),i[c]=t}),a.push(t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2);let s=new Rr;s.setAttribute(`position`,new Dr(new Float32Array(288),3)),s.setAttribute(`aCorner`,new Dr(e,2)),s.setAttribute(`aSeed`,new Dr(r,4)),s.setAttribute(`aIdx`,new Dr(i,1)),s.setIndex(a);let c=new V(s,yu(t,{uHeight:1,uCount:0},`
        attribute vec2 aCorner; attribute vec4 aSeed; attribute float aIdx;
        uniform float uHeight, uCount;
        varying vec2 vC; varying vec4 vSeed; varying float vShow;
        void main() {
          vec4 s = aSeed;
          float th = s.x * 6.2832, r = 0.14 + 0.62 * s.y;
          vec4 w = modelMatrix * vec4(cos(th) * r * uSize.x, uFloor, sin(th) * r * uSize.z, 1.0);
          vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - w.xyz));
          float h = uHeight * (0.45 + 0.9 * s.z) * (0.35 + 0.65 * uIntensity + 0.5 * uSurge) * max(uSize.y, 1.0);
          w.xyz += right * aCorner.x * (0.014 + 0.03 * s.w) + vec3(0.0, aCorner.y * h, 0.0);
          vC = aCorner; vSeed = s; vShow = clamp(uCount - aIdx, 0.0, 1.0);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,`
        uniform float uGain; varying vec2 vC; varying vec4 vSeed; varying float vShow;
        void main() {
          float flick = 0.5 + 0.5 * sin(uTime * (2.0 + 4.0 * vSeed.y) + vSeed.x * 40.0 - vC.y * 6.0);
          float a = pow(1.0 - abs(vC.x), 2.0) * pow(1.0 - vC.y, 1.3) * smoothstep(0.0, 0.03, vC.y) * (0.45 + 0.75 * flick) * uGain * vShow;
          gl_FragColor = vec4(mix(pal(vSeed.z), vec3(1.0), 0.3 * (1.0 - vC.y)), a);
        }`));n(`streams`,c),this.group.add(c)}{let e=new V(new Oa(1,1),yu(t,{uDashes:36,uSpin:.25,uWave:this.waves,uClock:0},`
        varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,`
        uniform float uGain, uDashes, uSpin, uClock; uniform float uWave[4];
        varying vec2 vP;
        float ring(float r, float at, float w) { float d = (r - at) / w; return exp(-d * d); }
        void main() {
          float r = length(vP) * 1.7, ang = atan(vP.y, vP.x);
          float breath = 0.5 + 0.5 * sin(uTime * 1.4);
          float dash = uDashes > 0.5 ? smoothstep(0.1, 0.4, 0.5 + 0.5 * sin(ang * uDashes + uTime * uSpin * 6.0)) : 1.0;
          float a = exp(-r * r * 2.2) * 0.75 + ring(r, 0.62 + 0.03 * breath, 0.014) * 1.3 + ring(r, 0.86, 0.008) * 1.0 * dash + ring(r, 0.4, 0.022) * 0.5 + ring(r, 1.05, 0.004) * 0.5;
          for (int i = 0; i < 4; i++) {
            float age = uClock - uWave[i];
            a += ring(r, 0.3 + age * 1.25, 0.03 + age * 0.03) * max(0.0, 1.0 - age / 1.5) * 1.3;
          }
          a *= uGain * smoothstep(1.7, 1.35, r);
          gl_FragColor = vec4(mix(pal(ang * 0.159 + uTime * 0.02 * uSpin), vec3(1.0), 0.2), a);
        }`));e.rotation.x=-Math.PI/2,e.renderOrder=-1,n(`rings`,e),this.group.add(e)}{let e=new Float32Array(840),r=new Float32Array(560),i=[];for(let e=0,t=0;e<Mu;e++)for(let e=0;e<Nu;e++)for(let n of[-1,1])r.set([n,e/13],t*2),e<13&&n===-1&&i.push(t,t+1,t+2,t+1,t+3,t+2),t++;let a=new Rr,o=new Dr(e,3);o.setUsage(Qe),a.setAttribute(`position`,o),a.setAttribute(`aSide`,new Dr(r,2)),a.setIndex(i);let s=new V(a,yu(t,{},`
        attribute vec2 aSide; varying vec2 vS;
        void main() { vS = aSide; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,`
        uniform float uGain; varying vec2 vS;
        void main() {
          float across = 1.0 - abs(vS.x);
          float a = (pow(across, 6.0) + 0.25 * pow(across, 1.5)) * sin(3.14159 * vS.y) * uGain;
          gl_FragColor = vec4(mix(uPal[1], vec3(1.0), pow(across, 5.0)), a);
        }`));n(`arcs`,s),this.world.add(s),this.arcs={geometry:a,position:e,side:r}}}setPaint(e){this.shared.uPaint.value=+!!e;for(let t of Object.values(this.parts))for(let n of t.objects)n.material.blending=e?1:2;this.sign.material.blending=e?1:2;for(let t of this.shells){let n=t.material;n.side=e?1:2,n.needsUpdate=!0}}setTheme(e,t={}){this.theme=e,this.tuning=t,this.shared.uPal.value.forEach((t,n)=>t.set(e.palette[n%e.palette.length])),this.shared.uPalN.value=Math.min(6,e.palette.length);let n=(e,t)=>{for(let n of this.parts[e].objects)for(let[e,r]of Object.entries(t))n.material.uniforms[e].value=r};n(`shell`,{uFlame:Math.max(e.shell.flame,Tu)}),n(`rays`,{uCount:e.rays.count,uSharp:e.rays.sharp}),n(`ribbons`,{uTurns:e.ribbons.turns,uSpread:e.ribbons.spread,uWidth:e.ribbons.width,uSpeed:e.ribbons.speed,uRipple:e.ribbons.ripple}),n(`motes`,{uRise:e.motes.rise,uSwirl:e.motes.swirl,uTwinkle:e.motes.twinkle,uDot:e.motes.size,uFall:e.motes.fall??0,uFlake:e.motes.flake??0}),n(`sparks`,{uSpeed:e.sparks.speed,uCrackle:e.sparks.crackle}),n(`streams`,{uHeight:e.streams.height}),n(`rings`,{uDashes:e.rings.dashes,uSpin:e.rings.spin});let r=this.sign.material.uniforms;r.uKind.value=fu.indexOf(e.act.sign),r.uManner.value=e.act.manner,this.actor.look.chargeColor.value.set(e.palette[0])}beat(e=.6){this.pulse=Math.max(this.pulse,e),this.waves.shift(),this.waves.push(this.clock)}release(){this.chargeAge=-1,this.burstAge=0,this.beat(1)}charge(){this.chargeAge>=0||this.burstAge<1.4||(this.chargeAge=0)}get busy(){return this.chargeAge>=0||this.burstAge<2.2}measure(e){let t=this.actor.rig,n=t.pos,r=n.head.clone().add(new L(0,.2*t.body.scale,0).applyQuaternion(t.rot.head)),i=[r,n.handL,n.handR,n.footL,n.footR,n.hips,n.upperChest],a=1/0,o=-1/0,s=new L;for(let e of i)a=Math.min(a,e.y),o=Math.max(o,e.y),s.add(e);s.multiplyScalar(1/i.length);let c=n.footL.clone().add(n.footR).multiplyScalar(.5),l=new L(r.x-c.x,0,r.z-c.z),u=l.length(),d=t.body.scale,f=xu(.5*d,1.1*d,u),p=new L(.46*d+f*(u*.5-.1*d),Math.max(o-a+.12*d,.6*d),.46*d),m=f>.01?Math.atan2(-l.z,l.x):0,h=this.measured?1-Math.exp(-e*7):1;this.measured=!0,this.centre.lerp(new L(s.x,0,s.z),h),this.size.lerp(p,h),this.heading+=(m*f-this.heading)*h,this.base+=(Math.max(0,a-.05*d)-this.base)*h}update(e,t,n,r){let i=this.theme,a=this.tuning,o=a.off??[];this.clock+=e,this.time+=e*i.flow*(a.pulse??1),this.pulse*=Math.exp(-e*2.6),this.burstAge+=e;let s=0;this.chargeAge>=0&&(this.chargeAge+=e,s=Math.min(1,this.chargeAge/Su),this.pulse=Math.max(this.pulse,.5*s*(.5+.5*Math.sin(this.clock*(16+34*s)))),s>=1&&this.release());let c=Math.exp(-this.burstAge*1.3),l=c,u=Math.max(c,.8*s),d=e=>i.act.with.includes(e),f=Math.min(1,Math.max(t*(a.intensity??1),c,this.chargeAge>=0?.55+.45*s:0));this.level+=(f-this.level)*(1-Math.exp(-e*(f>this.level?9:2.2)));let p=.5+.5*Math.sin(this.clock*Math.PI*2*i.breath*(a.pulse??1)),m=Math.min(1,this.level*(.86+.14*p)+this.pulse*.18);this.measure(e),this.group.position.copy(this.actor.group.localToWorld(this.centre.clone())),this.group.rotation.y=this.heading+this.actor.group.rotation.y;let h=this.shared;h.uTime.value=this.time,h.uIntensity.value=m,h.uPulse.value=this.pulse,h.uBurst.value=this.burstAge,h.uSurge.value=c,h.uBase.value=this.base;let g=r/(2*Math.tan(n.fov*Math.PI/360)),_=a.density??1,v=(e,t,n,r=.3)=>{let i=o.includes(e)?0:t*xu(n,Math.min(1,n+r),m)*(Cu.includes(e)?d(e)?e===`streams`||e===`motes`?u:l:0:1),a=this.parts[e];a.gain.value=i;for(let e of a.objects)e.visible=i>.002;return i},y=this.actor.rig.body.scale*.006*Math.min(1.35,Math.max(i.shell.reach,.8))*(.6+.8*m+.2*this.pulse)*(1.45-.55*s-.3*c);v(`shell`,Math.max(i.shell.level,.9)*(.7+.8*m)*(.85+.15*p),i.shell.from,.2);for(let e of this.shells)e.material.uniforms.uReach.value=y;v(`halo`,i.halo.level*(.25+.75*m),i.halo.from,.35),v(`rays`,i.rays.level*(.5+.5*m+.6*c),i.rays.from,.3),v(`ribbons`,i.ribbons.level,i.ribbons.from,.25),this.parts.ribbons.objects[0].material.uniforms.uCount.value=Math.min(Eu,i.ribbons.count*_*xu(i.ribbons.from,.9,m)+1),v(`motes`,i.motes.level,i.motes.from,.25);let b=this.parts.motes.objects[0].material.uniforms;b.uShow.value=Math.min(1,i.motes.count/Ou*_*(.25+.75*m)),b.uPx.value=g,v(`streams`,i.streams.level,i.streams.from,.3),this.parts.streams.objects[0].material.uniforms.uCount.value=Math.min(ju,i.streams.count*_*xu(i.streams.from,1,m)+1),v(`rings`,i.rings.level*(.4+.6*m),i.rings.from,.3);let x=this.parts.rings.objects[0];x.material.uniforms.uClock.value=this.clock,x.scale.set(this.size.x*4.6,this.size.z*4.6,1);let S=o.includes(`sparks`)||!d(`sparks`)?0:i.sparks.level*Math.max(+(this.burstAge<2),i.sparks.crackle*l*xu(i.sparks.from-.5,i.sparks.from,m));this.parts.sparks.gain.value=S,this.parts.sparks.objects[0].visible=S>.002,this.parts.sparks.objects[0].material.uniforms.uPx.value=g;let C=v(`arcs`,i.arcs.level,i.arcs.from,.3),w=new L(this.group.position.x,this.base+this.size.y*.5,this.group.position.z),T=w.clone().sub(n.position).normalize(),E=Math.max(this.size.y,this.size.x*2)*i.halo.size;for(let[e,t]of[[this.parts.halo.objects[0],2.3],[this.parts.rays.objects[0],3.4+1.2*c]])e.position.copy(w).addScaledVector(T,.5),e.quaternion.copy(n.quaternion),e.scale.set(E*t,E*t,1);let D=this.burstAge<wu&&i.act.sign!==`none`;if(this.sign.visible=D,D){this.sign.material.uniforms.uGain.value=Math.min(1,.55+.6*(a.intensity??1)*Math.max(t,.5));let e=Math.max(this.size.y,this.actor.rig.body.scale*1.2)*3.2;this.sign.position.copy(w).addScaledVector(T,.6),this.sign.quaternion.copy(n.quaternion),this.sign.scale.set(e,e,1)}C>.002&&(this.arcClock-=e,this.arcClock<=0&&(this.arcClock=.045+Math.random()*.07,this.strike(Math.round(Math.min(Mu,i.arcs.count*_*(.35+.65*m))),n)));let O=this.actor.look;O.charge.value=i.body*xu(.18,.95,m)*(.88+.12*p)+this.pulse*.12+.45*s,O.rim.value=.22+.55*m}strike(e,t){let{position:n}=this.arcs,r=this.actor.rig.pos,i=[r.head,r.handL,r.handR,r.lowerArmL,r.lowerArmR,r.upperArmL,r.upperArmR,r.hips,r.upperChest,r.lowerLegL,r.lowerLegR,r.footL,r.footR].map(e=>this.actor.group.localToWorld(e.clone())),a=new L,o=new L,s=new L,c=new L,l=new L,u=new L,d=this.actor.rig.body.scale,f=0;for(let r=0;r<Mu;r++){let p=r<e;a.copy(i[Math.floor(Math.random()*i.length)]),Math.random()<.5?o.copy(i[Math.floor(Math.random()*i.length)]):o.copy(a).add(u.set(Math.random()-.5,Math.random()-.3,Math.random()-.5).multiplyScalar(.9*d));let m=a.distanceTo(o),h=p?(.006+.01*Math.random())*d:0;for(let e=0;e<Nu;e++){let r=e/13;s.copy(a).lerp(o,r).add(u.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(m*.16*Math.sin(Math.PI*r))),c.copy(o).sub(a).normalize(),l.crossVectors(c,u.copy(t.position).sub(s).normalize()).normalize().multiplyScalar(h),n.set([s.x-l.x,s.y-l.y,s.z-l.z,s.x+l.x,s.y+l.y,s.z+l.z],f),f+=6}}this.arcs.geometry.getAttribute(`position`).needsUpdate=!0}dispose(){for(let e of Object.values(this.parts))for(let t of e.objects)t.removeFromParent(),t.material.dispose(),t.isSkinnedMesh||t.geometry.dispose();this.group.removeFromParent(),this.world.removeFromParent()}};function Fu(e,t){switch(e){case`reps`:return .1+.12*t.progress+.16*t.effort;case`hold`:return .08+.4*t.progress*t.progress+.03*t.progress*Math.sin(t.time*23)*Math.sin(t.time*7.3);case`balance`:return .16+.1*t.effort+.05*Math.sin(t.time*1.7);case`mobility`:return .12+.2*(.5-.5*Math.cos(t.phase*Math.PI*2))}}function Iu(e,t,n,r){return r===void 0?e===`off`?0:e===`full`?.82+.18*n.effort:Fu(t,n):r}var Lu=[`traps`,`mid_back`,`rear_cuff`,`delt_ant`,`delt_lat`,`delt_post`,`pec`,`pec_upper`,`biceps`,`triceps`,`forearm_flex`,`forearm_ext`,`lats`,`lower_back`,`serratus`,`abs`,`obliques`,`hip_flexors`,`glutes`,`glute_med`,`quads`,`hamstrings`,`adductors`,`calves`],Ru=Lu.length*2,zu=(e,t)=>Lu.indexOf(e)*2+ +(t===`R`),Bu={delts:{delt_ant:1,delt_lat:1},rear_delts:{delt_post:1},chest:{pec:1,pec_upper:1},triceps:{triceps:1},biceps:{biceps:1},forearms:{forearm_flex:1,forearm_ext:.85},lats:{lats:1},traps:{traps:1},mid_back:{mid_back:1,rear_cuff:.85},lower_back:{lower_back:1},abs:{abs:1},obliques:{obliques:1},serratus:{serratus:1},hip_flexors:{hip_flexors:1},glutes:{glutes:1,glute_med:.7},quads:{quads:1},hamstrings:{hamstrings:1},adductors:{adductors:1},calves:{calves:1}},Vu={primary:1,secondary:.55,stabilizer:.24};function Hu(e,t={}){let n=new Float32Array(Ru),r=(e,t)=>{for(let[r,i]of Object.entries(Bu[e])){let e=t*i;for(let t of[`L`,`R`]){let i=zu(r,t);e>n[i]&&(n[i]=e)}}};e.stabilizers.forEach(e=>r(e,Vu.stabilizer)),e.secondary.forEach(e=>r(e,Vu.secondary)),e.primary.forEach(e=>r(e,Vu.primary));for(let[e,r]of Object.entries(t)){let[t,i]=e.split(`.`);for(let e of i?[i]:[`L`,`R`])n[zu(t,e)]=r}return n}function Uu(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Wu=class extends io{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Xu(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new ud(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Oo.extractUrlBase(e);a=Oo.resolveURL(t,this.path)}else a=Oo.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new so(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===dd){try{a[Ku.KHR_BINARY_GLTF]=new md(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Ku.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Bd(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Ku.KHR_MATERIALS_UNLIT:a[t]=new Ju;break;case Ku.KHR_DRACO_MESH_COMPRESSION:a[t]=new hd(i,this.dracoLoader);break;case Ku.KHR_TEXTURE_TRANSFORM:a[t]=new gd;break;case Ku.KHR_MESH_QUANTIZATION:a[t]=new _d;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Gu(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Ku={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},qu=class{constructor(e){this.parser=e,this.name=Ku.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new B(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],qe);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Do(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new wo(s),o.distance=c;break;case`spot`:o=new yo(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Md(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ju=class{constructor(){this.name=Ku.KHR_MATERIALS_UNLIT}getMaterialType(){return Cr}extendParams(e,t,n){let r=[];e.color=new B(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],qe),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ke))}return Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new F(e,e)}return Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new B(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],qe)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,Ke)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new B().setRGB(o[0],o[1],o[2],qe),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new B().setRGB(o[0],o[1],o[2],qe),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,Ke)),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=Ku.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},ad=class{constructor(e){this.parser=e,this.name=Ku.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ma}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=Ku.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},sd=class{constructor(e){this.parser=e,this.name=Ku.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},cd=class{constructor(e){this.parser=e,this.name=Ku.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ld=class{constructor(e){this.name=Ku.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ud=class{constructor(e){this.name=Ku.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==xd.TRIANGLES&&e.mode!==xd.TRIANGLE_STRIP&&e.mode!==xd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new z,n=new L,a=new I,s=new L(1,1,1),c=new qi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new zi(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);tr.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},dd=`glTF`,fd=12,pd={JSON:1313821514,BIN:5130562},md=class{constructor(e){this.name=Ku.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fd),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dd)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-fd,i=new DataView(e,fd),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===pd.JSON){let r=new Uint8Array(e,fd+a,t);this.content=n.decode(r)}else if(r===pd.BIN){let n=fd+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},hd=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Ku.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Ed[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Ed[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Sd[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,qe,n)})})}},gd=class{constructor(){this.name=Ku.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=Ku.KHR_MESH_QUANTIZATION}},vd=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},yd=new I,bd=class extends vd{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return yd.fromArray(i).normalize().toArray(i),i}},xd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cd={9728:u,9729:p,9984:d,9985:m,9986:f,9987:h},wd={33071:c,33648:l,10497:s},Td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ed={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Dd={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Od={CUBICSPLINE:void 0,LINEAR:Re,STEP:Le},kd={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Ad(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ja({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function jd(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Md(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Nd(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Pd(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Fd(e){let t,n=e.extensions&&e.extensions[Ku.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Id(n.attributes):e.indices+`:`+Id(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Id(e.targets[n]);return t}function Id(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Ld(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Rd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var zd=new z,Bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new uo(this.options.manager):new Ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return jd(i,a,r),Md(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ku.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Oo.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Td[r.type],t=Sd[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Dr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Td[r.type],o=Sd[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new xi(f,u/s),t.cache.add(n,c)),p=new Ci(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Dr(f,a,d);if(r.sparse!==void 0){let t=Td.SCALAR,n=Sd[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Dr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Cd[n.magFilter]||1006,t.minFilter=Cd[n.minFilter]||1008,t.wrapS=wd[n.wrapS]||1e3,t.wrapT=wd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Yt(e);t.needsUpdate=!0,n(t)}),t.load(Oo.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Md(e,a),e.userData.mimeType=a.mimeType||Rd(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Ku.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Ku.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Ku.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ga,Sr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new na,Sr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ja}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Ku.KHR_MATERIALS_UNLIT]){let e=r[Ku.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new B(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],qe),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ke)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||kd.OPAQUE;if(l===kd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===kd.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Cr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new F(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Cr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Cr){let e=i.emissiveFactor;o.emissive=new B().setRGB(e[0],e[1],e[2],qe)}return i.emissiveTexture!==void 0&&a!==Cr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ke)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Md(n,i),t.associations.set(n,{materials:e}),i.extensions&&jd(r,n,i),n})}createUniqueName(e){let t=Uo.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Ku.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Hd(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Fd(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Ku.KHR_DRACO_MESH_COMPRESSION]?i(o):Hd(new Rr,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Ad(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===xd.TRIANGLES||u.mode===xd.TRIANGLE_STRIP||u.mode===xd.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new Ni(l,f):new V(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===xd.TRIANGLE_STRIP?d.geometry=Uu(d.geometry,1):u.mode===xd.TRIANGLE_FAN&&(d.geometry=Uu(d.geometry,2));else if(u.mode===xd.LINES)d=new ma(l,f);else if(u.mode===xd.LINE_STRIP)d=new ua(l,f);else if(u.mode===xd.LINE_LOOP)d=new ha(l,f);else if(u.mode===xd.POINTS)d=new xa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Pd(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Md(d,i),u.extensions&&jd(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&jd(r,c[0],i),c[0];let l=new _i;i.extensions&&jd(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new di(Et.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new To(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Md(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new z;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Ri(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new $a(i,void 0,l);return Md(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,zd)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Pi:t.length>1?new _i:t.length===1?t[0]:new tr,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Md(o,i),i.extensions&&jd(n,o,i),i.matrix!==void 0){let e=new z;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new _i;n.name&&(i.name=r.createUniqueName(n.name)),Md(i,n),n.extensions&&jd(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Sr||e instanceof Yt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];Dd[i.path]===Dd.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(Dd[i.path]){case Dd.weights:c=Ja;break;case Dd.rotation:c=Xa;break;case Dd.translation:case Dd.scale:c=Qa;break;default:switch(n.itemSize){case 1:c=Ja;break;default:c=Qa}}let l=r.interpolation===void 0?Re:Od[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Dd[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Ld(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Xa?bd:vd)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vd(e,t,n){let r=t.attributes,i=new tn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new L(t[0],t[1],t[2]),new L(a[0],a[1],a[2])),e.normalized){let t=Ld(Sd[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new L,t=new L;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Ld(Sd[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Hd(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Ed[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return zt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),Md(e,t),Vd(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Nd(e,t.targets,n)})}function Ud(e){let t=new Map,n=new Map,r=e.clone();return Wd(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Wd(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Wd(e.children[r],t.children[r],n)}var Gd=null;function Kd(){if(Gd)return Gd;let e=document.createElement(`canvas`);e.width=512,e.height=174;let t=e.getContext(`2d`),n=()=>{t.clearRect(0,0,e.width,e.height),t.font=`400 150px 'Instrument Serif', Georgia, serif`,t.textBaseline=`alphabetic`,t.fillStyle=`#f4f2ec`;let n=t.measureText(`Aura`).width,r=(e.width-n-40)/2;t.fillText(`Aura`,r,138),t.fillStyle=`#ecc77f`,t.beginPath(),t.arc(r+n+22,125,13.5,0,Math.PI*2),t.fill()};n();let r=new Ca(e);return r.colorSpace=Ke,r.anisotropy=4,document.fonts?.load(`150px 'Instrument Serif'`).then(()=>{n(),r.needsUpdate=!0}),Gd=r,r}var qd=e=>new L(e[0],e[1],e[2]),Jd=new L(1,0,0),Yd=new L(0,1,0),Xd=new L(0,0,1),Zd=Math.PI/180,W=e=>new I().setFromAxisAngle(Jd,e*Zd),Qd=e=>new I().setFromAxisAngle(Yd,e*Zd),$d=e=>new I().setFromAxisAngle(Xd,e*Zd),ef=20;function tf(e){let t=nu(e),n=Object.fromEntries(Xl.map(e=>[e,qd(t.joints[e])])),r=(e,t)=>n[e].distanceTo(n[t]);return{id:e,rest:n,upperArm:r(`upperArmL`,`lowerArmL`),lowerArm:r(`lowerArmL`,`handL`),upperLeg:r(`upperLegL`,`lowerLegL`),lowerLeg:r(`lowerLegL`,`footL`),palm:r(`handL`,`fingers1L`)*.6,knuckle:r(`handL`,`fingers1L`),ankle:n.footL.y,ball:n.toesL.clone().sub(n.footL).setX(0),heel:qd(t.tips.heelL).sub(n.footL).setX(0),trunk:n.upperArmL.y-n.upperLegL.y,height:t.height,scale:t.scale}}var nf=new z,rf=new L,af=new L,of=new L;function sf(e,t,n=new I){return rf.copy(e).normalize(),af.copy(t).addScaledVector(rf,-t.dot(rf)),af.lengthSq()<1e-10&&af.set(-rf.y,rf.x,0),af.lengthSq()<1e-10&&af.set(0,-rf.z,rf.y),af.normalize(),of.crossVectors(rf,af),n.setFromRotationMatrix(nf.makeBasis(rf,af,of))}function G(e,t,n){let r=sf(e===`L`?Jd:Jd.clone().negate(),Yd.clone().negate());return sf(t,n).multiply(r.invert())}function cf(e,t){return sf(e,t).multiply(sf(Xd,Yd).invert())}var lf=[`L`,`R`],uf=class{body;rot={};pos={};restFrame={};armAim;legAim;constructor(e){this.body=tf(e);let t=this.body.rest;for(let e of Xl)this.rot[e]=new I,this.pos[e]=t[e].clone();this.armAim={L:Jd.clone(),R:Jd.clone().negate()},this.legAim={L:{upper:t.lowerLegL.clone().sub(t.upperLegL).normalize(),lower:t.footL.clone().sub(t.lowerLegL).normalize()},R:{upper:t.lowerLegR.clone().sub(t.upperLegR).normalize(),lower:t.footR.clone().sub(t.lowerLegR).normalize()}};let n=Xd.clone().negate();for(let e of lf)this.restFrame[`arm${e}`]=sf(this.armAim[e],n).invert(),this.restFrame[`thigh${e}`]=sf(this.legAim[e].upper,Xd).invert(),this.restFrame[`shin${e}`]=sf(this.legAim[e].lower,Xd).invert()}child(e){let t=eu[e];this.pos[e].copy(this.body.rest[e]).sub(this.body.rest[t]).applyQuaternion(this.rot[t]).add(this.pos[t])}joints(e,t,n){this.trunk(e,t,n,n);let r=this.body.rest,i=(e,t)=>r[e].clone().sub(r[t]).applyQuaternion(this.rot[t]).add(this.pos[t]);return this.rot.shoulderL.copy(n),this.rot.shoulderR.copy(n),this.child(`shoulderL`),this.child(`shoulderR`),{shoulderL:i(`upperArmL`,`shoulderL`),shoulderR:i(`upperArmR`,`shoulderR`),hipL:i(`upperLegL`,`hips`),hipR:i(`upperLegR`,`hips`),neck:this.pos.neck.clone(),head:this.pos.head.clone()}}trunk(e,t,n,r){let{rot:i,pos:a}=this;a.hips.copy(e),i.hips.copy(t),i.spine.copy(t).slerp(n,.3),i.chest.copy(t).slerp(n,.68),i.upperChest.copy(n),i.neck.copy(n).slerp(r,.45),i.head.copy(r);for(let e of[`spine`,`chest`,`upperChest`,`neck`,`head`])this.child(e)}solve(e){let{rot:t,pos:n,body:r}=this,i=r.rest;this.trunk(e.hips,e.pelvis,e.chest,e.head);for(let a of lf){let o=a===`L`?1:-1,s=e=>`${e}${a}`,c=e.arm[a];t[s(`shoulder`)].copy(t.upperChest),this.child(s(`shoulder`));let l=i[s(`upperArm`)].clone().sub(i[s(`shoulder`)]).applyQuaternion(t.upperChest).add(n[s(`shoulder`)]),u=c.hand.clone().sub(l).normalize().applyQuaternion(t.upperChest.clone().invert()),d=df(-.25,1,u.y),f=df(.15,1,u.z),p=df(.15,1,-u.z),m=(-5+34*d+14*c.shrug)*Zd,h=(15*f-8*p+ef*(c.protract??0))*Zd,g=new I().setFromAxisAngle(Xd,o*m).multiply(new I().setFromAxisAngle(Yd,-o*h));t[s(`shoulder`)].copy(t.upperChest).multiply(g),this.child(s(`upperArm`));let _=n[s(`upperArm`)],v=pf(_,c.hand,r.upperArm,r.lowerArm,c.elbow),y=v.clone().add(c.hand.clone().sub(v).setLength(r.lowerArm)),b=v.clone().sub(_).cross(y.clone().sub(v)).lengthSq()>1e-9?ff(v.clone().sub(_).add(v.clone().sub(y)),y.clone().sub(_)):ff(c.elbow,y.clone().sub(_));sf(v.clone().sub(_),b,t[s(`upperArm`)]).multiply(this.restFrame[`arm${a}`]),sf(y.clone().sub(v),b,t[s(`lowerArm`)]).multiply(this.restFrame[`arm${a}`]),n[s(`lowerArm`)].copy(v),n[s(`hand`)].copy(y),t[s(`hand`)].copy(c.rot);let x=t[s(`lowerArm`)].clone().invert().multiply(c.rot),S=new I(x.x,0,0,x.w);S.lengthSq()<1e-8?S.identity():S.normalize(),t[s(`foreTwist`)].copy(t[s(`lowerArm`)]).multiply(S),this.child(s(`foreTwist`));let C=c.grip,w=e=>new I().setFromAxisAngle(Xd,-o*e*Zd);t[s(`fingers1`)].copy(c.rot).multiply(w(8+62*C)),t[s(`fingers2`)].copy(t[s(`fingers1`)]).multiply(w(10+78*C)),t[s(`fingers3`)].copy(t[s(`fingers2`)]).multiply(w(6+50*C)),t[s(`thumb1`)].copy(c.rot).multiply(new I().setFromAxisAngle(Jd,o*(10+55*C)*Zd)).multiply(new I().setFromAxisAngle(Yd,o*20*C*Zd)),t[s(`thumb2`)].copy(t[s(`thumb1`)]).multiply(new I().setFromAxisAngle(Yd,o*30*C*Zd));for(let e of[`fingers1`,`fingers2`,`fingers3`,`thumb1`,`thumb2`])this.child(s(e));let T=e.leg[a];this.child(s(`upperLeg`));let E=n[s(`upperLeg`)],D=pf(E,T.foot,r.upperLeg,r.lowerLeg,T.knee),O=D.clone().add(T.foot.clone().sub(D).setLength(r.lowerLeg)),k=D.clone().sub(E).cross(O.clone().sub(D)).lengthSq()>1e-9?ff(D.clone().sub(E).add(D.clone().sub(O)),O.clone().sub(E)):ff(T.knee,O.clone().sub(E));sf(D.clone().sub(E),k,t[s(`upperLeg`)]).multiply(this.restFrame[`thigh${a}`]),sf(O.clone().sub(D),k,t[s(`lowerLeg`)]).multiply(this.restFrame[`shin${a}`]),n[s(`lowerLeg`)].copy(D),n[s(`foot`)].copy(O),t[s(`foot`)].copy(T.rot),t[s(`toes`)].copy(T.rot).multiply(new I().setFromAxisAngle(Jd,-T.toes*Zd)),this.child(s(`toes`))}}local(e,t){let n=eu[e];return n?t.copy(this.rot[n]).invert().multiply(this.rot[e]):t.copy(this.rot[e])}},df=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ff(e,t){let n=t.clone().normalize(),r=e.clone().addScaledVector(n,-e.dot(n));return r.lengthSq()<1e-10&&r.set(n.z,0,-n.x),r.lengthSq()<1e-10&&r.set(0,n.z,-n.y),r.normalize()}function pf(e,t,n,r,i){let a=t.clone().sub(e),o=Math.min(Math.max(a.length(),Math.abs(n-r)+1e-4),n+r-1e-4),s=a.normalize(),c=(n*n-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(n*n-c*c,0));return e.clone().addScaledVector(s,c).addScaledVector(ff(i,s),l)}var mf=()=>({hips:new L,pelvis:new I,chest:new I,head:new I,arm:{L:hf(),R:hf()},leg:{L:gf(),R:gf()}}),hf=()=>({hand:new L,rot:new I,elbow:new L(0,0,-1),grip:0,shrug:0}),gf=()=>({foot:new L,rot:new I,knee:new L(0,0,1),toes:0}),_f=[`plain`,`knit`,`stripes`,`band`],vf=(e,t)=>(e?.length??0)===(t?.length??0)&&(e??[]).every((e,n)=>e.file===t[n].file&&e.main===t[n].main&&e.trim===t[n].trim&&e.pattern===t[n].pattern),yf=new Map;function bf(e,t=`aura`){let n=`${t}-${e}`,r=yf.get(n);return r||(r=new Wu().loadAsync(`/characters/${n}.glb`),r.catch(()=>yf.delete(n)),yf.set(n,r)),r}function xf(e,t){let n=`wear/${e}-${t}`,r=yf.get(n);return r||(r=new Wu().loadAsync(`/characters/${n}.glb`),r.catch(()=>yf.delete(n)),yf.set(n,r)),r}var Sf=8,Cf=`
attribute vec4 _muscle;
uniform float uAct[${Ru}];
varying vec2 vMus;
varying vec3 vRest;
varying float vFront;
`,wf=`
{
  float a0 = uAct[int(_muscle.x + 0.5)], a1 = uAct[int(_muscle.z + 0.5)];
  float m0 = _muscle.y / 255.0, m1 = _muscle.w / 255.0;
  vMus = a0 * m0 >= a1 * m1 ? vec2(a0, m0) : vec2(a1, m1);
  vRest = position;
  vFront = normal.z;
}
`,Tf=`
varying vec2 vMus;
varying vec3 vRest;
varying float vFront;
uniform float uMuscle, uCharge, uRim, uCloth, uShade, uHair, uHairCharge;
uniform vec3 uGlowA, uGlowB, uChargeColor, uHairGlow, uRimColor, uShadeTint, uCosmosA, uCosmosB;
uniform float uDeep, uCosmos, uClock;
float skyHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float skyNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(skyHash(i), skyHash(i + vec3(1, 0, 0)), f.x), mix(skyHash(i + vec3(0, 1, 0)), skyHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(skyHash(i + vec3(0, 0, 1)), skyHash(i + vec3(1, 0, 1)), f.x), mix(skyHash(i + vec3(0, 1, 1)), skyHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// Stars that stay where they are on the body: one, perhaps, in each cell of a grid laid through it.
float skyStars(vec3 p, float cells, float share, float size) {
  vec3 g = p * cells, id = floor(g);
  float h = skyHash(id);
  vec3 at = vec3(skyHash(id + 3.1), skyHash(id + 7.7), skyHash(id + 5.3)) * 0.6 + 0.2;
  float d = length(fract(g) - at);
  float twinkle = 0.65 + 0.35 * sin(uClock * (1.0 + 3.0 * h) + h * 40.0);
  return step(1.0 - share, h) * pow(max(0.0, 1.0 - d / size), 2.5) * twinkle;
}
uniform sampler2D uLogo;
uniform vec4 uLogoRect;
uniform float uWinter, uFrost;
uniform vec3 uFrostA, uFrostB, uFrostC;
uniform vec4 uHide[${Sf}];
#ifdef AURA_WORN
// Something worn: how its cloth is drawn (see PATTERNS), its second colour, and where the bands of a patterned
// sweater lie: (height of the chest band, half its depth, where along the arm the sleeve band is, the height of the arm).
uniform float uPattern, uTucked;
uniform vec3 uTrim;
uniform vec4 uBands;
// A band of knitted pattern: 'u' along it and 'v' across it (-1 to 1), in metres and in its own depth 'deep'.
float knitBand(float u, float v, float deep) {
  float av = abs(v);
  float edge = step(0.8, av) * step(av, 0.93);
  float zig = step(abs(av - 0.58 - (abs(fract(u / 0.028) - 0.5) - 0.25) * 0.3), 0.055);
  // Eight-pointed stars along the middle, as snowflakes are knitted.
  vec2 c = vec2((fract(u / 0.052) - 0.5) * 0.052, v * deep);
  float arms = min(min(abs(c.x), abs(c.y)), abs(abs(c.x) - abs(c.y)) * 0.7071);
  float star = step(arms, 0.0026) * step(length(c), deep * 0.36) * step(av, 0.4);
  return max(edge, max(zig, star));
}
#endif
// Ice in facets: how near this point is to the crack between two of them (0 on the crack), and a number of its own for the facet it is in.
vec2 iceCells(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = vec3(skyHash(i + g + 1.3), skyHash(i + g + 5.1), skyHash(i + g + 9.7));
    float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = skyHash(i + g + 2.2); } else if (d < d2) d2 = d;
  }
  return vec2(d2 - d1, id);
}
`,Ef=`
{
  // Skin under something worn is not drawn.
  if (uCloth < 0.5 && uHair < 0.5) {
    float across = abs(vRest.x);
    for (int i = 0; i < ${Sf}; i++) if (across > uHide[i].x && across < uHide[i].y && vRest.y > uHide[i].z && vRest.y < uHide[i].w) discard;
  }
#ifdef AURA_WORN
  // Tucked into a boot: what is inside the boot is not drawn.
  if (vRest.y < uTucked) discard;
  {
    // Rows of knitting run round the body, and round each arm.
    float onArm = step(uBands.z > 0.0 ? uBands.z - 0.34 : 1e3, abs(vRest.x));
    float run = mix(vRest.y, abs(vRest.x), onArm);
    if (uPattern > 0.5) diffuseColor.rgb *= 0.9 + 0.1 * sin(run * 1140.0) + 0.05 * sin(mix(atan(vRest.x, vRest.z), atan(vRest.y - uBands.w, vRest.z), onArm) * 110.0);
    if (uPattern > 1.5 && uPattern < 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * (0.92 + 0.08 * sin(run * 1140.0)), step(0.5, fract(run / 0.036)));
    if (uPattern > 2.5) {
      float chest = (vRest.y - uBands.x) / uBands.y;
      float sleeve = (abs(vRest.x) - uBands.z) / (uBands.y * 0.62);
      float on = max((1.0 - onArm) * step(abs(chest), 1.0) * knitBand(atan(vRest.x, vRest.z) * 0.13, chest, uBands.y), onArm * step(abs(sleeve), 1.0) * knitBand(atan(vRest.y - uBands.w, vRest.z) * 0.045, sleeve, uBands.y * 0.62));
      diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * (0.92 + 0.08 * sin(run * 1140.0)), on);
    }
    // Fur: soft to the eye, lighter where it turns away.
    if (uPattern < -0.5) {
      float tuft = skyNoise(vRest * 420.0) * 0.6 + skyNoise(vRest * 170.0) * 0.4;
      diffuseColor.rgb *= 0.8 + 0.34 * tuft;
      totalEmissiveRadiance += diffuseColor.rgb * pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 1.6) * 0.16;
    }
  }
#endif
  float fres = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.4);
  // Muscle layer: the working muscle takes on the colour and gives off light, with a brighter contour.
  // Through clothing only the middle of a muscle shows: the cloth is a coarser surface than the skin.
  float fill = smoothstep(mix(0.08, 0.3, uCloth), mix(0.5, 0.8, uCloth), vMus.y);
  float line = smoothstep(0.03, 0.22, vMus.y) * (1.0 - smoothstep(0.26, 0.6, vMus.y));
  // Clamped: at the very edge of a triangle the interpolated value can dip below zero.
  float level = pow(max(vMus.x, 0.0), 0.8) * uMuscle * mix(1.0, 0.5, uCloth);
  float lit = level * fill;
  float edge = level * line * (1.0 - uCloth);
  // The lit skin takes the colour and stops mirroring the room, so it stays a colour; the studio light still models it.
  diffuseColor.rgb = mix(diffuseColor.rgb, uGlowA * 0.62, saturate(lit * 0.95 + edge * 0.5));
  roughnessFactor = mix(roughnessFactor, 0.8, saturate(lit));
  metalnessFactor *= 1.0 - saturate(lit);
  totalEmissiveRadiance += uGlowA * lit * (0.3 + 0.5 * fres) + uGlowB * (edge * 0.7 + lit * fres * 0.5);
  // Under a winter Aura the working muscle is not only lit: it turns, each Aura its own way.
  if (uWinter > 0.5 && level > 0.004) {
    if (uWinter < 2.5) {
      // Ice: the muscle crystallises into facets, with light in the cracks between them, and frost creeps out past its edge.
      vec2 c = iceCells(vRest * 30.0);
      float crack = smoothstep(0.09, 0.0, c.x);
      totalEmissiveRadiance += (uGlowB * crack * 1.15 + uGlowA * (c.y - 0.5) * 0.55) * lit;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.68 + 0.64 * c.y) + vec3(0.14) * crack, saturate(lit));
      float creep = skyNoise(vRest * 46.0) * skyNoise(vRest * 17.0 + 3.0);
      totalEmissiveRadiance += uGlowB * edge * smoothstep(0.1, 0.36, creep) * 1.1;
    } else if (uWinter < 3.5) {
      // Northern light: it flows through the muscle in bands.
      float flow = 0.5 + 0.5 * sin(vRest.y * 26.0 + skyNoise(vRest * 7.0 + vec3(0.0, uClock * 0.4, 0.0)) * 6.0 - uClock * 2.2);
      totalEmissiveRadiance += mix(uFrostB, uFrostC, flow) * lit * (0.2 + 0.8 * flow);
    } else {
      // Lights: small ones come on across the muscle.
      float pts = skyStars(vRest, 46.0, 0.5, 0.3) + skyStars(vRest + 2.3, 24.0, 0.35, 0.3);
      totalEmissiveRadiance += mix(uGlowB, vec3(1.0), 0.4) * pts * lit * 2.2;
    }
  }
  // Base: a quiet rim of light. Charge: the body itself glows.
  totalEmissiveRadiance += uRimColor * fres * min(uRim, 0.6) * mix(1.0, 0.35, uCloth);
  // A drawn body keeps its colours: the charge shows at its edge only.
  float drawnBody = step(0.5, uShade);
  totalEmissiveRadiance += uChargeColor * uCharge * mix(0.1 + 1.5 * fres, 0.9 * pow(fres, 1.6), drawnBody) * mix(1.0, 0.5, uCloth);
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(1.0), 0.35) , uCharge * (1.0 - uCloth) * (1.0 - drawnBody));
  // Hair that turns the colour of the Aura.
  float turned = uHair * uHairCharge;
  diffuseColor.rgb = mix(diffuseColor.rgb, uHairGlow, turned * 0.9);
  totalEmissiveRadiance += uHairGlow * turned * (0.35 + 0.9 * fres);
  if (uCloth > 0.5 && vFront > 0.35) {
    vec2 uv = (vRest.xy - uLogoRect.xy) / uLogoRect.zw + 0.5;
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 mark = texture2D(uLogo, uv);
      diffuseColor.rgb = mix(diffuseColor.rgb, mark.rgb, mark.a * smoothstep(0.35, 0.6, vFront));
    }
  }
}
`,Df=`
if (uShade > 0.5) {
  #if NUM_DIR_LIGHTS > 0
    float ndl = dot(normal, directionalLights[0].direction);
  #else
    float ndl = normal.y;
  #endif
  float open = 1.0;
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow keyShadow = directionalLightShadows[0];
    open = receiveShadow ? getShadow(directionalShadowMap[0], keyShadow.shadowMapSize, keyShadow.shadowIntensity, keyShadow.shadowBias, keyShadow.shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
  #endif
  float lightv = (ndl * 0.5 + 0.5) * mix(0.62, 1.0, open);
  float edge = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
  vec3 base = diffuseColor.rgb;
  vec3 drawn;
  if (uShade < 1.5) {
    // Cel: light and shade, a small highlight, and a cool tint in the shade.
    float lit = smoothstep(0.6, 0.62, lightv);
    float hot = smoothstep(0.9, 0.925, lightv);
    drawn = mix(base * uShadeTint, base, lit) + base * 0.14 * hot;
    // A third tone where the light does not reach at all: black, as a brush would leave it.
    drawn = mix(drawn, base * 0.06, uDeep * (1.0 - smoothstep(0.3, 0.32, lightv)));
    // Light from behind catches the edge that is turned away from the key.
    drawn += uRimColor * smoothstep(0.62, 0.66, edge) * (1.0 - lit) * uRim * 0.5;
  } else {
    // Ink: black, a hatched middle tone, and bare paper where the light lands.
    float mid = smoothstep(0.36, 0.375, lightv);
    float lit = smoothstep(0.6, 0.615, lightv);
    float hatch = step(0.5, fract((gl_FragCoord.x + gl_FragCoord.y) * 0.16));
    float tone = mix(0.05, mix(0.34 + 0.2 * hatch, 1.0, lit), mid);
    // The lines between muscles: wherever the surface folds inward.
    vec3 px = -dFdx(vViewPosition), py = -dFdy(vViewPosition);
    float bend = (dot(dFdx(normal), px) + dot(dFdy(normal), py)) / max(dot(px, px) + dot(py, py), 1e-9);
    float groove = smoothstep(7.0, 22.0, -bend) * (1.0 - uCloth);
    drawn = base * tone * (1.0 - 0.8 * groove);
    drawn += vec3(1.0, 0.36, 0.24) * smoothstep(0.7, 0.74, edge) * (1.0 - mid) * 0.22;
  }
  outgoingLight = drawn + totalEmissiveRadiance;
}
// A body that has become a piece of night sky: cloud in two colours, stars near and far, and light at its edge.
if (uCosmos > 0.001) {
  vec3 p = vRest;
  float cloud = skyNoise(p * 3.2 + vec3(0.0, uClock * 0.05, 0.0)) * 0.6 + skyNoise(p * 8.5 - vec3(uClock * 0.03)) * 0.4;
  vec3 sky = mix(uCosmosA, uCosmosB, smoothstep(0.42, 0.8, cloud)) * (0.2 + 0.5 * cloud);
  float stars = skyStars(p, 30.0, 0.34, 0.24) + skyStars(p + 4.7, 13.0, 0.26, 0.3) * 1.3 + skyStars(p + 9.1, 64.0, 0.45, 0.34) * 0.7;
  float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.2);
  vec3 night = sky + vec3(1.0, 0.97, 1.0) * stars * 2.4 + mix(uCosmosA, vec3(1.0), 0.8) * rim * 1.1;
  outgoingLight = mix(outgoingLight, night, uCosmos);
}
// Winter: the body itself turns as the Aura rises. It spreads in patches, from the edges of the figure inward.
if (uWinter > 0.5 && uFrost > 0.001) {
  vec3 p = vRest;
  vec3 V = normalize(vViewPosition);
  float fresW = pow(1.0 - saturate(dot(normal, V)), 2.6);
  float patches = skyNoise(p * 7.0) * 0.6 + skyNoise(p * 19.0 + 4.0) * 0.4;
  float cover = smoothstep(0.0, 0.3, uFrost * 1.4 - (1.0 - patches) * 0.9 + fresW * 0.35) * (1.0 - 0.55 * uCloth);
  vec3 turned = outgoingLight;
  if (uWinter < 1.5) {
    // Crystal: clear ice in facets. Each catches the light at its own angle; the cracks and the edge of the figure are bright.
    vec2 c = iceCells(p * 20.0);
    float crack = smoothstep(0.07, 0.0, c.x);
    vec3 tilt = normalize(normal + (vec3(skyHash(vec3(c.y * 91.0)), skyHash(vec3(c.y * 47.0 + 3.0)), skyHash(vec3(c.y * 13.0 + 7.0))) - 0.5) * 0.9);
    float glint = pow(saturate(dot(tilt, normalize(V + vec3(0.3, 0.8, 0.4)))), 26.0);
    float facing = 0.5 + 0.5 * saturate(dot(tilt, normalize(vec3(0.3, 0.8, 0.5))));
    turned = mix(uFrostB * 0.4, uFrostA * 0.82, c.y) * facing + vec3(1.0) * (crack * 0.5 + glint * 1.7) + mix(uFrostA, vec3(1.0), 0.6) * fresW * 1.2;
  } else if (uWinter < 2.5) {
    // Rime: hoar frost settles where a surface faces up, fine-grained and matt, and glitters.
    float settled = smoothstep(-0.25, 0.55, normal.y + patches - 0.5);
    float grain = skyNoise(p * 95.0);
    float glitter = skyStars(p, 90.0, 0.5, 0.3) + skyStars(p + 3.3, 44.0, 0.3, 0.3);
    vec3 white = mix(uFrostB, vec3(1.0), 0.72) * (0.7 + 0.3 * grain);
    turned = mix(outgoingLight * 0.62 + uFrostB * 0.12, white, settled) + vec3(1.0) * glitter * 1.9 + mix(uFrostA, vec3(1.0), 0.5) * fresW * 0.9;
  } else if (uWinter < 3.5) {
    // Northern light: bands of it move through the body, which goes dark between them.
    float wave = skyNoise(p * 4.0 + vec3(0.0, uClock * 0.25, 0.0));
    float bandA = 0.5 + 0.5 * sin(p.y * 15.0 + wave * 6.0 - uClock * 1.4);
    float bandB = 0.5 + 0.5 * sin(p.y * 6.0 - wave * 4.0 + uClock * 0.6 + 1.7);
    vec3 light = mix(mix(uFrostA, uFrostB, bandB), uFrostC, pow(bandA, 3.0) * 0.6);
    turned = outgoingLight * 0.3 + light * (0.2 + 0.75 * pow(bandA, 1.6)) + mix(light, vec3(1.0), 0.5) * fresW * 1.3;
  } else {
    // Lights: the body keeps its own colour, warmed, and small lights come on over it in the Aura's three colours.
    float l1 = skyStars(p, 34.0, 0.3, 0.3), l2 = skyStars(p + 3.1, 34.0, 0.3, 0.3), l3 = skyStars(p + 7.4, 34.0, 0.3, 0.3);
    turned = outgoingLight * 0.9 + uFrostA * 0.16 + (uFrostA * l1 + uFrostB * l2 * 1.3 + uFrostC * l3 * 1.3) * 2.6 + uFrostA * fresW * 0.8;
  }
  outgoingLight = mix(outgoingLight, turned, cover * 0.94);
}
`,Of=null;function kf(){return Of||(Of=new Pa({depthPacking:Ge}),Of.onBeforeCompile=e=>{e.vertexShader=du(e.vertexShader)},Of.customProgramCacheKey=()=>`aura-shadow`,Of)}function Af(e,t,n,r){let i=new ja(r?{color:r.colour,roughness:r.roughness,metalness:r.metalness,emissive:r.glow??`#000000`,emissiveIntensity:r.glow?.55:0}:e===`cloth`?{color:1184278,roughness:.78,metalness:0}:e===`hair`?{color:12171714,roughness:.5,metalness:.3}:e===`accent`?{color:15517567,roughness:.7,metalness:0}:{color:13027022,roughness:.4,metalness:.32});if(r){let e=i;e.defines={...e.defines,AURA_WORN:1}}return i.onBeforeCompile=i=>{r&&Object.assign(i.uniforms,{uPattern:{value:r.pattern},uTrim:{value:new B(r.trim)},uBands:{value:r.bands},uTucked:{value:r.tucked}}),Object.assign(i.uniforms,{uHide:t.hide}),Object.assign(i.uniforms,{uAct:{value:t.act},uMuscle:t.muscle,uGlowA:t.glowA,uGlowB:t.glowB,uCharge:t.charge,uChargeColor:t.chargeColor,uRim:t.rim,uRimColor:t.rimColor,uShadeTint:t.shadeTint,uDeep:t.deep,uCosmos:t.cosmos,uClock:t.clock,uCosmosA:t.cosmosA,uCosmosB:t.cosmosB,uWinter:t.winter,uFrost:t.frost,uFrostA:t.frostA,uFrostB:t.frostB,uFrostC:t.frostC,uCloth:{value:+(e===`cloth`||e===`accent`)},uShade:t.shade,uHair:{value:+(e===`hair`)},uHairGlow:t.hairGlow,uHairCharge:t.hairCharge,uLogo:{value:Kd()},uLogoRect:{value:[n.x,n.y,n.width,n.height]}}),i.vertexShader=du(i.vertexShader).replace(`#include <common>`,`#include <common>\n${Cf}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${wf}`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>\n${Tf}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${Ef}`).replace(`#include <opaque_fragment>`,`${Df}\n#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`aura-${e}${r?`-worn`:``}`,i}var jf=class{id;group=new _i;rig;look={act:new Float32Array(Ru),muscle:{value:1},glowA:{value:new B(16723855)},glowB:{value:new B(14268671)},charge:{value:0},chargeColor:{value:new B(10980351)},rim:{value:.22},shade:{value:0},rimColor:{value:new B(`#cfdaff`)},shadeTint:{value:new L(.5,.48,.66)},deep:{value:0},cosmos:{value:0},cosmosA:{value:new B(`#7a4dff`)},cosmosB:{value:new B(`#ff7ad9`)},clock:{value:0},hairGlow:{value:new B(16777215)},hairCharge:{value:0},winter:{value:0},frost:{value:0},frostA:{value:new B(`#9fe8ff`)},frostB:{value:new B(`#2f9dff`)},frostC:{value:new B(`#ffffff`)},hide:{value:Array.from({length:Sf},()=>new Xt(0,0,0,0))}};style=i.aura;meshes=[];bones={};materials=[];kinds=new Map;outlines=[];soft=[];hangs=null;worn=[];constructor(e,t){this.id=e,this.rig=new uf(e);let n=Ud(t.scene),r=t.scene.userData.logo??t.scenes[0]?.userData.logo??{x:0,y:0,width:.001,height:.001};n.traverse(e=>{e.isBone&&Xl.includes(e.name)&&(this.bones[e.name]=e);let t=e;if(!t.isMesh)return;let n=t.material.name,i=n===`cloth`||n===`hair`||n===`accent`?n:`skin`,a=Af(i,this.look,r);this.kinds.set(a,i),t.geometry.getAttribute(`_muscle`)||(t.geometry=t.geometry.clone(),t.geometry.setAttribute(`_muscle`,t.geometry.getAttribute(`skinIndex`).clone()),t.geometry.getAttribute(`_muscle`).array.fill(0)),t.material=a,t.frustumCulled=!1,t.castShadow=!0,t.customDepthMaterial=kf(),this.materials.push(a),this.meshes.push(t),t.geometry.getAttribute(`_soft`)&&t.skeleton&&!this.soft.includes(t.skeleton)&&this.soft.push(t.skeleton)}),this.group.add(n)}wear(e,t){for(let e of this.worn){e.mesh.removeFromParent(),e.mat.dispose();let t=this.meshes.indexOf(e.mesh);t>=0&&this.meshes.splice(t,1)}this.worn.length=0,this.hangs=null;let n=this.meshes.find(e=>e.isSkinnedMesh),r=nu(this.id),i=r.scale,a=r.joints,o=(this.id===`female`?1.05:1.032)*i,s=a.handL[0]-.03*i,c={hands:[[a.handL[0]-.05*i,9,-9,9]],shins:[[0,9,a.footL[1]+.038*i,a.lowerLegL[1]-.093*i]],feet:[[0,9,-9,a.footL[1]+.192*i]],ankles:[[0,9,-9,a.footL[1]+.142*i]],torso:[[0,s-.008*i,o-.008*i,1.53*i],[.1*i,s-.008*i,1.5*i,1.7*i]],shoulders:[[0,.239*i,1.4*i,1.548*i]]},l=[...new Set(e.flatMap(e=>e.covers??[]))],u=l.flatMap(e=>c[e]).slice(0,Sf);this.look.hide.value.forEach((e,t)=>u[t]?e.set(...u[t]):e.set(0,0,0,0));let d=l.includes(`ankles`)?a.footL[1]+.125*i:-9;for(let e of this.meshes)e.name===`top`&&(e.visible=!l.includes(`torso`));if(!n)return;let f=new Xt(1.335*i,.062*i,s-.1*i,a.upperArmL[1]);e.forEach((e,r)=>{t[r]?.scene.traverse(t=>{let r=t;if(!r.isMesh)return;let i=r.material.name,a=_f.indexOf(e.pattern),o=i===`trim`||i===`fur`?{colour:i===`fur`?`#7a5638`:e.trim,trim:e.trim,pattern:-1,roughness:1,metalness:0,bands:f,tucked:-9}:i===`gold`?{colour:`#e6b450`,trim:e.trim,pattern:0,roughness:.26,metalness:1,bands:f,tucked:-9}:i===`horn`?{colour:`#9c7852`,trim:e.trim,pattern:0,roughness:.62,metalness:0,bands:f,tucked:-9}:i===`ice`?{colour:`#d8f2ff`,trim:e.trim,pattern:0,roughness:.1,metalness:.25,glow:`#58bcff`,bands:f,tucked:-9}:i===`glass`?{colour:e.main,trim:e.trim,pattern:0,roughness:.08,metalness:.75,bands:f,tucked:-9}:i===`dark`?{colour:`#17171c`,trim:e.trim,pattern:0,roughness:.8,metalness:0,bands:f,tucked:-9}:{colour:e.main,trim:e.trim,pattern:a,roughness:a===0?.74:.95,metalness:0,bands:f,tucked:e.covers?.includes(`shins`)||e.covers?.includes(`feet`)?d:-9},s=Af(`cloth`,this.look,{x:0,y:0,width:.001,height:.001},o),c=r.geometry.clone();c.getAttribute(`_muscle`)||(c.setAttribute(`_muscle`,c.getAttribute(`skinIndex`).clone()),c.getAttribute(`_muscle`).array.fill(0));let l=new Ni(c,s);l.name=`worn:${e.file}:${r.name}`,l.bind(n.skeleton,n.bindMatrix),l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=n.receiveShadow,l.customDepthMaterial=kf(),n.parent.add(l),this.worn.push({mesh:l,mat:s}),this.meshes.push(l),c.getAttribute(`_hang0`)&&(this.hangs=n.skeleton)})})}setStyle(e){let t=r(e);this.style=t,this.look.rimColor.value.set(t.rimColour),this.look.shadeTint.value.set(...t.shadeTint??[.5,.48,.66]),this.look.deep.value=t.deep??0;let n=t.shading!==`studio`;this.look.shade.value=t.shading===`cel`?1:t.shading===`ink`?2:0,this.look.rim.value=t.rim,t.hairGlow||(this.look.hairCharge.value=0);for(let r of this.materials){let i=this.kinds.get(r);i===`skin`?(r.color.set(e?.skin??`#c6c6ce`),t.skinWash&&r.color.lerp(new B(t.skinWash.colour),t.skinWash.amount),r.roughness=t.roughness,r.metalness=t.metalness):i===`hair`?(r.color.set(e?.hair??`#b9b9c2`),r.roughness=n?1:.5,r.metalness=n?0:.3):i===`accent`?r.color.set(e?.accent??`#ecc77f`):r.color.set(t.cloth),r.envMapIntensity=+!n}for(let e of this.meshes)e.receiveShadow=n;for(let e of this.outlines)e.removeFromParent(),e.material.dispose();if(this.outlines.length=0,t.outline>0)for(let e of this.meshes){let n=new Ni(e.geometry,new oi({side:1,uniforms:{uWidth:{value:t.outline*this.rig.body.scale},uColour:{value:new B(t.outlineColour)},uCosmos:this.look.cosmos},vertexShader:`
            #include <common>
            #include <skinning_pars_vertex>
            ${lu}
            uniform float uWidth;
            void main() {
              vec3 objectNormal = normal;
              #include <skinbase_vertex>
              ${uu}
              #include <skinnormal_vertex>
              vec3 transformed = position;
              #include <skinning_vertex>
              transformed += normalize(objectNormal) * uWidth;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
            }`,fragmentShader:`uniform vec3 uColour; uniform float uCosmos; void main() { gl_FragColor = vec4(mix(uColour, vec3(1.0), uCosmos), 1.0); }`}));n.bind(e.skeleton,e.bindMatrix),n.frustumCulled=!1,e.parent.add(n),this.outlines.push(n)}}pose(e,t=0){let n=this.rig;n.solve(e);for(let e of Xl)n.local(e,this.bones[e].quaternion);this.bones.hips.position.copy(n.pos.hips),this.sway(t),this.hang(t)}downs=ou.map(()=>({at:new L(0,-1,0),speed:new L,live:!1}));hang(e){let t=this.hangs;if(!t)return;t.boneTexture||t.computeBoneTexture();let n=Math.PI*2*cu.rate,r=n*n,i=2*cu.damping*n,a=new I,o=new L;ou.forEach((n,s)=>{o.set(0,-1,0).applyQuaternion(a.copy(this.rig.rot[n]).invert()),n===`upperChest`&&(o.z=Math.max(0,o.z),o.length()<.35&&(o.y-=.35-o.length()),o.normalize());let c=this.downs[s];if(!c.live||e<=0||e>.1)c.at.copy(o),c.speed.set(0,0,0),c.live=!0;else{let t=Math.ceil(e/.008),n=e/t;for(let e=0;e<t;e++)c.speed.addScaledVector(o.clone().sub(c.at),r*n).multiplyScalar(Math.max(0,1-i*n)),c.at.addScaledVector(c.speed,n);c.at.length()<.2&&c.at.copy(o),c.at.normalize()}let l=su*16+s*4;t.boneMatrices.length>=l+3&&(t.boneMatrices[l]=c.at.x,t.boneMatrices[l+1]=c.at.y,t.boneMatrices[l+2]=c.at.z)})}swing={mass:new L,speed:new L,chest:new L,off:new L,live:!1};sway(e){if(!this.soft.length)return;let t=this.swing,n=this.rig.pos.upperChest;if(!t.live||e<=0||e>.1||n.distanceTo(t.chest)>.12)t.mass.copy(n),t.speed.set(0,0,0),t.live=!0;else{let r=Math.PI*2*iu.rate,i=r*r,a=2*iu.damping*r,o=Math.ceil(e/.006),s=e/o,c=n.clone().sub(t.chest).divideScalar(e);for(let e=1;e<=o;e++){let r=t.chest.clone().lerp(n,e/o);t.speed.addScaledVector(r.sub(t.mass),i*s).addScaledVector(t.speed.clone().sub(c),-a*s),t.mass.addScaledVector(t.speed,s)}}t.chest.copy(n),t.off.copy(t.mass).sub(n);let r=iu.most*this.rig.body.scale;t.off.length()>r&&(t.off.setLength(r),t.mass.copy(n).add(t.off));for(let e of this.soft){e.boneTexture||e.computeBoneTexture();let n=ru*16+12;e.boneMatrices.length>=n+3&&(e.boneMatrices[n]=t.off.x,e.boneMatrices[n+1]=t.off.y,e.boneMatrices[n+2]=t.off.z)}}dispose(){for(let e of this.worn)e.mesh.geometry.dispose(),e.mat.dispose();for(let e of this.outlines)e.removeFromParent(),e.material.dispose();this.materials.forEach(e=>e.dispose()),this.group.removeFromParent()}};async function Mf(e,t=`aura`,n=[]){let[r,...i]=await Promise.all([bf(e,t),...n.map(t=>xf(t.file,e).catch(()=>null))]),a=new jf(e,r),o=n.filter((e,t)=>i[t]);return o.length&&a.wear(o,i.filter(Boolean)),a}var K=[[`L`,1],[`R`,-1]],q=Math.PI/180,J=(e,t,n=0)=>new L(n,t,e);function Nf(e,t,n,r){let i=new L(0,e.rest.upperLegL.y-e.rest.hips.y,e.rest.upperLegL.z-e.rest.hips.z).applyQuaternion(t);return r.copy(n).sub(i)}function Y(e,t,n){for(let r=0;r<3;r++){e.solve(t);let r=e.pos.upperArmL.clone().add(e.pos.upperArmR).multiplyScalar(.5);t.hips.add(n.clone().sub(r))}e.solve(t)}function Pf(e,t,n,r){let i=(Math.atan2(e.ball.y,e.ball.z)-Math.atan2(n.y-t.y,n.z-t.z))/q;r.foot.copy(t),r.rot.copy(W(i)),r.toes=Math.max(0,Math.min(85,i))}function Ff(e,t,n,r,i){Pf(e,pf(t,n,(e.upperLeg+e.lowerLeg)*.998,e.ball.length(),r),n,i)}function If(e,t,n,r=.014){let i=e.ball.length(),a=(e.upperLeg+e.lowerLeg)*.998,o=a+e.trunk,s=.2;for(let e=0;e<12;e++)s=Math.asin(Math.max(-.5,Math.min(.95,(n-r-i*Math.cos(s))/o)));let c=J(Math.cos(s),Math.sin(s)),l=J(t-i*Math.sin(s),r+i*Math.cos(s));return{angle:s/q,pad:r,ankle:l,hip:l.clone().addScaledVector(c,a),shoulder:l.clone().addScaledVector(c,o)}}function Lf(e,t,n,r=3){let i=90-t.angle;n.pelvis.copy(W(i-r)),n.chest.copy(W(i+r*.6)),Nf(e,n.pelvis,t.hip,n.hips);for(let[r,i]of K){let a=i*e.rest.upperLegL.x;Pf(e,t.ankle.clone().setX(a),J(t.ankle.z+e.ball.length()*Math.sin(t.angle*q),t.pad,a),n.leg[r]),n.leg[r].knee.set(0,-1,.2)}}function Rf(e,t,n,r,i,a=3,o=.014){let s=new L,c=r;for(let l=0;l<4;l++){let u=If(e.body,n,c,o);Lf(e.body,u,t,a),i(l?s:u.shoulder),e.solve(t),s.copy(e.pos.upperArmL).add(e.pos.upperArmR).multiplyScalar(.5),c+=r-s.y}return s}function zf(e,t,n,r=50,i=0){let a=e.body;for(let[o,s]of K){let c=e.pos[`upperLeg${o}`],l=t.pelvis.clone().multiply(W(-n)).multiply(new I().setFromAxisAngle(new L(0,0,1),s*i*q)),u=new L(0,-1,0).applyQuaternion(l),d=t.leg[o];d.foot.copy(c).addScaledVector(u,(a.upperLeg+a.lowerLeg)*.999),d.rot.copy(l).multiply(W(r)),d.knee.copy(new L(0,0,1).applyQuaternion(l)),d.toes=-18}}var X=e=>.024*e.scale;function Bf(e,t,n,r,i,a=8,o=0){for(let[s,c]of K){let l=t.arm[s];l.hand.set(c*r,o+X(e),n),l.rot.copy(G(s,new L(c*Math.sin(a*q),0,Math.cos(a*q)),new L(0,-1,0))),l.elbow.set(c*i.x,i.y,i.z),l.grip=.04,l.shrug=0}}function Vf(e,t,n,r,i,a,o,s=1){let c=a.clone().normalize(),l=o.clone().normalize();t.hand.copy(r).addScaledVector(c,i*.35-e.knuckle).addScaledVector(l,-(i+.012*e.scale)),t.rot.copy(G(n,c,l)),t.grip=s}function Hf(e,t,n,r,i=`over`){for(let[a,o]of K)Vf(e,t.arm[a],a,new L(o*r,n.height,n.z??0),n.radius,new L(0,1,0),new L(0,0,i===`over`?1:-1))}var Uf={low:1.5,square:1.05,tall:.82},Z=e=>e*e*(3-2*e);function Q(e,t=.42,n=.08){if(e<t)return Z(e/t);if(e<t+n)return 1;let r=1-t-n;return 1-Z(Math.min(1,(e-t-n)/(r*.86)))}var $=(e,t,n)=>e+(t-e)*n,Wf=e=>({height:2.32*e.scale,width:1.3*e.scale,radius:.0165*e.scale});function Gf(e,t,n,r,i=0){let a=e.body,o=a.scale,s=Wf(a),c=a.rest.upperArmL.x+.125*o;Hf(a,t,s,c);let l=t.arm.L.hand,u=a.upperArm+a.lowerArm,d=e=>new L(0,l.y-Math.sqrt(Math.max(0,(u*.9985)**2-e**2)),l.z+.004*o),f=new L(0,l.y-.04*o,l.z-.08*o),p=e=>{let t=e.clone().lerp(f,n);return t.z+=Math.sin(n*Math.PI)*-.02*o+i*.03*o,t},m=p(d(c-a.rest.upperArmL.x));t.chest.copy(W($(1,-13,n)+i*2)),t.pelvis.copy(W($(5,0,n)+i*3)),t.head.copy(W($(-4,-16,Z(n))));for(let[e,i]of K){let a=t.arm[e];a.elbow.set(i*1,-.5,$(.5,-.15,n)),a.shrug=$(1-1.2*r,-.9,n)}t.hips.set(0,m.y-a.trunk,m.z),Y(e,t,m),Y(e,t,p(d(Math.hypot(l.x-e.pos.upperArmL.x,l.z-e.pos.upperArmL.z)))),zf(e,t,$(9,14,n),46)}var Kf={id:`pull-up`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.4,camera:`back`,azimuth:152,elevation:2,beat:.5,props:e=>[{kind:`bar`,...Wf(e)}],detail:{forearm_flex:.5,forearm_ext:.3,rear_cuff:.6},standard:`Starts from a dead hang with straight arms; chin clearly over the bar; no swing or kick; lowered under control to straight arms.`,effort:e=>.3+.7*Q(e,.4,.1),pose(e,t,n){let r=Q(e,.4,.1);Gf(t,n,Math.max(0,(r-.08)/.92),Math.min(1,r/.08))}},qf={id:`dead-hang`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`front`,azimuth:28,elevation:2,props:e=>[{kind:`bar`,...Wf(e)}],standard:`Full grip, arms straight, shoulders relaxed up by the ears, body still, feet clear of the floor.`,effort:()=>.6,pose(e,t,n){Gf(t,n,0,.12+.05*Math.sin(e*Math.PI*2),Math.sin(e*Math.PI*2)*.35)}},Jf=Math.PI/180,Yf=e=>[{kind:`bar`,...Wf(e)}],Xf=e=>new L(0,-Math.cos(e*Jf),Math.sin(e*Jf)),Zf=e=>new L(0,Math.sin(e*Jf),Math.cos(e*Jf));function Qf(e,t,n,r=0,i=46){let a=e.body,o=n-r;for(let[s]of K){let c=t.leg[s],l=e.pos[`upperLeg${s}`];r<1?c.foot.copy(l).addScaledVector(Xf(n),(a.upperLeg+a.lowerLeg)*.999):c.foot.copy(l).addScaledVector(Xf(n),a.upperLeg).addScaledVector(Xf(o),a.lowerLeg),c.knee.copy(Zf(n)),c.rot.copy(W(-o+i)),c.toes=-18}}function $f(e,t,n){let r=e.body,i=r.scale,a=r.rest.upperArmL.x+(n.wide??.125)*i;Hf(r,t,Wf(r),a,n.grip);let o=t.arm.L.hand,s=(r.upperArm+r.lowerArm)*.9985,c=(n.back??0)*i-.004*i,[l,u]=n.top??[.04,.08],d=new L(0,o.y-l*i,o.z-u*i),f=n.u,p=e=>{let t=new L(0,o.y-Math.sqrt(Math.max(0,s**2-e**2-c**2)),o.z-c).lerp(d,f);return t.z-=Math.sin(f*Math.PI)*(n.arc??.02)*i,t},[m,h,g,_]=[n.lean??[1,-13],n.tilt??[5,0],n.look??[-4,-16],n.elbow??[1,-.5,.5,-.15]];t.chest.copy(W($(m[0],m[1],f))),t.pelvis.copy(W($(h[0],h[1],f))),t.head.copy(W($(g[0],g[1],Z(f))));for(let[e,r]of K){let i=t.arm[e];i.elbow.set(r*_[0],_[1],$(_[2],_[3],f)),i.shrug=$(1-1.2*n.active,-.9,f)}let v=p(a-r.rest.upperArmL.x);t.hips.set(0,v.y-r.trunk,v.z),Y(e,t,v),Y(e,t,p(Math.abs(o.x-e.pos.upperArmL.x)))}var ep={forearm_flex:.5,forearm_ext:.3},tp={id:`scap-pull`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.6,camera:`back`,azimuth:160,elevation:2,beat:.34,props:Yf,standard:`Arms straight the whole time; the shoulders pull down away from the ears and the body visibly rises; a one-second pause at the top; lowered slowly, no bounce.`,effort:e=>.3+.7*Q(e,.28,.28),pose(e,t,n){let r=Q(e,.28,.28);$f(t,n,{u:0,active:.05+1.5*r,lean:[1-4*r,0],tilt:[5-2*r,0],look:[-4-4*r,0]}),Qf(t,n,9+3*r)}},np={id:`negative-pullup`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:7.4,camera:`back`,azimuth:152,elevation:2,beat:.74,props:Yf,detail:{...ep,rear_cuff:.6},standard:`Starts with the chin over the bar; lowered evenly for at least five seconds, no drop through the middle; finishes in a full hang with straight arms.`,effort:e=>e<.72?.75+.25*Math.sin(e/.72*Math.PI):.2,pose(e,t,n){let r=Math.min(1,e/.72),i=e<.82?0:Z((e-.82)/.18),a=e<.72?1-(.85*r+.15*Z(r)):i;$f(t,n,{u:Math.max(0,(a-.08)/.92),active:e<.72?Math.min(1,a/.08):i});let o=Math.sin(i*Math.PI);Qf(t,n,$(9,14,a)+10*o,34*o)}},rp={id:`chin-up`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.4,camera:`three-quarter`,azimuth:30,elevation:2,beat:.5,props:Yf,detail:ep,standard:`Underhand grip at shoulder width; starts from a dead hang with straight arms; chin clearly over the bar; no kip or leg swing; lowered to straight arms.`,effort:e=>.3+.7*Q(e,.4,.1),pose(e,t,n){let r=Q(e,.4,.1),i=Math.max(0,(r-.08)/.92);$f(t,n,{u:i,active:Math.min(1,r/.08),grip:`under`,wide:.012,top:[.045,.15],elbow:[.32,-1,.6,.45],lean:[1,-11],look:[-4,-14],arc:.1}),Qf(t,n,$(9,14,i))}},ip={id:`chest-to-bar`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.6,camera:`back`,azimuth:148,elevation:2,beat:.5,props:Yf,detail:{...ep,rear_cuff:.8},standard:`From a dead hang with straight arms; the chest, not the chin, comes to the bar; elbows finish behind the body; no kip or kick; lowered to straight arms.`,effort:e=>.3+.7*Q(e,.4,.1),pose(e,t,n){let r=Q(e,.4,.1),i=Math.max(0,(r-.08)/.92);$f(t,n,{u:i,active:Math.min(1,r/.08),top:[-.115,.12],lean:[1,-27],tilt:[5,-9],look:[-4,-30],elbow:[1,-.55,.5,-.75],arc:.035}),Qf(t,n,$(9,18,i))}},ap={id:`hanging-knee-raise`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.4,camera:`side`,azimuth:62,elevation:3,beat:.42,props:Yf,standard:`Shoulders set, arms straight; knees above hip height with the pelvis curled up, not only the thighs lifted; lowered slowly; the body does not swing.`,effort:e=>.25+.75*Q(e,.36,.1),pose(e,t,n){let r=Q(e,.36,.1);$f(t,n,{u:0,active:.85,back:.035*r,lean:[1-5*r,0],tilt:[5-31*r,0],look:[-4+6*r,0]}),Qf(t,n,$(8,116,r),$(4,108,r),$(46,30,r))}},op={id:`hanging-leg-raise`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:5.4,camera:`side`,azimuth:62,elevation:3,beat:.3,props:Yf,standard:`Legs straight and together, toes pointed; raised to horizontal; no swing to start it; about three seconds down to a still hang.`,effort:e=>.25+.75*Q(e,.26,.06),pose(e,t,n){let r=Q(e,.26,.06);$f(t,n,{u:0,active:.9,back:.06*r,lean:[1-8*r,0],tilt:[5-23*r,0],look:[-4+5*r,0]}),Qf(t,n,$(8,92,r))}},sp=e=>[.2*e.scale,.079*e.scale],cp=new Map;function lp(e){let t=e.body,n=cp.get(t.id);if(n)return n;let r=Wf(t),[i,a]=sp(t),o=Math.hypot((t.upperLeg+t.lowerLeg)*.999+i,a),s=new L(0,r.height-r.radius-.012*t.scale,0),c=vp(),l=t=>(fp(e,c,1,t),up(e).distanceTo(s)-o),u=-20,d=l(u),f=-45,p=l(f);for(let e=0;e<12&&Math.abs(p)>2e-4&&p!==d;e++){let e=Math.max(-80,Math.min(0,f-p*(f-u)/(p-d)));u=f,d=p,f=e,p=l(f)}let m=s.sub(up(e)),h={lean:f,legs:(Math.atan2(m.z,-m.y)/Jf+360)%360-Math.atan2(a,o)/Jf};return cp.set(t.id,h),h}var up=e=>e.pos.upperLegL.clone().add(e.pos.upperLegR).multiplyScalar(.5),dp=22;function fp(e,t,n,r){let i=(e.body.upperArm+e.body.lowerArm)/e.body.scale;$f(e,t,{u:0,active:.9+.3*n,back:i*Math.sin(dp*n*Jf),lean:[$(1,r,n),0],tilt:[$(5,r-44,n),0],look:[$(-4,r+18,n),0]})}var pp={id:`toes-to-bar`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:4.6,camera:`side`,azimuth:64,elevation:3,beat:.4,props:Yf,standard:`From a still hang; legs straight throughout; the toes touch the bar; arms straight; no kip; lowered under control to a still hang.`,effort:e=>.25+.75*Q(e,.34,.07),pose(e,t,n){let r=Z(Q(e,.34,.07)),i=lp(t);fp(t,n,r,i.lean),Qf(t,n,$(8,i.legs,r),0,$(46,50,r))}};function mp(e,t,n){let r=e.body,i=r.scale,a=Wf(r),o=r.rest.upperArmL.x+.1*i,s=16*Jf;for(let[e,n]of K)Vf(r,t.arm[e],e,new L(n*o,a.height,0),a.radius,new L(0,Math.cos(s),Math.sin(s)),new L(0,-Math.sin(s),Math.cos(s))),t.arm[e].elbow.set(n,-.2,-.4),t.arm[e].shrug=-.7;let c=t.arm.L.hand,l=(r.upperArm+r.lowerArm)*.9985,u=n.off*i,d=e=>new L(0,c.y-Math.sqrt(Math.max(0,l**2-e**2-u**2)),c.z-u);t.chest.copy(W(n.chest)),t.pelvis.copy(W(n.pelvis)),t.head.copy(W(n.head));let f=d(o-r.rest.upperArmL.x);t.hips.set(0,f.y,f.z+r.trunk),Y(e,t,f),Y(e,t,d(Math.abs(c.x-e.pos.upperArmL.x))),Qf(e,t,n.hip,n.knee,40)}var hp=e=>.7*Math.sin(e*Math.PI*2)+.3*Math.sin(e*Math.PI*6+1),gp={id:`tuck-fl`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:72,elevation:2,props:Yf,standard:`Arms locked; the back level with the floor and the hips at shoulder height, not hanging below; knees tight to the chest.`,effort:e=>.75+.1*hp(e),pose(e,t,n){let r=hp(e);mp(t,n,{off:.2,chest:-74.5+r,pelvis:-110.5+r,head:-58,hip:250-r,knee:150})}},_p={id:`adv-tuck-fl`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:72,elevation:2,props:Yf,standard:`Arms locked; back flat and level with the floor; hips opened to 90° with the thighs upright; shoulders pulled down and back, not rolling forward.`,effort:e=>.8+.1*hp(e),pose(e,t,n){let r=hp(e);mp(t,n,{off:.275,chest:-90+r,pelvis:-93+r,head:-78,hip:180-r,knee:96})}},vp=()=>({hips:new L,pelvis:W(0),chest:W(0),head:W(0),arm:{L:{hand:new L,rot:W(0),elbow:new L,grip:0,shrug:0},R:{hand:new L,rot:W(0),elbow:new L,grip:0,shrug:0}},leg:{L:{foot:new L,rot:W(0),knee:new L,toes:0},R:{foot:new L,rot:W(0),knee:new L,toes:0}}});function yp(e,t,n,r,i,a){let o=Wf(e),s=100*a*Jf,c=new L(0,Math.cos(s),Math.sin(s)),l=new L(0,-Math.sin(s),Math.cos(s)),u=t.arm[n];u.hand.set(r*i,o.height,0).addScaledVector(c,o.radius*.35-e.knuckle*$(1,.45,a)).addScaledVector(l,-(o.radius+.012*e.scale)),u.rot.copy(G(n,c,l)),u.grip=$(1,.8,a)}var bp=[tp,np,rp,ap,ip,op,pp,gp,_p,{id:`muscle-up`,revision:1,stage:`tall`,kind:`reps`,period:5,camera:`side`,azimuth:58,elevation:4,beat:.66,props:Yf,detail:ep,standard:`From a hang; pulled high enough that both elbows come over the bar together; the chest comes forward over the bar; finished with the arms locked out on top; minimal swing.`,effort:e=>e<.62?.5+.5*Math.sin(e/.62*Math.PI):.35,pose(e,t,n){let r=t.body,i=r.scale,a=Wf(r),o=r.rest.upperArmL.x+.125*i,s=(r.upperArm+r.lowerArm)*.9985,c=e<.05?0:e<.27?Z((e-.05)/.22):e<.43?1+Z((e-.27)/.16):e<.62?2+Z((e-.43)/.19):e<.72?3:3*(1-Z((e-.72)/.26)),l=Math.min(3,Math.max(0,c)),u=Math.min(2,Math.floor(l)),d=l-u,f=e=>{let t=Math.sqrt(Math.max(0,s**2-e**2)),c=.035*i,l=[{y:-(r.knuckle-a.radius*.35)-t,z:-.03*i,chest:1,pelvis:5,head:-4,turn:0,legs:9,shrug:.4,elbow:[1,-.5,.5]},{y:.05*i,z:-.19*i,chest:-16,pelvis:-14,head:-14,turn:.12,legs:30,shrug:-.9,elbow:[.9,-.5,-.8]},{y:.135*i,z:.015*i,chest:40,pelvis:30,head:14,turn:1,legs:-8,shrug:.2,elbow:[.55,.35,-1]},{y:c+Math.sqrt(Math.max(0,(s*.999)**2-e**2-(.05*i)**2)),z:.016*i,chest:9,pelvis:6,head:2,turn:1,legs:4,shrug:-.6,elbow:[.6,.1,-1]}],f=l[u],m=l[u+1],h=e=>$(f[e],m[e],d);n.chest.copy(W(h(`chest`))),n.pelvis.copy(W(h(`pelvis`))),n.head.copy(W(h(`head`)));for(let[e,t]of K)yp(r,n,e,t,o,h(`turn`)),n.arm[e].elbow.set(t*$(f.elbow[0],m.elbow[0],d),$(f.elbow[1],m.elbow[1],d),$(f.elbow[2],m.elbow[2],d)),n.arm[e].shrug=h(`shrug`);p=h(`legs`);let g=u===1?Math.sin(d*Math.PI)*.03*i:u===0?Math.sin(d*Math.PI)*.025*i:0;return new L(0,a.height+h(`y`),h(`z`)-g)},p=0,m=f(o-r.rest.upperArmL.x);n.hips.set(0,m.y-r.trunk,m.z),Y(t,n,m),Y(t,n,f(Math.abs(n.arm.L.hand.x-t.pos.upperArmL.x))),Qf(t,n,p,0,44)}}],xp=e=>Math.sin(e*Math.PI*2),Sp={id:`plank`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`hold`,period:4.6,camera:`side`,azimuth:64,elevation:8,detail:{delt_lat:.2,delt_ant:.5},standard:`Elbows under the shoulders; heels, hips and shoulders in one line; no sag in the lower back and no hips in the air; breathing.`,effort:()=>.7,pose(e,t,n){let r=t.body,i=r.scale,a=.04*i,o=Rf(t,n,0,a+r.upperArm+.002*i*xp(e),e=>{for(let[t,o]of K){let s=n.arm[t];s.hand.set(o*r.rest.upperArmL.x*.97,a-.004*i,e.z+r.lowerArm),s.rot.copy(G(t,new L(-o*.1,0,1).normalize(),new L(0,-1,0))),s.elbow.set(o*.05,-1,-.05),s.grip=.1,s.shrug=-.1}},4),s=Math.asin(Math.min(1,(o.y-t.pos.upperLegL.y)/r.trunk))*(180/Math.PI);n.head.copy(W(90-s-6))}},Cp={id:`hollow-hold`,revision:1,stage:`low`,kind:`hold`,period:4.6,camera:`side`,azimuth:62,elevation:9,standard:`Lower back stays on the floor; legs straight and low; shoulder blades off the floor; arms by the ears; no arch.`,effort:()=>.8,pose(e,t,n){let r=t.body,i=r.scale,a=1+.05*xp(e);n.pelvis.copy(W(-99)),n.chest.copy(W(-90+15*a)),n.head.copy(W(-90+24*a)),n.hips.set(0,.112*i,0),t.solve(n);for(let[e,i]of K){let o=n.arm[e],s=new L(i*.1,Math.sin(15*a*Math.PI/180),-Math.cos(15*a*Math.PI/180)).normalize();o.hand.copy(t.pos[`upperArm${e}`]).addScaledVector(s,(r.upperArm+r.lowerArm)*.99),o.elbow.set(i*1,.2,.2),o.rot.copy(G(e,s,new L(-i*.3,1,0).normalize())),o.grip=.08,o.shrug=.7}t.solve(n),zf(t,n,23*a-9,48)}},wp=(e,t,n)=>({id:`freestanding-hs`,revision:e,stage:`tall`,planted:[`handL`,`handR`],kind:`balance`,period:5.2,camera:`side`,azimuth:70,elevation:2,detail:{delt_post:.35,forearm_flex:.6,forearm_ext:.5},standard:n,effort:e=>.55+.2*Math.abs(Math.sin(e*Math.PI*2)),pose(e,n,r){let i=n.body,a=1.1*Math.sin(e*Math.PI*2)+.45*Math.sin(e*Math.PI*6+1),o=i.upperArm+i.lowerArm;Bf(i,r,0,i.rest.upperArmL.x*1.02,new L(1,0,.6),4);for(let[t]of K)r.arm[t].shrug=1,r.arm[t].grip=.12-.05*Math.sin(e*Math.PI*2);r.chest.copy(W(180+a*.6)),r.pelvis.copy(W(180-a*.9+1.5)),r.head.copy(W(180-t));let s=Math.PI/180*a,c=J(Math.sin(s)*o,X(i)+Math.cos(s)*o*.9975);r.hips.set(0,c.y+i.trunk,c.z),Y(n,r,c),zf(n,r,-a*.7,52)}}),Tp=wp(2,46,`Arms locked; shoulders fully open and pushed tall; wrists, shoulders, hips and ankles on one line; no arch; legs together, toes pointed; the head lifted so the eyes are on the floor between the hands.`),Ep=wp(1,18,`Arms locked; shoulders fully open and pushed tall; wrists, shoulders, hips and ankles on one line; no arch; legs together, toes pointed.`),Dp={id:`cat-cow`,revision:1,stage:`low`,planted:[`handL`,`handR`,`footL`,`footR`],kind:`mobility`,period:6.4,camera:`side`,azimuth:66,elevation:8,beat:.5,standard:`Hands under shoulders, knees under hips, arms straight; the movement comes from the whole spine, pelvis to neck, in both directions; no rocking back and forth.`,effort:e=>.35+.3*Math.abs(Math.cos(e*Math.PI*2)),shift:e=>{let t=.5+.5*Math.cos(e*Math.PI*2);return{abs:.25+.75*t,lower_back:1-.75*t,mid_back:1-.75*t}},pose(e,t,n){let r=t.body,i=r.scale,a=Math.cos(e*Math.PI*2),o=J(0,.052*i+r.upperLeg*.995),s=Math.asin((X(r)+(r.upperArm+r.lowerArm)*.975-o.y)/r.trunk)*(180/Math.PI),c=90-s;Bf(r,n,o.z+Math.cos(s*Math.PI/180)*r.trunk,r.rest.upperArmL.x,new L(.5,0,-1),4);for(let[e]of K)n.arm[e].shrug=.5*a;let l=(r.upperArm+r.lowerArm)*.996,u=e=>(n.pelvis.copy(W(c+e-21*a)),n.chest.copy(W(c+e+(a>0?24:17)*a)),n.head.copy(W(c+e+(a>0?58:46)*a)),Nf(r,n.pelvis,o,n.hips),t.solve(n),t.pos.upperArmL.distanceTo(n.arm.L.hand)-l),d=0,f=u(d),p=f>0?4:-4,m=u(p);for(let e=0;e<6&&Math.abs(m)>2e-4&&m!==f;e++){let e=p-m*(p-d)/(m-f);d=p,f=m,p=Math.max(-25,Math.min(25,e)),m=u(p)}for(let[e,t]of K){let a=n.leg[e],s=t*r.rest.upperLegL.x;a.foot.set(s,.046*i,o.z-r.lowerLeg*.9995),a.rot.copy(W(176)),a.knee.set(0,-1,.35),a.toes=0}}},Op=new L(0,1,0),kp=e=>Math.sin(e*Math.PI*2),Ap=(e,t,n)=>Z(Math.min(1,Math.max(0,(n-e)/(t-e)))),jp=e=>J(Math.cos(e),Math.sin(e)),Mp=e=>.112*e.scale;function Np(e,t,n,r,i=.997){let a=e.body;for(let o=0;o<3;o++)e.solve(t),t.arm[n].hand.copy(e.pos[`upperArm${n}`]).addScaledVector(r,(a.upperArm+a.lowerArm)*i)}function Pp(e,t,n,r,i,a=0){let o=e.body,s=t.leg[n];s.foot.copy(e.pos[`upperLeg${n}`]).addScaledVector(jp(r),o.upperLeg).addScaledVector(jp(i),o.lowerLeg*.999),s.rot.copy(W(-90-i/q+a)),s.knee.copy(jp(r+90*q)),s.toes=0}function Fp(e,t,n,r){let i=e=>e.sub(n).applyQuaternion(t).add(n).add(r);i(e.hips);for(let n of[e.pelvis,e.chest,e.head])n.premultiply(t);for(let[n]of K)i(e.arm[n].hand),e.arm[n].rot.premultiply(t),e.arm[n].elbow.applyQuaternion(t),i(e.leg[n].foot),e.leg[n].rot.premultiply(t),e.leg[n].knee.applyQuaternion(t)}function Ip(e,t,n,r,i,a){t.hand.set(i.x-r*.034*e.scale,i.y+a+.03*e.scale,i.z),t.rot.copy(G(n,new L(r*.86,-.5,0),new L(-r*.5,-.86,0))),t.grip=.8}var Lp={id:`dead-bug`,revision:1,stage:`low`,planted:[`hips`],kind:`reps`,period:5.6,camera:`side`,azimuth:62,elevation:12,beat:.97,standard:`Lower back stays on the floor throughout; the opposite arm and leg reach long and low, slowly, without touching down; the other knee stays over the hip.`,effort:e=>.35+.65*Q(e*2%1,.42,.1),pose(e,t,n){let r=t.body,i=r.scale,a=e<.5,o=Q(e*2%1,.42,.1);n.hips.set(0,Mp(r),0),n.pelvis.copy(W(-96)),n.chest.copy(W(-90)),n.head.copy(W(-95));for(let[e,t]of K){let a=n.arm[e];a.hand.copy(r.rest[`upperArm${e}`]).setY(.6*i),a.elbow.set(t*.6,0,1),a.grip=.15,a.shrug=0}t.solve(n);for(let[e,s]of K){let c=e===`L`===a?o:0,l=t.pos[`upperLeg${e}`],u=Math.asin((.105*i-l.y)/(r.upperLeg+r.lowerLeg)),d=$(90*q,u,c);Pp(t,n,e,d,d-$(90,0,c)*q,12*c),n.leg[e].knee.set(s*.04,1,-.3);let f=(e===`R`===a?o:0)*78*q,p=new L(0,Math.cos(f),-Math.sin(f));n.arm[e].rot.copy(G(e,p,new L(-s,0,0))),Np(t,n,e,p)}}};function Rp(e,t,n,r){let i=e.body,a=i.scale,o=i.upperArm+i.lowerArm,s=J(-i.trunk,.108*a),c=i.ankle+i.lowerLeg,l=i.trunk+i.upperLeg,u=Math.asin((c-s.y)/l),d=s.z+Math.sqrt(l*l-(c-s.y)**2),f=$(1*q,u,Z(n)),p=-90-f/q;t.pelvis.copy(W(p-4*n)),t.chest.copy(W(-90-f/q*.85)),t.head.copy(W(-93));for(let[e,n]of K){let c=t.arm[e],l=.13*a,u=s.y-X(i);c.hand.set(n*(i.rest.upperArmL.x+l),X(i),s.z+Math.sqrt((o*.985)**2-l*l-u*u)),c.rot.copy(G(e,new L(0,0,1),new L(0,-1,0))),c.elbow.set(n,.4,0),c.grip=.05,c.shrug=0;let f=t.leg[e];f.foot.set(n*i.rest.upperLegL.x*(r?.55:1.1),i.ankle,d),f.rot.copy(cf(new L(0,0,1),Op)),f.knee.set(n*.05,1,.1),f.toes=0}Nf(i,t.pelvis,s.clone().addScaledVector(jp(f),i.trunk),t.hips),Y(e,t,s),r&&Pp(e,t,`R`,f+100*q,f-25*q,10)}var zp={id:`glute-bridge`,revision:1,stage:`low`,planted:[`footL`,`footR`,`handL`,`handR`],kind:`reps`,period:3.6,camera:`side`,azimuth:62,elevation:10,beat:.6,standard:`Hips rise until knees, hips and shoulders are in one line, with a one-second pause; heels stay down; the height comes from the hips, not from arching the lower back.`,effort:e=>.3+.7*Q(e,.32,.3),pose(e,t,n){Rp(t,n,Q(e,.32,.3),!1)}},Bp={id:`single-leg-bridge`,revision:1,stage:`low`,planted:[`footL`,`handL`,`handR`],kind:`reps`,period:3.6,camera:`side`,azimuth:62,elevation:10,beat:.6,detail:{"glutes.R":.2,"glute_med.R":.3,"hamstrings.R":.15},standard:`On one foot the hips rise level until knee, hips and shoulders are in one line, and pause; the free knee stays towards the chest; no hip drops.`,effort:e=>.3+.7*Q(e,.32,.3),pose(e,t,n){Rp(t,n,Q(e,.32,.3),!0)}},Vp={id:`hollow-rock`,revision:1,stage:`low`,kind:`reps`,period:2.1,camera:`side`,azimuth:62,elevation:9,beat:.5,standard:`The hollow shape does not change: no bending at the hips for momentum, lower back in contact; small, even rocks.`,effort:e=>.75+.2*Math.abs(Math.sin(e*Math.PI*2)),pose(e,t,n){for(let e=0;e<3;e++)Cp.pose(0,t,n);let r=1.7*t.body.scale,i=8*q*Math.sin(e*Math.PI*2);Fp(n,W(i/q),new L(0,r,0),J(r*i,0))}},Hp={id:`side-plank`,revision:1,stage:`low`,planted:[`handL`,`lowerArmL`,`footL`],kind:`hold`,period:4.6,camera:`front`,azimuth:-62,elevation:9,detail:{"obliques.R":.35,"glute_med.L":.8,"glute_med.R":.2,"glutes.R":.15,"delt_ant.R":0,"delt_lat.R":0,"adductors.R":.15},standard:`Elbow under the shoulder; ankles, hips and head in one straight line; hips high and forward; top shoulder stacked over the bottom one, chest not rolling to the floor.`,effort:()=>.7,pose(e,t,n){let r=t.body,i=r.scale,a=(r.upperLeg+r.lowerLeg)*.998,o=.05*i,s=J(0,.04*i),c=J(0,s.y+r.upperArm),l=e=>W(90-e/q).multiply(Qd(-90)),u=e=>{let u=l(e);n.pelvis.copy(u),n.chest.copy(u),n.head.copy(u);let d=n.arm.L;d.hand.set(-r.lowerArm,s.y-.004*i,0),d.rot.copy(G(`L`,new L(-1,0,0),new L(0,-1,0))),d.elbow.set(0,-1,0),d.grip=.1,d.shrug=-.2;for(let e=0;e<3;e++)t.solve(n),n.hips.add(c.clone().sub(t.pos.upperArmL));return t.solve(n),t.pos.upperLegL.y-a*Math.sin(e)-o};n.hips.set(0,.4*i,-.5*i);let d=14*q,f=u(d),p=20*q,m=u(p);for(let e=0;e<6&&Math.abs(m)>1e-4&&m!==f;e++){let e=p-m*(p-d)/(m-f);d=p,f=m,p=e,m=u(p)}let h=l(p),g=J(-Math.cos(p),-Math.sin(p)),_=t.pos.upperLegL.clone().addScaledVector(g,a);for(let[e]of K){let r=n.leg[e];e===`L`?r.foot.copy(_):r.foot.copy(t.pos.upperLegR).add(_.clone().setY(_.y+.092*i).sub(t.pos.upperLegR).setLength(a)),r.rot.copy(h),r.knee.set(-1,0,0),r.toes=0}n.arm.R.rot.copy(G(`R`,Op,new L(-1,0,0))),n.arm.R.elbow.set(0,0,-1),n.arm.R.grip=.1,n.arm.R.shrug=0,n.head.copy(l(p).multiply(W(.8*kp(e)))),Np(t,n,`R`,Op)}},Up={id:`reverse-plank`,revision:1,stage:`low`,planted:[`handL`,`handR`,`footL`,`footR`],kind:`hold`,period:4.6,camera:`side`,azimuth:62,elevation:8,standard:`Straight line from heels to shoulders, hips lifted, arms locked with the hands under the shoulders, chest open and shoulders not rolling forward.`,effort:()=>.7,pose(e,t,n){let r=t.body,i=r.scale,a=r.upperArm+r.lowerArm,o=(r.upperLeg+r.lowerLeg)*.998,s=.02*i,c=X(r)+Math.sqrt((a*.9975)**2-s*s),l=new L,u=c,d=.35;for(let a=0;a<4;a++){let f=.09*i;for(let e=0;e<6;e++)f=-r.heel.clone().applyQuaternion(W(d/q-42)).y+.004*i,d=Math.asin((u-f)/(o+r.trunk));let p=J(-Math.cos(d),Math.sin(d)),m=W(d/q-90);n.pelvis.copy(m),n.chest.copy(W(d/q-92)),n.head.copy(W(d/q-96+1.2*kp(e)));let h=J(0,f).addScaledVector(p,o);Nf(r,n.pelvis,h,n.hips);let g=a?l.z:h.z-Math.cos(d)*r.trunk;for(let[e,t]of K){let i=n.leg[e];i.foot.set(t*r.rest.upperLegL.x,f,0),i.rot.copy(W(d/q-42)),i.knee.set(0,1,0),i.toes=-10;let a=n.arm[e];a.hand.set(t*(r.rest.upperArmL.x+s),X(r),g),a.rot.copy(G(e,new L(t*.15,0,1).normalize(),new L(0,-1,0))),a.elbow.set(t*.3,0,-1),a.grip=.04,a.shrug=-.4}t.solve(n),l.copy(t.pos.upperArmL).add(t.pos.upperArmR).multiplyScalar(.5),u+=c-l.y}}},Wp=e=>({height:.2*e.scale,gap:2*(e.rest.upperArmL.x+.04*e.scale),length:.42*e.scale,radius:.016*e.scale});function Gp(e,t,n,r,i){let a=e.body,o=a.scale,s=Wp(a);t.pelvis.copy(W(r)),t.chest.copy(W(i+.6*kp(n))),t.head.copy(W(3));for(let[e,n]of K){let r=t.arm[e];Ip(a,r,e,n,new L(n*s.gap/2,s.height,0),s.radius),r.elbow.set(n*.2,0,-1),r.shrug=-1}let c=t.arm.L.hand,l=(a.upperArm+a.lowerArm)*.9975,u=e=>new L(0,c.y+Math.sqrt(Math.max(0,l*l-e*e)),c.z+.03*o);t.hips.set(0,c.y+l-a.trunk,0),Y(e,t,u(c.x-a.rest.upperArmL.x)),Y(e,t,u(c.x-e.pos.upperArmL.x))}var Kp={id:`tuck-l-sit`,revision:1,stage:`square`,planted:[`handL`,`handR`],props:e=>[{kind:`rails`,...Wp(e)}],kind:`hold`,period:4.6,camera:`side`,azimuth:58,elevation:6,standard:`Arms locked and shoulders pushed down away from the ears; knees lifted towards the chest; feet clear of the floor; no leaning back to lift them.`,effort:()=>.75,pose(e,t,n){Gp(t,n,e,2,9);let r=(50+1.5*kp(e))*q;for(let[e]of K)Pp(t,n,e,r,r-135*q,15)}},qp={id:`l-sit`,revision:1,stage:`square`,planted:[`handL`,`handR`],props:e=>[{kind:`rails`,...Wp(e)}],kind:`hold`,period:4.6,camera:`side`,azimuth:58,elevation:6,standard:`Arms locked, shoulders pushed down; legs straight and held level with the hips, knees locked and toes pointed; hips between or just behind the hands.`,effort:()=>.85,pose(e,t,n){Gp(t,n,e,2,8),zf(t,n,92+.5*kp(e),48)}};function Jp(e,t){let n=e.scale;for(let[r,i]of K){let a=t.leg[r];a.foot.set(i*e.rest.upperLegL.x,.046*n,-e.lowerLeg*.9995),a.rot.copy(W(176)),a.knee.set(0,-1,.4),a.toes=0}return .052*n}var Yp=e=>.09*e.scale,Xp={id:`ab-wheel-knee`,revision:1,stage:`low`,planted:[`lowerLegL`,`lowerLegR`,`footL`,`footR`],props:e=>[{kind:`wheel`,radius:Yp(e)}],kind:`reps`,period:4.6,camera:`side`,azimuth:64,elevation:8,beat:.97,detail:{triceps:.3,delt_ant:.35},standard:`Knees stay down; hips and shoulders travel forward together; arms straight; chest to within a fist of the floor with the pelvis tucked and no sag in the lower back.`,effort:e=>.3+.7*Q(e,.44,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Z(Q(e,.44,.06)),o=Jp(r,n),s=(r.upperArm+r.lowerArm)*.997,c=Yp(r)+.034*i,l=Math.asin((.2*i-o)/(r.upperLeg+r.trunk)),u=$(90*q,l,a),d=$(17*q,l,a),f=J(0,o).addScaledVector(jp(u),r.upperLeg);n.pelvis.copy(W(90-d/q-5)),n.chest.copy(W(90-d/q+2)),n.head.copy(W(90-d/q-10)),Nf(r,n.pelvis,f,n.hips);for(let[e,t]of K){let a=n.arm[e];a.rot.copy(G(e,new L(0,-.5,.86),new L(0,-.86,-.5))),a.elbow.set(t*.5,.3,-1),a.grip=.85,a.shrug=.3,a.hand.set(t*.15*i,c,f.z+r.trunk)}for(let e=0;e<3;e++){t.solve(n);for(let[e]of K){let r=t.pos[`upperArm${e}`],i=n.arm[e],a=i.hand.x-r.x;i.hand.z=r.z+Math.sqrt(Math.max(0,s*s-(r.y-c)**2-a*a))}}}};function Zp(e,t){return e<.72?t*(e/.72)**1.3:e<.79?t+6*Z((e-.72)/.07):e<.84?t+6:(t+6)*(1-Z((e-.84)/.16))}var Qp=[Lp,zp,Bp,Hp,Vp,Up,Kp,qp,Xp,{id:`nordic-negative`,revision:1,stage:`square`,planted:[`lowerLegL`,`lowerLegR`,`footL`,`footR`],props:e=>[{kind:`bar`,height:.108*e.scale,width:.46*e.scale,radius:.018*e.scale,z:-e.lowerLeg*.97}],kind:`reps`,period:8.6,camera:`side`,azimuth:66,elevation:6,beat:.74,detail:{calves:.3,glutes:.5},standard:`Knees to shoulders stay in one line, hips extended, never breaking at the hips; the descent is fought all the way and takes at least five seconds; the hands catch at the bottom and push back.`,effort:e=>e<.72?.4+.6*(e/.72)**1.3:e<.84?.6:.3,pose(e,t,n){let r=t.body,i=r.scale,a=Jp(r,n),o=r.upperLeg+r.trunk,s=new L(0,-.1*i,.3*i),c=r.rest.upperArmL.x+.03*i,l=(e,t)=>t.clone().add(s.clone().applyQuaternion(W(e))),u=e=>J(Math.sin(e*q),Math.cos(e*q)),d=40,f=89;for(let e=0;e<20;e++){let e=(d+f)/2;l(e,J(0,a).addScaledVector(u(e),o)).y>X(r)?d=e:f=e}let p=d,m=l(p,J(0,a).addScaledVector(u(p),o)).setY(X(r)),h=Zp(e,p);n.pelvis.copy(W(h-2)),n.chest.copy(W(h)),n.head.copy(W(h-22*Ap(25,p,h))),Nf(r,n.pelvis,J(0,a).addScaledVector(u(h),r.upperLeg),n.hips);let g=Ap(p-14,p-1,h);for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*c,.9*i,.3*i),r.elbow.copy(new L(t*.9,-.5,-.6).applyQuaternion(W(h))),r.grip=.1,r.shrug=0;let a=G(e,Op.clone().applyQuaternion(W(h)),new L(0,0,1).applyQuaternion(W(h)));r.rot.copy(a.slerp(G(e,new L(0,0,1),new L(0,-1,0)),g))}for(let e=0;e<2;e++){t.solve(n);for(let[e,i]of K){let a=l(h,t.pos[`upperArm${e}`]).setX(i*c);a.y=Math.max(a.y,X(r)),n.arm[e].hand.copy(a.lerp(m.clone().setX(i*c),g))}}}}],$p=new L(0,0,1),em=(e,t,n)=>Z(Math.min(1,Math.max(0,(e-t)/(n-t)))),tm=e=>e===`L`?`R`:`L`,nm=(e,t)=>e.pos[`toes${t}`].clone().add(new L(0,-.008,.075).multiplyScalar(e.body.scale).applyQuaternion(e.rot[`toes${t}`])),rm=(e,t)=>e.pos[`foot${t}`].clone().add(new L(0,-.045,-.075).multiplyScalar(e.body.scale).applyQuaternion(e.rot[`foot${t}`]));function im(e,t,n){let r=e.body,i=r.upperArm+r.lowerArm,a=n.drift??0;Bf(r,t,0,r.rest.upperArmL.x*1.02,new L(1,0,.6),4);for(let[e]of K)t.arm[e].shrug=1,t.arm[e].grip=.12;t.chest.copy(W(180+n.tilt+a*.6)),t.pelvis.copy(W(180+n.tilt-a*.9+1.5)),t.head.copy(W(180+n.tilt-n.head));let o=(n.tilt+a)*q,s=J(Math.sin(o)*i,X(r)+Math.cos(o)*i*.9975);t.hips.set(0,s.y+r.trunk,s.z),Y(e,t,s),zf(e,t,(n.flex??0)-a*.7,n.point,n.spread??0)}var am={tilt:-.6,head:6,point:8},om={tilt:6.5,head:16,point:38},sm=new Map;function cm(e){let t=sm.get(e.id);if(!t){let n=new uf(e.id),r=mf();im(n,r,am),n.solve(r);let i=Math.min(nm(n,`L`).z,nm(n,`R`).z)-.004*e.scale;im(n,r,om),n.solve(r),t={chest:i,back:Math.max(rm(n,`L`).z,rm(n,`R`).z)+.004*e.scale},sm.set(e.id,t)}return t}var lm=e=>Math.sin(e*Math.PI*2),um={id:`chest-to-wall-hs`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:72,elevation:2,props:e=>[{kind:`wall`,z:cm(e).chest}],detail:{delt_post:.3,forearm_flex:.45,forearm_ext:.35},standard:`Wrists within a hand's length of the wall; only the toes touch it; arms locked and shoulders pushed tall; ribs in, no banana back; head between the arms.`,effort:e=>.6+.1*lm(e),pose(e,t,n){im(t,n,am);for(let[t]of K)n.arm[t].grip=.12+.03*lm(e)}},dm={id:`back-to-wall-hs`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:112,elevation:2,props:e=>[{kind:`wall`,z:cm(e).back}],detail:{delt_post:.3,forearm_flex:.45,forearm_ext:.35},standard:`Arms locked; hands about a hand's length from the wall; only the heels on the wall; shoulders pushed tall; a straight line, not a deep arch.`,effort:e=>.6+.1*lm(e),pose(e,t,n){im(t,n,om);for(let[t]of K)n.arm[t].grip=.12+.03*lm(e)}};function fm(e,t,n){e.hips.sub(t).applyQuaternion(n).add(t),e.pelvis.premultiply(n),e.chest.premultiply(n),e.head.premultiply(n)}var pm=[-.028,.025,.085],mm=[-.085,.01,.07];function hm(e,t,n,r,i){let{lean:a,elbowFront:o}=i,s=e.body,c=s.scale,l=n<.5?`L`:`R`,u=tm(l),d=l===`L`?1:-1,f=n%.5*2,p=em(f,.04,.32)*(1-em(f,.7,.96)),m=em(f,.2,.46)*(1-em(f,.56,.82));im(e,t,r);let h=new I().setFromAxisAngle($p,-d*a*p*q);fm(t,t.arm[l].hand,h),e.solve(t);let g=t.arm[u],_=(s.upperArm+s.lowerArm)*.995,v=e.pos[`upperArm${u}`],y=g.hand.clone();y.distanceTo(v)>_&&y.sub(v).setLength(_).add(v);let b=(e,n,r)=>new L(e*c,n*c,r*c).applyQuaternion(t.chest),x=e.pos[`upperArm${l}`].clone().add(b(d*i.touch[0],i.touch[1],i.touch[2])),S=Z(m);g.hand.copy(y).lerp(x,S).add(b(0,0,.03*Math.sin(Math.PI*S)));let C=G(u,b(d,.25,0).normalize(),b(0,0,-1).normalize());g.rot.slerp(C,S),g.elbow.set(-d*1,0,$(.6,-o,S)),g.grip=$(.12,.3,S),e.solve(t),zf(e,t,(r.flex??0)-(r.drift??0)*.7,r.point,r.spread??0)}var gm=e=>{let t=e%.5*2;return .55+.4*em(t,.04,.32)*(1-em(t,.7,.96))},_m={id:`wall-shoulder-taps`,stage:`tall`,kind:`reps`,period:5.6,beat:.26,camera:`side`,azimuth:40,elevation:2,props:e=>[{kind:`wall`,z:cm(e).chest}],detail:{delt_post:.3,forearm_flex:.5,forearm_ext:.4},effort:gm},vm={..._m,revision:2,standard:`Chest to the wall, toes staying on it; the hips travel most of the way over the supporting hand before the other hand lifts; supporting arm locked and shoulder pushed tall; the palm lands on the opposite shoulder itself, not inside it by the armpit, and returns to the same spot; hips do not twist.`,pose:(e,t,n)=>hm(t,n,e,am,{lean:8.2,elbowFront:-.25,touch:pm})},ym={..._m,revision:1,standard:`Chest to the wall, toes staying on it; the weight shifts over the supporting hand before the other lifts; supporting arm locked and shoulder pushed tall; the hand touches the opposite shoulder and returns to the same spot; hips do not twist.`,pose:(e,t,n)=>hm(t,n,e,am,{lean:3.4,elbowFront:-.25,touch:mm})},bm={id:`hs-shoulder-taps`,revision:1,stage:`tall`,kind:`reps`,period:5.6,beat:.26,camera:`front`,azimuth:140,elevation:2,detail:{delt_post:.3,forearm_flex:.6,forearm_ext:.5},standard:`A held handstand, legs slightly apart; the whole line shifts over one hand before the other lifts; supporting arm locked; the hand touches the opposite shoulder and returns to the same spot, no hopping or walking.`,effort:gm,pose(e,t,n){hm(t,n,e,{tilt:0,drift:.8*Math.sin(e*Math.PI*4)+.35*Math.sin(e*Math.PI*10+1),head:18,point:50,spread:8},{lean:3.6,elbowFront:.9,touch:mm})}},xm=e=>X(e)+(e.upperArm+e.lowerArm)*.9975+e.trunk-.108*e.scale;function Sm(e){let t=X(e)+(e.upperArm+e.lowerArm)*.9975+e.trunk,n=(e.upperLeg+e.lowerLeg)*.998,r=Math.hypot(n+Math.abs(e.ball.y),e.ball.z),i=xm(e)+.014*e.scale;return{y:i,z:-Math.sqrt(r*r-(t-i)**2)}}var Cm={id:`pike-hold`,revision:1,stage:`square`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`hold`,period:5,camera:`side`,azimuth:68,elevation:4,props:e=>{let t=Sm(e);return[{kind:`box`,width:.62*e.scale,height:xm(e),depth:.44*e.scale,z:t.z-.1*e.scale}]},detail:{delt_post:.25},standard:`Hips over the shoulders and the shoulders over the wrists; arms locked; shoulders pushed up towards the ears; legs straight on the box; eyes on the floor between the thumbs.`,effort:e=>.6+.1*lm(e),pose(e,t,n){let r=t.body,i=r.upperArm+r.lowerArm;Bf(r,n,0,r.rest.upperArmL.x*1.02,new L(1,0,.6),4);for(let[t]of K)n.arm[t].shrug=.9+.1*lm(e),n.arm[t].grip=.1;n.chest.copy(W(180)),n.pelvis.copy(W(186)),n.head.copy(W(156));let a=J(0,X(r)+i*.9975);n.hips.set(0,a.y+r.trunk,0),Y(t,n,a);let o=Sm(r);for(let[e,i]of K)Ff(r,t.pos[`upperLeg${e}`],J(o.z,o.y,i*r.rest.upperLegL.x),new L(0,1,-.3),n.leg[e]),n.leg[e].knee.set(0,-1,0)}};function wm(e,t,n){let r=e.body,i=r.scale,a=.012*i*Math.sin(n*Math.PI*2)+.004*i*Math.sin(n*Math.PI*6+1);Bf(r,t,0,r.rest.upperArmL.x*.98,new L(.45,.1,-1),6);for(let[e]of K)t.arm[e].grip=.18,t.arm[e].shrug=.3;t.chest.copy(W(104)),t.pelvis.copy(W(70)),t.head.copy(W(58));let o=J(.215*i+a,.415*i);t.hips.set(0,o.y+.08*i,o.z-r.trunk),Y(e,t,o)}var Tm={stage:`square`,planted:[`handL`,`handR`],kind:`balance`,period:4.6,camera:`side`,azimuth:62,elevation:6,detail:{delt_post:.2,delt_lat:.5,pec:.35,pec_upper:.35},effort:e=>.6+.15*Math.abs(lm(e))},Em={arm:.046,shin:.044},Dm={...Tm,id:`crow-pose`,revision:2,standard:`The shins rest across the backs of the upper arms just below the knees, and no part of a leg passes through an arm; knees outside the elbows; shoulders well ahead of the hands; upper back rounded; both feet off the floor and together; eyes forward of the hands, head off the floor.`,pose(e,t,n){let r=t.body,i=r.scale;wm(t,n,e);for(let[e,a]of K){let o=t.pos[`upperLeg${e}`],s=t.pos[`upperArm${e}`],c=t.pos[`lowerArm${e}`],l=c.clone().sub(s).normalize(),u=new L(0,1,-.35),d=u.addScaledVector(l,-u.dot(l)).normalize(),f=s.clone().lerp(c,.5).addScaledVector(d,(Em.arm+Em.shin+.004)*i),p=new L(a*.04*i,o.y-.3*i,o.z-.085*i),m=f.clone().sub(p).normalize(),h=f.clone().addScaledVector(m,.085*i).sub(o).setLength(r.upperLeg).add(o),g=n.leg[e];g.foot.copy(p).sub(h).setLength(r.lowerLeg).add(h),g.knee.copy(h).sub(o.clone().add(g.foot).multiplyScalar(.5)),g.rot.copy(W(150)).premultiply(new I().setFromAxisAngle(new L(0,1,0),-a*.25)),g.toes=-15}}},Om={...Tm,id:`crow-pose`,revision:1,standard:`Knees high on the backs of the upper arms; shoulders well ahead of the hands; upper back rounded; both feet off the floor; eyes forward of the hands, head off the floor.`,pose(e,t,n){let r=t.body,i=r.scale;wm(t,n,e);for(let[e,a]of K){let o=t.pos[`upperLeg${e}`],s=t.pos[`upperArm${e}`],c=t.pos[`lowerArm${e}`],l=s.clone().lerp(c,.62).add(new L(a*.055*i,.062*i,-.01*i)).sub(o).setLength(r.upperLeg).add(o),u=new L(a*.035*i,o.y-.3*i,o.z-.02*i),d=n.leg[e];d.foot.copy(u).sub(l).setLength(r.lowerLeg).add(l),d.knee.copy(l).sub(o.clone().add(d.foot).multiplyScalar(.5)),d.rot.copy(W(150)).premultiply(new I().setFromAxisAngle(new L(0,1,0),-a*.25)),d.toes=-15}}},km={id:`elbow-lever`,revision:1,stage:`low`,planted:[`handL`,`handR`],kind:`balance`,period:4.8,camera:`side`,azimuth:64,elevation:7,detail:{delt_post:.3,delt_lat:.5,forearm_ext:.6},standard:`Elbows close together, pressed into the lower belly; forearms upright; body level from shoulders to toes, legs straight and not sagging; feet off the floor; head up.`,effort:e=>.65+.15*Math.abs(lm(e)),pose(e,t,n){let r=t.body,i=r.scale,a=1.2*Math.sin(e*Math.PI*2)+.4*Math.sin(e*Math.PI*6+1),o=.085*i;for(let[e,t]of K){let i=n.arm[e];i.hand.set(t*o,X(r),0),i.rot.copy(G(e,new L(t*.7,0,-.7).normalize(),new L(0,-1,0))),i.elbow.set(-t*.35,.75,-1),i.grip=.1,i.shrug=-.4}n.chest.copy(W(86)),n.pelvis.copy(W(93)),n.head.copy(W(56));let s=J(.262*i,.37*i);n.hips.set(0,s.y,s.z-r.trunk),Y(t,n,s),fm(n,J(0,X(r)+r.lowerArm),W(a)),t.solve(n),zf(t,n,0,42)}},Am=10,jm=.44,Mm=new Map;function Nm(e){let t=Mm.get(e.id);if(t)return t;let n=e.scale,r=-.17*n,i=r+.016*n,a=.014*n,o=X(e)+(e.upperArm+e.lowerArm)*.9975,s=(e.upperLeg+e.lowerLeg)*.998,c=Math.hypot(e.trunk+s+Math.abs(e.ball.y),e.ball.z),l=J(r+.11*n,a),u=Math.asin((.17*n-o)/c),d=Math.acos((0-i)/c),f=[0];for(let e=1;e<=400;e++){let t=u+(d-u)*(e-.5)/400;f.push(f[e-1]+Math.max(Math.abs(Math.sin(t)),Math.cos(t)))}let p=e=>{let t=e*f[400],n=1;for(;n<400&&f[n]<t;)n++;return u+(d-u)*(n-(f[n]-t)/(f[n]-f[n-1]))/400},m=[l.z+Math.sqrt(c*c-(o-a)**2)],h=[l];for(let e=1;e<=Am;e++){let t=p((e-1)/9),r=c-.03*n*Math.max(0,Math.sin(2*t));m.push(i+r*Math.cos(t)),h.push(J(i,o+r*Math.sin(t)))}return t={wall:r,hands:m,balls:h,shoulder:o},Mm.set(e.id,t),t}function Pm(e,t){let n=e*Am-t;if(n<=0)return{at:0,air:0};let r=Math.floor(n),i=n-r;if(r>=Am)return{at:Am,air:0};let a=Math.min(1,i/jm);return{at:r+Z(a),air:a<1?Math.sin(Math.PI*a):0}}var Fm=(e,t,n)=>{let r=Math.min(e.length-2,Math.floor(t));return n(e[r],e[r+1],t-r)};function Im(e,t){let n=new L(0,1,0).applyQuaternion(e.rot),r=new L(0,0,1).applyQuaternion(e.rot);e.toes=Math.max(0,Math.min(85,Math.atan2(t.dot(n),t.dot(r))/q))}var Lm=[Cm,Dm,{id:`wall-walk`,revision:1,stage:`square`,kind:`reps`,period:13,beat:.5,camera:`side`,azimuth:66,elevation:4,props:e=>[{kind:`wall`,z:Nm(e).wall}],detail:{delt_post:.25,forearm_flex:.3},standard:`Small steps, a hand and a foot together; arms straight and the body tight, no arch in the lower back; hands finish within a hand's length of the wall, chest close to it; walked back down the same way, not dropped.`,effort:e=>.4+.5*em(e,.03,.45)*(1-em(e,.55,.97)),pose(e,t,n){let r=t.body,i=r.scale,a=Nm(r),o=Math.min(1,Math.max(0,(e-.03)/.42)),s=Math.min(1,Math.max(0,(e-.55)/.42)),c=e<.5?o:1-s,l={handR:Pm(c,0),footL:Pm(c,0),handL:Pm(c,.5),footR:Pm(c,.5)},u=r.upperArm+r.lowerArm,d=r.rest.upperArmL.x*1.02,f=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>e.clone().lerp(t,n),m={L:Fm(a.hands,l.handL.at,f),R:Fm(a.hands,l.handR.at,f)},h={L:l.handL.air,R:l.handR.air};Bf(r,n,0,d,new L(1,.2,-.4),4);for(let[e]of K)n.arm[e].hand.z=m[e],n.arm[e].hand.y+=.018*i*h[e],n.arm[e].shrug=.3+.7*c,n.arm[e].grip=.08;let g={L:Fm(a.balls,l.footL.at,p),R:Fm(a.balls,l.footR.at,p)},_={L:l.footL.air,R:l.footR.air},v=(m.L+m.R)/2,y=(m.L-m.R)/2,b=J(v,X(r)+Math.sqrt(Math.max(.01,(u*.9975)**2-y**2))),x=g.L.clone().add(g.R).multiplyScalar(.5).setX(0),S=(r.upperLeg+r.lowerLeg)*.998,C=pf(b,x,r.trunk,Math.hypot(S+Math.abs(r.ball.y),r.ball.z),new L(0,1,1)),w=b.clone().sub(C),T=Math.atan2(w.z,w.y)/q;n.chest.copy(W(T+2)),n.pelvis.copy(W(T-2)),n.head.copy(W(T-16*(1-c))),n.hips.copy(C),Y(t,n,b);for(let e=0;e<2;e++){let e=0;for(let[r]of K)h[r]===0&&(e=Math.max(e,t.pos[`upperArm${r}`].distanceTo(n.arm[r].hand)));if(e===0)break;b.y+=(u*.9975-e)*(u/Math.max(.2,b.y-X(r))),Y(t,n,b)}for(let[e]of K){let r=n.arm[e],i=t.pos[`upperArm${e}`];h[e]>0&&r.hand.distanceTo(i)>u*.99&&r.hand.sub(i).setLength(u*.99).add(i)}let E=new L(0,0,-1).applyQuaternion(n.pelvis),D=new L(0,0,1).applyQuaternion(n.pelvis),O=r.ball.length();for(let[e,a]of K){let o=n.leg[e],s=t.pos[`upperLeg${e}`],c=g[e].y>.05*i,l=g[e].clone().setX(a*r.rest.upperLegL.x);l.add(new L(0,.03*i,.07*i).multiplyScalar(_[e]));let u=s.distanceTo(l),d=92*q;Pf(r,pf(s,l,u>=Math.sqrt(S*S+O*O-2*S*O*Math.cos(d))?S:O*Math.cos(d)+Math.sqrt(Math.max(0,u*u-(O*Math.sin(d))**2)),O,E),l,o),o.knee.copy(D),c&&Im(o,new L(0,-1,0))}}},um,dm,vm,bm,km],Rm=Math.PI/180,zm=new L(0,1,0),Bm=e=>e.upperLeg+e.lowerLeg;function Vm(e,t,n,r,i,a=0){let o=new L(i*Math.sin(a*Rm),0,Math.cos(a*Rm));e.foot.set(n,t.ankle,r),e.rot.copy(cf(o,zm)),e.knee.copy(o),e.toes=0}function Hm(e,t,n,r,i,a){t.pelvis.copy(W(r)),t.chest.copy(W(i)),t.head.copy(W(a)),Nf(e.body,t.pelvis,n,t.hips),e.solve(t)}function Um(e,t,n,r=0){let i=e.body;for(let[a,o]of K){let s=t.arm[a],c=new L(o*$(.16,.05,n),$(-1,.04-r,n),$(.05,1,n)).normalize();s.hand.copy(e.pos[`upperArm${a}`]).addScaledVector(c,(i.upperArm+i.lowerArm)*$(.985,.96,n)),s.elbow.set(o*.6,$(0,-1,n),$(-1,-.2,n)),s.rot.copy(G(a,c.clone().add(new L(0,0,.12)).normalize(),new L(-o,$(0,-.5,n),-.2).normalize())),s.grip=.15,s.shrug=-.2}}function Wm(e,t){let n=e.body,r=n.scale,i=e.pos.upperLegL.clone().add(e.pos.upperLegR).multiplyScalar(.5);for(let[e,a]of K){let o=t.arm[e];o.hand.copy(new L(a*(n.rest.upperLegL.x+.085*r),.085*r,.045*r).applyQuaternion(t.pelvis).add(i)),o.elbow.set(a*1,.1,-.75),o.rot.copy(G(e,new L(-a*.45,-.6,.66).normalize(),new L(-a,.15,-.3).normalize()).premultiply(t.pelvis)),o.grip=.35,o.shrug=0}}var Gm=e=>({width:.5*e.scale,height:e.ankle+e.lowerLeg*.9,depth:.42*e.scale,z:-.385*e.scale}),Km=.092,qm={id:`box-squat`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`reps`,period:3.4,camera:`side`,azimuth:64,elevation:5,beat:.97,props:e=>[{kind:`box`,...Gm(e)}],standard:`Hips reach back to touch the box lightly, not drop onto it; heels down and shins close to vertical; knees over the toes; a full stand at the top.`,effort:e=>.3+.7*Q(e,.42,.1),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.42,.1),o=.19*i,s=r.ankle+Math.sqrt((Bm(r)*.9992)**2-(o-r.rest.upperLegL.x)**2);Hm(t,n,J($(.005,-.335,Z(a))*i,$(s,Gm(r).height+Km*i,a)),$(0,48,a),$(-1,44,a),$(1,15,a));for(let[e,t]of K)Vm(n.leg[e],r,t*o,0,t,14);Um(t,n,a)}},Jm=e=>-(e.upperLeg+.128*e.scale),Ym={id:`wall-sit`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`hold`,period:4.8,camera:`side`,azimuth:62,elevation:5,props:e=>[{kind:`wall`,z:Jm(e)}],standard:`Whole back flat on the wall; thighs parallel to the floor; knees at 90° directly over the ankles; hands off the thighs.`,effort:()=>.75,pose(e,t,n){let r=t.body,i=r.scale,a=Math.sin(e*Math.PI*2),o=r.rest.upperLegL.x;Hm(t,n,J(-r.upperLeg,r.ankle+r.lowerLeg),0,-.8*a,0);for(let[e,a]of K){Vm(n.leg[e],r,a*(o+.01*i),0,a,4),n.leg[e].knee.set(0,.4,1);let s=n.arm[e],c=new L(a*.1,-1,.06).normalize();s.hand.copy(t.pos[`upperArm${e}`]).addScaledVector(c,(r.upperArm+r.lowerArm)*.99),s.elbow.set(a*1,0,-.2),s.rot.copy(G(e,c,new L(-a,0,0))),s.grip=.2,s.shrug=-.2}}},Xm=e=>({width:.6*e.scale,height:.16*e.scale,depth:.4*e.scale,z:.165*e.scale}),Zm=e=>.43*e.scale,Qm={id:`calf-raise`,revision:1,stage:`tall`,planted:[`toesL`,`handL`,`handR`],kind:`reps`,period:2.8,camera:`side`,azimuth:72,elevation:4,beat:.5,detail:{"calves.R":.06},props:e=>[{kind:`box`,...Xm(e)},{kind:`wall`,z:Zm(e)}],standard:`Heel drops below the edge of the step for a full stretch, then rises as high as possible; the knee stays straight; no bounce; the hands only steady.`,effort:e=>.3+.7*Q(e,.4,.14),pose(e,t,n){let r=t.body,i=r.scale,a=$(-13,38,Q(e,.4,.14)),o=.035*i,s=r.ball.length(),c=J(0,Xm(r).height+.014*i,o),l=(a-Math.atan2(r.ball.y,r.ball.z)/Rm)*Rm,u=J(c.z-s*Math.cos(l),c.y+s*Math.sin(l),o);Pf(r,u,c,n.leg.L),n.leg.L.toes=a,n.leg.L.knee.set(0,0,1);let d=o*.55,f=d+r.rest.upperLegL.x-o,p=(c.z-u.z)*.6;Hm(t,n,J(u.z+p,u.y+Math.sqrt((Bm(r)*.998)**2-f*f-p*p),d),1,0,0);let m=t.pos.upperLegR,h=m.clone().addScaledVector(new L(0,-Math.cos(10*Rm),Math.sin(10*Rm)),r.upperLeg),g=n.leg.R;g.foot.copy(h).addScaledVector(new L(0,-.24,-.97).normalize(),r.lowerLeg),g.knee.copy(h).sub(m.clone().add(g.foot).multiplyScalar(.5)),g.rot.copy(W(64)),g.toes=0;for(let[e,t]of K){let a=n.arm[e];a.hand.set(t*.2*i,Xm(r).height+r.rest.upperArmL.y-.1*i,Zm(r)-X(r)),a.rot.copy(G(e,new L(t*.1,1,0).normalize(),new L(0,0,1))),a.elbow.set(t*.7,-1,-.1),a.grip=.05,a.shrug=0}}},$m=e=>e.ankle+e.lowerLeg*.86,eh=e=>-.725*Bm(e),th=e=>({width:.5*e.scale,height:$m(e),depth:.34*e.scale,z:eh(e)-.17*e.scale}),nh={id:`bulgarian-split-squat`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`reps`,period:3.3,camera:`side`,azimuth:62,elevation:5,beat:.97,detail:{"quads.R":.45,"glutes.R":.3,"glute_med.L":.75,"hamstrings.R":.2,"adductors.R":.25,"hip_flexors.R":.3,"calves.R":.08},props:e=>[{kind:`box`,...th(e)}],standard:`Rear foot only rests on the bench; front heel down and front knee over the toes; straight down until the front thigh is parallel or below; trunk tall; no bounce.`,effort:e=>.3+.7*Q(e,.44,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.44,.06),o=r.rest.upperLegL.x,s=r.upperLeg*.93;Hm(t,n,J(0,$(r.ankle+Math.sqrt((Bm(r)*.975)**2-s**2),r.ankle+r.lowerLeg*.965,a)),$(4,13,a),$(3,11,a),2),Vm(n.leg.L,r,o+.01*i,s,1),n.leg.L.knee.set(.05,0,1);let c=n.leg.R;c.foot.set(-o-.01*i,$m(r)+.032*i,eh(r)),c.rot.copy(W(160)),c.knee.set(-.05,-1,.4),c.toes=0,Wm(t,n)}},rh={id:`cossack-squat`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:3.6,camera:`front`,azimuth:14,elevation:6,beat:.97,detail:{"quads.R":.25,"glutes.R":.2,"glute_med.R":.2,"adductors.R":.5,"hamstrings.R":.3,"calves.R":.08},standard:`Hip below the knee on the working side with that heel down; the other leg straight, toes to the ceiling; chest up rather than folded over.`,effort:e=>.3+.7*Q(e,.44,.08),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.44,.08),o=r.rest.upperLegL.x,s=Bm(r),c=s*.9985,l=.665*s,u=Z(a),d=cf(new L(-.26,0,.97).normalize(),zm),f=cf(new L(-.12,1,.12).normalize(),new L(1,.25,0).normalize()),p=n.leg.R;p.foot.set(-l+.07*i*u,$(r.ankle,.058*i,u),0),p.rot.copy(d).slerp(f,u),p.knee.set(-.2*(1-u),u,1-.6*u),p.toes=0;let m=$(r.ankle+Math.sqrt(c**2-(l-o)**2),r.ankle+.3*s,a),h=-.14*s*Z(a);Hm(t,n,new L(p.foot.x+Math.sqrt(c**2-(m-p.foot.y)**2-h**2)+o,m,h),$(0,30,a),$(0,26,a),$(0,8,a)),Vm(n.leg.L,r,l,0,1,34),Um(t,n,a)}},ih={id:`deep-squat-hold`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`hold`,period:5.2,camera:`three-quarter`,azimuth:46,elevation:7,standard:`Heels flat; hips below the knees; knees out over the toes; chest lifted; no hands on the floor; relaxed and breathing.`,effort:()=>.4,pose(e,t,n){let r=t.body,i=r.scale,a=Bm(r),o=Math.sin(e*Math.PI*2);Hm(t,n,J(-.175*a,r.ankle+.2*a+.004*i*o),42,26-1.5*o,4);for(let[e,t]of K)Vm(n.leg[e],r,t*.185*i,0,t,26);let s=t.pos.upperArmL.clone().add(t.pos.upperArmR).multiplyScalar(.5);for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*.016*i,s.y-.17*i,s.z+.21*i),r.elbow.set(t*.25,-1,.5),r.rot.copy(G(e,new L(0,.72,.69),new L(-t,0,0))),r.grip=.04,r.shrug=-.1}}};function ah(e,t,n,r,i){let a=e.body,o=a.scale,s=Bm(a),c=.05*o,l=.02*o,u=a.ankle+Math.sqrt((s*.998)**2-(l+a.rest.upperLegL.x-c)**2);Hm(e,t,J($(.03*o,-r*s,Z(n)),$(u,a.ankle+.21*s,n),l),$(2,i[0],n),$(0,i[1],n),$(0,18,n)),Vm(t.leg.L,a,c,0,1,4),t.leg.L.knee.set(-.2,0,1);let d=$(27,84,n**.6)*Rm,f=new L(0,-Math.cos(d),Math.sin(d)),p=new L(0,Math.sin(d),Math.cos(d)),m=t.leg.R;m.foot.copy(e.pos.upperLegR).addScaledVector(f,s*.9985),m.rot.copy(cf(p,f.clone().negate())),m.knee.copy(p),m.toes=0}var oh={id:`pistol-squat`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:4,camera:`three-quarter`,azimuth:58,elevation:5,beat:.97,detail:{"quads.R":.4,"glutes.R":.08,"glute_med.R":.1,"hamstrings.R":.08,"hip_flexors.R":.9,"hip_flexors.L":.25,"adductors.R":.15,"calves.R":.06},standard:`Hip below the knee; standing heel stays planted and the knee over the foot; free leg straight and off the floor throughout; controlled down, stood up without a push from the other foot.`,effort:e=>.3+.7*Q(e,.45,.07),pose(e,t,n){let r=Q(e,.45,.07);ah(t,n,r,.15,[54,50]),Um(t,n,r,.12)}},sh=e=>({height:1.03*e.scale,width:.9*e.scale,radius:.0165*e.scale,z:.5*e.scale}),ch={id:`assisted-pistol`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:4,camera:`three-quarter`,azimuth:58,elevation:5,beat:.97,detail:{"quads.R":.4,"glutes.R":.08,"glute_med.R":.1,"hamstrings.R":.08,"hip_flexors.R":.9,"hip_flexors.L":.25,"adductors.R":.15,"calves.R":.06},props:e=>[{kind:`bar`,...sh(e)}],standard:`Full depth on one leg with the heel flat; free leg straight out in front; the hands hold the support for balance, not to haul the body up.`,effort:e=>.25+.65*Q(e,.45,.07),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.45,.07);ah(t,n,a,.21,[38,30]);let o=sh(r),s=new L(0,.75*a,1-.3*a).normalize(),c=new L(0,-1+.3*a,.75*a).normalize();for(let[e,t]of K)Vf(r,n.arm[e],e,new L(t*.17*i,o.height,o.z),o.radius,s,c,.9),n.arm[e].elbow.set(t*.5,-1,-.2),n.arm[e].shrug=0}},lh=.052,uh=[qm,Ym,Qm,nh,rh,ih,ch,oh,{id:`shrimp-squat`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:3.8,camera:`side`,azimuth:64,elevation:5,beat:.97,detail:{"quads.R":.2,"glutes.R":.2,"glute_med.R":.15,"hamstrings.R":.6,"calves.R":.08},standard:`Rear knee touches the floor softly behind the standing heel; the rear foot never touches; standing heel down; trunk leans forward as the knee travels down; stood up without a push.`,effort:e=>.3+.7*Q(e,.45,.07),pose(e,t,n){let r=t.body,i=r.scale,a=Bm(r),o=Q(e,.45,.07),s=.05*i,c=.02*i,l=r.ankle+Math.sqrt((a*.998)**2-(c+r.rest.upperLegL.x-s)**2),u=r.ankle+.395*a;Hm(t,n,J($(.02,0,o)*i,$(l,u,o),c),$(2,45,o),$(0,50,o),$(0,22,o)),Vm(n.leg.L,r,s,0,1,4),n.leg.L.knee.set(-.15,0,1);let d=t.pos.upperLegR,f=Math.acos(Math.min(1,(u-lh*i)/r.upperLeg)),p=$(8*Rm,f,o),m=d.clone().addScaledVector(new L(0,-Math.cos(p),-Math.sin(p)),r.upperLeg),h=$(2,36,o)*Rm,g=new L(0,Math.sin(h),-Math.cos(h)),_=n.leg.R;_.foot.copy(m).addScaledVector(g,r.lowerLeg),_.knee.copy(m).sub(d.clone().add(_.foot).multiplyScalar(.5)),_.rot.copy(cf(g.clone().applyQuaternion(new I().setFromAxisAngle(new L(1,0,0),12*Rm)),new L(0,-Math.cos(h),-Math.sin(h)))),_.toes=0,Um(t,n,o,.42)}}],dh=e=>e<.38?Z(e/.38):e<.72?1:1-Z((e-.72)/.28),fh=(e,t)=>t+(1-t)*dh(e),ph=e=>.4+.5*dh(e),mh=e=>e.knuckle*(.192/.094),hh=e=>e.knuckle*(.072/.094),gh=new L(0,1,0),_h=new L(0,0,1);function vh(e,t,n,r,i){let a=t,o=e(a),s=t+n,c=e(s);for(let t=0;t<9&&Math.abs(c)>1e-4&&c!==o;t++){let t=s-c*(s-a)/(c-o);a=s,o=c,s=Math.max(r,Math.min(i,t)),c=e(s)}return s}var yh=e=>e.pos.upperArmL.clone().add(e.pos.upperArmR).multiplyScalar(.5);function bh(e,t,n,r,i=new L(0,0,1)){for(let[a,o]of K){let s=t.leg[a];s.foot.set(o*r,e.ankle,n),s.rot.copy(cf(_h,gh)),s.knee.set(o*i.x,i.y,i.z),s.toes=0}}var xh={id:`toe-touch`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`mobility`,period:6,camera:`side`,azimuth:74,elevation:5,beat:.38,standard:`Knees locked the whole time; the fold starts at the hips; fingertips rest on the floor; no bouncing.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=.11*i,s=(r.upperLeg+r.lowerLeg)*.9995,c=J(-o,r.ankle+Math.sqrt(s*s-o*o));bh(r,n,0,r.rest.upperLegL.x);let l=(r.upperArm+r.lowerArm)*.996,u=mh(r)*.965+(1-a)*.09*i,d=.1*i,f=e=>{for(let[t,r]of K){let i=n.arm[t];i.hand.set(e[t].x,u,e[t].z-d),i.rot.copy(G(t,new L(0,-1,-.12).normalize(),new L(0,-.12,-1).normalize())),i.elbow.set(r*.7,0,-.7),i.grip=.05,i.shrug=.25}};vh(e=>{n.pelvis.copy(W(64+e)),n.chest.copy(W(132+e)),n.head.copy(W(150+e)),Nf(r,n.pelvis,c,n.hips);let i=t.joints(n.hips,n.pelvis,n.chest);f({L:i.shoulderL,R:i.shoulderR});for(let e=0;e<2;e++)t.solve(n),f({L:t.pos.upperArmL,R:t.pos.upperArmR});return t.solve(n),yh(t).y-u-Math.sqrt(l*l-d*d)},0,4,-40,40)}},Sh={id:`deep-lunge`,revision:1,stage:`square`,planted:[`footL`,`footR`,`lowerLegL`],kind:`mobility`,period:6.4,camera:`side`,azimuth:66,elevation:5,beat:.38,detail:{"hip_flexors.R":.12,"quads.R":.24,"glutes.R":.24,"glute_med.R":.2},standard:`Back knee on the floor; hips square and sinking forward, not the lower back arching; pelvis tucked under; trunk upright; front knee over the foot, not far past the toes.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=r.rest.upperLegL.x,s=.052*i,c=e=>J(r.upperLeg*Math.sin(e*q),s+r.upperLeg*Math.cos(e*q)),l=c(33),u=c($(22,33,a));n.pelvis.copy(W(-6-3*a)),n.chest.copy(W(-1.5)),n.head.copy(W(1)),Nf(r,n.pelvis,u,n.hips);let d=n.leg.L,f=.046*i;d.foot.set(o,f,-Math.sqrt(r.lowerLeg**2-(s-f)**2)),d.rot.copy(W(176)),d.knee.set(0,-1,.2),d.toes=0;let p=n.leg.R,m=r.ankle+r.lowerLeg-l.y;p.foot.set(-o,r.ankle,l.z+Math.sqrt(Math.max(0,r.upperLeg**2-m**2))),p.rot.copy(cf(_h,gh)),p.knee.set(0,.4,1),p.toes=0;for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*(o+.085*i),u.y+.085*i,u.z+.045*i),r.elbow.set(t,.1,-.75),r.rot.copy(G(e,new L(-t*.45,-.6,.66).normalize(),new L(-t,.15,-.3).normalize())),r.grip=.35,r.shrug=0}}},Ch=e=>-.128*e.scale,wh={id:`overhead-wall-reach`,revision:1,stage:`tall`,planted:[`footL`,`footR`],props:e=>[{kind:`wall`,z:Ch(e),height:2.5*e.scale}],kind:`mobility`,period:6,camera:`side`,azimuth:72,elevation:3,beat:.38,detail:{delt_post:.3},standard:`Heels, hips, ribs and head stay on the wall; lower back flat, ribs not lifting; arms straight and shoulder-width; thumbs touch the wall.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=fh(e,0),o=Ch(r),s=-.066*i,c=(r.upperLeg+r.lowerLeg)*.9995;bh(r,n,s,r.rest.upperLegL.x),n.pelvis.copy(W(-3)),n.chest.copy(W(-.5)),n.head.copy(W(-1)),Nf(r,n.pelvis,J(0,r.ankle+Math.sqrt(c*c-s*s)),n.hips);let l=(r.upperArm+r.lowerArm)*.9965,u=o+hh(r)+.006*i,d=t.joints(n.hips,n.pelvis,n.chest),f=e=>{for(let[t,r]of K){let i=e[t],o=Math.asin(Math.max(-.5,Math.min(.5,(u-i.z)/l)))/q,s=$(o+34,o,a)*q,c=new L(0,Math.cos(s),Math.sin(s)),d=n.arm[t];d.hand.copy(i).addScaledVector(c,l),d.rot.copy(G(t,c,new L(-r,0,0))),d.elbow.set(r*.4,0,1),d.grip=0,d.shrug=.35}};f({L:d.shoulderL,R:d.shoulderR});for(let e=0;e<5;e++)t.solve(n),f({L:t.pos.upperArmL,R:t.pos.upperArmR})}},Th=52,Eh={id:`pancake-elbows`,revision:1,stage:`low`,planted:[`footL`,`footR`],kind:`mobility`,period:6.6,camera:`three-quarter`,azimuth:38,elevation:17,beat:.38,standard:`Legs straight and wide, kneecaps and toes pointing up; the pelvis rolls forward and the back stays long; both elbows rest on the floor.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=J(0,.088*i),s=.056*i,c=(r.upperLeg+r.lowerLeg)*.9995,l=Math.sqrt(c*c-(o.y-s)**2);for(let[e,t]of K){let i=n.leg[e],a=new L(t*Math.sin(Th*q),0,Math.cos(Th*q));i.foot.set(t*r.rest.upperLegL.x,s,0).addScaledVector(a,l),i.rot.copy(cf(new L(0,1,.12).normalize(),a.clone().negate())),i.knee.set(0,1,0),i.toes=0}let u=.04*i,d=u+r.upperArm*Math.cos($(8,26,a)*q),f=e=>{for(let[t,a]of K){let o=n.arm[t],s=Math.min(r.upperArm*.999,Math.max(0,e[t].y-u)),c=new L(e[t].x,u,e[t].z+Math.sqrt(r.upperArm**2-s**2)),l=.03*i;o.hand.set(c.x-a*l,u-.004*i,c.z+Math.sqrt(r.lowerArm**2-l**2-(.004*i)**2)),o.rot.copy(G(t,new L(-a*.1,0,1).normalize(),new L(0,-1,0))),o.elbow.set(a*.05,-1,.1),o.grip=.05,o.shrug=0}};vh(e=>{n.pelvis.copy(W(52+e)),n.chest.copy(W(66+e)),n.head.copy(W(50+e)),Nf(r,n.pelvis,o,n.hips);let i=t.joints(n.hips,n.pelvis,n.chest);f({L:i.shoulderL,R:i.shoulderR});for(let e=0;e<3;e++)t.solve(n),f({L:t.pos.upperArmL,R:t.pos.upperArmR});return t.solve(n),yh(t).y-d},0,4,-45,30)}},Dh=new Map,Oh=[xh,Sh,wh,Eh,{id:`bridge`,revision:1,stage:`low`,planted:[`handL`,`handR`,`footL`,`footR`],kind:`mobility`,period:6.4,camera:`side`,azimuth:70,elevation:6,beat:.38,detail:{delt_post:.3,forearm_ext:.3},standard:`Arms locked; chest pushed through until the shoulders are over the hands; hips high with the glutes working, so the bend is shared along the whole spine; feet flat; head off the floor.`,effort:e=>.6+.35*dh(e),pose(e,t,n){let r=t.body,i=r.scale,a=r.rest.upperArmL.x+.02*i,o=(r.upperArm+r.lowerArm)*.9965,s=X(r),c=e=>{Bf(r,n,0,a,new L(.45,0,-1),10);for(let[e]of K)n.arm[e].shrug=.6,n.arm[e].grip=.08;n.pelvis.copy(W(-70+6*(1-e))),n.chest.copy(W(-142+12*(1-e))),n.head.copy(W(-166+12*(1-e)));let c=$(13,0,e)*q,l=e=>{let t=Math.sqrt(Math.max(0,o*o-e*e));return new L(0,s+t*Math.cos(c),t*Math.sin(c))},u=l(a-r.rest.upperArmL.x);n.hips.set(0,u.y+.12*i,u.z+.4*i),Y(t,n,u),Y(t,n,l(Math.abs(n.arm.L.hand.x-t.pos.upperArmL.x)))},l=Dh.get(r.id);if(l===void 0){c(1);let e=t.pos.upperLegL,n=e.y-(r.ankle+r.lowerLeg);l=e.z+Math.sqrt(Math.max(0,r.upperLeg**2-n**2)),Dh.set(r.id,l)}bh(r,n,l,r.rest.upperLegL.x+.03*i,new L(.1,1,.3)),c(fh(e,.45))}}],kh={id:`pike-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3.1,camera:`side`,azimuth:66,elevation:6,beat:.97,detail:{pec_upper:.3,delt_post:.2},standard:`Hips stay high; the head goes to the floor in front of the hands, not between them; elbows about 45° back, not flared; arms fully straight at the top.`,effort:e=>.35+.65*Q(e,.42,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.42,.06),o=r.upperArm+r.lowerArm,s=(r.upperLeg+r.lowerLeg)*.998,c=X(r),l=r.height-r.rest.upperArmL.y,u=Math.PI/180*50.5,d=J(-Math.cos(u)*o*.985,c+Math.sin(u)*o*.985),f=d.clone().add(J(-Math.cos(u),Math.sin(u)).multiplyScalar(r.trunk)),p=r.ball.length(),m=f.z-Math.sqrt(Math.max(0,(s+p*.55)**2-(f.y-.014*i)**2)),h=Math.PI/180*47,g=J(.085*i-Math.cos(h)*l,.022*i+Math.sin(h)*l),_=Z(a),v=$(u,h,_),y=d.clone().lerp(g,_);y.z+=Math.sin(a*Math.PI)*.02*i;let b=90+180/Math.PI*v;n.chest.copy(W(b)),n.pelvis.copy(W(b+4)),n.head.copy(W(b-$(8,2,a))),Nf(r,n.pelvis,y.clone().add(J(-Math.cos(v),Math.sin(v)).multiplyScalar(r.trunk)),n.hips),Bf(r,n,0,r.rest.upperArmL.x+.03*i,new L(.78,.1,-1),6);for(let[e]of K)n.arm[e].shrug=$(.9,.2,a);Y(t,n,y);for(let[e,a]of K){let o=a*r.rest.upperLegL.x;Ff(r,t.pos[`upperLeg${e}`],J(m,.014*i,o),new L(0,.6,-1),n.leg[e]),n.leg[e].knee.set(0,.2,1)}}},Ah=new Map;function jh(e,t,n){let r=`${t}:${e.body.id}`;return Ah.has(r)||Ah.set(r,n()),Ah.get(r)}var Mh=new Map,Nh=e=>Mh.get(e.id)??Mh.set(e.id,new uf(e.id)).get(e.id),Ph=e=>e.pos.upperArmL.clone().add(e.pos.upperArmR).multiplyScalar(.5),Fh=e=>Q(e,.42,.06),Ih=e=>.35+.65*Fh(e);function Lh(e,t,n,r){let i=Math.asin(Math.max(-1,Math.min(1,(n.y-(e.pos.upperLegL.y+e.pos.upperLegR.y)/2)/e.body.trunk)))/q;t.head.copy(W(90-i-14+6*r))}var Rh=(e,t,n,r,i,a)=>Rf(e,t,0,n,r,i,a),zh=(e,t,n,r,i=3)=>{let a=e.body,o=a.scale,s=J(0,.052*o),c=a.upperLeg+a.trunk,l=new L,u=n;for(let d=0;d<4;d++){let f=Math.asin(Math.max(-.2,Math.min(.98,(u-s.y)/c))),p=J(Math.cos(f),Math.sin(f)),m=90-f/q;t.pelvis.copy(W(m-i)),t.chest.copy(W(m+i*.6)),Nf(a,t.pelvis,s.clone().addScaledVector(p,a.upperLeg),t.hips);for(let[e,n]of K){let r=t.leg[e];r.foot.set(n*a.rest.upperLegL.x,.046*o,-Math.sqrt(a.lowerLeg**2-(.006*o)**2)),r.rot.copy(W(176)),r.knee.set(0,-1,.35),r.toes=0}r(d?l:s.clone().addScaledVector(p,c)),e.solve(t),l.copy(Ph(e)),u+=n-l.y}return l};function Bh(e,t){return jh(e,t.key,()=>{let n=e.body,r=n.scale,i=mf(),a=t.body??Rh,o=t.surface?.(n)??0,s=(t.feet?.(n)??0)+.014,c=o+X(n),l=(n.upperArm+n.lowerArm)*.997,u=t.reach*q,d=t.half(n),f=d-n.rest.upperArmL.x,p=0,m=0;for(let r=0;r<3;r++){let r=Math.sqrt(Math.max(1e-6,l*l-f*f));p=c+r*Math.cos(u),m=a(e,i,p,e=>Bf(n,i,e.z+r*Math.sin(u),d,t.elbow,t.turnOut,o),t.tuck,s).z+r*Math.sin(u),f=d-e.pos.upperArmL.x}let h=()=>Bf(n,i,m,d,t.elbow,t.turnOut,o);for(let n=0;n<3;n++)a(e,i,p,h,t.tuck,s),p+=(l-e.pos.upperArmL.distanceTo(i.arm.L.hand))*.9/Math.max(.35,Math.cos(u));let g=new L(0,c,m),_=n=>a(e,i,n,h,t.tuck,s).distanceTo(g),v=c+.08*r,y=p;if(_(v)<t.depth*r)for(let e=0;e<16;e++){let e=(v+y)/2;_(e)<t.depth*r?v=e:y=e}else y=v;return{top:p,low:y,hands:m,h:o,pad:s}})}function Vh(e,t,n,r){let i=t.body,{top:a,low:o,hands:s,h:c,pad:l}=Bh(t,e);Lh(t,n,(e.body??Rh)(t,n,$(a,o,r),()=>Bf(i,n,s,e.half(i),e.elbow,e.turnOut,c),e.tuck,l),r)}var Hh=e=>t=>{let{hands:n,h:r}=Bh(Nh(t),e);return[{kind:`box`,width:1.1*t.scale,height:r,depth:.46,z:n-.04*t.scale+.23}]},Uh=e=>t=>t.rest.upperArmL.x+e*t.scale,Wh=new L(.72,.25,-1);function Gh(e,t,n){let r=e.body,i=J(Math.cos(n),Math.sin(n));t.pelvis.copy(W(90-n/q)),t.chest.copy(t.pelvis),t.head.copy(t.pelvis),Nf(r,t.pelvis,J(0,r.ankle).addScaledVector(i,(r.upperLeg+r.lowerLeg)*.998),t.hips);for(let[e,n]of K){let i=t.leg[e];i.foot.set(n*r.rest.upperLegL.x,r.ankle,0),i.rot.copy(cf(new L(0,0,1),new L(0,1,0))),i.knee.set(0,0,1),i.toes=0}}function Kh(e){return jh(e,`wall-pushup`,()=>{let t=e.body,n=t.scale,r=mf(),i=t.rest.upperArmL.x+.08*n,a=(t.upperArm+t.lowerArm)*.997,o=81*q,s=(e,t)=>{for(let[n,a]of K){let o=r.arm[n];o.hand.set(a*i,e,t),o.rot.copy(G(n,new L(a*.1,1,0).normalize(),new L(0,0,1))),o.elbow.set(a*.65,-1,-.3),o.grip=.04,o.shrug=0}},c=.14*n,l=t.rest.upperArmL.y-c,u=a;Gh(e,r,o);for(let t=0;t<4;t++){s(l,u),e.solve(r);let t=e.pos.upperArmL;l=t.y-c,u=t.z+Math.sqrt(Math.max(1e-6,a*a-(i-t.x)**2-c**2))}let d=u+X(t),f=t=>(Gh(e,r,t),s(l,u),e.solve(r),d-Ph(e).z),p=55*q,m=o;for(let e=0;e<16;e++){let e=(p+m)/2;f(e)<.165*n?p=e:m=e}return{top:o,low:m,y:l,z:u,wall:d,half:i}})}var qh={id:`wall-pushup`,revision:1,stage:`tall`,planted:[`handL`,`handR`,`footL`,`footR`],kind:`reps`,period:2.8,camera:`side`,azimuth:112,elevation:4,beat:.97,props:e=>[{kind:`wall`,z:Kh(Nh(e)).wall}],detail:{delt_lat:.14,delt_ant:.5},standard:`Hands on the wall at chest height; the body stays one straight line from heels to head; nose to the wall; arms fully straight at the top; elbows about 45° from the ribs.`,effort:Ih,pose(e,t,n){let r=Fh(e),i=Kh(t);Gh(t,n,$(i.top,i.low,r));for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*i.half,i.y,i.z),r.rot.copy(G(e,new L(t*.1,1,0).normalize(),new L(0,0,1))),r.elbow.set(t*.65,-1,-.3),r.grip=.04,r.shrug=0}}},Jh={key:`incline-pushup`,surface:e=>e.rest.upperLegL.y*.93,reach:44,half:Uh(.035),elbow:Wh,turnOut:8,depth:.22},Yh={key:`low-incline-pushup`,surface:e=>e.rest.lowerLegL.y*.95,reach:22,half:Uh(.035),elbow:Wh,turnOut:8,depth:.21},Xh={key:`knee-pushup`,body:zh,reach:0,half:Uh(.035),elbow:Wh,turnOut:8,depth:.19},Zh={key:`diamond-pushup`,reach:-5,half:e=>.07*e.scale,elbow:new L(.28,.25,-1),turnOut:-40,depth:.19},Qh={key:`decline-pushup`,feet:e=>e.rest.lowerLegL.y*.92,reach:0,half:Uh(.035),elbow:Wh,turnOut:8,depth:.19,tuck:4},$h={key:`pseudo-planche-pushup`,reach:-33,half:Uh(.025),elbow:new L(.3,.3,-1),turnOut:72,depth:.37,tuck:5},eg={id:`incline-pushup`,revision:1,stage:`square`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:2.8,camera:`side`,azimuth:72,elevation:5,beat:.97,props:Hh(Jh),detail:{delt_lat:.14,delt_ant:.5},standard:`Hands on a surface at about hip height; a rigid plank from heels to head; chest to the edge; arms fully straight at the top.`,effort:Ih,pose:(e,t,n)=>Vh(Jh,t,n,Fh(e))},tg={id:`low-incline-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:2.9,camera:`side`,azimuth:70,elevation:6,beat:.97,props:Hh(Yh),detail:{delt_lat:.14,delt_ant:.55},standard:`Hands on a surface at about knee height; the same straight line as a floor push-up; chest to the edge; arms fully straight at the top.`,effort:Ih,pose:(e,t,n)=>Vh(Yh,t,n,Fh(e))},ng={id:`knee-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`lowerLegL`,`lowerLegR`,`footL`,`footR`],kind:`reps`,period:2.8,camera:`side`,azimuth:68,elevation:7,beat:.97,detail:{delt_lat:.14,delt_ant:.6,pec_upper:.85},standard:`Knees on the floor; one straight line from knees to head, hips neither left behind nor sagging; chest to the floor between the hands; arms fully straight at the top.`,effort:Ih,pose:(e,t,n)=>Vh(Xh,t,n,Fh(e))},rg={id:`diamond-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3,camera:`side`,azimuth:62,elevation:9,beat:.97,detail:{delt_lat:.12,delt_ant:.55},standard:`Hands together under the chest; elbows track back close to the ribs, not out to the sides; chest lowers onto the hands; arms fully straight at the top; body straight.`,effort:Ih,pose:(e,t,n)=>Vh(Zh,t,n,Fh(e))},ig={id:`decline-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3,camera:`side`,azimuth:68,elevation:6,beat:.97,props:e=>[{kind:`box`,width:.6*e.scale,height:e.rest.lowerLegL.y*.92,depth:.42,z:-.12}],detail:{delt_lat:.3,pec_upper:1},standard:`Feet on a box at about knee height; ribs down and no sag in the lower back; chest to the floor between the hands; arms fully straight at the top.`,effort:Ih,pose:(e,t,n)=>Vh(Qh,t,n,Fh(e))},ag={id:`pseudo-planche-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3.2,camera:`side`,azimuth:68,elevation:7,beat:.97,detail:{delt_lat:.3,delt_ant:1,pec_upper:1,forearm_ext:.2},standard:`Hands by the waist, fingers turned out; shoulders well in front of the wrists at the top and the lean held through the whole repetition; hips in line, not rising; arms fully straight at the top.`,effort:Ih,pose:(e,t,n)=>Vh($h,t,n,Fh(e))};function og(e,t,n,r){let i=pf(t,n,(e.upperLeg+e.lowerLeg)*.998,e.ball.length(),new L(0,1,-.2)),a=n.clone().sub(i).normalize();r.foot.copy(i),r.rot.copy(new I().setFromUnitVectors(e.ball.clone().normalize(),a)),r.toes=Math.max(0,Math.min(85,(Math.atan2(e.ball.y,e.ball.z)-Math.atan2(a.y,Math.hypot(a.x,a.z)))/q)),r.knee.set(0,-1,.2)}function sg(e,t,n,r,i){let a=e.body,o=Qd(r),s=new L,c=n;for(let r=0;r<4;r++){let r=If(a,0,c);Lf(a,r,t,3),t.pelvis.premultiply(o),t.chest.premultiply(o),t.hips.applyQuaternion(o),i(),e.solve(t);for(let[n,i]of K)og(a,e.pos[`upperLeg${n}`],J(0,r.pad,i*a.rest.upperLegL.x),t.leg[n]);e.solve(t),s.copy(Ph(e)),c+=n-s.y}return s}function cg(e,t,n,r){let i=X(e);t.arm.L.hand.set(n,i,r),t.arm.L.rot.copy(G(`L`,new L(.26,0,1).normalize(),new L(0,-1,0))),t.arm.L.elbow.set(.5,.25,-1),t.arm.R.hand.set(-n,i,r),t.arm.R.rot.copy(G(`R`,new L(-1,0,.45).normalize(),new L(0,-1,0))),t.arm.R.elbow.set(0,.5,-1);for(let[e]of K)t.arm[e].grip=.04,t.arm[e].shrug=0}function lg(e){return jh(e,`archer-pushup`,()=>{let t=e.body,n=t.scale,r=mf(),i=(t.upperArm+t.lowerArm)*.997,a=t.rest.upperArmL.x+.56*i,o=If(t,0,X(t)+.83*i).shoulder.z,s=(n,s)=>{let c=s;for(let s=0;s<6;s++){sg(e,r,c,n,()=>cg(t,r,a,o));let s=e.pos.upperArmR.distanceTo(r.arm.R.hand)-i,l=Math.max(.12,(e.pos.upperArmR.y-r.arm.R.hand.y)/i);c-=s/l}return c},c=s(0,X(t)+.83*i);for(let t=0;t<2;t++)o=Ph(e).z,c=s(0,c);let l=0,u=16,d=c;for(let e=0;e<12;e++){let e=(l+u)/2;d=s(e,d),d>X(t)+.2*n?l=e:u=e}return{half:a,z:o,top:c,turn:u}})}var ug={id:`archer-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3.4,camera:`front`,azimuth:28,elevation:16,beat:.97,detail:{delt_lat:.14,delt_ant:.55,"pec.R":.5,"pec_upper.R":.5,"triceps.R":.3,"delt_ant.R":.35},standard:`Wide hands; the chest shifts over the working hand as that arm bends; the assisting arm stays straight the whole way; hips square to the floor; body straight.`,effort:Ih,pose(e,t,n){let r=t.body,i=Fh(e),a=lg(t),o=(r.upperArm+r.lowerArm)*.997,s=a.turn*i,c=$(a.top,X(r)+.2*r.scale,i),l=new L;for(let e=0;e<4;e++){l=sg(t,n,c,s,()=>cg(r,n,a.half,a.z));let e=t.pos.upperArmR.distanceTo(n.arm.R.hand)-o;c-=e/Math.max(.12,(t.pos.upperArmR.y-n.arm.R.hand.y)/o)}l=sg(t,n,c,s,()=>cg(r,n,a.half,a.z)),Lh(t,n,l,i),n.head.premultiply(Qd(s))}},dg=e=>e.rest.upperLegL.y*.95;function fg(e){return jh(e,`elevated-pike-pushup`,()=>{let t=e.body,n=t.scale,r=t.upperArm+t.lowerArm,i=t.height-t.rest.upperArmL.y,a=X(t),o=72*q,s=J(-Math.cos(o)*r*.99,a+Math.sin(o)*r*.99),c=s.clone().add(J(-Math.cos(o),Math.sin(o)).multiplyScalar(t.trunk)),l=dg(t)+.014*n,u=c.z-Math.sqrt(Math.max(0,((t.upperLeg+t.lowerLeg)*.998+t.ball.length()*.25)**2-(c.y-l)**2)),d=67*q;return{a0:o,a1:d,top:s,low:J(.085*n-Math.cos(d)*i,.008*n+Math.sin(d)*i),ballY:l,ballZ:u}})}var pg={id:`elevated-pike-pushup`,revision:1,stage:`square`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3.2,camera:`side`,azimuth:68,elevation:5,beat:.97,props:e=>{let t=fg(Nh(e));return[{kind:`box`,width:.6*e.scale,height:dg(e),depth:.5,z:t.ballZ-.13}]},detail:{pec_upper:.25,delt_post:.2},standard:`Feet on a box at hip height; hips stay stacked over the shoulders; the head goes to the floor in front of the hands; elbows back, not flared; arms fully straight at the top.`,effort:Ih,pose(e,t,n){let r=t.body,i=r.scale,a=Fh(e),o=fg(t),s=Z(a),c=$(o.a0,o.a1,s),l=o.top.clone().lerp(o.low,s);l.z+=Math.sin(a*Math.PI)*.015*i;let u=90+c/q;n.chest.copy(W(u)),n.pelvis.copy(W(u+4)),n.head.copy(W(u-$(8,2,a))),Nf(r,n.pelvis,l.clone().add(J(-Math.cos(c),Math.sin(c)).multiplyScalar(r.trunk)),n.hips),Bf(r,n,0,r.rest.upperArmL.x+.03*i,new L(.78,.1,-1),6);for(let[e]of K)n.arm[e].shrug=$(.9,.2,a);Y(t,n,l);for(let[e,i]of K)Ff(r,t.pos[`upperLeg${e}`],J(o.ballZ,o.ballY,i*r.rest.upperLegL.x),new L(0,.6,-1),n.leg[e]),n.leg[e].knee.set(0,-.3,1)}};function mg(e,t,n,r,i,a){let o=e.body,s=o.scale,c=Math.asin(Math.max(-.3,Math.min(.3,(r-.095*s-n.z)/(o.trunk+o.upperLeg+o.lowerLeg))))/q;t.chest.copy(W(180+c)),t.pelvis.copy(W(180+c)),t.head.copy(W(180+c-a)),Bf(o,t,0,o.rest.upperArmL.x+.035*s,new L(.8,0,-1),4);for(let[e]of K)t.arm[e].shrug=i;t.hips.set(0,n.y+o.trunk,n.z),Y(e,t,n),zf(e,t,0,20)}var hg=e=>e.pos.head.clone().add(new L(0,e.body.height-e.body.rest.head.y,0).applyQuaternion(e.rot.head));function gg(e){return jh(e,`wall-hspu`,()=>{let t=e.body,n=t.scale,r=mf(),i=.4*n,a=(t.upperArm+t.lowerArm)*.9985,o=J(.03*n,X(t)+a);for(let t=0;t<4;t++)mg(e,r,o,i,1,16),o.y+=a-e.pos.upperArmL.distanceTo(r.arm.L.hand);let s=J(.2*n,.03*n),c=J(.16*n,.37*n);for(let t=0;t<5;t++)mg(e,r,c,i,.2,8),c.add(s.clone().sub(hg(e)).setX(0));return{wall:i,top:o,low:c}})}var _g=[qh,eg,tg,ng,rg,ig,ug,ag,pg,{id:`wall-hspu`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.6,camera:`side`,azimuth:114,elevation:3,beat:.97,props:e=>[{kind:`wall`,z:gg(Nh(e)).wall}],detail:{pec_upper:.25,delt_post:.25,forearm_flex:.5,forearm_ext:.4},standard:`Back to the wall, heels resting on it; the head touches the floor in front of the hands, making a triangle with them; pressed to fully locked, shrugged arms; body straight, no kick from the legs.`,effort:Ih,pose(e,t,n){let r=Fh(e),i=gg(t),a=Z(r);mg(t,n,i.top.clone().lerp(i.low,a),i.wall,$(1,.2,a),$(16,8,a))}}],vg=e=>e.body.rest.upperArmL.x+.035*e.body.scale,yg=new L(.72,.25,-1),bg=new Map;function xg(e){let t=bg.get(e.body.id);if(!t){let n=e.body,r=X(n)+(n.upperArm+n.lowerArm)*.995,i={hips:new L,pelvis:W(0),chest:W(0),head:W(0),arm:{L:Sg(),R:Sg()},leg:{L:Cg(),R:Cg()}};t={top:r,hands:Rf(e,i,0,r,t=>Bf(n,i,t.z-.004*n.scale,vg(e),yg)).z-.004*n.scale},bg.set(n.id,t)}return t}var Sg=()=>({hand:new L,rot:W(0),elbow:new L,grip:0,shrug:0}),Cg=()=>({foot:new L,rot:W(0),knee:new L,toes:0}),wg={id:`pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:2.9,camera:`side`,azimuth:68,elevation:7,beat:.97,detail:{delt_lat:.14,delt_ant:.6,pec_upper:.85},standard:`Body straight from heels to head throughout; chest to within a fist of the floor; elbows fully straight at the top; elbows about 45° from the ribs.`,effort:e=>.35+.65*Q(e,.42,.06),pose(e,t,n){let r=t.body,i=Q(e,.42,.06),{top:a,hands:o}=xg(t),s=Rf(t,n,0,$(a,.2*r.scale,i),()=>Bf(r,n,o,vg(t),yg)),c=Math.asin(Math.min(1,(s.y-t.pos.upperLegL.y)/r.trunk))*(180/Math.PI);n.head.copy(W(90-c-14+6*i))}},Tg=e=>(e.upperLeg+e.lowerLeg)*.998,Eg=e=>e.upperArm+e.lowerArm;function Dg(e,t,n,r=26){let i=e(t)>0;for(let a=0;a<r;a++){let r=(t+n)/2;e(r)>0===i?t=r:n=r}return(t+n)/2}var Og=new Map;function kg(e,t){return Og.has(e)||Og.set(e,t()),Og.get(e)}var Ag=e=>kg(`rig:${e.id}`,()=>new uf(e.id)),jg=.0165,Mg=.17;function Ng(e,t){let n=Math.cos(t*q),r=Math.sin(t*q);return(.045*n+.035*r+Math.hypot(.034*n,.04*r))*e.scale}var Pg=(e,t)=>J(0,t.surface(e)+Ng(e,t.toes)),Fg=e=>J(-Math.cos(e*q),Math.sin(e*q));function Ig(e,t){let n=e.rest,r=Pg(e,t).addScaledVector(Fg(t.top),Tg(e)),i=new L(0,n.upperArmL.y-Mg*e.scale-n.upperLegL.y,.1245*e.scale-n.upperLegL.z).applyQuaternion(W(t.top-90));return{height:r.y+i.y,z:r.z+i.z,width:1.3*e.scale,radius:jg*e.scale}}function Lg(e,t,n,r,i){let a=e.body,o=a.scale,s=W(r-90),c=Pg(a,n);t.pelvis.copy(s),t.chest.copy(s),t.head.copy(W(r-90+8)),Nf(a,s,c.clone().addScaledVector(Fg(r),Tg(a)),t.hips);let l=Ig(a,n),u=(n.top-30)*q,d=new L(0,Math.cos(u),Math.sin(u)),f=new L(0,-Math.sin(u),Math.cos(u));for(let[e,u]of K){let p=t.leg[e];p.foot.set(u*a.rest.upperLegL.x,c.y,c.z),p.rot.copy(W(-n.toes)),p.knee.set(0,Math.cos(r*q),Math.sin(r*q)),p.toes=0;let m=t.arm[e];Vf(a,m,e,new L(u*(a.rest.upperArmL.x+.09*o),l.height,l.z),l.radius,d,f),m.elbow.copy(new L(u*.75,-.55,-1).applyQuaternion(s)),m.shrug=$(.3,-.7,i)}}var Rg=(e,t,n)=>kg(`${n}:${e.body.id}`,()=>{let n=mf();return Dg(r=>(Lg(e,n,t,r,0),e.solve(n),e.pos.upperArmL.distanceTo(n.arm.L.hand)-Eg(e.body)*.997),t.top-45,t.top)});function zg(e,t,n,r){return{id:e,revision:1,kind:`reps`,camera:`side`,azimuth:108,elevation:7,stage:`low`,props:e=>[{kind:`bar`,...Ig(e,t)},...r?[r(e)]:[]],planted:[`handL`,`handR`,`footL`,`footR`],beat:.47,detail:{forearm_flex:.4,forearm_ext:.25,delt_post:.7},effort:e=>.3+.7*Q(e,.38,.1),pose(n,r,i){let a=Q(n,.38,.1);Lg(r,i,t,$(Rg(r,t,e),t.top,a),a)},...n}}var Bg=zg(`incline-row`,{top:52,surface:()=>0,toes:25},{period:3,standard:`Body straight from heels to head at an incline of about 40°; arms fully straight at the bottom; the chest comes to the bar; elbows about 45° from the ribs.`}),Vg=zg(`horizontal-row`,{top:30,surface:()=>0,toes:62},{period:3.1,standard:`Heels on the floor, body rigid; full arm extension at the bottom with the body near horizontal and the hips off the floor; chest to the bar at the top.`}),Hg=e=>.8*e.scale,Ug=zg(`feet-elevated-row`,{top:0,surface:Hg,toes:76},{period:3.3,detail:{forearm_flex:.4,forearm_ext:.25,delt_post:.7,glutes:.4},standard:`Feet level with the hands; the body is horizontal when the chest reaches the bar, with no pike at the hips; arms fully straight at the bottom; a beat held at the top.`},e=>({kind:`box`,width:.62*e.scale,height:Hg(e),depth:.36*e.scale,z:.05*e.scale})),Wg=.019,Gg=e=>1.36*e.scale,Kg=e=>e.rest.upperArmL.x+.075*e.scale,qg=e=>({kind:`rails`,height:Gg(e),gap:Kg(e)*2,length:.9*e.scale,radius:Wg*e.scale,z:0}),Jg={straight:{out:.3,down:-.954},draped:{out:.77,down:-.64}};function Yg(e,t,n,r=`straight`){let i=Jg[r],a=e.body,o=a.scale;for(let[e,s]of K){let c=t.arm[e];Vf(a,c,e,new L(s*Kg(a),Gg(a),0),Wg*o,new L(s*i.out,i.down,0),new L(s*i.down,-i.out,0),r===`straight`?1:.9),c.elbow.set(s*.22,.1,-1),c.shrug=$(-1,-.4,n)}let s=t.arm.L.hand;t.chest.copy(W($(6,27,n))),t.pelvis.copy(W($(4,21,n))),t.head.copy(W($(4,15,n)));let c=.03*o,l=new L(0,s.y+.2*o,.17*o),u=e=>new L(0,s.y+Math.sqrt(Math.max(0,(Eg(a)*.9985)**2-e**2-c**2)),c),d=e=>e.lerp(l,n),f=d(u(s.x-a.rest.upperArmL.x));t.hips.set(0,f.y-a.trunk,f.z),Y(e,t,f),Y(e,t,d(u(Math.abs(s.x-e.pos.upperArmL.x))))}var Xg=e=>$(4,21,e)+$(8,13,e),Zg=(e,t,n)=>({id:`dip`,revision:e,kind:`reps`,period:3.2,camera:`three-quarter`,azimuth:58,elevation:3,stage:`tall`,props:e=>[qg(e)],planted:[`handL`,`handR`],beat:.97,detail:{delt_lat:.15,delt_ant:.6,pec_upper:.55},standard:n,effort:e=>.35+.65*Q(e,.42,.06),pose(e,n,r){let i=Q(e,.42,.06);Yg(n,r,i,t),zf(n,r,Xg(i),46)}}),Qg=Zg(2,`straight`,`Starts and ends with the arms locked and the shoulders pressed down; shoulders pass below the elbows at the bottom; chest slightly forward, elbows tracking back; the legs do not swing; the wrists straight over the rails, the hands closed round them.`),$g=Zg(1,`draped`,`Starts and ends with the arms locked and the shoulders pressed down; shoulders pass below the elbows at the bottom; chest slightly forward, elbows tracking back; the legs do not swing.`),e_=e=>kg(`step:${e.id}`,()=>{let t=Ag(e);Yg(t,mf(),0);let n=t.pos.upperLegL;return{top:n.y-Tg(e)*.985-e.ankle,z:n.z+.02*e.scale}}),t_=.05,n_=.8,r_=.86,i_=.97,a_=e=>.85*e+.15*Z(e),o_=e=>e<t_?0:e<n_?a_((e-t_)/.75):e<r_?1:e<i_?1-Z((e-r_)/.10999999999999999):0,s_=e=>e<t_?1-Z(e/t_):e<n_?0:e<r_?Z((e-n_)/.05999999999999994):1,c_=(e,t,n)=>({id:`negative-dip`,revision:e,kind:`reps`,period:7,camera:`three-quarter`,azimuth:58,elevation:3,stage:`tall`,props:e=>[qg(e),{kind:`box`,width:.34*e.scale,height:e_(e).top,depth:.4*e.scale,z:e_(e).z+.04*e.scale}],planted:[`handL`,`handR`],beat:n_,detail:{delt_lat:.15,delt_ant:.6,pec_upper:.55},standard:n,effort:e=>e<t_||e>=r_?.15:e<n_?.45+.55*o_(e):.6,pose(e,n,r){let i=n.body;Yg(n,r,o_(e),t);let a=s_(e),o=e_(i),s=e=>new L(0,-Math.cos(e*q),Math.sin(e*q));for(let[e,t]of K){let c=r.leg[e],l=n.pos[`upperLeg${e}`].clone().addScaledVector(s(20),i.upperLeg).addScaledVector(s(-88),i.lowerLeg*.995);c.foot.copy(l).lerp(new L(t*i.rest.upperLegL.x,o.top+i.ankle,o.z),a),c.rot.copy(W(132)).slerp(new I,a),c.knee.set(0,0,1),c.toes=0}}}),l_=c_(2,`straight`,`Starts locked out with the shoulders pressed down; lowers evenly for at least five seconds, without dropping through the bottom, until the shoulders are below the elbows; the way back up is a step, not a press; the wrists straight over the rails throughout.`),u_=c_(1,`draped`,`Starts locked out with the shoulders pressed down; lowers evenly for at least five seconds, without dropping through the bottom, until the shoulders are below the elbows; the way back up is a step, not a press.`),d_=e=>.45*e.scale,f_=64;function p_(e,t,n,r,i){let a=e.body,o=a.scale,s=W(r);t.pelvis.copy(s),t.chest.copy(s),t.head.copy(W(r+4));let c=Ng(a,f_);for(let[e,n]of K){let r=t.arm[e];r.hand.set(n*(a.rest.upperArmL.x+.025*o),d_(a)+X(a),-.04*o),r.rot.copy(G(e,new L(n*.1,-.12,1).normalize(),new L(0,-1,-.12).normalize())),r.elbow.set(n*.12,.1,-1),r.grip=.55,r.shrug=-.5;let s=t.leg[e];s.foot.set(n*a.rest.upperLegL.x,c,i),s.rot.copy(W(-64)),s.knee.set(0,1,.3),s.toes=0}let l=J(0,n-a.trunk);for(let r=0;r<5;r++)l.z=i-Math.sqrt(Math.max(0,Tg(a)**2-(l.y-c)**2)),Nf(a,s,l,t.hips),e.solve(t),l.y+=n-(e.pos.upperArmL.y+e.pos.upperArmR.y)/2}var m_=e=>kg(`bench:${e.body.id}`,()=>{let t=e.body,n=mf(),r=d_(t)+X(t),i={top:-7,low:-2},a=(t,r,i)=>a=>(p_(e,n,a,r,i),e.pos.upperArmL.distanceTo(n.arm.L.hand)-t),o=Math.hypot(t.upperArm,t.lowerArm),s=.95*t.scale,c=0;for(let l=0;l<4;l++)c=Dg(a(o,i.low,s),r+.15*t.scale,r+Eg(t)),p_(e,n,c,i.low,s),s+=.15*t.scale-e.pos.upperLegL.z;return{ankleZ:s,low:c,top:Dg(a(Eg(t)*.997,i.top,s),c,r+Eg(t)*1.02),leans:i}}),h_=[Bg,Vg,Ug,{id:`bench-dip`,revision:1,kind:`reps`,period:3,camera:`side`,azimuth:68,elevation:6,stage:`square`,props:e=>[{kind:`box`,width:1.1*e.scale,height:d_(e),depth:.4*e.scale,z:-.2*e.scale}],planted:[`handL`,`handR`,`footL`,`footR`],beat:.97,detail:{delt_lat:.15,delt_ant:.55,pec_upper:.3},standard:`Hips stay close to the bench; elbows point straight back and bend to a right angle, no deeper; shoulders stay down, not rolled forward; full lockout at the top; heels planted.`,effort:e=>.3+.7*Q(e,.42,.06),pose(e,t,n){let r=Q(e,.42,.06),i=m_(t);p_(t,n,$(i.top,i.low,r),$(i.leans.top,i.leans.low,r),i.ankleZ)}},l_,Qg],g_={id:`squat`,revision:1,stage:`square`,planted:[`footL`,`footR`],kind:`reps`,period:3.2,camera:`three-quarter`,azimuth:52,elevation:5,beat:.97,standard:`Heels stay down; hip crease below the top of the knee; knees over the toes, not caving in; back keeps its shape; full stand at the top.`,effort:e=>.3+.7*Q(e,.44,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.44,.06),o=.19*i,s=r.upperLeg+r.lowerLeg,c=r.ankle+Math.sqrt((s*.9992)**2-(o-r.rest.upperLegL.x)**2),l=J($(.005,-.245,Z(a))*i,$(c,r.ankle+r.lowerLeg*.84,a));n.pelvis.copy(W($(0,39,a))),n.chest.copy(W($(-1,35,a))),n.head.copy(W($(1,12,a))),Nf(r,n.pelvis,l,n.hips);let u=n.chest;for(let[e,t]of K){let i=n.leg[e],s=new L(t*.3,0,1).normalize();i.foot.set(t*o,r.ankle,0),i.rot.copy(cf(s,new L(0,1,0))),i.knee.copy(s),i.toes=0;let c=n.arm[e],l=r.rest[`upperArm${e}`].clone().sub(r.rest.hips).applyQuaternion(u).add(n.hips),d=new L(t*$(.16,.06,a),$(-1,.04,a),$(.05,1,a)).normalize();c.hand.copy(l).addScaledVector(d,(r.upperArm+r.lowerArm)*$(.985,.96,a)),c.elbow.set(t*.6,$(0,-1,a),$(-1,-.2,a)),c.rot.copy(G(e,d.clone().add(new L(0,0,.12)).normalize(),new L(-t,$(0,-.5,a),-.2).normalize())),c.grip=.15,c.shrug=-.2}}},__={id:`split-squat`,revision:1,stage:`square`,planted:[`footL`,`toesR`],kind:`reps`,period:3.2,camera:`side`,azimuth:62,elevation:5,beat:.97,detail:{"quads.R":.6,"glutes.R":.45,"glute_med.L":.75,"hamstrings.R":.3,"adductors.R":.3,"hip_flexors.R":.3},standard:`Trunk upright; front heel down and front knee over the foot; back knee to just above the floor; straight up and down, no forward lunge of the trunk.`,effort:e=>.3+.7*Q(e,.44,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.44,.06),o=r.rest.upperLegL.x,s=J(r.upperLeg*.98,r.ankle,o+.01*i),c=J(-(r.lowerLeg+.02*i),.014*i,-o-.01*i),l=r.ankle+Math.sqrt(((r.upperLeg+r.lowerLeg)*.975)**2-s.z**2),u=r.ankle+r.lowerLeg*.99,d=J($(.02,0,a)*i,$(l,u,a));n.pelvis.copy(W($(2,5,a))),n.chest.copy(W($(1,5,a))),n.head.copy(W(2)),Nf(r,n.pelvis,d,n.hips),n.leg.L.foot.copy(s),n.leg.L.rot.copy(cf(new L(0,0,1),new L(0,1,0))),n.leg.L.knee.set(.05,0,1),n.leg.L.toes=0;let f=($(52,74,a)-Math.atan2(r.ball.y,r.ball.z)*(180/Math.PI))*(Math.PI/180),p=r.ball.length();Pf(r,J(c.z-p*Math.cos(f),c.y+p*Math.sin(f),c.x),c,n.leg.R),n.leg.R.knee.set(-.05,-.55,1);for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*(o+.085*i),d.y+.085*i,d.z+.045*i),r.elbow.set(t*1,.1,-.75),r.rot.copy(G(e,new L(-t*.45,-.6,.66).normalize(),new L(-t,.15,-.3).normalize())),r.grip=.35,r.shrug=0}}},v_=Math.PI/180,y_=new L(0,1,0),b_=new L(0,0,1),x_=e=>[{kind:`bar`,...Wf(e)}],S_=e=>(e.upperArm+e.lowerArm)*.9985,C_={forearm_flex:.5,forearm_ext:.3},w_=e=>({u:Math.max(0,(e-.08)/.92),active:Math.min(1,e/.08)});function T_(e,t,n,r){for(let i=0;i<4;i++)e.solve(t),t.hips.add(r.clone().sub(e.pos[n]));e.solve(t)}var E_=(e,t,n)=>n.clone().sub(e.pos[`lowerArm${t}`]);function D_(e,t,n,r,i,a,o,s,c=20){let l=a.clone().normalize(),u=l.angleTo(s.clone().normalize())/v_,d=u-c*Math.tanh(u/c),f=new I;u>.001&&f.slerp(new I().setFromUnitVectors(l,s.clone().normalize()),d/u),Vf(e,t,n,r,i,l.applyQuaternion(f),o.clone().normalize().applyQuaternion(f))}function O_(e,t,n){let r=e=>Math.sin(e*v_);return(r($(t,n,e))-r(t))/(r(n)-r(t))}function k_(e,t,n,r,i=46,a){let o=e.body,s=t.leg[n],c=e.pos[`upperLeg${n}`],l=(o.upperLeg+o.lowerLeg)*.999,u=a===void 0?0:a-c.x,d=Math.sqrt(Math.max(0,l**2-u**2));s.foot.set(c.x+u,c.y-Math.cos(r*v_)*d,c.z+Math.sin(r*v_)*d),s.knee.set(0,Math.sin(r*v_),Math.cos(r*v_)),s.rot.copy(W(-r+i)),s.toes=i>20?-18:0}var A_={top:30,surface:()=>0,toes:62},j_=.37;function M_(e,t,n,r,i){let a=e.body,o=Ig(a,A_),s=a.rest.upperArmL.x+j_*a.scale;Lg(e,t,A_,n,i);let c=Qd(-r);t.hips.applyQuaternion(c),t.pelvis.premultiply(c),t.chest.premultiply(c),t.head.premultiply(c);let l=e=>new L(e*s,o.height,o.z??0);for(let[e,n]of K){let r=t.leg[e];r.foot.applyQuaternion(c),r.rot.premultiply(c),r.knee.applyQuaternion(c),t.arm[e].elbow.applyQuaternion(c),Vf(a,t.arm[e],e,l(n),o.radius,y_,b_)}t.arm.R.shrug=$(.3,0,i),e.solve(t);for(let[n,r]of K)D_(a,t.arm[n],n,l(r),o.radius,y_,b_,E_(e,n,l(r)));e.solve(t)}var N_=(e,t)=>e.pos.upperArmR.distanceTo(t.arm.R.hand)-S_(e.body),P_=24,F_=e=>kg(`pulls:archer-row:${e.body.id}`,()=>{let t=mf(),n=(n,r)=>Dg(i=>(M_(e,t,i,n,r),N_(e,t)),A_.top-48,A_.top+8,20),r=Dg(e=>n(e,1)-A_.top,0,26,16),i=e=>r*O_(e,36,72);return{turn:i,angles:Array.from({length:25},(e,t)=>n(i(t/P_),t/P_))}});function I_(e,t,n){let r=F_(e),i=r.turn(n),a=Math.min(23,Math.floor(n*P_)),o=n*P_-a,s=r=>(M_(e,t,r,i,n),N_(e,t)),c=$(r.angles[a],r.angles[a+1],o)-.3,l=s(c),u=c+.3,d=s(u);for(let e=0;e<4&&Math.abs(d)>1e-6&&d!==l;e++){let e=u-d*(u-c)/(d-l);c=u,l=d,u=e,d=s(u)}}var L_={id:`archer-row`,revision:1,kind:`reps`,period:3.6,camera:`three-quarter`,azimuth:32,elevation:22,stage:`low`,props:e=>[{kind:`bar`,...Ig(e,A_)}],beat:.47,detail:{delt_post:.7,"lats.R":.5,"mid_back.R":.5,"rear_cuff.R":.4,"biceps.R":.12,"delt_post.R":.3},standard:`Wide grip, body straight from heels to head; the chest is rowed to the working hand while the assisting arm stays straight the whole way; hips and shoulders stay level, not rolled towards the working side; both arms straight at the bottom.`,effort:e=>.3+.7*Q(e,.4,.1),pose(e,t,n){I_(t,n,Q(e,.4,.1))}},R_=[21,25],z_={id:`band-pullup`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:3.6,camera:`three-quarter`,azimuth:42,elevation:2,beat:.5,props:e=>[...x_(e),{kind:`band`,x:0,height:Wf(e).height,z:Wf(e).radius,to:`toesR`}],detail:{...C_,rear_cuff:.6},standard:`A full pull-up in the band: from a dead hang with straight arms, shoulders set first, to the chin over the bar, and lowered all the way under control. The banded leg stays straight and still; no bounce out of the band at the bottom.`,effort:e=>.2+.65*Q(e,.4,.1),pose(e,t,n){let{u:r,active:i}=w_(Q(e,.4,.1));Gf(t,n,r,i),k_(t,n,`L`,$(5,9,r)),k_(t,n,`R`,$(R_[0],R_[1],r),8,0)}},B_=.365;function V_(e,t,n,r,i,a){let o=e.body,s=o.scale,c=Wf(o),l=o.rest.upperArmL.x+B_*s,u=e=>new L(e*l,c.height,0);for(let[e,n]of K)Vf(o,t.arm[e],e,u(n),c.radius,y_,b_);let d=-8*n;t.chest.copy($d(d).multiply(W($(1,-13,n)))),t.pelvis.copy($d(d*.5).multiply(W($(5,0,n)))),t.head.copy(W($(-4,-16,Z(n)))),t.arm.L.elbow.set(1,$(-.5,-.9,n),$(.5,-.15,n)),t.arm.L.shrug=$(1-1.2*r,-.9,n),t.arm.R.elbow.set(-1,-.5,.5),t.arm.R.shrug=$(1-1.2*r,-.5,n);let f=new L(i,a,-(c.radius+.012*s)+$(.004,-.08,n)*s-Math.sin(n*Math.PI)*.02*s);t.hips.set(i,a-o.trunk,f.z),e.solve(t);for(let[n,r]of K)D_(o,t.arm[n],n,u(r),c.radius,y_,b_,E_(e,n,u(r)));Y(e,t,f)}function H_(e,t,n,r,i){let a=e.body,o=S_(a),s=Math.min(.99*o,.33499999999999996*a.scale+i),c=Wf(a).height-.06*a.scale-Math.sqrt(o**2-s**2);for(let a=0;a<6;a++){V_(e,t,n,r,i,c);let a=e.pos.upperArmR,s=t.arm.R.hand,l=s.y-a.y,u=a.distanceToSquared(s)-l**2,d=l-Math.sqrt(Math.max(0,o**2-u));if(Math.abs(d)<1e-5)break;c+=d}}var U_=e=>kg(`pulls:archer:${e.body.id}`,()=>{let t=e.body,n=mf(),r=S_(t),i=Wf(t).height+Wf(t).radius*.35-t.knuckle-.022*t.scale,a=.2*t.scale;for(let t=0;t<12;t++){V_(e,n,1,1,a,i);let t=e.pos.upperArmR,o=n.arm.R.hand,s=t.x-o.x,c=t.distanceToSquared(o)-s**2;a+=Math.sqrt(Math.max(0,r**2-c))-s}return a}),W_={id:`archer-pullup`,revision:1,stage:`tall`,kind:`reps`,period:4.2,camera:`back`,azimuth:168,elevation:2,beat:.5,props:x_,detail:{...C_,rear_cuff:.6,"lats.R":.45,"biceps.R":.1,"mid_back.R":.3,"rear_cuff.R":.3},standard:`Wide grip, from a dead hang in the middle with both arms straight; pulled across to the working hand until the chin is over the bar beside it, the assisting arm straight along the bar; the body does not twist; lowered under control back to the middle.`,effort:e=>.3+.7*Q(e,.42,.1),pose(e,t,n){let{u:r,active:i}=w_(Q(e,.42,.1));H_(t,n,r,i,U_(t)*O_(r,37,80)),zf(t,n,$(9,14,r),46)}},G_=e=>({...Wf(e),height:Wf(e).height+.1*e.scale}),K_=e=>[{kind:`bar`,...G_(e)}],q_=e=>new L(.1*e.scale,G_(e).height,0);function J_(e,t,n){let r=e.body,i=r.scale,a=n.u;Vf(r,t.arm.L,`L`,q_(r),G_(r).radius,y_,b_);let o=t.arm.L.hand,s=$(n.turn[0],n.turn[1],a),c=$(n.tilt[0],n.tilt[1],a),[l,u]=[n.lean??[1,-10],n.look??[-4,-14]];t.chest.copy(Qd(s).multiply($d(c)).multiply(W($(l[0],l[1],a)))),t.pelvis.copy(Qd(s*.85).multiply($d(c*.55)).multiply(W($(5,0,a)))),t.head.copy(Qd(s).multiply($d(c*.3)).multiply(W($(u[0],u[1],Z(a))))),t.arm.L.elbow.copy(new L(.45,-1,$(.5,.25,a)).applyQuaternion(Qd(s))),t.arm.L.shrug=$(1-1.2*n.active,-.9,a);let[d,f,p]=n.top,m=new L(o.x,o.y-S_(r),o.z+.004*i).lerp(new L(o.x+p*i,o.y-d*i,o.z-f*i),a);m.z-=Math.sin(a*Math.PI)*(n.arc??.03)*i,t.hips.set(m.x-r.rest.upperArmL.x,m.y-r.trunk,m.z),T_(e,t,`upperArmL`,m)}function Y_(e,t,n){let r=e.body,i=r.scale,a=t.arm.R,o=Qd(n);a.elbow.copy(new L(-1,0,-.6).applyQuaternion(o)),a.rot.copy(G(`R`,new L(-.12,-1,.15).normalize().applyQuaternion(o),new L(1,0,.1).normalize().applyQuaternion(o))),a.grip=.3,a.shrug=-.2;let s=new L(-.07,-.545,.07).setLength((r.upperArm+r.lowerArm)*.98).applyQuaternion(o);a.hand.copy(e.pos.upperChest).add(new L(-r.rest.upperArmL.x,.14*i,0).applyQuaternion(t.chest)).add(s);for(let n=0;n<3;n++)e.solve(t),a.hand.copy(e.pos.upperArmR).add(s);e.solve(t)}var X_=[6,32],Z_={id:`one-arm-pullup`,revision:1,stage:`tall`,planted:[`handL`],kind:`reps`,period:5.2,camera:`back`,azimuth:158,elevation:2,beat:.5,props:K_,detail:{"lats.R":.12,"biceps.R":.04,"forearm_flex.R":.04,"forearm_ext.R":.04,"mid_back.R":.12,"rear_cuff.R":.1},standard:`One hand on the bar and nothing else: from a dead hang with the arm straight, the shoulder set before the elbow bends, to the chin over the bar; the body turns only slightly towards the working arm and does not swing or kick; lowered to a straight arm.`,effort:e=>.4+.6*Q(e,.44,.08),pose(e,t,n){let{u:r,active:i}=w_(Q(e,.44,.08));J_(t,n,{u:r,active:i,turn:X_,tilt:[9,11],top:[-.02,.172,.03]}),Y_(t,n,$(X_[0],X_[1],r)),zf(t,n,$(8,13,r),46)}},Q_={drop:.34,beside:.09,ahead:.12},$_=e=>q_(e).add(new L(-Q_.beside,-Q_.drop,Q_.ahead).multiplyScalar(e.scale)),ev={id:`assisted-oap`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:4.6,camera:`three-quarter`,azimuth:28,elevation:2,beat:.5,props:e=>[...K_(e),{kind:`band`,x:q_(e).x-Q_.beside*e.scale,height:G_(e).height,z:G_(e).radius,to:`fingers1R`}],detail:{"lats.R":.4,"biceps.R":.3,"forearm_flex.R":.3,"forearm_ext.R":.25,"mid_back.R":.15,"rear_cuff.R":.12},standard:`The working hand on the bar, the other holding the band at least a forearm's length below it and never climbing; from a straight arm with the shoulder set to the chin over the bar; the chest stays facing the bar; lowered to a straight arm.`,effort:e=>.35+.65*Q(e,.42,.1),pose(e,t,n){let r=t.body,{u:i,active:a}=w_(Q(e,.42,.1)),o=n.arm.R;Vf(r,o,`R`,$_(r),.012*r.scale,new L(.72,.68,.1),new L(.1,0,-1)),o.elbow.set(-1,$(-.2,-.8,i),$(.5,-.1,i)),o.shrug=$(.4,-.6,i),J_(t,n,{u:i,active:.5+.5*a,turn:[0,12],tilt:[6,8],top:[.01,.16,-.03]}),zf(t,n,$(9,14,i),46)}},tv=.1,nv=.27,rv=.32,iv=.64,av=e=>e<tv?0:e<nv?Z((e-tv)/.17)**.6:e<rv?1:e<iv?1-Z((e-rv)/.32):0,ov=e=>e<.03?0:e<tv?Z((e-.03)/.07):e<iv?1:1-Z(Math.min(1,(e-iv)/.12)),sv=[z_,L_,{id:`explosive-pullup`,revision:1,stage:`tall`,kind:`reps`,period:3.6,camera:`side`,azimuth:62,elevation:3,beat:nv,props:x_,detail:{...C_,rear_cuff:.7},standard:`From a still dead hang; pulled fast and high enough that the bar reaches the lower chest, the body hollow and leaning back round the bar; the hands stay on the bar; lowered under control to straight arms and reset before the next repetition.`,effort:e=>e<tv?$(.2,1,ov(e)):e<nv?1:e<rv?$(1,.55,Z((e-nv)/.04999999999999999)):$(.2,.55,ov(e)),pose(e,t,n){let r=t.body,i=r.scale,a=Wf(r),o=r.rest.upperArmL.x+.125*i,s=av(e),c=ov(e);n.chest.copy(W($(1,-22,s))),n.pelvis.copy(W($(5,-16,s))),n.head.copy(W($(-4,-20,Z(s))));for(let[e,t]of K)yp(r,n,e,t,o,.34*s),n.arm[e].elbow.set(t*$(1,.4,s),$(-.5,-.3,s),$(.5,-1,s)),n.arm[e].shrug=$(1-1.2*c,-.9,s);let l=e=>{let t=new L(0,a.height-(r.knuckle-a.radius*.35)-Math.sqrt(Math.max(0,S_(r)**2-e**2)),-.025*i),n=new L(0,a.height+.17*i,-.2*i);return t.lerp(n,s).add(new L(0,0,-Math.sin(s*Math.PI)*.035*i))},u=l(o-r.rest.upperArmL.x);n.hips.set(0,u.y-r.trunk,u.z),Y(t,n,u),Y(t,n,l(Math.hypot(n.arm.L.hand.x-t.pos.upperArmL.x,n.arm.L.hand.z-t.pos.upperArmL.z)));for(let[e]of K)k_(t,n,e,$(9,24,s),46)}},W_,ev,Z_],cv=Math.PI/180,lv=e=>[{kind:`bar`,...Wf(e)}],uv=new L(0,0,1),dv=e=>new L(0,-Math.cos(e*cv),Math.sin(e*cv)),fv=e=>new L(0,Math.sin(e*cv),Math.cos(e*cv));function pv(e,t,n){let r=e.body,i=r.scale,a=Wf(r),o=r.rest.upperArmL.x+(n.wide??.1)*i,s=(n.roll??0)*cv;t.chest.copy(W(n.chest)),t.pelvis.copy(W(n.pelvis)),n.turn&&t.pelvis.premultiply(new I().setFromAxisAngle(uv,n.turn*cv)),t.head.copy(W(n.head));let c=new L(0,-Math.sin(n.arm*cv),Math.cos(n.arm*cv)).multiplyScalar(n.elbow??0);for(let[e,i]of K){let l=t.arm[e];Vf(r,l,e,new L(i*o,a.height,0),a.radius,new L(0,Math.cos(s),Math.sin(s)),new L(0,-Math.sin(s),Math.cos(s))),l.elbow.set(i,0,0).add(c),l.shrug=n.shrug??-.7}let l=t.arm.L.hand,u=(r.upperArm+r.lowerArm)*.9985,d=e=>{let t=Math.sqrt(Math.max(0,u**2-e**2));return new L(0,l.y-t*Math.cos(n.arm*cv),l.z-t*Math.sin(n.arm*cv))},f=d(o-r.rest.upperArmL.x);t.hips.copy(f).addScaledVector(new L(0,-1,0).applyQuaternion(t.chest),r.trunk),Y(e,t,f),Y(e,t,d(Math.abs(l.x-e.pos.upperArmL.x)))}function mv(e,t,n,r,i=0,a=46){let o=e.body,s=r-n,c=s-i;for(let[n]of K){let r=t.leg[n],l=e.pos[`upperLeg${n}`];i<1?r.foot.copy(l).addScaledVector(dv(s),(o.upperLeg+o.lowerLeg)*.999):r.foot.copy(l).addScaledVector(dv(s),o.upperLeg).addScaledVector(dv(c),o.lowerLeg),r.knee.copy(fv(s)),r.rot.copy(W(-c+a)),r.toes=-18}}var hv=(e,t)=>e.pos[`${t}L`].clone().add(e.pos[`${t}R`]).multiplyScalar(.5),gv=new Map;function _v(e,t,n,r){let i=`${n} ${e.body.id}`,a=gv.get(i);if(a===void 0){a=0;for(let n=0;n<4;n++){r(a),e.solve(t);let n=hv(e,`upperArm`),i=hv(e,`upperLeg`);a+=Math.atan2(i.y-n.y,Math.abs(i.z-n.z))/cv*(i.z>n.z?1:-1)}gv.set(i,a)}return a}var vv=e=>.7*Math.sin(e*Math.PI*2)+.3*Math.sin(e*Math.PI*6+1);function yv(e,t,n,r,i,a){let o=(i,a=i)=>{pv(e,t,{arm:n,chest:-90+i,pelvis:-90+i,head:-76+i,roll:n*.55,shrug:-.8,elbow:-.3}),zf(e,t,a,48,r)},s=_v(e,t,a,o);o(s+i,s)}var bv={id:`straddle-fl`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`three-quarter`,azimuth:36,elevation:16,props:lv,standard:`Arms locked; shoulders, hips and feet in one level line with the hips fully open, no pike; legs straight and opened wide, toes pointed.`,effort:e=>.86+.1*vv(e),pose(e,t,n){yv(t,n,37,42,vv(e)*.8,`straddle-fl`)}},xv={id:`front-lever`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:114,elevation:3,props:lv,standard:`Arms locked; shoulders, hips and ankles in one straight, level line, no sag and no pike; legs together, toes pointed; shoulders pulled down.`,effort:e=>.9+.1*vv(e),pose(e,t,n){yv(t,n,42,0,vv(e)*.8,`front-lever`)}},Sv=1.67,Cv={delt_lat:.3},wv={id:`tuck-back-lever`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:62,elevation:3,props:lv,detail:Cv,standard:`Face down under the bar on locked arms, hands behind the back; the back level, hips as high as the shoulders; knees tucked under the chest.`,effort:e=>.72+.1*vv(e),pose(e,t,n){let r=e=>{pv(t,n,{arm:-21,chest:94+e,pelvis:84+e,head:78+e,roll:-12,shrug:-.5,elbow:Sv}),mv(t,n,84+e,132,142,40)};r(_v(t,n,`tuck-back-lever`,r)+vv(e))}},Tv={id:`back-lever`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:5,camera:`side`,azimuth:66,elevation:3,props:lv,detail:Cv,standard:`Face down under the bar on locked arms; shoulders, hips and ankles in one straight, level line, with no arch to hold the legs up; legs together, toes pointed.`,effort:e=>.86+.1*vv(e),pose(e,t,n){let r=(e,r=e)=>{pv(t,n,{arm:-42,chest:90+e,pelvis:90+e,head:78+e,roll:-24,shrug:-.5,elbow:Sv}),mv(t,n,90+e,r,0,48)},i=_v(t,n,`back-lever`,r);r(i+vv(e)*.8,i)}},Ev={id:`german-hang`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`hold`,period:6,camera:`side`,azimuth:64,elevation:3,props:lv,detail:Cv,standard:`Hanging on locked arms that are behind the body, shoulders opened as far as they allow and still active; hips sunk below the bar; legs straight and together, feet clear of the floor.`,effort:e=>.5+.08*Math.sin(e*Math.PI*2),pose(e,t,n){let r=.5-.5*Math.cos(e*Math.PI*2),i=54-4*r;pv(t,n,{arm:-24+1.5*r,chest:i,pelvis:i-5,head:i-22,roll:-14,shrug:-.3-.2*r,elbow:Sv}),mv(t,n,i-5,30+2*r,0,50)}};function Dv(e,t){let n=e.length,r=0;for(;r<n-2&&t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=a[0]-i[0],s=Math.min(1,Math.max(0,(t-i[0])/o)),c=(t,r)=>t<=0||t>=n-1?0:(e[t+1][r]-e[t-1][r])/(e[t+1][0]-e[t-1][0]),l=s*s,u=l*s;return i.map((e,t)=>(2*u-3*l+1)*i[t]+(u-2*l+s)*o*c(r,t)+(3*l-2*u)*a[t]+(u-l)*o*c(r+1,t))}var Ov=[[0,0,1,5,14,0,46,-5,-.1,.5],[.12,5,-8,-30,96,112,40,4,-.5,.4],[.3,19,-76,-100,152,150,-6,14,-.8,0],[.46,10,-140,-160,160,156,-24,12,-1,0],[.62,-6,-205,-223,160,156,-20,8,-1,.3],[.74,-18,-252,-274,140,150,20,-4,-.7,1.2],[.87,-23,-285,-298,86,96,40,-14,-.4,Sv],[1,-24,-306,-311,30,0,50,-22,-.3,Sv]];function kv(e,t,n){let[,r,i,a,o,s,c,l,u,d]=Dv(Ov,n);pv(e,t,{arm:r,chest:i,pelvis:a,head:i+l,shrug:u,elbow:d}),mv(e,t,a,o,Math.max(0,s),c)}function Av(e,t=.22){let n=1/(1-t);return e<=0?0:e>=1?1:e<t?n*e*e/(2*t):e>1-t?1-n*(1-e)*(1-e)/(2*t):n*(e-t/2)}var jv=e=>e<.03?0:e<.44?Av((e-.03)/.41):e<.55?1:e<.96?1-Av((e-.55)/.41):0,Mv={id:`skin-the-cat`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:11,camera:`side`,azimuth:66,elevation:3,beat:.96,props:lv,detail:Cv,shift:e=>{let t=Math.min(1,Math.max(0,(jv(e)-.55)/.3));return{lats:1-.5*t,delt_ant:.45+.55*t}},standard:`From a hang, tucked tight; the legs pass between the arms and under the bar; lowered under control into the German hang, hips below the bar and feet off the floor; back the same way to the hang; arms straight throughout.`,effort:e=>{let t=jv(e);return $(.35,.6,t)+.35*Math.sin(t*Math.PI)},pose(e,t,n){kv(t,n,jv(e))}},Nv=62,Pv=.15,Fv=new Map;function Iv(e,t){let n=e.body,r=Fv.get(n.id);if(r!==void 0)return r;let i=Wf(n),a=(n.upperLeg+n.lowerLeg)*.999+.05*n.scale,o=new L(0,i.height,Pv*n.scale),s=n=>(Lv(e,t,n,0),hv(e,`upperLeg`).distanceTo(o)-a),c=-50,l=s(c),u=-65,d=s(u);for(let e=0;e<14&&Math.abs(d)>1e-4&&d!==l;e++){let e=Math.max(-95,Math.min(-20,u-d*(u-c)/(d-l)));c=u,l=d,u=e,d=s(u)}return Fv.set(n.id,u),u}function Lv(e,t,n,r){pv(e,t,{arm:18,chest:n,pelvis:n-38,head:n+16,roll:8,shrug:-.9,elbow:-.3,turn:r*.85})}var Rv=[Ev,Mv,wv,{id:`windshield-wipers`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:5,camera:`front`,azimuth:24,elevation:6,beat:.75,props:lv,standard:`Arms straight, hips held high with the feet up at the bar; legs straight and together; they turn from the waist well past 45° to each side and are stopped there, not dropped; the hips do not sink and the shoulders stay square.`,effort:e=>.62+.33*Math.abs(Math.sin(e*Math.PI*2)),pose(e,t,n){let r=t.body,i=Nv*Math.sin(Math.PI/2*Math.sin(e*Math.PI*2));Lv(t,n,Iv(t,n),i);let a=Wf(r),o=hv(t,`upperLeg`),s=new I().setFromAxisAngle(uv,i*cv),c=new L(0,a.height-o.y,Pv*r.scale-o.z).normalize(),l=Math.atan2(c.z,-c.y)/cv,u=c.applyQuaternion(s);for(let[e]of K){let i=n.leg[e];i.foot.copy(t.pos[`upperLeg${e}`]).addScaledVector(u,(r.upperLeg+r.lowerLeg)*.999),i.knee.copy(fv(l)).applyQuaternion(s),i.rot.copy(s).multiply(W(-l+48)),i.toes=-18}}},Tv,bv,xv],zv=new Map;function Bv(e,t,n){let r=`${t}:${e.body.id}`;return zv.has(r)||zv.set(r,n()),zv.get(r)}var Vv=new Map,Hv=e=>Vv.get(e.id)??Vv.set(e.id,new uf(e.id)).get(e.id),Uv=e=>e.upperArm+e.lowerArm,Wv=.999,Gv=e=>e.pos.upperArmL.clone().add(e.pos.upperArmR).multiplyScalar(.5),Kv=e=>e.pos.upperLegL.clone().add(e.pos.upperLegR).multiplyScalar(.5),qv=e=>Math.sin(e*Math.PI*2),Jv=e=>Q(e,.42,.06),Yv=e=>J(Math.cos(e*q),Math.sin(e*q));function Xv(e){let t=new L,n=0,r=(e,r,i,a)=>{t.addScaledVector(e.clone().lerp(r,i),a),n+=a},i=t=>e(`${t}L`).clone().add(e(`${t}R`)).multiplyScalar(.5);r(i(`upperArm`),i(`upperLeg`),.47,.46),r(e(`neck`),e(`head`),1.5,.07);for(let[t]of K){let n=n=>e(`${n}${t}`);r(n(`upperArm`),n(`lowerArm`),.45,.031),r(n(`lowerArm`),n(`hand`),.65,.024),r(n(`upperLeg`),n(`lowerLeg`),.42,.125),r(n(`lowerLeg`),n(`foot`),.62,.052)}return t.multiplyScalar(1/n)}function Zv(e,t,n,r,i={}){let a=e.body,o=.014,s=a.ball.length(),c=i.wide??0,l=i.tuck??3,u=i.round??l*.6,d=Math.sqrt(((a.upperLeg+a.lowerLeg)*.998)**2-c**2),f=new L,p=n,m=0,h=d+a.trunk;for(let g=0;g<6;g++){let _=.2;for(let e=0;e<12;e++)_=Math.asin(Math.max(-.5,Math.min(.95,(p-o-s*Math.cos(_))/h)));let v=J(Math.cos(_),Math.sin(_)),y=J(-s*Math.sin(_),o+s*Math.cos(_)),b=90-_/q;t.pelvis.copy(W(b-l+m)),t.chest.copy(W(b+u+m));let x=y.clone().addScaledVector(v,d);Nf(a,t.pelvis,x,t.hips);for(let[e,n]of K){let r=n*(a.rest.upperLegL.x+c);Pf(a,y.clone().setX(r),J(0,o,r),t.leg[e]),t.leg[e].knee.set(0,-1,.2)}r(g?f:y.clone().addScaledVector(v,h)),e.solve(t);let S=Gv(e);i.by?f.copy(e.pos[`upperArm${i.by}`]):f.copy(S);let C=S.sub(x);m+=(Math.atan2(C.y,C.z)-_)/q,h=d+C.length(),p+=n-f.y}return f}function Qv(e,t,n=14){let r=Gv(e).y-Kv(e).y,i=Math.asin(Math.max(-1,Math.min(1,r/e.body.trunk)))/q;t.head.copy(W(90-i-n))}function $v(e,t,n,r,i,a=0,o=0){let s=e.body,c=t.leg[n],l=e.pos[`upperLeg${n}`],u=l.clone().addScaledVector(Yv(r).setX(n===`L`?-o:o).normalize(),s.upperLeg);c.foot.copy(u).addScaledVector(Yv(i),s.lowerLeg*.999),c.rot.copy(W(-90-i+a)),c.knee.copy(u).sub(l.clone().add(c.foot).multiplyScalar(.5)),c.toes=-12}var ey=e=>e.rest.upperArmL.x+.035*e.scale,ty=new L(.18,.45,-1),ny={top:{blade:.55,round:6},low:{blade:-.85,round:-3},tuck:3,look:9};function ry(e,t,n,r,i=.3){let a=e.body,o=.014,s=a.ball.length(),c=(a.upperLeg+a.lowerLeg)*.998,l=Uv(a)*Wv,u=$(ny.top.blade,ny.low.blade,r),d=$(ny.top.round,ny.low.round,r),f=i;for(let r=0;r<9;r++){let i=J(Math.cos(f),Math.sin(f)),p=J(-s*Math.sin(f),o+s*Math.cos(f)),m=90-f/q;t.pelvis.copy(W(m-ny.tuck)),t.chest.copy(W(m+d)),t.head.copy(W(m-ny.look)),Nf(a,t.pelvis,p.clone().addScaledVector(i,c),t.hips);for(let[e,n]of K){let r=n*a.rest.upperLegL.x;Pf(a,p.clone().setX(r),J(0,o,r),t.leg[e]),t.leg[e].knee.set(0,-1,.2),t.arm[e].protract=u}if(Bf(a,t,n,ey(a),ty,6),e.solve(t),r===8)break;f+=(l-e.pos.upperArmL.distanceTo(t.arm.L.hand))/((c+a.trunk)*Math.cos(f))}return f}function iy(e){return Bv(e,`scap-pushup`,()=>{let t=mf(),n=1.15*e.body.scale,r=.3;for(let i=0;i<4;i++)r=ry(e,t,n,0,r),n=Gv(e).z;return{hands:n,top:r}})}var ay={id:`scap-pushup`,revision:2,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:3.4,camera:`side`,azimuth:62,elevation:8,beat:.97,shift:e=>{let t=Jv(e);return{serratus:1-.4*t,traps:.6+.4*t}},standard:`A plank on locked arms: the elbows stay straight throughout and the body one line. The shoulder blades come together and the chest sinks clearly between the arms, a hand's width; then the floor is pushed away until the upper back is broad and round. The shoulders stay over the hands; hips and head go with the chest, they do not sag or nod.`,effort:e=>.4+.5*(1-Jv(e)),pose(e,t,n){let r=iy(t);ry(t,n,r.hands,Jv(e),r.top)}},oy={top:13,low:-12};function sy(e,t,n,r,i){let a=e.body,o=Uv(a)*Wv,s=r;for(let r=0;r<4;r++)Zv(e,t,s,()=>Bf(a,t,n,ey(a),ty,6),{tuck:4,round:i}),s+=o-e.pos.upperArmL.distanceTo(t.arm.L.hand);return Zv(e,t,s,()=>Bf(a,t,n,ey(a),ty,6),{tuck:4,round:i}),s}function cy(e){return Bv(e,`scap-pushup-1`,()=>{let t=e.body,n=mf(),r=X(t)+Uv(t)*Wv,i=Zv(e,n,r,e=>Bf(t,n,e.z,ey(t),ty,6),{tuck:4,round:oy.top}).z;for(let a=0;a<3;a++)r=sy(e,n,i,r,oy.top),i=Gv(e).z-.004*t.scale;return{hands:i,top:sy(e,n,i,r,oy.top)}})}var ly={id:`scap-pushup`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`reps`,period:2.8,camera:`side`,azimuth:68,elevation:7,beat:.97,shift:e=>{let t=Jv(e);return{serratus:1-.4*t,traps:.6+.4*t}},standard:`A plank on locked arms: the elbows stay straight throughout. The chest sinks between the shoulder blades and is pushed back up until the upper back is round; the hips stay level and the head does not nod.`,effort:e=>.4+.5*(1-Jv(e)),pose(e,t,n){let r=Jv(e),i=cy(t);sy(t,n,i.hands,i.top,$(oy.top,oy.low,r)),Qv(t,n,12-10*r)}},uy=1.6,dy=e=>e.rest.upperArmL.x*uy-e.rest.upperLegL.x;function fy(e,t,n){let r=e.scale,i=t.arm.L;i.hand.copy(n),i.rot.copy(G(`L`,new L(-.1,0,1).normalize(),new L(0,-1,0))),i.elbow.set(.2,.25,-1),i.grip=.04,i.shrug=0;let a=t.arm.R,o=(e,n,i)=>new L(e*r,n*r,i*r).applyQuaternion(t.pelvis);a.hand.copy(t.hips).add(o(-.075,.1,-.112)),a.rot.copy(G(`R`,o(1,.25,0).normalize(),o(0,0,-1).normalize())),a.elbow.copy(o(-1,-.2,-.5)),a.grip=.15,a.shrug=0}var py=(e,t,n,r)=>Zv(e,t,n,()=>fy(e.body,t,r),{wide:dy(e.body),tuck:3,by:`L`});function my(e,t){return Bv(e,t.key,()=>{let n=e.body,r=n.scale,i=mf(),a=t.surface(n),o=Uv(n)*.998,s=t.reach*q,c=new L(n.rest.upperArmL.x-.045*r,a+X(n),0),l=c.y+o*Math.cos(s);for(let t=0;t<4;t++){let t=py(e,i,l,c);c.x=t.x-.045*r;let n=Math.sqrt(o*o-(t.x-c.x)**2);l=c.y+n*Math.cos(s),c.z=t.z+n*Math.sin(s)}for(let t=0;t<4;t++){let t=py(e,i,l,c);l+=(o-t.distanceTo(c))*.9/Math.max(.35,Math.cos(s))}return{hand:c,top:l,low:c.y+t.depth*r,h:a}})}var hy=(e,t)=>({id:e.key,revision:1,planted:[`handL`,`toesL`,`toesR`],kind:`reps`,camera:`three-quarter`,beat:.97,detail:{delt_lat:.14,delt_ant:.55,"pec.R":.08,"pec_upper.R":.08,"triceps.R":0,"delt_ant.R":0,"delt_lat.R":0},effort:e=>.4+.6*Jv(e),pose(t,n,r){let i=Jv(t),a=my(n,e);py(n,r,$(a.top,a.low,i),a.hand),Qv(n,r,14-6*i)},...t}),gy={key:`assisted-oa-pushup`,surface:e=>e.rest.lowerLegL.y*.95,reach:12,depth:.185},_y={key:`one-arm-pushup`,surface:()=>0,reach:-8,depth:.176},vy=hy(gy,{stage:`low`,period:3.2,azimuth:52,elevation:10,props:e=>{let{hand:t,h:n}=my(Hv(e),gy);return[{kind:`box`,width:1.1*e.scale,height:n,depth:.46,z:t.z-.04*e.scale+.23}]},standard:`One hand on a surface at knee height, under its shoulder, the other off it; feet wider than the shoulders; shoulders and hips stay level and square, the body straight; the elbow stays close to the ribs; chest to the edge; the arm fully straight at the top.`}),yy=hy(_y,{stage:`low`,period:3.4,azimuth:52,elevation:12,standard:`One hand on the floor under its shoulder, the other on the back; feet wider than the shoulders and no wider than double; shoulders and hips stay level and square to the floor, the body straight; the elbow stays near the ribs; chest to within a fist of the floor; the arm fully straight at the top.`}),by=72,xy=30;function Sy(e,t,n,r,i){let a=e.body,o=Uv(a)*Wv,s=()=>{Bf(a,t,n,ey(a),ty,by);for(let[e]of K)t.arm[e].shrug=-.3,t.arm[e].grip=.1},c=r;for(let n=0;n<4;n++)Zv(e,t,c,s,{tuck:6,round:i}),c+=(o-e.pos.upperArmL.distanceTo(t.arm.L.hand))/Math.cos(xy*q);return Zv(e,t,c,s,{tuck:6,round:i}),c}function Cy(e){return Bv(e,`planche-lean`,()=>{let t=e.body,n=mf(),r=Uv(t)*Wv,i=0,a=X(t)+r*Math.cos(xy*q);for(let o=0;o<4;o++){a=Sy(e,n,i,a,9);let o=e.pos.upperArmL,s=Math.sqrt(r*r-(n.arm.L.hand.x-o.x)**2);i=Gv(e).z-s*Math.sin(xy*q),a=X(t)+s*Math.cos(xy*q)}return{hands:i,y:a}})}var wy={id:`planche-lean`,revision:1,stage:`low`,planted:[`handL`,`handR`,`toesL`,`toesR`],kind:`hold`,period:4.6,camera:`side`,azimuth:68,elevation:7,detail:{delt_lat:.3},standard:`Arms locked, elbow pits forward; the shoulders held clearly in front of the fingertips; shoulder blades pushed apart, the upper back round; the body one straight line on the toes, hips neither piked nor sagging.`,effort:()=>.75,pose(e,t,n){let r=Cy(t);Sy(t,n,r.hands,r.y,9+.8*qv(e)),Qv(t,n,10)}},Ty=(e,t)=>{let n=new L(0,1,0).applyQuaternion(e.rot[t]);return Math.atan2(n.z,n.y)/q},Ey=e=>({height:.2*e.scale,gap:2*(e.rest.upperArmL.x+.04*e.scale),length:.42*e.scale,radius:.016*e.scale,z:.02*e.scale}),Dy=.5;function Oy(e,t,n,r,i,a){let o=e.body,s=o.scale,c=0;if(n.on===`floor`)Bf(o,t,0,o.rest.upperArmL.x+.03*s,ty,by),c=.035*s;else{let e=Ey(o),n=W(r*Dy);for(let[r,i]of K){let a=t.arm[r];Vf(o,a,r,new L(i*e.gap/2,e.height,0),e.radius,new L(i*.3,-.954,0).applyQuaternion(n),new L(-i*.954,-.3,0).applyQuaternion(n),1),a.elbow.set(i*ty.x,ty.y,ty.z)}}for(let[e]of K)t.arm[e].shrug=-.4,n.on===`floor`&&(t.arm[e].grip=.14);t.chest.copy(W(n.chest+i)),t.pelvis.copy(W(n.pelvis+i)),t.head.copy(W(n.chest+i-n.look));let l=t.arm.L.hand,u=Uv(o)*Wv,d=e=>{let t=Math.sqrt(Math.max(1e-6,u*u-e*e));return J(l.z+t*Math.sin(r*q),l.y+t*Math.cos(r*q))},f=d(l.x-o.rest.upperArmL.x);return t.hips.set(0,f.y,f.z-o.trunk),Y(e,t,f),Y(e,t,d(l.x-e.pos.upperArmL.x)),n.legs(e,t,a),e.solve(t),c}function ky(e,t){return Bv(e,t.key,()=>{let n=e.body,r=mf(),i=30,a=0;for(let o=0;o<30;o++){let o=Oy(e,r,t,i,a,.5),s=Gv(e),c=Kv(e);a-=Math.asin(Math.max(-1,Math.min(1,(c.y-s.y)/s.distanceTo(c))))/q*.9;let l=Xv(t=>e.pos[t]).z-o;i-=l/(Uv(n)*Math.cos(i*q))/q*.8,i=Math.max(5,Math.min(70,i))}return{lean:i,tilt:a}})}var Ay=(e,t)=>({id:e.key,revision:1,stage:`low`,planted:[`handL`,`handR`],kind:`hold`,period:4.6,camera:`side`,...e.on===`parallettes`?{props:e=>[{kind:`rails`,...Ey(e)}]}:{},pose(t,n,r){let i=ky(n,e);Oy(n,r,e,i.lean+.35*qv(t),i.tilt,t)},...t}),jy={delt_lat:.3,pec:.4},My={key:`tuck-planche`,on:`parallettes`,chest:114,pelvis:62,look:26,legs(e,t,n){for(let[r]of K)$v(e,t,r,-33+.6*qv(n),-172,38,.085)}},Ny={key:`adv-tuck-planche`,on:`parallettes`,chest:93,pelvis:87,look:20,legs(e,t,n){for(let[r]of K)$v(e,t,r,-86+.5*qv(n),162,30)}},Py=e=>(t,n)=>zf(t,n,Ty(t,`hips`)-90,50,e),Fy={key:`straddle-planche`,on:`floor`,chest:95,pelvis:86,look:22,legs:Py(40)},Iy={key:`full-planche`,on:`floor`,chest:95,pelvis:86,look:22,legs:Py(0)},Ly=Ay(My,{stage:`square`,azimuth:64,elevation:6,detail:jy,effort:e=>.85+.05*Math.abs(qv(e)),standard:`Arms locked; feet off the floor; knees tucked to the chest and clear of the arms; the hips at the height of the shoulders; the upper back round; the shoulders in front of the hands so the weight is over them.`}),Ry=Ay(Ny,{stage:`square`,azimuth:64,elevation:6,detail:jy,effort:e=>.9+.05*Math.abs(qv(e)),standard:`Arms locked; the back flat and level, hips at the height of the shoulders; the hips opened to a right angle so the thighs are upright; knees and feet off the floor; the shoulders further in front of the hands than in the tuck.`}),zy=Ay(Fy,{camera:`three-quarter`,azimuth:42,elevation:22,detail:jy,effort:e=>.95+.05*Math.abs(qv(e)),standard:`Arms locked; shoulders, hips and feet at one height, the body level; hips fully open, not piked and not arched; legs straight and spread wide, toes pointed; nothing touches the floor but the hands.`}),By=Ay(Iy,{azimuth:66,elevation:6,detail:jy,effort:()=>1,standard:`Arms locked; one straight level line from shoulders through hips to toes, the hips neither above the shoulders nor sagging; legs straight and together, toes pointed; nothing touches the floor but the hands.`}),Vy=.014,Hy=e=>.104*e.scale,Uy=e=>1.36*e.scale,Wy=e=>e.rest.upperArmL.x+.075*e.scale,Gy=e=>({kind:`rings`,height:Uy(e)+Hy(e),top:2.9*e.scale,gap:Wy(e)*2,radius:Hy(e),z:0}),Ky={out:.45,down:-.893};function qy(e,t,n){let r=e.body,i=r.scale;for(let[e,i]of K){let a=t.arm[e];Vf(r,a,e,new L(i*Wy(r),Uy(r),0),Vy,new L(i*Ky.out,Ky.down,0),new L(i*Ky.down,-Ky.out,0),1),a.elbow.set(i*.12,.1,-1),a.shrug=$(-1,-.4,n)}let a=t.arm.L.hand;t.chest.copy(W($(5,26,n))),t.pelvis.copy(W($(3,19,n))),t.head.copy(W($(4,14,n)));let o=.025*i,s=new L(0,a.y+.2*i,.17*i),c=e=>new L(0,a.y+Math.sqrt(Math.max(0,(Uv(r)*Wv)**2-e**2-o**2)),o),l=e=>e.lerp(s,n),u=l(c(a.x-r.rest.upperArmL.x));t.hips.set(0,u.y-r.trunk,u.z),Y(e,t,u),Y(e,t,l(c(Math.abs(a.x-e.pos.upperArmL.x))))}var Jy=[ay,vy,yy,wy,Ly,Ry,zy,By,{id:`ring-dip`,revision:1,kind:`reps`,period:3.4,camera:`three-quarter`,azimuth:58,elevation:3,stage:`tall`,props:e=>[Gy(e)],planted:[`handL`,`handR`],beat:.97,detail:{delt_lat:.15,delt_ant:.6,pec_upper:.55},standard:`Starts and ends in support with the arms locked and the shoulders pressed down; the shoulders pass below the elbows at the bottom; the elbows track back and the rings stay close to the body, not flaring wide; the wrists straight over the rings; the legs do not swing.`,effort:e=>.35+.65*Jv(e),pose(e,t,n){let r=Jv(e);qy(t,n,r),zf(t,n,$(3,19,r)+$(8,13,r),46)}}],Yy=(e,t,n)=>Z(Math.min(1,Math.max(0,(e-t)/(n-t)))),Xy=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t))**2,Zy=e=>Math.sin(e*Math.PI*2),Qy=e=>1.1*Math.sin(e*Math.PI*2)+.45*Math.sin(e*Math.PI*6+1),$y=(e,t)=>e.clone().add(t).multiplyScalar(.5),eb=new Map,tb=new Map;function nb(e,t,n){let r=`${t}:${e.id}`;if(!eb.has(r)){let t=tb.get(e.id)??tb.set(e.id,new uf(e.id)).get(e.id);eb.set(r,n(t,mf()))}return eb.get(r)}function rb(e,t,n,r=8){let i=e(t),a=e(n);for(let o=0;o<r&&Math.abs(a)>2e-5&&a!==i;o++){let r=n-a*(n-t)/(a-i);t=n,i=a,n=r,a=e(n)}return n}var ib=e=>e.pos.head.clone().add(new L(0,e.body.height-e.body.rest.head.y,0).applyQuaternion(e.rot.head));function ab(e){let t=e.pos,n=new L,r=(e,t,r,i)=>n.addScaledVector(t.clone().lerp(r,i),e);r(.0694,t.neck,ib(e),.5),r(.1596,t.neck,t.chest,.55),r(.1633,t.chest,t.spine,.5),r(.1117,t.spine,$y(t.upperLegL,t.upperLegR),.6);for(let[e]of K)r(.0271,t[`upperArm${e}`],t[`lowerArm${e}`],.45),r(.0162,t[`lowerArm${e}`],t[`hand${e}`],.43),r(.0061,t[`hand${e}`],t[`fingers1${e}`],.7),r(.1416,t[`upperLeg${e}`],t[`lowerLeg${e}`],.41),r(.0433,t[`lowerLeg${e}`],t[`foot${e}`],.44),r(.0137,t[`foot${e}`],t[`toes${e}`],.5);return n}var ob=46;function sb(e,t,n){let r=e.body,i=r.upperArm+r.lowerArm;Bf(r,t,0,r.rest.upperArmL.x*1.02,new L(1,0,.6),4);for(let[e]of K)t.arm[e].shrug=1,t.arm[e].grip=n.grip??.12;t.chest.copy(W(180+n.chest)),t.pelvis.copy(W(180+n.chest-(n.round??-1.5))),t.head.copy(W(180-(n.look??ob)));let a=n.lean*q,o=J(Math.sin(a)*i,X(r)+Math.cos(a)*i*.9975);t.hips.set(0,o.y+r.trunk,o.z),Y(e,t,o)}var cb=e=>new L(0,-Math.cos(e*q),-Math.sin(e*q));function lb(e,t,n,r,i=50){let a=e.body;for(let[o,s]of K){let c=e.pos[`upperLeg${o}`],l=c.clone().addScaledVector(cb(n),a.upperLeg),u=t.leg[o];u.foot.copy(l).addScaledVector(cb(n+r),a.lowerLeg),u.foot.x=c.x-s*.02*a.scale,u.knee.copy(l).sub($y(c,u.foot)),u.rot.copy(W(n+r+i)),u.toes=-18}}var ub=e=>nb(e,`stacked`,(e,t)=>(im(e,t,{tilt:0,head:ob,point:52}),e.solve(t),ab(e).z)),db={forward:14,back:8,aside:.1},fb={id:`wrist-prep`,revision:1,stage:`low`,planted:[`handL`,`handR`,`lowerLegL`,`lowerLegR`,`footL`,`footR`],kind:`mobility`,period:9.6,camera:`side`,azimuth:58,elevation:9,beat:.14,standard:`On hands and knees, hands flat under the shoulders with the fingers forward; arms straight throughout; the shoulders rock slowly forward until they are over the fingers, back behind the wrists, then to each side; the hands do not move and the heel of the hand stays on the floor.`,effort:e=>.25+.5*Xy(e,0,.28)+.25*Xy(e,.28,.5)+.35*(Xy(e,.5,.75)+Xy(e,.75,1)),pose(e,t,n){let r=t.body,i=r.scale,a=db.forward*Xy(e,0,.28)-db.back*Xy(e,.28,.5),o=db.aside*i*(Xy(e,.5,.75)-Xy(e,.75,1)),s=(r.upperArm+r.lowerArm)*.998,c=r.upperLeg,l=J(0,.052*i),u=.046*i,d=X(r)+s-(l.y+c),f=Math.sqrt(r.trunk**2-d**2);Bf(r,n,f,r.rest.upperArmL.x,new L(.5,0,-1),4);for(let[e]of K)n.arm[e].shrug=.25,n.arm[e].grip=.02;let p=a*q,m=new L(o,X(r)+Math.sqrt(Math.max(0,(s*Math.cos(p))**2-o**2)),f+s*Math.sin(p)),h=e=>new L(o,l.y+Math.sqrt(c**2-e**2-o**2),e),g=h(rb(e=>h(e).distanceTo(m)-r.trunk,0,.02*i,6)),_=90-Math.asin((m.y-g.y)/r.trunk)/q;rb(e=>{n.pelvis.copy(W(_+e-2)),n.chest.copy(W(_+e+2)),n.head.copy(W(_+e-5));let i=new L(0,r.rest.upperLegL.y-r.rest.hips.y,r.rest.upperLegL.z-r.rest.hips.z).applyQuaternion(n.pelvis);return n.hips.copy(g).sub(i),t.solve(n),t.pos.upperArmL.distanceTo(n.arm.L.hand)-s},0,3,6);for(let[e,i]of K){let a=n.leg[e],o=i*r.rest.upperLegL.x;a.foot.set(o,u,-Math.sqrt(r.lowerLeg**2-(l.y-u)**2)),a.rot.copy(W(176)),a.knee.set(o,l.y,0).sub($y(t.pos[`upperLeg${e}`],a.foot)),a.toes=0}}},pb=e=>Yy(e,.08,.34)*(1-Yy(e,.72,.95)),mb={id:`heel-pulls`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:6.6,beat:.34,camera:`side`,azimuth:112,elevation:2,props:e=>[{kind:`wall`,z:cm(e).back}],detail:{delt_post:.3},standard:`Back to the wall, only the heels on it; the fingers press and the body comes off the wall as one straight line, arms locked, until wrists, shoulders, hips and ankles are stacked; no push from the feet and no bend at the hips; it returns to the wall softly.`,effort:e=>.5+.45*pb(e),shift:e=>({forearm_flex:.55+.45*pb(e),forearm_ext:.55+.45*pb(e)}),pose(e,t,n){let r=pb(e),i=r*(.8*Math.sin(e*Math.PI*6)+.3*Math.sin(e*Math.PI*14+1));im(t,n,{tilt:om.tilt*(1-r),drift:i,head:ob,point:om.point+12*r});let a=Math.max(Xy(e,.04,.3),.5*r);for(let[e]of K)n.arm[e].grip=.1+.16*a}},hb=e=>nb(e,`headstand`,(t,n)=>{let r=e.scale,i=J(.27*r,.33*r);for(let e=0;e<8;e++)gb(t,n,i,0,0),t.solve(n),i.y+=.012*r-ib(t).y,i.z-=(t.pos.lowerArmL.z+t.pos.lowerArmR.z)/2;return i});function gb(e,t,n,r,i){let a=e.body;Bf(a,t,0,a.rest.upperArmL.x+.015*a.scale,new L(.12,0,-1),2);for(let[e]of K)t.arm[e].shrug=.5+.2*i,t.arm[e].grip=.08+.05*i;t.head.copy(W(180)),t.chest.copy(W(177)),t.pelvis.copy(W(178.5-r)),t.hips.set(0,n.y+a.trunk,n.z),Y(e,t,n),zf(e,t,-r*.6,50)}var _b={id:`headstand`,revision:1,stage:`tall`,planted:[`handL`,`handR`,`head`],kind:`balance`,period:5,camera:`side`,azimuth:62,elevation:4,detail:{delt_post:.25},standard:`The crown of the head and both hands form an even triangle, the head ahead of the hands; elbows at a right angle over the wrists, not flared; hips over the shoulders and the legs straight and vertical, toes pointed; the weight sits between head and hands, not on the neck alone.`,effort:e=>.5+.12*Math.abs(Zy(e)),pose(e,t,n){gb(t,n,hb(t.body),.8*Math.sin(e*Math.PI*2)+.3*Math.sin(e*Math.PI*6+1),.5+.5*Zy(e))}},vb={chest:3,round:24,thigh:30,knee:146};function yb(e,t,n,r){sb(e,t,{lean:n,chest:vb.chest+r*.5,round:vb.round,look:52}),lb(e,t,vb.thigh-r*.6,vb.knee)}var bb=e=>nb(e,`tuck-hs`,(t,n)=>rb(r=>(yb(t,n,r,0),t.solve(n),ab(t).z-ub(e)),4,8)),xb={id:`tuck-hs`,revision:1,stage:`square`,planted:[`handL`,`handR`],kind:`balance`,period:5.2,camera:`side`,azimuth:68,elevation:3,detail:{delt_post:.3,forearm_flex:.6,forearm_ext:.5},standard:`Arms locked and shoulders pushed tall; knees drawn to the chest, thighs below horizontal, lower back slightly rounded; the shoulders lean in front of the wrists just far enough that the weight stays over the hands; hands still, eyes on the floor between them.`,effort:e=>.65+.2*Math.abs(Zy(e)),pose(e,t,n){let r=Qy(e);yb(t,n,bb(t.body)+r*.5,r);for(let[t]of K)n.arm[t].grip=.14-.05*Zy(e)}},Sb={spread:58,flex:4},Cb={id:`straddle-hs`,revision:1,stage:`square`,planted:[`handL`,`handR`],kind:`balance`,period:5.2,camera:`front`,azimuth:150,elevation:2,detail:{delt_post:.3,forearm_flex:.6,forearm_ext:.5},standard:`Arms locked, shoulders pushed tall; wrists, shoulders and hips on one vertical line, the hips not piking forward; legs straight and opened evenly, each more than 45° from vertical, toes pointed out to the sides; hands still.`,effort:e=>.55+.2*Math.abs(Zy(e)),pose(e,t,n){im(t,n,{tilt:0,drift:Qy(e),head:ob,point:50,spread:Sb.spread,flex:Sb.flex});for(let[t]of K)n.arm[t].grip=.12-.05*Zy(e)}},wb={stance:28,slant:22,round:20,lean:2,tiptoe:72,compress:62,wide:64,floor:8,air:28,palm:0},Tb=(e,t)=>ub(e)+wb.palm*e.scale*(1-Yy(t,.7,1));function Eb(e,t,n,r){sb(e,t,{lean:n.lean,chest:n.chest,round:n.round,look:$(8,ob,r)-n.chest*.82})}function Db(e,t,n,r){let i=Math.atan2(e.ball.y,e.ball.z)-n*q,a=e.ball.length();Pf(e,new L(t.x,t.y-a*Math.sin(i),t.z-a*Math.cos(i)),t,r),r.knee.set(0,0,1)}var Ob=e=>nb(e,`press-hs`,(t,n)=>{let r=(e.upperLeg+e.lowerLeg)*.999,i=()=>(t.solve(n),t.pos.upperLegL.clone()),a={lean:wb.lean,chest:-60,round:wb.round,flex:0,spread:0},o=new L(Math.sin(wb.stance*q),-Math.cos(wb.stance*q)*Math.cos(wb.slant*q),Math.cos(wb.stance*q)*Math.sin(wb.slant*q)),s=e.ankle-r*o.y;a.chest=rb(e=>(a.chest=e,Eb(t,n,a,0),i().y-s),-62,-55);let c=i().clone().addScaledVector(o,r).add(e.ball),l=t=>{let n=Math.atan2(e.ball.y,e.ball.z)-t*q;return new L(c.x,c.y-e.ball.length()*Math.sin(n),c.z-e.ball.length()*Math.cos(n))},u=(e,o)=>{let s={lean:$(wb.lean,o,e),chest:a.chest,round:$(wb.round,wb.compress,e),flex:0,spread:0},c=l(wb.tiptoe*Z(e));s.chest=rb(e=>(s.chest=e,Eb(t,n,s,0),i().distanceTo(c)-r),a.chest,a.chest+4);let u=c.sub(i()).normalize().applyQuaternion(n.pelvis.clone().invert());return s.spread=Math.asin(Math.min(1,u.x))/q,s.flex=Math.atan2(u.z,-u.y)/q,s},d=()=>(t.solve(n),ab(t).z),f=e=>{t.solve(n),zf(t,n,e.flex,50,e.spread)},p=rb(r=>{let i=u(1,r);return Eb(t,n,i,0),f(i),d()-Tb(e,0)},14,18),m=Array.from({length:wb.floor+1},(e,t)=>u(t/wb.floor,p)),h=m[wb.floor],g=e=>({lean:0,chest:$(h.chest,0,Yy(e,0,.6)),round:$(h.round,-1.5,Yy(e,.3,.95)),flex:$(h.flex,0,Yy(e,.08,.92)),spread:$($(h.spread,wb.wide,Yy(e,0,.45)),0,Yy(e,.55,1))}),_=p;return{ball:c,floor:m,air:Array.from({length:wb.air+1},(r,i)=>{let a=i/wb.air,o=g(a);return o.lean=i===wb.air?0:rb(r=>(o.lean=r,Eb(t,n,o,a),f(o),d()-Tb(e,a)),_,_-1),_=o.lean,o})}}),kb=(e,t)=>{let n=Math.min(e.length-1-1e-9,Math.max(0,t*(e.length-1))),r=Math.floor(n),i=n-r,a=e[r],o=e[r+1];return{lean:$(a.lean,o.lean,i),chest:$(a.chest,o.chest,i),round:$(a.round,o.round,i),flex:$(a.flex,o.flex,i),spread:$(a.spread,o.spread,i)}},Ab=.25,jb=e=>Yy(e,.04,.47)*(1-Yy(e,.57,.97)),Mb={id:`press-hs`,revision:1,stage:`square`,planted:[`handL`,`handR`],kind:`reps`,period:9.4,beat:.48,camera:`three-quarter`,azimuth:56,elevation:5,detail:{delt_post:.25},standard:`Arms locked from start to finish; the shoulders lean forward over the fingers until the weight is on the hands, so the feet leave the floor without a jump; the hips rise over the shoulders before the legs come up; legs straight, opening round the sides and closing in a stacked handstand; lowered the same way, under control.`,effort:e=>{let t=jb(e);return t<.3?.3+.7*Yy(t,0,.3):1-.42*Yy(t,.45,1)},shift:e=>{let t=jb(e);return{hip_flexors:1-.8*Yy(t,.6,1),abs:1-.5*Yy(t,.7,1),adductors:.4+.6*Xy(t,.2,1)}},pose(e,t,n){let r=t.body,i=Ob(r),a=jb(e),o=Math.min(1,a/Ab),s=Math.max(0,(a-Ab)/.75),c=s>0?kb(i.air,s):kb(i.floor,o),l=Yy(a,.97,1)*.7*Math.sin(e*Math.PI*2*9);c.lean+=l*.5,Eb(t,n,c,s);for(let[e]of K)n.arm[e].grip=.12+.1*Math.sin(Math.PI*Math.min(1,a/.9));if(t.solve(n),zf(t,n,c.flex-l*.6,50,c.spread),s<.25){let e=Yy(s,0,.25);for(let[t,a]of K){let c=n.leg[t],l={foot:c.foot.clone(),rot:c.rot.clone(),knee:c.knee.clone()};Db(r,i.ball.clone().setX(a*i.ball.x),wb.tiptoe*Z(o),c),s>0&&(c.foot.copy(l.foot),c.knee.lerp(l.knee,e)),c.rot.slerp(l.rot,e),c.toes=$(c.toes,-18,e)}}}},Nb=new L(0,0,1),Pb=e=>new I().setFromAxisAngle(Nb,-e*q),Fb={spread:50,flex:3,level:.85,drop:5,front:6};function Ib(e,t,n,r,i){let a=e.body,o=a.upperArm+a.lowerArm;Bf(a,t,0,a.rest.upperArmL.x*1.02,new L(1,0,.6),4),t.arm.L.shrug=1,t.arm.L.grip=.2,t.chest.copy(W(180+r*.6)).premultiply(Pb(n+i)),t.pelvis.copy(W(181.5-r*.9)).premultiply(Pb((n+i)*Fb.level)),t.head.copy(W(134)).premultiply(Pb(n*.35));let s=r*q,c=i*.6*q,l=t.arm.L.hand.clone().add(new L(Math.sin(c),Math.cos(s)*Math.cos(c),Math.sin(s)).multiplyScalar(o*.9985));t.hips.copy(l).add(new L(-a.rest.upperArmL.x*.6,a.trunk,0));let u=t.arm.R;for(let n=0;n<5;n++){e.solve(t),t.hips.add(l.clone().sub(e.pos.upperArmL));let n=Fb.drop*q,r=Fb.front*q,a=new L(-Math.cos(n)*Math.cos(r),-Math.sin(n),-Math.sin(r)).applyQuaternion(Pb(i*2));u.hand.copy(e.pos.upperArmR).addScaledVector(a,o*.992),u.rot.copy(G(`R`,a,new L(0,-1,0))),u.elbow.set(0,.4,1),u.grip=.14,u.shrug=.2}e.solve(t),zf(e,t,Fb.flex-r*.7,50,Fb.spread)}var Lb=e=>nb(e,`one-arm-hs`,(e,t)=>rb(n=>(Ib(e,t,n,0,0),e.solve(t),ab(e).x-t.arm.L.hand.x),16,20)),Rb={id:`one-arm-hs`,revision:1,stage:`square`,planted:[`handL`],kind:`balance`,period:5.6,camera:`front`,azimuth:160,elevation:2,detail:{"delt_post.L":.3,"delt_ant.R":.25,"delt_lat.R":.45,"traps.R":.4,"forearm_flex.L":.85,"forearm_ext.L":.7,"forearm_flex.R":.1,"forearm_ext.R":.15},standard:`The supporting arm locked and upright, its shoulder pushed tall and over its hand; the body tipped over that arm until the hips and the weight are over the one hand; hips square, not twisted open; legs straight and straddled; the free hand fully off the floor, arm out to the side; the supporting hand does not move.`,effort:e=>.8+.15*Math.abs(Zy(e)),pose(e,t,n){let r=.8*Math.sin(e*Math.PI*2)+.3*Math.sin(e*Math.PI*6+1),i=.5*Math.sin(e*Math.PI*4+.6)+.2*Math.sin(e*Math.PI*10);Ib(t,n,Lb(t.body),r,i),n.arm.L.grip=.2-.06*Zy(e)}},zb={ahead:.3,height:.014,palm:.07};function Bb(e,t,n,r,i){let a=e.body;t.chest.copy(W(180-r)),t.pelvis.copy(W(180-r+1.5)),t.head.copy(W(180-r*$(.5,.15,i)-$(ob,0,i))),Bf(a,t,0,a.rest.upperArmL.x+.035*a.scale,new L(.4,.25,-1),4);for(let[e]of K)t.arm[e].shrug=$(1,.25,i),t.arm[e].grip=.12+.1*i;t.hips.set(0,n.y+a.trunk,n.z),Y(e,t,n),zf(e,t,0,50)}var Vb=e=>nb(e,`freestanding-hspu`,(t,n)=>{let r=e.scale,i=(e.upperArm+e.lowerArm)*.9985,a=J(0,X(e)+i);for(let e=0;e<4;e++)Bb(t,n,a,0,0),t.solve(n),a.y+=i-t.pos.upperArmL.distanceTo(n.arm.L.hand);let o=(i,a,o)=>(Bb(t,n,i,a,o),t.solve(n),ab(t).z-ub(e)-zb.palm*r*o),s=J(zb.ahead*r,zb.height*r),c=J(.17*r,.36*r),l=14;for(let e=0;e<6;e++)l=rb(e=>o(c,e,1),l,l+1,5),Bb(t,n,c,l,1),t.solve(n),c.add(s.clone().sub(ib(t)).setX(0));let u=0;return{top:a,low:c,tilts:Array.from({length:17},(e,t)=>{let n=t/16;return u=t===16?l:rb(e=>o(a.clone().lerp(c,n),e,n),u,u+1,5),u})}}),Hb=e=>Q(e,.44,.05),Ub={id:`freestanding-hspu`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:4.6,beat:.97,camera:`side`,azimuth:66,elevation:3,detail:{pec_upper:.25,delt_post:.25,forearm_flex:.6,forearm_ext:.45},standard:`No wall; from locked arms in a stacked handstand the head is lowered to touch the floor ahead of the hands in a tripod, forearms close to upright and elbows back, not flared; the body stays one straight line, leaning back as the shoulders go forward so that the weight stays over the hands, never arching; pressed back to a full lockout over the wrists.`,effort:e=>.45+.55*Hb(e),pose(e,t,n){let r=Vb(t.body),i=Z(Hb(e)),a=i*(r.tilts.length-1),o=Math.min(r.tilts.length-2,Math.floor(a)),s=(1-i)*.6*Math.sin(e*Math.PI*2*5),c=r.top.clone().lerp(r.low,i);c.z+=(t.body.upperArm+t.body.lowerArm)*Math.sin(s*q),Bb(t,n,c,$(r.tilts[o],r.tilts[o+1],a-o)-s*.4,i)}},Wb={start:.03,down:.47,touch:.51,feet:.75,kick:.79,up:.95},Gb=e=>.85*e+.15*Z(e),Kb=e=>e<Wb.start?0:e<Wb.down?Gb((e-Wb.start)/(Wb.down-Wb.start)):+(e<Wb.touch),qb={chest:120,front:-.28,look:30};function Jb(e,t,n,r,i){let a=e.body,o=a.scale,s=gg(e),c=(a.upperLeg+a.lowerLeg)*.999,l=J(.005*o,s.top.y-.003*o),u=l.clone().lerp(s.top,Z(n)),d=u.clone(),f=()=>{let n=Math.asin(Math.max(-.3,Math.min(.3,(s.wall-.095*o-d.z)/(a.trunk+a.upperLeg+a.lowerLeg))))/q,c=$(qb.chest,180+n,r);t.chest.copy(W(c)),t.pelvis.copy(W(c-8*(1-r))),t.head.copy(W($(c-$(qb.look,ob,r),180+n-8,i))),Bf(a,t,0,a.rest.upperArmL.x+.035*o,new L(.8,0,-1),4);for(let[e]of K)t.arm[e].shrug=$(1,.2,i);return t.hips.set(0,d.y+a.trunk,d.z),Y(e,t,d),180+n},p=(a.upperArm+a.lowerArm)*.9985;if(i<1)for(let n=0;n<2;n++)f(),u.y+=(p-e.pos.upperArmL.distanceTo(t.arm.L.hand))*(p/Math.max(.2,u.y-X(a))),d.copy(u);d.lerp(s.low,i);let m=f(),h=.028*o-ib(e).y;h>0&&(d.y+=h,m=f());let g=l.y+a.trunk*-Math.cos(qb.chest*q),_=Math.acos(Math.min(1,(g-.105*o)/c))/q,v=Math.hypot(c+Math.abs(a.ball.y),a.ball.z)*.95,y=J(l.z-a.trunk*Math.sin(qb.chest*q)-Math.sqrt(Math.max(0,v**2-(g-.014*o)**2)),.014*o,-a.rest.upperLegL.x),b=1-Yy(n,0,.14),x=new L(a.rest.upperLegL.x,a.ankle,qb.front*o),S=Yy(n,.2,.46);for(let[r]of K){let i=t.leg[r],s=e.pos[`upperLeg${r}`],l=r===`R`,u=l?$(_,m,Yy(n,0,.78)):$(24,m,Yy(n,.26,1));l&&(u=Math.max(u,Math.acos(Math.max(-1,Math.min(1,(s.y-.105*o)/c)))/q)),i.foot.copy(s).addScaledVector(cb(u),c);let d=W(u+20);if(l){if(i.rot.copy(d),i.toes=-18,b>0){let e={foot:new L,rot:new I,knee:new L,toes:0};Ff(a,s,y,new L(0,1,-.3),e),i.foot.lerp(e.foot,b),i.foot.distanceTo(s)>c&&i.foot.sub(s).setLength(c).add(s),i.rot.slerp(e.rot,b),i.toes=$(-18,e.toes,b)}}else i.foot.lerpVectors(x,i.foot,S),i.foot.distanceTo(s)>c&&i.foot.sub(s).setLength(c).add(s),i.rot.copy(new I).slerp(d,S),i.toes=$(0,-18,S);let f=.014*o-(i.foot.y+a.ball.clone().applyQuaternion(i.rot).y);f>0&&(i.foot.y+=f);let p=i.foot.clone().sub(s);i.knee.set(0,0,1).applyQuaternion(W(Math.atan2(-p.z,-p.y)/q))}}var Yb=[fb,mb,_b,{id:`wall-hspu-negative`,revision:1,stage:`tall`,planted:[`handL`,`handR`],kind:`reps`,period:13,beat:Wb.down,camera:`side`,azimuth:114,elevation:3,props:e=>[{kind:`wall`,z:nb(e,`wall-hspu-negative`,e=>gg(e).wall)}],detail:{pec_upper:.25,delt_post:.25,forearm_flex:.5,forearm_ext:.4},standard:`Back to the wall, heels on it, arms locked at the top; lowered evenly for at least five seconds, without dropping through the last third, until the head touches the floor softly ahead of the hands; elbows back at about 45°, not flared; body straight. The way back up is not a press: the feet come down as out of a headstand, the head staying on its crown until a foot is on the floor, and the handstand is kicked up to again on straight arms.`,effort:e=>e<Wb.start?.4:e<Wb.down?.5+.5*Kb(e):e<Wb.touch?.7:e<Wb.kick?.2:e<Wb.up?.3:.4,pose(e,t,n){if(e<Wb.touch){let r=gg(t),i=Kb(e);mg(t,n,r.top.clone().lerp(r.low,i),r.wall,$(1,.2,i),$(ob,8,i))}else if(e<Wb.kick){let r=Math.min(1,(e-Wb.touch)/(Wb.feet-Wb.touch)),i=Yy(r,.5,1);Jb(t,n,1-Math.min(1,r/.72),$(1,.66,Yy(r,.12,.5))*(1-i),1-i)}else{let r=Yy(e,Wb.kick,Wb.up);Jb(t,n,r,Yy(r,.04,.86),0)}}},xb,Cb,Mb,Ub,Rb],Xb=new L(0,1,0),Zb=e=>Math.sin(e*Math.PI*2),Qb=(e,t,n)=>Z(Math.min(1,Math.max(0,(n-e)/(t-e)))),$b=e=>J(Math.cos(e),Math.sin(e)),ex=(e,t)=>e.pos[`${t}L`].clone().add(e.pos[`${t}R`]).multiplyScalar(.5),tx=.104,nx={id:`arch-hold`,revision:1,stage:`low`,planted:[`hips`],kind:`hold`,period:4.6,camera:`side`,azimuth:62,elevation:9,standard:`Chest and thighs clear of the floor, lifted from the upper back and the glutes; arms long by the ears; legs straight and together; the head in line with the spine, not cranked back.`,effort:()=>.75,pose(e,t,n){let r=t.body.scale,i=1+.05*Zb(e),a=24*i;n.pelvis.copy(W(96)),n.chest.copy(W(90-a)),n.head.copy(W(90-a+3)),n.hips.set(0,tx*r,0);for(let[e,r]of K){let i=n.arm[e],o=(a-9)*q,s=new L(r*.06,Math.sin(o),Math.cos(o)).normalize();i.elbow.set(r,.3,0),i.rot.copy(G(e,s,new L(-r*.25,-1,0).normalize())),i.grip=.08,i.shrug=.6,Np(t,n,e,s,.997)}t.solve(n),zf(t,n,96-(90+14*i),50)}},rx={id:`ab-wheel-standing`,revision:1,stage:`low`,planted:[`toesL`,`toesR`],props:e=>[{kind:`wheel`,radius:Yp(e)}],kind:`reps`,period:6.2,camera:`side`,azimuth:64,elevation:8,beat:.97,detail:{triceps:.3,delt_ant:.35},standard:`From the feet, legs straight: the wheel rolls out on locked arms until shoulders, hips and ankles are one hollow line just above the floor, and is pulled back to standing. The knees never touch and the hips never sag below the line.`,effort:e=>.3+.7*Q(e,.44,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Z(Q(e,.44,.06)),o=(r.upperArm+r.lowerArm)*.997,s=(r.upperLeg+r.lowerLeg)*.998,c=r.ball.length(),l=Yp(r)+.034*i,u=r.rest.toesL.y,d=Math.atan2(-r.ball.y,r.ball.z),f=.2*i,p=If(r,0,f,u).angle*q,m=$(97*q,p,a),h=$(d,90*q-p,a**.8),g=J(-c*Math.cos(h),u+c*Math.sin(h)),_=g.clone().addScaledVector($b(m),s),v=$(52,30,a)*q;for(let[e,t]of K){let a=t*r.rest.upperLegL.x;Pf(r,g.clone().setX(a),J(0,u,a),n.leg[e]),n.leg[e].knee.set(0,-Math.cos(m),Math.sin(m));let o=n.arm[e];o.rot.copy(G(e,new L(0,-Math.sin(v),Math.cos(v)),new L(0,-Math.cos(v),-Math.sin(v)))),o.elbow.set(t*.5,.3,-1),o.grip=.85,o.shrug=.3,o.hand.set(t*.15*i,l,_.z+r.trunk)}let y=$(-9*q,Math.acos((f-l)/o),a),b=e=>{let i=90-e/q;n.pelvis.copy(W(i-$(10,6,a))),n.chest.copy(W(i+$(14,4,a))),n.head.copy(W(i+$(8,-8,a))),Nf(r,n.pelvis,_,n.hips);let s=0;for(let e=0;e<3;e++){t.solve(n);for(let[e]of K){let r=t.pos[`upperArm${e}`],i=n.arm[e],a=Math.sqrt(o*o-(i.hand.x-r.x)**2);i.hand.z=r.z+a*Math.sin(y),s=l+a*Math.cos(y)-r.y}}return s},x=$(-30*q,p,a);for(let e=0;e<5;e++)x+=b(x)/(r.trunk*Math.cos(x));b(x)}},ix=e=>({width:.3*e.scale,height:.42*e.scale,depth:1.42*e.scale,z:.19*e.scale});function ax(e,t,n,r=0){let i=e.body,a=i.scale,o=ix(i),s=o.height,c=o.z-o.depth/2,l=Qb(15,85,n),u=J($(0,-.02,l)*a,s+$(.105,.09,l)*a);for(let[e,n]of K){let r=t.arm[e];r.hand.set(n*.09*a,s+X(i),c+i.knuckle*.9),r.rot.copy(G(e,new L(-n*.12,0,-1).normalize(),new L(0,-1,0))),r.elbow.set(n*.8,.8,.15),r.grip=.6,r.shrug=$(.5,1,l)}t.head.copy(W(-90+$(-5,10,l)));let d=16+26*r,f=-90-n;for(let r=0;r<3;r++){t.pelvis.copy(W(f-d*.5)),t.chest.copy(W(f+d*.5)),Nf(i,t.pelvis,u.clone().addScaledVector($b(n*q),i.trunk),t.hips),Y(e,t,u);let r=ex(e,`upperLeg`).sub(ex(e,`upperArm`));f+=Math.atan2(r.y,r.z)/q-n}let p=(n+105*r)*q;for(let[n]of K)Pp(e,t,n,p,p-122*r*q,$(50,25,r)),t.leg[n].toes=-18*(1-r)}var ox=84,sx=8,cx={id:`dragon-flag-negative`,revision:1,stage:`square`,planted:[`handL`,`handR`],props:e=>[{kind:`box`,...ix(e)}],kind:`reps`,period:9.4,camera:`side`,azimuth:104,elevation:10,beat:.66,standard:`Shoulders, hips and ankles stay in one line from vertical to just above the bench, with no pike at the hips; only the upper back and shoulders rest on the bench; the lowering takes at least five seconds, evenly, and the reset is tucked.`,effort:e=>e<.04?.5:e<.69?.5+.5*Math.min(1,(e-.04)/.6):.4,pose(e,t,n){if(e<.69){let r=Math.min(1,Math.max(0,(e-.04)/.6));ax(t,n,$(ox,sx,.7*r+.3*Z(r)))}else{let r=Math.min(1,(e-.69)/.28);ax(t,n,$(sx,ox,Qb(.1,.72,r)),Qb(0,.3,r)-Qb(.62,1,r))}}},lx={id:`dragon-flag`,revision:1,stage:`square`,planted:[`handL`,`handR`],props:e=>[{kind:`box`,...ix(e)}],kind:`reps`,period:7.2,camera:`side`,azimuth:104,elevation:10,beat:.97,standard:`Shoulders, hips and ankles stay in one line both ways, down to a pause just above the bench and back to vertical; the hips never pike and the body never rests on the bench; only the upper back and shoulders touch it.`,effort:e=>.45+.55*Q(e,.44,.08),pose(e,t,n){ax(t,n,$(ox,sx,Q(e,.44,.08)))}},ux={id:`v-sit`,revision:1,stage:`square`,planted:[`handL`,`handR`],props:e=>[{kind:`rails`,...Wp(e)}],kind:`hold`,period:4.6,camera:`side`,azimuth:58,elevation:6,standard:`Arms locked and shoulders pushed down; hips forward between the hands; legs straight, together and at least 45° above level, toes pointed; the trunk leans back only a little.`,effort:()=>.9,pose(e,t,n){let r=t.body,i=Wp(r);n.pelvis.copy(W(-34)),n.chest.copy(W(-13+.6*Zb(e))),n.head.copy(W(-2));for(let[e,t]of K){let a=n.arm[e];Ip(r,a,e,t,new L(t*i.gap/2,i.height,0),i.radius),a.elbow.set(t*.2,0,-1),a.shrug=-1}let a=n.arm.L.hand,o=(r.upperArm+r.lowerArm)*.9975,s=13*q,c=e=>{let t=Math.sqrt(Math.max(0,o*o-e*e));return new L(0,a.y+t*Math.cos(s),a.z-t*Math.sin(s))};n.hips.set(0,a.y+o-r.trunk,0),Y(t,n,c(a.x-r.rest.upperArmL.x)),Y(t,n,c(a.x-t.pos.upperArmL.x)),zf(t,n,112+.6*Zb(e),48)}},dx={id:`manna`,revision:1,stage:`square`,planted:[`handL`,`handR`],kind:`hold`,period:4.6,camera:`side`,azimuth:58,elevation:6,standard:`Arms locked, hands on the floor behind the hips; hips pressed forward and up, above the shoulders and past the hands; legs straight, together and level or higher, the feet behind the head.`,effort:()=>.95,pose(e,t,n){let r=t.body,i=r.scale,a=17*q;n.pelvis.copy(W(-126)),n.chest.copy(W(-110+.5*Zb(e))),n.head.copy(W(-88));for(let[e,t]of K){let a=n.arm[e];a.hand.set(t*(r.rest.upperArmL.x+.02*i),X(r),0),a.rot.copy(G(e,new L(t*.2,0,-1).normalize(),new L(0,-1,0))),a.elbow.set(t,0,-.4),a.grip=.04,a.shrug=-.6}let o=n.arm.L.hand,s=(r.upperArm+r.lowerArm)*.9975,c=e=>{let t=Math.sqrt(Math.max(0,s*s-e*e));return new L(0,o.y+t*Math.cos(a),o.z-t*Math.sin(a))};n.hips.set(0,o.y+s,0),Y(t,n,c(o.x-r.rest.upperArmL.x)),Y(t,n,c(o.x-t.pos.upperArmL.x)),zf(t,n,144+.5*Zb(e),48)}},fx={id:`box-pistol`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:3.8,camera:`three-quarter`,azimuth:58,elevation:5,beat:.97,detail:{"quads.R":.4,"glutes.R":.08,"glute_med.R":.1,"hamstrings.R":.08,"hip_flexors.R":.9,"hip_flexors.L":.25,"calves.R":.06},props:e=>[{kind:`box`,...Gm(e)}],standard:`On one leg the hips reach back to touch a knee-height box lightly, without sitting on it; standing heel down and the knee over the foot; the free leg straight in front and off the floor; stood up without the hands or the other foot.`,effort:e=>.3+.7*Q(e,.44,.08),pose(e,t,n){let r=t.body,i=r.scale,a=r.upperLeg+r.lowerLeg,o=Q(e,.44,.08),s=.05*i,c=.02*i,l=r.ankle+Math.sqrt((a*.998)**2-(c+r.rest.upperLegL.x-s)**2);Hm(t,n,J($(.03,-.3,Z(o))*i,$(l,Gm(r).height+Km*i,o),c),$(2,50,o),$(0,46,o),$(0,16,o)),Vm(n.leg.L,r,s,0,1,4),n.leg.L.knee.set(-.2,0,1);let u=$(27,76,o**.6)*q,d=new L(0,-Math.cos(u),Math.sin(u)),f=new L(0,Math.sin(u),Math.cos(u)),p=n.leg.R;p.foot.copy(t.pos.upperLegR).addScaledVector(d,a*.9985),p.rot.copy(cf(f,d.clone().negate())),p.knee.copy(f),p.toes=0,Um(t,n,o,.12)}},px={pelvis:34,chest:28,extend:6,knee:[25,46],hips:-.1},mx={id:`adv-shrimp-squat`,revision:1,stage:`square`,planted:[`footL`],kind:`reps`,period:4.2,camera:`side`,azimuth:64,elevation:5,beat:.97,detail:{"quads.R":.2,"glutes.R":.2,"glute_med.R":.15,"hamstrings.R":.2,"calves.R":.08},standard:`Both hands hold the rear foot behind the back throughout; the rear knee touches the floor softly behind the standing heel and nothing else touches; standing heel down, knee over the foot; the trunk stays as tall as the hold allows.`,effort:e=>.3+.7*Q(e,.45,.07),pose(e,t,n){let r=t.body,i=r.scale,a=r.upperLeg+r.lowerLeg,o=Q(e,.45,.07),s=.05*i,c=.02*i,l=r.ankle+Math.sqrt((a*.998)**2-(c+r.rest.upperLegL.x-s)**2),u=$(3,px.pelvis,o),d=(u+$(10,px.extend,o))*q,f=lh*i+r.upperLeg*Math.cos((px.pelvis+px.extend)*q);Hm(t,n,J($(.02,px.hips,Z(o))*i,$(l,f,o),c),u,$(-4,px.chest,o),$(0,6,o)),Vm(n.leg.L,r,s,0,1,4),n.leg.L.knee.set(-.15,0,1);let p=t.pos.upperLegR.clone(),m=p.clone().addScaledVector(new L(0,-Math.cos(d),-Math.sin(d)),r.upperLeg),h=r.upperArm+r.lowerArm,g=n.leg.R,_=e=>{let a=90*q-d+e*q,o=$b(a),s=$b(a+90*q);g.foot.copy(m).addScaledVector(o,r.lowerLeg),g.foot.x=$(g.foot.x,0,.6),g.knee.copy(m).sub(p.clone().add(g.foot).multiplyScalar(.5)),g.rot.copy(cf(o,s)),g.toes=0;for(let[e,t]of K){let r=n.arm[e];r.hand.copy(g.foot).addScaledVector(o,(e===`L`?.125:.075)*i).addScaledVector(s,.034*i),r.hand.x+=t*.03*i,r.rot.copy(G(e,o.clone().negate().add(new L(-t*.5,0,0)).normalize(),s.clone().negate())),r.elbow.set(t,.2,-.6),r.grip=.55,r.shrug=-.3}return t.solve(n),Math.max(t.pos.upperArmL.distanceTo(n.arm.L.hand),t.pos.upperArmR.distanceTo(n.arm.R.hand))/h},v=px.knee[0],y=px.knee[1];for(let e=0;e<7;e++){let e=(v+y)/2;_(e)>.985?y=e:v=e}_(v)}},hx=83,gx=[nx,fx,cx,lx,rx,mx,{id:`nordic-curl`,revision:1,stage:`square`,planted:[`lowerLegL`,`lowerLegR`,`footL`,`footR`],props:e=>[{kind:`bar`,height:.108*e.scale,width:.46*e.scale,radius:.018*e.scale,z:-e.lowerLeg*.97}],kind:`reps`,period:7.6,camera:`side`,azimuth:66,elevation:6,beat:.97,detail:{calves:.3,glutes:.5},standard:`Knees, hips and shoulders stay in one line both ways, never breaking at the hips; lowered until the chest brushes the floor and pulled back up by the hamstrings; the hands stay off the floor and do not push.`,effort:e=>.4+.6*Q(e,.5,.06),pose(e,t,n){let r=t.body,i=r.scale,a=Jp(r,n),o=hx*Q(e,.5,.06);n.pelvis.copy(W(o-2)),n.chest.copy(W(o)),n.head.copy(W(o-24*Qb(25,hx,o))),Nf(r,n.pelvis,J(0,a).addScaledVector(J(Math.sin(o*q),Math.cos(o*q)),r.upperLeg),n.hips);let s=Qb(40,hx,o),c=W(o);for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*.2*i,.9*i,.3*i),r.elbow.copy(new L(t*.9,-.5,-.6).applyQuaternion(c)),r.grip=.1,r.shrug=0,r.rot.copy(G(e,Xb.clone().applyQuaternion(c),new L(0,0,1).applyQuaternion(c)))}for(let e=0;e<2;e++){t.solve(n);for(let[e,a]of K){let o=new L(a*$(.03,.09,s),$(-.1,-.14,s),$(.3,.115,s)).multiplyScalar(i),l=n.arm[e].hand.copy(t.pos[`upperArm${e}`]).add(o.applyQuaternion(c));l.y=Math.max(l.y,X(r)+.045*i)}}}},ux,dx],_x=new L(0,1,0),vx=e=>e.upperLeg+e.lowerLeg,yx=.088,bx=[[.03,-.082,-.05],[-.03,-.082,-.05],[.045,-.078,.124],[-.045,-.078,.124],[0,-.07,.2],[0,.044,.03],[.04,0,0],[-.04,0,0]],xx=new L;function Sx(e,t){let n=0;for(let[e,r,i]of bx)n=Math.min(n,xx.set(e,r,i).applyQuaternion(t).y);return-n*e.scale}function Cx(e,t,n,r){let i=e.pos[`lowerLeg${n}`],a=e.pos[`foot${n}`].clone().sub(i).normalize(),o=i.clone().sub(e.pos[`upperLeg${n}`]).normalize(),s=o.addScaledVector(a,-o.dot(a)).normalize(),c=Math.cos(r*q),l=Math.sin(r*q);t.rot.copy(cf(s.clone().multiplyScalar(c).addScaledVector(a,l),a.clone().multiplyScalar(-c).addScaledVector(s,l)))}var wx=e=>{let t=e<.5?e:1-e;return 1-2*Z(Math.min(1,Math.max(0,(t-.06)/.38)))},Tx=72,Ex={id:`hip-90-90`,revision:1,stage:`low`,kind:`reps`,period:5.6,camera:`front`,azimuth:16,elevation:17,beat:.94,standard:`Sitting tall with both knees bent to 90°; the heels stay where they are and both knees roll over until the legs lie on the floor, one turned out in front and one turned in to the side, then over to the other side; chest lifted, hands off the floor.`,effort:e=>.35+.35*Math.abs(wx(e)),pose(e,t,n){let r=t.body,i=r.scale,a=wx(e),o=Math.abs(a),s=a*90*q,c=Math.hypot(r.upperLeg,r.lowerLeg),l=.5*vx(r),u=Qd(Tx*a);n.pelvis.copy(u).multiply(W($(-5,3,o))),n.chest.copy(u).multiply(W($(2,4,o))),n.head.copy(u).multiply(W(2));let d=J(0,yx*i);Nf(r,n.pelvis,d,n.hips);let f=t.joints(n.hips,n.pelvis,n.chest),p={L:f.hipL.sub(d),R:f.hipR.sub(d)},m={L:new L(l,.09*i,0),R:new L(-l,.09*i,0)};for(let e=0;e<4;e++){let[e,i]=K.map(([e])=>({x:m[e].x-p[e].x,z:m[e].z-p[e].z,r:Math.sqrt(c**2-(d.y+p[e].y-m[e].y)**2)})),a=i.x-e.x,l=i.z-e.z,u=Math.hypot(a,l),f=(e.r**2-i.r**2+u*u)/(2*u),h=Math.sqrt(Math.max(0,e.r**2-f**2));d.set(e.x+(f*a-h*l)/u,d.y,e.z+(f*l+h*a)/u),Nf(r,n.pelvis,d,n.hips);for(let[e]of K){let t=n.leg[e];t.foot.copy(m[e]);let r=m[e].clone().sub(d).sub(p[e]).setY(0).normalize();t.knee.crossVectors(_x,r).multiplyScalar(Math.sin(s)).addScaledVector(_x,Math.cos(s)),t.toes=0}t.solve(n);for(let[e]of K)Cx(t,n.leg[e],e,$(24,18,o)),m[e].y=Sx(r,n.leg[e].rot)}let h=yh(t);for(let[e,t]of K){let r=n.arm[e];r.hand.set(t*.016*i,-.15*i,.23*i).applyQuaternion(u).add(h),r.elbow.set(t*.7,-1,.1).applyQuaternion(u),r.rot.copy(u).multiply(G(e,new L(0,.72,.69),new L(-t,0,0))),r.grip=.04,r.shrug=-.1}}},Dx={id:`worlds-greatest-stretch`,revision:1,stage:`square`,planted:[`footL`,`toesR`,`handR`],kind:`reps`,period:5.2,camera:`three-quarter`,azimuth:48,elevation:8,beat:.42,detail:{"hip_flexors.L":.12,"adductors.R":.3,"hamstrings.R":.15},standard:`Long lunge with the back leg straight and the hips low and square; front knee over the foot, not falling inwards; the supporting arm straight; the elbow goes down to the instep, then the turn comes from the upper back until the arm points at the ceiling, the eyes following the hand.`,effort:e=>.4+.5*Q(e,.42,.1),pose(e,t,n){let r=t.body,i=r.scale,a=Q(e,.42,.1),o=r.rest.upperLegL.x,s=J(0,r.ankle+r.lowerLeg*.9),c=n.leg.L,l=o+.19*i,u=r.ankle+r.lowerLeg-s.y,d=Math.sqrt(r.upperLeg**2-u**2-(l-o)**2),f=new L(Math.sin(14*q),0,Math.cos(14*q));c.foot.set(l,r.ankle,d),c.rot.copy(cf(f,_x)),c.knee.set(l,r.ankle+r.lowerLeg,d).sub(new L(o,s.y,0).add(c.foot).multiplyScalar(.5)),c.toes=0;let p=.014*i,m=.915*(vx(r)+r.ball.length());Ff(r,new L(-o,s.y,0),J(-Math.sqrt(m**2-(s.y-p)**2),p,-o-.01*i),new L(0,1,-.4),n.leg.R),n.leg.R.knee.set(0,-1,.3);let h=(r.upperArm+r.lowerArm)*.9965,g=n.arm.R;g.hand.set(-.12*i,X(r),.9*r.trunk),g.rot.copy(G(`R`,new L(-.1,0,1).normalize(),new L(0,-1,0))),g.elbow.set(-1,0,-.6),g.grip=.04,g.shrug=.3;let _=$(-30,66,a),v=n.arm.L,y=new L;vh(e=>{n.pelvis.copy(W(66-.25*e)),n.chest.copy(W(90-e)).multiply(Qd(_)),n.head.copy(n.chest).multiply(Qd($(0,62,a))).multiply(W($(-14,-6,a))),Nf(r,n.pelvis,s,n.hips);for(let e=0;e<3;e++){t.solve(n);let e=t.pos.upperArmL,o=e.clone().addScaledVector(new L(.1,-1,-.08).normalize(),r.upperArm).clone().addScaledVector(new L(-.12,-.3,1).normalize(),r.lowerArm);o.y=Math.max(o.y,X(r)+.008*i);let s=o.sub(e),c=$(s.length(),h,Z(Math.min(1,a/.6)));y.copy(s.normalize()).multiplyScalar((1-a)**2).addScaledVector(new L(.85,.25,.5),2*a*(1-a)).addScaledVector(_x,a*a).normalize(),v.hand.copy(e).addScaledVector(y,c),v.elbow.set($(.1,.4,a),$(-1,-.3,a),$(-.4,-1,a));let l=new L(0,-1,0).lerp(new L(1,0,.3),a).normalize();v.rot.copy(G(`L`,new L(-.12,0,1).lerp(y,Math.min(1,2.5*a)).normalize(),l)),v.grip=.05,v.shrug=.4*a}return t.solve(n),t.pos.upperArmR.distanceTo(g.hand)-h},$(0,30,a),4,-30,70)}},Ox={id:`palms-floor-fold`,revision:1,stage:`square`,planted:[`footL`,`footR`,`handL`,`handR`],kind:`mobility`,period:6.2,camera:`side`,azimuth:74,elevation:5,beat:.38,standard:`Knees locked the whole time; hips over the feet, not drifting back; both whole palms flat on the floor beside the feet; the chest is drawn towards the shins and the neck hangs relaxed; no bouncing.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=r.rest.upperLegL.x,s=.03*i,c=vx(r)*.9995;bh(r,n,0,o),Bf(r,n,.04*i,o+.13*i,new L(.3,0,-1),4);for(let[e]of K)n.arm[e].shrug=.2;let l=J(-s,r.ankle+Math.sqrt(c*c-s*s));n.pelvis.copy(W($(135,142,a))),n.chest.copy(W($(160,167,a))),n.head.copy(W($(168,176,a))),Nf(r,n.pelvis,l,n.hips)}},kx={id:`seated-pike`,revision:1,stage:`low`,planted:[`footL`,`footR`,`handL`,`handR`],kind:`mobility`,period:6.4,camera:`side`,azimuth:68,elevation:8,beat:.38,standard:`Knees locked with the kneecaps up and the toes pulled back; the fold comes from the pelvis tipping forward and the back stays long; the chest rests on the thighs, reaching for the shins rather than the head for the knees.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=r.rest.upperLegL.x,s=J(0,yx*i),c=vx(r)*.9995,l=cf(new L(0,1,-.2).normalize(),new L(0,0,-1)),u=Sx(r,l),d=.055*i,f=Math.sqrt(c**2-(s.y-u)**2-(o-d)**2);n.pelvis.copy(W($(50,62,a))),n.chest.copy(W($(62,78,a))),n.head.copy(W($(56,73,a))),Nf(r,n.pelvis,s,n.hips);for(let[e,t]of K){let r=n.leg[e];r.foot.set(t*d,u,f),r.rot.copy(l),r.knee.set(0,1,0),r.toes=12;let a=n.arm[e];a.hand.set(t*(d+.062*i),u+.1*i,f+.02*i),a.rot.copy(G(e,new L(-t*.35,.2,.9).normalize(),new L(-t,0,-.25).normalize())),a.elbow.set(t,-.5,-.2),a.grip=.5,a.shrug=.2}}},Ax=60,jx={id:`pancake`,revision:1,stage:`low`,planted:[`footL`,`footR`],kind:`mobility`,period:6.6,camera:`three-quarter`,azimuth:38,elevation:17,beat:.38,standard:`Legs straight and wide, kneecaps and toes pointing up; the pelvis rolls forward first and the back stays long; the chest rests on the floor between the legs.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=J(0,yx*i),s=vx(r)*.9995;for(let[e,t]of K){let i=n.leg[e],a=new L(t*Math.sin(Ax*q),0,Math.cos(Ax*q));i.rot.copy(cf(new L(0,1,.12).normalize(),a.clone().negate()));let c=Sx(r,i.rot);i.foot.set(t*r.rest.upperLegL.x,c,0).addScaledVector(a,Math.sqrt(s*s-(o.y-c)**2)),i.knee.set(0,1,0),i.toes=0}let c=(r.upperArm+r.lowerArm)*.985,l=X(r),u=.07*i,d=e=>{for(let[t,r]of K){let i=n.arm[t],a=e[t].y-l;i.hand.set(e[t].x+r*u,l,e[t].z+Math.sqrt(Math.max(0,c**2-a**2-u**2))),i.rot.copy(G(t,new L(r*.08,0,1).normalize(),new L(0,-1,0))),i.elbow.set(r*.8,.6,0),i.grip=.03,i.shrug=.5}},f=$(.235,.13,a)*i;vh(e=>{n.pelvis.copy(W(62+e)),n.chest.copy(W(76+e)),n.head.copy(W(50+e)),Nf(r,n.pelvis,o,n.hips);let i=t.joints(n.hips,n.pelvis,n.chest);d({L:i.shoulderL,R:i.shoulderR});for(let e=0;e<3;e++)t.solve(n),d({L:t.pos.upperArmL,R:t.pos.upperArmR});return t.solve(n),yh(t).y-f},8,4,-30,40)}},Mx=.03,Nx=new Map,Px={id:`front-split`,revision:1,stage:`low`,planted:[`footL`,`footR`,`handL`,`handR`],kind:`mobility`,period:6.6,camera:`side`,azimuth:62,elevation:9,beat:.38,detail:{"hamstrings.R":.15,"glutes.R":.12,"glute_med.R":.1,"hip_flexors.L":.12,"quads.L":.12},standard:`Front leg straight with the kneecap up; back leg straight with the kneecap and the top of the foot down; hips square to the front and resting on the floor; trunk upright, the hands only steadying.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=r.rest.upperLegL.x,s=vx(r)*.9995,c=J(0,(yx+Mx*(1-a))*i);n.pelvis.copy(W(16)),n.chest.copy(W(-3)),n.head.copy(W(0)),Nf(r,n.pelvis,c,n.hips);let l=n.leg.L;l.rot.copy(cf(new L(0,1,.3).normalize(),new L(0,0,-1))),l.foot.set(o,Sx(r,l.rot),0),l.foot.z=Math.sqrt(s**2-(c.y-l.foot.y)**2),l.knee.set(0,1,0),l.toes=0;let u=n.leg.R;u.rot.copy(W(176)),u.foot.set(-o,.046*i,0),u.foot.z=-Math.sqrt(s**2-(c.y-u.foot.y)**2),u.knee.set(0,-1,0),u.toes=0;let d=mh(r)*.56,f=e=>{for(let[t,r]of K){let a=n.arm[t];a.hand.set(r*e,d,.06*i),a.rot.copy(G(t,new L(r*.4,-.5,.77).normalize(),new L(0,-.85,-.5).normalize())),a.elbow.set(r*.3,0,-1),a.grip=.06,a.shrug=-.2}},p=Nx.get(r.id);if(p===void 0){let e=n.hips.clone();Nf(r,n.pelvis,J(0,.118*i),n.hips),p=o+.3*i;let a=(r.upperArm+r.lowerArm)*.985;for(let e=0;e<4;e++){f(p),t.solve(n);let e=t.pos.upperArmL,r=a**2-(e.y-d)**2-(e.z-.06*i)**2;p=Math.min(o+.3*i,e.x+Math.sqrt(Math.max(0,r)))}Nx.set(r.id,p),n.hips.copy(e)}f(p)}},Fx={id:`middle-split`,revision:1,stage:`low`,planted:[`footL`,`footR`,`handL`,`handR`],kind:`mobility`,period:6.6,camera:`front`,azimuth:20,elevation:15,beat:.38,standard:`Both legs straight and in one line with the hips, which are between the heels, not behind them; kneecaps and toes pointing up; pelvis resting on the floor; the hands on the floor in front only support.`,effort:ph,pose(e,t,n){let r=t.body,i=r.scale,a=dh(e),o=vx(r)*.9995,s=J(0,(yx+Mx*(1-a))*i);for(let[e,t]of K){let i=n.leg[e];i.rot.copy(cf(new L(t*.12,1,0).normalize(),new L(-t,0,0)));let a=Sx(r,i.rot);i.foot.set(t*(r.rest.upperLegL.x+Math.sqrt(o**2-(s.y-a)**2)),a,0),i.knee.set(0,1,0),i.toes=0}let c=(r.upperArm+r.lowerArm)*.9965;Bf(r,n,.3*i,r.rest.upperArmL.x*.95,new L(.6,0,-1),6);for(let[e]of K)n.arm[e].shrug=.1;vh(e=>(n.pelvis.copy(W(4+.7*e)),n.chest.copy(W(6+e)),n.head.copy(W(.4*e)),Nf(r,n.pelvis,s,n.hips),t.solve(n),t.pos.upperArmL.distanceTo(n.arm.L.hand)-c),22,3,-10,60)}},Ix=new Map,Lx=[Ex,Dx,Ox,kx,jx,Px,Fx,{id:`straight-bridge`,revision:1,stage:`low`,planted:[`handL`,`handR`,`footL`,`footR`],kind:`mobility`,period:6.4,camera:`side`,azimuth:70,elevation:6,beat:.38,detail:{delt_post:.3,forearm_ext:.3},standard:`Arms locked and legs locked; feet together and flat; the chest pushed through until the shoulders are over the wrists, not behind them; hips high; head off the floor.`,effort:e=>.65+.3*dh(e),pose(e,t,n){let r=t.body,i=r.scale,a=r.rest.upperArmL.x+.02*i,o=(r.upperArm+r.lowerArm)*.9965,s=vx(r)*.9992,c=X(r),l=.05*i,u=(e,s)=>{Bf(r,n,0,a,new L(.45,0,-1),10);for(let[e]of K)n.arm[e].shrug=.7,n.arm[e].grip=.08;n.pelvis.copy(W(-58+5*(1-e)+s)),n.chest.copy(W(-140+10*(1-e)+s)),n.head.copy(W(-164+10*(1-e)+s));let l=$(11,0,e)*q,u=e=>{let t=Math.sqrt(Math.max(0,o*o-e*e));return new L(0,c+t*Math.cos(l),t*Math.sin(l))},d=u(a-r.rest.upperArmL.x);n.hips.set(0,d.y+.12*i,d.z+.4*i),Y(t,n,d),Y(t,n,u(Math.abs(n.arm.L.hand.x-t.pos.upperArmL.x)))},d=e=>Math.sqrt(Math.max(0,s**2-(e.y-r.ankle)**2-(e.x-l)**2)),f=Ix.get(r.id);f===void 0&&(u(1,0),f=t.pos.upperLegL.z+d(t.pos.upperLegL),Ix.set(r.id,f)),bh(r,n,f,l,new L(.05,1,.3));let p=fh(e,.4);vh(e=>(u(p,e),t.pos.upperLegL.distanceTo(n.leg.L.foot)-s),0,2,-30,30)}}],Rx=[wg,Kf,g_,Sp,kh,Cp,__,qf,Tp,Dp],zx=[..._g,...h_,...bp,...Qp,...uh,...Lm,...Oh],Bx=[Ep,Om,ym,$g,u_,ly],Vx=[...sv,...Rv,...Jy,...Yb,...gx,...Lx],Hx=[...Rx,...zx,...Vx,...Bx],Ux={};for(let e of Hx)(!Ux[e.id]||Ux[e.id].revision<e.revision)&&(Ux[e.id]=e);var Wx=(e,t)=>t===void 0?Ux[e]:Hx.find(n=>n.id===e&&n.revision===t);function Gx(e,t,n=0){let r=e.scale,i=Math.sin(n*Math.PI*2),a=.155*r,o=.004*r;t.hips.set(0,e.rest.hips.y-o,0),t.pelvis.identity(),t.chest.copy(W(-1.2-.9*i)),t.head.copy(W(1.5));for(let n of[`L`,`R`]){let s=n===`L`?1:-1,c=t.leg[n];c.foot.set(s*a,e.ankle,-.012*r),c.rot.copy(cf(new L(s*.14,0,1).normalize(),new L(0,1,0))),c.knee.set(s*.12,0,1),c.toes=0;let l=t.arm[n],u=e.rest[`upperArm${n}`],d=new L(s*(.2+.012*i),-1,.05).normalize();l.hand.copy(u).setY(u.y-o-.012*r).addScaledVector(d,(e.upperArm+e.lowerArm)*.985),l.elbow.set(s*.45,0,-1),l.rot.copy(G(n,new L(s*.12,-1,.14).normalize(),new L(-s,0,-.25).normalize())),l.grip=.22,l.shrug=-.2}}var Kx=new ja({color:2763571,roughness:.35,metalness:.85}),qx=new ja({color:1776674,roughness:.85,metalness:.05}),Jx=new ja({color:1316123,roughness:.95,metalness:0}),Yx=(e,t,n=18)=>{let r=new V(new Da(e,e,t,n),Kx);return r.castShadow=!0,r};function Xx(e){let t=new _i;for(let n of e)if(n.kind===`bar`){let e=Yx(n.radius,n.width+.3);e.rotation.z=Math.PI/2,e.position.set(0,n.height,n.z??0),t.add(e);for(let e of[-1,1]){let r=Yx(.028,n.height+.1,14);r.position.set(e*(n.width/2+.15),(n.height+.1)/2,n.z??0),t.add(r)}}else if(n.kind===`rails`)for(let e of[-1,1]){let r=Yx(n.radius,n.length);r.rotation.x=Math.PI/2,r.position.set(e*n.gap/2,n.height,n.z??0),t.add(r);for(let r of[-1,1]){let i=Yx(n.height>.5?.024:.014,n.height,12);i.position.set(e*n.gap/2,n.height/2,(n.z??0)+r*(n.length/2-.04)),t.add(i)}}else if(n.kind===`box`){let e=new V(new Qr(n.width,n.height,n.depth),qx);e.position.set(n.x??0,n.height/2,n.z),e.castShadow=!0,e.receiveShadow=!0,t.add(e)}else if(n.kind===`wall`){let e=new V(new Oa(3.2,n.height??2.7),Jx);e.position.set(0,(n.height??2.7)/2,n.z),n.z>0&&(e.rotation.y=Math.PI),e.receiveShadow=!0,t.add(e)}else if(n.kind===`rings`)for(let e of[-1,1]){let r=new V(new ka(n.radius,.014,10,32),qx);r.position.set(e*n.gap/2,n.height,n.z??0),r.rotation.y=Math.PI/2,r.castShadow=!0;let i=new V(new Qr(.004,Math.max(.01,n.top-n.height-n.radius),.03),qx);i.position.set(e*n.gap/2,(n.top+n.height+n.radius)/2,n.z??0),t.add(r,i)}else if(n.kind===`band`){let e=new V(new Qr(.03,1,.006),new ja({color:9056042,roughness:.7,metalness:0}));e.name=`band`,e.userData={x:n.x,height:n.height,z:n.z??0,to:n.to},t.add(e)}else{let e=new _i,r=new V(new ka(n.radius-.012,.012,10,28),qx);r.rotation.y=Math.PI/2;let i=Yx(.014,.42,12);i.rotation.z=Math.PI/2,e.add(r,i),e.name=`wheel`,e.userData.radius=n.radius,t.add(e)}return t}var Zx=class extends bi{constructor(){super();let e=new Qr;e.deleteAttribute(`uv`);let t=new ja({side:1}),n=new ja,r=new wo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new V(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new qi(e,n,6),o=new tr;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new V(e,Qx(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new V(e,Qx(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new V(e,Qx(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new V(e,Qx(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new V(e,Qx(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new V(e,Qx(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qx(e){return new Na({color:0,emissive:16777215,emissiveIntensity:e})}var $x=`
#if SCENE >= 8
  // A round bar between two points, laid over what is behind it. 'zb' is how far away the nearest thing so far is.
  void rod(vec3 o, vec3 d, vec3 a, vec3 b, float r, vec3 L, vec3 base, vec3 hot, inout vec3 col, inout float zb) {
    vec3 ab = b - a, ao = a - o;
    float bb = dot(ab, ab), bd = dot(ab, d), ad = dot(ao, d), aab = dot(ao, ab);
    float s = clamp((bd * ad - aab) / max(bb - bd * bd, 1e-5), 0.0, 1.0);
    float t = ad + bd * s;
    if (t <= 0.0 || t > zb) return;
    vec3 w = (o + d * t) - (a + ab * s);
    float px = uPix * t;
    float cov = 1.0 - smoothstep(r - px, r + px, length(w));
    if (cov <= 0.0) return;
    vec3 k = w / r;
    vec3 n = normalize(k - d * sqrt(max(0.0, 1.0 - dot(k, k))));
    float lit = max(0.0, dot(n, L));
    col = mix(col, base * (0.3 + 0.7 * lit) + hot * pow(1.0 - abs(dot(n, d)), 1.6) * max(0.0, 0.35 + 0.65 * dot(n, L)), cov);
    zb = min(zb, t);
  }
  // A box, turned about the upright by 'turn'. Returns the distance (or -1) and the face it is hit on.
  float box(vec3 o, vec3 d, vec3 c, vec3 h, float turn, out vec3 n) {
    float cs = cos(turn), sn = sin(turn);
    mat2 m = mat2(cs, -sn, sn, cs);
    vec3 q = o - c; q.xz = m * q.xz;
    vec3 e = d; e.xz = m * e.xz;
    vec3 inv = 1.0 / (e + 1e-6);
    vec3 near = -q * inv - abs(inv) * h, farr = -q * inv + abs(inv) * h;
    float a = max(near.x, max(near.y, near.z)), b = min(farr.x, min(farr.y, farr.z));
    if (a > b || a < 0.0) return -1.0;
    n = -sign(e) * step(near.yzx, near.xyz) * step(near.zxy, near.xyz);
    n.xz = transpose(m) * n.xz;
    return a;
  }
  // How much of the Aura wordmark there is at a place on a plate: 'at' from its middle, 'wide' metres across.
  vec4 wordmark(vec2 at, float wide) {
    // The letters fill 0.62 of the picture's width; the picture is 512 by 174.
    vec2 size = vec2(wide / 0.62, wide / 0.62 * 174.0 / 512.0);
    vec2 uv = at / size + 0.5;
    vec4 s = texture2D(uLogo, clamp(uv, 0.0, 1.0));
    float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    return vec4(pow(max(s.rgb, 0.0), vec3(1.0 / 2.2)), s.a * inside);
  }
  float cylinder(vec3 o, vec3 d, float R) {
    float A = dot(d.xz, d.xz), B = dot(o.xz, d.xz), C = dot(o.xz, o.xz) - R * R;
    return (-B + sqrt(max(0.0, B * B - A * C))) / max(A, 1e-5);
  }
  vec3 within(vec3 o, float R) { float l = length(o.xz); if (l > R) o.xz *= R / l; return o; }
#endif

#if SCENE == 8
  // ── Aura inside ──────────────────────────────────────────────────────────
  const vec3 HALL = vec3(6.4, 5.4, 9.0);
  const vec2 EYE = vec2(0.0, 2.5);
  const float EYE_R = 1.95;

  // The dawn outside the round window.
  vec3 dawn(vec2 q) {
    float h = (q.y - EYE.y) / EYE_R;
    vec3 c = mix(vec3(1.0, 0.73, 0.46), vec3(0.86, 0.5, 0.5), smoothstep(-0.75, 0.3, h));
    c = mix(c, vec3(0.4, 0.34, 0.56), smoothstep(0.1, 1.05, h));
    float cloud = fbm(vec2(q.x * 0.7 + uTime * 0.016, q.y * 2.4));
    c = mix(c, vec3(1.0, 0.84, 0.66), smoothstep(0.48, 0.8, cloud) * 0.45);
    // A far ridge, and the sun just over it.
    float ridge = EYE.y - 1.05 + 0.34 * noise(vec2(q.x * 0.9 + 3.0, 1.0)) + 0.06 * noise(vec2(q.x * 5.0, 2.0));
    c += vec3(1.0, 0.72, 0.36) * exp(-dot(q - vec2(-0.45, EYE.y - 0.5), q - vec2(-0.45, EYE.y - 0.5)) * 1.8) * 0.5;
    float far2 = ridge + 0.2 + 0.14 * noise(vec2(q.x * 1.6 + 9.0, 4.0));
    c = mix(c, vec3(0.74, 0.47, 0.46), smoothstep(far2, far2 - 0.05, q.y) * 0.65);
    c = mix(c, vec3(0.3, 0.19, 0.26), smoothstep(ridge, ridge - 0.03, q.y));
    return c;
  }

  // Where the name hangs: beside one athlete; between the two bars, over their heads, when two stand side by side.
  vec2 nameAt() { return mix(vec2(1.08, 1.89), vec2(0.0, 2.615), uPair); }

  // Walls and roof, and what stands before them. The floor is drawn by the caller, which also looks at this in its polish.
  vec3 inside(vec3 o, vec3 d, float breath) {
    d += vec3(1e-5);
    float tx = ((d.x > 0.0 ? HALL.x : -HALL.x) - o.x) / d.x;
    float tz = ((d.z > 0.0 ? HALL.z : -HALL.z) - o.z) / d.z;
    float ty = d.y > 0.0 ? (HALL.y - o.y) / d.y : 1e5;
    float t = min(tx, min(ty, tz));
    vec3 p = o + d * t, col;
    vec3 warm = vec3(1.0, 0.7, 0.42);
    if (t == tz) {
      vec2 q = p.xy - EYE;
      float rr = length(q), aa = uPix * t * 1.5;
      vec3 plaster = vec3(0.135, 0.115, 0.115) * (0.82 + 0.36 * fbm(p.xy * 1.1));
      // Cast in panels, with the small holes a shutter leaves.
      vec2 panel = abs(fract(p.xy / vec2(2.15, 1.35) + vec2(0.5, 0.15)) - 0.5) * vec2(2.15, 1.35);
      plaster *= 1.0 - 0.45 * smoothstep(0.016, 0.0, min(vec2(2.15, 1.35).x * 0.5 - panel.x, vec2(2.15, 1.35).y * 0.5 - panel.y));
      plaster *= 0.45 + 0.55 * smoothstep(-0.2, 1.6, p.y);
      if (d.z < 0.0) {
        // Light spilling from the window over the wall.
        col = plaster + warm * exp(-max(0.0, rr - EYE_R) * 1.55) * (0.34 + 0.07 * breath) * (0.75 + 0.5 * fbm(p.xy * 1.1));
        vec3 q2 = o + d * (t + 0.5 / -d.z);
        float deep = length(q2.xy - EYE);
        vec3 through = deep < EYE_R ? dawn(q2.xy) : mix(vec3(1.0, 0.74, 0.5), vec3(0.5, 0.28, 0.2), clamp((deep - EYE_R) * 1.4, 0.0, 1.0)) * (0.55 + 0.45 * smoothstep(-1.0, 1.0, -q.y / EYE_R));
        col = mix(through, col, smoothstep(EYE_R - aa, EYE_R + aa, rr));
        // A thin edge of brass round it.
        col = mix(col, vec3(0.98, 0.8, 0.52), smoothstep(0.035 + aa, 0.035 - aa, abs(rr - EYE_R - 0.035)) * 0.9);
      } else col = plaster * 0.8;
    } else if (t == tx) {
      // Timber slats, a line of warm light between every few of them.
      float slat = fract(p.z / 0.17);
      float edge = smoothstep(0.0, 0.12, slat) * smoothstep(1.0, 0.8, slat);
      col = mix(vec3(0.05, 0.034, 0.028), vec3(0.23, 0.145, 0.095) * (0.75 + 0.5 * hash(vec2(floor(p.z / 0.17), 2.0))), edge);
      col *= 0.8 + 0.2 * noise(vec2(p.z * 30.0, p.y * 1.3));
      float strip = abs(fract(p.z / 3.2 + 0.5) - 0.5) * 3.2;
      float tall = smoothstep(0.1, 0.5, p.y) * smoothstep(HALL.y - 0.1, HALL.y - 0.9, p.y);
      col *= 0.55 + 1.1 * exp(-strip * 1.5) * tall + 0.5 * smoothstep(5.0, -9.0, p.z);
      col += warm * smoothstep(0.035, 0.012, strip) * tall * 0.95 + warm * exp(-strip * 5.5) * tall * 0.13;
      // Wall bars along the left.
      if (p.x < 0.0 && p.z > -6.6 && p.z < -2.4) {
        float bay = abs(fract((p.z + 6.6) / 1.4) - 0.5) * 1.4;
        float post = step(0.63, bay) * step(p.y, 2.75);
        float bar = step(abs(fract(p.y / 0.21) - 0.5) * 0.21, 0.026) * step(0.2, p.y) * step(p.y, 2.65);
        col = mix(col, vec3(0.52, 0.34, 0.2) * (0.5 + 0.6 * smoothstep(0.0, 3.0, p.y)), max(post, bar) * 0.95);
      }
    } else {
      col = vec3(0.07, 0.06, 0.06);
      // A ring of light overhead.
      float halo = abs(length(p.xz - vec2(0.0, -1.5)) - 2.1);
      col += warm * (smoothstep(0.06, 0.02, halo) + 0.2 * exp(-halo * 2.6));
    }

    // The rack, before the window: steel uprights and bars at three heights, dip handles, a pair of rings.
    float zb = t;
    vec3 L = normalize(vec3(-0.15, 0.3, -1.0)), steel = vec3(0.075, 0.07, 0.075), hot = vec3(1.0, 0.72, 0.46) * 0.95;
    if (d.z < 0.0 && abs((o + d * ((-5.4 - o.z) / d.z)).x) < 4.2) {
      rod(o, d, vec3(-1.75, 0.0, -6.5), vec3(-1.75, 2.95, -6.5), 0.045, L, steel, hot, col, zb);
      rod(o, d, vec3(1.75, 0.0, -6.5), vec3(1.75, 2.95, -6.5), 0.045, L, steel, hot, col, zb);
      rod(o, d, vec3(-1.75, 2.95, -6.5), vec3(1.75, 2.95, -6.5), 0.045, L, steel, hot, col, zb);
      for (int i = 0; i < 2; i++) {
        float x = i == 0 ? -1.75 : 1.75;
        rod(o, d, vec3(x, 2.95, -6.5), vec3(x, 2.95, -5.2), 0.04, L, steel, hot, col, zb);
        rod(o, d, vec3(x, 0.0, -5.2), vec3(x, 2.95, -5.2), 0.05, L, steel, hot, col, zb);
        float rx = i == 0 ? -1.32 : -0.72;
        rod(o, d, vec3(rx, 2.95, -5.9), vec3(rx + 0.02 * sin(uTime * 0.9 + rx), 1.95, -5.9), 0.012, L, vec3(0.2, 0.17, 0.14), hot * 0.4, col, zb);
        if (uPair < 0.5) rod(o, d, vec3(i == 0 ? 0.68 : 1.48, 2.28, -5.2), vec3(i == 0 ? 0.68 : 1.48, 2.06, -5.2), 0.009, L, steel, hot, col, zb);
      }
      rod(o, d, vec3(-1.75, 2.95, -5.2), vec3(1.75, 2.95, -5.2), 0.045, L, steel, hot, col, zb);
      rod(o, d, vec3(-1.75, 2.28, -5.2), vec3(1.75, 2.28, -5.2), 0.03, L, vec3(0.14, 0.13, 0.13), hot, col, zb);
      // The rings, wooden.
      float tr = (-5.9 - o.z) / d.z;
      if (tr > 0.0 && tr < zb) {
        vec2 r = (o + d * tr).xy;
        for (int i = 0; i < 2; i++) {
          float rx = i == 0 ? -1.32 : -0.72, x = rx + 0.02 * sin(uTime * 0.9 + rx);
          float ringd = abs(length(r - vec2(x, 1.83)) - 0.115);
          col = mix(col, vec3(0.5, 0.33, 0.19) * 0.8, 1.0 - smoothstep(0.02 - uPix * tr, 0.02 + uPix * tr, ringd));
        }
      }
      // Dip handles, out from the right-hand post, and a low bar on the left.
      rod(o, d, vec3(1.75, 1.2, -5.2), vec3(1.75, 1.2, -4.4), 0.028, L, steel, hot, col, zb);
      rod(o, d, vec3(2.35, 1.2, -5.2), vec3(2.35, 1.2, -4.4), 0.028, L, steel, hot, col, zb);
      rod(o, d, vec3(2.35, 0.0, -5.2), vec3(2.35, 1.2, -5.2), 0.04, L, steel, hot, col, zb);
      rod(o, d, vec3(-1.75, 1.0, -5.2), vec3(-3.0, 1.0, -5.2), 0.028, L, steel, hot, col, zb);
      rod(o, d, vec3(-3.0, 0.0, -5.2), vec3(-3.0, 1.0, -5.2), 0.04, L, steel, hot, col, zb);
      // The name, on a plate hung from the bar.
      float tp = (-5.16 - o.z) / d.z;
      if (tp > 0.0 && tp < zb + 0.2) {
        vec2 at = (o + d * tp).xy - nameAt();
        float plate = (1.0 - smoothstep(0.52 - uPix * tp, 0.52 + uPix * tp, abs(at.x))) * (1.0 - smoothstep(0.185 - uPix * tp, 0.185 + uPix * tp, abs(at.y)));
        vec4 name = wordmark(at + vec2(0.0, 0.008), 0.8);
        vec3 face = vec3(0.055, 0.048, 0.05) + warm * 0.03 * breath;
        face += warm * 0.24 * exp(-abs(at.y) * 9.0) * exp(-at.x * at.x * 2.4);
        col = mix(col, mix(face, name.rgb * (0.96 + 0.06 * breath), name.a), plate);
      }
    }
    return col;
  }
#endif

#if SCENE == 9
  // ── Aura outside ─────────────────────────────────────────────────────────
  const vec3 SUN = normalize(vec3(0.105, 0.05, -1.0));
  vec3 evening(vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0));
    float toSun = max(0.0, dot(d, SUN));
    vec3 c = mix(vec3(1.0, 0.62, 0.36), vec3(0.8, 0.4, 0.42), smoothstep(0.0, 0.1, el));
    c = mix(c, vec3(0.4, 0.28, 0.5), smoothstep(0.06, 0.24, el));
    c = mix(c, vec3(0.13, 0.15, 0.34), smoothstep(0.18, 0.6, el));
    // Away from the sun the evening is further on.
    c = mix(c, mix(vec3(0.42, 0.3, 0.46), vec3(0.14, 0.17, 0.36), smoothstep(0.0, 0.3, el)), smoothstep(0.2, -0.7, dot(d, SUN)));
    c += vec3(1.0, 0.7, 0.36) * (pow(toSun, 60.0) * 0.4 + pow(toSun, 900.0) * 0.8);
    c = mix(c, vec3(1.3, 1.2, 0.98), smoothstep(0.99938, 0.99956, dot(d, SUN)));
    // Long thin cloud, lit from underneath.
    vec2 ring = normalize(d.xz + 1e-5);
    float streak = fbm(vec2(ring.x * 2.2 + el * 3.0 + uTime * 0.006, el * 26.0 + ring.y));
    float cloud = smoothstep(0.5, 0.74, streak) * smoothstep(0.015, 0.06, el) * smoothstep(0.5, 0.2, el);
    c = mix(c, mix(vec3(0.46, 0.24, 0.4), vec3(1.0, 0.6, 0.42), pow(toSun, 3.0)), cloud * 0.75);
    return c;
  }
#endif

#if SCENE == 10
  // ── The pit ──────────────────────────────────────────────────────────────
  // One row of the crowd: heads, shoulders, arms thrown up, boards held over them. Laid over what is behind.
  void row(vec3 o, vec3 d, float k, inout vec3 col) {
    float R = 9.9 + 1.25 * k, base = 0.98 + 0.66 * k;
    float t = cylinder(o, d, R);
    vec3 p = o + d * t;
    if (p.y < base - 0.2 || p.y > base + 1.5) return;
    float N = floor(6.28318 * R / 0.6);
    float u = (atan(p.x, -p.z) / 6.28318 + 0.5) * N;
    float id = mod(floor(u), N), x = (fract(u) - 0.5) * 0.6;
    float h1 = hash(vec2(id, k)), h2 = hash(vec2(id + 31.0, k)), h3 = hash(vec2(id + 77.0, k)), h4 = hash(vec2(id + 11.0, k + 5.0));
    float loud = step(0.42, h2);
    float y = p.y - base - loud * abs(sin(uTime * (1.6 + 1.6 * h3) + h1 * 6.28)) * 0.06;
    float px = uPix * t * 1.4, dim = pow(0.66, k) * 0.95;
    x -= (h1 - 0.5) * 0.12;
    vec3 cloth = h3 < 0.28 ? vec3(0.34, 0.1, 0.09) : h3 < 0.5 ? vec3(0.5, 0.45, 0.37) : h3 < 0.75 ? vec3(0.17, 0.17, 0.2) : vec3(0.29, 0.21, 0.15);
    vec3 skin = mix(vec3(0.64, 0.49, 0.39), vec3(0.42, 0.29, 0.22), step(0.6, h4));
    vec3 line = vec3(0.035, 0.028, 0.026);
    // Arms up.
    if (loud > 0.5) {
      float side = sign(x + 1e-4);
      vec2 a = vec2(0.16, 0.4), b = vec2(0.2 + 0.05 * h4, 0.94), q = vec2(abs(x), y);
      float s = clamp(dot(q - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
      float arm = length(q - mix(a, b, s)) - 0.042;
      if (side > 0.0 || h4 > 0.35) { col = mix(col, line * dim, 1.0 - smoothstep(0.016, 0.016 + px, arm)); col = mix(col, skin * dim, 1.0 - smoothstep(0.0, px, arm)); }
    }
    float body = max(abs(x) - 0.2 + 0.35 * max(0.0, y - 0.28), y - 0.44);
    col = mix(col, line * dim, 1.0 - smoothstep(0.016, 0.016 + px, body));
    col = mix(col, cloth * dim * (0.7 + 0.3 * smoothstep(0.0, 0.4, y)), 1.0 - smoothstep(0.0, px, body));
    float head = length(vec2(x, (y - 0.56) * 0.86)) - 0.1;
    col = mix(col, line * dim, 1.0 - smoothstep(0.016, 0.016 + px, head));
    col = mix(col, skin * dim, 1.0 - smoothstep(0.0, px, head));
    float hair = max(head, 0.55 + 0.05 * h1 - y - 0.0);
    col = mix(col, vec3(0.06, 0.045, 0.04) * (0.4 + dim), 1.0 - smoothstep(0.0, px, hair));
    // Boards, red or bone, with a ring brushed on them.
    if (h4 > 0.6 && loud > 0.5) {
      float tilt = (h1 - 0.5) * 0.5 + 0.05 * sin(uTime * 1.3 + h2 * 6.28);
      vec2 q = vec2(x, y - 1.12); q = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt)) * q;
      float card = max(abs(q.x) - 0.2, abs(q.y) - 0.16);
      vec3 face = h2 > 0.72 ? vec3(0.62, 0.13, 0.09) : vec3(0.72, 0.66, 0.55);
      vec3 mark = h2 > 0.72 ? vec3(0.8, 0.72, 0.6) : vec3(0.6, 0.12, 0.08);
      face = mix(face, mark, 1.0 - smoothstep(0.022, 0.022 + px, abs(length(q) - 0.085)));
      col = mix(col, line * dim, 1.0 - smoothstep(0.016, 0.016 + px, card));
      col = mix(col, face * dim, 1.0 - smoothstep(0.0, px, card));
    }
  }
#endif

#if SCENE == 11 || SCENE == 12
  // ── Universe Tournament ──────────────────────────────────────────────────
  const float DISC = 8.6;
  // The sky all round, above and below, laid out flat from straight underneath so that it has no seam.
  vec2 lay(vec3 d) { return d.xz / (1.06 + d.y); }
  vec3 nebula(vec3 d) {
    vec2 p = lay(d) * 1.9;
    vec2 w = vec2(fbm(p + vec2(uTime * 0.012, 3.0)), fbm(p * 1.1 + vec2(7.0, -uTime * 0.01)));
    float a = fbm(p * 1.5 + w * 2.6), b = fbm(p * 2.6 - w * 2.0 + 5.0);
    vec3 c = vec3(0.03, 0.028, 0.07);
    c = mix(c, vec3(0.3, 0.1, 0.42), smoothstep(0.38, 0.78, a) * 0.9);
    c = mix(c, vec3(0.05, 0.4, 0.46), smoothstep(0.34, 0.8, b) * 0.85);
    c += vec3(0.95, 0.4, 0.2) * pow(smoothstep(0.5, 0.86, a * 0.6 + w.x * 0.45), 2.0) * 0.55;
    c *= 0.55 + 0.75 * smoothstep(0.28, 0.7, w.y);
    vec2 sp = lay(d) * 95.0, cell = floor(sp);
    vec2 off = fract(sp) - 0.5 - (vec2(hash(cell + 1.0), hash(cell + 2.0)) - 0.5) * 0.7;
    c += vec3(1.0, 0.95, 0.88) * smoothstep(0.13, 0.0, length(off)) * step(0.93, hash(cell)) * (0.6 + 0.4 * sin(uTime * (0.8 + 2.0 * hash(cell + 3.0)) + hash(cell + 5.0) * 6.28));
    return c;
  }
#endif
`,eS=`
#elif SCENE == 8
  o.xz = clamp(o.xz, -HALL.xz + 0.4, HALL.xz - 0.4);
  o.y = clamp(o.y, 0.05, HALL.y - 0.3);
  float breath = 0.5 + 0.5 * sin(uTime * 0.7);
  vec3 toSun = normalize(vec3(-0.03, 0.22, -1.0));
  float tFloor = d.y < 0.0 ? -o.y / d.y : 1e5;
  vec3 pf = o + d * tFloor;
  if (d.y < 0.0 && abs(pf.x) < HALL.x && abs(pf.z) < HALL.z) {
    // Polished stone: large slabs, the window's light lying across them, the hall mirrored in it.
    vec2 slab = abs(fract(pf.xz / vec2(1.6, 1.6)) - 0.5) * 1.6;
    float joint = smoothstep(0.794 - uPix * tFloor, 0.798, max(slab.x, slab.y));
    vec3 stone = vec3(0.1, 0.086, 0.085) * (0.8 + 0.4 * fbm(pf.xz * 1.7)) * (0.92 + 0.16 * hash(floor(pf.xz / 1.6)));
    stone *= 1.0 - 0.35 * joint;
    vec3 q = pf + toSun * ((-HALL.z - pf.z) / toSun.z);
    float soft = 0.06 + 0.03 * (pf.z + HALL.z);
    float patchy = 1.0 - smoothstep(EYE_R - soft, EYE_R + soft, length(q.xy - EYE));
    // The bars of the rack lie in it as shadow.
    vec3 s = pf + toSun * ((-5.2 - pf.z) / toSun.z);
    float bars = pf.z > -5.2 ? smoothstep(0.02, 0.09, min(abs(abs(s.x) - 1.75), min(abs(s.y - 2.28), abs(s.y - 2.95)))) : 1.0;
    if (pf.z > -5.2) bars *= 1.0 - 0.9 * step(abs(s.x - nameAt().x), 0.52) * step(abs(s.y - nameAt().y), 0.185);
    stone += vec3(1.0, 0.64, 0.38) * patchy * (0.1 + 0.9 * bars) * 0.34 * (0.85 + 0.3 * fbm(pf.xz * 1.7));
    float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
    vec3 seen = inside(pf + vec3(0.0, 0.002, 0.0), vec3(d.x, -d.y, d.z), breath);
    col = stone + seen * (0.1 + 0.42 * graze) * (1.0 - 0.5 * joint);
  } else col = inside(o, d, breath);
  // The light in the air, and dust in it.
  vec3 toEye = normalize(vec3(EYE.x, EYE.y, -HALL.z) - o);
  col += vec3(1.0, 0.66, 0.38) * pow(max(0.0, dot(d, toEye)), 18.0) * (0.1 + 0.02 * breath);
  col += vec3(1.0, 0.82, 0.6) * (specks(uv, 5.0, vec2(uTime * 0.018, uTime * 0.03), 0.055, 1.0) + specks(uv, 9.0, vec2(-uTime * 0.014, uTime * 0.026), 0.045, 5.0)) * 0.2;

#elif SCENE == 9
  o.y = max(o.y, 0.05);
  vec3 toSun = normalize(vec3(SUN.x, 0.2, SUN.z));
  float edge = -7.2;
  float tb = 1e5;
  // What is seen over the terrace only; the stones underfoot cover the rest.
  bool deck = down && g.z > edge && abs(g.x) < 9.5 && g.z < 14.0;
  if (!deck) {
  col = evening(d);
  // Headlands, one behind the other, paler the further off.
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float side = smoothstep(-0.25, 0.75, d.x + 0.12 * k - 0.1) ;
    float ridge = (0.012 + 0.05 * noise(ring * (2.2 + 1.3 * k) + 4.0 * k + 1.0) + 0.012 * noise(ring * (11.0 + 5.0 * k))) * (0.18 + 0.82 * side) - 0.006 * k;
    vec3 tone = mix(vec3(0.66, 0.4, 0.43), vec3(0.2, 0.14, 0.24), k / 2.0);
    col = mix(col, mix(tone, vec3(0.95, 0.56, 0.38), 0.4 * smoothstep(ridge, 0.0, el)), smoothstep(ridge, ridge - 0.003, el) * step(-0.002, el));
  }
  if (down) {
    // The sea, a long way below, and the sun's road on it.
    float ts = -(o.y + 16.0) / d.y;
    vec3 w = o + d * ts;
    float swell = noise(w.xz * vec2(0.1, 0.3) + vec2(0.0, uTime * 0.25)) + 0.6 * noise(w.xz * vec2(0.28, 0.8) - vec2(0.0, uTime * 0.4));
    vec3 n = normalize(vec3((noise(w.xz * vec2(0.22, 0.6) + uTime * 0.2) - 0.5) * 0.16, 1.0, (noise(w.xz * vec2(0.2, 0.7) - uTime * 0.24 + 8.0) - 0.5) * 0.2));
    vec3 r = reflect(d, n); r.y = abs(r.y);
    float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 4.0);
    vec3 sea = mix(vec3(0.06, 0.09, 0.17), evening(normalize(r)), 0.2 + 0.6 * graze) * (0.82 + 0.14 * swell);
    float road = exp(-pow(wrap(atan(d.x, -d.z) - atan(SUN.x, -SUN.z)) * 7.0, 2.0));
    sea += vec3(1.0, 0.7, 0.4) * road * smoothstep(0.62, 0.95, noise(w.xz * vec2(0.35, 1.5) + vec2(0.0, uTime * 0.7))) * 0.75;
    col = mix(sea, vec3(0.94, 0.58, 0.42), smoothstep(150.0, 1500.0, ts) * 0.55);
  }
  }
  // The terrace: stone slabs up to a low wall, the last sun lying along them.
  if (deck) {
    tb = -o.y / d.y;
    vec2 slab = g.xz / vec2(1.5, 0.95); slab.x += 0.5 * mod(floor(slab.y), 2.0);
    vec2 f = abs(fract(slab) - 0.5) * vec2(1.5, 0.95);
    float joint = max(smoothstep(0.735, 0.742, f.x), smoothstep(0.46, 0.467, f.y)) * smoothstep(30.0, 6.0, away);
    vec3 stone = mix(vec3(0.34, 0.27, 0.26), vec3(0.46, 0.36, 0.32), hash(floor(slab))) * (0.78 + 0.4 * fbm(g.xz * 2.3));
    stone *= 1.0 - 0.5 * joint;
    // Moss and small grass in the joints, shadow of the wall at the far end, sheen towards the sun.
    stone = mix(stone, vec3(0.2, 0.22, 0.12), joint * step(0.55, noise(g.xz * 1.3)) * 0.8);
    float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
    stone += vec3(1.0, 0.56, 0.3) * graze * pow(max(0.0, dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(SUN.x, 0.0, SUN.z)))), 14.0) * 0.45;
    stone *= mix(0.45, 1.0, smoothstep(edge, edge + 3.0, g.z));
    col = stone;
  }
  // The low wall at the edge.
  vec3 nb;
  float tw = box(o, d, vec3(0.0, 0.2, edge - 0.2), vec3(9.5, 0.24, 0.2), 0.0, nb);
  if (tw > 0.0 && tw < tb) {
    tb = tw;
    vec3 p = o + d * tw;
    vec3 stone = vec3(0.3, 0.23, 0.23) * (0.8 + 0.4 * fbm(p.xy * 3.0 + p.z));
    col = stone * (nb.y > 0.5 ? 1.5 : 0.55) + vec3(1.0, 0.6, 0.36) * step(0.5, nb.y) * 0.25;
  }
  // A standing stone, with the name set into it in brass: to one side of an athlete; taller and between them, its name
  // over their shoulders, when two stand side by side.
  vec2 foot = mix(vec2(-1.4, -5.6), vec2(0.0, -5.6), uPair);
  float lean = mix(-0.14, 0.0, uPair), tall = mix(1.0, 1.34, uPair);
  float tm = box(o, d, vec3(foot.x, tall - 0.02, foot.y), vec3(0.46, tall, 0.12), lean, nb);
  if (tm > 0.0 && tm < tb) {
    tb = tm;
    vec3 p = o + d * tm;
    vec3 stone = vec3(0.21, 0.165, 0.175) * (0.75 + 0.5 * fbm(p.xy * 2.6));
    col = stone * (0.75 + 0.25 * smoothstep(0.0, 2.0, p.y));
    if (abs(nb.z) > 0.5) {
      float cs = cos(lean), sn = sin(lean);
      vec2 at = vec2((mat2(cs, -sn, sn, cs) * (p.xz - foot)).x, p.y - mix(1.5, 2.28, uPair));
      vec4 name = wordmark(at, 0.68);
      col += vec3(1.0, 0.62, 0.3) * 0.16 * exp(-dot(at, at) * 7.0);
      col = mix(col, vec3(1.0, 0.8, 0.5) * (0.92 + 0.08 * sin(uTime * 0.7)), name.a);
    } else col += vec3(1.0, 0.56, 0.32) * max(0.0, dot(nb, toSun)) * 0.5;
  }
  // The rack: three bars at their own heights, and dip bars in front.
  {
    vec3 L = toSun, steel = vec3(0.07, 0.06, 0.075), hot = vec3(1.0, 0.62, 0.34) * 1.1;
    float zb = tb;
    rod(o, d, vec3(0.95, 0.0, -5.6), vec3(0.95, 2.5, -5.6), 0.05, L, steel, hot, col, zb);
    rod(o, d, vec3(2.45, 0.0, -5.6), vec3(2.45, 2.5, -5.6), 0.05, L, steel, hot, col, zb);
    rod(o, d, vec3(3.95, 0.0, -5.6), vec3(3.95, 2.15, -5.6), 0.05, L, steel, hot, col, zb);
    rod(o, d, vec3(0.95, 2.42, -5.6), vec3(2.45, 2.42, -5.6), 0.03, L, steel, hot, col, zb);
    rod(o, d, vec3(2.45, 2.08, -5.6), vec3(3.95, 2.08, -5.6), 0.03, L, steel, hot, col, zb);
    rod(o, d, vec3(0.95, 1.35, -5.6), vec3(2.45, 1.35, -5.6), 0.026, L, steel, hot, col, zb);
    for (int i = 0; i < 2; i++) {
      float z = i == 0 ? -4.5 : -5.05;
      rod(o, d, vec3(1.15, 1.15, z), vec3(2.35, 1.15, z), 0.028, L, steel, hot, col, zb);
      rod(o, d, vec3(1.25, 0.0, z), vec3(1.25, 1.15, z), 0.034, L, steel, hot, col, zb);
      rod(o, d, vec3(2.25, 0.0, z), vec3(2.25, 1.15, z), 0.034, L, steel, hot, col, zb);
    }
  }
  // Gulls, a long way off.
  for (int i = 0; i < 4; i++) {
    float k = float(i);
    vec2 q = vec2(wrap(atan(d.x, -d.z) - (mod(uTime * (0.008 + 0.002 * k) + 0.21 * k, 0.9) - 0.45)), el - 0.062 - 0.016 * k - 0.006 * sin(uTime * 0.5 + k * 2.0)) * 105.0;
    float flap = 0.28 + 0.2 * sin(uTime * 3.0 + k * 1.7);
    float wing = abs(q.y - flap * (abs(q.x) - 0.35 * q.x * q.x)) - 0.045;
    col = mix(col, vec3(0.3, 0.18, 0.25), 0.8 * (1.0 - smoothstep(0.0, 0.12, wing)) * step(abs(q.x), 0.75) * step(1e4, tb + 1e4 * step(9.0, tb)));
  }
  col += vec3(1.0, 0.8, 0.55) * (specks(uv, 5.0, vec2(uTime * 0.05, uTime * 0.012), 0.04, 2.0) + specks(uv, 9.0, vec2(uTime * 0.035, -uTime * 0.01), 0.035, 6.0)) * 0.3;

#elif SCENE == 10
  o = within(o, 8.0);
  o.y = max(o.y, 0.05);
  float tw = cylinder(o, d, 8.6);
  float tf = d.y < 0.0 ? -o.y / d.y : 1e5;
  vec3 p = o + d * tw;
  if (tf < tw) {
    // Sand, raked by feet, hard light in the middle of it.
    vec3 q = o + d * tf;
    float r = length(q.xz);
    float grain = fbm(q.xz * 1.6) * 0.6 + 0.4 * noise(q.xz * 11.0);
    vec3 sand = mix(vec3(0.34, 0.27, 0.19), vec3(0.62, 0.52, 0.39), grain);
    // Scuffs, drawn like strokes of a dry brush.
    float scuff = smoothstep(0.66, 0.8, noise(vec2(dot(q.xz, vec2(0.8, 0.6)) * 0.7, dot(q.xz, vec2(-0.6, 0.8)) * 5.0)));
    sand *= 1.0 - 0.22 * scuff * smoothstep(16.0, 4.0, tf);
    sand *= 0.3 + 0.85 * exp(-r * r * 0.03);
    sand *= 1.0 - 0.45 * smoothstep(7.4, 8.6, r);
    col = sand;
  } else if (p.y < 1.42) {
    // Planks, upright, held by two bands; a ring brushed on them every so often.
    float th = atan(p.x, -p.z);
    float u = th * 8.6;
    float N = floor(6.28318 * 8.6 / 0.42), pl = (th / 6.28318 + 0.5) * N, id = floor(pl);
    vec3 wood = mix(vec3(0.36, 0.23, 0.13), vec3(0.54, 0.37, 0.22), hash(vec2(id, 1.0)));
    wood *= 0.72 + 0.4 * noise(vec2(pl * 7.0, p.y * 1.4 + id * 3.0));
    float gap = abs(fract(pl) - 0.5);
    wood *= 1.0 - 0.8 * smoothstep(0.455, 0.49, gap);
    float bandY = min(abs(p.y - 0.28), abs(p.y - 1.14));
    wood = mix(wood, vec3(0.075, 0.066, 0.062), 1.0 - smoothstep(0.055, 0.065, bandY));
    float nail = length(vec2((fract(pl) - 0.5) * 0.42, bandY));
    wood = mix(wood, vec3(0.3, 0.26, 0.23), 1.0 - smoothstep(0.014, 0.02, nail));
    // The brush ring: thick where the brush was set down, thin where it left.
    float mk = mod(th, 6.28318 / 16.0) - 3.14159 / 16.0;
    vec2 q = vec2(mk * 8.6, p.y - 0.71);
    float a = atan(q.y, q.x) / 6.28318 + 0.5;
    float dry = noise(vec2(a * 34.0, length(q) * 40.0));
    float stroke = abs(length(q) - 0.3) - mix(0.02, 0.06, a) * (0.75 + 0.4 * noise(vec2(a * 9.0, 3.0)));
    wood = mix(wood, vec3(0.52, 0.09, 0.06), (1.0 - smoothstep(0.0, 0.012, stroke)) * step(0.06, a) * (a > 0.75 ? step(0.45 * (a - 0.75) * 4.0, dry) : 1.0) * 0.9);
    wood *= 0.55 + 0.45 * smoothstep(0.0, 0.5, p.y);
    col = wood * 0.95;
    col = mix(col, vec3(0.03, 0.024, 0.022), smoothstep(1.375, 1.39, p.y));
  } else {
    // The stands, going up into the dark; pillars; lamps.
    float t2 = cylinder(o, d, 17.5);
    vec3 s = o + d * t2;
    float th = atan(s.x, -s.z);
    float tier = floor(s.y / 0.62);
    float N = 150.0;
    vec2 seat = vec2(fract((th / 6.28318 + 0.5) * N + 0.5 * mod(tier, 2.0)) - 0.5, fract(s.y / 0.62) - 0.4);
    float who = hash(vec2(floor((th / 6.28318 + 0.5) * N + 0.5 * mod(tier, 2.0)), tier));
    float up = smoothstep(9.5, 2.5, s.y);
    col = vec3(0.062, 0.038, 0.034) * (0.5 + 0.8 * up);
    col = mix(col, mix(vec3(0.2, 0.1, 0.08), vec3(0.15, 0.13, 0.13), step(0.5, who)) * (0.35 + 0.8 * up), (1.0 - smoothstep(0.2, 0.3, length(seat * vec2(1.0, 1.15)))) * step(0.18, who));
    float pillar = abs(fract(th / 6.28318 * 14.0) - 0.5) / 14.0 * 6.28318 * 17.5;
    col = mix(col, vec3(0.17, 0.155, 0.15) * (0.4 + 0.6 * smoothstep(0.0, 0.9, pillar)) * (0.45 + 0.7 * up), 1.0 - smoothstep(0.62, 0.66, pillar));
    // Long cloths hanging from them, red.
    float hang = 1.0 - smoothstep(0.36, 0.39, pillar + 0.03 * sin(s.y * 2.0 + uTime * 0.7));
    col = mix(col, vec3(0.42, 0.07, 0.05) * (0.45 + 0.6 * up), hang * step(2.6, s.y) * step(s.y, 6.2));
    col = mix(col, vec3(0.72, 0.64, 0.52) * (0.45 + 0.6 * up), hang * (1.0 - smoothstep(0.05, 0.08, abs(length(vec2((fract(th / 6.28318 * 14.0) - 0.5) / 14.0 * 6.28318 * 17.5, s.y - 4.7)) - 0.22))));
    float lampAt = abs(fract(th / 6.28318 * 14.0 + 0.5) - 0.5) / 14.0 * 6.28318 * 17.5;
    float glow = length(vec2(lampAt, s.y - 7.4));
    col += vec3(1.0, 0.86, 0.62) * ((1.0 - smoothstep(0.24, 0.3, glow)) + 0.22 * exp(-glow * 0.9));
    // Dots in the dark parts, as a screen of ink.
    vec2 hp = mat2(0.866, -0.5, 0.5, 0.866) * gl_FragCoord.xy / max(3.0, uHigh / 210.0);
    float dots = length(fract(hp) - 0.5);
    col *= 1.0 - 0.4 * smoothstep(0.42, 0.3, dots) * smoothstep(0.34, 0.06, dot(col, vec3(0.333)));
    for (int k = 4; k >= 0; k--) row(o, d, float(k), col);
  }
  // Breath and dust hanging in the light.
  float smoke = fbm(uv * vec2(1.6, 1.0) + vec2(uTime * 0.03, -uTime * 0.05) + fbm(uv * 1.4 - uTime * 0.02));
  col = mix(col, vec3(0.72, 0.66, 0.58), smoothstep(0.52, 0.85, smoke) * 0.13);
  col += vec3(1.0, 0.86, 0.66) * (specks(uv, 6.0, vec2(uTime * 0.03, -uTime * 0.02), 0.04, 3.0) + specks(uv, 10.0, vec2(-uTime * 0.02, uTime * 0.02), 0.035, 8.0)) * 0.16;

#elif SCENE == 11 || SCENE == 12
  o = within(o, DISC - 0.3);
  o.y = max(o.y, 0.05);
  bool paper = SCENE == 12;
  vec3 sheet = vec3(0.914, 0.906, 0.886);
  vec3 sunAt = normalize(vec3(0.118, 0.112, -1.0));
  // The disc covers most of the picture; the sky is worked out only where it shows.
  bool onDisc = down && length(g.xz) < DISC;
  if (onDisc) col = sheet;
  else if (paper) {
    // The same sky in grey wash.
    vec2 q = lay(d) * 1.7;
    float w = fbm(q + vec2(uTime * 0.01, 0.0)), a = fbm(q * 1.5 + w * 2.2);
    col = mix(sheet, vec3(0.56, 0.56, 0.6), smoothstep(0.46, 0.86, a) * 0.55 * (0.4 + 0.6 * smoothstep(0.5, -0.1, el)));
    vec2 sp = lay(d) * 34.0, cell = floor(sp);
    col = mix(col, vec3(0.25, 0.25, 0.29), smoothstep(0.1, 0.05, length(fract(sp) - 0.5 - (vec2(hash(cell), hash(cell + 2.0)) - 0.5) * 0.6)) * step(0.9, hash(cell + 4.0)) * 0.6);
  } else col = nebula(d);
  // A world with a ring, its sun coming up behind it.
  if (!onDisc) {
    vec3 X = normalize(cross(vec3(0.0, 1.0, 0.0), sunAt)), Y = cross(sunAt, X);
    vec2 q = vec2(dot(d, X), dot(d, Y)) / max(0.05, dot(d, sunAt));
    q.x = -q.x;
    if (dot(d, sunAt) > 0.0) {
      float R = 0.062, r = length(q);
      vec2 lean = mat2(0.94, -0.34, 0.34, 0.94) * q;
      float halo = length(vec2(lean.x, lean.y * 4.2));
      float band = smoothstep(0.09, 0.093, halo) * smoothstep(0.134, 0.131, halo) * (0.55 + 0.45 * noise(vec2(halo * 260.0, 1.0)));
      float front = step(lean.y, 0.0);
      vec3 ringTone = paper ? vec3(0.3, 0.3, 0.34) : vec3(0.95, 0.66, 0.42);
      if (!paper) col += vec3(1.0, 0.56, 0.26) * exp(-length(q - vec2(0.036, 0.036)) * 13.0) * 0.6;
      col = mix(col, ringTone, band * (1.0 - front) * 0.7);
      float world = 1.0 - smoothstep(R - 0.001, R + 0.001, r);
      vec3 n = vec3(q / R, sqrt(max(0.0, 1.0 - r * r / (R * R))));
      float lit = smoothstep(-0.1, 0.75, dot(n, normalize(vec3(0.75, 0.62, -0.05))));
      float stripe = noise(vec2(lean.y * 100.0, lean.x * 9.0 + uTime * 0.02));
      vec3 face = paper ? mix(vec3(0.4, 0.4, 0.44), sheet, 0.25 + 0.75 * lit) : mix(vec3(0.05, 0.035, 0.09), mix(vec3(0.95, 0.5, 0.24), vec3(1.0, 0.82, 0.56), stripe), lit);
      col = mix(col, face, world);
      if (!paper) col += vec3(1.0, 0.8, 0.5) * exp(-pow((r - R) * 210.0, 2.0)) * smoothstep(-0.2, 0.9, dot(normalize(q + 1e-5), vec2(0.77, 0.64))) * 0.9;
      col = mix(col, ringTone, band * front * 0.85);
    }
  }
  // Rock adrift, near and far, lit along one side.
  if (!onDisc) for (int i = 0; i < 7; i++) {
    float k = float(i);
    float a = k * 0.8976 + 0.5 + 0.3 * hash(vec2(k, 1.0)), e = -0.1 + 0.3 * hash(vec2(k, 2.0)) + 0.008 * sin(uTime * 0.5 + k * 1.9);
    vec2 q = vec2(wrap(az - a) * cos(el), el - e) / (0.03 + 0.035 * hash(vec2(k, 3.0)));
    float lump = length(q * vec2(1.0, q.y > 0.0 ? 1.9 : 0.9)) - 0.75 - 0.35 * (noise(q * 2.3 + k * 7.0) - 0.5) - 0.12 * (noise(q * 8.0 + k) - 0.5);
    if (lump < 0.1) {
      vec3 rock = paper ? mix(vec3(0.5, 0.5, 0.53), sheet * 0.96, step(0.0, q.y) * 0.8) : mix(vec3(0.07, 0.055, 0.1), vec3(0.5, 0.33, 0.27), smoothstep(-0.1, 0.5, q.y + 0.3 * noise(q * 5.0)));
      if (paper) col = mix(col, vec3(0.16, 0.16, 0.19), 1.0 - smoothstep(0.05, 0.09, lump));
      col = mix(col, rock, 1.0 - smoothstep(0.0, 0.05, lump));
    }
  }
  float td = d.y < 0.0 ? -o.y / d.y : 1e5;
  float r = length(g.xz), aa = uPix * td;
  // Light coming up round the rim of the disc from underneath.
  if (d.y < 0.0) {
    float beyond = r - DISC;
    if (!paper) col += vec3(1.0, 0.5, 0.16) * exp(-max(0.0, beyond) * 1.1) * 0.75 * (0.85 + 0.15 * sin(uTime * 1.1));
    if (r < DISC) {
      float th = atan(g.x, -g.z);
      // Six bands of cut stone, each with its own number of blocks, two tones to a band.
      float bandN = floor(r / 1.43), blocks = 6.0 + 6.0 * bandN;
      float bl = (th / 6.28318 + 0.5) * blocks + 0.5 * mod(bandN, 2.0);
      float tone = hash(vec2(mod(floor(bl), blocks), bandN));
      float alt = mod(floor(bl) + bandN, 2.0);
      vec3 stone = mix(vec3(0.15, 0.15, 0.2), vec3(0.4, 0.34, 0.32), alt * 0.75 + 0.25 * tone);
      if (mod(bandN, 3.0) == 1.0) stone = mix(vec3(0.2, 0.13, 0.13), vec3(0.42, 0.27, 0.2), alt * 0.7 + 0.3 * tone);
      stone *= 0.72 + 0.5 * fbm(g.xz * 1.9);
      float jr = abs(fract(r / 1.43 + 0.5) - 0.5) * 1.43, jt = abs(fract(bl + 0.5) - 0.5) / blocks * 6.28318 * r;
      float joint = 1.0 - smoothstep(0.012, 0.026 + aa, min(jr, jt));
      // The floor is cut stone and nothing else: the pattern once inlaid in it was taken out at the owner's word (2026-12-02).
      if (paper) {
        stone = mix(sheet, vec3(0.8, 0.79, 0.78), alt * 0.6 + 0.25 * fbm(g.xz * 1.2));
        stone = mix(stone, vec3(0.36, 0.36, 0.4), joint * 0.6);
        stone = mix(stone, vec3(0.1, 0.1, 0.12), smoothstep(DISC - 0.1 - aa, DISC - 0.07, r));
        // A washed edge, so the subject stands on clean paper.
        col = mix(stone, sheet, 0.35 * smoothstep(1.2, 0.2, r));
      } else {
        stone *= 1.0 - 0.7 * joint;
        stone *= 0.62 + 0.38 * smoothstep(0.0, 7.0, r) + 0.3 * exp(-r * r * 0.12);
        stone += vec3(1.0, 0.55, 0.2) * (smoothstep(DISC - 0.16, DISC - 0.05, r) * 0.9 + 0.25 * exp(-(DISC - r) * 1.6));
        col = stone;
      }
    }
  }
  // Standing stones off the rim, floating, a line of light down each.
  if (el > -0.2) for (int i = 0; i < 10; i++) {
    // In pairs, like gates, one before the subject and four more round the rim.
    float k = float(i), a = floor(k * 0.5) * 1.2566371 + (mod(k, 2.0) * 2.0 - 1.0) * 0.215;
    float tall = 1.0 + 0.75 * hash(vec2(floor(k * 0.5), 4.0)) + 0.12 * hash(vec2(k, 8.0));
    vec3 c = vec3(sin(a) * 10.2, tall - 0.2 + 0.1 * sin(uTime * 0.6 + k * 2.1), -cos(a) * 10.2), nb;
    float t = box(o, d, c, vec3(0.4 + 0.12 * hash(vec2(k, 5.0)), tall, 0.22), -a + 0.2 * (hash(vec2(k, 6.0)) - 0.5), nb);
    if (t > 0.0) {
      vec3 p = o + d * t;
      float seam = abs((p.x - c.x) * cos(a) + (p.z - c.z) * sin(a));
      float grain = fbm(vec2(seam * 4.0 + k, p.y * 2.0));
      if (paper) { col = mix(vec3(0.34, 0.34, 0.38), vec3(0.74, 0.73, 0.72), grain * 0.7 + 0.35 * smoothstep(0.0, 4.0, p.y)); col = mix(col, sheet, 0.5 * smoothstep(1.0, -0.4, p.y)); }
      else {
        col = mix(vec3(0.09, 0.075, 0.12), vec3(0.3, 0.23, 0.22), grain) * (0.55 + 0.5 * max(0.0, dot(nb, sunAt)));
        col += vec3(1.0, 0.5, 0.18) * 0.35 * smoothstep(1.4, -0.4, p.y - c.y + tall);
        col += vec3(1.0, 0.62, 0.24) * ((1.0 - smoothstep(0.012, 0.03, seam)) * 0.8 + 0.1 * exp(-seam * 9.0)) * step(abs(p.y - c.y), tall * 0.72) * (0.7 + 0.3 * sin(uTime * 1.2 + k));
      }
    }
  }
  if (paper) col = mix(col, vec3(0.89, 0.31, 0.18), specks(uv, 4.0, vec2(uTime * 0.02, uTime * 0.06), 0.032, 6.0) * 0.8);
  else col += vec3(1.0, 0.64, 0.26) * (specks(uv, 6.0, vec2(sin(uTime * 0.3) * 0.08, -uTime * 0.09), 0.032, 4.0) + specks(uv, 11.0, vec2(0.0, -uTime * 0.15), 0.028, 9.0)) * 0.5;
`,tS=`
#if SCENE >= 13
  // Stars, each twinkling at its own pace.
  float starsAt(vec3 d, float cells, float share) {
    vec2 sp = d.xz / (1.0 + abs(d.y)) * cells, cell = floor(sp);
    vec2 at = fract(sp) - 0.5 - (vec2(hash(cell + 1.0), hash(cell + 2.0)) - 0.5) * 0.7;
    return smoothstep(0.15, 0.0, length(at)) * step(1.0 - share, hash(cell)) * (0.55 + 0.45 * sin(uTime * (0.8 + 2.4 * hash(cell + 3.0)) + hash(cell + 5.0) * 6.28));
  }
  // Northern lights: curtains that hang from a wandering line a little above the horizon, green at the hem and violet above.
  vec3 northern(vec2 ring, float el, float lift) {
    vec3 sum = vec3(0.0);
    if (el < lift - 0.08) return sum;
    for (int i = 0; i < 3; i++) {
      float k = float(i);
      float hem = lift + 0.04 * k + 0.1 * (noise(ring * (1.3 + 0.5 * k) + vec2(uTime * 0.02, k * 5.0)) - 0.5);
      float h = el - hem;
      float tall = 0.1 + 0.07 * noise(ring * 3.0 + k * 9.0 - uTime * 0.03);
      float body = smoothstep(0.0, 0.014, h) * exp(-max(h, 0.0) / tall);
      float rays = 0.3 + 0.7 * noise(ring * (24.0 + 9.0 * k) + vec2(uTime * 0.06, k - uTime * 0.04));
      rays *= 0.45 + 0.55 * noise(ring * 4.0 + vec2(-uTime * 0.05, k * 3.0));
      sum += mix(vec3(0.22, 1.0, 0.58), vec3(0.62, 0.34, 1.0), smoothstep(0.0, tall * 1.5, h)) * body * rays * (1.0 - 0.25 * k);
    }
    return sum;
  }
  // Snow coming down between the camera and the place: near flakes large and slow to cross, far ones small.
  float snowfall(vec2 uv, float heavy) {
    float s = 0.0;
    for (int i = 0; i < 4; i++) {
      float k = float(i);
      vec2 q = uv + vec2(sin(uv.y * (2.5 + k) + uTime * 0.5 + k * 2.0) * 0.025, 0.0);
      s += specks(q, 3.6 + 3.2 * k, vec2(uTime * 0.03 * (k - 1.2) + k * 3.7, uTime * (0.13 + 0.04 * k)), 0.075 - 0.009 * k, 3.0 + 7.0 * k) * (1.0 - 0.17 * k);
    }
    return min(1.0, s * heavy);
  }
  // A fir with snow on it, seen flat: 'x' from its middle, 'y' up from the ground, 'tall' and half as 'wide' at its
  // skirt. x: how much is tree. y: how much of that is snow.
  vec2 fir(float x, float y, float tall, float wide, float seed, float px) {
    float h = y / tall;
    if (h < 0.0 || h > 1.0) return vec2(0.0);
    // A tall tree has more boughs, not bigger ones.
    float tier = fract(h * max(6.0, floor(tall * 0.8)) + seed);
    // The lowest boughs are short: the skirt draws in again towards the ground.
    float w = wide * (1.0 - h) * (1.0 - 0.42 * tier) * (0.88 + 0.24 * noise(vec2(y * 2.6, seed * 9.0))) * (0.3 + 0.7 * smoothstep(0.06, 0.24, h)) + 0.03;
    float boughs = smoothstep(w + px, w - px, abs(x)) * step(0.07, h);
    float trunk = smoothstep(0.1 * wide + px, 0.1 * wide - px, abs(x)) * step(h, 0.09);
    // Snow lies on the upper side of every bough, and thickest out at its tip.
    float snow = smoothstep(0.3, 0.72, tier + 0.4 * abs(x) / max(w, 0.05) + 0.3 * noise(vec2(x * 5.0 + seed, y * 4.0)));
    return vec2(max(boughs, trunk), snow * boughs);
  }
  // Where a ray meets an upright cone on (c.x, c.z): its skirt 'wide' at height c.y, its tip at 'tip'. -1: not at all.
  float coneHit(vec3 o, vec3 d, vec3 c, float tip, float wide, out vec3 n) {
    float k = wide / (tip - c.y); k *= k;
    vec3 q = o - vec3(c.x, tip, c.z);
    float A = dot(d.xz, d.xz) - k * d.y * d.y, B = dot(q.xz, d.xz) - k * q.y * d.y, C = dot(q.xz, q.xz) - k * q.y * q.y;
    float disc = B * B - A * C;
    if (disc < 0.0 || abs(A) < 1e-6) return -1.0;
    float s = sqrt(disc), t = -1.0;
    float t1 = (-B - s) / A, t2 = (-B + s) / A;
    float y1 = o.y + d.y * t1, y2 = o.y + d.y * t2;
    if (t1 > 0.0 && y1 > c.y && y1 < tip) t = t1;
    if (t2 > 0.0 && y2 > c.y && y2 < tip && (t < 0.0 || t2 < t)) t = t2;
    if (t < 0.0) return -1.0;
    vec3 p = o + d * t;
    n = normalize(vec3(p.x - c.x, k * (tip - p.y), p.z - c.z));
    return t;
  }
  // An upright post on (c.x, c.z), from the ground to 'tall'. -1: not met.
  float post(vec3 o, vec3 d, vec2 c, float r, float tall, out vec3 n) {
    vec2 q = o.xz - c;
    float A = dot(d.xz, d.xz), B = dot(q, d.xz), C = dot(q, q) - r * r;
    float disc = B * B - A * C;
    if (disc < 0.0) return -1.0;
    float t = (-B - sqrt(disc)) / A;
    float y = o.y + d.y * t;
    if (t < 0.0 || y < 0.0 || y > tall) return -1.0;
    n = normalize(vec3(q.x + d.x * t, 0.0, q.y + d.z * t));
    return t;
  }
  // A fire, seen from in front: 'q' across and up from the middle of its bed, about one wide and one high.
  vec3 fire(vec2 q, float seed) {
    float t = uTime;
    float lick = fbm(vec2(q.x * 3.2 + seed, q.y * 2.4 - t * 1.7) + fbm(vec2(q.x * 5.0 + t * 0.3, q.y * 4.0 - t * 2.4 + seed)) * 0.7);
    float shape = 1.0 - length(vec2(q.x * 1.9, max(q.y - 0.05, 0.0) * 0.95));
    float f = shape * 0.7 + lick * 0.75 - 0.42 - max(q.y, 0.0) * 0.3;
    float body = smoothstep(0.0, 0.2, f) * step(0.0, q.y);
    float core = smoothstep(0.16, 0.5, f);
    return (mix(vec3(1.0, 0.3, 0.04), vec3(1.0, 0.72, 0.22), core) * body + vec3(1.0, 0.94, 0.72) * core * core * 0.6) * step(0.0, q.y);
  }
  // Small lights on a string that hangs in swags: 'u' along it in metres, 'v' above the line it hangs from.
  vec3 garland(float u, float v, float span, float sag, float gap, float px) {
    float s = fract(u / span) - 0.5;
    float hangs = v + sag * (1.0 - 4.0 * s * s);
    float id = floor(u / gap), at = (fract(u / gap) - 0.5) * gap;
    float h = hash(vec2(id, 3.0));
    vec3 c = h < 0.25 ? vec3(1.0, 0.26, 0.18) : h < 0.5 ? vec3(1.0, 0.74, 0.28) : h < 0.75 ? vec3(0.28, 0.9, 0.42) : vec3(0.36, 0.62, 1.0);
    float lit = 0.6 + 0.4 * sin(uTime * (1.2 + 2.6 * h) + h * 31.0);
    float dd = length(vec2(at, hangs + 0.05));
    vec3 bulbs = c * ((1.0 - smoothstep(0.045 - px, 0.045 + px, dd)) * 1.5 + exp(-dd * dd * 60.0) * 0.5) * lit;
    return bulbs + vec3(0.03) * (1.0 - smoothstep(0.008, 0.008 + px, abs(hangs)));
  }
  // Snow on the ground: drifts, a fine grain, and here and there a glint.
  vec3 snowfield(vec2 g, float away, vec3 lit, vec3 shade) {
    float drift = fbm(g * 0.32 + 3.0), grain = noise(g * 4.0);
    vec3 c = mix(shade, lit, 0.3 + 0.7 * drift) * (0.93 + 0.07 * grain);
    // Glints: one crystal in a few of the cells of a grid, round on the screen however flat the ground lies to the eye.
    vec2 q = g * 9.0, cell = floor(q);
    vec2 at = fract(q) - 0.5 - (vec2(hash(cell + 1.0), hash(cell + 2.0)) - 0.5) * 0.7;
    float size = clamp(uPix * away * 9.0 * 1.6, 0.02, 0.2);
    float glint = (1.0 - smoothstep(0.0, size, length(at))) * step(0.9, hash(cell)) * pow(0.5 + 0.5 * sin(uTime * (1.5 + 2.5 * hash(cell + 3.0)) + hash(cell + 7.0) * 40.0), 3.0) * (1.0 - smoothstep(3.0, 12.0, away));
    return c + vec3(1.0) * glint * 0.7;
  }
#endif

#if SCENE == 13
  // ── North Pole ───────────────────────────────────────────────────────────
  // A cottage on the round wall: 'x' from the middle of its plot, 'y' up. rgb, and how much of it there is.
  vec4 cottage(float x, float y, float id, float px) {
    float w = 2.3 + 0.7 * hash(vec2(id, 1.0)), wallH = 2.3 + 0.7 * hash(vec2(id, 2.0)), roofH = 1.7 + 0.9 * hash(vec2(id, 3.0));
    float eave = 0.42, ax = abs(x);
    float roofLine = wallH + roofH * (1.0 - ax / (w + eave));
    float inWall = step(ax, w) * step(y, wallH + 0.01), inGable = step(ax, w + eave) * step(wallH, y) * step(y, roofLine);
    float kind = hash(vec2(id, 4.0));
    vec3 paint = kind < 0.34 ? vec3(0.4, 0.1, 0.09) : kind < 0.67 ? vec3(0.1, 0.24, 0.18) : vec3(0.42, 0.3, 0.2);
    float plank = 0.82 + 0.18 * step(0.1, fract(x / 0.28));
    vec3 c = paint * plank * (0.42 + 0.3 * smoothstep(0.0, 3.0, y));
    // The door, a wreath on it, and a lamp beside.
    float door = step(ax, 0.48) * step(y, 1.95);
    c = mix(c, paint * 0.3 + vec3(0.05, 0.03, 0.02), door);
    float wreath = abs(length(vec2(x, y - 1.42)) - 0.24);
    c = mix(c, vec3(0.1, 0.34, 0.14) * (0.7 + 0.5 * noise(vec2(x, y) * 40.0)), (1.0 - smoothstep(0.07, 0.07 + px, wreath)) * door);
    c = mix(c, vec3(0.85, 0.12, 0.1), (1.0 - smoothstep(0.05, 0.05 + px, length(vec2(x, y - 1.2)))) * door);
    // Windows, lit from inside: one either side of the door, a round one in the gable.
    vec2 win = vec2(ax - w * 0.62, y - 1.42);
    float pane = (1.0 - smoothstep(0.36, 0.36 + px, abs(win.x))) * (1.0 - smoothstep(0.44, 0.44 + px, abs(win.y)));
    float bars = smoothstep(0.02, 0.02 + px, abs(win.x)) * smoothstep(0.02, 0.02 + px, abs(win.y));
    float warm = 0.8 + 0.2 * sin(uTime * 1.3 + id * 9.0 + sign(x));
    vec3 glass = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.86, 0.5), smoothstep(0.5, -0.3, win.y)) * warm;
    c = mix(c, glass * (0.35 + 0.65 * bars), pane * inWall);
    float eye = length(vec2(x, y - wallH - roofH * 0.34));
    c = mix(c, vec3(1.0, 0.8, 0.44) * warm, (1.0 - smoothstep(0.24, 0.24 + px, eye)) * smoothstep(0.02, 0.02 + px, min(abs(x), abs(y - wallH - roofH * 0.34))) * inGable);
    // The light the windows throw on the wall round them.
    c += vec3(1.0, 0.56, 0.2) * exp(-dot(win, win) * 2.2) * 0.2 * inWall;
    float there = max(inWall, inGable);
    // Snow on the roof, thick, hanging over the eaves, with icicles under it; lights strung along its edge.
    float thick = 0.3 + 0.07 * sin(x * 7.0 + id * 3.0) + 0.05 * sin(x * 17.0);
    float snow = step(ax, w + eave + 0.14) * (1.0 - smoothstep(thick, thick + px * 2.0, abs(y - roofLine - 0.1)));
    float ice = step(ax, w + eave) * step(w * 0.55, ax) * step(roofLine - 0.2 - 0.34 * hash(vec2(floor(x * 11.0), id)) * step(0.4, hash(vec2(floor(x * 11.0), id + 5.0))), y) * step(y, roofLine);
    c = mix(c, vec3(0.62, 0.74, 0.92), ice * 0.8);
    c = mix(c, mix(vec3(0.52, 0.64, 0.9), vec3(0.93, 0.96, 1.0), smoothstep(-0.25, 0.3, y - roofLine)), snow);
    there = max(there, max(snow, ice * 0.8));
    float along = ax * 1.5, drop = roofLine - 0.26 - y;
    float bid = floor(along / 0.42), bat = (fract(along / 0.42) - 0.5) * 0.42, bh = hash(vec2(bid, id));
    vec3 bulb = bh < 0.25 ? vec3(1.0, 0.26, 0.18) : bh < 0.5 ? vec3(1.0, 0.74, 0.28) : bh < 0.75 ? vec3(0.28, 0.9, 0.42) : vec3(0.36, 0.62, 1.0);
    float bd = length(vec2(bat, drop));
    c += bulb * ((1.0 - smoothstep(0.06, 0.06 + px, bd)) * 1.4 + exp(-bd * bd * 30.0) * 0.5) * (0.6 + 0.4 * sin(uTime * (1.2 + 2.6 * bh) + bh * 31.0)) * step(ax, w + eave);
    // A chimney, and its smoke going up and over.
    float cx = w * 0.5 * (hash(vec2(id, 6.0)) > 0.5 ? 1.0 : -1.0), top = wallH + roofH * (1.0 - abs(cx) / (w + eave)) + 0.95;
    float stack = step(abs(x - cx), 0.3) * step(roofLine, y) * step(y, top);
    c = mix(c, vec3(0.3, 0.14, 0.11) * (0.6 + 0.4 * step(0.5, fract(y / 0.22 + 0.5 * step(0.5, fract(x / 0.3))))), stack);
    c = mix(c, vec3(0.9, 0.94, 1.0), step(abs(x - cx), 0.36) * step(top, y) * step(y, top + 0.14));
    there = max(there, max(stack, step(abs(x - cx), 0.36) * step(top, y) * step(y, top + 0.14)));
    float up = y - top - 0.14;
    if (up > 0.0 && up < 5.0) {
      float lean = x - cx - up * 0.3 - 0.25 * sin(up * 1.3 + uTime * 0.4 + id);
      float plume = fbm(vec2(lean * 1.6 + id, up * 1.1 - uTime * 0.45));
      float smoke = smoothstep(0.42, 0.75, plume) * smoothstep(0.34 + up * 0.42, 0.0, abs(lean)) * smoothstep(5.0, 0.6, up) * smoothstep(0.0, 0.25, up);
      c = mix(c * there, vec3(0.5, 0.56, 0.7), smoke * 0.5);
      there = max(there, smoke * 0.5);
    }
    return vec4(c, there);
  }
#endif
#if SCENE == 14 || SCENE == 17
  // ── A decorated tree: five skirts of boughs one over the other, lights and glass balls on it, a star at its tip ──
  vec3 xmasTree(vec3 o, vec3 d, vec3 at, float tall, float wide, float snowy, vec3 behind, inout float zb) {
    vec3 col = behind, n, m;
    float best = -1.0, skirt = 0.0;
    for (int i = 0; i < 5; i++) {
      float k = float(i);
      float foot = at.y + tall * (0.13 + 0.165 * k), tip = min(foot + tall * 0.4, at.y + tall);
      float t = coneHit(o, d, vec3(at.x, foot, at.z), tip, wide * (1.0 - 0.17 * k), m);
      if (t > 0.0 && (best < 0.0 || t < best)) { best = t; n = m; skirt = (o.y + d.y * t - foot) / (tip - foot); }
    }
    vec3 tn;
    float tt = post(o, d, at.xz, 0.09 * wide, at.y + tall * 0.2, tn);
    if (tt > 0.0 && tt < zb && (best < 0.0 || tt < best)) { col = vec3(0.12, 0.07, 0.04) * (0.5 + 0.5 * max(0.0, tn.x)); zb = tt; }
    if (best > 0.0 && best < zb) {
      zb = best;
      vec3 p = o + d * best;
      float a = atan(p.x - at.x, p.z - at.z), up = (p.y - at.y) / tall;
      float needles = noise(vec2(a * 26.0, p.y * 30.0)) * 0.6 + noise(vec2(a * 9.0, p.y * 7.0)) * 0.4;
      // Dark up under each skirt, lighter out at the tips of the boughs.
      vec3 green = mix(vec3(0.012, 0.05, 0.03), vec3(0.05, 0.2, 0.1), needles) * (0.35 + 0.75 * (1.0 - skirt)) * (0.6 + 0.4 * max(0.0, dot(n, normalize(vec3(-0.3, 0.6, 0.7)))));
      green = mix(green, vec3(0.7, 0.78, 0.94), snowy * smoothstep(0.55, 0.95, needles * 0.9 + (1.0 - skirt) * 0.35) * 0.8);
      // Glass balls.
      vec2 bq = vec2(a * 2.6 + up * 2.0, up * 9.0), bc = floor(bq), bf = fract(bq) - 0.5;
      float bh = hash(bc + 4.0);
      float ball = length(bf * vec2(1.0, 0.8) - (vec2(hash(bc + 1.0), hash(bc + 2.0)) - 0.5) * 0.4);
      vec3 glass = bh < 0.3 ? vec3(0.8, 0.08, 0.07) : bh < 0.6 ? vec3(0.9, 0.66, 0.2) : bh < 0.8 ? vec3(0.75, 0.8, 0.9) : vec3(0.12, 0.3, 0.8);
      float round_ = 1.0 - smoothstep(0.15, 0.19, ball);
      green = mix(green, glass * (0.45 + 0.55 * smoothstep(0.19, 0.0, ball)) + vec3(1.0) * smoothstep(0.07, 0.0, length(bf * vec2(1.0, 0.8) - (vec2(hash(bc + 1.0), hash(bc + 2.0)) - 0.5) * 0.4 + vec2(0.05, -0.06))) * 0.7, round_ * step(0.45, hash(bc + 9.0)));
      // Lights, wound round it.
      vec2 lq = vec2(a * 5.2 + up * 9.0, up * 19.0), lc = floor(lq), lf = fract(lq) - 0.5;
      float lh = hash(lc + 7.0), ld = length(lf - (vec2(hash(lc + 5.0), hash(lc + 6.0)) - 0.5) * 0.5);
      vec3 bulb = lh < 0.5 ? vec3(1.0, 0.8, 0.42) : lh < 0.7 ? vec3(1.0, 0.3, 0.2) : lh < 0.85 ? vec3(0.3, 0.9, 0.5) : vec3(0.4, 0.65, 1.0);
      float lit = 0.55 + 0.45 * sin(uTime * (1.0 + 2.4 * lh) + lh * 40.0);
      green += bulb * (smoothstep(0.16, 0.0, ld) * 1.6 + exp(-ld * ld * 14.0) * 0.4) * lit * step(0.35, hash(lc + 11.0));
      col = green;
    }
    // The star: a point of light with four rays.
    vec3 to = vec3(at.x, at.y + tall + 0.1 * wide, at.z) - o;
    float al = dot(to, d);
    if (al > 0.0 && al < zb + 0.5) {
      vec3 off = to - d * al;
      vec3 side = normalize(cross(d, vec3(0.0, 1.0, 0.0)));
      vec2 q = vec2(dot(off, side), off.y) / (0.16 * wide);
      float rays = exp(-abs(q.x) * 9.0) * exp(-abs(q.y) * 1.6) + exp(-abs(q.y) * 9.0) * exp(-abs(q.x) * 1.6);
      float tw = 0.85 + 0.15 * sin(uTime * 2.3);
      col += vec3(1.0, 0.86, 0.5) * (rays * 1.3 + exp(-dot(q, q) * 1.4) * 0.8 + exp(-dot(q, q) * 0.12) * 0.12) * tw;
    }
    return col;
  }
#endif

#if SCENE == 14
  // ── Christmas penthouse ──────────────────────────────────────────────────
  const vec3 ROOM = vec3(7.0, 4.4, 9.0);
  // The city outside, from high up: three rows of towers, each further off, their windows lit, snow on their roofs.
  vec3 city(vec3 o, vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0));
    vec3 c = mix(vec3(0.3, 0.19, 0.3), vec3(0.03, 0.04, 0.12), smoothstep(-0.04, 0.3, el));
    c += vec3(0.6, 0.3, 0.22) * exp(-max(el, 0.0) * 13.0) * 0.4;
    if (d.y < 0.0) {
      // Streets, a long way down.
      vec3 st = o + d * ((-150.0 - o.y) / d.y);
      vec2 q = st.xz / 11.0, cell = floor(q);
      float lamp = smoothstep(0.3, 0.0, length(fract(q) - 0.5)) * step(0.55, hash(cell));
      float avenue = exp(-abs(fract(st.x / 66.0) - 0.5) * 30.0) + exp(-abs(fract(st.z / 90.0) - 0.5) * 34.0);
      c = mix(vec3(0.04, 0.045, 0.08) + vec3(1.0, 0.66, 0.32) * (lamp * 0.8 + avenue * 0.5), c, smoothstep(300.0, 1400.0, length(st.xz - o.xz)));
    }
    for (int i = 2; i >= 0; i--) {
      float k = float(i);
      float t = (-70.0 - 55.0 * k - o.z) / min(d.z, -1e-3);
      vec3 p = o + d * t;
      float W = 13.0 + 6.0 * k, lane = p.x / W + 0.37 * k;
      float id = floor(lane), x = (fract(lane) - 0.5) * W;
      float halfw = W * (0.27 + 0.17 * hash(vec2(id, k)));
      float top = -16.0 + (25.0 + 15.0 * k) * pow(hash(vec2(id, k + 5.0)), 1.5);
      float px = uPix * t * 1.5;
      float tower = (1.0 - smoothstep(halfw - px, halfw + px, abs(x))) * (1.0 - smoothstep(top - px, top + px, p.y));
      if (tower > 0.0) {
        vec3 body = mix(vec3(0.045, 0.055, 0.1), vec3(0.1, 0.09, 0.15), hash(vec2(id, k + 2.0)));
        vec2 wq = vec2(x / 1.9, p.y / 3.3), wid = floor(wq), wf = fract(wq);
        float lit = step(0.6, hash(wid + id * 7.0 + k * 13.0));
        float pane = smoothstep(0.18, 0.24, wf.x) * smoothstep(0.82, 0.76, wf.x) * smoothstep(0.24, 0.3, wf.y) * smoothstep(0.78, 0.72, wf.y);
        vec3 lampc = hash(wid + 3.0 + id) > 0.76 ? vec3(0.66, 0.84, 1.0) : vec3(1.0, 0.72, 0.38);
        body += lampc * lit * pane * (0.85 - 0.18 * k);
        body = mix(body, vec3(0.62, 0.7, 0.88), smoothstep(top - 1.0, top - 0.45, p.y));
        // A red light on the tall ones.
        body += vec3(1.0, 0.15, 0.1) * exp(-dot(vec2(x, p.y - top - 0.6), vec2(x, p.y - top - 0.6)) * 3.0) * step(0.75, hash(vec2(id, k + 5.0))) * (0.6 + 0.4 * sin(uTime * 1.6 + id));
        c = mix(c, mix(body, c, 0.16 + 0.2 * k), tower);
      }
    }
    return c;
  }
  // Walls and roof of the room, and what stands in it. The floor is the caller's, which also looks at this in its polish.
  vec3 penthouse(vec3 o, vec3 d) {
    d += vec3(1e-5);
    float tx = ((d.x > 0.0 ? ROOM.x : -ROOM.x) - o.x) / d.x;
    float tz = ((d.z > 0.0 ? ROOM.z : -ROOM.z) - o.z) / d.z;
    float ty = d.y > 0.0 ? (ROOM.y - o.y) / d.y : 1e5;
    float t = min(tx, min(ty, tz));
    vec3 p = o + d * t, col;
    float px = uPix * t * 1.5;
    float flick = 0.86 + 0.14 * sin(uTime * 9.0) * sin(uTime * 5.3 + 1.0);
    vec3 warm = vec3(1.0, 0.62, 0.3);
    if (t == tz && d.z < 0.0) {
      // The wall of glass, and the city through it; snow coming down outside.
      float bay = abs(fract(p.x / 2.8 + 0.5) - 0.5) * 2.8;
      float frame = max(1.0 - smoothstep(0.04, 0.04 + px, bay), max(1.0 - smoothstep(0.14, 0.14 + px, p.y), 1.0 - smoothstep(0.035, 0.035 + px, abs(p.y - 3.55))));
      frame = max(frame, smoothstep(ROOM.y - 0.26, ROOM.y - 0.26 + px, p.y));
      vec3 outside = city(o, d);
      float flakes = specks(p.xy * 0.42, 3.0, vec2(uTime * 0.05, uTime * 0.36), 0.09, 2.0) + specks(p.xy * 0.42, 6.5, vec2(-uTime * 0.03, uTime * 0.5), 0.07, 6.0);
      outside = mix(outside, vec3(0.8, 0.86, 1.0), min(1.0, flakes) * 0.75);
      // The room's own lamps, faint in the glass.
      outside += warm * 0.035 * (0.5 + 0.5 * noise(p.xy * 0.8));
      col = mix(outside, vec3(0.022, 0.022, 0.028), frame);
    } else if (t == tx && d.x < 0.0) {
      // Dark stone in tall slabs, washed by a line of light at its foot.
      float u = p.z, v = p.y;
      vec3 stone = vec3(0.075, 0.07, 0.075) * (0.75 + 0.5 * fbm(vec2(u, v) * 1.2));
      stone += vec3(0.12) * smoothstep(0.03, 0.0, abs(noise(vec2(u * 0.7 + 3.0, v * 1.6)) - 0.5)) * 0.5;
      vec2 slab = abs(fract(vec2(u / 2.4, v / 1.47)) - 0.5);
      stone *= 1.0 - 0.5 * smoothstep(0.492, 0.498, max(slab.x, slab.y));
      col = stone * (0.7 + 0.5 * exp(-v * 1.2)) + warm * exp(-v * 2.6) * 0.3;
    } else if (t == tx) {
      // Walnut slats, a lamp on the wall here and there.
      float slat = fract(p.z / 0.16);
      col = mix(vec3(0.03, 0.02, 0.016), vec3(0.2, 0.12, 0.075) * (0.75 + 0.5 * hash(vec2(floor(p.z / 0.16), 2.0))), smoothstep(0.0, 0.14, slat) * smoothstep(1.0, 0.82, slat));
      float bay = abs(fract(p.z / 4.5 + 0.5) - 0.5) * 4.5;
      vec2 lq = vec2(bay, p.y - 2.3);
      col *= 0.5 + 1.5 * exp(-dot(lq * vec2(1.0, 0.55), lq * vec2(1.0, 0.55)) * 1.1);
      col = mix(col, vec3(1.0, 0.86, 0.6), (1.0 - smoothstep(0.045, 0.045 + px, abs(lq.x))) * (1.0 - smoothstep(0.3, 0.3 + px, abs(lq.y))));
    } else if (t == tz) {
      // Shelves lit from behind, things standing on them.
      col = vec3(0.045, 0.04, 0.042) * (0.7 + 0.3 * smoothstep(0.0, 2.0, p.y));
      float row_ = floor(p.y / 0.82), in_ = fract(p.y / 0.82);
      float shelves = step(abs(p.x), 4.6) * step(0.6, p.y) * step(p.y, 3.6);
      float thing = step(in_, 0.12 + 0.5 * hash(vec2(floor(p.x / 0.22), row_))) * step(0.3, hash(vec2(floor(p.x / 0.22), row_ + 9.0)));
      vec3 lit = warm * (0.5 * exp(-in_ * 2.2) + 0.12);
      col = mix(col, mix(lit, vec3(0.02, 0.018, 0.02) + 0.06 * vec3(hash(vec2(floor(p.x / 0.22), row_ + 3.0)), 0.3, 0.3), thing), shelves);
      col = mix(col, vec3(0.02), shelves * step(in_, 0.05));
    } else {
      // The roof: two long lines of light let into it.
      col = vec3(0.05, 0.047, 0.05);
      float cove = abs(abs(p.x) - 3.6);
      col += vec3(1.0, 0.78, 0.5) * ((1.0 - smoothstep(0.05, 0.07, cove)) * 0.9 + exp(-cove * 2.4) * 0.16);
    }
    float zb = t;
    // The hearth: a pier of dark stone before the glass, a fire in it, a shelf over the fire, stockings, a wreath.
    {
      vec3 n, c = vec3(-1.5, 2.2, -7.5), h = vec3(0.85, 2.2, 0.42);
      float tb = box(o, d, c, h, 0.0, n);
      if (tb > 0.0 && tb < zb) {
        zb = tb;
        vec3 q = o + d * tb - c;
        float v = q.y + 2.2, pq = uPix * tb * 1.5;
        vec3 stone = vec3(0.085, 0.078, 0.082) * (0.75 + 0.5 * fbm(vec2(q.x + q.z, v) * 1.6));
        stone += vec3(0.14) * smoothstep(0.03, 0.0, abs(noise(vec2(q.x * 1.1 + 3.0, v * 1.9)) - 0.5)) * 0.4;
        stone *= 1.0 - 0.45 * smoothstep(0.485, 0.497, abs(fract(v / 1.1) - 0.5));
        col = stone * (0.55 + 0.45 * max(0.0, dot(n, normalize(vec3(0.5, 0.3, 0.8)))));
        if (n.z > 0.5) {
          float opening = (1.0 - smoothstep(0.58, 0.58 + pq, abs(q.x))) * smoothstep(0.42, 0.42 + pq, v) * (1.0 - smoothstep(1.18, 1.18 + pq, v));
          float hgt = (v - 0.46) / 0.7;
          float lick = fbm(vec2(q.x * 3.4, hgt * 2.0 - uTime * 1.5) + fbm(vec2(q.x * 6.0 + uTime * 0.3, hgt * 3.4 - uTime * 2.2)) * 0.7);
          float f = lick * 1.25 - hgt * 0.95 - 0.1 - pow(abs(q.x) / 0.58, 3.0) * 0.25;
          vec3 flames = mix(vec3(1.0, 0.3, 0.04), vec3(1.0, 0.74, 0.24), smoothstep(0.18, 0.5, f)) * smoothstep(0.0, 0.2, f) + vec3(1.0, 0.94, 0.7) * pow(smoothstep(0.2, 0.6, f), 2.0) * 0.6;
          float near = length(vec2(max(abs(q.x) - 0.58, 0.0), max(v - 1.18, 0.0)));
          col += warm * exp(-near * 2.6) * 0.3 * flick * (1.0 - opening);
          col = mix(col, vec3(0.012, 0.008, 0.006) + flames, opening);
          // Logs, dark against the fire.
          col = mix(col, vec3(0.03, 0.016, 0.01) + vec3(1.0, 0.3, 0.05) * 0.25 * noise(vec2(q.x * 30.0, uTime * 2.0)), opening * (1.0 - smoothstep(0.5, 0.56, v + 0.04 * sin(q.x * 14.0))));
          float shelf = smoothstep(1.46, 1.46 + pq, v) * (1.0 - smoothstep(1.56, 1.56 + pq, v));
          col = mix(col, vec3(0.2, 0.13, 0.08) * (0.5 + 0.4 * flick), shelf);
          float sid = floor(q.x / 0.55 + 0.5), sx = q.x - sid * 0.55, sy = v - 1.46;
          float leg = max(abs(sx) - 0.075, max(sy, -0.26 - sy));
          float toe = length(vec2(sx - 0.06, (sy + 0.23) * 1.3)) - 0.095;
          float sock = (1.0 - smoothstep(0.0, pq, min(leg, toe))) * step(abs(sid), 1.0) * step(0.5, abs(sid));
          vec3 wool = sid < 0.0 ? vec3(0.62, 0.08, 0.07) : vec3(0.12, 0.34, 0.2);
          col = mix(col, mix(wool, vec3(0.9, 0.88, 0.84), step(-0.07, sy)) * (0.5 + 0.4 * flick), sock);
          vec2 wq = vec2(q.x, v - 2.62);
          float ringd = abs(length(wq) - 0.36), leaf = noise(wq * 34.0);
          col = mix(col, vec3(0.04, 0.16, 0.08) * (0.6 + 0.9 * leaf), 1.0 - smoothstep(0.1, 0.14, ringd + (leaf - 0.5) * 0.07));
          float wa = atan(wq.y, wq.x), wl = floor(wa / 0.3927);
          float dot_ = length(vec2((fract(wa / 0.3927) - 0.5) * 0.3927 * 0.36, ringd));
          col += vec3(1.0, 0.78, 0.4) * smoothstep(0.04, 0.0, dot_) * (0.6 + 0.4 * sin(uTime * 2.0 + wl * 2.4)) * 1.4;
          col = mix(col, vec3(0.7, 0.06, 0.06), 1.0 - smoothstep(0.08, 0.1, length((wq - vec2(0.0, -0.36)) * vec2(0.6, 1.0))));
        }
      }
    }
    // Presents under the tree.
    for (int i = 0; i < 4; i++) {
      vec3 c = i == 0 ? vec3(0.8, 0.2, -6.75) : i == 1 ? vec3(1.4, 0.14, -6.35) : i == 2 ? vec3(2.35, 0.25, -6.7) : vec3(1.9, 0.12, -6.05);
      vec3 h = i == 0 ? vec3(0.3, 0.2, 0.24) : i == 1 ? vec3(0.2, 0.14, 0.2) : i == 2 ? vec3(0.28, 0.25, 0.28) : vec3(0.18, 0.12, 0.26);
      float turn = 0.5 * float(i) - 0.4;
      vec3 n;
      float tb = box(o, d, c, h, turn, n);
      if (tb > 0.0 && tb < zb) {
        zb = tb;
        vec3 q = o + d * tb - c;
        q.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * q.xz;
        // The face it is seen on, in the box's own directions.
        vec3 m = n; m.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * m.xz;
        vec3 paper = i == 0 ? vec3(0.62, 0.07, 0.07) : i == 1 ? vec3(0.86, 0.84, 0.8) : i == 2 ? vec3(0.08, 0.3, 0.2) : vec3(0.75, 0.56, 0.2);
        vec3 tie = i == 1 ? vec3(0.7, 0.08, 0.08) : vec3(0.9, 0.76, 0.42);
        float ribbon = max((1.0 - smoothstep(0.03, 0.04, abs(q.x))) * (1.0 - step(0.5, abs(m.x))), (1.0 - smoothstep(0.03, 0.04, abs(q.z))) * (1.0 - step(0.5, abs(m.z))));
        col = mix(paper, tie, ribbon) * (0.34 + 0.5 * max(0.0, dot(n, normalize(vec3(-0.5, 0.7, 0.5)))) + 0.2 * n.y);
      }
    }
    col = xmasTree(o, d, vec3(1.55, 0.0, -7.4), 3.25, 1.15, 0.0, col, zb);
    return col;
  }
#endif

#if SCENE == 15
  // ── Alpine retreat ───────────────────────────────────────────────────────
  const vec3 ROOM = vec3(6.8, 5.0, 9.0);
  float ridged(float n) { return 1.0 - abs(2.0 * n - 1.0); }
  // How high the crest of a range stands in a direction: 0 the far range, 1 the nearer.
  float crestOf(float ax, float k) {
    return mix(0.04, 0.012, k) + mix(0.085, 0.045, k) * pow(ridged(noise(vec2(ax * mix(2.1, 3.4, k) + 5.0 + k * 7.0, 1.0))), 1.6) + mix(0.022, 0.012, k) * ridged(noise(vec2(ax * mix(7.0, 11.0, k), 3.0 + k))) + 0.005 * noise(vec2(ax * 31.0, 7.0 + k));
  }
  // The mountains outside as the day ends: the last sun on the high snow, firs close by, the balcony's rail.
  vec3 alps(vec3 o, vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0)), ax = atan(d.x, -d.z);
    vec3 c = mix(vec3(1.0, 0.7, 0.5), vec3(0.78, 0.5, 0.6), smoothstep(0.0, 0.08, el));
    c = mix(c, vec3(0.24, 0.32, 0.6), smoothstep(0.05, 0.22, el));
    c = mix(c, vec3(0.06, 0.1, 0.28), smoothstep(0.18, 0.5, el));
    float cl = fbm(vec2(ax * 3.0 + uTime * 0.004, el * 30.0));
    c = mix(c, vec3(1.0, 0.62, 0.52), smoothstep(0.55, 0.8, cl) * smoothstep(0.03, 0.09, el) * (1.0 - smoothstep(0.2, 0.3, el)) * 0.5);
    // Two ranges, the far one high. The side of each peak that faces the sun still has it; the other is in blue shadow.
    for (int i = 0; i < 2; i++) {
      float k = float(i);
      float crest = crestOf(ax, k), under = crest - el;
      if (under > 0.0) {
        float slope = crestOf(ax + 0.012, k) - crestOf(ax - 0.012, k);
        float gully = noise(vec2(ax * 60.0 + el * 24.0, el * 16.0 + k * 5.0));
        float lit = smoothstep(-0.003, 0.004, slope + (gully - 0.5) * 0.006) * (1.0 - 0.75 * k);
        vec3 snow = mix(mix(vec3(0.3, 0.38, 0.68), vec3(0.2, 0.26, 0.52), k), mix(vec3(1.0, 0.66, 0.54), vec3(0.9, 0.62, 0.66), gully), lit * (1.0 - smoothstep(0.0, 0.1, under)));
        snow *= 0.9 + 0.2 * gully;
        // Bare rock where it is too steep for snow to lie.
        snow = mix(snow, vec3(0.14, 0.16, 0.3), smoothstep(0.62, 0.8, noise(vec2(ax * 26.0 + k * 3.0, el * 9.0))) * smoothstep(0.004, 0.02, under) * 0.55);
        c = mix(snow, mix(vec3(0.56, 0.5, 0.74), vec3(0.3, 0.36, 0.62), k), smoothstep(0.0, 0.12, under) * 0.6);
      }
    }
    float rd = 0.004 + 0.022 * noise(vec2(ax * 3.3 + 9.0, 2.0)) + 0.005 * noise(vec2(ax * 70.0, 4.0));
    if (el < rd) c = mix(vec3(0.07, 0.1, 0.2), vec3(0.3, 0.36, 0.58), noise(vec2(ax * 90.0, el * 300.0)) * 0.6 + 0.25 * smoothstep(rd - 0.04, rd, el));
    if (el < -0.01) c = mix(c, vec3(0.3, 0.38, 0.62), smoothstep(-0.01, -0.06, el));
    for (int i = 0; i < 2; i++) {
      float z = i == 0 ? -34.0 : -20.0, W = i == 0 ? 4.4 : 7.5;
      float t = (z - o.z) / min(d.z, -1e-3);
      vec3 p = o + d * t;
      float id = floor(p.x / W), x = (fract(p.x / W) - 0.5) * W - (hash(vec2(id, 5.0 + z)) - 0.5) * W * 0.4;
      float tall = 9.0 + 5.0 * hash(vec2(id, 6.0 + z));
      vec2 tree = fir(x, p.y + 7.5, tall, 2.1, id + z, uPix * t * 1.5);
      c = mix(c, mix(vec3(0.03, 0.06, 0.1), vec3(0.5, 0.56, 0.82), tree.y), tree.x * step(i == 0 ? 0.2 : 0.55, hash(vec2(id, 7.0 + z))));
    }
    float tr = (-ROOM.z - 1.4 - o.z) / min(d.z, -1e-3);
    vec3 pr = o + d * tr;
    float px = uPix * tr * 1.5;
    float bal = (1.0 - smoothstep(0.028, 0.028 + px, abs(fract(pr.x / 0.17) - 0.5) * 0.17)) * step(pr.y, 1.0) * step(0.08, pr.y);
    float rail = max(1.0 - smoothstep(0.045, 0.045 + px, abs(pr.y - 1.0)), 1.0 - smoothstep(0.04, 0.04 + px, abs(pr.y - 0.12)));
    c = mix(c, vec3(0.09, 0.06, 0.05), max(bal, rail));
    float cap = 1.05 + 0.07 + 0.04 * noise(vec2(pr.x * 2.3, 1.0));
    c = mix(c, vec3(0.62, 0.68, 0.9), step(1.04, pr.y) * (1.0 - smoothstep(cap, cap + px * 2.0, pr.y)));
    if (pr.y < 0.08) c = mix(vec3(0.3, 0.36, 0.6), vec3(0.5, 0.56, 0.82), noise(pr.xx * 1.3));
    return c;
  }
  // Round logs, one on another.
  vec3 logs(float u, float v) {
    float lg = fract(v / 0.34), id = floor(v / 0.34);
    float round_ = sqrt(max(0.0, 1.0 - pow(2.0 * lg - 1.0, 2.0)));
    vec3 wood = mix(vec3(0.26, 0.15, 0.08), vec3(0.42, 0.26, 0.14), hash(vec2(id, 1.0))) * (0.8 + 0.3 * noise(vec2(u * 1.4 + id * 7.0, v * 46.0)));
    return wood * (0.25 + 0.75 * round_);
  }
  vec3 chalet(vec3 o, vec3 d) {
    d += vec3(1e-5);
    float tx = ((d.x > 0.0 ? ROOM.x : -ROOM.x) - o.x) / d.x;
    float tz = ((d.z > 0.0 ? ROOM.z : -ROOM.z) - o.z) / d.z;
    float ty = d.y > 0.0 ? (ROOM.y - o.y) / d.y : 1e5;
    float t = min(tx, min(ty, tz));
    vec3 p = o + d * t, col;
    float px = uPix * t * 1.5;
    float flick = 0.86 + 0.14 * sin(uTime * 9.0) * sin(uTime * 5.3 + 1.0);
    vec3 warm = vec3(1.0, 0.62, 0.3);
    if (t == tz && d.z < 0.0) {
      // The gable end, all glass in a frame of timber: the mountains through it, a little snow coming down outside.
      float crest = 4.75 - 0.36 * abs(p.x);
      float glass = step(0.42, p.y) * step(p.y, crest) * step(abs(p.x), 6.3);
      float postd = abs(fract(p.x / 2.3 + 0.5) - 0.5) * 2.3;
      float frame = max(1.0 - smoothstep(0.075, 0.075 + px, postd), 1.0 - smoothstep(0.06, 0.06 + px, abs(p.y - 2.75)));
      frame = max(frame, 1.0 - smoothstep(0.1, 0.1 + px, abs(p.y - crest)));
      vec3 timber = vec3(0.24, 0.14, 0.08) * (0.7 + 0.5 * noise(vec2(p.x * 30.0, p.y * 2.0))) * (0.6 + 0.4 * smoothstep(0.0, 3.0, p.y));
      vec3 outside = alps(o, d);
      float flakes = specks(p.xy * 0.42, 3.0, vec2(uTime * 0.04, uTime * 0.26), 0.085, 2.0) + specks(p.xy * 0.42, 6.5, vec2(-uTime * 0.02, uTime * 0.36), 0.065, 6.0);
      outside = mix(outside, vec3(0.86, 0.9, 1.0), min(1.0, flakes) * 0.6);
      // Frost in the corners of each pane.
      vec2 pane = vec2(postd / 1.15, abs(fract((p.y - 0.42) / 2.33) - 0.5) * 2.0);
      outside = mix(outside, vec3(0.8, 0.87, 1.0), smoothstep(0.86, 1.0, max(1.0 - pane.x, 0.0) * 0.0 + length(vec2(1.0 - pane.x, pane.y)) * 0.72 + 0.2 * noise(p.xy * 9.0)) * 0.5);
      col = mix(timber, outside, glass * (1.0 - frame));
      col = mix(col, timber * 1.1, glass * frame);
    } else if (t == ty) {
      // Planks overhead, heavy beams across them, small lamps strung along the beams.
      float beam = abs(fract(p.z / 2.6 + 0.5) - 0.5) * 2.6;
      col = vec3(0.2, 0.12, 0.07) * (0.6 + 0.4 * step(0.06, fract(p.x / 0.3))) * 0.5;
      col = mix(col, vec3(0.1, 0.06, 0.035), 1.0 - smoothstep(0.2, 0.22, beam));
      float lampAt = abs(fract(p.x / 0.5) - 0.5) * 0.5;
      float ld = length(vec2(lampAt, beam - 0.24));
      col += vec3(1.0, 0.76, 0.4) * (smoothstep(0.05, 0.02, ld) * 1.4 + exp(-ld * ld * 30.0) * 0.4) * (0.75 + 0.25 * sin(uTime * 1.4 + floor(p.x / 0.5) * 2.1 + floor(p.z / 2.6)));
    } else {
      // Log walls. A lantern here and there; a small window on one side, a door on the wall behind.
      bool side = t == tx;
      float u = side ? p.z : p.x, v = p.y;
      col = logs(u, v);
      float bay = abs(fract(u / 4.6 + 0.5) - 0.5) * 4.6;
      vec2 lq = vec2(bay, v - 2.5);
      col *= 0.42 + 1.5 * exp(-dot(lq * vec2(1.0, 0.6), lq * vec2(1.0, 0.6)) * 0.9);
      float lantern = (1.0 - smoothstep(0.1, 0.1 + px, abs(lq.x))) * (1.0 - smoothstep(0.16, 0.16 + px, abs(lq.y)));
      col = mix(col, vec3(1.0, 0.8, 0.46) * (0.8 + 0.2 * flick), lantern * smoothstep(0.012, 0.02, abs(lq.x)) * 0.9 + lantern * 0.1);
      if (!side) {
        float door = (1.0 - smoothstep(0.6, 0.6 + px, abs(p.x - 2.3))) * (1.0 - smoothstep(2.25, 2.25 + px, v));
        col = mix(col, vec3(0.16, 0.09, 0.05) * (0.7 + 0.3 * step(0.05, fract((p.x - 2.3) / 0.24))) * (0.6 + 0.4 * smoothstep(0.0, 2.0, v)), door);
      }
      col *= 0.55 + 0.45 * smoothstep(0.0, 1.4, v);
    }
    float zb = t;
    // The hearth: a breast of fieldstone before the glass, an arched fire in it, a beam for a shelf with green laid along it.
    {
      vec3 n, c = vec3(1.62, 2.5, -7.6), h = vec3(1.02, 2.5, 0.5);
      float tb = box(o, d, c, h, 0.0, n);
      if (tb > 0.0 && tb < zb) {
        zb = tb;
        vec3 q = o + d * tb - c;
        float v = q.y + 2.5, pq = uPix * tb * 1.5;
        vec2 uvs = n.z > 0.5 ? vec2(q.x, v) : vec2(q.z + 3.0, v);
        // Stones, each its own grey, mortar between.
        vec2 sq = uvs * vec2(3.2, 4.4); sq.x += 0.5 * mod(floor(sq.y), 2.0);
        vec2 sc = floor(sq), sf = fract(sq) - 0.5;
        float mortar = smoothstep(0.36, 0.47, max(abs(sf.x), abs(sf.y)) + 0.07 * noise(sq * 3.0));
        vec3 stone = mix(vec3(0.2, 0.18, 0.17), vec3(0.4, 0.36, 0.32), hash(sc)) * (0.8 + 0.3 * noise(sq * 5.0));
        stone = mix(stone, vec3(0.09, 0.08, 0.08), mortar);
        col = stone * (0.5 + 0.5 * max(0.0, dot(n, normalize(vec3(-0.5, 0.3, 0.8)))));
        if (n.z > 0.5) {
          float arch = v - 0.72 - sqrt(max(0.0, 0.3364 - q.x * q.x)) * 0.86;
          float opening = (1.0 - smoothstep(0.0, pq, arch)) * step(abs(q.x), 0.58) * smoothstep(0.2, 0.2 + pq, v);
          vec3 flames = fire(vec2(q.x / 0.62, (v - 0.3) / 0.85), 3.0);
          float near = max(arch, 0.0);
          col += warm * exp(-near * 2.4) * 0.42 * flick * (1.0 - opening);
          col = mix(col, vec3(0.014, 0.009, 0.006) + flames, opening);
          col = mix(col, vec3(0.035, 0.018, 0.01) + vec3(1.0, 0.32, 0.05) * 0.3 * noise(vec2(q.x * 30.0, uTime * 2.0)), opening * (1.0 - smoothstep(0.36, 0.42, v + 0.05 * sin(q.x * 13.0))));
          float shelf = smoothstep(1.7, 1.7 + pq, v) * (1.0 - smoothstep(1.92, 1.92 + pq, v));
          col = mix(col, vec3(0.3, 0.18, 0.1) * (0.55 + 0.3 * noise(vec2(q.x * 3.0, v * 60.0)) + 0.25 * flick), shelf);
          // Green along the shelf, small lamps and berries in it.
          float green = 1.0 - smoothstep(0.12, 0.2, abs(v - 2.02 - 0.05 * sin(q.x * 5.0)) + 0.1 * (noise(vec2(q.x * 20.0, v * 20.0)) - 0.5));
          col = mix(col, vec3(0.04, 0.17, 0.08) * (0.6 + 0.9 * noise(vec2(q.x * 36.0, v * 36.0))), green);
          float gl = length(vec2((fract(q.x / 0.2) - 0.5) * 0.2, v - 2.02 - 0.05 * sin(q.x * 5.0) - 0.05 * sin(floor(q.x / 0.2) * 3.7)));
          float gh = hash(vec2(floor(q.x / 0.2), 4.0));
          col += (gh < 0.6 ? vec3(1.0, 0.78, 0.4) : vec3(1.0, 0.16, 0.12)) * smoothstep(0.045, 0.01, gl) * (gh < 0.6 ? 0.7 + 0.3 * sin(uTime * 1.7 + gh * 30.0) : 0.7) * 1.3;
          // Three candles on the beam.
          float cid = floor(q.x / 0.55 + 0.5), cx = q.x - cid * 0.55;
          float wax = (1.0 - smoothstep(0.04, 0.04 + pq, abs(cx))) * step(2.16, v) * step(v, 2.42 + 0.1 * hash(vec2(cid, 1.0))) * step(abs(cid), 1.0);
          col = mix(col, vec3(0.86, 0.8, 0.7) * (0.6 + 0.3 * flick), wax);
          vec2 fq = vec2(cx, v - 2.5 - 0.1 * hash(vec2(cid, 1.0)));
          col += vec3(1.0, 0.8, 0.4) * (smoothstep(0.05, 0.0, length(fq * vec2(1.6, 0.8))) * 1.5 + exp(-dot(fq, fq) * 30.0) * 0.4) * step(abs(cid), 1.0) * (0.8 + 0.2 * sin(uTime * 7.0 + cid * 2.0));
        }
      }
    }
    return col;
  }
#endif

#if SCENE == 16
  // ── Frozen kingdom ───────────────────────────────────────────────────────
  // Everything above the ice: the sky, the mountains of ice, the palace, the frozen fall, the crystals. The floor is
  // the caller's, which looks at this again in its mirror.
  vec3 kingdom(vec3 o, vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0)), back = atan(d.x, -d.z);
    vec2 ring = vec2(cos(back), sin(back));
    float beat = 0.5 + 0.5 * sin(uTime * 0.6);
    vec3 col = mix(vec3(0.15, 0.17, 0.46), vec3(0.03, 0.03, 0.14), smoothstep(-0.02, 0.4, el));
    col += vec3(0.46, 0.28, 0.74) * exp(-max(el, 0.0) * 8.0) * 0.4;
    col += vec3(0.9, 0.94, 1.0) * starsAt(d, 95.0, 0.14) * step(0.0, el);
    col += northern(ring, el, 0.17).brg * vec3(0.8, 0.9, 1.0) * 0.42;
    // A great pale moon, low behind the palace, a ring of haze round it.
    vec3 moon = normalize(vec3(0.085, 0.16, -1.0));
    float toMoon = dot(d, moon), off = acos(clamp(toMoon, -1.0, 1.0));
    col += vec3(0.6, 0.7, 1.0) * (exp(-off * 9.0) * 0.5 + exp(-pow((off - 0.2) * 34.0, 2.0)) * 0.1);
    col = mix(col, vec3(0.9, 0.95, 1.0) * (0.86 + 0.14 * noise(d.xy * 40.0)), 1.0 - smoothstep(0.052, 0.055, off));
    // Mountains of ice all round.
    float tM = cylinder(o, d, 160.0);
    vec3 pM = o + d * tM;
    vec2 rM = normalize(pM.xz);
    float crest = 10.0 + 30.0 * pow(1.0 - abs(2.0 * noise(rM * 3.1 + 2.0) - 1.0), 1.5) + 7.0 * noise(rM * 11.0) + 2.0 * noise(rM * 37.0);
    if (pM.y < crest) {
      float facet = noise(vec2(atan(rM.x, rM.y) * 38.0, pM.y * 0.22));
      col = mix(vec3(0.1, 0.16, 0.4), vec3(0.36, 0.5, 0.86), facet * 0.7 + 0.3 * smoothstep(crest - 6.0, crest, pM.y));
      col += vec3(0.7, 0.85, 1.0) * smoothstep(crest - 0.8, crest, pM.y) * 0.3;
      col = mix(col, vec3(0.3, 0.3, 0.62), smoothstep(14.0, 0.0, pM.y) * 0.5);
    }
    // The frozen fall: a river that stopped on its way down the cliff to the left.
    float tF = cylinder(o, d, 64.0);
    vec3 pF = o + d * tF;
    float uF = atan(pF.x, -pF.z) * 64.0 + 46.0, pxF = uPix * tF * 1.5;
    float lip = 15.0 + 3.0 * noise(vec2(uF * 0.12, 3.0));
    float cliff = (1.0 - smoothstep(15.0, 20.0, abs(uF))) * (1.0 - smoothstep(lip + 2.0 - 2.5 * smoothstep(5.0, 16.0, abs(uF)) - pxF, lip + 2.0 - 2.5 * smoothstep(5.0, 16.0, abs(uF)), pF.y));
    if (cliff > 0.0 && pF.y > -1.0) {
      vec3 rock = mix(vec3(0.06, 0.08, 0.2), vec3(0.2, 0.26, 0.5), noise(vec2(uF * 0.5, pF.y * 0.35)) * 0.7 + 0.3 * noise(vec2(uF * 2.0, pF.y * 1.3)));
      float wide = 5.4 + 1.8 * smoothstep(lip, 0.0, pF.y) + 0.8 * noise(vec2(pF.y * 0.4, 1.0));
      float fall = (1.0 - smoothstep(wide - 0.5, wide, abs(uF))) * step(pF.y, lip);
      float cord = noise(vec2(uF * 2.6, pF.y * 0.1)) * 0.6 + noise(vec2(uF * 7.0, pF.y * 0.3 + 4.0)) * 0.4;
      vec3 ice = mix(vec3(0.24, 0.5, 0.84), vec3(0.86, 0.96, 1.0), cord) * (0.55 + 0.45 * smoothstep(0.0, lip, pF.y));
      // Light slides slowly down the cords of ice.
      ice += vec3(0.8, 0.95, 1.0) * pow(noise(vec2(uF * 5.0, pF.y * 0.9 + uTime * 0.35)), 5.0) * 1.6;
      ice += vec3(0.4, 0.3, 0.9) * 0.14 * beat;
      col = mix(col, mix(rock, ice, fall), cliff);
    }
    // The palace: towers of ice with spires on them, windows alight, the tallest in the middle; a gate at its foot.
    float tP = cylinder(o, d, 105.0);
    vec3 pP = o + d * tP;
    float uP = atan(pP.x, -pP.z) * 105.0 - 1.6, pxP = uPix * tP * 1.5;
    if (abs(uP) < 34.0 && pP.y > -1.0) {
      float W = 5.4, id = floor(uP / W + 0.5), x = uP - id * W;
      float near = exp(-pow(id * W / 16.0, 2.0));
      float tall = 5.0 + 17.0 * near * (0.72 + 0.28 * hash(vec2(id, 3.0))) + 3.0 * hash(vec2(id, 4.0));
      float halfw = 1.25 + 0.75 * near + 0.3 * hash(vec2(id, 5.0));
      float body = tall * 0.7;
      float spire = halfw * 1.15 * (1.0 - (pP.y - body) / (tall - body));
      float inTower = pP.y < body ? 1.0 - smoothstep(halfw - pxP, halfw + pxP, abs(x)) : (1.0 - smoothstep(spire - pxP, spire + pxP, abs(x))) * step(pP.y, tall);
      // Walls between the towers.
      float wallH = 3.2 + 1.6 * near;
      float inWall = (1.0 - smoothstep(wallH - pxP, wallH + pxP, pP.y - 0.35 * step(0.5, fract(uP / 0.9))));
      float there = max(inTower, inWall) * (1.0 - smoothstep(30.0, 34.0, abs(uP)));
      if (there > 0.0) {
        vec3 ice = mix(vec3(0.16, 0.24, 0.56), vec3(0.6, 0.78, 1.0), smoothstep(0.0, tall, pP.y) * 0.8 + 0.2 * noise(vec2(uP * 1.5, pP.y * 0.8)));
        ice *= 0.72 + 0.28 * smoothstep(-halfw, halfw, x);
        // Windows: tall slits, some violet.
        vec2 wq = vec2(x / 0.62, pP.y / 1.9), wf = fract(wq) - 0.5, wc = floor(wq);
        float slit = (1.0 - smoothstep(0.1, 0.1 + pxP * 2.0, abs(wf.x))) * (1.0 - smoothstep(0.3, 0.33, abs(wf.y))) * step(0.42, hash(wc + id * 9.0)) * step(pP.y, body - 0.6) * step(1.2, pP.y) * inTower;
        vec3 glow = hash(wc + id) > 0.6 ? vec3(0.74, 0.5, 1.0) : vec3(0.5, 0.92, 1.0);
        ice = mix(ice, glow * (1.1 + 0.3 * beat), slit);
        // The gate.
        float gate = 1.0 - smoothstep(0.0, pxP * 2.0, max(abs(uP) - 1.5, pP.y - 2.4 - sqrt(max(0.0, 2.25 - uP * uP)) * 0.8));
        ice = mix(ice, mix(vec3(0.6, 0.95, 1.0), vec3(0.8, 0.6, 1.0), smoothstep(0.0, 4.0, pP.y)) * (1.2 + 0.3 * beat), gate);
        ice += vec3(0.7, 0.9, 1.0) * exp(-abs(abs(x) - (pP.y < body ? halfw : spire)) * 5.0) * 0.25 * inTower;
        col = mix(col, mix(ice, vec3(0.34, 0.34, 0.7), 0.18), there);
      }
    }
    // Crystals round the court, taller than a house: three spires to a cluster, light going up through each.
    float tC = cylinder(o, d, 12.6);
    float thC = atan((o + d * tC).x, -(o + d * tC).z);
    float zb = 1e5;
    for (int j = -1; j <= 1; j++) {
      float cid = floor(thC / 0.2617994) + float(j), a = (cid + 0.5) * 0.2617994;
      vec2 at = vec2(sin(a), -cos(a)) * (12.6 + 0.9 * (hash(vec2(cid, 1.0)) - 0.5));
      float size = 0.55 + 0.4 * hash(vec2(cid, 2.0)) + 0.3 * step(abs(cid + 0.5), 1.0);
      for (int i = 0; i < 3; i++) {
        float k = float(i);
        vec2 lean = vec2(hash(vec2(cid, 3.0 + k)) - 0.5, hash(vec2(cid, 6.0 + k)) - 0.5) * 1.5 * step(0.5, k);
        float tall = size * (k < 0.5 ? 5.4 : 2.2 + 1.8 * hash(vec2(cid, 9.0 + k)));
        vec3 n;
        float t = coneHit(o, d, vec3(at.x + lean.x, 0.0, at.y + lean.y), tall, size * (k < 0.5 ? 0.5 : 0.34), n);
        if (t > 0.0 && t < zb) {
          zb = t;
          vec3 p = o + d * t;
          // Six flat sides.
          float fa = (floor(atan(n.x, n.z) / 1.0471976) + 0.5) * 1.0471976;
          vec3 m = normalize(vec3(sin(fa), 0.22, cos(fa)));
          float facing = 0.5 + 0.5 * dot(m, normalize(vec3(-0.4, 0.5, 0.75)));
          facing = facing * 0.7 + 0.3 * hash(vec2(fa, cid + k));
          // Bright along the line where two sides meet.
          float seam = abs(fract(atan(n.x, n.z) / 1.0471976) - 0.5);
          float edge = pow(1.0 - abs(dot(n, -d)), 5.0) * 0.6 + smoothstep(0.44, 0.5, seam) * 0.5;
          float rise = 0.5 + 0.5 * sin(p.y * 1.7 - uTime * 1.1 + cid * 2.3);
          vec3 ice = mix(vec3(0.07, 0.14, 0.46), vec3(0.42, 0.72, 1.0), facing) + vec3(0.8, 0.92, 1.0) * edge * 0.6;
          ice += mix(vec3(0.3, 0.8, 1.0), vec3(0.66, 0.4, 1.0), hash(vec2(cid, 12.0))) * (0.25 + 0.5 * rise) * exp(-p.y * 0.3);
          ice += vec3(1.0) * pow(max(0.0, dot(reflect(d, m), normalize(vec3(0.085, 0.16, -1.0)))), 24.0) * 0.8;
          col = ice;
        }
      }
    }
    return col;
  }
  // The cracks in a sheet of ice: how near a place is to one (0 on it).
  float cracks(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float d1 = 8.0, d2 = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
      vec2 g = vec2(float(x), float(y));
      vec2 at = g + vec2(hash(i + g), hash(i + g + 17.0)) - f;
      float dd = dot(at, at);
      if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd;
    }
    return sqrt(d2) - sqrt(d1);
  }
#endif

#if SCENE == 17
  // ── Christmas village ────────────────────────────────────────────────────
  // A market stall on the round: 'x' from the middle of its pitch, 'y' up. rgb, and how much of it there is.
  vec4 stall(float x, float y, float id, float px) {
    float ax = abs(x), w = 1.85;
    float roofLine = 2.45 + 0.95 * (1.0 - ax / (w + 0.3));
    float inBody = step(ax, w) * step(y, 2.45);
    float inRoof = step(ax, w + 0.3) * step(2.45, y) * step(y, roofLine);
    vec3 wood = vec3(0.22, 0.13, 0.07) * (0.7 + 0.3 * step(0.08, fract(x / 0.22)));
    vec3 c = wood * (0.5 + 0.3 * smoothstep(0.0, 1.0, y));
    // Open above the counter: lit inside, things laid out, a lamp hung in the middle.
    float open_ = step(ax, w - 0.14) * step(1.02, y) * step(y, 2.2);
    vec3 inside = mix(vec3(1.0, 0.62, 0.26), vec3(0.5, 0.24, 0.1), smoothstep(1.0, 2.3, y)) * (0.75 + 0.25 * sin(uTime * 1.1 + id * 3.0));
    float shelf = step(1.3, y) * step(y, 2.0);
    vec2 gq = vec2(x / 0.2, y / 0.34), gc = floor(gq);
    float thing = smoothstep(0.42, 0.34, length(fract(gq) - 0.5)) * step(0.3, hash(gc + id)) * shelf;
    float gh = hash(gc + id * 3.0);
    vec3 goods = gh < 0.3 ? vec3(0.7, 0.1, 0.08) : gh < 0.55 ? vec3(0.85, 0.62, 0.2) : gh < 0.8 ? vec3(0.14, 0.4, 0.2) : vec3(0.8, 0.76, 0.7);
    inside = mix(inside, goods * 0.8, thing);
    vec2 lq = vec2(x, y - 2.02);
    inside += vec3(1.0, 0.86, 0.56) * (smoothstep(0.1, 0.05, length(lq)) + exp(-dot(lq, lq) * 6.0) * 0.5);
    c = mix(c, inside, open_);
    // A valance in red and white under the roof, scalloped.
    float val = step(ax, w + 0.2) * step(2.2 + 0.07 * abs(sin(x * 9.0)), y) * step(y, 2.5);
    c = mix(c, mix(vec3(0.66, 0.08, 0.07), vec3(0.9, 0.88, 0.84), step(0.5, fract(x / 0.44))) * 0.8, val);
    // The roof under snow; small lamps along its edge.
    float thick = 0.24 + 0.06 * sin(x * 6.0 + id * 2.0);
    float snow = step(ax, w + 0.42) * (1.0 - smoothstep(thick, thick + px * 2.0, abs(y - roofLine - 0.06)));
    c = mix(c, wood * 0.8, inRoof * (1.0 - val));
    c = mix(c, mix(vec3(0.5, 0.6, 0.86), vec3(0.93, 0.96, 1.0), smoothstep(-0.2, 0.26, y - roofLine)), snow);
    float bid = floor(x / 0.3), bat = (fract(x / 0.3) - 0.5) * 0.3, bh = hash(vec2(bid, id));
    float bd = length(vec2(bat, y - 2.16 + 0.04 * abs(sin(x * 9.0))));
    c += (bh < 0.5 ? vec3(1.0, 0.8, 0.42) : bh < 0.75 ? vec3(1.0, 0.28, 0.2) : vec3(0.3, 0.9, 0.46)) * ((1.0 - smoothstep(0.04, 0.04 + px, bd)) * 1.4 + exp(-bd * bd * 40.0) * 0.4) * (0.6 + 0.4 * sin(uTime * (1.2 + 2.6 * bh) + bh * 31.0)) * step(ax, w + 0.2);
    return vec4(c, max(max(inBody, inRoof), max(snow, val)));
  }
  // A tall house of the old town: plaster and dark timbers, windows alight, a steep roof under snow.
  vec4 townhouse(float x, float y, float id, float W, float px) {
    float ax = abs(x), w = W * 0.5;
    float wallH = 5.0 + 2.2 * hash(vec2(id, 2.0)), roofH = 2.4 + 1.2 * hash(vec2(id, 3.0));
    float roofLine = wallH + roofH * (1.0 - ax / w);
    if (y > roofLine + 0.5) return vec4(0.0);
    float kind = hash(vec2(id, 4.0));
    vec3 plaster = kind < 0.25 ? vec3(0.62, 0.5, 0.34) : kind < 0.5 ? vec3(0.56, 0.36, 0.3) : kind < 0.75 ? vec3(0.4, 0.46, 0.5) : vec3(0.62, 0.58, 0.5);
    vec3 c = plaster * (0.3 + 0.16 * smoothstep(0.0, 6.0, y)) * (0.9 + 0.1 * noise(vec2(x, y) * 3.0));
    // Timbers: uprights, a rail at each floor, braces in the gable.
    float floorH = 2.35, fy = fract(y / floorH), fl = floor(y / floorH);
    float beams = max(1.0 - smoothstep(0.07, 0.07 + px, abs(fract(x / 1.45 + 0.5) - 0.5) * 1.45), 1.0 - smoothstep(0.06, 0.06 + px, fy * floorH));
    beams = max(beams, (1.0 - smoothstep(0.06, 0.06 + px, abs(abs(x) * 0.9 - (y - wallH)))) * step(wallH, y));
    c = mix(c, vec3(0.07, 0.045, 0.03), beams);
    // Windows, most of them lit; the shop below wider and brighter.
    vec2 wq = vec2(fract(x / 1.45) - 0.5, fy - 0.52);
    float lit = step(0.32, hash(vec2(floor(x / 1.45), fl) + id * 5.0));
    float pane = (1.0 - smoothstep(0.26, 0.26 + px * 0.7, abs(wq.x))) * (1.0 - smoothstep(0.26, 0.26 + px * 0.4, abs(wq.y))) * step(1.0, fl) * step(y, wallH - 0.3);
    float bars = smoothstep(0.02, 0.02 + px * 0.7, abs(wq.x)) * smoothstep(0.015, 0.015 + px * 0.4, abs(wq.y));
    vec3 glass = mix(vec3(0.05, 0.06, 0.1), mix(vec3(1.0, 0.64, 0.26), vec3(1.0, 0.84, 0.5), hash(vec2(floor(x / 1.45), fl + id))), lit) * (0.4 + 0.6 * bars);
    c = mix(c, glass, pane);
    float shop = (1.0 - smoothstep(w - 0.5, w - 0.5 + px, ax)) * step(0.5, y) * step(y, 1.95);
    c = mix(c, mix(vec3(1.0, 0.7, 0.34), vec3(1.0, 0.86, 0.6), noise(vec2(x * 3.0, y * 5.0 + id))) * (0.55 + 0.45 * smoothstep(0.03, 0.05, abs(fract(x / 0.95) - 0.5) * 0.95)), shop);
    c += vec3(1.0, 0.56, 0.2) * exp(-max(y - 1.95, 0.0) * 1.6) * 0.12;
    float there = step(ax, w) * step(y, roofLine);
    float thick = 0.3 + 0.06 * sin(x * 5.0 + id);
    float snow = step(ax, w + 0.1) * (1.0 - smoothstep(thick, thick + px * 2.0, abs(y - roofLine - 0.1))) * step(wallH - 0.3, y);
    c = mix(c, mix(vec3(0.46, 0.56, 0.84), vec3(0.9, 0.94, 1.0), smoothstep(-0.25, 0.3, y - roofLine)), snow);
    return vec4(c, max(there, snow));
  }
#endif

#if SCENE == 18
  // ── Winter forest ────────────────────────────────────────────────────────
  const vec3 MOON = normalize(vec3(-0.085, 0.105, -1.0));
#endif

#if SCENE == 19
  // ── Frozen lake ──────────────────────────────────────────────────────────
  float lakeCracks(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float d1 = 8.0, d2 = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
      vec2 g = vec2(float(x), float(y));
      vec2 at = g + vec2(hash(i + g), hash(i + g + 17.0)) - f;
      float dd = dot(at, at);
      if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd;
    }
    return sqrt(d2) - sqrt(d1);
  }
  // The sky over the lake, and the shore: stars, the long cloud of them, the northern lights, mountains, a star falling now and then.
  vec3 lakeSky(vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0)), back = atan(d.x, -d.z);
    vec2 ring = vec2(cos(back), sin(back));
    vec3 c = mix(vec3(0.03, 0.09, 0.16), vec3(0.008, 0.016, 0.06), smoothstep(-0.02, 0.4, el));
    float stars = starsAt(d, 80.0, 0.2) + starsAt(d.zyx, 150.0, 0.25) * 0.6;
    float milky = smoothstep(0.35, 0.8, fbm(d.xz * 2.4 + d.y * 2.0 + 3.0)) * exp(-pow((d.x * 0.6 + d.y * 0.9 - 0.2) * 2.6, 2.0));
    c += vec3(0.3, 0.34, 0.5) * milky * 0.25 * step(0.0, el);
    c += vec3(0.92, 0.96, 1.0) * stars * (1.0 + milky * 1.5) * step(0.0, el);
    c += northern(ring, el, 0.085) * 1.05;
    // A falling star.
    float turn = floor(uTime / 9.0), since = fract(uTime / 9.0) * 9.0;
    vec2 from = vec2((hash(vec2(turn, 1.0)) - 0.5) * 0.5, 0.2 + 0.12 * hash(vec2(turn, 2.0)));
    vec2 q = vec2(wrap(back - from.x) * cos(el), el - from.y), dir = normalize(vec2(hash(vec2(turn, 3.0)) - 0.3, -0.5));
    float along = dot(q, dir), off = length(q - dir * along), head = since * 0.38;
    c += vec3(0.9, 0.97, 1.0) * smoothstep(0.004, 0.0, off) * smoothstep(head - 0.11, head, along) * step(along, head) * step(since, 0.75) * 1.8;
    // Mountains across the water, snow on them catching the green.
    float crest = 0.022 + 0.06 * pow(1.0 - abs(2.0 * noise(ring * 2.6 + 4.0) - 1.0), 1.4) + 0.014 * noise(ring * 9.0) + 0.004 * noise(ring * 33.0);
    if (el < crest) {
      float face = noise(vec2(back * 34.0 + el * 30.0, el * 60.0));
      c = mix(vec3(0.02, 0.05, 0.1), vec3(0.14, 0.3, 0.34), face * smoothstep(crest - 0.05, crest, el));
      c += vec3(0.2, 0.7, 0.5) * smoothstep(crest - 0.006, crest, el) * 0.16;
    }
    float shore = 0.006 + 0.004 * noise(ring * 60.0) + 0.003 * noise(ring * 190.0);
    if (el < shore) c = vec3(0.012, 0.03, 0.05);
    return c;
  }
#endif

#if SCENE == 20
  // ── Snowed-in loft ───────────────────────────────────────────────────────
  const vec3 ROOM = vec3(6.6, 5.0, 9.0);
  // What the window lets through: 1 in a pane, 0 on a bar. 'q' from the middle of the window.
  float lights20(vec2 q) {
    float inside = step(abs(q.x), 2.5) * step(abs(q.y), 1.55);
    float bars = step(0.035, abs(fract(q.x / 1.0 + 0.5) - 0.5) * 1.0) * step(0.035, abs(fract(q.y / 1.033 + 0.5) - 0.5) * 1.033);
    return inside * bars;
  }
  vec3 loft(vec3 o, vec3 d) {
    d += vec3(1e-5);
    float tx = ((d.x > 0.0 ? ROOM.x : -ROOM.x) - o.x) / d.x;
    float tz = ((d.z > 0.0 ? ROOM.z : -ROOM.z) - o.z) / d.z;
    float ty = d.y > 0.0 ? (ROOM.y - o.y) / d.y : 1e5;
    float t = min(tx, min(ty, tz));
    vec3 p = o + d * t, col;
    float px = uPix * t * 1.5;
    float flick = 0.84 + 0.16 * sin(uTime * 8.0) * sin(uTime * 4.7 + 1.0);
    vec3 warm = vec3(1.0, 0.6, 0.28);
    if (t == ty) {
      // Rafters, boards over them; lamps on a wire from one side to the other.
      float raft = abs(fract(p.x / 1.5 + 0.5) - 0.5) * 1.5;
      col = vec3(0.16, 0.1, 0.06) * (0.5 + 0.3 * step(0.06, fract(p.z / 0.26)));
      col = mix(col, vec3(0.07, 0.045, 0.03), 1.0 - smoothstep(0.1, 0.12, raft));
      float wire = abs(fract(p.z / 3.0 + 0.5) - 0.5) * 3.0, ld = length(vec2((fract(p.x / 0.62) - 0.5) * 0.62, wire));
      col += vec3(1.0, 0.76, 0.4) * (smoothstep(0.06, 0.02, ld) * 1.5 + exp(-ld * ld * 22.0) * 0.45) * (0.8 + 0.2 * sin(uTime * 1.3 + floor(p.x / 0.62) * 2.3 + floor(p.z / 3.0)));
    } else {
      bool side = t == tx;
      float u = side ? p.z : p.x, v = p.y;
      // Old brick, a course of boards along its foot.
      vec2 bq = vec2(u / 0.26, v / 0.085); bq.x += 0.5 * mod(floor(bq.y), 2.0);
      vec2 bc = floor(bq), bf = abs(fract(bq) - 0.5);
      vec3 brick = mix(vec3(0.3, 0.13, 0.09), vec3(0.44, 0.22, 0.14), hash(bc)) * (0.8 + 0.3 * noise(bq * 2.0));
      brick = mix(brick, vec3(0.2, 0.17, 0.15), smoothstep(0.44, 0.47, max(bf.x, bf.y * 1.02)));
      col = brick * (0.34 + 0.3 * smoothstep(0.0, 3.0, v));
      col = mix(col, vec3(0.16, 0.1, 0.06) * (0.7 + 0.3 * step(0.08, fract(u / 0.2))), 1.0 - smoothstep(1.0, 1.0 + px, v));
      if (!side && d.z < 0.0) {
        // The big window: small panes in iron, frost growing in from the corners of each, snow piled on the sill; outside, the blue hour and snow coming down.
        vec2 q = vec2(p.x, v - 2.75);
        float frameAll = step(abs(q.x), 2.58) * step(abs(q.y), 1.63);
        float open_ = lights20(q);
        float el = asin(clamp(d.y, -1.0, 1.0));
        vec3 dusk = mix(vec3(0.3, 0.4, 0.72), vec3(0.07, 0.12, 0.34), smoothstep(-0.05, 0.3, el));
        // Firs outside, dark, snow on them.
        float tt = (-ROOM.z - 9.0 - o.z) / min(d.z, -1e-3);
        vec3 pt = o + d * tt;
        float id = floor(pt.x / 3.4), x = (fract(pt.x / 3.4) - 0.5) * 3.4;
        vec2 tree = fir(x, pt.y + 3.0, 8.0 + 4.0 * hash(vec2(id, 2.0)), 1.7, id, uPix * tt * 1.5);
        dusk = mix(dusk, mix(vec3(0.03, 0.06, 0.12), vec3(0.42, 0.52, 0.8), tree.y), tree.x);
        float flakes = specks(p.xy * 0.5, 3.0, vec2(uTime * 0.04, uTime * 0.3), 0.09, 2.0) + specks(p.xy * 0.5, 6.0, vec2(-uTime * 0.03, uTime * 0.42), 0.07, 6.0);
        dusk = mix(dusk, vec3(0.86, 0.9, 1.0), min(1.0, flakes) * 0.7);
        vec2 pane = vec2(abs(fract(q.x / 1.0 + 0.5) - 0.5) * 2.0, abs(fract(q.y / 1.033 + 0.5) - 0.5) * 2.0);
        // 'pane' is 0 at a bar and 1 in the middle of the glass: frost fills the corners and feathers out along the bars.
        float fern = noise(p.xy * 9.0) * 0.6 + noise(p.xy * 26.0) * 0.4;
        float corner = 1.0 - smoothstep(0.1, 0.42, length(pane) + 0.36 * (fern - 0.5));
        float along = 1.0 - smoothstep(0.0, 0.09, min(pane.x, pane.y) + 0.14 * (fern - 0.5));
        dusk = mix(dusk, vec3(0.76, 0.86, 1.0) * (0.75 + 0.25 * fern), min(1.0, corner + along * 0.5) * 0.8);
        // Snow lying in the bottom of the lowest panes.
        float heap = -1.55 + 0.32 + 0.2 * noise(vec2(p.x * 1.6, 3.0)) + 0.06 * noise(vec2(p.x * 7.0, 1.0));
        dusk = mix(dusk, vec3(0.72, 0.82, 1.0), 1.0 - smoothstep(heap - 0.02, heap + 0.02, q.y));
        col = mix(col, mix(vec3(0.03, 0.03, 0.04), dusk, open_), frameAll);
        // The cold light it throws on the brick round it.
        col += vec3(0.3, 0.44, 0.9) * exp(-max(max(abs(q.x) - 2.58, abs(q.y) - 1.63), 0.0) * 1.8) * 0.1 * (1.0 - frameAll);
      } else if (side && d.x < 0.0 && p.z > -6.4 && p.z < -2.0) {
        // Wall bars.
        float bay = abs(fract((p.z + 6.4) / 1.47) - 0.5) * 1.47;
        float upright = step(0.66, bay) * step(v, 2.8);
        float bar = step(abs(fract(v / 0.21) - 0.5) * 0.21, 0.026) * step(0.2, v) * step(v, 2.7);
        col = mix(col, vec3(0.5, 0.33, 0.19) * (0.4 + 0.5 * smoothstep(0.0, 3.0, v)), max(upright, bar) * 0.95);
      }
      col *= 0.6 + 0.4 * smoothstep(0.0, 1.2, v);
    }
    float zb = t;
    vec3 L = normalize(vec3(0.3, 0.4, 0.8)), steel = vec3(0.06, 0.06, 0.065), hot = vec3(0.5, 0.62, 1.0) * 0.7;
    if (d.z < 0.0) {
      // The rig before the window: two uprights and a bar, a lower bar, rings on straps.
      rod(o, d, vec3(-1.62, 0.0, -6.2), vec3(-1.62, 2.75, -6.2), 0.045, L, steel, hot, col, zb);
      rod(o, d, vec3(1.62, 0.0, -6.2), vec3(1.62, 2.75, -6.2), 0.045, L, steel, hot, col, zb);
      rod(o, d, vec3(-1.62, 2.7, -6.2), vec3(1.62, 2.7, -6.2), 0.03, L, steel, hot, col, zb);
      rod(o, d, vec3(-1.62, 1.25, -6.2), vec3(-2.9, 1.25, -6.2), 0.026, L, steel, hot, col, zb);
      rod(o, d, vec3(-2.9, 0.0, -6.2), vec3(-2.9, 1.25, -6.2), 0.04, L, steel, hot, col, zb);
      for (int i = 0; i < 2; i++) {
        float rx = i == 0 ? -1.2 : -0.72, sw = 0.03 * sin(uTime * 0.8 + rx * 3.0);
        rod(o, d, vec3(rx, 2.7, -6.2), vec3(rx + sw, 1.9, -6.2), 0.011, L, vec3(0.2, 0.17, 0.12), hot * 0.4, col, zb);
      }
      float trg = (-6.2 - o.z) / d.z;
      if (trg > 0.0 && trg < zb) {
        vec2 r = (o + d * trg).xy;
        for (int i = 0; i < 2; i++) {
          float rx = i == 0 ? -1.2 : -0.72, x = rx + 0.03 * sin(uTime * 0.8 + rx * 3.0);
          float ringd = abs(length(r - vec2(x, 1.78)) - 0.115);
          col = mix(col, vec3(0.52, 0.35, 0.2) * 0.85, 1.0 - smoothstep(0.02 - uPix * trg, 0.02 + uPix * trg, ringd));
        }
      }
    }
    // The stove: iron on four feet, a window in its door with the fire behind it, a pipe to the roof.
    {
      vec3 n, c = vec3(1.25, 0.62, -7.6), h = vec3(0.36, 0.44, 0.3);
      float tb = box(o, d, c, h, 0.0, n);
      if (tb > 0.0 && tb < zb) {
        zb = tb;
        vec3 q = o + d * tb - c;
        col = vec3(0.045, 0.042, 0.045) * (0.5 + 0.8 * max(0.0, dot(n, L))) + warm * 0.06 * flick;
        if (n.z > 0.5) {
          float door = 1.0 - smoothstep(0.0, uPix * tb * 2.0, max(abs(q.x) - 0.22, abs(q.y + 0.02) - 0.2));
          vec3 flames = fire(vec2(q.x / 0.3, (q.y + 0.22) / 0.46), 7.0);
          float grate = smoothstep(0.012, 0.02, abs(fract(q.x / 0.11 + 0.5) - 0.5) * 0.11);
          col = mix(col, (vec3(0.5, 0.14, 0.02) * flick + flames) * (0.35 + 0.65 * grate), door);
          col += warm * exp(-length(vec2(q.x, q.y + 0.02)) * 3.0) * 0.14 * flick * (1.0 - door);
        }
      }
      rod(o, d, vec3(1.25, 1.06, -7.7), vec3(1.25, ROOM.y, -7.7), 0.075, L, vec3(0.05, 0.048, 0.05), warm * 0.25, col, zb);
      for (int i = 0; i < 2; i++) rod(o, d, vec3(1.25 + (i == 0 ? -0.28 : 0.28), 0.0, -7.4), vec3(1.25 + (i == 0 ? -0.28 : 0.28), 0.2, -7.4), 0.022, L, steel, warm * 0.3, col, zb);
      // Split logs stacked beside it.
      vec3 nl;
      float tl = box(o, d, vec3(2.2, 0.36, -7.75), vec3(0.42, 0.36, 0.22), 0.0, nl);
      if (tl > 0.0 && tl < zb) {
        zb = tl;
        vec3 q = o + d * tl - vec3(2.2, 0.36, -7.75);
        vec2 lq = vec2(q.x / 0.17, q.y / 0.145); lq.x += 0.5 * mod(floor(lq.y), 2.0);
        float endd = length(fract(lq) - 0.5);
        vec3 wood = mix(vec3(0.5, 0.36, 0.2), vec3(0.3, 0.19, 0.1), smoothstep(0.2, 0.46, endd)) * (0.8 + 0.2 * sin(endd * 50.0));
        col = (nl.z > 0.5 ? mix(wood, vec3(0.05, 0.03, 0.02), smoothstep(0.44, 0.5, endd)) : vec3(0.2, 0.12, 0.07)) * (0.45 + 0.4 * flick);
      }
    }
    return col;
  }
#endif
`,nS=`
#elif SCENE == 13
  o = within(o, 8.6);
  o.y = max(o.y, 0.05);
  {
    vec3 moon = normalize(vec3(-0.42, 0.115, -1.0));
    float back = atan(d.x, -d.z);
    // The sky: deep, a little green low down where the lights of the north show, the moon and its ring of haze.
    col = mix(vec3(0.075, 0.13, 0.3), vec3(0.016, 0.03, 0.1), smoothstep(-0.02, 0.36, el));
    col += vec3(0.9, 0.95, 1.0) * starsAt(d, 90.0, 0.14) * step(0.0, el);
    col += northern(ring, el, 0.13) * 0.34;
    float toMoon = dot(d, moon);
    col += vec3(0.6, 0.74, 1.0) * (pow(max(toMoon, 0.0), 90.0) * 0.3 + pow(max(toMoon, 0.0), 900.0) * 0.5);
    col = mix(col, vec3(1.0, 0.98, 0.9), smoothstep(0.99962, 0.99974, toMoon));
    // Hills, far off under the moon.
    float tH = cylinder(o, d, 150.0);
    vec3 pH = o + d * tH;
    vec2 rH = normalize(pH.xz);
    float hill = 5.0 + 14.0 * noise(rH * 2.2 + 4.0) + 4.0 * noise(rH * 7.0);
    if (pH.y < hill) col = mix(vec3(0.2, 0.3, 0.52), vec3(0.42, 0.54, 0.78), smoothstep(hill - 9.0, hill, pH.y) * (0.5 + 0.5 * noise(rH * 30.0 + pH.y * 0.2)));
    // Two rows of firs behind the village.
    for (int i = 0; i < 2; i++) {
      float R = i == 0 ? 52.0 : 41.0, W = i == 0 ? 3.4 : 4.6;
      float t = cylinder(o, d, R);
      vec3 p = o + d * t;
      float u = atan(p.x, -p.z) * R, id = floor(u / W);
      float x = (fract(u / W) - 0.5) * W - (hash(vec2(id, 11.0 + R)) - 0.5) * W * 0.4;
      float tall = 6.0 + 4.5 * hash(vec2(id, 12.0 + R));
      vec2 tree = fir(x, p.y, tall, 1.7 + 0.5 * hash(vec2(id, 13.0)), id, uPix * t * 1.5);
      vec3 tone = mix(vec3(0.03, 0.08, 0.1), vec3(0.06, 0.13, 0.14), float(i));
      col = mix(col, mix(tone, vec3(0.55, 0.68, 0.9) * (0.75 + 0.25 * float(i)), tree.y), tree.x * step(0.25, hash(vec2(id, 14.0 + R))));
    }
    // The village, round the green.
    float tV = cylinder(o, d, 30.0);
    vec3 pV = o + d * tV;
    float uV = atan(pV.x, -pV.z) * 30.0, idV = floor(uV / 8.2 + 0.5);
    float lot = step(0.22, hash(vec2(idV, 9.0)));
    if (lot > 0.5 && pV.y > 0.0) {
      vec4 house = cottage(uV - idV * 8.2, pV.y, idV, uPix * tV * 1.5);
      col = mix(col, house.rgb, house.a);
    }
    // Snow banked up against the walls.
    float bank = 0.34 + 0.3 * noise(vec2(uV * 0.7, 2.0)) + 0.1 * noise(vec2(uV * 3.1, 5.0));
    if (pV.y < bank) col = mix(vec3(0.34, 0.45, 0.72), vec3(0.6, 0.72, 0.95), smoothstep(0.0, bank, pV.y));
    if (down) {
      // Snow, a trodden path through it to the pole, and the windows' light lying on it before each door.
      float tg = -o.y / d.y, r = length(g.xz);
      vec3 snow = snowfield(g.xz, tg, vec3(0.62, 0.74, 0.96), vec3(0.2, 0.3, 0.56));
      float path = 1.0 - smoothstep(0.22, 0.55, abs(g.x - 0.3 * sin(g.z * 0.5) + 0.75 * smoothstep(-1.5, -4.3, g.z)));
      path *= smoothstep(-0.9, -2.2, g.z) * (1.0 - 0.75 * uSettle);
      snow = mix(snow, vec3(0.3, 0.4, 0.66) * (0.8 + 0.3 * noise(g.xz * vec2(7.0, 3.0))), path * 0.55);
      float gid = floor(atan(g.x, -g.z) * 30.0 / 8.2 + 0.5);
      float before = exp(-pow((r - 26.5) * 0.3, 2.0)) * step(0.22, hash(vec2(gid, 9.0))) * smoothstep(4.1, 1.0, abs(atan(g.x, -g.z) * 30.0 - gid * 8.2));
      snow += vec3(1.0, 0.56, 0.22) * before * 0.42;
      // Snow heaped round the foot of the pole.
      snow = mix(snow, vec3(0.74, 0.84, 1.0), 1.0 - smoothstep(0.2, 0.6, length(g.xz - vec2(-1.08, -4.3))));
      snow = mix(snow, vec3(0.3, 0.42, 0.7), smoothstep(12.0, 30.0, r) * 0.55);
      if (r < 30.0) col = snow;
    }
    // Lamp posts round the green, striped like sweets, a string of lights from each to the next.
    float zb = 1e5;
    for (int i = 0; i < 18; i++) {
      float a = (float(i) + 0.5) * 0.3490659;
      // Only the ones this look could meet.
      if (abs(wrap(a - back)) > 0.5 && length(o.xz) < 6.0) continue;
      vec2 c = vec2(sin(a), -cos(a)) * 9.6;
      vec3 n;
      float t = post(o, d, c, 0.06, 3.1, n);
      vec3 head = vec3(c.x, 3.3, c.y);
      vec3 toHead = head - o;
      float along = dot(toHead, d);
      float miss = length(toHead - d * along);
      if (t > 0.0 && t < zb) {
        vec3 p = o + d * t;
        float stripe = step(0.5, fract(p.y / 0.5 + atan(n.x, n.z) / 6.28318));
        col = mix(vec3(0.72, 0.1, 0.1), vec3(0.9, 0.92, 0.96), stripe) * (0.35 + 0.45 * max(0.0, dot(n, normalize(vec3(-0.4, 0.5, 0.6)))) + 0.4 * smoothstep(1.4, 3.1, p.y));
        zb = t;
      }
      if (along > 0.0) {
        float lamp = 1.0 - smoothstep(0.17, 0.17 + uPix * along * 1.5, miss);
        col = mix(col, vec3(1.0, 0.86, 0.56), lamp);
        col += vec3(1.0, 0.6, 0.24) * exp(-miss * miss * 2.6) * 0.32;
      }
    }
    float tL = cylinder(o, d, 9.6);
    vec3 pL = o + d * tL;
    if (pL.y > 1.8 && pL.y < 3.4) col += garland(atan(pL.x, -pL.z) * 9.6, pL.y - 3.12, 3.3510326, 0.42, 0.37, uPix * tL * 1.5);
    // The pole itself: red and white, a gold ball on it, a lantern hung from an arm.
    {
      vec3 n;
      vec2 c = vec2(-1.08, -4.3);
      float t = post(o, d, c, 0.1, 2.05, n);
      if (t > 0.0) {
        vec3 p = o + d * t;
        float stripe = step(0.5, fract(p.y / 0.42 - atan(n.x, n.z) / 6.28318));
        col = mix(vec3(0.8, 0.1, 0.1), vec3(0.94, 0.95, 0.98), stripe) * (0.4 + 0.6 * max(0.0, dot(n, normalize(vec3(0.5, 0.4, 0.8)))));
      }
      vec3 ball = vec3(c.x, 2.2, c.y) - o;
      float al = dot(ball, d), ms = length(ball - d * al);
      float px = uPix * al * 1.5;
      if (al > 0.0 && ms < 0.2) {
        float lit = sqrt(max(0.0, 1.0 - ms * ms / 0.0324));
        col = mix(col, mix(vec3(0.5, 0.3, 0.06), vec3(1.0, 0.82, 0.4), lit) + vec3(1.0, 0.95, 0.8) * pow(lit, 9.0) * 0.6, 1.0 - smoothstep(0.18 - px, 0.18 + px, ms));
      }
    }
    col = mix(col, vec3(0.9, 0.95, 1.0), snowfall(uv, 1.0) * 0.85);
  }

#elif SCENE == 14
  o.xz = clamp(o.xz, -ROOM.xz + 0.4, ROOM.xz - 0.4);
  o.y = clamp(o.y, 0.05, ROOM.y - 0.3);
  {
    float tf = d.y < 0.0 ? -o.y / d.y : 1e5;
    vec3 pf = o + d * tf;
    float flick = 0.86 + 0.14 * sin(uTime * 9.0) * sin(uTime * 5.3 + 1.0);
    if (d.y < 0.0 && abs(pf.x) < ROOM.x && abs(pf.z) < ROOM.z) {
      // Dark polished stone, the room and the fire mirrored in it; a round rug where the athlete stands.
      vec2 slab = abs(fract(pf.xz / 1.4) - 0.5) * 1.4;
      float joint = smoothstep(0.692 - uPix * tf, 0.697, max(slab.x, slab.y));
      vec3 stone = vec3(0.06, 0.055, 0.06) * (0.8 + 0.4 * fbm(pf.xz * 1.5)) * (0.9 + 0.2 * hash(floor(pf.xz / 1.4)));
      stone *= 1.0 - 0.4 * joint;
      float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
      vec3 seen = penthouse(pf + vec3(0.0, 0.002, 0.0), vec3(d.x, -d.y, d.z));
      col = stone + seen * (0.12 + 0.5 * graze) * (1.0 - 0.5 * joint);
      // The fire's light along the floor.
      col += vec3(1.0, 0.5, 0.2) * exp(-length(pf.xz - vec2(-1.5, -7.0)) * 0.5) * 0.3 * flick;
      float rr = length(pf.xz);
      float rug = 1.0 - smoothstep(2.7 - uPix * tf * 2.0, 2.7 + uPix * tf * 2.0, rr);
      vec3 wool = vec3(0.5, 0.46, 0.42) * (0.9 + 0.14 * noise(pf.xz * 70.0)) * (0.92 + 0.08 * noise(pf.xz * 2.0)) * (0.96 + 0.04 * sin(rr * 46.0));
      wool = mix(wool, vec3(0.34, 0.1, 0.09), (1.0 - smoothstep(0.05, 0.07, abs(rr - 2.4))) * 0.8);
      wool *= 0.66 + 0.26 * exp(-length(pf.xz - vec2(-1.5, -7.0)) * 0.22) * flick + 0.2 * exp(-rr * rr * 0.2);
      col = mix(col, wool, rug);
    } else col = penthouse(o, d);
    // Warmth hanging in the air towards the fire.
    col += vec3(1.0, 0.56, 0.24) * pow(max(0.0, dot(d, normalize(vec3(-1.5, 0.8, -7.0) - o))), 14.0) * 0.08 * flick;
  }

#elif SCENE == 15
  o.xz = clamp(o.xz, -ROOM.xz + 0.4, ROOM.xz - 0.4);
  o.y = clamp(o.y, 0.05, ROOM.y - 0.3);
  {
    float tf = d.y < 0.0 ? -o.y / d.y : 1e5;
    vec3 pf = o + d * tf;
    float flick = 0.86 + 0.14 * sin(uTime * 9.0) * sin(uTime * 5.3 + 1.0);
    if (d.y < 0.0 && abs(pf.x) < ROOM.x && abs(pf.z) < ROOM.z) {
      // Wide boards, waxed; a woven rug where the athlete stands; the fire's light along them.
      float board = floor(pf.x / 0.24);
      float seam = smoothstep(0.106, 0.118, abs(fract(pf.x / 0.24) - 0.5) * 0.24);
      vec3 wood = mix(vec3(0.3, 0.17, 0.085), vec3(0.44, 0.27, 0.14), hash(vec2(board, 3.0))) * (0.8 + 0.3 * noise(vec2(pf.x * 30.0, pf.z * 1.2 + board)));
      wood *= 1.0 - 0.45 * seam;
      float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
      vec3 seen = chalet(pf + vec3(0.0, 0.002, 0.0), vec3(d.x, -d.y, d.z));
      float toFire = length(pf.xz - vec2(1.62, -7.0));
      col = wood * (0.5 + 0.7 * exp(-toFire * 0.3) * flick) + seen * (0.03 + 0.22 * graze) + vec3(1.0, 0.5, 0.2) * exp(-toFire * 0.6) * 0.22 * flick;
      // The blue of the evening comes in over the boards before the glass.
      col += vec3(0.2, 0.3, 0.6) * 0.1 * smoothstep(-4.0, -9.0, pf.z);
      vec2 r = abs(pf.xz) - vec2(2.5, 1.9);
      float rug = 1.0 - smoothstep(-uPix * tf * 2.0, uPix * tf * 2.0, max(r.x, r.y));
      // Deep red wool, two pale lines and a fine zigzag between them along its edge.
      float in_ = -max(r.x, r.y);
      float lines = (1.0 - smoothstep(0.018, 0.026, abs(in_ - 0.16))) + (1.0 - smoothstep(0.018, 0.026, abs(in_ - 0.4)));
      float along = r.x > r.y ? pf.z : pf.x;
      float zig = 1.0 - smoothstep(0.014, 0.024, abs(in_ - 0.28 - (abs(fract(along / 0.16) - 0.5) - 0.25) * 0.26));
      vec3 weave = mix(vec3(0.36, 0.075, 0.07), vec3(0.72, 0.66, 0.56), min(1.0, lines + zig) * 0.85);
      weave *= (0.9 + 0.14 * noise(pf.xz * 70.0)) * (0.94 + 0.06 * sin(pf.z * 150.0)) * (0.55 + 0.5 * exp(-toFire * 0.22) * flick);
      col = mix(col, weave, rug);
    } else col = chalet(o, d);
    col += vec3(1.0, 0.56, 0.24) * pow(max(0.0, dot(d, normalize(vec3(1.62, 0.8, -7.0) - o))), 14.0) * 0.09 * flick;
    col += vec3(1.0, 0.82, 0.6) * (specks(uv, 5.0, vec2(uTime * 0.018, uTime * 0.03), 0.05, 1.0)) * 0.1;
  }

#elif SCENE == 16
  o = within(o, 8.6);
  o.y = max(o.y, 0.05);
  {
    float beat = 0.5 + 0.5 * sin(uTime * 0.6);
    if (down) {
      // A court of ice, clear and dark, the sky and the crystals standing in it; cracks through it, frost blown over it.
      float tg = -o.y / d.y, r = length(g.xz);
      vec3 n = normalize(vec3((noise(g.xz * 2.3) - 0.5) * 0.05, 1.0, (noise(g.xz * 2.3 + 9.0) - 0.5) * 0.05));
      vec3 seen = kingdom(g + vec3(0.0, 0.002, 0.0), reflect(d, n));
      float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
      vec3 ice = vec3(0.02, 0.05, 0.14) + vec3(0.04, 0.1, 0.24) * fbm(g.xz * 0.6);
      float c1 = cracks(g.xz * 0.55), c2 = cracks(g.xz * 1.9 + 4.0);
      float px = uPix * tg;
      ice += vec3(0.6, 0.85, 1.0) * ((1.0 - smoothstep(0.0, 0.02 + px * 0.6, c1)) * 0.55 + (1.0 - smoothstep(0.0, 0.03 + px * 2.0, c2)) * 0.16);
      // The crack goes down into the ice: seen again, fainter, a little further along the look.
      ice += vec3(0.3, 0.5, 0.9) * (1.0 - smoothstep(0.0, 0.03 + px * 0.6, cracks((g.xz + normalize(d.xz) * 0.12) * 0.55))) * 0.18;
      float frost = smoothstep(0.52, 0.8, fbm(g.xz * vec2(0.5, 1.4) + 5.0));
      col = ice + seen * (0.2 + 0.6 * graze);
      col = mix(col, vec3(0.5, 0.62, 0.9), frost * 0.3);
      // Light under the ice, breathing; the rim of the court, and mist lying beyond it.
      col += mix(vec3(0.2, 0.6, 1.0), vec3(0.5, 0.3, 1.0), 0.5 + 0.5 * sin(r * 0.5 - uTime * 0.4)) * exp(-r * r * 0.02) * (0.07 + 0.05 * beat);
      col += vec3(0.5, 0.8, 1.0) * (1.0 - smoothstep(0.03, 0.09, abs(r - 11.6))) * (0.4 + 0.3 * beat);
      col = mix(col, vec3(0.3, 0.34, 0.7), smoothstep(13.0, 40.0, r) * 0.7);
    } else col = kingdom(o, d);
    // Mist low on the horizon, and motes of ice adrift, going up.
    col = mix(col, vec3(0.42, 0.44, 0.84), exp(-abs(el) * 26.0) * 0.28 * (0.6 + 0.4 * fbm(vec2(ring.x * 3.0 + uTime * 0.02, ring.y * 3.0))));
    float motes = specks(uv, 5.0, vec2(sin(uTime * 0.2) * 0.1, -uTime * 0.035), 0.045, 4.0) + specks(uv, 9.0, vec2(0.0, -uTime * 0.05), 0.04, 9.0) + specks(uv, 14.0, vec2(uTime * 0.01, -uTime * 0.06), 0.04, 2.0);
    col += vec3(0.7, 0.9, 1.0) * motes * 0.55;
  }

#elif SCENE == 17
  o = within(o, 8.4);
  o.y = max(o.y, 0.05);
  {
    float back = atan(d.x, -d.z);
    col = mix(vec3(0.16, 0.14, 0.26), vec3(0.03, 0.04, 0.12), smoothstep(-0.02, 0.34, el));
    col += vec3(0.6, 0.34, 0.2) * exp(-max(el, 0.0) * 12.0) * 0.3;
    col += vec3(0.9, 0.95, 1.0) * starsAt(d, 90.0, 0.08) * step(0.0, el);
    // The church behind the roofs: a tower, a spire, a clock with a light in it.
    float tC = cylinder(o, d, 90.0);
    vec3 pC = o + d * tC;
    float uC = atan(pC.x, -pC.z) * 90.0 - 15.0, pxC = uPix * tC * 1.5;
    float spire = 3.0 * (1.0 - (pC.y - 17.0) / 11.0);
    float church = pC.y < 17.0 ? 1.0 - smoothstep(3.0 - pxC, 3.0 + pxC, abs(uC)) : (1.0 - smoothstep(spire - pxC, spire + pxC, abs(uC))) * step(pC.y, 28.0);
    vec3 stone = vec3(0.1, 0.1, 0.16) * (0.7 + 0.5 * smoothstep(0.0, 26.0, pC.y));
    stone = mix(stone, vec3(0.5, 0.6, 0.86), smoothstep(-0.9, -0.2, abs(uC) - spire) * step(17.0, pC.y) * step(0.0, uC) * 0.6);
    float face = length(vec2(uC, pC.y - 13.6));
    stone = mix(stone, vec3(1.0, 0.86, 0.56), 1.0 - smoothstep(1.3, 1.3 + pxC, face));
    stone = mix(stone, vec3(0.1, 0.08, 0.06), (1.0 - smoothstep(0.1, 0.1 + pxC, abs(uC))) * step(13.6, pC.y) * step(pC.y, 14.7) + (1.0 - smoothstep(1.16, 1.16 + pxC, abs(face - 0.0))) * 0.0);
    col = mix(col, stone, church);
    // The houses of the old town, shoulder to shoulder.
    float tH = cylinder(o, d, 38.0);
    vec3 pH = o + d * tH;
    float uH = atan(pH.x, -pH.z) * 38.0, WH = 6.82, idH = floor(uH / WH + 0.5);
    if (pH.y > 0.0) {
      vec4 house = townhouse(uH - idH * WH, pH.y, idH, WH, uPix * tH * 1.5);
      col = mix(col, house.rgb, house.a);
    }
    float bank = 0.3 + 0.24 * noise(vec2(uH * 0.7, 2.0));
    if (pH.y < bank) col = mix(vec3(0.3, 0.36, 0.6), vec3(0.56, 0.64, 0.9), smoothstep(0.0, bank, pH.y));
    float zb = 1e5;
    if (down) {
      // The square: cobbles, snow lying between them and in drifts, the stalls' light on it.
      float tg = -o.y / d.y, r = length(g.xz);
      vec2 cq = g.xz * vec2(7.0, 9.0); cq.x += 0.5 * mod(floor(cq.y), 2.0);
      vec2 cf = abs(fract(cq) - 0.5);
      // Small setts, snow trodden into the joints between them; fading to a plain tone where they are too far to tell apart.
      float joint = smoothstep(0.36, 0.48, max(cf.x, cf.y) + 0.08 * noise(cq * 2.0)) * (1.0 - smoothstep(3.0, 11.0, tg));
      vec3 sett = mix(vec3(0.15, 0.15, 0.19), vec3(0.24, 0.23, 0.27), hash(floor(cq))) * (0.85 + 0.2 * noise(cq * 3.0));
      vec3 snow = snowfield(g.xz, tg, vec3(0.62, 0.7, 0.92), vec3(0.24, 0.3, 0.52));
      vec3 paved = mix(sett, snow * 0.8, joint * 0.75);
      // Bare where feet have kept it so, round where the athlete stands and along the way to the tree; snow over the rest, and over more of it as it settles.
      float trodden = max(exp(-dot(g.xz, g.xz) * 0.09), exp(-pow(g.x * 0.5, 2.0)) * step(g.z, 0.0) * 0.8) * (0.6 + 0.6 * fbm(g.xz * 0.7 + 2.0));
      float cover = 1.0 - smoothstep(0.34 + 0.3 * uSettle, 0.6 + 0.3 * uSettle, trodden);
      vec3 ground = mix(paved, snow, cover);
      float warmth = exp(-pow((r - 12.6) * 0.34, 2.0)) * (1.0 - smoothstep(0.1, 0.3, 0.2 - abs(wrap(atan(g.x, -g.z))) * 0.0));
      ground += vec3(1.0, 0.56, 0.22) * warmth * 0.36 + vec3(1.0, 0.7, 0.36) * exp(-length(g.xz - vec2(0.4, -21.0)) * 0.22) * 0.24;
      ground = mix(ground, vec3(0.26, 0.3, 0.52), smoothstep(16.0, 38.0, r) * 0.5);
      if (r < 38.0) { col = ground; zb = tg; }
    }
    // The great tree in the middle of the square, snow on its boughs.
    col = xmasTree(o, d, vec3(0.4, 0.0, -21.0), 6.6, 2.5, 0.55, col, zb);
    // Stalls either side of the way to it.
    float tS = cylinder(o, d, 14.4);
    vec3 pS = o + d * tS;
    float uS = atan(pS.x, -pS.z) * 14.4, WS = 5.4, idS = floor(uS / WS);
    if (pS.y > 0.0 && tS < zb && hash(vec2(idS, 21.0)) > 0.2) {
      vec4 st = stall(uS - (idS + 0.5) * WS, pS.y, idS, uPix * tS * 1.5);
      col = mix(col, st.rgb, st.a);
    }
    // Lamps round the square on iron posts, a string of lights from one to the next.
    for (int i = 0; i < 18; i++) {
      float a = (float(i) + 0.5) * 0.3490659;
      if (abs(wrap(a - back)) > 0.5 && length(o.xz) < 6.0) continue;
      vec2 c = vec2(sin(a), -cos(a)) * 9.4;
      vec3 n;
      float t = post(o, d, c, 0.05, 3.0, n);
      if (t > 0.0) col = vec3(0.03, 0.035, 0.045) + vec3(1.0, 0.6, 0.3) * 0.1 * max(0.0, n.z) + vec3(0.2, 0.26, 0.4) * pow(1.0 - abs(dot(n, -d)), 2.0);
      vec3 head = vec3(c.x, 3.18, c.y) - o;
      float along = dot(head, d), miss = length(head - d * along);
      if (along > 0.0) {
        col = mix(col, vec3(1.0, 0.88, 0.6), 1.0 - smoothstep(0.14, 0.14 + uPix * along * 1.5, miss));
        col += vec3(1.0, 0.62, 0.26) * exp(-miss * miss * 2.4) * 0.34;
      }
    }
    float tL = cylinder(o, d, 9.4);
    vec3 pL = o + d * tL;
    if (pL.y > 1.8 && pL.y < 3.4) col += garland(atan(pL.x, -pL.z) * 9.4, pL.y - 3.02, 3.2812189, 0.4, 0.36, uPix * tL * 1.5);
    col = mix(col, vec3(0.92, 0.95, 1.0), snowfall(uv, 0.8) * 0.8);
  }

#elif SCENE == 18
  o = within(o, 8.4);
  o.y = max(o.y, 0.05);
  {
    float back = atan(d.x, -d.z);
    float toMoon = dot(d, MOON), off = acos(clamp(toMoon, -1.0, 1.0));
    col = mix(vec3(0.07, 0.13, 0.28), vec3(0.012, 0.03, 0.09), smoothstep(-0.02, 0.4, el));
    col += vec3(0.9, 0.95, 1.0) * starsAt(d, 90.0, 0.1) * step(0.0, el);
    float cloud = smoothstep(0.5, 0.8, band(ring, el, 2.0, uTime * 0.006)) * smoothstep(0.02, 0.1, el);
    col = mix(col, vec3(0.2, 0.28, 0.46), cloud * 0.4);
    col += vec3(0.56, 0.7, 1.0) * (exp(-off * 7.0) * 0.6 + exp(-off * 26.0) * 0.5);
    col = mix(col, vec3(1.0, 0.99, 0.94), 1.0 - smoothstep(0.03, 0.032, off));
    // Low ground far off, then the trees: four rounds of them, each nearer and darker, mist between.
    float hills = 0.012 + 0.03 * noise(ring * 3.0 + 6.0);
    if (el < hills) col = mix(vec3(0.06, 0.11, 0.22), vec3(0.14, 0.22, 0.4), smoothstep(hills - 0.03, hills, el));
    for (int i = 0; i < 4; i++) {
      float k = float(i);
      float R = i == 0 ? 46.0 : i == 1 ? 30.0 : i == 2 ? 19.0 : 11.5, W = i == 0 ? 3.3 : i == 1 ? 4.2 : i == 2 ? 5.2 : 6.02;
      float t = cylinder(o, d, R);
      vec3 p = o + d * t;
      float th = atan(p.x, -p.z), u = th * R, id = floor(u / W);
      float x = (fract(u / W) - 0.5) * W - (hash(vec2(id, 11.0 + R)) - 0.5) * W * 0.16;
      float tall = (i == 3 ? 12.0 : 8.5) + 4.0 * hash(vec2(id, 12.0 + R));
      vec2 tree = fir(x, p.y, tall, W * (0.3 + 0.07 * hash(vec2(id, 13.0 + R))), id + R, uPix * t * 1.5);
      // The nearest stand apart, and leave the way to the moon open.
      float present = step(i == 3 ? 0.42 : i == 2 ? 0.3 : 0.12, hash(vec2(id, 14.0 + R)));
      if (i >= 2) present *= step(i == 3 ? 0.3 : 0.14, abs(th + 0.085));
      float mist = 0.62 - 0.19 * k;
      vec3 dark = mix(vec3(0.016, 0.04, 0.06), vec3(0.1, 0.18, 0.34), mist);
      // Snow on the boughs, bright on the side the moon is.
      vec3 white = mix(vec3(0.5, 0.62, 0.9), vec3(0.2, 0.3, 0.54), mist * 0.8) * (0.8 + 0.4 * smoothstep(0.3, -0.3, x * sign(wrap(th + 0.085))));
      col = mix(col, mix(dark, white, tree.y), tree.x * present);
      // The cabin among the far trees: one window alight, smoke from its chimney.
      if (i == 1) {
        vec2 q = vec2(u + 15.5, p.y);
        float pq = uPix * t * 1.5;
        float roof = 2.5 + 1.5 * (1.0 - abs(q.x) / 3.1);
        float cabin = (1.0 - smoothstep(2.7 - pq, 2.7 + pq, abs(q.x))) * step(q.y, 2.5) + step(abs(q.x), 3.1) * step(2.5, q.y) * (1.0 - smoothstep(roof - pq, roof + pq, q.y));
        vec3 wall = vec3(0.05, 0.05, 0.07) + vec3(0.06, 0.04, 0.03) * step(0.5, fract(q.y / 0.34));
        wall = mix(wall, vec3(0.42, 0.54, 0.84), step(2.5, q.y) * smoothstep(roof - 0.45, roof - 0.3, q.y));
        vec2 w = vec2(q.x - 0.9, q.y - 1.45);
        float pane = (1.0 - smoothstep(0.42, 0.42 + pq, abs(w.x))) * (1.0 - smoothstep(0.36, 0.36 + pq, abs(w.y)));
        wall = mix(wall, vec3(1.0, 0.72, 0.32) * (0.85 + 0.15 * sin(uTime * 1.7)) * (0.4 + 0.6 * smoothstep(0.03, 0.05, abs(w.x)) * smoothstep(0.03, 0.05, abs(w.y))), pane);
        col = mix(col, wall, min(1.0, cabin) * step(0.0, q.y));
        col += vec3(1.0, 0.56, 0.2) * exp(-dot(w, w) * 0.5) * 0.16;
        float up = q.y - 4.3;
        if (up > 0.0) col = mix(col, vec3(0.3, 0.38, 0.56), smoothstep(0.45, 0.75, fbm(vec2((q.x + 1.6 - up * 0.2) * 1.4, up * 1.0 - uTime * 0.3))) * smoothstep(0.4 + up * 0.35, 0.0, abs(q.x + 1.6 - up * 0.2)) * smoothstep(5.0, 0.5, up) * 0.45);
      }
      // Mist lying between this round and the next.
      col = mix(col, vec3(0.2, 0.3, 0.52), exp(-abs(p.y - 0.4) * 0.5) * (0.07 + 0.05 * k) * (0.6 + 0.4 * fbm(vec2(u * 0.12 + uTime * 0.03, k * 3.0))));
    }
    if (down) {
      // Deep snow. The moon is behind the trees, so their shadows come long across it towards us, all one way.
      float tg = -o.y / d.y, r = length(g.xz);
      vec2 m = normalize(MOON.xz);
      float across = g.x * m.y - g.z * m.x, alongM = dot(g.xz, m);
      float trunks = smoothstep(0.52, 0.66, noise(vec2(across * 0.9 + 3.0, alongM * 0.04))) * 0.75 + smoothstep(0.6, 0.72, noise(vec2(across * 2.3, alongM * 0.07 + 9.0))) * 0.4;
      vec3 snow = snowfield(g.xz, tg, vec3(0.6, 0.72, 0.98), vec3(0.26, 0.36, 0.64));
      snow = mix(snow, vec3(0.11, 0.17, 0.38), min(1.0, trunks) * 0.62);
      // The moon's road on the snow.
      snow += vec3(0.6, 0.72, 1.0) * exp(-pow(wrap(back - atan(MOON.x, -MOON.z)) * 5.0, 2.0)) * smoothstep(4.0, 30.0, tg) * 0.2 * (1.0 - min(1.0, trunks));
      snow = mix(snow, vec3(0.16, 0.24, 0.44), smoothstep(9.0, 30.0, r) * 0.6);
      if (r < 46.0) col = snow;
    }
    // The moon's light hanging in the cold air between the trees.
    col += vec3(0.5, 0.64, 1.0) * exp(-off * 5.0) * 0.14;
    // Now and then the wind takes the snow off the boughs and carries it across.
    float turn = floor(uTime / 11.0), since = fract(uTime / 11.0) * 11.0;
    float gust = smoothstep(0.0, 1.0, since) * (1.0 - smoothstep(2.4, 4.6, since));
    float blown = smoothstep(0.5, 0.85, fbm(vec2(uv.x * 1.4 - uTime * 0.9 + turn * 5.0, uv.y * 5.0 + sin(uv.x * 2.0 + uTime) * 0.2))) * (0.5 + 0.5 * noise(vec2(uv.x * 9.0 - uTime * 3.0, uv.y * 30.0)));
    col = mix(col, vec3(0.74, 0.82, 1.0), blown * gust * 0.5);
    col += vec3(0.8, 0.9, 1.0) * (specks(uv, 6.0, vec2(-uTime * (0.03 + 0.5 * gust), uTime * 0.04), 0.04, 3.0) + specks(uv, 11.0, vec2(-uTime * (0.02 + 0.6 * gust), uTime * 0.05), 0.035, 8.0)) * (0.25 + 0.6 * gust);
  }

#elif SCENE == 19
  o = within(o, 8.4);
  o.y = max(o.y, 0.05);
  {
    float back = atan(d.x, -d.z);
    float zb = 1e5;
    if (down) {
      // Black ice, clear to the water under it: the sky lies in it, cracks run through it, snow has blown across it in streaks.
      float tg = -o.y / d.y, r = length(g.xz), px = uPix * tg;
      vec3 n = normalize(vec3((noise(g.xz * 1.7) - 0.5) * 0.035, 1.0, (noise(g.xz * 1.7 + 9.0) - 0.5) * 0.035));
      vec3 seen = lakeSky(reflect(d, n));
      float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
      vec3 ice = vec3(0.008, 0.028, 0.045) + vec3(0.01, 0.04, 0.05) * fbm(g.xz * 0.5);
      float c1 = lakeCracks(g.xz * 0.42), c2 = lakeCracks(g.xz * 1.5 + 4.0);
      ice += vec3(0.62, 0.9, 0.95) * ((1.0 - smoothstep(0.0, 0.016 + px * 0.5, c1)) * 0.5 + (1.0 - smoothstep(0.0, 0.024 + px * 1.6, c2)) * 0.12);
      ice += vec3(0.2, 0.5, 0.56) * (1.0 - smoothstep(0.0, 0.03 + px * 0.5, lakeCracks((g.xz + normalize(d.xz) * 0.16) * 0.42))) * 0.2;
      // Bubbles caught in it as it froze, one over another.
      vec2 bq = g.xz * 3.0, bc = floor(bq);
      float bub = step(0.9, hash(bc)) * (1.0 - smoothstep(0.0, 0.13, length(fract(bq) - 0.5 - (vec2(hash(bc + 1.0), hash(bc + 2.0)) - 0.5) * 0.5))) * (1.0 - smoothstep(2.0, 9.0, tg));
      ice += vec3(0.5, 0.7, 0.76) * bub * 0.28;
      col = ice + seen * (0.3 + 0.62 * graze);
      float blown = smoothstep(0.56, 0.84, fbm(vec2(g.x * 0.22 + g.z * 0.1, g.z * 0.9 - g.x * 0.3) + 5.0));
      col = mix(col, vec3(0.5, 0.64, 0.74) * (0.8 + 0.2 * noise(g.xz * 9.0)), blown * 0.55);
      col = mix(col, lakeSky(normalize(vec3(d.x, 0.004, d.z))) * 0.9 + vec3(0.03, 0.06, 0.07), smoothstep(40.0, 260.0, tg));
      zb = tg;
      // The lanterns' light on the ice.
      for (int i = 0; i < 5; i++) {
        vec2 at = i == 0 ? vec2(-1.32, -4.6) : i == 1 ? vec2(1.5, -5.8) : i == 2 ? vec2(-3.6, -2.2) : i == 3 ? vec2(3.9, -1.0) : vec2(0.6, 6.4);
        float dl = length(g.xz - at);
        col += vec3(1.0, 0.6, 0.24) * (exp(-dl * dl * 1.6) * 0.42 + exp(-dl * 0.9) * 0.1) * (0.85 + 0.15 * sin(uTime * 6.0 + float(i) * 2.0));
      }
    } else col = lakeSky(d);
    // Lanterns of ice, a candle in each.
    for (int i = 0; i < 5; i++) {
      vec2 at = i == 0 ? vec2(-1.32, -4.6) : i == 1 ? vec2(1.5, -5.8) : i == 2 ? vec2(-3.6, -2.2) : i == 3 ? vec2(3.9, -1.0) : vec2(0.6, 6.4);
      vec3 n, c = vec3(at.x, 0.19, at.y);
      float tb = box(o, d, c, vec3(0.15, 0.19, 0.15), 0.5 + float(i), n);
      float fl = 0.85 + 0.15 * sin(uTime * 6.0 + float(i) * 2.0);
      if (tb > 0.0 && tb < zb) {
        vec3 q = o + d * tb - c;
        // The candle is seen through the ice: brightest where the look passes nearest the middle of the block.
        vec3 toMid = c - o;
        float nearMid = length(toMid - d * dot(toMid, d));
        float heart = exp(-nearMid * nearMid * 90.0);
        float edge = smoothstep(0.11, 0.165, max(abs(q.y), max(abs(q.x), abs(q.z)) * 1.05));
        vec3 ice = mix(vec3(0.24, 0.42, 0.5), vec3(0.6, 0.82, 0.9), edge) * (0.8 + 0.2 * noise(q.xy * 22.0 + q.z * 17.0));
        col = ice * (0.5 + 0.3 * max(0.0, n.y)) + vec3(1.0, 0.6, 0.22) * (0.34 + 1.5 * heart) * fl * (1.0 - 0.6 * edge);
      }
      vec3 to = vec3(at.x, 0.2, at.y) - o;
      float al = dot(to, d), ms = length(to - d * al);
      if (al > 0.0) col += vec3(1.0, 0.58, 0.22) * exp(-ms * ms * 4.0) * 0.22 * fl;
    }
    // A breath of mist low over the ice.
    col = mix(col, vec3(0.12, 0.22, 0.26), exp(-abs(el) * 40.0) * 0.3);
    col += vec3(0.7, 0.95, 0.9) * specks(uv, 7.0, vec2(uTime * 0.012, uTime * 0.01), 0.03, 5.0) * 0.12;
  }

#elif SCENE == 20
  o.xz = clamp(o.xz, -ROOM.xz + 0.4, ROOM.xz - 0.4);
  o.y = clamp(o.y, 0.05, ROOM.y - 0.3);
  {
    float tf = d.y < 0.0 ? -o.y / d.y : 1e5;
    vec3 pf = o + d * tf;
    float flick = 0.84 + 0.16 * sin(uTime * 8.0) * sin(uTime * 4.7 + 1.0);
    if (d.y < 0.0 && abs(pf.x) < ROOM.x && abs(pf.z) < ROOM.z) {
      // Old boards, worn pale where people train. The window lies on them in cold light, the stove in warm.
      float board = floor(pf.x / 0.19);
      float seam = smoothstep(0.08, 0.092, abs(fract(pf.x / 0.19) - 0.5) * 0.19);
      vec3 wood = mix(vec3(0.24, 0.15, 0.085), vec3(0.36, 0.24, 0.14), hash(vec2(board, 3.0))) * (0.8 + 0.3 * noise(vec2(pf.x * 34.0, pf.z * 1.1 + board)));
      wood = mix(wood, wood * 1.25 + 0.03, smoothstep(0.45, 0.75, fbm(pf.xz * 0.6)) * exp(-dot(pf.xz, pf.xz) * 0.04));
      wood *= 1.0 - 0.5 * seam;
      // Chalk, where hands have been.
      wood = mix(wood, vec3(0.7, 0.68, 0.64), smoothstep(0.62, 0.9, fbm(pf.xz * 2.2 + 7.0)) * exp(-pow(length(pf.xz - vec2(-0.2, -5.4)) * 0.6, 2.0)) * 0.35);
      vec3 toSky = normalize(vec3(0.05, 0.95, -1.0));
      vec3 q = pf + toSky * ((-ROOM.z - pf.z) / toSky.z);
      float pane = lights20(vec2(q.x, q.y - 2.75));
      float soft = mix(pane, 0.62, 0.7) * (1.0 - smoothstep(2.2, 2.7, abs(q.x))) * (1.0 - smoothstep(1.2, 1.7, abs(q.y - 2.75)));
      float toStove = length(pf.xz - vec2(1.25, -7.0));
      float graze = pow(1.0 - clamp(-d.y, 0.0, 1.0), 3.0);
      vec3 seen = loft(pf + vec3(0.0, 0.002, 0.0), vec3(d.x, -d.y, d.z));
      col = wood * (0.42 + 0.6 * exp(-toStove * 0.32) * flick) + wood * vec3(0.4, 0.56, 1.0) * soft * 0.7 + seen * (0.01 + 0.07 * graze);
      col += vec3(1.0, 0.5, 0.2) * exp(-toStove * 0.7) * 0.2 * flick;
    } else col = loft(o, d);
    col += vec3(1.0, 0.56, 0.24) * pow(max(0.0, dot(d, normalize(vec3(1.25, 0.6, -7.3) - o))), 16.0) * 0.08 * flick;
    col += vec3(0.5, 0.64, 1.0) * pow(max(0.0, dot(d, normalize(vec3(0.0, 2.75, -ROOM.z) - o))), 9.0) * 0.05;
    col += vec3(0.9, 0.9, 1.0) * (specks(uv, 5.0, vec2(uTime * 0.016, uTime * 0.026), 0.05, 1.0) + specks(uv, 9.0, vec2(-uTime * 0.012, uTime * 0.02), 0.04, 5.0)) * 0.1;
  }
`,rS=`
  varying vec2 vNdc;
  void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }
`,iS=`
  precision highp float;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uCam;
  uniform float uTime, uAspect, uDim, uPix, uHigh, uFacing, uPair, uGust, uSettle;
  uniform sampler2D uLogo;
  uniform vec2 uAt;
  varying vec2 vNdc;

  const float PI = 3.14159265;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) { return noise(p) * 0.5 + noise(p * 2.03 + 7.1) * 0.3 + noise(p * 4.1 + 3.3) * 0.2; }
  float wrap(float a) { return mod(a + PI, 2.0 * PI) - PI; }

  // Small things adrift between the camera and the place: one soft speck in a few of the cells of a moving grid.
  float specks(vec2 uv, float scale, vec2 drift, float size, float seed) {
    vec2 q = uv * scale + drift;
    vec2 c = floor(q), f = fract(q) - 0.5;
    vec2 off = (vec2(hash(c + seed + 1.7), hash(c + seed + 9.2)) - 0.5) * 0.7;
    return smoothstep(size, 0.0, length(f - off)) * step(0.8, hash(c + seed));
  }
  // Cloud in a band above the horizon, without a seam round it. 'ring' is the direction read off a circle.
  float band(vec2 ring, float el, float scale, float t) { return fbm(vec2(ring.x * scale + el * 9.0 + t, ring.y * scale - el * 7.0)); }

#if SCENE == 1 || SCENE == 2
  // ── A hall: a room with a floor, four walls and a roof ───────────────────

  // Light through a wall of windows, at a place along the wall (u) and a height (v). kind 1: paper screens in a lattice. kind 2: tall panes, high up.
  float panes(float u, float v, int kind) {
    if (kind == 1) {
      float bay = abs(fract(u / 3.0) - 0.5) * 3.0;
      float inside = step(bay, 1.28) * step(1.25, v) * step(v, 4.35);
      float bars = step(0.035, abs(fract(u / 0.52) - 0.5) * 0.52) * step(0.03, abs(fract(v / 0.44) - 0.5) * 0.44);
      return inside * bars;
    }
    float bay = abs(fract(u / 4.4) - 0.5) * 4.4;
    float inside = step(bay, 1.9) * step(3.3, v) * step(v, 8.3);
    float bars = step(0.05, abs(fract(u / 0.95) - 0.5) * 0.95) * step(0.045, abs(fract(v / 0.83) - 0.5) * 0.83);
    return inside * bars;
  }

  vec3 hall(vec3 o, vec3 d, int kind) {
    vec3 HALL = kind == 1 ? vec3(10.0, 6.4, 10.0) : vec3(15.0, 10.0, 17.0);
    o.xz = clamp(o.xz, -HALL.xz + 0.6, HALL.xz - 0.6);
    o.y = clamp(o.y, 0.05, HALL.y - 0.3);
    d += vec3(1e-5);
    float tx = ((d.x > 0.0 ? HALL.x : -HALL.x) - o.x) / d.x;
    float tz = ((d.z > 0.0 ? HALL.z : -HALL.z) - o.z) / d.z;
    float ty = ((d.y > 0.0 ? HALL.y : 0.0) - o.y) / d.y;
    float t = min(tx, min(ty, tz));
    vec3 p = o + d * t;
    // Where the sun comes in, low: through the right-hand wall of the dojo, through the far wall of the sports hall.
    vec3 sun = kind == 1 ? normalize(vec3(-1.0, -0.27, 0.2)) : normalize(vec3(0.22, -0.3, 1.0));
    vec3 warm = kind == 1 ? vec3(1.0, 0.78, 0.52) : vec3(1.0, 0.6, 0.4);
    vec3 col;
    if (t == ty && d.y < 0.0) {
      // The floor: boards, the sun lying on them in the shape of the windows, and the windows mirrored in the polish.
      float board = floor(p.x / 0.3);
      float seam = smoothstep(0.0, 0.012, abs(fract(p.x / 0.3) - 0.5) * 0.3 - 0.142);
      vec3 wood = kind == 1 ? mix(vec3(0.3, 0.16, 0.09), vec3(0.4, 0.22, 0.12), hash(vec2(board, 3.0))) : mix(vec3(0.06, 0.07, 0.1), vec3(0.09, 0.1, 0.14), hash(vec2(board, 3.0)));
      wood *= 1.0 - 0.3 * seam;
      float lit;
      vec3 r = reflect(d, vec3(0.0, 1.0, 0.0));
      float mirror = 0.0;
      if (kind == 1) {
        vec3 q = p - sun * ((HALL.x - p.x) / -sun.x);
        lit = panes(q.z, q.y, 1);
        if (r.x > 0.0) { vec3 m = p + r * ((HALL.x - p.x) / r.x); mirror = panes(m.z, m.y, 1); }
        if (r.z < 0.0) { vec3 m = p + r * ((-HALL.z - p.z) / r.z); mirror = max(mirror, 0.5 * panes(m.x, m.y, 1)); }
      } else {
        vec3 q = p - sun * ((p.z + HALL.z) / sun.z);
        lit = panes(q.x, q.y, 2);
        if (r.z < 0.0) { vec3 m = p + r * ((-HALL.z - p.z) / r.z); mirror = panes(m.x, m.y, 2); }
      }
      // The light lies soft on the boards: far from the windows the bars of the lattice have blurred away.
      float soft = kind == 1 ? mix(lit, 0.55, smoothstep(2.0, 10.0, HALL.x - p.x)) : lit;
      col = wood * (kind == 1 ? 0.85 : 0.85) + wood * warm * soft * (kind == 1 ? 1.05 : 2.4) + warm * mirror * (kind == 1 ? 0.1 : 0.18);
    } else if (t == ty) {
      // The roof: dark, with its beams.
      float beam = step(0.82, abs(fract(p.x / 2.2) - 0.5) * 2.0) + step(0.9, abs(fract(p.z / 5.5) - 0.5) * 2.0);
      col = (kind == 1 ? vec3(0.2, 0.1, 0.07) : vec3(0.05, 0.055, 0.08)) * (1.0 - 0.5 * min(1.0, beam));
    } else {
      bool side = t == tx;
      float u = side ? p.z : p.x, v = p.y;
      bool sunny = kind == 1 ? (side && d.x > 0.0) : (!side && d.z < 0.0);
      if (kind == 1) {
        float bay = abs(fract(u / 3.0) - 0.5) * 3.0;
        float post = step(1.36, bay);
        float open = panes(u, v, 1);
        float screen = step(bay, 1.28) * step(1.25, v) * step(v, 4.35);
        vec3 woodDark = vec3(0.17, 0.09, 0.06), woodMid = vec3(0.28, 0.15, 0.09);
        col = mix(woodMid, woodDark, post);
        // Paper screens: glowing on the sunny wall, holding a little of the evening on the others.
        col = mix(col, sunny ? vec3(1.0, 0.84, 0.62) * (0.86 + 0.14 * open) : vec3(0.72, 0.52, 0.4) * (0.78 + 0.22 * open), screen);
        col = mix(col, woodDark, screen * (1.0 - open));
        // A band of dull red above them, with a plain roundel over each bay.
        float frieze = step(4.5, v) * step(v, 5.5);
        float ringD = length(vec2(bay, v - 5.0));
        float roundel = smoothstep(0.42, 0.4, ringD) * (0.55 + 0.45 * step(0.5, fract(ringD * 6.0)));
        col = mix(col, mix(vec3(0.42, 0.15, 0.12), vec3(0.78, 0.6, 0.48), roundel * (1.0 - post)), frieze);
        col *= 0.55 + 0.45 * smoothstep(0.0, 1.6, v);
        col *= 1.0 - 0.5 * smoothstep(5.5, 6.3, v);
      } else {
        // Ribbed walls, dark; and one wall of tall panes, high up, with the evening behind it.
        float rib = 0.9 + 0.1 * step(0.5, fract(u / 0.34));
        col = vec3(0.065, 0.075, 0.115) * rib * (0.55 + 0.45 * smoothstep(0.0, 3.0, v));
        if (sunny) {
          float open = panes(u, v, 2);
          float frame = step(abs(fract(u / 4.4) - 0.5) * 4.4, 1.9) * step(3.3, v) * step(v, 8.3);
          vec3 evening = mix(vec3(0.94, 0.5, 0.3), vec3(0.74, 0.52, 0.6), smoothstep(3.3, 8.3, v));
          col = mix(col, mix(vec3(0.035, 0.04, 0.065), evening, open), frame);
        }
      }
    }
    // Sun hanging in the air towards the windows.
    float into = max(0.0, dot(d, -sun));
    col += warm * pow(into, 4.0) * (kind == 1 ? 0.2 : 0.12);
    return col;
  }
#endif
${$x}
${tS}
  void main() {
    vec4 far = uInvProj * vec4(vNdc, 1.0, 1.0);
    vec3 d = normalize((uCamWorld * vec4(normalize(far.xyz / far.w), 0.0)).xyz);
    vec3 o = uCam;
    // The place stands round the subject, turned so that what it is about (its -z) lies behind it for the angle an exercise is shown from.
    float cf = cos(uFacing), sf = sin(uFacing);
    o.xz -= uAt;
    d.xz = vec2(d.x * cf - d.z * sf, d.x * sf + d.z * cf);
    o.xz = vec2(o.x * cf - o.z * sf, o.x * sf + o.z * cf);
    vec2 uv = vNdc * vec2(uAspect, 1.0);
    float az = atan(d.z, d.x), el = asin(clamp(d.y, -1.0, 1.0));
    // Round the horizon without a seam: what varies with direction is read off a circle.
    vec2 ring = vec2(cos(az), sin(az));
    bool down = d.y < 0.0;
    vec3 g = o + d * (-o.y / min(d.y, -1e-4));
    float away = length(g.xz - o.xz);
    vec3 col = vec3(0.0);
    // The camera looks a little down at the subject, so only a low band of sky is ever in the picture:
    // everything that makes a place (ridge, trees, cloud) is kept within about ten degrees of the horizon.

#if SCENE == 1 || SCENE == 2
      col = hall(o, d, SCENE);
      // Dust, turning slowly in the light.
      float dust = specks(uv, 5.0, vec2(uTime * 0.02, uTime * 0.035), 0.06, 1.0) + specks(uv, 9.0, vec2(-uTime * 0.015, uTime * 0.03), 0.05, 5.0);
      col += (SCENE == 1 ? vec3(1.0, 0.82, 0.6) : vec3(1.0, 0.7, 0.5)) * dust * 0.2;
#elif SCENE == 3
      // Mountain meadow.
      vec3 sky = mix(vec3(0.82, 0.91, 0.97), vec3(0.34, 0.58, 0.92), smoothstep(0.0, 0.3, el));
      float cloud = smoothstep(0.5, 0.72, band(ring, el, 2.4, uTime * 0.012)) * smoothstep(0.02, 0.1, el);
      col = mix(sky, vec3(1.0, 0.99, 0.96), cloud * 0.92);
      // A far range, then the mountain itself.
      float range = 0.03 + 0.05 * noise(ring * 2.6 + 9.0) + 0.012 * noise(ring * 11.0);
      if (el < range) col = mix(vec3(0.62, 0.7, 0.86), vec3(0.74, 0.82, 0.92), smoothstep(range, 0.0, el));
      float peak = 0.02 + 0.2 * pow(noise(ring * 1.25 + 4.0), 2.2) + 0.03 * noise(ring * 5.0 + 1.0) + 0.008 * noise(ring * 21.0);
      if (el < peak) {
        float face = noise(ring * 9.0 + vec2(el * 30.0, 0.0));
        vec3 rock = mix(vec3(0.4, 0.4, 0.55), vec3(0.68, 0.68, 0.8), face);
        col = mix(rock, vec3(0.68, 0.78, 0.9), smoothstep(peak, 0.0, el) * 0.6);
      }
      // Woods at its foot: a darker line behind, a lighter one in front.
      float woods = 0.028 + 0.02 * noise(ring * 9.0 + 2.0) + 0.008 * noise(ring * 31.0 + 5.0);
      if (el < woods) col = mix(vec3(0.12, 0.34, 0.2), vec3(0.3, 0.56, 0.26), noise(vec2(az * 90.0, el * 260.0)));
      float bushes = 0.012 + 0.012 * noise(ring * 17.0 + 7.0) + 0.005 * noise(ring * 60.0);
      if (el < bushes) col = mix(vec3(0.3, 0.58, 0.24), vec3(0.56, 0.8, 0.32), noise(vec2(az * 140.0, el * 420.0)));
      if (down) {
        float patchy = fbm(g.xz * 0.32);
        // Wind going through the grass.
        float wind = noise(g.xz * 0.7 + vec2(uTime * 0.35, uTime * 0.1));
        vec3 grass = mix(vec3(0.27, 0.58, 0.2), vec3(0.52, 0.8, 0.3), patchy * 0.65 + wind * 0.35);
        grass *= 0.88 + 0.24 * noise(g.xz * vec2(18.0, 9.0));
        // Small flowers, near.
        vec2 cell = floor(g.xz * 3.0);
        float flower = smoothstep(0.1, 0.03, length(fract(g.xz * 3.0) - 0.5 - (vec2(hash(cell), hash(cell + 4.0)) - 0.5) * 0.6)) * step(0.82, hash(cell + 9.0));
        grass = mix(grass, hash(cell + 2.0) > 0.5 ? vec3(1.0, 0.98, 0.9) : vec3(1.0, 0.86, 0.36), flower * smoothstep(16.0, 5.0, away));
        col = mix(grass, vec3(0.4, 0.66, 0.3), smoothstep(8.0, 44.0, away));
      }
      float seeds = specks(uv, 4.0, vec2(uTime * 0.06, sin(uTime * 0.4) * 0.05), 0.04, 2.0) + specks(uv, 7.0, vec2(uTime * 0.045, -uTime * 0.012), 0.035, 7.0);
      col += vec3(1.0, 1.0, 0.92) * seeds * 0.55;
#elif SCENE == 4
      // Blossom garden at dusk.
      col = mix(vec3(1.0, 0.76, 0.56), vec3(0.3, 0.4, 0.52), smoothstep(-0.01, 0.2, el));
      float wood = 0.035 + 0.04 * noise(ring * 3.0 + 1.0) + 0.012 * noise(ring * 12.0);
      if (el < wood) col = mix(vec3(0.08, 0.16, 0.17), vec3(0.16, 0.29, 0.26), noise(vec2(az * 40.0, el * 160.0)));
      // Cherry trees in a ring round the garden: trunks, and the blossom on them in heaps.
      float lump = noise(ring * 7.0 + 3.0) * 0.5 + noise(ring * 23.0 + 8.0) * 0.32 + noise(ring * 70.0) * 0.18;
      float crown = 0.045 + 0.1 * lump;
      float foot = 0.02 + 0.016 * noise(ring * 15.0 + 2.0);
      float between = abs(fract(az / (2.0 * PI / 11.0) + 0.13) - 0.5) * (2.0 * PI / 11.0);
      float trunk = smoothstep(0.009, 0.004, between + 0.004 * sin(el * 120.0)) * step(el, foot + 0.02) * step(0.0, el);
      if (el < foot) col = mix(vec3(0.07, 0.15, 0.13), vec3(0.13, 0.23, 0.16), noise(vec2(az * 70.0, el * 300.0)));
      col = mix(col, vec3(0.13, 0.085, 0.08), trunk);
      if (el < crown && el > foot) {
        float puff = noise(vec2(az * 60.0, el * 210.0)) * 0.6 + noise(vec2(az * 150.0, el * 520.0)) * 0.4;
        // Lit from below by the lanterns, deeper pink where the heaps turn away.
        vec3 petal = mix(vec3(0.74, 0.4, 0.56), vec3(1.0, 0.86, 0.9), puff * 0.6 + 0.4 * smoothstep(crown, foot, el));
        col = mix(col, petal, smoothstep(foot, foot + 0.008, el) * smoothstep(crown, crown - 0.006, el));
      }
      if (down) {
        float path = smoothstep(1.5, 0.3, abs(g.x - sin(g.z * 0.28) * 1.4));
        vec3 lawn = mix(vec3(0.1, 0.2, 0.12), vec3(0.2, 0.34, 0.17), fbm(g.xz * 0.5));
        lawn = mix(lawn, vec3(0.52, 0.42, 0.3), path * 0.45);
        vec2 cell = floor(g.xz * 4.0);
        lawn = mix(lawn, vec3(1.0, 0.82, 0.88), smoothstep(0.12, 0.04, length(fract(g.xz * 4.0) - 0.5 - (vec2(hash(cell), hash(cell + 3.0)) - 0.5) * 0.6)) * step(0.7, hash(cell + 6.0)) * 0.55 * smoothstep(22.0, 4.0, away));
        col = mix(lawn, vec3(0.1, 0.2, 0.17), smoothstep(6.0, 30.0, away));
      }
      // Lanterns strung between the trees, swaying a little, and the light they keep round them.
      if (el > -0.03 && el < 0.11) for (int i = 0; i < 22; i++) {
        float k = float(i);
        float a = k * 0.2856 + 0.2 + 0.1 * hash(vec2(k, 1.0));
        float e = 0.026 + 0.022 * hash(vec2(k, 2.0)) + 0.002 * sin(uTime * 0.8 + k * 2.0);
        vec2 off = vec2(wrap(az - a) * cos(el), el - e);
        float body = smoothstep(0.011, 0.008, length(off * vec2(1.0, 0.74)));
        col += vec3(1.0, 0.56, 0.24) * exp(-dot(off, off) * 520.0) * 0.55;
        col = mix(col, vec3(1.0, 0.8, 0.46), body);
      }
      float petals = specks(uv + vec2(sin(uTime * 0.5 + uv.y * 3.0) * 0.03, 0.0), 4.5, vec2(uTime * 0.03, uTime * 0.1), 0.05, 3.0) + specks(uv, 8.0, vec2(-uTime * 0.02, uTime * 0.14), 0.045, 8.0);
      col = mix(col, vec3(1.0, 0.8, 0.86), min(1.0, petals) * 0.85);
#elif SCENE == 5
      // Ember sky: the sun has just gone, behind the subject.
      float toSun = max(0.0, dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), vec3(0.0, 0.0, -1.0)));
      vec3 low = mix(vec3(1.0, 0.44, 0.2), vec3(1.0, 0.9, 0.66), pow(toSun, 4.0));
      col = mix(low, vec3(0.2, 0.08, 0.26), smoothstep(0.0, 0.34, el + 0.1 * (1.0 - toSun)));
      // Cloud lit from below: fire on its underside, violet above.
      float cloud = smoothstep(0.44, 0.7, band(ring, el, 2.0, uTime * 0.008)) * smoothstep(0.012, 0.07, el);
      float under = smoothstep(0.35, 0.75, band(ring, el + 0.03, 2.0, uTime * 0.008));
      vec3 lit = mix(vec3(0.3, 0.11, 0.3), vec3(1.0, 0.4, 0.2), under * (0.4 + 0.6 * toSun));
      col = mix(col, lit, cloud * 0.92);
      vec2 cell = floor(vec2(az * cos(el), el) * 120.0);
      col += vec3(1.0, 0.92, 0.84) * smoothstep(0.2, 0.0, length(fract(vec2(az * cos(el), el) * 120.0) - 0.5)) * step(0.96, hash(cell)) * smoothstep(0.16, 0.3, el) * (1.0 - cloud);
      // The field, black against it, with the grass standing up along its edge.
      float field = 0.008 + 0.01 * noise(ring * 80.0) + 0.006 * noise(ring * 260.0);
      if (el < field) {
        col = vec3(0.045, 0.022, 0.05);
        if (down) col += vec3(0.5, 0.16, 0.08) * toSun * smoothstep(3.0, 40.0, away) * 0.35 * (0.6 + 0.4 * noise(g.xz * 3.0));
      }
      float sparks = specks(uv, 6.0, vec2(sin(uTime * 0.3) * 0.1, -uTime * 0.1), 0.035, 4.0) + specks(uv, 11.0, vec2(0.0, -uTime * 0.17), 0.03, 9.0);
      col += vec3(1.0, 0.58, 0.22) * sparks * 0.6;
#elif SCENE == 6
      // Storm night.
      col = mix(vec3(0.12, 0.2, 0.5), vec3(0.03, 0.05, 0.2), smoothstep(0.0, 0.32, el));
      col += vec3(0.46, 0.2, 0.4) * smoothstep(0.1, 0.0, el) * 0.3;
      float cloud = smoothstep(0.4, 0.74, band(ring, el, 1.8, uTime * 0.01));
      vec2 sp = vec2(az * cos(el), el) * 110.0;
      vec2 cell = floor(sp);
      vec2 at = fract(sp) - 0.5 - (vec2(hash(cell + 1.0), hash(cell + 2.0)) - 0.5) * 0.6;
      float star = smoothstep(0.16, 0.0, length(at)) * step(0.9, hash(cell)) * (0.5 + 0.5 * sin(uTime * (1.0 + 3.0 * hash(cell + 3.0)) + hash(cell + 5.0) * 6.3));
      col += vec3(0.86, 0.93, 1.0) * star * step(0.0, el) * (1.0 - cloud * 0.85) * 1.2;
      col = mix(col, vec3(0.2, 0.34, 0.72), cloud * 0.5 * smoothstep(0.0, 0.1, el));
      // Lightning, far off and seldom: the cloud lights up, and a thread of it shows.
      float turn = floor(uTime / 6.5), since = fract(uTime / 6.5) * 6.5;
      float where = hash(vec2(turn, 7.0)) * 2.0 * PI - PI;
      float flash = exp(-since * 6.0) * (0.6 + 0.4 * sin(since * 55.0)) * step(since, 0.9);
      float nearby = exp(-pow(wrap(az - where), 2.0) * 2.4);
      col += vec3(0.5, 0.68, 1.0) * flash * nearby * (0.25 + 0.75 * cloud) * 0.5 * step(0.0, el);
      float path = where + (noise(vec2(el * 30.0, turn)) - 0.5) * 0.22 + (noise(vec2(el * 110.0, turn + 3.0)) - 0.5) * 0.04;
      float bolt = smoothstep(0.004, 0.0, abs(wrap(az - path)) * cos(el)) * step(0.02, el) * step(el, 0.3);
      col += vec3(0.82, 0.92, 1.0) * bolt * flash;
      // Hills, black on the horizon, and still water this side of them holding the sky.
      float hills = 0.008 + 0.022 * noise(ring * 4.0 + 6.0) + 0.006 * noise(ring * 19.0);
      if (el < hills) col = vec3(0.02, 0.03, 0.08);
      if (down) {
        float ripple = noise(vec2(g.x * 0.6, g.z * 2.4 + uTime * 0.2));
        vec3 water = mix(vec3(0.03, 0.05, 0.13), vec3(0.09, 0.15, 0.36), smoothstep(4.0, 60.0, away) * (0.7 + 0.3 * ripple));
        col = water + vec3(0.3, 0.45, 0.8) * flash * nearby * 0.1;
      }
#elif SCENE == 7
      // Ink mountains, on paper.
      vec3 paper = vec3(0.914, 0.906, 0.886);
      col = paper;
      float mist = noise(vec2(ring.x * 3.0 + uTime * 0.015, el * 40.0) + ring.y * 3.0);
      for (int i = 0; i < 3; i++) {
        float k = float(i);
        float ridge = 0.15 - 0.05 * k + (0.1 - 0.02 * k) * (noise(ring * (1.6 + k * 1.4) + 3.0 * k) - 0.5) + 0.012 * noise(ring * (9.0 + 6.0 * k));
        float inside = smoothstep(ridge, ridge - 0.004, el);
        // Dark at the crest, washed away to paper where the mist lies at its foot.
        float body = smoothstep(ridge - 0.085, ridge, el);
        vec3 wash = mix(vec3(0.76, 0.76, 0.75), vec3(0.42, 0.42, 0.46), k / 2.0);
        col = mix(col, wash, inside * (0.2 + 0.8 * body) * (0.7 + 0.3 * mist));
      }
      if (down) col = mix(paper * (0.95 + 0.05 * noise(g.xz * 1.3)), paper, smoothstep(2.0, 14.0, away));
      float petals = specks(uv, 4.0, vec2(uTime * 0.02, uTime * 0.07), 0.035, 6.0);
      col = mix(col, vec3(0.89, 0.31, 0.18), petals * 0.85);
${eS}${nS}#endif
#if SCENE >= 13
    // Changing from one winter place to another: a gust of snow goes across, and the new place is what it leaves behind.
    if (uGust < 1.6) {
      float across = uv.x / uAspect * 0.5 + 0.5;
      float streak = fbm(vec2(uv.x * 1.6 - uGust * 5.0, uv.y * 7.0)) * 0.7 + noise(vec2(uv.x * 9.0 - uGust * 16.0, uv.y * 40.0)) * 0.3;
      float cleared = smoothstep(-0.25, 0.3, uGust * 1.15 - across - (streak - 0.5) * 0.6);
      float tail = smoothstep(1.6, 0.5, uGust) * smoothstep(0.52, 0.8, streak) * 0.5;
      col = mix(vec3(0.82, 0.9, 1.0) * (0.75 + 0.5 * streak), col, cleared) + vec3(0.8, 0.9, 1.0) * tail;
    }
#endif
    gl_FragColor = vec4(col * uDim, 1.0);
  }
`,aS=1.25,oS=13,sS=99,cS=150,lS=.75,uS=class{mesh;coarse=!1;paint;easel=new bi;lens=new si;target=new Qt(2,2,{depthBuffer:!1,minFilter:p,magFilter:p});constructor(){this.paint=new V(new Oa(2,2),new oi({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uInvProj:{value:new z},uCamWorld:{value:new z},uCam:{value:new L},uTime:{value:0},uAspect:{value:1},uDim:{value:1},uPix:{value:.001},uHigh:{value:800},uFacing:{value:0},uPair:{value:0},uGust:{value:99},uSettle:{value:0},uAt:{value:new F},uLogo:{value:null}},defines:{SCENE:0},vertexShader:rS,fragmentShader:iS})),this.paint.frustumCulled=!1,this.easel.add(this.paint),this.mesh=new V(new Oa(2,2),new oi({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uPicture:{value:this.target.texture}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`uniform sampler2D uPicture; varying vec2 vUv; void main() { float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor = vec4(texture2D(uPicture, vUv).rgb + (n - 0.5) / 255.0, 1.0); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.mesh.visible=!1}set(e,t=1){this.mesh.visible=e>0;let n=this.paint.material;e>0&&n.defines.SCENE!==e&&(this.gust=e>=oS&&n.defines.SCENE>=oS?0:sS,this.since=0,n.defines.SCENE=e,n.needsUpdate=!0),e!==8&&e!==9||n.uniforms.uLogo.value||(n.uniforms.uLogo.value=Kd()),n.uniforms.uDim.value=t}gust=sS;since=0;last=0;set pair(e){this.paint.material.uniforms.uPair.value=+!!e}face(e,t,n){this.paint.material.uniforms.uFacing.value=e*Math.PI/180,this.paint.material.uniforms.uAt.value.set(t,n)}update(e,t,n){if(!this.mesh.visible)return;let{width:r,height:i}=e.domElement,a=Math.min(1,(this.coarse?lS:aS)/e.getPixelRatio()),o=Math.max(2,Math.round(r*a)),s=Math.max(2,Math.round(i*a));(this.target.width!==o||this.target.height!==s)&&this.target.setSize(o,s);let c=this.paint.material.uniforms;t.updateMatrixWorld(),c.uInvProj.value.copy(t.projectionMatrix).invert(),c.uCamWorld.value.copy(t.matrixWorld),c.uCam.value.setFromMatrixPosition(t.matrixWorld),c.uTime.value=n;let l=n>0&&this.last>0?Math.min(.1,Math.max(0,n-this.last)):0;this.last=n,this.gust=n>0?this.gust+l:sS,this.since+=l,c.uGust.value=this.gust,c.uSettle.value=Math.min(1,this.since/cS),c.uAspect.value=r/i,c.uHigh.value=s,c.uPix.value=2/(s*t.projectionMatrix.elements[5]),e.setRenderTarget(this.target),e.render(this.easel,this.lens),e.setRenderTarget(null)}dispose(){this.target.dispose(),this.paint.geometry.dispose(),this.paint.material.dispose()}},dS={front:0,"three-quarter":38,side:90,back:180},fS=526605,pS=typeof window<`u`?window.matchMedia?.(`(prefers-reduced-motion: reduce)`):void 0,mS=class{renderer;scene=new bi;camera=new di(26,1,.05,60);view={azimuth:0,elevation:6,distance:5,target:new L(0,.95,0)};key;rims;fill;shadow;sheen;sun;back=new L;look=i.aura.stage;place=new uS;size={width:1,height:1};cover={top:0,bottom:0};coverTo={top:0,bottom:0};constructor(e,t={}){let n=new ql({canvas:e,antialias:!0,powerPreference:`high-performance`});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.toneMapping=4,n.toneMappingExposure=1.05,n.outputColorSpace=Ke,n.shadowMap.enabled=t.shadows??!0,n.shadowMap.type=2,this.renderer=n;let r=this.scene;r.background=new B(fS);let i=new _s(n);r.environment=i.fromScene(new Zx,.04).texture,r.environmentIntensity=.42,i.dispose();let a=new Do(16777215,2.1);a.position.set(1.6,4.2,3.2),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.left=-2.8,a.shadow.camera.right=2.8,a.shadow.camera.top=3,a.shadow.camera.bottom=-2.4,a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.bias=-6e-4,a.shadow.normalBias=.02,a.shadow.radius=5,this.key=a,r.add(a,a.target);let o=new Do(12175615,1.5);o.position.set(-3,2.4,-3);let s=new Do(14273791,1.2);s.position.set(3,2,-2.6),this.rims=[o,s],this.fill=new po(14673663,1315868,.35),r.add(o,s,this.fill),this.shadow=new Aa({opacity:.42});let c=new V(new Ea(7,48),this.shadow);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.sheen=new oi({transparent:!0,depthWrite:!1,uniforms:{uColour:{value:new B(10397913)},uWash:{value:1}},vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uColour; uniform float uWash; varying vec2 vP; void main(){ float r = length(vP); gl_FragColor = vec4(uColour, 0.085 * uWash * exp(-r * r * 0.42)); }`});let l=new V(new Ea(7,48),this.sheen);l.rotation.x=-Math.PI/2,l.position.y=-.001,l.renderOrder=-2,c.renderOrder=-1,r.add(l,c),this.sun=new V(new Ea(1,72),new oi({transparent:!0,depthWrite:!1,uniforms:{uColour:{value:new B(14962734)},uBlaze:{value:0},uTime:{value:0}},vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uColour; uniform float uBlaze, uTime; varying vec2 vP;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ return noise(p) * 0.5 + noise(p * 2.03 + 7.1) * 0.3 + noise(p * 4.1 + 3.3) * 0.2; }
        void main(){
          float r = length(vP);
          if (uBlaze > 0.5) {
            // Flames that climb: the noise travels upward, and the glow reaches higher than it reaches down.
            vec2 q = vec2(vP.x * 2.6, vP.y * 1.7 - uTime * 0.55);
            float f = fbm(q + fbm(q * 1.7 + uTime * 0.2) * 0.9);
            float reach = r * mix(1.5, 0.86, smoothstep(-0.5, 0.8, vP.y));
            float body = exp(-reach * reach * 5.2);
            float tongues = smoothstep(0.5, 0.86, f) * exp(-reach * reach * 2.3);
            // A ring of white heat, as round a sun that is covered.
            float ring = exp(-pow((r - 0.2) * 11.0, 2.0));
            float core = exp(-r * r * 26.0);
            float a = (body * (0.3 + 0.8 * f) + tongues * 0.9 + ring * 0.42 + core * 0.35) * (1.0 - smoothstep(0.8, 1.0, r));
            vec3 hot = mix(uColour, vec3(1.0, 0.93, 0.78), saturate(ring * 0.75 + core * 0.8 + tongues * 0.22));
            // Laid on as light, like the Aura itself: undo the conversion below so the colour stays as deep as it was chosen.
            gl_FragColor = vec4(pow(hot, vec3(2.2)), a);
          } else {
            vec2 q = mat2(0.8, -0.6, 0.6, 0.8) * vP;
            float cloud = noise(q * 2.3) * 0.55 + noise(q * 5.1 + 3.7) * 0.3 + noise(q * 11.0 + 9.1) * 0.15;
            float streak = noise(vec2(vP.x * 2.4 + 4.0, vP.y * 38.0));
            // Solid to the edge above; washed away by a wet brush towards the bottom.
            float edge = 1.0 - smoothstep(0.962, 0.978, r + (cloud - 0.5) * 0.035);
            float worn = smoothstep(-1.0, 0.05, vP.y + (cloud - 0.5) * 0.9);
            gl_FragColor = vec4(uColour, edge * worn * (0.94 + 0.06 * streak));
          }
          #include <colorspace_fragment>
        }`})),this.sun.renderOrder=-3,this.sun.visible=!1,r.add(this.sun),r.add(this.place.mesh)}add(...e){this.scene.add(...e)}set coarse(e){this.place.coarse=e}set pair(e){this.place.pair=e}facing=0;fire;face(){this.facing=this.view.azimuth,this.place.face(this.facing,this.view.target.x,this.view.target.z)}setLook(e,t,n=`aura`){let r=a(e,t);if(this.fire=t?.fire,this.place.set(t?.paint??0,t?.on[n]??1),this.look=r,this.scene.background.set(r.backdrop),this.key.color.set(r.key.colour),this.key.intensity=r.key.power,r.rims.forEach((e,t)=>{this.rims[t].color.set(e.colour),this.rims[t].intensity=e.power}),this.fill.color.set(r.fill.sky),this.fill.groundColor.set(r.fill.ground),this.fill.intensity=r.fill.power,this.scene.environmentIntensity=r.room,this.renderer.toneMappingExposure=r.exposure,this.shadow.opacity=r.floor.shadow,this.sheen.uniforms.uColour.value.set(r.floor.colour),this.sheen.uniforms.uWash.value=r.floor.wash??1,this.sun.visible=!!r.sun,r.sun){let e=this.sun.material;e.uniforms.uColour.value.set(r.sun.colour),e.uniforms.uBlaze.value=+!!r.sun.blaze,e.blending=r.sun.blaze?2:1,this.sun.scale.setScalar(r.sun.radius)}}setAccent(e){let t=this.look.sun;t&&(this.sun.material.uniforms.uColour.value.set(e??t.colour),this.rims[0].color.set(e??this.look.rims[0].colour),this.sheen.uniforms.uColour.value.set(e??this.look.floor.colour))}resize(e,t){this.renderer.setSize(e,t,!1),this.size.width=e,this.size.height=Math.max(1,t),this.project()}setCover(e,t,n=!1){this.coverTo.top=Math.max(0,e),this.coverTo.bottom=Math.max(0,t),n&&(this.cover.top=this.coverTo.top,this.cover.bottom=this.coverTo.bottom,this.project())}settleCover(e){let t=this.coverTo.top-this.cover.top,n=this.coverTo.bottom-this.cover.bottom;if(t===0&&n===0)return!1;let r=e>0?1-Math.exp(-e*9):1,i=Math.abs(t)<.5&&Math.abs(n)<.5;return this.cover.top=i?this.coverTo.top:this.cover.top+t*r,this.cover.bottom=i?this.coverTo.bottom:this.cover.bottom+n*r,this.project(),!0}project(){let{width:e,height:t}=this.size,n=Math.max(t*.22,t-this.cover.top-this.cover.bottom);this.camera.aspect=e/n,this.cover.top>0||this.cover.bottom>0?this.camera.setViewOffset(e,n,0,-Math.min(this.cover.top,t-n),e,t):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}fit(e,t,n=1.18){let r=this.camera.fov*Math.PI/360,i=Math.atan(Math.tan(r)*this.camera.aspect);return Math.max(e/2/Math.tan(r),t/2/Math.tan(i))*n}render(){let{azimuth:e,elevation:t,distance:n,target:r}=this.view,i=e*Math.PI/180,a=t*Math.PI/180;this.camera.position.set(r.x+Math.sin(i)*Math.cos(a)*n,r.y+Math.sin(a)*n,r.z+Math.cos(i)*Math.cos(a)*n),this.camera.lookAt(r),this.key.target.position.set(r.x,0,r.z);let o=this.place.mesh.visible?this.facing*Math.PI/180:0,s=Math.cos(o),c=Math.sin(o),l=(e,t)=>[e*s+t*c,-e*c+t*s],[u,d,f]=this.look.key.from,[p,m]=l(u,f);this.key.position.set(r.x+p,d,r.z+m);let[h,g]=l(-3,-3),[_,v]=l(3,-2.6);this.rims[0].position.set(h,2.4,g),this.rims[1].position.set(_,2,v),this.look.sun&&(this.sun.material.uniforms.uTime.value=performance.now()/1e3,this.back.set(-Math.sin(i),0,-Math.cos(i)),this.sun.position.set(r.x+this.back.x*2.6,r.y+this.look.sun.lift,r.z+this.back.z*2.6),this.sun.lookAt(this.camera.position.x,this.sun.position.y,this.camera.position.z));let y=pS?.matches?0:performance.now()/1e3;this.fire&&(this.rims[this.fire.rim].intensity=this.look.rims[this.fire.rim].power*(1+this.fire.amount*(.5*Math.sin(y*9.1)+.3*Math.sin(y*14.7+1)+.2*Math.sin(y*23.3+2)))),this.place.update(this.renderer,this.camera,y),this.renderer.render(this.scene,this.camera)}dispose(){this.scene.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose()))}),this.place.dispose(),this.scene.environment?.dispose(),this.renderer.dispose()}},hS={head:{height:.92,near:.46},neck:{height:.82,near:.5},top:{height:.72,near:.62},middle:{height:.6,near:.72},hands:{height:.47,near:.62},legs:{height:.2,near:.56},feet:{height:.09,near:.48}},gS=`#ff2f8f`,_S=2.8;function vS(e){return e?e.kind===`reps`?e.period*4:e.kind===`mobility`?e.period*2:9:9}var yS=0,bS=22,xS=class{stage;onState;cast=[];raf=0;last=0;wall=0;playing=!0;active=!0;time=0;settle=-1;speed=1;generation=0;frames=0;fpsClock=0;fps=0;disposed=!1;sets=!1;constructor(e){this.stage=new mS(e),this.raf=requestAnimationFrame(this.frame)}async setCast(e,t={}){let n=++this.generation,i=await Promise.all(e.map(e=>Mf(e.character,r(e.style).build,e.style?.wear)));if(n!==this.generation||this.disposed){i.forEach(e=>e.dispose());return}for(let e of this.cast)e.field.dispose(),e.actor.dispose(),e.props?.removeFromParent();this.cast=e.map((e,t)=>{let n=i[t];n.group.position.x=e.x??0,n.group.rotation.y=(e.facing??0)*Math.PI/180,this.stage.add(n.group);let r=new Pu(n);this.stage.add(r.group,r.world);let a={spec:e,actor:n,field:r,motion:null,pose:mf(),base:new Float32Array(Ru),target:new Float32Array(Ru),lastPhase:0,cosmos:0,frost:0,props:null};this.apply(a,e);let o=a.motion?.props?.(n.rig.body);return o?.length&&(a.props=Xx(o),a.props.position.copy(n.group.position),a.props.rotation.y=n.group.rotation.y,this.stage.add(a.props)),a});let a=r(e[0]?.style).stage;this.pace.wait=2,this.stage.pair=e.length>1,this.place(e[0]?.style);for(let e of this.cast)e.field.setPaint(!!a.paint);this.tint(),this.sets=e.some(e=>e.aura.mode===`living`),this.time=0,this.settle=-1,t.keepView||this.reframe(),this.pose(0)}update(e){if(e.length!==this.cast.length||e.some((e,t)=>e.character!==this.cast[t].spec.character||(e.style?.universe??`aura`)!==(this.cast[t].spec.style?.universe??`aura`)||e.style?.variant!==this.cast[t].spec.style?.variant||!vf(e.style?.wear,this.cast[t].spec.style?.wear)||e.motion!==this.cast[t].spec.motion||e.revision!==this.cast[t].spec.revision||(e.x??0)!==(this.cast[t].spec.x??0)||(e.facing??0)!==(this.cast[t].spec.facing??0)))return void this.setCast(e,{keepView:e.length===this.cast.length});e.forEach((e,t)=>this.apply(this.cast[t],e)),e[0]?.style?.scene!==this.scene&&this.place(e[0]?.style),this.tint();let t=e.some(e=>e.aura.mode===`living`);t!==this.sets&&(this.sets=t,this.settle=-1)}scene;pace={time:0,frames:0,slow:0,wait:2};keepPace(e){let t=this.pace;if(!this.scene||yS>=2||e>500||(t.time+=e,t.frames++,t.time<1e3))return;let n=t.frames/(t.time/1e3)<bS;t.time=0,t.frames=0,t.wait>0?t.wait--:(t.slow=n?t.slow+1:0,t.slow<3||(yS++,t.slow=0,t.wait=1,this.place(this.cast[0]?.spec.style),this.tint()))}place(e){this.scene=e?.scene,this.stage.coarse=yS>=1,this.stage.setLook(r(e).stage,yS>=2?void 0:t(e?.scene),n(e?.universe??`aura`,e?.variant))}apply(t,n){let i=t.spec!==n&&t.spec.aura.theme!==n.aura.theme&&!!_u[n.aura.theme]?.frost;t.spec=n,t.motion=n.motion?Wx(n.motion,n.revision)??null:null;let a=n.motion?e[n.motion]:void 0;t.base.fill(0),n.muscles===`exercise`&&a?t.base.set(Hu(a,t.motion?.detail)):n.muscles&&n.muscles!==`exercise`&&t.base.set(Hu(n.muscles)),t.actor.setStyle(n.style);let o=_u[n.aura.theme]??gu[0],s=new B(o.muscle??n.glow??`#ff2f8f`);t.actor.look.glowA.value.copy(s),t.actor.look.glowB.value.copy(s).lerp(new B(16777215),.72),t.field.setTheme(o,n.aura.tuning),t.actor.look.hairGlow.value.set(o.palette[0]),t.cosmos=o.cosmos??0,t.actor.look.cosmosA.value.set(o.palette[1]??o.palette[0]),t.actor.look.cosmosB.value.set(o.palette[3]??o.palette[0]),t.frost=o.frost?.level??0,t.actor.look.winter.value=o.frost?1+pu.indexOf(o.frost.kind):0,t.actor.look.frostA.value.set(o.palette[0]),t.actor.look.frostB.value.set(o.palette[1]??o.palette[0]),t.actor.look.frostC.value.set(o.palette[2]??o.palette[0]),i&&(t.actor.look.frost.value=Math.max(t.actor.look.frost.value,.9));let c=r(n.style);c.stage.sun?.follows&&t.actor.look.rimColor.value.set(n.aura.mode===`off`?c.rimColour:o.palette[0])}tint(){let e=this.cast[0]?.spec;if(!e||!r(e.style).stage.sun?.follows)return;let t=_u[e.aura.theme]??gu[0];this.stage.setAccent(e.aura.mode===`off`?null:t.palette[1]??t.palette[0])}reframe(e){let t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0),r=new L;for(let e of this.cast){for(let i=0;i<(e.motion?8:1);i++){e.motion?e.motion.pose(i/8,e.actor.rig,e.pose):Gx(e.actor.rig.body,e.pose,0),e.actor.rig.solve(e.pose);let a=e.actor.rig.pos,o=a.head.clone().add(new L(0,e.actor.style.headroom*e.actor.rig.body.scale,0).applyQuaternion(e.actor.rig.rot.head));for(let i of[o,a.handL,a.handR,a.footL,a.footR,a.hips,a.toesL,a.toesR])r.copy(i).applyAxisAngle(new L(0,1,0),e.actor.group.rotation.y).add(e.actor.group.position),t.min(r),n.max(r)}if(e.spec.aura.mode!==`off`){let i=e.actor.rig.body.scale*(e.spec.aura.mode===`full`?.8:.4),a=e.actor.group.position;t.min(r.set(a.x-i,0,a.z-i)),n.max(r.set(a.x+i,0,a.z+i)),n.y+=i*.5}}if(!this.cast.length)return;let i=this.cast.find(e=>e.motion)?.motion,a=this.stage.view;e===void 0?(a.azimuth=i?i.azimuth??dS[i.camera]:0,a.elevation=i?.elevation??4):a.azimuth=typeof e==`number`?e:dS[e],t.y=Math.min(t.y,0);let o=a.azimuth*Math.PI/180,s=Math.abs(Math.cos(o))*(n.x-t.x)+Math.abs(Math.sin(o))*(n.z-t.z);a.target.set((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),this.home=a.target.y,this.tall=Math.max(...this.cast.map(e=>e.actor.rig.body.height)),e===void 0&&this.stage.face(),this.room={height:n.y-t.y+.28,width:s+.34,margin:this.room.margin},a.distance=this.fitted()}room={height:2,width:1,margin:1.12};home=.95;tall=1.8;closeUp=null;drawn={lift:0,near:1};lookAt(e){this.closeUp=e}frameCloseUp(e){Math.abs(this.wanted-this.room.margin)>5e-4?(this.room.margin+=(this.wanted-this.room.margin)*(e>0?1-Math.exp(-e*6):1),this.stage.view.distance=this.fitted()*this.drawn.near):this.room.margin=this.wanted;let t=this.closeUp&&!this.cast.some(e=>e.motion)?hS[this.closeUp]:null,n=t?t.height*this.tall-this.home:0,r=t?t.near:1;if(!t&&Math.abs(this.drawn.near-1)<.002&&Math.abs(this.drawn.lift)<.002){this.drawn.near!==1&&(this.drawn.near=1,this.drawn.lift=0,this.stage.view.target.y=this.home,this.stage.view.distance=this.fitted());return}let i=e>0?1-Math.exp(-e*5.5):1;this.drawn.lift+=(n-this.drawn.lift)*i,this.drawn.near+=(r-this.drawn.near)*i,this.stage.view.target.y=this.home+this.drawn.lift,this.stage.view.distance=this.fitted()*this.drawn.near}get margin(){return this.wanted}set margin(e){this.wanted=e,this.cast.length||(this.room.margin=e)}wanted=1.12;fitted(){return this.stage.fit(this.room.height,this.room.width,this.room.margin)}resize(e,t){this.stage.resize(e,t),this.stage.view.distance=this.fitted(),this.stage.render()}orbit(e,t){let n=this.stage.view;n.azimuth-=e*.4,n.elevation=Math.max(-8,Math.min(70,n.elevation+t*.3))}setSafeArea(e,t,n=!1){this.stage.setCover(e,t,n),n&&(this.stage.view.distance=this.fitted())}turn(e){this.stage.view.azimuth+=e}zoom(e){this.stage.view.distance=Math.max(1.2,Math.min(14,this.stage.view.distance*e))}play(){this.playing=!0}pause(){this.playing=!1}get isPlaying(){return this.playing}setSpeed(e){this.speed=e}setActive(e){this.active=e,this.last=0}seek(e){this.time=Math.max(0,e),this.settle=-1,this.pose(0),this.stage.render()}restart(){this.seek(0),this.playing=!0}release(e){this.cast.forEach((t,n)=>{(e===void 0||e===n)&&t.field.release()})}charge(e){this.cast.forEach((t,n)=>{(e===void 0||e===n)&&t.field.charge()})}get charging(){return this.cast.some(e=>e.field.busy)}get length(){return vS(this.cast.find(e=>e.motion)?.motion??null)}pose(e){let t=this.length;for(let n of this.cast){let r=n.motion,i=r?this.time/r.period:this.time/5,a=this.settle>=0&&r?.kind===`reps`,o=a?0:i%1;r?r.pose(o,n.actor.rig,n.pose):Gx(n.actor.rig.body,n.pose,o),n.actor.pose(n.pose,this.wall);let s=n.props?.getObjectByName(`band`);if(s){let e=new L(s.userData.x,s.userData.height,s.userData.z),t=n.actor.rig.pos[s.userData.to];s.position.copy(e).add(t).multiplyScalar(.5),s.scale.y=Math.max(.01,e.distanceTo(t)),s.quaternion.setFromUnitVectors(new L(0,1,0),t.clone().sub(e).normalize())}let c=n.props?.getObjectByName(`wheel`);if(c){let e=n.actor.rig.pos;c.position.set((e.handL.x+e.handR.x)/2,c.userData.radius,(e.handL.z+e.handR.z)/2),c.rotation.x=c.position.z/c.userData.radius}let l=r?a?.3:r.effort(o):.5+.5*Math.sin(i*Math.PI*2),u=r?.shift?.(o);for(let e=0;e<Ru;e++)n.target[e]=n.base[e]*(r?.68+.32*l:.9+.1*l);if(u){for(let[e,t]of Object.entries(u))if(Lu.includes(e))for(let r of[`L`,`R`])n.target[zu(e,r)]*=t}let d=n.actor.look.act,f=e>0?1-Math.exp(-e*9):1;for(let e=0;e<Ru;e++)d[e]+=(n.target[e]-d[e])*f;let p=n.spec.aura.mode;r?.beat!==void 0&&!a&&p!==`off`&&n.lastPhase<r.beat&&o>=r.beat&&n.field.beat(r.kind===`mobility`?.3:.55),n.lastPhase=o;let m=this.settle>=0&&p===`living`?.1:Iu(p,r?.kind??`hold`,{progress:Math.min(1,this.time/t),effort:l,phase:o,time:this.time},n.spec.aura.level);n.field.update(e,m,this.stage.camera,this.stage.renderer.domElement.height);let h=n.actor.look.cosmos;h.value+=(n.cosmos*Math.min(1,m*1.6)-h.value)*(e>0?1-Math.exp(-e*4):1);let g=n.actor.look.frost;if(g.value+=(n.frost*Math.min(1,m*1.5)-g.value)*(e>0?1-Math.exp(-e*3):1),n.actor.look.clock.value+=e,n.actor.style.hairGlow){let t=n.actor.look.hairCharge;t.value+=(Math.min(1,m*1.6)-t.value)*(e>0?1-Math.exp(-e*5):1)}}}frame=e=>{if(this.disposed)return;if(this.raf=requestAnimationFrame(this.frame),!this.active||!this.cast.length){this.last=0;return}let t=this.last?Math.min(.05,(e-this.last)/1e3):0;this.last&&this.keepPace(e-this.last),this.last=e;let n=this.playing?t*this.speed:0;if(this.settle>=0?(this.settle+=n,this.settle>_S&&(this.settle=-1,this.time=0)):(this.time+=n,this.sets&&this.time>=this.length&&(this.settle=0)),this.wall=t,this.pose(this.playing?n:t*.35),this.wall=0,this.stage.settleCover(t)&&(this.stage.view.distance=this.fitted()),this.frameCloseUp(t),this.stage.render(),this.frames++,this.fpsClock+=t,this.fpsClock>=.5){this.fps=this.frames/this.fpsClock,this.frames=0,this.fpsClock=0;let e=this.cast.find(e=>e.motion)?.motion;this.onState?.({playing:this.playing,time:this.time,length:this.length,phase:this.settle>=0?`settle`:`work`,fps:this.fps,count:e?Math.floor(e.kind===`reps`||e.kind===`mobility`?this.time/e.period+.03:this.time):0})}};dispose(){this.disposed=!0,cancelAnimationFrame(this.raf);for(let e of this.cast)e.field.dispose(),e.actor.dispose(),e.props?.removeFromParent();this.cast=[],this.stage.dispose()}};export{Uf as a,Wx as i,xS as n,Ux as r,gS as t};