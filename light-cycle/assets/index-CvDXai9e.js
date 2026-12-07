(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="172",fu=0,Al=1,pu=2,ah=1,mu=2,An=3,un=0,Se=1,Ke=2,Nn=0,Zi=1,On=2,Cl=3,Rl=4,gu=5,gi=100,vu=101,_u=102,xu=103,Mu=104,yu=200,Su=201,Eu=202,bu=203,ia=204,sa=205,Tu=206,wu=207,Au=208,Cu=209,Ru=210,Pu=211,Iu=212,Lu=213,Du=214,ra=0,oa=1,aa=2,Ji=3,la=4,ca=5,ha=6,ua=7,lh=0,Nu=1,Uu=2,jn=0,ch=1,hh=2,uh=3,Ja=4,Fu=5,dh=6,fh=7,ph=300,Qi=301,ts=302,da=303,fa=304,qr=306,dn=1e3,_i=1001,pa=1002,$e=1003,Bu=1004,Zs=1005,gn=1006,to=1007,xi=1008,zn=1009,mh=1010,gh=1011,Os=1012,Qa=1013,Ei=1014,Rn=1015,Un=1016,tl=1017,el=1018,es=1020,vh=35902,_h=1021,xh=1022,tn=1023,Mh=1024,yh=1025,Ki=1026,ns=1027,Sh=1028,nl=1029,Eh=1030,il=1031,sl=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,ma=35840,ga=35841,va=35842,_a=35843,xa=36196,Ma=37492,ya=37496,Sa=37808,Ea=37809,ba=37810,Ta=37811,wa=37812,Aa=37813,Ca=37814,Ra=37815,Pa=37816,Ia=37817,La=37818,Da=37819,Na=37820,Ua=37821,Nr=36492,Fa=36494,Ba=36495,bh=36283,Oa=36284,za=36285,ka=36286,Ou=3200,zu=3201,Th=0,ku=1,Kn="",Ye="srgb",is="srgb-linear",kr="linear",se="srgb",wi=7680,Pl=519,Hu=512,Vu=513,Gu=514,wh=515,Wu=516,Xu=517,qu=518,Yu=519,Il=35044,eo=35048,Ll="300 es",Pn=2e3,Hr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],no=Math.PI/180,Ha=180/Math.PI;function as(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[s&255]+De[s>>8&255]+De[s>>16&255]+De[s>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function Zu(s,t){return(s%t+t)%t}function io(s,t,e){return(1-e)*s+e*t}function _s(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,r,o,a,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],w=i[1],S=i[4],M=i[7],L=i[2],C=i[5],R=i[8];return r[0]=o*v+a*w+l*L,r[3]=o*g+a*S+l*C,r[6]=o*p+a*M+l*R,r[1]=c*v+h*w+u*L,r[4]=c*g+h*S+u*C,r[7]=c*p+h*M+u*R,r[2]=d*v+f*w+m*L,r[5]=d*g+f*S+m*C,r[8]=d*p+f*M+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new Vt;function Ah(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ku(){const s=Vr("canvas");return s.style.display="block",s}const Dl={};function Wi(s){s in Dl||(Dl[s]=!0,console.warn(s))}function $u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ju(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){const s={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[is]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}const $t=Qu();function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $i(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ai;class td{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Vr("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class Ch{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ro(i[o].image)):r.push(ro(i[o]))}else r=ro(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?td.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;class Ue extends os{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=_i,i=_i,r=gn,o=xi,a=tn,l=zn,c=Ue.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=as(),this.name="",this.source=new Ch(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ph;Ue.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(f+1)/2,L=(p+1)/2,C=(h+d)/4,R=(u+v)/4,I=(m+g)/4;return S>M&&S>L?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=C/n,r=R/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=C/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=R/r,i=I/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ch(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rh extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*v,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),C=Math.atan2(L,p*w);g=Math.sin(g*C)/L,a=Math.sin(a*C)/L}const M=a*w;if(l=l*g+d*M,c=c*g+f*M,h=h*g+m*M,u=u*g+v*M,g===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new _,Fl=new fn;class Gs{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),$s.subVectors(this.max,xs),Ci.subVectors(t.a,xs),Ri.subVectors(t.b,xs),Pi.subVectors(t.c,xs),kn.subVectors(Ri,Ci),Hn.subVectors(Pi,Ri),ei.subVectors(Ci,Pi);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-ei.z,ei.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,ei.z,0,-ei.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-ei.y,ei.x,0];return!ao(e,Ci,Ri,Pi,$s)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,Ci,Ri,Pi,$s))?!1:(js.crossVectors(kn,Hn),e=[js.x,js.y,js.z],ao(e,Ci,Ri,Pi,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new _,new _,new _,new _,new _,new _,new _,new _],on=new _,Ks=new Gs,Ci=new _,Ri=new _,Pi=new _,kn=new _,Hn=new _,ei=new _,xs=new _,$s=new _,js=new _,ni=new _;function ao(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ni.fromArray(s,r);const a=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const rd=new Gs,Ms=new _,lo=new _;class Yr{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(lo)),this.expandByPoint(Ms.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new _,co=new _,Js=new _,Vn=new _,ho=new _,Qs=new _,uo=new _;class Ph{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){co.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(co);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Js),a=Vn.dot(this.direction),l=-Vn.dot(Js),c=Vn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(co).addScaledVector(Js,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,i,r){ho.subVectors(e,t),Qs.subVectors(n,t),uo.crossVectors(ho,Qs);let o=this.direction.dot(uo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(Vn,Qs));if(l<0)return null;const c=a*this.direction.dot(ho.cross(Vn));if(c<0||l+c>o)return null;const h=-a*Vn.dot(uo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ad)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Gn.crossVectors(n,We),Gn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Gn.crossVectors(n,We)),Gn.normalize(),tr.crossVectors(We,Gn),i[0]=Gn.x,i[4]=tr.x,i[8]=We.x,i[1]=Gn.y,i[5]=tr.y,i[9]=We.y,i[2]=Gn.z,i[6]=tr.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],w=n[3],S=n[7],M=n[11],L=n[15],C=i[0],R=i[4],I=i[8],b=i[12],y=i[1],P=i[5],B=i[9],F=i[13],z=i[2],X=i[6],V=i[10],J=i[14],G=i[3],ht=i[7],q=i[11],K=i[15];return r[0]=o*C+a*y+l*z+c*G,r[4]=o*R+a*P+l*X+c*ht,r[8]=o*I+a*B+l*V+c*q,r[12]=o*b+a*F+l*J+c*K,r[1]=h*C+u*y+d*z+f*G,r[5]=h*R+u*P+d*X+f*ht,r[9]=h*I+u*B+d*V+f*q,r[13]=h*b+u*F+d*J+f*K,r[2]=m*C+v*y+g*z+p*G,r[6]=m*R+v*P+g*X+p*ht,r[10]=m*I+v*B+g*V+p*q,r[14]=m*b+v*F+g*J+p*K,r[3]=w*C+S*y+M*z+L*G,r[7]=w*R+S*P+M*X+L*ht,r[11]=w*I+S*B+M*V+L*q,r[15]=w*b+S*F+M*J+L*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],w=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,S=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,M=h*v*c-m*u*c+m*a*f-o*v*f-h*a*p+o*u*p,L=m*u*l-h*v*l-m*a*d+o*v*d+h*a*g-o*u*g,C=e*w+n*S+i*M+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=w*R,t[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*p-n*d*p)*R,t[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*p+n*l*p)*R,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*R,t[4]=S*R,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*R,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*R,t[8]=M*R,t[9]=(m*u*r-h*v*r-m*n*f+e*v*f+h*n*p-e*u*p)*R,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=L*R,t[13]=(h*v*i-m*u*i+m*n*d-e*v*d-h*n*g+e*u*g)*R,t[14]=(m*a*i-o*v*i-m*n*l+e*v*l+o*n*g-e*a*g)*R,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,w=l*c,S=l*h,M=l*u,L=n.x,C=n.y,R=n.z;return i[0]=(1-(v+p))*L,i[1]=(f+M)*L,i[2]=(m-S)*L,i[3]=0,i[4]=(f-M)*C,i[5]=(1-(d+p))*C,i[6]=(g+w)*C,i[7]=0,i[8]=(m+S)*R,i[9]=(g-w)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ii.set(i[0],i[1],i[2]).length();const o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],an.copy(this);const c=1/r,h=1/o,u=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Pn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(a===Pn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Pn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h;let m,v;if(a===Pn)m=(o+r)*u,v=-2*u;else if(a===Hr)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new _,an=new oe,od=new _(0,0,0),ad=new _(1,1,1),Gn=new _,tr=new _,We=new _,Bl=new oe,Ol=new fn;class _n{constructor(t=0,e=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const zl=new _,Li=new fn,En=new oe,er=new _,ys=new _,cd=new _,hd=new fn,kl=new _(1,0,0),Hl=new _(0,1,0),Vl=new _(0,0,1),Gl={type:"added"},ud={type:"removed"},Di={type:"childadded",child:null},fo={type:"childremoved",child:null};class Ee extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new _,e=new _n,n=new fn,i=new _(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Vt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Hl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Hl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ys,er,this.up):En.lookAt(er,ys,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(En),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new _(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new _,bn=new _,po=new _,Tn=new _,Ni=new _,Ui=new _,Wl=new _,mo=new _,go=new _,vo=new _,_o=new re,xo=new re,Mo=new re;class cn{constructor(t=new _,e=new _,n=new _){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),bn.subVectors(n,e),po.subVectors(t,e);const o=ln.dot(ln),a=ln.dot(bn),l=ln.dot(po),c=bn.dot(bn),h=bn.dot(po),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(o,Tn.y),l.addScaledVector(a,Tn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return _o.setScalar(0),xo.setScalar(0),Mo.setScalar(0),_o.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(_o,r.x),o.addScaledVector(xo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),bn.subVectors(t,e),ln.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),ln.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ni.subVectors(i,n),Ui.subVectors(r,n),mo.subVectors(t,n);const l=Ni.dot(mo),c=Ui.dot(mo);if(l<=0&&c<=0)return e.copy(n);go.subVectors(t,i);const h=Ni.dot(go),u=Ui.dot(go);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ni,o);vo.subVectors(t,r);const f=Ni.dot(vo),m=Ui.dot(vo);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ui,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Wl.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Wl,a);const p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Zu(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yo(o,r,t+1/3),this.g=yo(o,r,t),this.b=yo(o,r,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return $t.fromWorkingColorSpace(Ne.copy(this),t),Math.round(qt(Ne.r*255,0,255))*65536+Math.round(qt(Ne.g*255,0,255))*256+Math.round(qt(Ne.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,r=Ne.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ye){$t.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(nr);const n=io(Wn.h,nr.h,e),i=io(Wn.s,nr.s,e),r=io(Wn.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new It;It.NAMES=Lh;let dd=0;class ls extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Zi,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pe extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new _,ir=new tt;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}}class Dh extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fd=0;const Qe=new oe,So=new Ee,Fi=new _,Xe=new Gs,Ss=new Gs,Ae=new _;class _e extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Nh:Dh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Xe.min,Ss.min),Xe.expandByPoint(Ae),Ae.addVectors(Xe.max,Ss.max),Xe.expandByPoint(Ae)):(Xe.expandByPoint(Ss.min),Xe.expandByPoint(Ss.max))}Xe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ae.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),Ae.add(Fi)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new _,l[I]=new _;const c=new _,h=new _,u=new _,d=new tt,f=new tt,m=new tt,v=new _,g=new _;function p(I,b,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[I].add(v),a[b].add(v),a[y].add(v),l[I].add(g),l[b].add(g),l[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,b=w.length;I<b;++I){const y=w[I],P=y.start,B=y.count;for(let F=P,z=P+B;F<z;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new _,M=new _,L=new _,C=new _;function R(I){L.fromBufferAttribute(i,I),C.copy(L);const b=a[I];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),M.crossVectors(C,b);const P=M.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,P)}for(let I=0,b=w.length;I<b;++I){const y=w[I],P=y.start,B=y.count;for(let F=P,z=P+B;F<z;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new _,r=new _,o=new _,a=new _,l=new _,c=new _,h=new _,u=new _;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new oe,ii=new Ph,sr=new Yr,ql=new _,rr=new _,or=new _,ar=new _,Eo=new _,lr=new _,Yl=new _,cr=new _;class St extends Ee{constructor(t=new _e,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Eo.fromBufferAttribute(u,t),o?lr.addScaledVector(Eo,h):lr.addScaledVector(Eo.sub(e),h))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(sr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(sr,ql)===null||ii.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=w,L=S;M<L;M+=3){const C=a.getX(M),R=a.getX(M+1),I=a.getX(M+2);i=hr(this,p,t,n,c,h,u,C,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const w=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);i=hr(this,o,t,n,c,h,u,w,S,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=w,L=S;M<L;M+=3){const C=M,R=M+1,I=M+2;i=hr(this,p,t,n,c,h,u,C,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const w=g,S=g+1,M=g+2;i=hr(this,o,t,n,c,h,u,w,S,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function pd(s,t,e,n,i,r,o,a){let l;if(t.side===Se?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===un,a),l===null)return null;cr.copy(a),cr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,rr),s.getVertexPosition(l,or),s.getVertexPosition(c,ar);const h=pd(s,t,e,n,rr,or,ar,Yl);if(h){const u=new _;cn.getBarycoord(Yl,rr,or,ar,u),i&&(h.uv=cn.getInterpolatedAttribute(i,a,l,c,u,new tt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,l,c,u,new tt)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,l,c,u,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new _,materialIndex:0};cn.getNormal(rr,or,ar,d.normal),h.face=d,h.barycoord=u}return h}class Ve extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function m(v,g,p,w,S,M,L,C,R,I,b){const y=M/R,P=L/I,B=M/2,F=L/2,z=C/2,X=R+1,V=I+1;let J=0,G=0;const ht=new _;for(let q=0;q<V;q++){const K=q*P-F;for(let et=0;et<X;et++){const Ft=et*y-B;ht[v]=Ft*w,ht[g]=K*S,ht[p]=z,c.push(ht.x,ht.y,ht.z),ht[v]=0,ht[g]=0,ht[p]=C>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(et/R),u.push(1-q/I),J+=1}}for(let q=0;q<I;q++)for(let K=0;K<R;K++){const et=d+K+X*q,Ft=d+K+X*(q+1),W=d+(K+1)+X*(q+1),lt=d+(K+1)+X*q;l.push(et,Ft,lt),l.push(Ft,W,lt),G+=6}a.addGroup(f,G,b),f+=G,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(s){const t={};for(let e=0;e<s.length;e++){const n=ss(s[e]);for(const i in n)t[i]=n[i]}return t}function md(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Uh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const zs={clone:ss,merge:Oe};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fh extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new _,Zl=new tt,Kl=new tt;class Ze extends Fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,Kl),e.subVectors(Kl,Zl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Oi=1;class _d extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Bi,Oi,t,e);i.layers=this.layers,this.add(i);const r=new Ze(Bi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Bi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Bi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Bi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Bi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Bh extends Ue{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ve(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Nn});r.uniforms.tEquirect.value=e;const o=new St(i,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=gn),new _d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class $l extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Md extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=$e,h=$e,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bo=new _,yd=new _,Sd=new Vt;class di{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=bo.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sd.getNormalMatrix(t),i=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Yr,ur=new _;class rl{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,o=new di){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],w=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,g-f,M-p).normalize(),n[1].setComponents(l+r,d+c,g+f,M+p).normalize(),n[2].setComponents(l+o,d+h,g+m,M+w).normalize(),n[3].setComponents(l-o,d-h,g-m,M-w).normalize(),n[4].setComponents(l-a,d-u,g-v,M-S).normalize(),e===Pn)n[5].setComponents(l+a,d+u,g+v,M+S).normalize();else if(e===Hr)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ol extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jl=new oe,Va=new Ph,dr=new Yr,fr=new _;class Oh extends Ee{constructor(t=new _e,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(i),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;jl.copy(i).invert(),Va.copy(t.ray).applyMatrix4(jl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);fr.fromBufferAttribute(u,g),Jl(fr,g,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)fr.fromBufferAttribute(u,m),Jl(fr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Jl(s,t,e,n,i,r,o){const a=Va.distanceSqToPoint(s);if(a<e){const l=new _;Va.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ye extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Zr extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zh extends Ue{constructor(t,e,n,i,r,o,a,l,c,h=Ki){if(h!==Ki&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Ei),n===void 0&&h===ns&&(n=es),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new tt:new _);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new _,i=[],r=[],o=[],a=new _,l=new oe;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class al extends xn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ed extends al{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const pr=new _,To=new ll,wo=new ll,Ao=new ll;class Ur extends xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new _){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(pr.subVectors(i[0],i[1]).add(i[0]),c=pr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(pr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),To.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),wo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),Ao.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ao.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(To.calc(l),wo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new _().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ql(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function bd(s,t){const e=1-s;return e*e*t}function Td(s,t){return 2*(1-s)*s*t}function wd(s,t){return s*s*t}function Ls(s,t,e,n){return bd(s,t)+Td(s,e)+wd(s,n)}function Ad(s,t){const e=1-s;return e*e*e*t}function Cd(s,t){const e=1-s;return 3*e*e*s*t}function Rd(s,t){return 3*(1-s)*s*s*t}function Pd(s,t){return s*s*s*t}function Ds(s,t,e,n,i){return Ad(s,t)+Cd(s,e)+Rd(s,n)+Pd(s,i)}class kh extends xn{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,r.x,o.x,a.x),Ds(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Id extends xn{constructor(t=new _,e=new _,n=new _,i=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,r.x,o.x,a.x),Ds(t,i.y,r.y,o.y,a.y),Ds(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends xn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends xn{constructor(t=new _,e=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new _){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends xn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,i.x,r.x,o.x),Ls(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends xn{constructor(t=new _,e=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,i.x,r.x,o.x),Ls(t,i.y,r.y,o.y),Ls(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ql(a,l.x,c.x,h.x,u.x),Ql(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:Ur,CubicBezierCurve:kh,CubicBezierCurve3:Id,EllipseCurve:al,LineCurve:Hh,LineCurve3:Ld,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Gh,SplineCurve:Wh});class Dd extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Gr[i.type]().fromJSON(i))}return this}}class Ga extends Dd{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Vh(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new kh(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new al(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ws extends _e{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=qt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new _,d=new tt,f=new _,m=new _,v=new _;let g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let w=0;w<=e;w++){const S=n+w*h*i,M=Math.sin(S),L=Math.cos(S);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*L,o.push(u.x,u.y,u.z),d.x=w/e,d.y=C/(t.length-1),a.push(d.x,d.y);const R=l[3*C+0]*M,I=l[3*C+1],b=l[3*C+0]*L;c.push(R,I,b)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){const M=S+w*t.length,L=M,C=M+t.length,R=M+t.length+1,I=M+1;r.push(L,C,I),r.push(R,I,C)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.points,t.segments,t.phiStart,t.phiLength)}}class Ns extends Ws{constructor(t=1,e=1,n=4,i=8){const r=new Ga;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ns(t.radius,t.length,t.capSegments,t.radialSegments)}}class Mi extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function w(){const M=new _,L=new _;let C=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const b=[],y=I/r,P=y*(e-t)+t;for(let B=0;B<=i;B++){const F=B/i,z=F*l+a,X=Math.sin(z),V=Math.cos(z);L.x=P*X,L.y=-y*n+g,L.z=P*V,u.push(L.x,L.y,L.z),M.set(X,R,V).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-y),b.push(m++)}v.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){const y=v[b][I],P=v[b+1][I],B=v[b+1][I+1],F=v[b][I+1];(t>0||b!==0)&&(h.push(y,P,F),C+=3),(e>0||b!==r-1)&&(h.push(P,B,F),C+=3)}c.addGroup(p,C,0),p+=C}function S(M){const L=m,C=new tt,R=new _;let I=0;const b=M===!0?t:e,y=M===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;const P=m;for(let B=0;B<=i;B++){const z=B/i*l+a,X=Math.cos(z),V=Math.sin(z);R.x=b*V,R.y=g*y,R.z=b*X,u.push(R.x,R.y,R.z),d.push(0,y,0),C.x=X*.5+.5,C.y=V*.5*y+.5,f.push(C.x,C.y),m++}for(let B=0;B<i;B++){const F=L+B,z=P+B;M===!0?h.push(z,z+1,F):h.push(z+1,z,F),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wa extends Ga{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ga().fromJSON(i))}return this}}const Nd={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Xh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=zd(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],d=s[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ks(r,o,e,a,l,f,0),o}};function Xh(s,t,e,n,i){let r,o;if(i===$d(s,t,e,n)>0)for(r=t;r<e;r+=n)o=tc(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=tc(r,s[r],s[r+1],o);return o&&Kr(o,o.next)&&(Vs(o),o=o.next),o}function bi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||de(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Wd(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Fd(s,n,i,r):Ud(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Vs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Bd(bi(s),t,e),ks(s,t,e,n,i,r,2)):o===2&&Od(s,t,e,n,i,r):ks(bi(s),t,e,n,i,r,1);break}}}function Ud(s){const t=s.prev,e=s,n=s.next;if(de(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Xi(i,a,r,l,o,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fd(s,t,e,n){const i=s.prev,r=s,o=s.next;if(de(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Xa(f,m,t,e,n),w=Xa(v,g,t,e,n);let S=s.prevZ,M=s.nextZ;for(;S&&S.z>=p&&M&&M.z<=w;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&Xi(a,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Xi(a,h,l,u,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&Xi(a,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=w;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Xi(a,h,l,u,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bd(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Kr(i,r)&&qh(i,n,n.next,r)&&Hs(i,r)&&Hs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=s=r),n=n.next}while(n!==s);return bi(n)}function Od(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yd(o,a)){let l=Yh(o,a);o=bi(o,o.next),l=bi(l,l.next),ks(o,t,e,n,i,r,0),ks(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function zd(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Xh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(qd(c));for(i.sort(kd),r=0;r<i.length;r++)e=Hd(i[r],e);return e}function kd(s,t){return s.x-t.x}function Hd(s,t){const e=Vd(s,t);if(!e)return t;const n=Yh(e,s);return bi(n,n.next),bi(e,e.next)}function Vd(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Xi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Gd(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Gd(s,t){return de(s.prev,s,t.prev)<0&&de(t.next,s,s.next)<0}function Wd(s,t,e,n){let i=s;do i.z===0&&(i.z=Xa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Xd(i)}function Xd(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Xa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function qd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Yd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zd(s,t)&&(Hs(s,t)&&Hs(t,s)&&Kd(s,t)&&(de(s.prev,s,t.prev)||de(s,t.prev,t))||Kr(s,t)&&de(s.prev,s,s.next)>0&&de(t.prev,t,t.next)>0)}function de(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Kr(s,t){return s.x===t.x&&s.y===t.y}function qh(s,t,e,n){const i=gr(de(s,t,e)),r=gr(de(s,t,n)),o=gr(de(e,n,s)),a=gr(de(e,n,t));return!!(i!==r&&o!==a||i===0&&mr(s,e,t)||r===0&&mr(s,n,t)||o===0&&mr(e,s,n)||a===0&&mr(e,t,n))}function mr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gr(s){return s>0?1:s<0?-1:0}function Zd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hs(s,t){return de(s.prev,s,s.next)<0?de(s,t,s.next)>=0&&de(s,s.prev,t)>=0:de(s,t,s.prev)<0||de(s,s.next,t)<0}function Kd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Yh(s,t){const e=new qa(s.i,s.x,s.y),n=new qa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tc(s,t,e,n){const i=new qa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $d(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Us{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Us.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ec(t),nc(n,t);let o=t.length;e.forEach(ec);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,nc(n,e[l]);const a=Nd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ec(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function nc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Wr extends _e{constructor(t=new Wa([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:jd;let S,M=!1,L,C,R,I;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,L=p.computeFrenetFrames(h,!1),C=new _,R=new _,I=new _),d||(g=0,f=0,m=0,v=0);const b=a.extractPoints(c);let y=b.shape;const P=b.holes;if(!Us.isClockWise(y)){y=y.reverse();for(let j=0,rt=P.length;j<rt;j++){const A=P[j];Us.isClockWise(A)&&(P[j]=A.reverse())}}const F=Us.triangulateShape(y,P),z=y;for(let j=0,rt=P.length;j<rt;j++){const A=P[j];y=y.concat(A)}function X(j,rt,A){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,A)}const V=y.length,J=F.length;function G(j,rt,A){let wt,st,_t;const ct=j.x-rt.x,Nt=j.y-rt.y,ft=A.x-j.x,T=A.y-j.y,x=ct*ct+Nt*Nt,O=ct*T-Nt*ft;if(Math.abs(O)>Number.EPSILON){const Z=Math.sqrt(x),nt=Math.sqrt(ft*ft+T*T),$=rt.x-Nt/Z,Ct=rt.y+ct/Z,dt=A.x-T/nt,Mt=A.y+ft/nt,Yt=((dt-$)*T-(Mt-Ct)*ft)/(ct*T-Nt*ft);wt=$+ct*Yt-j.x,st=Ct+Nt*Yt-j.y;const at=wt*wt+st*st;if(at<=2)return new tt(wt,st);_t=Math.sqrt(at/2)}else{let Z=!1;ct>Number.EPSILON?ft>Number.EPSILON&&(Z=!0):ct<-Number.EPSILON?ft<-Number.EPSILON&&(Z=!0):Math.sign(Nt)===Math.sign(T)&&(Z=!0),Z?(wt=-Nt,st=ct,_t=Math.sqrt(x)):(wt=ct,st=Nt,_t=Math.sqrt(x/2))}return new tt(wt/_t,st/_t)}const ht=[];for(let j=0,rt=z.length,A=rt-1,wt=j+1;j<rt;j++,A++,wt++)A===rt&&(A=0),wt===rt&&(wt=0),ht[j]=G(z[j],z[A],z[wt]);const q=[];let K,et=ht.concat();for(let j=0,rt=P.length;j<rt;j++){const A=P[j];K=[];for(let wt=0,st=A.length,_t=st-1,ct=wt+1;wt<st;wt++,_t++,ct++)_t===st&&(_t=0),ct===st&&(ct=0),K[wt]=G(A[wt],A[_t],A[ct]);q.push(K),et=et.concat(K)}for(let j=0;j<g;j++){const rt=j/g,A=f*Math.cos(rt*Math.PI/2),wt=m*Math.sin(rt*Math.PI/2)+v;for(let st=0,_t=z.length;st<_t;st++){const ct=X(z[st],ht[st],wt);it(ct.x,ct.y,-A)}for(let st=0,_t=P.length;st<_t;st++){const ct=P[st];K=q[st];for(let Nt=0,ft=ct.length;Nt<ft;Nt++){const T=X(ct[Nt],K[Nt],wt);it(T.x,T.y,-A)}}}const Ft=m+v;for(let j=0;j<V;j++){const rt=d?X(y[j],et[j],Ft):y[j];M?(R.copy(L.normals[0]).multiplyScalar(rt.x),C.copy(L.binormals[0]).multiplyScalar(rt.y),I.copy(S[0]).add(R).add(C),it(I.x,I.y,I.z)):it(rt.x,rt.y,0)}for(let j=1;j<=h;j++)for(let rt=0;rt<V;rt++){const A=d?X(y[rt],et[rt],Ft):y[rt];M?(R.copy(L.normals[j]).multiplyScalar(A.x),C.copy(L.binormals[j]).multiplyScalar(A.y),I.copy(S[j]).add(R).add(C),it(I.x,I.y,I.z)):it(A.x,A.y,u/h*j)}for(let j=g-1;j>=0;j--){const rt=j/g,A=f*Math.cos(rt*Math.PI/2),wt=m*Math.sin(rt*Math.PI/2)+v;for(let st=0,_t=z.length;st<_t;st++){const ct=X(z[st],ht[st],wt);it(ct.x,ct.y,u+A)}for(let st=0,_t=P.length;st<_t;st++){const ct=P[st];K=q[st];for(let Nt=0,ft=ct.length;Nt<ft;Nt++){const T=X(ct[Nt],K[Nt],wt);M?it(T.x,T.y+S[h-1].y,S[h-1].x+A):it(T.x,T.y,u+A)}}}W(),lt();function W(){const j=i.length/3;if(d){let rt=0,A=V*rt;for(let wt=0;wt<J;wt++){const st=F[wt];Rt(st[2]+A,st[1]+A,st[0]+A)}rt=h+g*2,A=V*rt;for(let wt=0;wt<J;wt++){const st=F[wt];Rt(st[0]+A,st[1]+A,st[2]+A)}}else{for(let rt=0;rt<J;rt++){const A=F[rt];Rt(A[2],A[1],A[0])}for(let rt=0;rt<J;rt++){const A=F[rt];Rt(A[0]+V*h,A[1]+V*h,A[2]+V*h)}}n.addGroup(j,i.length/3-j,0)}function lt(){const j=i.length/3;let rt=0;xt(z,rt),rt+=z.length;for(let A=0,wt=P.length;A<wt;A++){const st=P[A];xt(st,rt),rt+=st.length}n.addGroup(j,i.length/3-j,1)}function xt(j,rt){let A=j.length;for(;--A>=0;){const wt=A;let st=A-1;st<0&&(st=j.length-1);for(let _t=0,ct=h+g*2;_t<ct;_t++){const Nt=V*_t,ft=V*(_t+1),T=rt+wt+Nt,x=rt+st+Nt,O=rt+st+ft,Z=rt+wt+ft;At(T,x,O,Z)}}}function it(j,rt,A){l.push(j),l.push(rt),l.push(A)}function Rt(j,rt,A){Pt(j),Pt(rt),Pt(A);const wt=i.length/3,st=w.generateTopUV(n,i,wt-3,wt-2,wt-1);Gt(st[0]),Gt(st[1]),Gt(st[2])}function At(j,rt,A,wt){Pt(j),Pt(rt),Pt(wt),Pt(rt),Pt(A),Pt(wt);const st=i.length/3,_t=w.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Gt(_t[0]),Gt(_t[1]),Gt(_t[3]),Gt(_t[1]),Gt(_t[2]),Gt(_t[3])}function Pt(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function Gt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gr[i.type]().fromJSON(i)),new Wr(n,t.options)}}const jd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-u),new tt(d,1-m),new tt(v,1-p)]:[new tt(a,1-l),new tt(h,1-u),new tt(f,1-m),new tt(g,1-p)]}};function Jd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xs extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const w=p*d-o;for(let S=0;S<c;S++){const M=S*u-r;m.push(M,-w,0),v.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const S=w+c*p,M=w+c*(p+1),L=w+1+c*(p+1),C=w+1+c*p;f.push(S,M,C),f.push(M,L,C)}this.setIndex(f),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ji extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new _,m=new tt;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const w=p+g,S=w,M=w+n+1,L=w+n+2,C=w+1;a.push(S,M,C),a.push(M,L,C)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Si extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new _,d=new _,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const w=[],S=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const C=L/e;u.x=-t*Math.cos(i+C*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+C*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(C+M,1-S),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const S=h[p][w+1],M=h[p][w],L=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&f.push(S,M,C),(p!==n-1||l<Math.PI)&&f.push(M,L,C)}this.setIndex(f),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ie extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new _,u=new _,d=new _;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,w=(i+1)*f+m;o.push(v,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fs extends _e{constructor(t=new Gh(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new _,l=new _,c=new tt;let h=new _;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),w(),p()}function g(S){h=t.getPointAt(S/e,h);const M=o.normals[S],L=o.binormals[S];for(let C=0;C<=i;C++){const R=C/i*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*M.x+I*L.x,l.y=b*M.y+I*L.y,l.z=b*M.z+I*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){const L=(i+1)*(S-1)+(M-1),C=(i+1)*S+(M-1),R=(i+1)*S+M,I=(i+1)*(S-1)+M;m.push(L,C,I),m.push(C,R,I)}}function w(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fs(new Gr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qd extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ic extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class tf extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ef extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cl extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nf extends cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Co=new oe,sc=new _,rc=new _;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(sc),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oc=new oe,Es=new _,Ro=new _;class sf extends Zh{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),n.position.copy(Es),Ro.copy(n.position),Ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ro),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),oc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc)}}class rf extends cl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hl extends Fh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class of extends Zh{constructor(){super(new hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ac extends cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new of}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class af extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class lf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=lc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function lc(){return performance.now()}function cc(s,t,e,n){const i=cf(n);switch(e){case _h:return s*t;case Mh:return s*t;case yh:return s*t*2;case Sh:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case Eh:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case xh:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:case _a:return Math.max(s,16)*Math.max(t,8)/4;case ma:case va:return Math.max(s,8)*Math.max(t,8)/2;case xa:case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Nr:case Fa:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bh:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case za:case ka:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(s){switch(s){case zn:case mh:return{byteLength:1,components:1};case Os:case gh:case Un:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Ei:case Qa:case Rn:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hf(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_m=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Bm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:xf,batching_vertex:Mf,begin_vertex:yf,beginnormal_vertex:Sf,bsdfs:Ef,iridescence_fragment:bf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Df,common:Nf,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Bf,displacementmap_vertex:Of,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:$f,fog_pars_fragment:jf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:op,lights_phong_pars_fragment:ap,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:xp,map_particle_pars_fragment:Mp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:bp,morphnormal_vertex:Tp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Pp,normal_pars_vertex:Ip,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Bp,opaque_fragment:Op,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:jp,skinning_vertex:Jp,skinnormal_vertex:Qp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:xm,equirect_vert:Mm,equirect_frag:ym,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:bm,meshbasic_frag:Tm,meshlambert_vert:wm,meshlambert_frag:Am,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Bm,points_vert:Om,points_frag:zm,shadow_vert:km,shadow_frag:Hm,sprite_vert:Vm,sprite_frag:Gm},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},mn={basic:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Oe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Oe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Oe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Oe([ut.points,ut.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Oe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Oe([ut.common,ut.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Oe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Oe([ut.sprite,ut.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Oe([ut.common,ut.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Oe([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};mn.physical={uniforms:Oe([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const vr={r:0,b:0,g:0},ri=new _n,Wm=new oe;function Xm(s,t,e,n,i,r,o){const a=new It(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1;const L=m(S);L===null?p(a,l):L&&L.isColor&&(p(L,1),M=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,M){const L=m(M);L&&(L.isCubeTexture||L.mapping===qr)?(h===void 0&&(h=new St(new Ve(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:ss(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(M.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(ri)),h.material.toneMapped=$t.getTransfer(L.colorSpace)!==se,(u!==L||d!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new St(new Xs(2,2),new ve({name:"BackgroundMaterial",uniforms:ss(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$t.getTransfer(L.colorSpace)!==se,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(vr,Uh(s)),n.buffers.color.setClear(vr.r,vr.g,vr.b,M,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:v,addToRenderList:g,dispose:w}}function qm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,P,B,F,z){let X=!1;const V=u(F,B,P);r!==V&&(r=V,c(r.object)),X=f(y,F,B,z),X&&m(y,F,B,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(y,P,B,F),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,B){const F=B.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let X=z[P.id];X===void 0&&(X={},z[P.id]=X);let V=X[F];return V===void 0&&(V=d(l()),X[F]=V),V}function d(y){const P=[],B=[],F=[];for(let z=0;z<e;z++)P[z]=0,B[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,P,B,F){const z=r.attributes,X=P.attributes;let V=0;const J=B.getAttributes();for(const G in J)if(J[G].location>=0){const q=z[G];let K=X[G];if(K===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(y,P,B,F){const z={},X=P.attributes;let V=0;const J=B.getAttributes();for(const G in J)if(J[G].location>=0){let q=X[G];q===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const K={};K.attribute=q,q&&q.data&&(K.data=q.data),z[G]=K,V++}r.attributes=z,r.attributesNum=V,r.index=F}function v(){const y=r.newAttributes;for(let P=0,B=y.length;P<B;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const B=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;B[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),z[y]!==P&&(s.vertexAttribDivisor(y,P),z[y]=P)}function w(){const y=r.newAttributes,P=r.enabledAttributes;for(let B=0,F=P.length;B<F;B++)P[B]!==y[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function S(y,P,B,F,z,X,V){V===!0?s.vertexAttribIPointer(y,P,B,z,X):s.vertexAttribPointer(y,P,B,F,z,X)}function M(y,P,B,F){v();const z=F.attributes,X=B.getAttributes(),V=P.defaultAttributeValues;for(const J in X){const G=X[J];if(G.location>=0){let ht=z[J];if(ht===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const q=ht.normalized,K=ht.itemSize,et=t.get(ht);if(et===void 0)continue;const Ft=et.buffer,W=et.type,lt=et.bytesPerElement,xt=W===s.INT||W===s.UNSIGNED_INT||ht.gpuType===Qa;if(ht.isInterleavedBufferAttribute){const it=ht.data,Rt=it.stride,At=ht.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<G.locationSize;Pt++)p(G.location+Pt,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)g(G.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let Pt=0;Pt<G.locationSize;Pt++)S(G.location+Pt,K/G.locationSize,W,q,Rt*lt,(At+K/G.locationSize*Pt)*lt,xt)}else{if(ht.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)p(G.location+it,ht.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let it=0;it<G.locationSize;it++)g(G.location+it);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let it=0;it<G.locationSize;it++)S(G.location+it,K/G.locationSize,W,q,K*lt,K/G.locationSize*it*lt,xt)}}else if(V!==void 0){const q=V[J];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}w()}function L(){I();for(const y in n){const P=n[y];for(const B in P){const F=P[B];for(const z in F)h(F[z].object),delete F[z];delete P[B]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const B in P){const F=P[B];for(const z in F)h(F[z].object),delete F[z];delete P[B]}delete n[y.id]}function R(y){for(const P in n){const B=n[P];if(B[y.id]===void 0)continue;const F=B[y.id];for(const z in F)h(F[z].object),delete F[z];delete B[y.id]}}function I(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Ym(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==tn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==zn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!I)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:L,maxSamples:C}}function Km(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new di,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const w=r?0:n,S=w*4;let M=p.clippingState||null;l.value=M,M=h(m,d,S,f);for(let L=0;L!==S;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==v;++S,M+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function $m(s){let t=new WeakMap;function e(o,a){return a===da?o.mapping=Qi:a===fa&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===fa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,hc=[.125,.215,.35,.446,.526,.582],vi=20,Po=new hl,uc=new It;let Io=null,Lo=0,Do=0,No=!1;const fi=(1+Math.sqrt(5))/2,zi=1/fi,dc=[new _(-fi,zi,0),new _(fi,zi,0),new _(-zi,0,fi),new _(zi,0,fi),new _(0,fi,-zi),new _(0,fi,zi),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];class Ya{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Lo,Do),this._renderer.xr.enabled=No,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Un,format:tn,colorSpace:is,depthBuffer:!1},i=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Jm(r,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,i){const a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(uc),h.toneMapping=jn,h.autoClear=!1;const f=new Pe({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),m=new St(new Ve,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(uc),v=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;_r(i,w*S,p>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dc[(i-r-1)%dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):vi;g>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vi}`);const p=[];let w=0;for(let R=0;R<vi;++R){const I=R/v,b=Math.exp(-I*I/2);p.push(b),R===0?w+=b:R<g&&(w+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;const M=this._sizeLods[i],L=3*M*(i>S-qi?i-S+qi:0),C=4*(this._cubeSize-M);_r(e,L,C,3*M,2*M),l.setRenderTarget(e),l.render(u,Po)}}function jm(s){const t=[],e=[],n=[];let i=s;const r=s-qi+1+hc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-qi?l=hc[o-s+qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,w=new Float32Array(v*m*f),S=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,I=C>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(b,v*m*C),S.set(d,g*m*C);const y=[C,C,C,C,C,C];M.set(y,p*m*C)}const L=new _e;L.setAttribute("position",new be(w,v)),L.setAttribute("uv",new be(S,g)),L.setAttribute("faceIndex",new be(M,p)),t.push(L),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(s,t,e){const n=new hn(s,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Jm(s,t,e){const n=new Float32Array(vi),i=new _(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function pc(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function mc(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function Qm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===da||l===fa,h=l===Qi||l===ts;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ya(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ya(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function eg(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let S=0,M=w.length;S<M;S+=3){const L=w[S+0],C=w[S+1],R=w[S+2];d.push(L,C,C,R,R,L)}}else if(m!==void 0){const w=m.array;v=m.version;for(let S=0,M=w.length/3-1;S<M;S+=3){const L=S+0,C=S+1,R=S+2;d.push(L,C,C,R,R,L)}}else return;const g=new(Ah(d)?Nh:Dh)(d,1);g.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ng(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*v[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sg(s,t,e){const n=new WeakMap,i=new re;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let L=a.attributes.position.count*M,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*C*4*u),I=new Rh(R,L,C,u);I.type=Rn,I.needsUpdate=!0;const b=M*4;for(let P=0;P<u;P++){const B=p[P],F=w[P],z=S[P],X=L*C*4*P;for(let V=0;V<B.count;V++){const J=V*b;m===!0&&(i.fromBufferAttribute(B,V),R[X+J+0]=i.x,R[X+J+1]=i.y,R[X+J+2]=i.z,R[X+J+3]=0),v===!0&&(i.fromBufferAttribute(F,V),R[X+J+4]=i.x,R[X+J+5]=i.y,R[X+J+6]=i.z,R[X+J+7]=0),g===!0&&(i.fromBufferAttribute(z,V),R[X+J+8]=i.x,R[X+J+9]=i.y,R[X+J+10]=i.z,R[X+J+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new tt(L,C)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function rg(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const $h=new Ue,gc=new zh(1,1),jh=new Rh,Jh=new sd,Qh=new Bh,vc=[],_c=[],xc=new Float32Array(16),Mc=new Float32Array(9),yc=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=vc[i];if(r===void 0&&(r=new Float32Array(i),vc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $r(s,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function og(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function lg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function hg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;yc.set(n),s.uniformMatrix2fv(this.addr,!1,yc),we(e,n)}}function ug(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;Mc.set(n),s.uniformMatrix3fv(this.addr,!1,Mc),we(e,n)}}function dg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;xc.set(n),s.uniformMatrix4fv(this.addr,!1,xc),we(e,n)}}function fg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function gg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function vg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function xg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function yg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(gc.compareFunction=wh,r=gc):r=$h,e.setTexture2D(t||r,i)}function Sg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jh,i)}function Eg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qh,i)}function bg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||jh,i)}function Tg(s){switch(s){case 5126:return og;case 35664:return ag;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return _g;case 36295:return xg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return bg}}function wg(s,t){s.uniform1fv(this.addr,t)}function Ag(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Cg(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Rg(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Pg(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ig(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lg(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dg(s,t){s.uniform1iv(this.addr,t)}function Ng(s,t){s.uniform2iv(this.addr,t)}function Ug(s,t){s.uniform3iv(this.addr,t)}function Fg(s,t){s.uniform4iv(this.addr,t)}function Bg(s,t){s.uniform1uiv(this.addr,t)}function Og(s,t){s.uniform2uiv(this.addr,t)}function zg(s,t){s.uniform3uiv(this.addr,t)}function kg(s,t){s.uniform4uiv(this.addr,t)}function Hg(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$h,r[o])}function Vg(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Jh,r[o])}function Gg(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Qh,r[o])}function Wg(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||jh,r[o])}function Xg(s){switch(s){case 5126:return wg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Bg;case 36294:return Og;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}class qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}}class Yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}}class Zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Sc(s,t){s.seq.push(t),s.map[t.id]=t}function Kg(s,t,e){const n=s.name,i=n.length;for(Uo.lastIndex=0;;){const r=Uo.exec(n),o=Uo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sc(e,c===void 0?new qg(a,s,t):new Yg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zg(a),Sc(e,u)),e=u}}}class Fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Kg(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ec(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const $g=37297;let jg=0;function Jg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const bc=new Vt;function Qg(s){$t._getMatrix(bc,$t.workingColorSpace,s);const t=`mat3( ${bc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case kr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Jg(s.getShaderSource(t),o)}else return i}function t0(s,t){const e=Qg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e0(s,t){let e;switch(t){case ch:e="Linear";break;case hh:e="Reinhard";break;case uh:e="Cineon";break;case Ja:e="ACESFilmic";break;case dh:e="AgX";break;case fh:e="Neutral";break;case Fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new _;function n0(){$t.getLuminanceCoefficients(xr);const s=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function s0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Is(s){return s!==""}function wc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ac(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(s){return s.replace(o0,l0)}const a0=new Map;function l0(s,t){let e=Xt[t];if(e===void 0){const n=a0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}const c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(s){return s.replace(c0,h0)}function h0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function d0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function p0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function m0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=u0(e),c=d0(e),h=f0(e),u=p0(e),d=m0(e),f=i0(e),m=s0(r),v=i.createProgram();let g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(g=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==jn?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,t0("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Za(o),o=wc(o,e),o=Ac(o,e),a=Za(a),a=wc(a,e),a=Ac(a,e),o=Cc(o),a=Cc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+g+o,M=w+p+a,L=Ec(i,i.VERTEX_SHADER,S),C=Ec(i,i.FRAGMENT_SHADER,M);i.attachShader(v,L),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(P){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(L).trim(),z=i.getShaderInfoLog(C).trim();let X=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,C);else{const J=Tc(i,L,"vertex"),G=Tc(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+J+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||z==="")&&(V=!1);V&&(P.diagnostics={runnable:X,programLog:B,vertexShader:{log:F,prefix:g},fragmentShader:{log:z,prefix:p}})}i.deleteShader(L),i.deleteShader(C),I=new Fr(i,v),b=r0(i,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,$g)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}let v0=0;class _0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new x0(t),e.set(t,n)),n}}class x0{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}}function M0(s,t,e,n,i,r,o){const a=new Ih,l=new _0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,y,P,B,F){const z=B.fog,X=F.geometry,V=b.isMeshStandardMaterial?B.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),G=J&&J.mapping===qr?J.image.height:null,ht=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,K=q!==void 0?q.length:0;let et=0;X.morphAttributes.position!==void 0&&(et=1),X.morphAttributes.normal!==void 0&&(et=2),X.morphAttributes.color!==void 0&&(et=3);let Ft,W,lt,xt;if(ht){const ne=mn[ht];Ft=ne.vertexShader,W=ne.fragmentShader}else Ft=b.vertexShader,W=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),xt=l.getFragmentShaderID(b);const it=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),At=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,Gt=!!b.map,j=!!b.matcap,rt=!!J,A=!!b.aoMap,wt=!!b.lightMap,st=!!b.bumpMap,_t=!!b.normalMap,ct=!!b.displacementMap,Nt=!!b.emissiveMap,ft=!!b.metalnessMap,T=!!b.roughnessMap,x=b.anisotropy>0,O=b.clearcoat>0,Z=b.dispersion>0,nt=b.iridescence>0,$=b.sheen>0,Ct=b.transmission>0,dt=x&&!!b.anisotropyMap,Mt=O&&!!b.clearcoatMap,Yt=O&&!!b.clearcoatNormalMap,at=O&&!!b.clearcoatRoughnessMap,Et=nt&&!!b.iridescenceMap,Ut=nt&&!!b.iridescenceThicknessMap,Bt=$&&!!b.sheenColorMap,bt=$&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,Wt=!!b.specularColorMap,ae=!!b.specularIntensityMap,D=Ct&&!!b.transmissionMap,pt=Ct&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,vt=b.alphaTest>0,gt=!!b.alphaHash,Ht=!!b.extensions;let fe=jn;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fe=s.toneMapping);const Le={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:Ft,fragmentShader:W,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:At,instancingColor:At&&F.instanceColor!==null,instancingMorph:At&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:is,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:j,envMap:rt,envMapMode:rt&&J.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:wt,bumpMap:st,normalMap:_t,displacementMap:d&&ct,emissiveMap:Nt,normalMapObjectSpace:_t&&b.normalMapType===ku,normalMapTangentSpace:_t&&b.normalMapType===Th,metalnessMap:ft,roughnessMap:T,anisotropy:x,anisotropyMap:dt,clearcoat:O,clearcoatMap:Mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:at,dispersion:Z,iridescence:nt,iridescenceMap:Et,iridescenceThicknessMap:Ut,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:bt,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:ae,transmission:Ct,transmissionMap:D,thicknessMap:pt,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:gt,combine:b.combine,mapUv:Gt&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:wt&&v(b.lightMap.channel),bumpMapUv:st&&v(b.bumpMap.channel),normalMapUv:_t&&v(b.normalMap.channel),displacementMapUv:ct&&v(b.displacementMap.channel),emissiveMapUv:Nt&&v(b.emissiveMap.channel),metalnessMapUv:ft&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:dt&&v(b.anisotropyMap.channel),clearcoatMapUv:Mt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Zt&&v(b.specularMap.channel),specularColorMapUv:Wt&&v(b.specularColorMap.channel),specularIntensityMapUv:ae&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:pt&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Gt||Q),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:et,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&$t.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&$t.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Se,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const y=m[b.type];let P;if(y){const B=mn[y];P=zs.clone(B.uniforms)}else P=b.uniforms;return P}function L(b,y){let P;for(let B=0,F=h.length;B<F;B++){const z=h[B];if(z.cacheKey===y){P=z,++P.usedTimes;break}}return P===void 0&&(P=new g0(s,y,b,r),h.push(P)),P}function C(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:I}}function y0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function S0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Pc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ic(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,v,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||S0),n.length>1&&n.sort(d||Pc),i.length>1&&i.sort(d||Pc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function E0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ic,s.set(n,[o])):i>=r.length?(o=new Ic,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function b0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new _,color:new It};break;case"SpotLight":e={position:new _,direction:new _,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new _,halfWidth:new _,halfHeight:new _};break}return s[t.id]=e,e}}}function T0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let w0=0;function A0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C0(s){const t=new b0,e=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);const i=new _,r=new oe,o=new oe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,w=0,S=0,M=0,L=0,C=0,R=0;c.sort(A0);for(let b=0,y=c.length;b<y;b++){const P=c[b],B=P.color,F=P.intensity,z=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*F,u+=B.g*F,d+=B.b*F;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],F);R++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(F),V.distance=z,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[v]=V;const J=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,J.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=J.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=X,M++}v++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(B).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const J=P.shadow,G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=V,m++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(F),V.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==M||I.numSpotMaps!==L||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=M,I.numSpotMaps=L,I.numLightProbes=R,n.version=w0++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Lc(s){const t=new C0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function R0(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Lc(s),t.set(i,[a])):r>=o.length?(a=new Lc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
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
}`;function L0(s,t,e){let n=new rl;const i=new tt,r=new tt,o=new re,a=new tf({depthPacking:zu}),l=new ef,c={},h=e.maxTextureSize,u={[un]:Se,[Se]:un,[Ke]:Ke},d=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:P0,fragmentShader:I0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(C,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Nn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=p!==An&&this.type===An,z=p===An&&this.type!==An;for(let X=0,V=C.length;X<V;X++){const J=C[X],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ht=G.getFrameExtents();if(i.multiply(ht),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ht.x),i.x=r.x*ht.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ht.y),i.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||F===!0||z===!0){const K=this.type!==An?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new hn(i.x,i.y,K),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const q=G.getViewportCount();for(let K=0;K<q;K++){const et=G.getViewport(K);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),B.viewport(o),G.updateMatrices(J,K),n=G.getFrustum(),M(R,I,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===An&&w(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,y,P)};function w(C,R){const I=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new hn(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(R,null,I,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(R,null,I,f,v,null)}function S(C,R,I,b){let y=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=y.uuid,F=R.uuid;let z=c[B];z===void 0&&(z={},c[B]=z);let X=z[F];X===void 0&&(X=y.clone(),z[F]=X,R.addEventListener("dispose",L)),y=X}if(y.visible=R.visible,y.wireframe=R.wireframe,b===An?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=s.properties.get(y);B.light=I}return y}function M(C,R,I,b,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===An)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const F=t.update(C),z=C.material;if(Array.isArray(z)){const X=F.groups;for(let V=0,J=X.length;V<J;V++){const G=X[V],ht=z[G.materialIndex];if(ht&&ht.visible){const q=S(C,ht,b,y);C.onBeforeShadow(s,C,R,I,F,q,G),s.renderBufferDirect(I,null,F,q,C,G),C.onAfterShadow(s,C,R,I,F,q,G)}}}else if(z.visible){const X=S(C,z,b,y);C.onBeforeShadow(s,C,R,I,F,X,null),s.renderBufferDirect(I,null,F,X,C,null),C.onAfterShadow(s,C,R,I,F,X,null)}}const B=C.children;for(let F=0,z=B.length;F<z;F++)M(B[F],R,I,b,y)}function L(C){C.target.removeEventListener("dispose",L);for(const I in c){const b=c[I],y=C.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const D0={[ra]:oa,[aa]:ha,[la]:ua,[Ji]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:Ji};function N0(s,t){function e(){let D=!1;const pt=new re;let Y=null;const Q=new re(0,0,0,0);return{setMask:function(vt){Y!==vt&&!D&&(s.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){D=vt},setClear:function(vt,gt,Ht,fe,Le){Le===!0&&(vt*=fe,gt*=fe,Ht*=fe),pt.set(vt,gt,Ht,fe),Q.equals(pt)===!1&&(s.clearColor(vt,gt,Ht,fe),Q.copy(pt))},reset:function(){D=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,pt=!1,Y=null,Q=null,vt=null;return{setReversed:function(gt){if(pt!==gt){const Ht=t.get("EXT_clip_control");pt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const fe=vt;vt=null,this.setClear(fe)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?it(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!D&&(s.depthMask(gt),Y=gt)},setFunc:function(gt){if(pt&&(gt=D0[gt]),Q!==gt){switch(gt){case ra:s.depthFunc(s.NEVER);break;case oa:s.depthFunc(s.ALWAYS);break;case aa:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case la:s.depthFunc(s.EQUAL);break;case ca:s.depthFunc(s.GEQUAL);break;case ha:s.depthFunc(s.GREATER);break;case ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=gt}},setLocked:function(gt){D=gt},setClear:function(gt){vt!==gt&&(pt&&(gt=1-gt),s.clearDepth(gt),vt=gt)},reset:function(){D=!1,Y=null,Q=null,vt=null,pt=!1}}}function i(){let D=!1,pt=null,Y=null,Q=null,vt=null,gt=null,Ht=null,fe=null,Le=null;return{setTest:function(ne){D||(ne?it(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!D&&(s.stencilMask(ne),pt=ne)},setFunc:function(ne,sn,Mn){(Y!==ne||Q!==sn||vt!==Mn)&&(s.stencilFunc(ne,sn,Mn),Y=ne,Q=sn,vt=Mn)},setOp:function(ne,sn,Mn){(gt!==ne||Ht!==sn||fe!==Mn)&&(s.stencilOp(ne,sn,Mn),gt=ne,Ht=sn,fe=Mn)},setLocked:function(ne){D=ne},setClear:function(ne){Le!==ne&&(s.clearStencil(ne),Le=ne)},reset:function(){D=!1,pt=null,Y=null,Q=null,vt=null,gt=null,Ht=null,fe=null,Le=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,w=null,S=null,M=null,L=null,C=null,R=new It(0,0,0),I=0,b=!1,y=null,P=null,B=null,F=null,z=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let ht=null,q={};const K=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),Ft=new re().fromArray(K),W=new re().fromArray(et);function lt(D,pt,Y,Q){const vt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(D,gt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<Y;Ht++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(pt+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return gt}const xt={};xt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(Ji),st(!1),_t(Al),it(s.CULL_FACE),A(Nn);function it(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Rt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function At(D,pt){return u[D]!==pt?(s.bindFramebuffer(D,pt),u[D]=pt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function Pt(D,pt){let Y=f,Q=!1;if(D){Y=d.get(pt),Y===void 0&&(Y=[],d.set(pt,Y));const vt=D.textures;if(Y.length!==vt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Ht=vt.length;gt<Ht;gt++)Y[gt]=s.COLOR_ATTACHMENT0+gt;Y.length=vt.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function Gt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}const j={[gi]:s.FUNC_ADD,[vu]:s.FUNC_SUBTRACT,[_u]:s.FUNC_REVERSE_SUBTRACT};j[xu]=s.MIN,j[Mu]=s.MAX;const rt={[yu]:s.ZERO,[Su]:s.ONE,[Eu]:s.SRC_COLOR,[ia]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Au]:s.DST_COLOR,[Tu]:s.DST_ALPHA,[bu]:s.ONE_MINUS_SRC_COLOR,[sa]:s.ONE_MINUS_SRC_ALPHA,[Cu]:s.ONE_MINUS_DST_COLOR,[wu]:s.ONE_MINUS_DST_ALPHA,[Pu]:s.CONSTANT_COLOR,[Iu]:s.ONE_MINUS_CONSTANT_COLOR,[Lu]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function A(D,pt,Y,Q,vt,gt,Ht,fe,Le,ne){if(D===Nn){v===!0&&(Rt(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),D!==gu){if(D!==g||ne!==b){if((p!==gi||M!==gi)&&(s.blendEquation(s.FUNC_ADD),p=gi,M=gi),ne)switch(D){case Zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case On:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case On:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,S=null,L=null,C=null,R.set(0,0,0),I=0,g=D,b=ne}return}vt=vt||pt,gt=gt||Y,Ht=Ht||Q,(pt!==p||vt!==M)&&(s.blendEquationSeparate(j[pt],j[vt]),p=pt,M=vt),(Y!==w||Q!==S||gt!==L||Ht!==C)&&(s.blendFuncSeparate(rt[Y],rt[Q],rt[gt],rt[Ht]),w=Y,S=Q,L=gt,C=Ht),(fe.equals(R)===!1||Le!==I)&&(s.blendColor(fe.r,fe.g,fe.b,Le),R.copy(fe),I=Le),g=D,b=!1}function wt(D,pt){D.side===Ke?Rt(s.CULL_FACE):it(s.CULL_FACE);let Y=D.side===Se;pt&&(Y=!Y),st(Y),D.blending===Zi&&D.transparent===!1?A(Nn):A(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function _t(D){D!==fu?(it(s.CULL_FACE),D!==P&&(D===Al?s.cullFace(s.BACK):D===pu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),P=D}function ct(D){D!==B&&(V&&s.lineWidth(D),B=D)}function Nt(D,pt,Y){D?(it(s.POLYGON_OFFSET_FILL),(F!==pt||z!==Y)&&(s.polygonOffset(pt,Y),F=pt,z=Y)):Rt(s.POLYGON_OFFSET_FILL)}function ft(D){D?it(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+X-1),ht!==D&&(s.activeTexture(D),ht=D)}function x(D,pt,Y){Y===void 0&&(ht===null?Y=s.TEXTURE0+X-1:Y=ht);let Q=q[Y];Q===void 0&&(Q={type:void 0,texture:void 0},q[Y]=Q),(Q.type!==D||Q.texture!==pt)&&(ht!==Y&&(s.activeTexture(Y),ht=Y),s.bindTexture(D,pt||xt[D]),Q.type=D,Q.texture=pt)}function O(){const D=q[ht];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(D){Ft.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))}function bt(D){W.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),W.copy(D))}function Zt(D,pt){let Y=c.get(pt);Y===void 0&&(Y=new WeakMap,c.set(pt,Y));let Q=Y.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(pt,D.name),Y.set(D,Q))}function Wt(D,pt){const Q=c.get(pt).get(D);l.get(pt)!==Q&&(s.uniformBlockBinding(pt,Q,D.__bindingPointIndex),l.set(pt,Q))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,q={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,w=null,S=null,M=null,L=null,C=null,R=new It(0,0,0),I=0,b=!1,y=null,P=null,B=null,F=null,z=null,Ft.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Rt,bindFramebuffer:At,drawBuffers:Pt,useProgram:Gt,setBlending:A,setMaterial:wt,setFlipSided:st,setCullFace:_t,setLineWidth:ct,setPolygonOffset:Nt,setScissorTest:ft,activeTexture:T,bindTexture:x,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:Et,texImage3D:Ut,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:at,texSubImage2D:$,texSubImage3D:Ct,compressedTexSubImage2D:dt,compressedTexSubImage3D:Mt,scissor:Bt,viewport:bt,reset:ae}}function U0(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return f?new OffscreenCanvas(T,x):Vr("canvas")}function v(T,x,O){let Z=1;const nt=ft(T);if((nt.width>O||nt.height>O)&&(Z=O/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Z*nt.width),Ct=Math.floor(Z*nt.height);u===void 0&&(u=m($,Ct));const dt=x?m($,Ct):u;return dt.width=$,dt.height=Ct,dt.getContext("2d").drawImage(T,0,0,$,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Ct+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,x,O,Z,nt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===s.RED&&(O===s.FLOAT&&($=s.R32F),O===s.HALF_FLOAT&&($=s.R16F),O===s.UNSIGNED_BYTE&&($=s.R8)),x===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.R8UI),O===s.UNSIGNED_SHORT&&($=s.R16UI),O===s.UNSIGNED_INT&&($=s.R32UI),O===s.BYTE&&($=s.R8I),O===s.SHORT&&($=s.R16I),O===s.INT&&($=s.R32I)),x===s.RG&&(O===s.FLOAT&&($=s.RG32F),O===s.HALF_FLOAT&&($=s.RG16F),O===s.UNSIGNED_BYTE&&($=s.RG8)),x===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RG8UI),O===s.UNSIGNED_SHORT&&($=s.RG16UI),O===s.UNSIGNED_INT&&($=s.RG32UI),O===s.BYTE&&($=s.RG8I),O===s.SHORT&&($=s.RG16I),O===s.INT&&($=s.RG32I)),x===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGB8UI),O===s.UNSIGNED_SHORT&&($=s.RGB16UI),O===s.UNSIGNED_INT&&($=s.RGB32UI),O===s.BYTE&&($=s.RGB8I),O===s.SHORT&&($=s.RGB16I),O===s.INT&&($=s.RGB32I)),x===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGBA8UI),O===s.UNSIGNED_SHORT&&($=s.RGBA16UI),O===s.UNSIGNED_INT&&($=s.RGBA32UI),O===s.BYTE&&($=s.RGBA8I),O===s.SHORT&&($=s.RGBA16I),O===s.INT&&($=s.RGBA32I)),x===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),x===s.RGBA){const Ct=nt?kr:$t.getTransfer(Z);O===s.FLOAT&&($=s.RGBA32F),O===s.HALF_FLOAT&&($=s.RGBA16F),O===s.UNSIGNED_BYTE&&($=Ct===se?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(T,x){let O;return T?x===null||x===Ei||x===es?O=s.DEPTH24_STENCIL8:x===Rn?O=s.DEPTH32F_STENCIL8:x===Os&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ei||x===es?O=s.DEPTH_COMPONENT24:x===Rn?O=s.DEPTH_COMPONENT32F:x===Os&&(O=s.DEPTH_COMPONENT16),O}function L(T,x){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==$e&&T.minFilter!==gn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){const x=T.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&h.delete(x)}function R(T){const x=T.target;x.removeEventListener("dispose",R),y(x)}function I(T){const x=n.get(T);if(x.__webglInit===void 0)return;const O=T.source,Z=d.get(O);if(Z){const nt=Z[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(T),Object.keys(Z).length===0&&d.delete(O)}n.remove(T)}function b(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const O=T.source,Z=d.get(O);delete Z[x.__cacheKey],o.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let nt=0;nt<x.__webglFramebuffer[Z].length;nt++)s.deleteFramebuffer(x.__webglFramebuffer[Z][nt]);else s.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Z]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=T.textures;for(let Z=0,nt=O.length;Z<nt;Z++){const $=n.get(O[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(T)}let P=0;function B(){P=0}function F(){const T=P;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T}function z(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const O=n.get(T);if(T.isVideoTexture&&ct(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,T,x);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+x)}function V(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){W(O,T,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+x)}function J(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){W(O,T,x);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+x)}function G(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){lt(O,T,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+x)}const ht={[dn]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},q={[$e]:s.NEAREST,[Bu]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},K={[Hu]:s.NEVER,[Yu]:s.ALWAYS,[Vu]:s.LESS,[wh]:s.LEQUAL,[Gu]:s.EQUAL,[qu]:s.GEQUAL,[Wu]:s.GREATER,[Xu]:s.NOTEQUAL};function et(T,x){if(x.type===Rn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===gn||x.magFilter===to||x.magFilter===Zs||x.magFilter===xi||x.minFilter===gn||x.minFilter===to||x.minFilter===Zs||x.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ht[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ht[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ht[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,q[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,q[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,K[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$e||x.minFilter!==Zs&&x.minFilter!==xi||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ft(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",C));const Z=x.source;let nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));const $=z(x);if($!==T.__cacheKey){nt[$]===void 0&&(nt[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[$].usedTimes++;const Ct=nt[T.__cacheKey];Ct!==void 0&&(nt[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(x)),T.__cacheKey=$,T.__webglTexture=nt[$].texture}return O}function W(T,x,O){let Z=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=s.TEXTURE_3D);const nt=Ft(T,x),$=x.source;e.bindTexture(Z,T.__webglTexture,s.TEXTURE0+O);const Ct=n.get($);if($.version!==Ct.__version||nt===!0){e.activeTexture(s.TEXTURE0+O);const dt=$t.getPrimaries($t.workingColorSpace),Mt=x.colorSpace===Kn?null:$t.getPrimaries(x.colorSpace),Yt=x.colorSpace===Kn||dt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let at=v(x.image,!1,i.maxTextureSize);at=Nt(x,at);const Et=r.convert(x.format,x.colorSpace),Ut=r.convert(x.type);let Bt=S(x.internalFormat,Et,Ut,x.colorSpace,x.isVideoTexture);et(Z,x);let bt;const Zt=x.mipmaps,Wt=x.isVideoTexture!==!0,ae=Ct.__version===void 0||nt===!0,D=$.dataReady,pt=L(x,at);if(x.isDepthTexture)Bt=M(x.format===ns,x.type),ae&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,Bt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Bt,at.width,at.height,0,Et,Ut,null));else if(x.isDataTexture)if(Zt.length>0){Wt&&ae&&e.texStorage2D(s.TEXTURE_2D,pt,Bt,Zt[0].width,Zt[0].height);for(let Y=0,Q=Zt.length;Y<Q;Y++)bt=Zt[Y],Wt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,bt.width,bt.height,Et,Ut,bt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,bt.width,bt.height,0,Et,Ut,bt.data);x.generateMipmaps=!1}else Wt?(ae&&e.texStorage2D(s.TEXTURE_2D,pt,Bt,at.width,at.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ut,at.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,at.width,at.height,0,Et,Ut,at.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Wt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Bt,Zt[0].width,Zt[0].height,at.depth);for(let Y=0,Q=Zt.length;Y<Q;Y++)if(bt=Zt[Y],x.format!==tn)if(Et!==null)if(Wt){if(D)if(x.layerUpdates.size>0){const vt=cc(bt.width,bt.height,x.format,x.type);for(const gt of x.layerUpdates){const Ht=bt.data.subarray(gt*vt/bt.data.BYTES_PER_ELEMENT,(gt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,gt,bt.width,bt.height,1,Et,Ht)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,at.depth,Et,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,at.depth,Et,Ut,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,bt.width,bt.height,at.depth,0,Et,Ut,bt.data)}else{Wt&&ae&&e.texStorage2D(s.TEXTURE_2D,pt,Bt,Zt[0].width,Zt[0].height);for(let Y=0,Q=Zt.length;Y<Q;Y++)bt=Zt[Y],x.format!==tn?Et!==null?Wt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,bt.width,bt.height,Et,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Bt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,bt.width,bt.height,Et,Ut,bt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,bt.width,bt.height,0,Et,Ut,bt.data)}else if(x.isDataArrayTexture)if(Wt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Bt,at.width,at.height,at.depth),D)if(x.layerUpdates.size>0){const Y=cc(at.width,at.height,x.format,x.type);for(const Q of x.layerUpdates){const vt=at.data.subarray(Q*Y/at.data.BYTES_PER_ELEMENT,(Q+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,Et,Ut,vt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ut,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,at.width,at.height,at.depth,0,Et,Ut,at.data);else if(x.isData3DTexture)Wt?(ae&&e.texStorage3D(s.TEXTURE_3D,pt,Bt,at.width,at.height,at.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ut,at.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,at.width,at.height,at.depth,0,Et,Ut,at.data);else if(x.isFramebufferTexture){if(ae)if(Wt)e.texStorage2D(s.TEXTURE_2D,pt,Bt,at.width,at.height);else{let Y=at.width,Q=at.height;for(let vt=0;vt<pt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Bt,Y,Q,0,Et,Ut,null),Y>>=1,Q>>=1}}else if(Zt.length>0){if(Wt&&ae){const Y=ft(Zt[0]);e.texStorage2D(s.TEXTURE_2D,pt,Bt,Y.width,Y.height)}for(let Y=0,Q=Zt.length;Y<Q;Y++)bt=Zt[Y],Wt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Et,Ut,bt):e.texImage2D(s.TEXTURE_2D,Y,Bt,Et,Ut,bt);x.generateMipmaps=!1}else if(Wt){if(ae){const Y=ft(at);e.texStorage2D(s.TEXTURE_2D,pt,Bt,Y.width,Y.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Ut,at)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Et,Ut,at);g(x)&&p(Z),Ct.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function lt(T,x,O){if(x.image.length!==6)return;const Z=Ft(T,x),nt=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);const $=n.get(nt);if(nt.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+O);const Ct=$t.getPrimaries($t.workingColorSpace),dt=x.colorSpace===Kn?null:$t.getPrimaries(x.colorSpace),Mt=x.colorSpace===Kn||Ct===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Yt=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let Q=0;Q<6;Q++)!Yt&&!at?Et[Q]=v(x.image[Q],!0,i.maxCubemapSize):Et[Q]=at?x.image[Q].image:x.image[Q],Et[Q]=Nt(x,Et[Q]);const Ut=Et[0],Bt=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),Zt=S(x.internalFormat,Bt,bt,x.colorSpace),Wt=x.isVideoTexture!==!0,ae=$.__version===void 0||Z===!0,D=nt.dataReady;let pt=L(x,Ut);et(s.TEXTURE_CUBE_MAP,x);let Y;if(Yt){Wt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Zt,Ut.width,Ut.height);for(let Q=0;Q<6;Q++){Y=Et[Q].mipmaps;for(let vt=0;vt<Y.length;vt++){const gt=Y[vt];x.format!==tn?Bt!==null?Wt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,gt.width,gt.height,Bt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Zt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,gt.width,gt.height,Bt,bt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Zt,gt.width,gt.height,0,Bt,bt,gt.data)}}}else{if(Y=x.mipmaps,Wt&&ae){Y.length>0&&pt++;const Q=ft(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Wt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et[Q].width,Et[Q].height,Bt,bt,Et[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,Et[Q].width,Et[Q].height,0,Bt,bt,Et[Q].data);for(let vt=0;vt<Y.length;vt++){const Ht=Y[vt].image[Q].image;Wt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Ht.width,Ht.height,Bt,bt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Zt,Ht.width,Ht.height,0,Bt,bt,Ht.data)}}else{Wt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Bt,bt,Et[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,Bt,bt,Et[Q]);for(let vt=0;vt<Y.length;vt++){const gt=Y[vt];Wt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Bt,bt,gt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Zt,Bt,bt,gt.image[Q])}}}g(x)&&p(s.TEXTURE_CUBE_MAP),$.__version=nt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xt(T,x,O,Z,nt,$){const Ct=r.convert(O.format,O.colorSpace),dt=r.convert(O.type),Mt=S(O.internalFormat,Ct,dt,O.colorSpace),Yt=n.get(x),at=n.get(O);if(at.__renderTarget=x,!Yt.__hasExternalTextures){const Et=Math.max(1,x.width>>$),Ut=Math.max(1,x.height>>$);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Mt,Et,Ut,x.depth,0,Ct,dt,null):e.texImage2D(nt,$,Mt,Et,Ut,0,Ct,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),_t(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,nt,at.__webglTexture,0,st(x)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,nt,at.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(T,x,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const Z=x.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,$=M(x.stencilBuffer,nt),Ct=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=st(x);_t(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,$,x.width,x.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,$,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,$,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,T)}else{const Z=x.textures;for(let nt=0;nt<Z.length;nt++){const $=Z[nt],Ct=r.convert($.format,$.colorSpace),dt=r.convert($.type),Mt=S($.internalFormat,Ct,dt,$.colorSpace),Yt=st(x);O&&_t(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,Mt,x.width,x.height):_t(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,Mt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const nt=Z.__webglTexture,$=st(x);if(x.depthTexture.format===Ki)_t(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(x.depthTexture.format===ns)_t(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function At(T){const x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=Z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Rt(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=s.createRenderbuffer(),it(x.__webglDepthbuffer[Z],T,!1);else{const nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),it(x.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(T,x,O){const Z=n.get(T);x!==void 0&&xt(Z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&At(T)}function Gt(T){const x=T.texture,O=n.get(T),Z=n.get(x);T.addEventListener("dispose",R);const nt=T.textures,$=T.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=x.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[dt]=[];for(let Mt=0;Mt<x.mipmaps.length;Mt++)O.__webglFramebuffer[dt][Mt]=s.createFramebuffer()}else O.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)O.__webglFramebuffer[dt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let dt=0,Mt=nt.length;dt<Mt;dt++){const Yt=n.get(nt[dt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&_t(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){const Mt=nt[dt];O.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[dt]);const Yt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),Et=S(Mt.internalFormat,Yt,at,Mt.colorSpace,T.isXRRenderTarget===!0),Ut=st(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,Et,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,O.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),it(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),et(s.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)xt(O.__webglFramebuffer[dt][Mt],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Mt);else xt(O.__webglFramebuffer[dt],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,Mt=nt.length;dt<Mt;dt++){const Yt=nt[dt],at=n.get(Yt);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),et(s.TEXTURE_2D,Yt),xt(O.__webglFramebuffer,T,Yt,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),g(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,Z.__webglTexture),et(dt,x),x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)xt(O.__webglFramebuffer[Mt],T,x,s.COLOR_ATTACHMENT0,dt,Mt);else xt(O.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,dt,0);g(x)&&p(dt),e.unbindTexture()}T.depthBuffer&&At(T)}function j(T){const x=T.textures;for(let O=0,Z=x.length;O<Z;O++){const nt=x[O];if(g(nt)){const $=w(T),Ct=n.get(nt).__webglTexture;e.bindTexture($,Ct),p($),e.unbindTexture()}}}const rt=[],A=[];function wt(T){if(T.samples>0){if(_t(T)===!1){const x=T.textures,O=T.width,Z=T.height;let nt=s.COLOR_BUFFER_BIT;const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(T),dt=x.length>1;if(dt)for(let Mt=0;Mt<x.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);const Yt=n.get(x[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,O,Z,0,0,O,Z,nt,s.NEAREST),l===!0&&(rt.length=0,A.length=0,rt.push(s.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push($),A.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Mt=0;Mt<x.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);const Yt=n.get(x[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function st(T){return Math.min(i.maxSamples,T.samples)}function _t(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ct(T){const x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Nt(T,x){const O=T.colorSpace,Z=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==is&&O!==Kn&&($t.getTransfer(O)===se?(Z!==tn||nt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Pt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=_t}function F0(s,t){function e(n,i=Kn){let r;const o=$t.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return s.BYTE;if(n===gh)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===Qa)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===_h)return s.ALPHA;if(n===xh)return s.RGB;if(n===tn)return s.RGBA;if(n===Mh)return s.LUMINANCE;if(n===yh)return s.LUMINANCE_ALPHA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===Sh)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===Eh)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===Pr||n===Ir||n===Lr||n===Dr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===va||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===Ma||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===Ma)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===ba||n===Ta||n===wa||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Fa||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Oa||n===za||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const B0={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class k0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ve({vertexShader:O0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H0 extends os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new k0,g=e.getContextAttributes();let p=null,w=null;const S=[],M=[],L=new tt;let C=null;const R=new Ze;R.viewport=new re;const I=new Ze;I.viewport=new re;const b=[R,I],y=new af;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let lt=S[W];return lt===void 0&&(lt=new Fo,S[W]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(W){let lt=S[W];return lt===void 0&&(lt=new Fo,S[W]=lt),lt.getGripSpace()},this.getHand=function(W){let lt=S[W];return lt===void 0&&(lt=new Fo,S[W]=lt),lt.getHandSpace()};function F(W){const lt=M.indexOf(W.inputSource);if(lt===-1)return;const xt=S[lt];xt!==void 0&&(xt.update(W.inputSource,W.frame,c||o),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",X);for(let W=0;W<S.length;W++){const lt=M[W];lt!==null&&(M[W]=null,S[W].disconnect(lt))}P=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let xt=null,it=null,Rt=null;g.depth&&(Rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=g.stencil?ns:Ki,it=g.stencil?es:Ei);const At={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new hn(d.textureWidth,d.textureHeight,{format:tn,type:zn,depthTexture:new zh(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new hn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(W){for(let lt=0;lt<W.removed.length;lt++){const xt=W.removed[lt],it=M.indexOf(xt);it>=0&&(M[it]=null,S[it].disconnect(xt))}for(let lt=0;lt<W.added.length;lt++){const xt=W.added[lt];let it=M.indexOf(xt);if(it===-1){for(let At=0;At<S.length;At++)if(At>=M.length){M.push(xt),it=At;break}else if(M[At]===null){M[At]=xt,it=At;break}if(it===-1)break}const Rt=S[it];Rt&&Rt.connect(xt)}}const V=new _,J=new _;function G(W,lt,xt){V.setFromMatrixPosition(lt.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const it=V.distanceTo(J),Rt=lt.projectionMatrix.elements,At=xt.projectionMatrix.elements,Pt=Rt[14]/(Rt[10]-1),Gt=Rt[14]/(Rt[10]+1),j=(Rt[9]+1)/Rt[5],rt=(Rt[9]-1)/Rt[5],A=(Rt[8]-1)/Rt[0],wt=(At[8]+1)/At[0],st=Pt*A,_t=Pt*wt,ct=it/(-A+wt),Nt=ct*-A;if(lt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Nt),W.translateZ(ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Rt[10]===-1)W.projectionMatrix.copy(lt.projectionMatrix),W.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const ft=Pt+ct,T=Gt+ct,x=st-Nt,O=_t+(it-Nt),Z=j*Gt/T*ft,nt=rt*Gt/T*ft;W.projectionMatrix.makePerspective(x,O,Z,nt,ft,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ht(W,lt){lt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(lt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let lt=W.near,xt=W.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),y.near=I.near=R.near=lt,y.far=I.far=R.far=xt,(P!==y.near||B!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,B=y.far),R.layers.mask=W.layers.mask|2,I.layers.mask=W.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;const it=W.parent,Rt=y.cameras;ht(y,it);for(let At=0;At<Rt.length;At++)ht(Rt[At],it);Rt.length===2?G(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),q(W,y,it)};function q(W,lt,xt){xt===null?W.matrix.copy(lt.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(lt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(lt.projectionMatrix),W.projectionMatrixInverse.copy(lt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ha*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let K=null;function et(W,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let it=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let At=0;At<xt.length;At++){const Pt=xt[At];let Gt=null;if(f!==null)Gt=f.getViewport(Pt);else{const rt=u.getViewSubImage(d,Pt);Gt=rt.viewport,At===0&&(t.setRenderTargetTextures(w,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(w))}let j=b[At];j===void 0&&(j=new Ze,j.layers.enable(At),j.viewport=new re,b[At]=j),j.matrix.fromArray(Pt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Pt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),At===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(j)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const At=u.getDepthInformation(xt[0]);At&&At.isValid&&At.texture&&v.init(t,At,i.renderState)}}for(let xt=0;xt<S.length;xt++){const it=M[xt],Rt=S[xt];it!==null&&Rt!==void 0&&Rt.update(it,lt,c||o)}K&&K(W,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}const Ft=new Kh;Ft.setAnimationLoop(et),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}}const oi=new _n,V0=new oe;function G0(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,w,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Se&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Se&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,M=w.envMapRotation;S&&(g.envMap.value=S,oi.copy(M),oi.x*=-1,oi.y*=-1,oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),g.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(oi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Se&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const M=S.program;n.uniformBlockBinding(w,M)}function c(w,S){let M=i[w.id];M===void 0&&(m(w),M=h(w),i[w.id]=M,w.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(w,L);const C=t.render.frame;r[w.id]!==C&&(d(w),r[w.id]=C)}function h(w){const S=u();w.__bindingPointIndex=S;const M=s.createBuffer(),L=w.__size,C=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=i[w.id],M=w.uniforms,L=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,R=M.length;C<R;C++){const I=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,y=I.length;b<y;b++){const P=I[b];if(f(P,C,b,L)===!0){const B=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let X=0;X<F.length;X++){const V=F[X],J=v(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,B+z,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,S,M,L){const C=w.value,R=S+"_"+M;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{const I=L[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return L[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(w){const S=w.uniforms;let M=0;const L=16;for(let R=0,I=S.length;R<I;R++){const b=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,P=b.length;y<P;y++){const B=b[y],F=Array.isArray(B.value)?B.value:[B.value];for(let z=0,X=F.length;z<X;z++){const V=F[z],J=v(V),G=M%L,ht=G%J.boundary,q=G+ht;M+=ht,q!==0&&L-q<J.storage&&(M+=L-q),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=J.storage}}}const C=M%L;return C>0&&(M+=L-C),w.__size=M,w.__cache={},this}function v(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){const S=w.target;S.removeEventListener("dispose",g);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class X0{constructor(t={}){const{canvas:e=Ku(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=jn,this.toneMappingExposure=1;const M=this;let L=!1,C=0,R=0,I=null,b=-1,y=null;const P=new re,B=new re;let F=null;const z=new It(0);let X=0,V=e.width,J=e.height,G=1,ht=null,q=null;const K=new re(0,0,V,J),et=new re(0,0,V,J);let Ft=!1;const W=new rl;let lt=!1,xt=!1;this.transmissionResolutionScale=1;const it=new oe,Rt=new oe,At=new _,Pt=new re,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function rt(){return I===null?G:1}let A=n;function wt(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ja}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),A===null){const N="webgl2";if(A=wt(N,E),A===null)throw wt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,_t,ct,Nt,ft,T,x,O,Z,nt,$,Ct,dt,Mt,Yt,at,Et,Ut,Bt,bt,Zt,Wt,ae,D;function pt(){st=new tg(A),st.init(),Wt=new F0(A,st),_t=new Zm(A,st,t,Wt),ct=new N0(A,st),_t.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Nt=new ig(A),ft=new y0,T=new U0(A,st,ct,ft,_t,Wt,Nt),x=new $m(M),O=new Qm(M),Z=new hf(A),ae=new qm(A,Z),nt=new eg(A,Z,Nt,ae),$=new rg(A,nt,Z,Nt),Bt=new sg(A,_t,T),at=new Km(ft),Ct=new M0(M,x,O,st,_t,ae,at),dt=new G0(M,ft),Mt=new E0,Yt=new R0(st),Ut=new Xm(M,x,O,ct,$,f,l),Et=new L0(M,$,_t),D=new W0(A,Nt,_t,ct),bt=new Ym(A,st,Nt),Zt=new ng(A,st,Nt),Nt.programs=Ct.programs,M.capabilities=_t,M.extensions=st,M.properties=ft,M.renderLists=Mt,M.shadowMap=Et,M.state=ct,M.info=Nt}pt();const Y=new H0(M,A);this.xr=Y,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,J,!1))},this.getSize=function(E){return E.set(V,J)},this.setSize=function(E,N,k=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,J=N,e.width=Math.floor(E*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(E,N,k){V=E,J=N,G=k,e.width=Math.floor(E*k),e.height=Math.floor(N*k),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,N,k,H){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,N,k,H),ct.viewport(P.copy(K).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,N,k,H){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,N,k,H),ct.scissor(B.copy(et).multiplyScalar(G).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){ct.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){q=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(E=!0,N=!0,k=!0){let H=0;if(E){let U=!1;if(I!==null){const ot=I.texture.format;U=ot===sl||ot===il||ot===nl}if(U){const ot=I.texture.type,mt=ot===zn||ot===Ei||ot===Os||ot===es||ot===tl||ot===el,yt=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Ot=yt.r,zt=yt.g,Lt=yt.b;mt?(m[0]=Ot,m[1]=zt,m[2]=Lt,m[3]=Tt,A.clearBufferuiv(A.COLOR,0,m)):(v[0]=Ot,v[1]=zt,v[2]=Lt,v[3]=Tt,A.clearBufferiv(A.COLOR,0,v))}else H|=A.COLOR_BUFFER_BIT}N&&(H|=A.DEPTH_BUFFER_BIT),k&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut.dispose(),Mt.dispose(),Yt.dispose(),ft.dispose(),x.dispose(),O.dispose(),$.dispose(),ae.dispose(),D.dispose(),Ct.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ml),Y.removeEventListener("sessionend",yl),Qn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Nt.autoReset,N=Et.enabled,k=Et.autoUpdate,H=Et.needsUpdate,U=Et.type;pt(),Nt.autoReset=E,Et.enabled=N,Et.autoUpdate=k,Et.needsUpdate=H,Et.type=U}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const N=E.target;N.removeEventListener("dispose",Ht),fe(N)}function fe(E){Le(E),ft.remove(E)}function Le(E){const N=ft.get(E).programs;N!==void 0&&(N.forEach(function(k){Ct.releaseProgram(k)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,k,H,U,ot){N===null&&(N=Gt);const mt=U.isMesh&&U.matrixWorld.determinant()<0,yt=au(E,N,k,H,U);ct.setMaterial(H,mt);let Tt=k.index,Ot=1;if(H.wireframe===!0){if(Tt=nt.getWireframeAttribute(k),Tt===void 0)return;Ot=2}const zt=k.drawRange,Lt=k.attributes.position;let Kt=zt.start*Ot,Qt=(zt.start+zt.count)*Ot;ot!==null&&(Kt=Math.max(Kt,ot.start*Ot),Qt=Math.min(Qt,(ot.start+ot.count)*Ot)),Tt!==null?(Kt=Math.max(Kt,0),Qt=Math.min(Qt,Tt.count)):Lt!=null&&(Kt=Math.max(Kt,0),Qt=Math.min(Qt,Lt.count));const xe=Qt-Kt;if(xe<0||xe===1/0)return;ae.setup(U,H,yt,k,Tt);let pe,jt=bt;if(Tt!==null&&(pe=Z.get(Tt),jt=Zt,jt.setIndex(pe)),U.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*rt()),jt.setMode(A.LINES)):jt.setMode(A.TRIANGLES);else if(U.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*rt()),U.isLineSegments?jt.setMode(A.LINES):U.isLineLoop?jt.setMode(A.LINE_LOOP):jt.setMode(A.LINE_STRIP)}else U.isPoints?jt.setMode(A.POINTS):U.isSprite&&jt.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Dt=U._multiDrawStarts,Re=U._multiDrawCounts,te=U._multiDrawCount,rn=Tt?Z.get(Tt).bytesPerElement:1,Ti=ft.get(H).currentProgram.getUniforms();for(let Ge=0;Ge<te;Ge++)Ti.setValue(A,"_gl_DrawID",Ge),jt.render(Dt[Ge]/rn,Re[Ge])}else if(U.isInstancedMesh)jt.renderInstances(Kt,xe,U.count);else if(k.isInstancedBufferGeometry){const Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Re=Math.min(k.instanceCount,Dt);jt.renderInstances(Kt,xe,Re)}else jt.render(Kt,xe)};function ne(E,N,k){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Se,E.needsUpdate=!0,Ys(E,N,k),E.side=un,E.needsUpdate=!0,Ys(E,N,k),E.side=Ke):Ys(E,N,k)}this.compile=function(E,N,k=null){k===null&&(k=E),p=Yt.get(k),p.init(N),S.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==k&&E.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const H=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ot=U.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const yt=ot[mt];ne(yt,k,U),H.add(yt)}else ne(ot,k,U),H.add(ot)}),S.pop(),p=null,H},this.compileAsync=function(E,N,k=null){const H=this.compile(E,N,k);return new Promise(U=>{function ot(){if(H.forEach(function(mt){ft.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){U(E);return}setTimeout(ot,10)}st.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let sn=null;function Mn(E){sn&&sn(E)}function Ml(){Qn.stop()}function yl(){Qn.start()}const Qn=new Kh;Qn.setAnimationLoop(Mn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){sn=E,Y.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},Y.addEventListener("sessionstart",Ml),Y.addEventListener("sessionend",yl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,N,I),p=Yt.get(E,S.length),p.init(N),S.push(p),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),W.setFromProjectionMatrix(Rt),xt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,xt),g=Mt.get(E,w.length),g.init(),w.push(g),Y.enabled===!0&&Y.isPresenting===!0){const ot=M.xr.getDepthSensingMesh();ot!==null&&Jr(ot,N,-1/0,M.sortObjects)}Jr(E,N,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ht,q),j=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,j&&Ut.addToRenderList(g,E),this.info.render.frame++,lt===!0&&at.beginShadows();const k=p.state.shadowsArray;Et.render(k,E,N),lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){const ot=N.cameras;if(U.length>0)for(let mt=0,yt=ot.length;mt<yt;mt++){const Tt=ot[mt];El(H,U,E,Tt)}j&&Ut.render(E);for(let mt=0,yt=ot.length;mt<yt;mt++){const Tt=ot[mt];Sl(g,E,Tt,Tt.viewport)}}else U.length>0&&El(H,U,E,N),j&&Ut.render(E),Sl(g,E,N);I!==null&&R===0&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(M,E,N),ae.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],lt===!0&&at.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Jr(E,N,k,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){H&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);const mt=$.update(E),yt=E.material;yt.visible&&g.push(E,mt,yt,k,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){const mt=$.update(E),yt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Pt.copy(mt.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(yt)){const Tt=mt.groups;for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){const Lt=Tt[Ot],Kt=yt[Lt.materialIndex];Kt&&Kt.visible&&g.push(E,mt,Kt,k,Pt.z,Lt)}}else yt.visible&&g.push(E,mt,yt,k,Pt.z,null)}}const ot=E.children;for(let mt=0,yt=ot.length;mt<yt;mt++)Jr(ot[mt],N,k,H)}function Sl(E,N,k,H){const U=E.opaque,ot=E.transmissive,mt=E.transparent;p.setupLightsView(k),lt===!0&&at.setGlobalState(M.clippingPlanes,k),H&&ct.viewport(P.copy(H)),U.length>0&&qs(U,N,k),ot.length>0&&qs(ot,N,k),mt.length>0&&qs(mt,N,k),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function El(E,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Un:zn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const ot=p.state.transmissionRenderTarget[H.id],mt=H.viewport||P;ot.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);const yt=M.getRenderTarget();M.setRenderTarget(ot),M.getClearColor(z),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),j&&Ut.render(k);const Tt=M.toneMapping;M.toneMapping=jn;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),lt===!0&&at.setGlobalState(M.clippingPlanes,H),qs(E,k,H),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Lt=0,Kt=N.length;Lt<Kt;Lt++){const Qt=N[Lt],xe=Qt.object,pe=Qt.geometry,jt=Qt.material,Dt=Qt.group;if(jt.side===Ke&&xe.layers.test(H.layers)){const Re=jt.side;jt.side=Se,jt.needsUpdate=!0,bl(xe,k,H,pe,jt,Dt),jt.side=Re,jt.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}M.setRenderTarget(yt),M.setClearColor(z,X),Ot!==void 0&&(H.viewport=Ot),M.toneMapping=Tt}function qs(E,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ot=E.length;U<ot;U++){const mt=E[U],yt=mt.object,Tt=mt.geometry,Ot=H===null?mt.material:H,zt=mt.group;yt.layers.test(k.layers)&&bl(yt,N,k,Tt,Ot,zt)}}function bl(E,N,k,H,U,ot){E.onBeforeRender(M,N,k,H,U,ot),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(M,N,k,H,E,ot),U.transparent===!0&&U.side===Ke&&U.forceSinglePass===!1?(U.side=Se,U.needsUpdate=!0,M.renderBufferDirect(k,N,H,U,E,ot),U.side=un,U.needsUpdate=!0,M.renderBufferDirect(k,N,H,U,E,ot),U.side=Ke):M.renderBufferDirect(k,N,H,U,E,ot),E.onAfterRender(M,N,k,H,U,ot)}function Ys(E,N,k){N.isScene!==!0&&(N=Gt);const H=ft.get(E),U=p.state.lights,ot=p.state.shadowsArray,mt=U.state.version,yt=Ct.getParameters(E,U.state,ot,N,k),Tt=Ct.getProgramCacheKey(yt);let Ot=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?O:x).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Ht),Ot=new Map,H.programs=Ot);let zt=Ot.get(Tt);if(zt!==void 0){if(H.currentProgram===zt&&H.lightsStateVersion===mt)return wl(E,yt),zt}else yt.uniforms=Ct.getUniforms(E),E.onBeforeCompile(yt,M),zt=Ct.acquireProgram(yt,Tt),Ot.set(Tt,zt),H.uniforms=yt.uniforms;const Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=at.uniform),wl(E,yt),H.needsLights=cu(E),H.lightsStateVersion=mt,H.needsLights&&(Lt.ambientLightColor.value=U.state.ambient,Lt.lightProbe.value=U.state.probe,Lt.directionalLights.value=U.state.directional,Lt.directionalLightShadows.value=U.state.directionalShadow,Lt.spotLights.value=U.state.spot,Lt.spotLightShadows.value=U.state.spotShadow,Lt.rectAreaLights.value=U.state.rectArea,Lt.ltc_1.value=U.state.rectAreaLTC1,Lt.ltc_2.value=U.state.rectAreaLTC2,Lt.pointLights.value=U.state.point,Lt.pointLightShadows.value=U.state.pointShadow,Lt.hemisphereLights.value=U.state.hemi,Lt.directionalShadowMap.value=U.state.directionalShadowMap,Lt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Lt.spotShadowMap.value=U.state.spotShadowMap,Lt.spotLightMatrix.value=U.state.spotLightMatrix,Lt.spotLightMap.value=U.state.spotLightMap,Lt.pointShadowMap.value=U.state.pointShadowMap,Lt.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=zt,H.uniformsList=null,zt}function Tl(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function wl(E,N){const k=ft.get(E);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function au(E,N,k,H,U){N.isScene!==!0&&(N=Gt),T.resetTextureUnits();const ot=N.fog,mt=H.isMeshStandardMaterial?N.environment:null,yt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:is,Tt=(H.isMeshStandardMaterial?O:x).get(H.envMap||mt),Ot=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,zt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!k.morphAttributes.position,Kt=!!k.morphAttributes.normal,Qt=!!k.morphAttributes.color;let xe=jn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=M.toneMapping);const pe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,jt=pe!==void 0?pe.length:0,Dt=ft.get(H),Re=p.state.lights;if(lt===!0&&(xt===!0||E!==y)){const Fe=E===y&&H.id===b;at.setState(H,E,Fe)}let te=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Re.state.version||Dt.outputColorSpace!==yt||U.isBatchedMesh&&Dt.batching===!1||!U.isBatchedMesh&&Dt.batching===!0||U.isBatchedMesh&&Dt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Dt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Dt.instancing===!1||!U.isInstancedMesh&&Dt.instancing===!0||U.isSkinnedMesh&&Dt.skinning===!1||!U.isSkinnedMesh&&Dt.skinning===!0||U.isInstancedMesh&&Dt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Dt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Dt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Dt.instancingMorph===!1&&U.morphTexture!==null||Dt.envMap!==Tt||H.fog===!0&&Dt.fog!==ot||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==Ot||Dt.vertexTangents!==zt||Dt.morphTargets!==Lt||Dt.morphNormals!==Kt||Dt.morphColors!==Qt||Dt.toneMapping!==xe||Dt.morphTargetsCount!==jt)&&(te=!0):(te=!0,Dt.__version=H.version);let rn=Dt.currentProgram;te===!0&&(rn=Ys(H,N,U));let Ti=!1,Ge=!1,vs=!1;const he=rn.getUniforms(),je=Dt.uniforms;if(ct.useProgram(rn.program)&&(Ti=!0,Ge=!0,vs=!0),H.id!==b&&(b=H.id,Ge=!0),Ti||y!==E){ct.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),ju(it),Ju(it),he.setValue(A,"projectionMatrix",it)):he.setValue(A,"projectionMatrix",E.projectionMatrix),he.setValue(A,"viewMatrix",E.matrixWorldInverse);const ze=he.map.cameraPosition;ze!==void 0&&ze.setValue(A,At.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&he.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ge=!0,vs=!0)}if(U.isSkinnedMesh){he.setOptional(A,U,"bindMatrix"),he.setOptional(A,U,"bindMatrixInverse");const Fe=U.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),he.setValue(A,"boneTexture",Fe.boneTexture,T))}U.isBatchedMesh&&(he.setOptional(A,U,"batchingTexture"),he.setValue(A,"batchingTexture",U._matricesTexture,T),he.setOptional(A,U,"batchingIdTexture"),he.setValue(A,"batchingIdTexture",U._indirectTexture,T),he.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null&&he.setValue(A,"batchingColorTexture",U._colorsTexture,T));const Je=k.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Bt.update(U,k,rn),(Ge||Dt.receiveShadow!==U.receiveShadow)&&(Dt.receiveShadow=U.receiveShadow,he.setValue(A,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(je.envMap.value=Tt,je.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(je.envMapIntensity.value=N.environmentIntensity),Ge&&(he.setValue(A,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&lu(je,vs),ot&&H.fog===!0&&dt.refreshFogUniforms(je,ot),dt.refreshMaterialUniforms(je,H,G,J,p.state.transmissionRenderTarget[E.id]),Fr.upload(A,Tl(Dt),je,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fr.upload(A,Tl(Dt),je,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(A,"center",U.center),he.setValue(A,"modelViewMatrix",U.modelViewMatrix),he.setValue(A,"normalMatrix",U.normalMatrix),he.setValue(A,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Fe=H.uniformsGroups;for(let ze=0,Qr=Fe.length;ze<Qr;ze++){const ti=Fe[ze];D.update(ti,rn),D.bind(ti,rn)}}return rn}function lu(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function cu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,N,k){ft.get(E.texture).__webglTexture=N,ft.get(E.depthTexture).__webglTexture=k;const H=ft.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const k=ft.get(E);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const hu=A.createFramebuffer();this.setRenderTarget=function(E,N=0,k=0){I=E,C=N,R=k;let H=!0,U=null,ot=!1,mt=!1;if(E){const Tt=ft.get(E);if(Tt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Tt.__hasExternalTextures)T.rebindTextures(E,ft.get(E.texture).__webglTexture,ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Tt.__boundDepthTexture!==Lt){if(Lt!==null&&ft.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const zt=ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?U=zt[N][k]:U=zt[N],ot=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?U=ft.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?U=zt[k]:U=zt,P.copy(E.viewport),B.copy(E.scissor),F=E.scissorTest}else P.copy(K).multiplyScalar(G).floor(),B.copy(et).multiplyScalar(G).floor(),F=Ft;if(k!==0&&(U=hu),ct.bindFramebuffer(A.FRAMEBUFFER,U)&&H&&ct.drawBuffers(E,U),ct.viewport(P),ct.scissor(B),ct.setScissorTest(F),ot){const Tt=ft.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,k)}else if(mt){const Tt=ft.get(E.texture),Ot=N;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Tt.__webglTexture,k,Ot)}else if(E!==null&&k!==0){const Tt=ft.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Tt.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(E,N,k,H,U,ot,mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){ct.bindFramebuffer(A.FRAMEBUFFER,yt);try{const Tt=E.texture,Ot=Tt.format,zt=Tt.type;if(!_t.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&k>=0&&k<=E.height-U&&A.readPixels(N,k,H,U,Wt.convert(Ot),Wt.convert(zt),ot)}finally{const Tt=I!==null?ft.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,N,k,H,U,ot,mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const Tt=E.texture,Ot=Tt.format,zt=Tt.type;if(!_t.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-H&&k>=0&&k<=E.height-U){ct.bindFramebuffer(A.FRAMEBUFFER,yt);const Lt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.bufferData(A.PIXEL_PACK_BUFFER,ot.byteLength,A.STREAM_READ),A.readPixels(N,k,H,U,Wt.convert(Ot),Wt.convert(zt),0);const Kt=I!==null?ft.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,Kt);const Qt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await $u(A,Qt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ot),A.deleteBuffer(Lt),A.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,k=0){E.isTexture!==!0&&(Wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-k),U=Math.floor(E.image.width*H),ot=Math.floor(E.image.height*H),mt=N!==null?N.x:0,yt=N!==null?N.y:0;T.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,mt,yt,U,ot),ct.unbindTexture()};const uu=A.createFramebuffer(),du=A.createFramebuffer();this.copyTextureToTexture=function(E,N,k=null,H=null,U=0,ot=null){E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],N=arguments[2],ot=arguments[3]||0,k=null),ot===null&&(U!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=U,U=0):ot=0);let mt,yt,Tt,Ot,zt,Lt,Kt,Qt,xe;const pe=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(k!==null)mt=k.max.x-k.min.x,yt=k.max.y-k.min.y,Tt=k.isBox3?k.max.z-k.min.z:1,Ot=k.min.x,zt=k.min.y,Lt=k.isBox3?k.min.z:0;else{const Je=Math.pow(2,-U);mt=Math.floor(pe.width*Je),yt=Math.floor(pe.height*Je),E.isDataArrayTexture?Tt=pe.depth:E.isData3DTexture?Tt=Math.floor(pe.depth*Je):Tt=1,Ot=0,zt=0,Lt=0}H!==null?(Kt=H.x,Qt=H.y,xe=H.z):(Kt=0,Qt=0,xe=0);const jt=Wt.convert(N.format),Dt=Wt.convert(N.type);let Re;N.isData3DTexture?(T.setTexture3D(N,0),Re=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Re=A.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Re=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const te=A.getParameter(A.UNPACK_ROW_LENGTH),rn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ti=A.getParameter(A.UNPACK_SKIP_PIXELS),Ge=A.getParameter(A.UNPACK_SKIP_ROWS),vs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ot),A.pixelStorei(A.UNPACK_SKIP_ROWS,zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Lt);const he=E.isDataArrayTexture||E.isData3DTexture,je=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const Je=ft.get(E),Fe=ft.get(N),ze=ft.get(Je.__renderTarget),Qr=ft.get(Fe.__renderTarget);ct.bindFramebuffer(A.READ_FRAMEBUFFER,ze.__webglFramebuffer),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let ti=0;ti<Tt;ti++)he&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(E).__webglTexture,U,Lt+ti),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,ot,xe+ti)),A.blitFramebuffer(Ot,zt,mt,yt,Kt,Qt,mt,yt,A.DEPTH_BUFFER_BIT,A.NEAREST);ct.bindFramebuffer(A.READ_FRAMEBUFFER,null),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(U!==0||E.isRenderTargetTexture||ft.has(E)){const Je=ft.get(E),Fe=ft.get(N);ct.bindFramebuffer(A.READ_FRAMEBUFFER,uu),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,du);for(let ze=0;ze<Tt;ze++)he?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,U,Lt+ze):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,U),je?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.__webglTexture,ot,xe+ze):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Fe.__webglTexture,ot),U!==0?A.blitFramebuffer(Ot,zt,mt,yt,Kt,Qt,mt,yt,A.COLOR_BUFFER_BIT,A.NEAREST):je?A.copyTexSubImage3D(Re,ot,Kt,Qt,xe+ze,Ot,zt,mt,yt):A.copyTexSubImage2D(Re,ot,Kt,Qt,Ot,zt,mt,yt);ct.bindFramebuffer(A.READ_FRAMEBUFFER,null),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else je?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Re,ot,Kt,Qt,xe,mt,yt,Tt,jt,Dt,pe.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Re,ot,Kt,Qt,xe,mt,yt,Tt,jt,pe.data):A.texSubImage3D(Re,ot,Kt,Qt,xe,mt,yt,Tt,jt,Dt,pe):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ot,Kt,Qt,mt,yt,jt,Dt,pe.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ot,Kt,Qt,pe.width,pe.height,jt,pe.data):A.texSubImage2D(A.TEXTURE_2D,ot,Kt,Qt,mt,yt,jt,Dt,pe);A.pixelStorei(A.UNPACK_ROW_LENGTH,te),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,rn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ti),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,vs),ot===0&&N.generateMipmaps&&A.generateMipmap(Re),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,N,k=null,H=null,U=0){return E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],N=arguments[3],U=arguments[4]||0),Wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,k,H,U)},this.initRenderTarget=function(E){ft.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,ct.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const ie=34,In=22.5,Yn=3.9,pi=1.48,tu=1.5,dl=1,fl=10,qe=5,Dc=3,eu=.36,q0=.75,Y0=.75,Z0=.65,K0=.85,bs=4e3,$0=.34,Nc=1.45,Uc=.12,Bo=1.32,Oo=-.65,zo=1.15,j0=.34,nu=.08,pl=1.34,ml=-1.35,gl=1.45,J0=20,Q0=65,tv=3e3,ai=[{colorName:"Cyan",colorHex:61695,cssColor:"#00f0ff",emissiveHex:55551},{colorName:"Orange",colorHex:16743168,cssColor:"#ff7b00",emissiveHex:16738816},{colorName:"Magenta",colorHex:16711884,cssColor:"#ff00cc",emissiveHex:15073464},{colorName:"Yellow",colorHex:16770560,cssColor:"#ffe600",emissiveHex:16763904},{colorName:"Lime",colorHex:5635840,cssColor:"#55ff00",emissiveHex:4513792},{colorName:"Crimson",colorHex:16720452,cssColor:"#ff2244",emissiveHex:15079480},{colorName:"Violet",colorHex:11158783,cssColor:"#aa44ff",emissiveHex:9580262},{colorName:"Mint",colorHex:65450,cssColor:"#00ffaa",emissiveHex:57492},{colorName:"Coral",colorHex:16735870,cssColor:"#ff5e7e",emissiveHex:15092073},{colorName:"Sky",colorHex:3386111,cssColor:"#33aaff",emissiveHex:2069227},{colorName:"Gold",colorHex:16759586,cssColor:"#ffbb22",emissiveHex:15115024},{colorName:"Teal",colorHex:54452,cssColor:"#00d4b4",emissiveHex:47260},{colorName:"Pink",colorHex:16738016,cssColor:"#ff66e0",emissiveHex:15092935},{colorName:"Chartreuse",colorHex:13172480,cssColor:"#c8ff00",emissiveHex:11591680},{colorName:"Cobalt",colorHex:5073919,cssColor:"#4d6bff",emissiveHex:3692262},{colorName:"Peach",colorHex:16749670,cssColor:"#ff9466",emissiveHex:15105101},{colorName:"Emerald",colorHex:58998,cssColor:"#00e676",emissiveHex:51300},{colorName:"Ruby",colorHex:16711782,cssColor:"#ff0066",emissiveHex:14680154},{colorName:"Lavender",colorHex:13404415,cssColor:"#cc88ff",emissiveHex:11890406},{colorName:"Ice",colorHex:8451327,cssColor:"#80f4ff",emissiveHex:6348779}];function ko(s){return`Bot-${s}`}const ki=[{id:"player",name:"YOU",controlType:"local",...ai[0]},{id:"ai-orange",name:ko(ai[1].colorName),controlType:"ai",...ai[1]},{id:"ai-magenta",name:ko(ai[2].colorName),controlType:"ai",...ai[2]},{id:"ai-yellow",name:ko(ai[3].colorName),controlType:"ai",...ai[3]}];function Fc(){return{active:!1,remainingSec:0,charge:1}}function Br(s,t,e=qe){return!s.active&&s.charge>=1&&t>=e}function ev(s,t=dl,e=qe,n=qe){return Br(s,e,n)?(s.active=!0,s.remainingSec=t,s.charge=0,!0):!1}function nv(s,t,e=fl,n=1){s.active?(s.remainingSec=Math.max(0,s.remainingSec-t),s.remainingSec<=0&&(s.active=!1,s.remainingSec=0)):s.charge<1&&(s.charge=Math.min(1,s.charge+t*n/e))}const Ts=new fn,iv=new _(1,0,0),sv=new _(0,0,1);function ce(s,t=new _){const e=Math.abs(s.x)<.85?iv:sv;return t.crossVectors(s,e).normalize()}function rv(s,t,e,n,i,r,o){const a=s.clone(),l=a.clone().normalize().negate(),c=t.clone().addScaledVector(l,-t.dot(l));c.lengthSq()<1e-8?ce(l,c):c.normalize();const h=Math.max(-1,Math.min(1,e));Math.abs(h)>1e-5&&(Ts.setFromAxisAngle(l,-h*i*o),c.applyQuaternion(Ts).normalize());const u=new _().crossVectors(c,l).normalize();c.crossVectors(l,u).normalize();const d=n*o/r;Ts.setFromAxisAngle(u,d),a.applyQuaternion(Ts).setLength(r),c.applyQuaternion(Ts);const f=a.clone().normalize().negate();c.addScaledVector(f,-c.dot(f)),c.lengthSq()<1e-8?ce(f,c):c.normalize();const m=new _().crossVectors(c,f).normalize();return{pos:a,fwd:c,up:f,right:m}}new _;new _;new _;new _;new _;const Mr=new _;new _;const li=new _,ci=new _,Hi=new _,ws=new _,Yi=new _,Ho=new _,Bc=new _,Oc=new _,Vo=new _,Go=new _,Wo=new _,zc=new _,Vi=new _,kc=new _,Hc=new _,Xo=new _,qo=new _,Vc=new _,Yo=new _,Zo=new _,Gc=new _,Wc=new _,Xc=new _,yr=new _,hi=[new _,new _,new _],Sr=[new _,new _,new _],me=[[0,0,0],[0,0,0],[0,0,0]],kt=[[0,0,0],[0,0,0],[0,0,0]],le=[0,0,0];function qc(s,t,e,n,i=0){const r=new _().add(s).add(t).add(e).add(n).multiplyScalar(.25),o=Math.max(r.distanceToSquared(s),r.distanceToSquared(t),r.distanceToSquared(e),r.distanceToSquared(n));return{b0:s.clone(),b1:t.clone(),t0:e.clone(),t1:n.clone(),center:r,radiusSq:o,createdAt:i}}function Xr(s,t,e,n,i){n.copy(s),n.lengthSq()<1e-10?n.set(0,1,0):n.normalize(),i.copy(t).addScaledVector(n,-t.dot(n)),i.lengthSq()<1e-10?ce(n,i):i.normalize(),e.crossVectors(n,i).normalize(),i.crossVectors(e,n).normalize()}function Er(s,t,e,n,i,r){Yi.subVectors(s,t),r.set(Yi.dot(e),Yi.dot(n),Yi.dot(i))}function Yc(s,t,e,n,i,r){if(Math.min(s.x,t.x,e.x)>n||Math.max(s.x,t.x,e.x)<-n||Math.min(s.y,t.y,e.y)>i||Math.max(s.y,t.y,e.y)<-i||Math.min(s.z,t.z,e.z)>r||Math.max(s.z,t.z,e.z)<-r)return!1;Go.subVectors(t,s),Wo.subVectors(e,t),zc.subVectors(s,e);const o=[Go,Wo,zc];for(let a=0;a<3;a++){const l=o[a].x,c=o[a].y,h=o[a].z,u=Math.abs(l),d=Math.abs(c),f=Math.abs(h);let m=-h*s.y+c*s.z,v=-h*t.y+c*t.z,g=-h*e.y+c*e.z,p=i*f+r*d;if(Math.min(m,v,g)>p||Math.max(m,v,g)<-p||(m=h*s.x-l*s.z,v=h*t.x-l*t.z,g=h*e.x-l*e.z,p=n*f+r*u,Math.min(m,v,g)>p||Math.max(m,v,g)<-p)||(m=-c*s.x+l*s.y,v=-c*t.x+l*t.y,g=-c*e.x+l*e.y,p=n*d+i*u,Math.min(m,v,g)>p||Math.max(m,v,g)<-p))return!1}if(Vi.crossVectors(Go,Wo),Vi.lengthSq()>1e-12){const a=Vi.dot(s),l=n*Math.abs(Vi.x)+i*Math.abs(Vi.y)+r*Math.abs(Vi.z);if(a>l||a<-l)return!1}return!0}function ov(s,t,e,n,i,r){const o=i,a=(Bo-Uc)*.5,l=(zo-Oo)*.5,c=(Bo+Uc)*.5,h=(zo+Oo)*.5,u=s.distanceTo(t),d=Math.max(Math.abs(Oo),Math.abs(zo)),f=Math.hypot(o,Bo,d),m=Math.sqrt(n.radiusSq)+u*.5+f+.1;if(Mr.addVectors(s,t).multiplyScalar(.5),Mr.distanceToSquared(n.center)>m*m)return!1;r?Xr(e,r,Hi,li,ci):(Yi.subVectors(t,s),Xr(e,Yi,Hi,li,ci));const v=Math.max(.2,Math.min(o,.4)),g=Math.max(1,Math.ceil(u/v));for(let p=0;p<=g;p++){const w=p/g;if(Mr.lerpVectors(s,t,w),ws.copy(Mr).addScaledVector(li,c).addScaledVector(ci,h),Er(n.b0,ws,Hi,li,ci,Ho),Er(n.b1,ws,Hi,li,ci,Bc),Er(n.t1,ws,Hi,li,ci,Vo),Er(n.t0,ws,Hi,li,ci,Oc),Yc(Ho,Bc,Vo,o,a,l)||Yc(Ho,Vo,Oc,o,a,l))return!0}return!1}const iu=j0,av=(pl-nu)*.5,lv=(gl-ml)*.5,Zc=(pl+nu)*.5,Kc=(gl+ml)*.5,$c=[iu,av,lv],cv=Math.hypot(iu,pl,Math.max(Math.abs(ml),Math.abs(gl)));function hv(s,t,e,n,i,r,o,a){hi[0].copy(t),hi[1].copy(e),hi[2].copy(n),Sr[0].copy(r),Sr[1].copy(o),Sr[2].copy(a);for(let d=0;d<3;d++)for(let f=0;f<3;f++){const m=hi[d].dot(Sr[f]);me[d][f]=m,kt[d][f]=Math.abs(m)+1e-6}yr.subVectors(i,s),le[0]=yr.dot(hi[0]),le[1]=yr.dot(hi[1]),le[2]=yr.dot(hi[2]);const l=$c,c=$c;for(let d=0;d<3;d++){const f=l[d],m=c[0]*kt[d][0]+c[1]*kt[d][1]+c[2]*kt[d][2];if(Math.abs(le[d])>f+m)return!1}for(let d=0;d<3;d++){const f=l[0]*kt[0][d]+l[1]*kt[1][d]+l[2]*kt[2][d],m=c[d];if(Math.abs(le[0]*me[0][d]+le[1]*me[1][d]+le[2]*me[2][d])>f+m)return!1}let h=l[1]*kt[2][0]+l[2]*kt[1][0],u=c[1]*kt[0][2]+c[2]*kt[0][1];return!(Math.abs(le[2]*me[1][0]-le[1]*me[2][0])>h+u||(h=l[1]*kt[2][1]+l[2]*kt[1][1],u=c[0]*kt[0][2]+c[2]*kt[0][0],Math.abs(le[2]*me[1][1]-le[1]*me[2][1])>h+u)||(h=l[1]*kt[2][2]+l[2]*kt[1][2],u=c[0]*kt[0][1]+c[1]*kt[0][0],Math.abs(le[2]*me[1][2]-le[1]*me[2][2])>h+u)||(h=l[0]*kt[2][0]+l[2]*kt[0][0],u=c[1]*kt[1][2]+c[2]*kt[1][1],Math.abs(le[0]*me[2][0]-le[2]*me[0][0])>h+u)||(h=l[0]*kt[2][1]+l[2]*kt[0][1],u=c[0]*kt[1][2]+c[2]*kt[1][0],Math.abs(le[0]*me[2][1]-le[2]*me[0][1])>h+u)||(h=l[0]*kt[2][2]+l[2]*kt[0][2],u=c[0]*kt[1][1]+c[1]*kt[1][0],Math.abs(le[0]*me[2][2]-le[2]*me[0][2])>h+u)||(h=l[0]*kt[1][0]+l[1]*kt[0][0],u=c[1]*kt[2][2]+c[2]*kt[2][1],Math.abs(le[1]*me[0][0]-le[0]*me[1][0])>h+u)||(h=l[0]*kt[1][1]+l[1]*kt[0][1],u=c[0]*kt[2][2]+c[2]*kt[2][0],Math.abs(le[1]*me[0][1]-le[0]*me[1][1])>h+u)||(h=l[0]*kt[1][2]+l[1]*kt[0][2],u=c[0]*kt[2][1]+c[1]*kt[2][0],Math.abs(le[1]*me[0][2]-le[0]*me[1][2])>h+u))}function uv(s,t,e,n,i,r,o,a){const l=s.distanceTo(t),c=i.distanceTo(r),h=cv*2+l+c+.1;if(t.distanceToSquared(r)>h*h)return!1;Xr(n,e,Vc,Xo,qo),Xr(a,o,Gc,Yo,Zo);const u=l+c,d=Math.max(1,Math.ceil(u/.4));for(let f=1;f<=d;f++){const m=f/d;if(kc.lerpVectors(s,t,m),Hc.lerpVectors(i,r,m),Wc.copy(kc).addScaledVector(Xo,Zc).addScaledVector(qo,Kc),Xc.copy(Hc).addScaledVector(Yo,Zc).addScaledVector(Zo,Kc),hv(Wc,Vc,Xo,qo,Xc,Gc,Yo,Zo))return!0}return!1}let As=null;function jr(){if(As)return As;const s=dv(128,12),t=fv(256),e=pv(256),n=mv(512),i=gv(64);return As={carbonNormalMap:s,carbonRoughnessMap:t,treadBumpMap:e,panelDetailMap:n,particleGlowMap:i,dispose:()=>{s.dispose(),t.dispose(),e.dispose(),n.dispose(),i.dispose(),As=null}},As}function dv(s,t){const e=new Uint8Array(s*s*4),n=8;for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=(r*s+o)*4,l=Math.floor(o/n),c=Math.floor(r/n),h=o%n/n-.5,u=r%n/n-.5,d=(l+c&1)===0;let f=0,m=0;d?(f=-h*.72,m=-Math.sin(u*Math.PI)*.18):(f=-Math.sin(h*Math.PI)*.18,m=-u*.72);const v=Math.sqrt(Math.max(.05,1-f*f-m*m));e[a]=Math.round((f*.5+.5)*255),e[a+1]=Math.round((m*.5+.5)*255),e[a+2]=Math.round((v*.5+.5)*255),e[a+3]=255}const i=new Md(e,s,s,tn);return i.wrapS=dn,i.wrapT=dn,i.repeat.set(t,t),i.needsUpdate=!0,i}function fv(s){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");e.fillStyle="#383838",e.fillRect(0,0,s,s);const n=16;for(let r=0;r<s;r+=n)for(let o=0;o<s;o+=n){const a=(o/n+r/n&1)===0;e.fillStyle=a?"#2e2e2e":"#525252",e.fillRect(o+1,r+1,n-2,n-2)}const i=new Zr(t);return i.wrapS=dn,i.wrapT=dn,i.repeat.set(6,6),i}function pv(s){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");e.fillStyle="#a8a8a8",e.fillRect(0,0,s,s),e.strokeStyle="#181818",e.lineWidth=10,e.lineCap="round";const n=8,i=s/n;for(let o=-1;o<=n+1;o++){const a=o*i;e.beginPath(),e.moveTo(0,a),e.lineTo(s*.44,a+i*.55),e.moveTo(s,a),e.lineTo(s*.56,a+i*.55),e.stroke()}e.fillStyle="#202020",e.fillRect(s*.48,0,s*.04,s);const r=new Zr(t);return r.wrapS=dn,r.wrapT=dn,r.repeat.set(1,5),r}function mv(s){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");e.fillStyle="#0c121e",e.fillRect(0,0,s,s),e.strokeStyle="#1a273d",e.lineWidth=2;for(let i=64;i<s;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(s,i),e.stroke(),e.beginPath(),e.moveTo(i,0),e.lineTo(i,s),e.stroke();e.strokeStyle="#243a59",e.lineWidth=1.5;for(let i=32;i<s;i+=128)e.beginPath(),e.moveTo(32,i),e.lineTo(148,i),e.lineTo(180,i+32),e.lineTo(420,i+32),e.stroke();const n=new Zr(t);return n.colorSpace=Ye,n.wrapS=dn,n.wrapT=dn,n.repeat.set(2,2),n}function gv(s){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=s*.5,i=e.createRadialGradient(n,n,0,n,n,n);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.72)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=i,e.fillRect(0,0,s,s),new Zr(t)}const hs=`
  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,us=`
  const float PI = 3.14159265359;

  float gridLine(float coord, float widthScale) {
    float fw = max(fwidth(coord), 0.0004);
    float d = abs(fract(coord - 0.5) - 0.5) / (fw * widthScale);
    return 1.0 - smoothstep(0.0, 1.25, d);
  }

  float tileEdgeHighlight(float coord) {
    float f = fract(coord - 0.5);
    return smoothstep(0.45, 0.49, abs(f - 0.5));
  }

  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  vec3 bikeReflections(vec3 worldPos, float fresnel) {
    vec3 reflectionContrib = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      if (uBikeAlive[i] > 0.5) {
        vec3 toBike = worldPos - uBikePos[i];
        float along = dot(toBike, uBikeFwd[i]);
        vec3 perpVec = toBike - uBikeFwd[i] * along;
        float streakD2 = dot(perpVec, perpVec) * 1.65 + along * along * 0.38;
        float pool = exp(-streakD2 * 0.095) * 0.24 + exp(-dot(toBike, toBike) * 0.014) * 0.04;
        float glossBoost = 0.48 + 0.82 * fresnel;
        reflectionContrib += uBikeColor[i] * pool * glossBoost;
      }
    }
    return reflectionContrib;
  }
`;function ds(s={}){return{uTime:{value:0},uBeatPulse:{value:0},uBikePos:{value:[new _,new _,new _,new _]},uBikeFwd:{value:[new _(0,0,-1),new _(0,0,-1),new _(0,0,-1),new _(0,0,-1)]},uBikeColor:{value:[new It(61695),new It(16743168),new It(16711884),new It(16770560)]},uBikeAlive:{value:[0,0,0,0]},...s}}function fs(s,t,e,n){s.uTime.value=t,s.uBeatPulse.value=e;const i=s.uBikePos.value,r=s.uBikeFwd.value,o=s.uBikeColor.value,a=s.uBikeAlive.value;let l=0;for(let c=0;c<n.length&&l<4;c++){const h=n[c];h&&h.alive&&(i[l].copy(h.pos),r[l].copy(h.fwd),o[l].setHex(h.colorHex),a[l]=1,l+=1)}for(let c=l;c<4;c++)a[c]=0}function ps(s,t,e=.38,n=.44){const i=new _e;i.setAttribute("position",new be(s,3));const r=new ol({color:t,map:jr().particleGlowMap,size:e,transparent:!0,opacity:n,blending:On,depthWrite:!1});return{points:new Oh(i,r),material:r}}const jc=new fn,br=new fn;function ms(s,t,e,n,i=1.25){const r=t.clone(),o=e.clone().addScaledVector(n,2.2);if(s.signedDistance(o)>-.7){s.projectToSurface(o,o);const c=s.inwardNormal(o);o.addScaledVector(c,1.4)}const a=8,l=new _;for(let c=1;c<=a;c++){const h=c/a;if(l.lerpVectors(o,r,h),s.signedDistance(l)>-i){let u=(c-1)/a,d=h;for(let f=0;f<6;f++){const m=.5*(u+d);l.lerpVectors(o,r,m),s.signedDistance(l)>-i?d=m:u=m}r.lerpVectors(o,r,u);break}}for(let c=0;c<3;c++){const h=s.signedDistance(r);if(h<=-i)break;const u=s.inwardNormal(r);r.addScaledVector(u,h+i+.08)}return r}function Zn(s,t,e,n,i,r,o){if(s.stepGrounded)return s.stepGrounded(t,e,n,i,r,o);const a=t.clone(),l=s.inwardNormal(a),c=e.clone().addScaledVector(l,-e.dot(l));c.lengthSq()<1e-8?ce(l,c):c.normalize();const h=Math.max(-1,Math.min(1,n));Math.abs(h)>1e-5&&(jc.setFromAxisAngle(l,-h*r*o),c.applyQuaternion(jc).normalize());const u=i*o*.5,d=a.clone().addScaledVector(c,u);s.projectToSurface(d,d);const f=s.inwardNormal(d);br.setFromUnitVectors(l,f);const m=c.clone().applyQuaternion(br);m.addScaledVector(f,-m.dot(f)),m.lengthSq()<1e-8?ce(f,m):m.normalize();const v=a.clone().addScaledVector(m,i*o);s.projectToSurface(v,v);const g=s.inwardNormal(v);br.setFromUnitVectors(l,g);const p=c.clone().applyQuaternion(br);p.addScaledVector(g,-p.dot(g)),p.lengthSq()<1e-8?ce(g,p):p.normalize();const w=new _().crossVectors(p,g).normalize();return p.crossVectors(g,w).normalize(),{pos:v,fwd:p,up:g,right:w}}const en={speedMultiplier:1,boostRechargeMultiplier:1,surgeDuration:0,zoneLabel:null},ge=14,Be=64,Jc=[-36,0,36],vv=`
  uniform float uRadius;
  uniform float uHalfLen;
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;

  ${us}

  void main() {
    float zc = clamp(vWorldPos.z, -uHalfLen, uHalfLen);
    vec3 axisPt = vec3(0.0, 0.0, zc);
    vec3 radial = vWorldPos - axisPt;
    vec3 inwardN = normalize(-radial);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    float theta = atan(radial.y, radial.x);
    float ringCoord = theta * (16.0 / (2.0 * PI));

    float axialCoord = vWorldPos.z;
    if (abs(vWorldPos.z) > uHalfLen) {
      float capAngle = asin(clamp((abs(vWorldPos.z) - uHalfLen) / max(uRadius, 1.0), 0.0, 1.0));
      axialCoord = sign(vWorldPos.z) * (uHalfLen + capAngle * uRadius);
    }
    float axialFreq = 0.14;
    float capMask = smoothstep(0.18, 0.45, length(radial.xy) / uRadius);

    float gRing = gridLine(ringCoord, 1.1) * capMask;
    float gAxial = gridLine(axialCoord * axialFreq, 1.15);
    float subRing = gridLine(ringCoord * 2.0, 0.8) * capMask * 0.16;
    float subAxial = gridLine(axialCoord * axialFreq * 2.0, 0.8) * 0.16;

    float baseGrid = clamp(max(gRing, gAxial) + max(subRing, subAxial), 0.0, 1.0);
    float cellId = hash13(vec3(floor(ringCoord), floor(axialCoord * axialFreq), 2.0));
    float bevel = max(tileEdgeHighlight(ringCoord) * capMask, tileEdgeHighlight(axialCoord * axialFreq));

    // Steady subtle recessed steel-slate slipstream ring marker (never blinks or looks like a wall)
    float slipZone = 0.0;
    for (int r = 0; r < 3; r++) {
      float rz = (r == 0) ? -36.0 : ((r == 1) ? 0.0 : 36.0);
      float dz = abs(vWorldPos.z - rz);
      slipZone = max(slipZone, 1.0 - smoothstep(0.8, 3.6, dz));
    }

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.42, smoothstep(14.0, 96.0, camDist));

    float elev = clamp((vWorldPos.y / uRadius) * 0.5 + 0.5, 0.0, 1.0);
    vec3 obsidianBase = mix(vec3(0.004, 0.011, 0.024), vec3(0.010, 0.022, 0.048), elev);
    obsidianBase *= (0.86 + 0.28 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.3);
    obsidianBase += vec3(0.0, 0.05, 0.11) * fresnel;
    obsidianBase += vec3(0.01, 0.03, 0.06) * bevel * (0.25 + 0.75 * fresnel);

    vec3 slateGrid = vec3(0.14, 0.62, 0.84);
    vec3 iceInlay = vec3(0.30, 0.56, 0.74);

    vec3 gridContrib = slateGrid * baseGrid * (0.31 * distFade);
    gridContrib += iceInlay * slipZone * 0.14;

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = obsidianBase + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`;function _v(s,t){const e=[];for(let o=0;o<=24;o++){const a=-Math.PI*.5+o/24*(Math.PI*.5);e.push(new tt(Math.max(.001,Math.cos(a)*s),-t+Math.sin(a)*s))}const i=40;for(let o=1;o<i;o++){const a=-t+o/i*(t*2);e.push(new tt(s,a))}for(let o=0;o<=24;o++){const a=o/24*(Math.PI*.5);e.push(new tt(Math.max(.001,Math.cos(a)*s),t+Math.sin(a)*s))}const r=new Ws(e,72);return r.rotateX(Math.PI*.5),r.computeVertexNormals(),r}const xv={id:"cylinder",index:1,name:"HYPER CYLINDER",shortName:"CYLINDER",subtitle:"Ultra-long narrow barrel with slipstream rings that surge speed & recharge boost",mechanicTag:"SLIPSTREAM RINGS",accentHex:3718648,accentCss:"#38bdf8",radarRadius:82,broadphaseRadius:68,signedDistance(s){const t=Math.max(-Be,Math.min(Be,s.z)),e=s.z-t;return Math.hypot(s.x,s.y,e)-ge},inwardNormal(s,t=new _){const e=Math.max(-Be,Math.min(Be,s.z));return t.set(-s.x,-s.y,e-s.z),t.lengthSq()<1e-8?t.set(0,1,0):t.normalize()},projectToSurface(s,t=new _){const e=Math.max(-Be,Math.min(Be,s.z)),n=s.x,i=s.y,r=s.z-e,o=Math.hypot(n,i,r);if(o<1e-6)return t.set(0,-ge,e);const a=ge/o;return t.set(n*a,i*a,e+r*a)},clampCameraPosition(s,t,e,n=1.25){return ms(this,s,t,e,n)},getAttractCamera(s){const t=Math.sin(s*.28)*38,e=Math.cos(s*.28)>=0?1:-1,n=new _(Math.cos(s*.45)*4.5,Math.sin(s*.35)*3.5,t),i=new _(0,0,t+e*24);return{pos:n,lookAt:i}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4)return[{pos:[0,-ge,-18],heading:[.22,0,.975]},{pos:[0,ge,-18],heading:[-.22,0,.975]},{pos:[ge,0,18],heading:[0,.22,-.975]},{pos:[-ge,0,18],heading:[0,-.22,-.975]}].slice(0,t).map(a=>{const l=this.projectToSurface(new _(...a.pos)),c=this.inwardNormal(l),h=new _(...a.heading);return h.addScaledVector(c,-h.dot(c)),h.lengthSq()<1e-4?ce(c,h):h.normalize(),{pos:l,fwd:h}});const e=4,n=Math.ceil(t/e),i=(Be-12)*2,r=[];for(let o=0;o<t;o++){const a=Math.floor(o/e),l=o%e,c=n===1?0:-52+a/(n-1)*i,h=(l/e+a*.125)*Math.PI*2,u=this.projectToSurface(new _(Math.cos(h)*ge,Math.sin(h)*ge,c)),d=this.inwardNormal(u),f=new _(-Math.sin(h)*.28,Math.cos(h)*.28,.96);f.addScaledVector(d,-f.dot(d)),f.lengthSq()<1e-4?ce(d,f):f.normalize(),r.push({pos:u,fwd:f})}return r},getZoneModifier(s){for(const t of Jc)if(Math.abs(s.z-t)<4.5)return{...en,speedMultiplier:1.22,boostRechargeMultiplier:2,surgeDuration:1,zoneLabel:"SLIPSTREAM"};return en},getRadarWireframes(){const s=[],t=[-Be,-32,0,32,Be];for(const e of t){const n=[];for(let i=0;i<=24;i++){const r=i/24*Math.PI*2;n.push(new _(Math.cos(r)*ge,Math.sin(r)*ge,e))}s.push(n)}for(let e=0;e<4;e++){const n=e/4*Math.PI,i=Math.cos(n),r=Math.sin(n),o=[];for(let a=0;a<=12;a++){const l=a/12*Math.PI,c=Math.sin(l)*ge,h=Be+Math.cos(l)*ge;o.push(new _(c*i,c*r,h))}for(let a=0;a<=12;a++){const l=a/12*Math.PI,c=Math.sin(l)*ge,h=-Be-Math.cos(l)*ge;o.push(new _(-c*i,-c*r,h))}o.push(o[0].clone()),s.push(o)}return s},buildVisuals(){const s=new ye,t=_v(ge+.14,Be),e=new ve({vertexShader:hs,fragmentShader:vv,side:Se,uniforms:ds({uRadius:{value:ge},uHalfLen:{value:Be}})}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=[t,e],r=new vn({color:858155,metalness:.9,roughness:.25}),o=new Pe({color:1986158,transparent:!0,opacity:.22});i.push(r,o);for(const d of Jc){const f=new Ie(ge+.08,.14,10,72),m=new St(f,r);m.position.z=d,s.add(m),i.push(f)}const a=new Mi(.04,.04,Be*2,6);a.rotateX(Math.PI*.5),i.push(a);const l=[[1,0],[-1,0],[0,1],[0,-1]];for(const[d,f]of l){const m=new St(a,o);m.position.set(d*(ge+.02),f*(ge+.02),0),s.add(m)}const c=160,h=new Float32Array(c*3);for(let d=0;d<c;d++){const f=Math.random()*Math.PI*2,m=ge*(.2+.72*Math.sqrt(Math.random()));h[d*3]=Math.cos(f)*m,h[d*3+1]=Math.sin(f)*m,h[d*3+2]=(Math.random()*2-1)*(Be+ge*.5)}const u=ps(h,8186111,.34,.34);return s.add(u.points),i.push(u.points.geometry,u.material),{group:s,update(d,f,m){fs(e.uniforms,d,f,m),u.points.rotation.z=d*.03},dispose(){for(const d of i)d.dispose()}}}},Jn=24,vl=9,ee=Jn+vl,Cs=8.2,Mv=`
  uniform float uInnerHalf;
  uniform float uBevelR;
  uniform float uFaceExtent;
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;

  ${us}

  void main() {
    vec3 inwardN = normalize(-vNormalWorld);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    vec3 absN = abs(inwardN);
    vec3 blend = pow(absN, vec3(6.0));
    blend /= max(blend.x + blend.y + blend.z, 0.0001);

    float freq = 0.16;
    float gx = max(gridLine(vWorldPos.y * freq, 1.15), gridLine(vWorldPos.z * freq, 1.15));
    float gy = max(gridLine(vWorldPos.x * freq, 1.15), gridLine(vWorldPos.z * freq, 1.15));
    float gz = max(gridLine(vWorldPos.x * freq, 1.15), gridLine(vWorldPos.y * freq, 1.15));
    float baseGrid = gx * blend.x + gy * blend.y + gz * blend.z;

    float sx = max(gridLine(vWorldPos.y * freq * 2.0, 0.8), gridLine(vWorldPos.z * freq * 2.0, 0.8));
    float sy = max(gridLine(vWorldPos.x * freq * 2.0, 0.8), gridLine(vWorldPos.z * freq * 2.0, 0.8));
    float sz = max(gridLine(vWorldPos.x * freq * 2.0, 0.8), gridLine(vWorldPos.y * freq * 2.0, 0.8));
    float subGrid = (sx * blend.x + sy * blend.y + sz * blend.z) * 0.16;

    vec3 cellCoord = floor(vWorldPos * freq);
    float cellId = hash13(cellCoord);

    vec3 q = max(abs(vWorldPos) - vec3(uInnerHalf), 0.0);
    float onBevel = smoothstep(0.5, 4.5, length(q));

    // Steady dark-slate circular floor inlays on face pads (no blinking floor rings)
    float padMask = 0.0;
    vec3 ap = abs(vWorldPos);
    if (ap.x > uFaceExtent - 3.5) {
      float r = length(vWorldPos.yz);
      padMask = max(padMask, 1.0 - smoothstep(6.2, 8.2, r));
    }
    if (ap.y > uFaceExtent - 3.5) {
      float r = length(vWorldPos.xz);
      padMask = max(padMask, 1.0 - smoothstep(6.2, 8.2, r));
    }
    if (ap.z > uFaceExtent - 3.5) {
      float r = length(vWorldPos.xy);
      padMask = max(padMask, 1.0 - smoothstep(6.2, 8.2, r));
    }

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.42, smoothstep(18.0, 105.0, camDist));

    float elev = clamp((vWorldPos.y / uFaceExtent) * 0.5 + 0.5, 0.0, 1.0);
    vec3 obsidianBase = mix(vec3(0.004, 0.012, 0.018), vec3(0.008, 0.022, 0.030), elev);
    obsidianBase *= (0.85 + 0.3 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.2);
    obsidianBase += vec3(0.0, 0.055, 0.068) * fresnel;

    vec3 steelTealGrid = vec3(0.18, 0.58, 0.60);
    vec3 bevelTint = vec3(0.12, 0.44, 0.56);
    vec3 padSlate = vec3(0.22, 0.48, 0.52);

    vec3 gridContrib = steelTealGrid * clamp(baseGrid + subGrid, 0.0, 1.0) * (0.30 * distFade);
    gridContrib += bevelTint * onBevel * 0.055;
    gridContrib += padSlate * padMask * 0.13;

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = obsidianBase + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`;function Ka(s){const t=Math.abs(s.x)-Jn,e=Math.abs(s.y)-Jn,n=Math.abs(s.z)-Jn,i=Math.max(t,0),r=Math.max(e,0),o=Math.max(n,0),a=Math.hypot(i,r,o),l=Math.min(Math.max(t,e,n),0);return a+l-vl}function su(s,t=new _){const e=Math.abs(s.x)-Jn,n=Math.abs(s.y)-Jn,i=Math.abs(s.z)-Jn;if(Math.max(e,n,i)>0&&(t.set((s.x>=0?1:-1)*Math.max(e,0),(s.y>=0?1:-1)*Math.max(n,0),(s.z>=0?1:-1)*Math.max(i,0)),t.lengthSq()>1e-10))return t.normalize();const r=Math.abs(s.x),o=Math.abs(s.y),a=Math.abs(s.z);return r>=o&&r>=a?t.set(s.x>=0?1:-1,0,0):o>=r&&o>=a?t.set(0,s.y>=0?1:-1,0):t.set(0,0,s.z>=0?1:-1)}function yv(){const s=new Ve(2,2,2,36,36,36),t=s.getAttribute("position"),e=s.getAttribute("normal"),n=new _,i=new _,r=new _;for(let o=0;o<t.count;o++){n.fromBufferAttribute(t,o).normalize();let a=20,l=64;for(let h=0;h<16;h++){const u=.5*(a+l);i.copy(n).multiplyScalar(u),Ka(i)>0?l=u:a=u}const c=.5*(a+l)+.14;i.copy(n).multiplyScalar(c),t.setXYZ(o,i.x,i.y,i.z),su(i,r),e.setXYZ(o,r.x,r.y,r.z)}return t.needsUpdate=!0,e.needsUpdate=!0,s.computeBoundingSphere(),s}const Sv={id:"cube",index:3,name:"HYPERCUBE CHAMBER",shortName:"HYPERCUBE",subtitle:"Quarter-pipe beveled chamber with 6 Overdrive face pads that surge speed & boost recharge",mechanicTag:"FACE OVERDRIVE PADS",accentHex:1096065,accentCss:"#10b981",radarRadius:46,broadphaseRadius:62,signedDistance(s){return Ka(s)},inwardNormal(s,t=new _){return su(s,t).negate()},projectToSurface(s,t=new _){if(t.copy(s),t.lengthSq()<1e-6)return t.set(0,-ee,0);const e=new _;for(let n=0;n<5;n++){const i=Ka(t);if(Math.abs(i)<1e-4)break;this.inwardNormal(t,e),t.addScaledVector(e,i)}return t},clampCameraPosition(s,t,e,n=1.25){return ms(this,s,t,e,n)},getAttractCamera(s){const t=s*.2,e=new _(Math.cos(t)*19,Math.sin(s*.27)*16,Math.sin(t)*19),n=new _(Math.cos(t+1.1)*14,Math.cos(s*.22)*10,Math.sin(t+1.1)*14);return{pos:e,lookAt:n}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4)return[{pos:[14,-8,ee],heading:[-.92,.39,0]},{pos:[ee,-8,-14],heading:[0,.39,.92]},{pos:[-14,-8,-ee],heading:[.92,.39,0]},{pos:[-ee,-8,14],heading:[0,.39,-.92]}].slice(0,t).map(a=>{const l=this.projectToSurface(new _(...a.pos)),c=this.inwardNormal(l),h=new _(...a.heading);return h.addScaledVector(c,-h.dot(c)),h.lengthSq()<1e-4?ce(c,h):h.normalize(),{pos:l,fwd:h}});const e=ee,n=15,i=[[{pos:[n,-n,e],heading:[-1,0,0]},{pos:[-n,-n,e],heading:[0,1,0]},{pos:[-n,n,e],heading:[1,0,0]},{pos:[n,n,e],heading:[0,-1,0]}],[{pos:[e,-n,-n],heading:[0,0,1]},{pos:[e,-n,n],heading:[0,1,0]},{pos:[e,n,n],heading:[0,0,-1]},{pos:[e,n,-n],heading:[0,-1,0]}],[{pos:[-n,-n,-e],heading:[1,0,0]},{pos:[n,-n,-e],heading:[0,1,0]},{pos:[n,n,-e],heading:[-1,0,0]},{pos:[-n,n,-e],heading:[0,-1,0]}],[{pos:[-e,-n,n],heading:[0,0,-1]},{pos:[-e,-n,-n],heading:[0,1,0]},{pos:[-e,n,-n],heading:[0,0,1]},{pos:[-e,n,n],heading:[0,-1,0]}],[{pos:[n,-e,n],heading:[-1,0,0]},{pos:[-n,-e,n],heading:[0,0,-1]},{pos:[-n,-e,-n],heading:[1,0,0]},{pos:[n,-e,-n],heading:[0,0,1]}],[{pos:[n,e,-n],heading:[-1,0,0]},{pos:[-n,e,-n],heading:[0,0,1]},{pos:[-n,e,n],heading:[1,0,0]},{pos:[n,e,n],heading:[0,0,-1]}]],r=[];for(let o=0;o<t;o++){const a=i[o%i.length],l=a[Math.floor(o/i.length)%a.length],c=this.projectToSurface(new _(...l.pos)),h=this.inwardNormal(c),u=new _(...l.heading);u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-4?ce(h,u):u.normalize(),r.push({pos:c,fwd:u})}return r},getZoneModifier(s){const t=Math.abs(s.x),e=Math.abs(s.y),n=Math.abs(s.z);return t>ee-3.5&&Math.hypot(s.y,s.z)<Cs||e>ee-3.5&&Math.hypot(s.x,s.z)<Cs||n>ee-3.5&&Math.hypot(s.x,s.y)<Cs?{...en,speedMultiplier:1.22,boostRechargeMultiplier:2.5,surgeDuration:.8,zoneLabel:"OVERDRIVE PAD"}:en},getRadarWireframes(){const s=[],t=ee-2,e=[new _(-t,t,-t),new _(t,t,-t),new _(t,t,t),new _(-t,t,t),new _(-t,t,-t)],n=[new _(-t,-t,-t),new _(t,-t,-t),new _(t,-t,t),new _(-t,-t,t),new _(-t,-t,-t)];s.push(e,n);for(const[r,o]of[[-t,-t],[t,-t],[t,t],[-t,t]])s.push([new _(r,-t,o),new _(r,t,o)]);const i=Cs;return s.push([new _(-i,-ee,0),new _(0,-ee,-i),new _(i,-ee,0),new _(0,-ee,i),new _(-i,-ee,0)],[new _(-i,ee,0),new _(0,ee,-i),new _(i,ee,0),new _(0,ee,i),new _(-i,ee,0)]),s},buildVisuals(){const s=new ye,t=yv(),e=new ve({vertexShader:hs,fragmentShader:Mv,side:Se,uniforms:ds({uInnerHalf:{value:Jn},uBevelR:{value:vl},uFaceExtent:{value:ee}})}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=[t,e],r=new vn({color:1385778,metalness:.85,roughness:.35});i.push(r);const o=new Ie(Cs,.09,8,48);i.push(o);const a=[{pos:[0,-ee-.02,0],rot:[Math.PI*.5,0,0]},{pos:[0,ee+.02,0],rot:[Math.PI*.5,0,0]},{pos:[ee+.02,0,0],rot:[0,Math.PI*.5,0]},{pos:[-ee-.02,0,0],rot:[0,Math.PI*.5,0]},{pos:[0,0,ee+.02],rot:[0,0,0]},{pos:[0,0,-ee-.02],rot:[0,0,0]}];for(const u of a){const d=new St(o,r);d.position.set(...u.pos),d.rotation.set(...u.rot),s.add(d)}const l=160,c=new Float32Array(l*3);for(let u=0;u<l;u++)c[u*3]=(Math.random()*2-1)*(ee-4),c[u*3+1]=(Math.random()*2-1)*(ee-4),c[u*3+2]=(Math.random()*2-1)*(ee-4);const h=ps(c,3470789,.34,.3);return s.add(h.points),i.push(h.points.geometry,h.material),{group:s,update(u,d,f){fs(e.uniforms,u,d,f),h.points.rotation.y=u*.015},dispose(){for(const u of i)u.dispose()}}}};function Ev(s,t,e,n,i,r,o){const a=i+1,l=r+1,c=o+1,h=(n.x-e.x)/i,u=(n.y-e.y)/r,d=(n.z-e.z)/o,f=(q,K,et)=>(et*l+K)*a+q,m=(q,K,et)=>(et*r+K)*i+q,v=new Float32Array(a*l*c),g=new _;for(let q=0;q<c;q++){const K=e.z+q*d;for(let et=0;et<l;et++){const Ft=e.y+et*u;for(let W=0;W<a;W++)g.set(e.x+W*h,Ft,K),v[f(W,et,q)]=s(g)}}const p=new Int32Array(i*r*o);p.fill(-1);const w=[],S=[],M=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],L=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],C=new Float32Array(8),R=new _,I=new _;for(let q=0;q<o;q++)for(let K=0;K<r;K++)for(let et=0;et<i;et++){let Ft=0;for(let At=0;At<8;At++){const[Pt,Gt,j]=M[At],rt=v[f(et+Pt,K+Gt,q+j)];C[At]=rt,rt<0&&(Ft|=1<<At)}if(Ft===0||Ft===255)continue;let W=0,lt=0,xt=0,it=0;for(let At=0;At<12;At++){const[Pt,Gt]=L[At],j=C[Pt],rt=C[Gt];if(j<0==rt<0)continue;const A=j-rt,wt=Math.abs(A)>1e-8?j/A:.5,[st,_t,ct]=M[Pt],[Nt,ft,T]=M[Gt];W+=st+(Nt-st)*wt,lt+=_t+(ft-_t)*wt,xt+=ct+(T-ct)*wt,it++}if(it===0)continue;R.set(e.x+(et+W/it)*h,e.y+(K+lt/it)*u,e.z+(q+xt/it)*d);for(let At=0;At<3;At++){const Pt=s(R);if(Math.abs(Pt)<1e-4)break;t(R,I);const Gt=Math.max(-1.2,Math.min(1.2,Pt));R.addScaledVector(I,Gt)}t(R,I);const Rt=w.length/3;w.push(R.x,R.y,R.z),S.push(I.x,I.y,I.z),p[m(et,K,q)]=Rt}const b=[],y=new _,P=new _,B=new _,F=new _,z=new _,X=new _,V=new _,J=(q,K,et)=>{y.set(w[q*3],w[q*3+1],w[q*3+2]),P.set(w[K*3],w[K*3+1],w[K*3+2]),B.set(w[et*3],w[et*3+1],w[et*3+2]),F.subVectors(P,y),z.subVectors(B,y),X.crossVectors(F,z),V.set(S[q*3]+S[K*3]+S[et*3],S[q*3+1]+S[K*3+1]+S[et*3+1],S[q*3+2]+S[K*3+2]+S[et*3+2]),X.dot(V)>=0?b.push(q,K,et):b.push(q,et,K)},G=(q,K,et,Ft)=>{q<0||K<0||et<0||Ft<0||(J(q,K,et),J(q,et,Ft))};for(let q=1;q<o;q++)for(let K=1;K<r;K++)for(let et=0;et<i;et++){const Ft=v[f(et,K,q)]<0,W=v[f(et+1,K,q)]<0;Ft!==W&&G(p[m(et,K-1,q-1)],p[m(et,K,q-1)],p[m(et,K,q)],p[m(et,K-1,q)])}for(let q=1;q<o;q++)for(let K=0;K<r;K++)for(let et=1;et<i;et++){const Ft=v[f(et,K,q)]<0,W=v[f(et,K+1,q)]<0;Ft!==W&&G(p[m(et-1,K,q-1)],p[m(et-1,K,q)],p[m(et,K,q)],p[m(et,K,q-1)])}for(let q=0;q<o;q++)for(let K=1;K<r;K++)for(let et=1;et<i;et++){const Ft=v[f(et,K,q)]<0,W=v[f(et,K,q+1)]<0;Ft!==W&&G(p[m(et-1,K-1,q)],p[m(et,K-1,q)],p[m(et,K,q)],p[m(et-1,K,q)])}const ht=new _e;return ht.setAttribute("position",new Jt(w,3)),ht.setAttribute("normal",new Jt(S,3)),ht.setIndex(b),ht.computeBoundingSphere(),ht}function Tr(s,t,e){const n=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-n*n*e*.25}function Qc(s,t,e,n,i,r,o,a){const l=Math.abs(s)-i,c=Math.abs(t-n)-r,h=Math.abs(e)-o,u=Math.max(l,0),d=Math.max(c,0),f=Math.max(h,0);return Math.hypot(u,d,f)+Math.min(Math.max(l,c,h),0)-a}function wr(s,t,e,n,i,r,o,a,l){const c=s-n,h=t-i,u=e-r,d=o-n,f=a-i,m=l-r,v=d*d+f*f+m*m,g=v>1e-8?Math.max(0,Math.min(1,(c*d+h*f+u*m)/v)):0;return Math.hypot(c-d*g,h-f*g,u-m*g)}function mi(s,t,e){const n=Qc(s,t,e,-18,28,3.5,28,6.5),i=Qc(s,t,e,18,22,3.5,22,6.5),r=Math.min(n,i),o=wr(s,t,e,0,-20,0,0,20,0)-9,a=Math.max(Math.abs(s),Math.abs(e)),l=Math.min(Math.abs(s),Math.abs(e)),c=wr(l,t,a,0,-19,28,0,-10,38)-7.5,h=wr(l,t,a,0,-10,38,0,8,36)-7.5,u=wr(l,t,a,0,8,36,0,17,24)-7.5,d=Tr(Tr(c,h,2.5),u,2.5),f=Tr(r,o,4.5);return Tr(f,d,4.2)}function Or(s){return mi(s.x,s.y,s.z)}function $a(s,t=new _){const n=mi(s.x+.02,s.y,s.z)-mi(s.x-.02,s.y,s.z),i=mi(s.x,s.y+.02,s.z)-mi(s.x,s.y-.02,s.z),r=mi(s.x,s.y,s.z+.02)-mi(s.x,s.y,s.z-.02);return t.set(-n,-i,-r),t.lengthSq()<1e-12?t.set(0,1,0):t.normalize()}const bv=`
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;

  ${us}

  void main() {
    vec3 inwardN = normalize(vNormalWorld);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    vec3 absN = abs(inwardN);
    vec3 blend = pow(absN, vec3(6.0));
    blend /= max(blend.x + blend.y + blend.z, 0.0001);

    float freq = 0.16;
    float gx = max(gridLine(vWorldPos.y * freq, 1.15), gridLine(vWorldPos.z * freq, 1.15));
    float gy = max(gridLine(vWorldPos.x * freq, 1.15), gridLine(vWorldPos.z * freq, 1.15));
    float gz = max(gridLine(vWorldPos.x * freq, 1.15), gridLine(vWorldPos.y * freq, 1.15));
    float baseGrid = gx * blend.x + gy * blend.y + gz * blend.z;

    float sx = max(gridLine(vWorldPos.y * freq * 2.0, 0.8), gridLine(vWorldPos.z * freq * 2.0, 0.8));
    float sy = max(gridLine(vWorldPos.x * freq * 2.0, 0.8), gridLine(vWorldPos.z * freq * 2.0, 0.8));
    float sz = max(gridLine(vWorldPos.x * freq * 2.0, 0.8), gridLine(vWorldPos.y * freq * 2.0, 0.8));
    float subGrid = (sx * blend.x + sy * blend.y + sz * blend.z) * 0.16;

    float cellId = hash13(floor(vWorldPos * freq));

    // Restrained cool architectural palette (no blinking yellow floor bands)
    float upperMix = smoothstep(-4.0, 8.0, vWorldPos.y);
    float rho = length(vWorldPos.xz);
    float inShaft = (1.0 - smoothstep(8.5, 13.5, rho)) * (1.0 - smoothstep(10.0, 22.0, abs(vWorldPos.y)));
    float inTunnel = smoothstep(28.0, 33.5, max(abs(vWorldPos.x), abs(vWorldPos.z)))
      + (1.0 - smoothstep(5.0, 9.5, abs(vWorldPos.y))) * smoothstep(12.0, 18.0, rho);
    float zoneConnector = clamp(max(inShaft, inTunnel), 0.0, 1.0);

    vec3 lowerSteel = vec3(0.16, 0.50, 0.70);
    vec3 upperIndigo = vec3(0.32, 0.42, 0.76);
    vec3 connectorSlate = vec3(0.38, 0.54, 0.68);

    vec3 deckAccent = mix(lowerSteel, upperIndigo, upperMix);
    vec3 zoneAccent = mix(deckAccent, connectorSlate, zoneConnector);

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.44, smoothstep(18.0, 110.0, camDist));

    vec3 baseDark = mix(vec3(0.004, 0.010, 0.022), vec3(0.012, 0.010, 0.026), upperMix);
    baseDark *= (0.85 + 0.3 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.2);
    baseDark += zoneAccent * 0.06 * fresnel;

    vec3 gridContrib = zoneAccent * clamp(baseGrid + subGrid, 0.0, 1.0) * (0.31 * distFade);
    gridContrib += connectorSlate * zoneConnector * 0.05;

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = baseDark + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`;let Ko=null;function Tv(){return Ko||(Ko=Ev(Or,$a,new _(-50,-32,-50),new _(50,32,50),68,46,68)),Ko}const wv={id:"nexus",index:5,name:"NEXUS CITADEL",shortName:"NEXUS",subtitle:"Dual-deck fortress linked by 4 speed ramp-tunnels & a central vortex shaft",mechanicTag:"MULTI-DECK RAMPS & SHAFT",accentHex:6333946,accentCss:"#60a5fa",radarRadius:52,broadphaseRadius:68,signedDistance(s){return Or(s)},inwardNormal(s,t=new _){return $a(s,t)},projectToSurface(s,t=new _){t.copy(s);const e=new _;for(let n=0;n<5;n++){const i=Or(t);if(Math.abs(i)<1e-4)break;$a(t,e);const r=Math.max(-4,Math.min(4,i));t.addScaledVector(e,r)}return t},clampCameraPosition(s,t,e,n=1.25){return ms(this,s,t,e,n)},getAttractCamera(s){const t=s*.24,e=Math.sin(s*.35)*18,n=Math.abs(e)<10?5.5:16,i=new _(Math.cos(t)*n,e,Math.sin(t)*n);Or(i)>-2&&(this.projectToSurface(i,i),i.addScaledVector(this.inwardNormal(i),2.5));const r=new _(Math.cos(t+.9)*12,-e*.35,Math.sin(t+.9)*12);return{pos:i,lookAt:r}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4)return[{pos:[18,-28,18],heading:[-1,0,0]},{pos:[-18,-28,18],heading:[0,0,-1]},{pos:[-18,-28,-18],heading:[1,0,0]},{pos:[18,-28,-18],heading:[0,0,1]}].slice(0,t).map(a=>{const l=this.projectToSurface(new _(...a.pos)),c=this.inwardNormal(l),h=new _(...a.heading);return h.addScaledVector(c,-h.dot(c)),h.lengthSq()<1e-4?ce(c,h):h.normalize(),{pos:l,fwd:h}});const e=Math.ceil(t/2),n=t-e,i=[],r=(o,a,l,c,h)=>{for(let u=0;u<o;u++){const d=u/o*Math.PI*2+h,f=this.projectToSurface(new _(Math.cos(d)*l,a,Math.sin(d)*l)),m=this.inwardNormal(f),v=new _(-Math.sin(d)*c,0,Math.cos(d)*c);v.addScaledVector(m,-v.dot(m)),v.lengthSq()<1e-4?ce(m,v):v.normalize(),i.push({pos:f,fwd:v})}};return r(e,-28,24,1,.25),r(n,8,19,-1,.25+Math.PI/Math.max(1,n)),i},getZoneModifier(s){const t=Math.hypot(s.x,s.z);return t<10.5&&s.y>=-26&&s.y<=22?{...en,speedMultiplier:1.2,boostRechargeMultiplier:2,surgeDuration:0,zoneLabel:"VORTEX CONDUIT"}:Math.max(Math.abs(s.x),Math.abs(s.z))>29.5||Math.abs(s.y)<8.5&&t>13?{...en,speedMultiplier:1.24,boostRechargeMultiplier:2,surgeDuration:.5,zoneLabel:"RAMP BOOST"}:en},getRadarWireframes(){const s=[];s.push([new _(-33,-18,-33),new _(33,-18,-33),new _(33,-18,33),new _(-33,-18,33),new _(-33,-18,-33)]);const e=27;s.push([new _(-e,18,-e),new _(e,18,-e),new _(e,18,e),new _(-e,18,e),new _(-e,18,-e)]);for(const i of[-14,0,14]){const r=[];for(let o=0;o<=20;o++){const a=o/20*Math.PI*2;r.push(new _(Math.cos(a)*9,i,Math.sin(a)*9))}s.push(r)}const n=[[0,1],[0,-1],[1,0],[-1,0]];for(const[i,r]of n)s.push([new _(i*28,-19,r*28),new _(i*38,-10,r*38),new _(i*36,8,r*36),new _(i*24,17,r*24)]);return s},buildVisuals(){const s=new ye,t=Tv(),e=new ve({vertexShader:hs,fragmentShader:bv,side:un,uniforms:ds()}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=[e],r=new Ie(9.06,.12,8,48);r.rotateX(Math.PI*.5);const o=new vn({color:1187118,metalness:.88,roughness:.28}),a=new Pe({color:3693690,transparent:!0,opacity:.18});i.push(r,o,a);for(const f of[-8.5,8.5]){const m=new St(r,a);m.position.y=f,s.add(m)}const l=new Ie(7.35,.1,8,36);i.push(l);const c=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]];for(const[f,,m]of c){const v=f!==0?Math.PI*.5:0,g=new St(l,o);g.position.set(f*33,-15,m*33),g.rotation.y=v,s.add(g);const p=new St(l,o);p.position.set(f*29,13,m*29),p.rotation.y=v,s.add(p)}const h=180,u=new Float32Array(h*3);for(let f=0;f<h;f++)if(f<60){const m=Math.random()*Math.PI*2,v=Math.random()*8.2;u[f*3]=Math.cos(m)*v,u[f*3+1]=-26+Math.random()*50,u[f*3+2]=Math.sin(m)*v}else f<120?(u[f*3]=(Math.random()*2-1)*30,u[f*3+1]=-26+Math.random()*14,u[f*3+2]=(Math.random()*2-1)*30):(u[f*3]=(Math.random()*2-1)*24,u[f*3+1]=10+Math.random()*14,u[f*3+2]=(Math.random()*2-1)*24);const d=ps(u,8246268,.34,.3);return s.add(d.points),i.push(d.points.geometry,d.material),{group:s,update(f,m,v){fs(e.uniforms,f,m,v),d.points.rotation.y=f*.02},dispose(){for(const f of i)f.dispose()}}}},Av=`
  uniform float uRadius;
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;

  ${us}

  void main() {
    vec3 dir = normalize(vWorldPos);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 inwardN = -dir;

    float phi = atan(dir.z, dir.x);
    float theta = acos(clamp(dir.y, -1.0, 1.0));

    float sinTheta = max(sin(theta), 0.06);
    float lonFreq = 18.0 / (2.0 * PI);
    float latFreq = 12.0 / PI;

    float lonMask = smoothstep(0.06, 0.24, sinTheta);
    float gLon = gridLine(phi * lonFreq, 1.15) * lonMask;
    float gLat = gridLine(theta * latFreq, 1.15);

    float subLon = gridLine(phi * lonFreq * 2.0, 0.8) * smoothstep(0.18, 0.4, sinTheta) * 0.16;
    float subLat = gridLine(theta * latFreq * 2.0, 0.8) * 0.16;

    float baseGrid = clamp(max(gLon, gLat) + max(subLon, subLat), 0.0, 1.0);

    float cellId = hash13(vec3(floor(phi * lonFreq), floor(theta * latFreq), 1.0));
    float bevel = max(tileEdgeHighlight(phi * lonFreq) * lonMask, tileEdgeHighlight(theta * latFreq));

    // Steady subtle architectural horizon rings (no blinking neon strips)
    float eqRing = 1.0 - smoothstep(0.0, 0.008, abs(dir.y));
    float upperRing = 1.0 - smoothstep(0.0, 0.006, abs(dir.y - 0.68));
    float lowerRing = 1.0 - smoothstep(0.0, 0.006, abs(dir.y + 0.68));

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.44, smoothstep(uRadius * 0.37, uRadius * 1.95, camDist));

    float elev = dir.y * 0.5 + 0.5;
    vec3 obsidianBase = mix(vec3(0.004, 0.009, 0.020), vec3(0.009, 0.019, 0.042), elev);
    obsidianBase *= (0.85 + 0.3 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.4);
    obsidianBase += vec3(0.0, 0.045, 0.095) * fresnel;
    obsidianBase += vec3(0.01, 0.03, 0.06) * bevel * (0.25 + 0.75 * fresnel);

    vec3 slateGrid = vec3(0.08, 0.66, 0.84);
    vec3 ringAccent = vec3(0.18, 0.54, 0.76);
    vec3 gridContrib = slateGrid * baseGrid * (0.31 * distFade);
    gridContrib += ringAccent * (eqRing * 0.14 + (upperRing + lowerRing) * 0.10);

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = obsidianBase + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`,Ln={id:"sphere",index:0,name:"OBSIDIAN SPHERE",shortName:"SPHERE",subtitle:"Classic 360° spherical arena with seamless wrap-around combat",mechanicTag:"360° SPHERICAL ARENA",accentHex:61695,accentCss:"#00f0ff",radarRadius:ie,broadphaseRadius:56,signedDistance(s){return s.length()-ie},inwardNormal(s,t=new _){return s.lengthSq()<1e-8?t.set(0,1,0):t.copy(s).normalize().negate()},projectToSurface(s,t=new _){return s.lengthSq()<1e-8?t.set(0,-ie,0):t.copy(s).setLength(ie)},stepGrounded(s,t,e,n,i,r){return rv(s,t,e,n,i,ie,r)},clampCameraPosition(s,t,e,n=1.3){return s.length()>ie-n?ms(this,s,t,e,n):s.clone()},getAttractCamera(s){const t=s*.22,e=ie*.5,n=ie*.26,i=new _(Math.cos(t)*e,Math.sin(s*.16)*(ie*.28)-ie*.12,Math.sin(t)*e);i.length()>ie-2&&i.setLength(ie-2);const r=new _(Math.cos(t+.9)*n,Math.cos(s*.14)*(ie*.15),Math.sin(t+.9)*n);return{pos:i,lookAt:r}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4){const r=Math.sqrt(.9375),o=[];for(let a=0;a<t;a++){const l=a/4*Math.PI*2,c=new _(Math.cos(l)*r,-.25,Math.sin(l)*r).setLength(ie),h=c.clone().normalize().negate(),u=new _(-Math.sin(l),.22,Math.cos(l));u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-4?ce(h,u):u.normalize(),o.push({pos:c,fwd:u})}return o}const e=Math.PI*(3-Math.sqrt(5)),n=[];for(let i=0;i<t;i++){const o=.78-(i+.5)/t*1.56,a=Math.sqrt(Math.max(.01,1-o*o)),l=i*e,c=new _(Math.cos(l)*a,o,Math.sin(l)*a).setLength(ie),h=c.clone().normalize().negate(),u=i%2===0?.14:-.14,d=new _(-Math.sin(l),u,Math.cos(l));d.addScaledVector(h,-d.dot(h)),d.lengthSq()<1e-4?ce(h,d):d.normalize(),n.push({pos:c,fwd:d})}return n},getZoneModifier(){return en},getRadarWireframes(){const s=[],t=[-.65,0,.65];for(const e of t){const n=Math.sqrt(1-e*e)*ie,i=[];for(let r=0;r<=32;r++){const o=r/32*Math.PI*2;i.push(new _(Math.cos(o)*n,e*ie,Math.sin(o)*n))}s.push(i)}for(let e=0;e<4;e++){const n=e/4*Math.PI,i=[];for(let r=0;r<=32;r++){const o=r/32*Math.PI*2;i.push(new _(Math.cos(o)*Math.cos(n)*ie,Math.sin(o)*ie,Math.cos(o)*Math.sin(n)*ie))}s.push(i)}return s},buildVisuals(){const s=new ye,t=new Si(ie+.14,96,64),e=new ve({vertexShader:hs,fragmentShader:Av,side:Se,uniforms:ds({uRadius:{value:ie}})}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=new vn({color:594722,metalness:.9,roughness:.25}),r=new Pe({color:1985640,transparent:!0,opacity:.22}),o=[],a=[0,ie*.68,-ie*.68];for(const u of a){const d=Math.sqrt(Math.max(1,ie*ie-u*u))+.08,f=new St(new Ie(d,.06,8,96),i);f.rotation.x=Math.PI/2,f.position.y=u,s.add(f),o.push(f);const m=new St(new Ie(d-.07,.03,6,96),r);m.rotation.x=Math.PI/2,m.position.y=u,s.add(m),o.push(m)}const l=160,c=new Float32Array(l*3);for(let u=0;u<l;u++){const d=Math.random(),f=Math.random(),m=d*2*Math.PI,v=Math.acos(2*f-1),g=ie*(.18+.74*Math.cbrt(Math.random()));c[u*3]=g*Math.sin(v)*Math.cos(m),c[u*3+1]=g*Math.cos(v),c[u*3+2]=g*Math.sin(v)*Math.sin(m)}const h=ps(c,6023935,.34,.32);return s.add(h.points),{group:s,update(u,d,f){fs(e.uniforms,u,d,f),h.points.rotation.y=u*.018},dispose(){t.dispose(),e.dispose();for(const u of o)u.geometry.dispose();i.dispose(),r.dispose(),h.points.geometry.dispose(),h.material.dispose()}}}},ue=44,Ce=16,Cv=`
  uniform float uMajorR;
  uniform float uMinorR;
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;

  ${us}

  void main() {
    float rho = length(vWorldPos.xz);
    vec2 majDir = rho > 0.001 ? vWorldPos.xz / rho : vec2(1.0, 0.0);
    vec3 majorPt = vec3(majDir.x * uMajorR, 0.0, majDir.y * uMajorR);
    vec3 tubeVec = vWorldPos - majorPt;
    vec3 inwardN = normalize(-tubeVec);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    float phi = atan(vWorldPos.z, vWorldPos.x);
    float radialOffset = dot(vec2(vWorldPos.x, vWorldPos.z), majDir) - uMajorR;
    float psi = atan(vWorldPos.y, radialOffset);

    float majFreq = 36.0 / (2.0 * PI);
    float minFreq = 16.0 / (2.0 * PI);

    float gMaj = gridLine(phi * majFreq, 1.15);
    float gMin = gridLine(psi * minFreq, 1.15);
    float subMaj = gridLine(phi * majFreq * 2.0, 0.8) * 0.16;
    float subMin = gridLine(psi * minFreq * 2.0, 0.8) * 0.16;

    float baseGrid = clamp(max(gMaj, gMin) + max(subMaj, subMin), 0.0, 1.0);
    float cellId = hash13(vec3(floor(phi * majFreq), floor(psi * minFreq), 3.0));
    float bevel = max(tileEdgeHighlight(phi * majFreq), tileEdgeHighlight(psi * minFreq));

    // Steady subtle dark-indigo inlay along the inner-apex conduit (no blinking floor lines)
    float innerMask = smoothstep(uMajorR - uMinorR * 0.48, uMajorR - uMinorR * 0.90, rho);

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.42, smoothstep(18.0, 110.0, camDist));

    float elev = clamp((vWorldPos.y / uMinorR) * 0.5 + 0.5, 0.0, 1.0);
    vec3 obsidianBase = mix(vec3(0.006, 0.007, 0.022), vec3(0.015, 0.012, 0.038), elev);
    obsidianBase *= (0.85 + 0.3 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.4);
    obsidianBase += vec3(0.035, 0.02, 0.09) * fresnel;
    obsidianBase += vec3(0.02, 0.02, 0.06) * bevel * (0.25 + 0.75 * fresnel);

    vec3 indigoGrid = vec3(0.32, 0.42, 0.78);
    vec3 apexSlate = vec3(0.24, 0.36, 0.68);

    vec3 gridContrib = indigoGrid * baseGrid * (0.31 * distFade);
    gridContrib += apexSlate * innerMask * 0.14;

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = obsidianBase + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`,Rv={id:"torus",index:2,name:"NEON TORUS",shortName:"TORUS",subtitle:"Endless closed-loop ring with a fast inner-apex boost conduit",mechanicTag:"INNER APEX CONDUIT",accentHex:11032055,accentCss:"#a855f7",radarRadius:62,broadphaseRadius:64,signedDistance(s){const t=Math.hypot(s.x,s.z);return Math.hypot(t-ue,s.y)-Ce},inwardNormal(s,t=new _){const e=Math.hypot(s.x,s.z),n=e>1e-6?s.x/e*ue:ue,i=e>1e-6?s.z/e*ue:0;return t.set(n-s.x,-s.y,i-s.z),t.lengthSq()<1e-8?t.set(0,1,0):t.normalize()},projectToSurface(s,t=new _){const e=Math.hypot(s.x,s.z),n=e>1e-6?s.x/e*ue:ue,i=e>1e-6?s.z/e*ue:0,r=s.x-n,o=s.y,a=s.z-i,l=Math.hypot(r,o,a);if(l<1e-6)return t.set(n,-Ce,i);const c=Ce/l;return t.set(n+r*c,o*c,i+a*c)},clampCameraPosition(s,t,e,n=1.25){return ms(this,s,t,e,n)},getAttractCamera(s){const t=s*.24,e=ue+Math.sin(s*.4)*3.5,n=new _(Math.cos(t)*e,Math.cos(s*.35)*3,Math.sin(t)*e),i=t+.45,r=new _(Math.cos(i)*ue,Math.sin(s*.3)*2,Math.sin(i)*ue);return{pos:n,lookAt:r}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4){const i=[],r=-Math.PI*.42,o=ue+Math.cos(r)*Ce,a=Math.sin(r)*Ce;for(let l=0;l<t;l++){const c=l/4*Math.PI*2,h=new _(Math.cos(c)*o,a,Math.sin(c)*o);this.projectToSurface(h,h);const u=this.inwardNormal(h),d=new _(-Math.sin(c),0,Math.cos(c));d.addScaledVector(u,-d.dot(u)),d.lengthSq()<1e-4?ce(u,d):d.normalize(),i.push({pos:h,fwd:d})}return i}const e=[-Math.PI*.48,-Math.PI*.12,Math.PI*.25,Math.PI*.62],n=[];for(let i=0;i<t;i++){const r=i/t*Math.PI*2,o=e[i%e.length],a=ue+Math.cos(o)*Ce,l=Math.sin(o)*Ce,c=new _(Math.cos(r)*a,l,Math.sin(r)*a);this.projectToSurface(c,c);const h=this.inwardNormal(c),u=new _(-Math.sin(r),0,Math.cos(r));u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-4?ce(h,u):u.normalize(),n.push({pos:c,fwd:u})}return n},getZoneModifier(s){return Math.hypot(s.x,s.z)<ue-Ce*.62?{...en,speedMultiplier:1.16,boostRechargeMultiplier:2,surgeDuration:0,zoneLabel:"APEX CONDUIT"}:en},getRadarWireframes(){const s=[],t=[{r:ue+Ce,y:0},{r:ue-Ce,y:0},{r:ue,y:Ce},{r:ue,y:-Ce}];for(const e of t){const n=[];for(let i=0;i<=40;i++){const r=i/40*Math.PI*2;n.push(new _(Math.cos(r)*e.r,e.y,Math.sin(r)*e.r))}s.push(n)}for(let e=0;e<8;e++){const n=e/8*Math.PI*2,i=Math.cos(n),r=Math.sin(n),o=[];for(let a=0;a<=20;a++){const l=a/20*Math.PI*2,c=ue+Math.cos(l)*Ce;o.push(new _(i*c,Math.sin(l)*Ce,r*c))}s.push(o)}return s},buildVisuals(){const s=new ye,t=new Ie(ue,Ce+.14,48,128);t.rotateX(Math.PI*.5);const e=new ve({vertexShader:hs,fragmentShader:Cv,side:Se,uniforms:ds({uMajorR:{value:ue},uMinorR:{value:Ce}})}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=[t,e],r=new vn({color:856866,metalness:.9,roughness:.25}),o=new Pe({color:3030894,transparent:!0,opacity:.16});i.push(r,o);const a=new Ie(Ce+.08,.08,8,40);i.push(a);for(let u=0;u<12;u++){const d=u/12*Math.PI*2,f=new St(a,u%3===0?o:r);f.position.set(Math.cos(d)*ue,0,Math.sin(d)*ue),f.rotation.y=-d,s.add(f)}const l=180,c=new Float32Array(l*3);for(let u=0;u<l;u++){const d=Math.random()*Math.PI*2,f=Math.random()*Math.PI*2,m=Ce*(.15+.72*Math.sqrt(Math.random())),v=ue+Math.cos(f)*m;c[u*3]=Math.cos(d)*v,c[u*3+1]=Math.sin(f)*m,c[u*3+2]=Math.sin(d)*v}const h=ps(c,9741304,.34,.32);return s.add(h.points),i.push(h.points.geometry,h.material),{group:s,update(u,d,f){fs(e.uniforms,u,d,f),h.points.rotation.y=u*.025},dispose(){for(const u of i)u.dispose()}}}},Bn=15.5,_l=1.45,Cn=10,nn=240,Pv=32,$n=Math.PI*2;function pn(s,t=new _){return t.set(Bn*(Math.sin(s)+2*Math.sin(2*s)),Bn*(_l*Math.sin(3*s)),Bn*(Math.cos(s)-2*Math.cos(2*s)))}function yi(s,t=new _){return t.set(Bn*(Math.cos(s)+4*Math.cos(2*s)),Bn*(3*_l*Math.cos(3*s)),Bn*(-Math.sin(s)+4*Math.sin(2*s)))}function Iv(s,t=new _){return t.set(Bn*(-Math.sin(s)-8*Math.sin(2*s)),Bn*(-9*_l*Math.sin(3*s)),Bn*(-Math.cos(s)+8*Math.cos(2*s)))}const Dn=(()=>{const s=[];for(let t=0;t<nn;t++){const e=t/nn*$n;s.push({t:e,pos:pn(e),tangent:yi(e).normalize()})}return s})(),Rs=(()=>{const s=new Float64Array(nn+1);let t=0;for(let e=1;e<=nn;e++){const n=Dn[e-1].pos,i=Dn[e%nn].pos;t+=n.distanceTo(i),s[e]=t}return s})();function th(s){const t=Rs[nn],e=(s%1+1)%1*t;let n=0,i=nn;for(;n+1<i;){const a=n+i>>1;Rs[a]<=e?n=a:i=a}const r=Rs[i]-Rs[n],o=r>1e-8?(e-Rs[n])/r:0;return(n+o)/nn*$n}const eh=new _,$o=new _,nh=new _,jo=new _;function Ar(s,t,e){let n=0,i=1/0;for(let a=0;a<nn;a+=6){const l=s.distanceToSquared(Dn[a].pos);l<i&&(i=l,n=a)}let r=n;for(let a=-6;a<=6;a++){const l=(n+a+nn)%nn,c=s.distanceToSquared(Dn[l].pos);c<i&&(i=c,r=l)}let o=Dn[r].t;for(let a=0;a<4;a++){pn(o,eh),yi(o,$o),Iv(o,nh),jo.subVectors(s,eh);const l=jo.dot($o),c=jo.dot(nh)-$o.lengthSq();if(Math.abs(c)<1e-6)break;const h=Math.max(-.08,Math.min(.08,l/c));o-=h}return pn(o,t),yi(o,e).normalize(),o}const Lv=`
  uniform float uTime;
  uniform float uBeatPulse;
  uniform vec3 uBikePos[4];
  uniform vec3 uBikeFwd[4];
  uniform vec3 uBikeColor[4];
  uniform float uBikeAlive[4];

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;
  varying vec2 vUv;

  ${us}

  void main() {
    vec3 inwardN = normalize(vNormalWorld);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    float loopCoord = vUv.x * 56.0;
    float ringCoord = vUv.y * 14.0;

    float gLoop = gridLine(loopCoord, 1.15);
    float gRing = gridLine(ringCoord, 1.15);
    float subLoop = gridLine(loopCoord * 2.0, 0.8) * 0.16;
    float subRing = gridLine(ringCoord * 2.0, 0.8) * 0.16;
    float baseGrid = clamp(max(gLoop, gRing) + max(subLoop, subRing), 0.0, 1.0);

    float cellId = hash13(vec3(floor(loopCoord), floor(ringCoord), 4.0));
    float bevel = max(tileEdgeHighlight(loopCoord), tileEdgeHighlight(ringCoord));

    // Subtle cool ice-blue directional drift (no bright orange/yellow floor lights)
    float flowWave = smoothstep(0.65, 0.98, sin((loopCoord * 0.45 - uTime * 2.4) * PI)) * 0.06;

    float camDist = length(cameraPosition - vWorldPos);
    float distFade = mix(1.0, 0.42, smoothstep(14.0, 90.0, camDist));

    float elev = clamp((vWorldPos.y / 22.0) * 0.5 + 0.5, 0.0, 1.0);
    vec3 obsidianBase = mix(vec3(0.005, 0.009, 0.020), vec3(0.011, 0.018, 0.036), elev);
    obsidianBase *= (0.85 + 0.3 * cellId);

    float fresnel = pow(1.0 - max(dot(viewDir, inwardN), 0.0), 3.2);
    obsidianBase += vec3(0.015, 0.045, 0.085) * fresnel;
    obsidianBase += vec3(0.01, 0.03, 0.05) * bevel * (0.25 + 0.75 * fresnel);

    vec3 slateBlueGrid = vec3(0.20, 0.50, 0.72);
    vec3 iceFlow = vec3(0.28, 0.62, 0.84);

    vec3 gridContrib = slateBlueGrid * baseGrid * (0.30 * distFade);
    gridContrib += iceFlow * flowWave * distFade;

    vec3 reflectionContrib = bikeReflections(vWorldPos, fresnel);
    vec3 color = obsidianBase + gridContrib + reflectionContrib;

    gl_FragColor = vec4(color, 1.0);
  }
`;function Dv(){const s=nn,t=Pv,e=Cn+.14,n=[],i=[],r=Dn[0].tangent,o=ce(r,new _),a=new _().crossVectors(r,o).normalize();n.push(o.clone()),i.push(a.clone());const l=new fn;for(let B=1;B<=s;B++){const F=Dn[(B-1)%s].tangent,z=Dn[B%s].tangent;l.setFromUnitVectors(F,z);const X=n[B-1].clone().applyQuaternion(l);X.addScaledVector(z,-X.dot(z)).normalize();const V=new _().crossVectors(z,X).normalize();n.push(X),i.push(V)}const c=n[s],h=Math.atan2(c.dot(a),c.dot(o)),u=t+1,d=s+1,f=new Float32Array(d*u*3),m=new Float32Array(d*u*3),v=new Float32Array(d*u*2),g=new _,p=new _;for(let B=0;B<d;B++){const F=B%s,z=Dn[F],X=n[B],V=i[B],J=-h*(B/s),G=Math.cos(J),ht=Math.sin(J),q=X.clone().multiplyScalar(G).addScaledVector(V,ht),K=new _().crossVectors(z.tangent,q).normalize();for(let et=0;et<u;et++){const Ft=et/t,W=Ft*$n,lt=Math.cos(W),xt=Math.sin(W);p.copy(q).multiplyScalar(lt).addScaledVector(K,xt).normalize(),g.copy(z.pos).addScaledVector(p,e);const it=B*u+et;f[it*3]=g.x,f[it*3+1]=g.y,f[it*3+2]=g.z,m[it*3]=-p.x,m[it*3+1]=-p.y,m[it*3+2]=-p.z,v[it*2]=B/s,v[it*2+1]=Ft}}const w=[],S=new _,M=new _,L=new _,C=new _,R=new _,I=new _,b=new _,y=(B,F,z)=>{S.set(f[B*3],f[B*3+1],f[B*3+2]),M.set(f[F*3],f[F*3+1],f[F*3+2]),L.set(f[z*3],f[z*3+1],f[z*3+2]),C.subVectors(M,S),R.subVectors(L,S),I.crossVectors(C,R),b.set(m[B*3]+m[F*3]+m[z*3],m[B*3+1]+m[F*3+1]+m[z*3+1],m[B*3+2]+m[F*3+2]+m[z*3+2]),I.dot(b)>=0?w.push(B,F,z):w.push(B,z,F)};for(let B=0;B<s;B++)for(let F=0;F<t;F++){const z=B*u+F,X=(B+1)*u+F,V=(B+1)*u+(F+1),J=B*u+(F+1);y(z,X,V),y(z,V,J)}const P=new _e;return P.setAttribute("position",new be(f,3)),P.setAttribute("normal",new be(m,3)),P.setAttribute("uv",new be(v,2)),P.setIndex(w),P.computeBoundingSphere(),P}const qn=new _,ui=new _,Nv={id:"trefoil",index:4,name:"TREFOIL COIL",shortName:"TREFOIL",subtitle:"Compact 3D trefoil knot tunnel with directional flux currents",mechanicTag:"DIRECTIONAL FLUX CURRENT",accentHex:3718648,accentCss:"#38bdf8",radarRadius:57,broadphaseRadius:52,signedDistance(s){return Ar(s,qn,ui),s.distanceTo(qn)-Cn},inwardNormal(s,t=new _){return Ar(s,qn,ui),t.subVectors(qn,s),t.lengthSq()<1e-8?ce(ui,t):t.normalize()},projectToSurface(s,t=new _){return Ar(s,qn,ui),t.subVectors(s,qn),t.lengthSq()<1e-8?ce(ui,t):t.normalize(),t.multiplyScalar(Cn).add(qn)},clampCameraPosition(s,t,e,n=1.25){return ms(this,s,t,e,n)},getAttractCamera(s){const t=s*.25%$n,e=pn(t),n=pn(t+.38);return{pos:e,lookAt:n}},getSpawns(s=4){const t=Math.max(1,Math.floor(s));if(t<=4)return[0,.25,.5,.75].slice(0,t).map(i=>{const r=th(i),o=pn(r),a=yi(r).normalize(),l=new _(0,-1,0);l.addScaledVector(a,-l.dot(a)),l.lengthSq()<1e-4?ce(a,l):l.normalize();const c=o.clone().addScaledVector(l,Cn);this.projectToSurface(c,c);const h=this.inwardNormal(c),u=a.clone();return u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-4?ce(h,u):u.normalize(),{pos:c,fwd:u}});const e=[];for(let n=0;n<t;n++){const i=th(n/t),r=pn(i),o=yi(i).normalize(),a=new _(0,-1,0);a.addScaledVector(o,-a.dot(o)),a.lengthSq()<1e-4?ce(o,a):a.normalize();const l=new _().crossVectors(o,a).normalize(),c=n%4*(Math.PI*.5),h=a.clone().multiplyScalar(Math.cos(c)).addScaledVector(l,Math.sin(c)),u=r.clone().addScaledVector(h,Cn);this.projectToSurface(u,u);const d=this.inwardNormal(u),f=o.clone();f.addScaledVector(d,-f.dot(d)),f.lengthSq()<1e-4?ce(d,f):f.normalize(),e.push({pos:u,fwd:f})}return e},getZoneModifier(s,t){return Ar(s,qn,ui),t.dot(ui)>.35?{...en,speedMultiplier:1.2,boostRechargeMultiplier:1.6,surgeDuration:0,zoneLabel:"FLUX CURRENT"}:en},getRadarWireframes(){const s=[],t=[],e=[],n=[];for(let r=0;r<=64;r++){const o=r/64*$n,a=pn(o);t.push(a),e.push(a.clone().add(new _(0,Cn*.8,0))),n.push(a.clone().add(new _(0,-Cn*.8,0)))}return s.push(t,e,n),s},buildVisuals(){const s=new ye,t=Dv(),e=new ve({vertexShader:hs,fragmentShader:Lv,side:un,uniforms:ds()}),n=new St(t,e);n.frustumCulled=!1,s.add(n);const i=[t,e],r=new Ie(Cn+.08,.08,8,36),o=new vn({color:989480,metalness:.9,roughness:.28}),a=new Pe({color:2642546,transparent:!0,opacity:.16});i.push(r,o,a);const l=new _(0,0,1);for(let d=0;d<18;d++){const f=d/18*$n,m=pn(f),v=yi(f).normalize(),g=new St(r,d%3===0?a:o);g.position.copy(m),g.quaternion.setFromUnitVectors(l,v),s.add(g)}const c=160,h=new Float32Array(c*3);for(let d=0;d<c;d++){const f=Math.random()*$n,m=pn(f),v=yi(f).normalize(),g=ce(v,new _),p=new _().crossVectors(v,g).normalize(),w=Math.random()*$n,S=Cn*(.15+.72*Math.sqrt(Math.random()));m.addScaledVector(g,Math.cos(w)*S).addScaledVector(p,Math.sin(w)*S),h[d*3]=m.x,h[d*3+1]=m.y,h[d*3+2]=m.z}const u=ps(h,6805759,.32,.3);return s.add(u.points),i.push(u.points.geometry,u.material),{group:s,update(d,f,m){fs(e.uniforms,d,f,m)},dispose(){for(const d of i)d.dispose()}}}},He=[Ln,xv,Rv,Sv,Nv,wv];function ih(s,t=0){const n=((Math.max(1,Math.floor(s))-1+t)%He.length+He.length)%He.length;return He[n]}function Cr(s){return He.find(t=>t.id===s)??He[0]}class Uv{group=new ye;activeLevel=null;visuals=null;constructor(t=Ln){this.setLevel(t)}setLevel(t){this.activeLevel?.id===t.id&&this.visuals||(this.visuals&&(this.group.remove(this.visuals.group),this.visuals.dispose(),this.visuals=null),this.activeLevel=t,this.visuals=t.buildVisuals(),this.group.add(this.visuals.group))}getLevel(){return this.activeLevel??Ln}update(t,e,n){this.visuals?.update(t,e,n)}dispose(){this.visuals&&(this.group.remove(this.visuals.group),this.visuals.dispose(),this.visuals=null)}}class Fv{root=new ye;bodyPivot=new ye;light;reticle;obsidianArmorMat;darkGlassMat;titaniumMat;tireMat;neonCoreMat;neonEdgeMat;reticleOuterMat;reticleInnerMat;reticleRingGroup=new ye;emitterCore;wheelSpinners=[];basisMatrix=new oe;_right=new _;_up=new _;_fwd=new _;_zAxis=new _(0,0,1);_q=new fn;currentBank=0;currentPitch=0;constructor(t,e){this.root.add(this.bodyPivot);const n=jr(),i=new It(t).lerp(new It(16777215),.32);this.obsidianArmorMat=new ic({color:659482,map:n.panelDetailMap,normalMap:n.carbonNormalMap,normalScale:new tt(.55,.55),roughnessMap:n.carbonRoughnessMap,metalness:.86,roughness:.26,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.75}),this.darkGlassMat=new ic({color:198416,metalness:.94,roughness:.06,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2}),this.titaniumMat=new vn({color:1910840,metalness:.92,roughness:.28,envMapIntensity:1.5}),this.tireMat=new vn({color:395535,bumpMap:n.treadBumpMap,bumpScale:.035,metalness:.32,roughness:.52,envMapIntensity:.9}),this.neonCoreMat=new Pe({color:i}),this.neonEdgeMat=new vn({color:t,emissive:t,emissiveIntensity:2.6,roughness:.2,metalness:.2}),this.buildBodyCowling(),this.buildNeonPipes(),this.buildSideVentsAndTail(),this.buildMegaWheel(1.22),this.buildMegaWheel(-1.18),this.buildCrouchedRider();const r=new Ve(.32,.04,1.55),o=new St(r,this.neonEdgeMat);o.position.set(0,.14,.02),this.bodyPivot.add(o),this.light=new rf(t,e?7.5:3.8,e?16:12,1.75),this.light.position.set(0,1.35,.15),this.root.add(this.light),this.reticle=new ye,this.reticle.visible=!1,this.reticleOuterMat=new Pe({color:t,side:Ke,transparent:!0,opacity:.88,blending:On,depthWrite:!1}),this.reticleInnerMat=new Pe({color:16777215,side:Ke,transparent:!0,opacity:.78,blending:On,depthWrite:!1});const a=new St(new ji(1.75,2.05,40),this.reticleOuterMat),l=new St(new ji(1.15,1.28,32,1,0,Math.PI*1.45),this.reticleOuterMat),c=new St(new ji(.42,.64,28),this.reticleInnerMat);this.reticleRingGroup.add(a,l),this.reticle.add(this.reticleRingGroup,c)}buildBodyCowling(){const t=new Wa;t.moveTo(-1.32,.42),t.lineTo(-.88,.24),t.lineTo(.85,.24),t.quadraticCurveTo(1.52,.34,1.62,.74),t.quadraticCurveTo(1.48,1.12,.88,1.06),t.quadraticCurveTo(.28,.98,-.05,.84),t.quadraticCurveTo(-.42,.82,-.82,1.04),t.quadraticCurveTo(-1.26,1.02,-1.44,.68),t.closePath();const e=new Wr(t,{depth:.38,bevelEnabled:!0,bevelThickness:.14,bevelSize:.09,bevelSegments:4,curveSegments:16});e.rotateY(-Math.PI/2),e.computeBoundingBox();const n=e.boundingBox,i=.5*(n.min.x+n.max.x);e.translate(-i,0,0);const r=new St(e,this.obsidianArmorMat);this.bodyPivot.add(r);const o=new Wa;o.moveTo(.12,.84),o.quadraticCurveTo(.65,1.18,1.32,.96),o.quadraticCurveTo(1.05,.78,.24,.76),o.closePath();const a=new Wr(o,{depth:.34,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:12});a.rotateY(-Math.PI/2),a.computeBoundingBox();const l=a.boundingBox;a.translate(-.5*(l.min.x+l.max.x),0,0);const c=new St(a,this.darkGlassMat);this.bodyPivot.add(c);const h=new Mi(.7,.7,.12,24,1,!0,-.85,2.35);h.rotateZ(Math.PI/2);for(const f of[1.22,-1.18])for(const m of[-1,1]){const v=new St(h,this.obsidianArmorMat);v.position.set(m*.34,.6,f),this.bodyPivot.add(v)}const u=new Mi(.032,.032,.78,10);u.rotateZ(Math.PI/2);const d=new St(u,this.titaniumMat);d.position.set(0,1,.56),this.bodyPivot.add(d)}buildNeonPipes(){for(const n of[-1,1]){const i=new Ur([new _(n*.36,.34,-1.36),new _(n*.4,.52,-.58),new _(n*.41,.54,.18),new _(n*.38,.78,1.02),new _(n*.24,.68,1.58)]),r=new St(new Fs(i,28,.032,8,!1),this.neonEdgeMat);this.bodyPivot.add(r);const o=new Ur([new _(n*.26,.92,.22),new _(n*.28,1.08,.76),new _(n*.2,.96,1.38)]),a=new St(new Fs(o,16,.025,8,!1),this.neonCoreMat);this.bodyPivot.add(a)}const t=new Ur([new _(0,.96,.14),new _(0,1.15,.74),new _(0,.95,1.48),new _(0,.66,1.66)]),e=new St(new Fs(t,20,.028,8,!1),this.neonCoreMat);this.bodyPivot.add(e)}buildSideVentsAndTail(){const t=new Ve(.05,.19,.045);for(const i of[-1,1])for(let r=0;r<3;r++){const o=new St(t,this.neonCoreMat);o.position.set(i*.34,.66,-.34+r*.11),o.rotation.x=.28,this.bodyPivot.add(o)}const e=new Ve(.055,.56,.58);for(const i of[-1,1]){const r=new St(e,this.titaniumMat);r.position.set(i*.24,.92,-1.34),r.rotation.x=-.18,r.rotation.z=-i*.16,this.bodyPivot.add(r)}const n=new St(new Ve(.24,1.18,.22),this.titaniumMat);n.position.set(0,.76,-1.48),this.bodyPivot.add(n),this.emitterCore=new St(new Ve(.11,1.32,.12),this.neonCoreMat),this.emitterCore.position.set(0,.78,-1.58),this.emitterCore.visible=!1,this.bodyPivot.add(this.emitterCore)}buildMegaWheel(t){const e=new ye;e.position.set(0,.58,t);const n=[],i=.6,r=.41,o=.24;n.push(new tt(r,-o*.72)),n.push(new tt(i-.06,-o)),n.push(new tt(i,-o*.52)),n.push(new tt(i+.015,0)),n.push(new tt(i,o*.52)),n.push(new tt(i-.06,o)),n.push(new tt(r,o*.72)),n.push(new tt(r,-o*.72));const a=new Ws(n,32);a.rotateZ(Math.PI/2);const l=new St(a,this.tireMat);e.add(l);const c=new Mi(.41,.41,.34,28,1,!0);c.rotateZ(Math.PI/2);const h=new St(c,this.titaniumMat);e.add(h);const u=new Ie(.42,.036,10,32),d=new Ie(.49,.018,8,32);for(const v of[-1,1]){const g=new St(u,this.neonCoreMat);g.rotation.y=Math.PI/2,g.position.x=v*.19,e.add(g);const p=new St(d,this.neonEdgeMat);p.rotation.y=Math.PI/2,p.position.x=v*.22,e.add(p)}const f=new ye,m=new Ve(.28,.045,.12);for(let v=0;v<6;v++){const g=v/6*Math.PI*2,p=new St(m,this.neonEdgeMat);p.position.set(0,Math.cos(g)*.36,Math.sin(g)*.36),p.rotation.x=-g,f.add(p)}e.add(f),this.wheelSpinners.push(f),this.bodyPivot.add(e)}buildCrouchedRider(){const t=new ye;this.bodyPivot.add(t);const e=new St(new Ns(.21,.48,8,14),this.obsidianArmorMat);e.position.set(0,1.15,-.14),e.rotation.x=1.08,t.add(e);const n=new Si(.14,12,10),i=new Ve(.05,.04,.18);for(const d of[-1,1]){const f=new St(n,this.obsidianArmorMat);f.position.set(d*.23,1.21,.08),t.add(f);const m=new St(i,this.neonEdgeMat);m.position.set(d*.28,1.24,.08),t.add(m);const v=new St(new Ns(.065,.42,6,10),this.obsidianArmorMat);v.position.set(d*.3,1.11,.34),v.rotation.x=1.25,v.rotation.z=d*.22,t.add(v);const g=new St(new Ns(.095,.42,6,10),this.obsidianArmorMat);g.position.set(d*.25,.84,-.24),g.rotation.x=.82,t.add(g)}const r=new St(new Si(.195,18,14),this.obsidianArmorMat);r.scale.set(.92,.98,1.18),r.position.set(0,1.37,.25),t.add(r);const o=new St(new Si(.188,16,12,-Math.PI*.35,Math.PI*.7,.7,.9),this.darkGlassMat);o.rotation.y=Math.PI/2,o.position.set(0,1.37,.29),t.add(o);const a=new St(new Ie(.165,.016,8,20,Math.PI*.75),this.neonCoreMat);a.rotation.x=Math.PI/2+.15,a.rotation.z=-Math.PI*.875,a.position.set(0,1.39,.3),t.add(a);const l=new ye;l.position.set(0,1.28,-.14),l.rotation.x=-.52;const c=new St(new Mi(.24,.24,.045,24),this.titaniumMat);c.rotation.x=Math.PI/2,l.add(c);const h=new St(new Ie(.24,.028,10,28),this.neonCoreMat);l.add(h);const u=new St(new Ie(.12,.016,8,24),this.neonEdgeMat);u.position.z=-.022,l.add(u),t.add(l)}syncTransform(t,e,n,i,r,o,a=In){this.root.position.copy(t),this._fwd.copy(e).normalize(),this._up.copy(n).normalize(),this._right.crossVectors(this._up,this._fwd).normalize(),this._fwd.crossVectors(this._right,this._up).normalize(),this.basisMatrix.makeBasis(this._right,this._up,this._fwd),this.root.quaternion.setFromRotationMatrix(this.basisMatrix);const l=-i*.56,c=Math.max(-.48,Math.min(.48,-r*.44)),h=1-Math.exp(-18*o);this.currentBank+=(l-this.currentBank)*h,this.currentPitch+=(c-this.currentPitch)*h,this.bodyPivot.rotation.z=this.currentBank,this.bodyPivot.rotation.x=this.currentPitch;const u=a*o/.6;for(const d of this.wheelSpinners)d.rotation.x+=u}updateLandingReticle(t,e,n,i=0){if(this.reticle.visible=t,!t||!e||!n)return;this.reticle.position.copy(e).addScaledVector(n,.16),this._q.setFromUnitVectors(this._zAxis,n),this.reticle.quaternion.copy(this._q);const r=1+.12*Math.sin(i*9);this.reticle.scale.setScalar(r),this.reticleRingGroup.rotation.z=i*2.4}setWallActive(t){this.emitterCore.visible=t}setBoostActive(t){this.neonEdgeMat.emissiveIntensity=t?4.2:2.6,this.emitterCore.scale.setScalar(t?1.45:1)}setVisible(t){this.root.visible=t,t||(this.reticle.visible=!1)}dispose(){this.root.traverse(t=>{t instanceof St&&t.geometry.dispose()}),this.reticle.traverse(t=>{t instanceof St&&t.geometry.dispose()}),this.obsidianArmorMat.dispose(),this.darkGlassMat.dispose(),this.titaniumMat.dispose(),this.tireMat.dispose(),this.neonCoreMat.dispose(),this.neonEdgeMat.dispose(),this.reticleOuterMat.dispose(),this.reticleInnerMat.dispose()}}const Jo=.085,Qo=.24,ta=.02,Ps=4,Gi=18,Bv=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ov=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    // vUv.y spans [0..1] up left flank, [1..2] across top plasma cap, [2..3] down right flank
    float h = clamp(min(vUv.y, 3.0 - vUv.y), 0.0, 1.0);
    float onTop = smoothstep(0.98, 1.02, vUv.y) * (1.0 - smoothstep(1.98, 2.02, vUv.y));
    float topCore = clamp(1.0 - abs(vUv.y - 1.5) * 2.0, 0.0, 1.0);

    // Crisp top & bottom plasma rails on flanks
    float topEdge = smoothstep(0.84, 1.0, h);
    float bottomEdge = 1.0 - smoothstep(0.0, 0.16, h);
    float edgeBoost = max(topEdge, bottomEdge);

    // Holographic vertical energy ribs + subtle horizontal scan bands
    float rib = 0.80 + 0.20 * sin(vUv.x * 2.8 - uTime * 9.0);
    float hBand = 0.90 + 0.10 * sin(h * 28.0 + uTime * 4.0);
    float lattice = smoothstep(0.84, 0.98, abs(sin(vUv.x * 1.4))) * 0.30;

    float flankAlpha = mix(0.38, 0.92, clamp(edgeBoost + lattice * 0.45, 0.0, 1.0));
    float topAlpha = mix(0.86, 1.0, topCore);
    float bodyAlpha = mix(flankAlpha, topAlpha, onTop) * uOpacity;

    // Saturated neon body + white-hot core along top rail, top spine, and bottom edges
    vec3 railColor = mix(uColor, vec3(1.0), 0.58);
    vec3 topSpineColor = mix(uColor * 1.1, vec3(1.0), 0.45 + 0.35 * topCore);
    vec3 flankColor = mix(uColor * 0.96 + uColor * lattice * 0.55, railColor, edgeBoost);
    vec3 coreColor = mix(flankColor, topSpineColor, onTop);

    // Streaming energy pulse along the top spine makes extrusion unmistakable when going straight
    float topPulse = 0.88 + 0.16 * sin(vUv.x * 3.4 - uTime * 11.0);
    float energyMod = mix(rib * hBand, topPulse, onTop);

    gl_FragColor = vec4(coreColor * energyMod, bodyAlpha);
  }
`;class zv{mesh;segments=[];positions=new Float32Array(bs*Ps*3);uvs=new Float32Array(bs*Ps*2);indices=new Uint32Array((bs-1)*Gi);geometry;material;sliceCount=0;indexCount=0;activeRibbon=!1;liveSliceIndex=-1;ribbonStartSliceIndex=-1;ribbonStartNeedsSide=!1;hasLiveSegment=!1;totalArcLength=0;lastSampleBase=new _;lastSampleTop=new _;lastSideDir=new _(1,0,0);_tangent=new _;_side=new _;fadeTimer=-1;constructor(t){this.geometry=new _e;const e=new be(this.positions,3);e.setUsage(eo);const n=new be(this.uvs,2);n.setUsage(eo);const i=new be(this.indices,1);i.setUsage(eo),this.geometry.setAttribute("position",e),this.geometry.setAttribute("uv",n),this.geometry.setIndex(i),this.geometry.setDrawRange(0,0),this.material=new ve({vertexShader:Bv,fragmentShader:Ov,side:un,transparent:!0,depthWrite:!1,blending:On,uniforms:{uColor:{value:new It(t)},uOpacity:{value:1},uTime:{value:0}}}),this.mesh=new St(this.geometry,this.material),this.mesh.frustumCulled=!1}isRibbonActive(){return this.activeRibbon}reset(){this.sliceCount=0,this.indexCount=0,this.activeRibbon=!1,this.liveSliceIndex=-1,this.ribbonStartSliceIndex=-1,this.ribbonStartNeedsSide=!1,this.hasLiveSegment=!1,this.totalArcLength=0,this.segments.length=0,this.fadeTimer=-1,this.material.uniforms.uOpacity.value=1,this.mesh.visible=!0,this.geometry.setDrawRange(0,0)}beginRibbon(t,e,n){if(this.activeRibbon||this.sliceCount>=bs-2)return;const i=this.resolveSideDir(t,e,n,this._side);this.lastSideDir.copy(this._side),this.activeRibbon=!0;const r=this.sliceCount++;this.ribbonStartSliceIndex=r,this.ribbonStartNeedsSide=!i,this.writeSlice(r,t,e,this._side,this.totalArcLength),this.lastSampleBase.copy(t),this.lastSampleTop.copy(t).addScaledVector(e,pi),this.liveSliceIndex=this.sliceCount++,this.writeSlice(this.liveSliceIndex,t,e,this._side,this.totalArcLength),this.writeSegmentIndices(this.indexCount,r,this.liveSliceIndex),this.hasLiveSegment=!0,this.geometry.setDrawRange(0,this.indexCount+Gi)}updateLiveTip(t,e,n){if(!this.activeRibbon||!this.hasLiveSegment||this.liveSliceIndex<0)return;this.resolveSideDir(t,e,n,this._side)&&this.lastSideDir.copy(this._side);const i=this.lastSampleBase.distanceTo(t);this.writeSlice(this.liveSliceIndex,t,e,this.lastSideDir,this.totalArcLength+i),this.geometry.setDrawRange(0,this.indexCount+Gi)}appendPoint(t,e,n=0,i){if(!this.activeRibbon){this.beginRibbon(t,e,i);return}this.resolveSideDir(t,e,i,this._side)&&(this.lastSideDir.copy(this._side),this.ribbonStartNeedsSide&&this.ribbonStartSliceIndex>=0&&(this.writeSlice(this.ribbonStartSliceIndex,this.lastSampleBase,e,this._side,this.totalArcLength),this.ribbonStartNeedsSide=!1));const o=this.lastSampleBase.distanceTo(t);if(o>=K0&&this.hasLiveSegment){this.totalArcLength+=o,this.writeSlice(this.liveSliceIndex,t,e,this.lastSideDir,this.totalArcLength);const a=this.lastSampleBase.clone(),l=this.lastSampleTop.clone(),c=t.clone().addScaledVector(e,pi);if(this.segments.push(qc(a,t,l,c,n)),this.indexCount+=Gi,this.lastSampleBase.copy(t),this.lastSampleTop.copy(c),this.ribbonStartNeedsSide=!1,this.sliceCount<bs){const h=this.liveSliceIndex;this.liveSliceIndex=this.sliceCount++,this.writeSlice(this.liveSliceIndex,t,e,this.lastSideDir,this.totalArcLength),this.writeSegmentIndices(this.indexCount,h,this.liveSliceIndex),this.hasLiveSegment=!0}else this.activeRibbon=!1,this.liveSliceIndex=-1,this.hasLiveSegment=!1}else this.hasLiveSegment&&this.writeSlice(this.liveSliceIndex,t,e,this.lastSideDir,this.totalArcLength+o);this.geometry.setDrawRange(0,this.hasLiveSegment?this.indexCount+Gi:this.indexCount)}endRibbon(t,e,n=0,i){if(this.activeRibbon){if(this.hasLiveSegment&&t&&e){const r=this.lastSampleBase.distanceTo(t);if(r>=.15){this.resolveSideDir(t,e,i,this._side)&&this.lastSideDir.copy(this._side),this.totalArcLength+=r,this.writeSlice(this.liveSliceIndex,t,e,this.lastSideDir,this.totalArcLength);const o=t.clone().addScaledVector(e,pi);this.segments.push(qc(this.lastSampleBase.clone(),t,this.lastSampleTop.clone(),o,n)),this.indexCount+=Gi}}this.activeRibbon=!1,this.liveSliceIndex=-1,this.ribbonStartSliceIndex=-1,this.ribbonStartNeedsSide=!1,this.hasLiveSegment=!1,this.geometry.setDrawRange(0,this.indexCount)}}startDerezFade(){this.fadeTimer=0,this.segments.length=0}update(t,e){if(this.material.uniforms.uTime.value=t,this.fadeTimer>=0){this.fadeTimer+=e;const n=Math.max(0,1-this.fadeTimer/.75);this.material.uniforms.uOpacity.value=n,n<=.01&&(this.mesh.visible=!1)}}resolveSideDir(t,e,n,i){return n&&n.lengthSq()>1e-6&&(this._tangent.copy(n).addScaledVector(e,-n.dot(e)),this._tangent.lengthSq()>1e-6)?(this._tangent.normalize(),i.crossVectors(this._tangent,e).normalize(),!0):this.activeRibbon&&(this._tangent.subVectors(t,this.lastSampleBase),this._tangent.addScaledVector(e,-this._tangent.dot(e)),this._tangent.lengthSq()>1e-6)?(this._tangent.normalize(),i.crossVectors(this._tangent,e).normalize(),!0):(i.copy(this.lastSideDir).addScaledVector(e,-this.lastSideDir.dot(e)),i.lengthSq()>1e-6?i.normalize():ce(e,i),!1)}writeSegmentIndices(t,e,n){let i=t;const r=e*Ps,o=n*Ps;for(let l=0;l<3;l++){const c=r+l,h=r+l+1,u=o+l,d=o+l+1;this.indices[i++]=c,this.indices[i++]=h,this.indices[i++]=d,this.indices[i++]=c,this.indices[i++]=d,this.indices[i++]=u}const a=this.geometry.getIndex();a.needsUpdate=!0}writeSlice(t,e,n,i,r){const o=t*Ps,a=e.x+n.x*ta,l=e.y+n.y*ta,c=e.z+n.z*ta,h=e.x+n.x*pi,u=e.y+n.y*pi,d=e.z+n.z*pi,f=i.x*Qo,m=i.y*Qo,v=i.z*Qo,g=i.x*Jo,p=i.y*Jo,w=i.z*Jo;this.positions[o*3]=a-f,this.positions[o*3+1]=l-m,this.positions[o*3+2]=c-v,this.uvs[o*2]=r,this.uvs[o*2+1]=0;const S=o+1;this.positions[S*3]=h-g,this.positions[S*3+1]=u-p,this.positions[S*3+2]=d-w,this.uvs[S*2]=r,this.uvs[S*2+1]=1;const M=o+2;this.positions[M*3]=h+g,this.positions[M*3+1]=u+p,this.positions[M*3+2]=d+w,this.uvs[M*2]=r,this.uvs[M*2+1]=2;const L=o+3;this.positions[L*3]=a+f,this.positions[L*3+1]=l+m,this.positions[L*3+2]=c+v,this.uvs[L*2]=r,this.uvs[L*2+1]=3;const C=this.geometry.getAttribute("position"),R=this.geometry.getAttribute("uv");C.needsUpdate=!0,R.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Rr=220;class kv{group=new ye;rings=[];sparks=[];sparkGeo;sparkMat;sparkPoints;sparkPositions=new Float32Array(Rr*3);sparkColors=new Float32Array(Rr*3);ringGeo=new ji(.65,1,32);_q=new fn;_z=new _(0,0,1);constructor(){this.sparkGeo=new _e,this.sparkGeo.setAttribute("position",new be(this.sparkPositions,3)),this.sparkGeo.setAttribute("color",new be(this.sparkColors,3)),this.sparkGeo.setDrawRange(0,0),this.sparkMat=new ol({size:.72,map:jr().particleGlowMap,vertexColors:!0,transparent:!0,opacity:.95,blending:On,depthWrite:!1}),this.sparkPoints=new Oh(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.group.add(this.sparkPoints)}spawnPulseRing(t,e,n,i=5.5,r=.45){const o=new Pe({color:n,side:Ke,transparent:!0,opacity:.9,blending:On,depthWrite:!1}),a=new St(this.ringGeo,o);a.position.copy(t).addScaledVector(e,.12),this._q.setFromUnitVectors(this._z,e.clone().normalize()),a.quaternion.copy(this._q),a.scale.setScalar(.5),this.group.add(a),this.rings.push({mesh:a,material:o,age:0,lifetime:r,maxScale:i})}spawnSparks(t,e,n,i,r,o=.55){const a=new It(n);for(let l=0;l<i;l++){this.sparks.length>=Rr&&this.sparks.shift();const c=new _((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2).normalize().multiplyScalar(r*(.45+Math.random()*.75)),h=e.clone().multiplyScalar(r*.4).add(c);this.sparks.push({pos:t.clone(),vel:h,color:a.clone(),age:0,lifetime:o*(.7+Math.random()*.5)})}}update(t){for(let r=this.rings.length-1;r>=0;r--){const o=this.rings[r];o.age+=t;const a=o.age/o.lifetime;if(a>=1){this.group.remove(o.mesh),o.material.dispose(),this.rings.splice(r,1);continue}const l=.5+(o.maxScale-.5)*(1-Math.pow(1-a,2.2));o.mesh.scale.setScalar(l),o.material.opacity=(1-a)*.85}for(let r=this.sparks.length-1;r>=0;r--){const o=this.sparks[r];if(o.age+=t,o.age>=o.lifetime){this.sparks.splice(r,1);continue}o.vel.y-=18*t,o.pos.addScaledVector(o.vel,t)}const e=Math.min(this.sparks.length,Rr);for(let r=0;r<e;r++){const o=this.sparks[r],a=1-o.age/o.lifetime;this.sparkPositions[r*3]=o.pos.x,this.sparkPositions[r*3+1]=o.pos.y,this.sparkPositions[r*3+2]=o.pos.z,this.sparkColors[r*3]=o.color.r*a,this.sparkColors[r*3+1]=o.color.g*a,this.sparkColors[r*3+2]=o.color.b*a}const n=this.sparkGeo.getAttribute("position"),i=this.sparkGeo.getAttribute("color");n.needsUpdate=!0,i.needsUpdate=!0,this.sparkGeo.setDrawRange(0,e)}clear(){for(const t of this.rings)this.group.remove(t.mesh),t.material.dispose();this.rings.length=0,this.sparks.length=0,this.sparkGeo.setDrawRange(0,0)}dispose(){this.clear(),this.ringGeo.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose()}}const ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hv=new hl(-1,1,1,-1,0,1);class Vv extends _e{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const Gv=new Vv;class xl{constructor(t){this._mesh=new St(Gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wv extends gs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new xl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class sh extends gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Xv extends gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class qv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wv(ru),this.copyPass.material.blending=Nn,this.clock=new lf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sh!==void 0&&(o instanceof sh?n=!0:o instanceof Xv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yv extends gs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Zv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class rs extends gs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(r,o,{type:Un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new hn(r,o,{type:Un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Zv;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ru;this.copyUniforms=zs.clone(h.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new Pe,this.fsQuad=new xl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}rs.BlurDirectionX=new tt(1,0);rs.BlurDirectionY=new tt(0,1);const Kv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class $v extends gs{constructor(){super();const t=Kv;this.uniforms=zs.clone(t.uniforms),this.material=new Qd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new xl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ch?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jv{renderer;scene;camera;composer;bloomPass;envRT;heroRimLight;heroTarget=new Ee;constructor(t){this.scene=new $l,this.scene.background=new It(132364);const e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;this.camera=new Ze(64,e/n,.25,460),this.renderer=new X0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,n,!1),this.renderer.toneMapping=Ja,this.renderer.toneMappingExposure=1.15,this.envRT=this.buildNeonStudioEnv(),this.scene.environment=this.envRT.texture;const i=new nf(5428991,660264,1.35),r=new ac(11072255,1.6);r.position.set(22,48,18),this.heroRimLight=new ac(8975615,2.2),this.scene.add(i,r,this.heroRimLight,this.heroTarget),this.heroRimLight.target=this.heroTarget,this.composer=new qv(this.renderer);const o=new Yv(this.scene,this.camera);this.bloomPass=new rs(new tt(e,n),.62,.38,.44);const a=new $v;this.composer.addPass(o),this.composer.addPass(this.bloomPass),this.composer.addPass(a)}updateHeroLight(t,e,n){this.heroRimLight.position.copy(t).addScaledVector(e,-12).addScaledVector(n,11),this.heroTarget.position.copy(t).addScaledVector(e,2),this.heroTarget.updateMatrixWorld()}resize(t,e){if(t<=0||e<=0)return;const n=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.resolution.set(t,e)}render(){this.composer.render()}dispose(){this.envRT.dispose(),this.composer.dispose(),this.renderer.dispose()}buildNeonStudioEnv(){const t=new Ya(this.renderer);t.compileEquirectangularShader();const e=new $l;e.background=new It(132626);const n=[],i=new Si(28,32,20),r=new Pe({color:198934,side:Se});e.add(new St(i,r)),n.push(i,r);const o=new Ve(22,.5,2.2),a=new Pe({color:new It(61695).multiplyScalar(3.4)}),l=new Pe({color:new It(3837439).multiplyScalar(2.6)});n.push(o,a,l);for(const v of[-9,0,9]){const g=new St(o,v===0?a:l);g.position.set(0,18,v),e.add(g)}const c=new Ie(22,.45,8,64),h=new Pe({color:new It(51455).multiplyScalar(2.2)}),u=new St(c,h);u.rotation.x=Math.PI/2,e.add(u),n.push(c,h);const d=new Xs(24,10),f=new Pe({color:new It(1457528).multiplyScalar(1.6),side:Ke});for(const v of[-1,1]){const g=new St(d,f);g.position.set(v*20,4,0),g.rotation.y=v*Math.PI/2,e.add(g)}n.push(d,f);const m=t.fromScene(e,.035);for(const v of n)v.dispose();return t.dispose(),m}}class Jv{currentPos=new _(0,-ie+5,14);currentLookAt=new _(0,-ie+2,-10);currentUp=new _(0,1,0);_desiredPos=new _;_desiredLook=new _;_desiredUp=new _;_shakeOffset=new _;_defaultUp=new _(0,1,0);shakeTrauma=0;currentFov=66;snapToCycle(t,e,n,i=Ln){this.computeTargets(t,e,n,0,i),this.currentPos.copy(this._desiredPos),this.currentLookAt.copy(this._desiredLook),this.currentUp.copy(this._desiredUp),this.currentFov=66,this.shakeTrauma=0}addShake(t){this.shakeTrauma=Math.min(1,this.shakeTrauma+t)}updateChase(t,e,n,i,r,o=Ln,a=0){const l=Math.max(0,Math.min(1,a));this.computeTargets(e,n,i,l,o),this.currentPos.lerp(this._desiredPos,1-Math.exp(-14*r)),this.currentLookAt.lerp(this._desiredLook,1-Math.exp(-17*r)),this.currentUp.lerp(this._desiredUp,1-Math.exp(-9.5*r)).normalize();const c=o.clampCameraPosition(this.currentPos,e,i,1.3);this.currentPos.copy(c);const h=66+l*9.5;this.currentFov+=(h-this.currentFov)*(1-Math.exp(-6.5*r)),Math.abs(t.fov-this.currentFov)>.05&&(t.fov=this.currentFov,t.updateProjectionMatrix()),this.shakeTrauma=Math.max(0,this.shakeTrauma-r*2.4);const u=this.shakeTrauma*this.shakeTrauma*.85;this._shakeOffset.set((Math.random()-.5)*u,(Math.random()-.5)*u,(Math.random()-.5)*u),t.position.copy(this.currentPos).add(this._shakeOffset),t.up.copy(this.currentUp),t.lookAt(this.currentLookAt)}updateDerezHold(t,e,n=Ln){const i=n.inwardNormal(this.currentPos);n.signedDistance(this.currentPos)>-6&&this.currentPos.addScaledVector(i,e*4.2);const r=n.clampCameraPosition(this.currentPos,this.currentLookAt,this.currentUp,1.4);this.currentPos.copy(r);const o=68;this.currentFov+=(o-this.currentFov)*(1-Math.exp(-6.5*e)),Math.abs(t.fov-this.currentFov)>.05&&(t.fov=this.currentFov,t.updateProjectionMatrix()),this.shakeTrauma=Math.max(0,this.shakeTrauma-e*2.4);const a=this.shakeTrauma*this.shakeTrauma*.85;this._shakeOffset.set((Math.random()-.5)*a,(Math.random()-.5)*a,(Math.random()-.5)*a),t.position.copy(this.currentPos).add(this._shakeOffset),t.up.copy(this.currentUp),t.lookAt(this.currentLookAt)}updateAttract(t,e,n,i=Ln){const r=i.getAttractCamera(e);this.currentPos.lerp(r.pos,1-Math.exp(-3*n)),this.currentLookAt.lerp(r.lookAt,1-Math.exp(-3*n)),this.currentUp.lerp(r.up??this._defaultUp,1-Math.exp(-3*n)).normalize(),t.fov=68,t.updateProjectionMatrix(),t.position.copy(this.currentPos),t.up.copy(this.currentUp),t.lookAt(this.currentLookAt)}computeTargets(t,e,n,i,r){const o=10.6+i*1.4,a=4.1+i*.3,l=15.5+i*2;this._desiredPos.copy(t).addScaledVector(e,-o).addScaledVector(n,a);const c=r.clampCameraPosition(this._desiredPos,t,n,1.3);this._desiredPos.copy(c),this._desiredLook.copy(t).addScaledVector(e,l).addScaledVector(n,1.5),this._desiredUp.copy(n).normalize()}}class Qv{canvas;touchIndicator;touchKnob;callbacks;activeTouchId=null;touchAnchorX=0;touchAnchorY=0;touchStartTime=0;touchMovedFar=!1;steerSource="pointer";touchSteer=0;pointerSteer=0;wheelSteer=0;keySteer=0;smoothedSteer=0;pointerActive=!1;lastPointerX=null;spectating=!1;keysDown=new Set;constructor(t,e,n,i,r){this.canvas=t,this.touchIndicator=n,this.touchKnob=i,this.callbacks=r,this.bindEvents(e)}getSteer(){return this.smoothedSteer}setSpectating(t){this.spectating!==t&&(this.spectating=t,t&&this.resetSteering())}resetSteering(){this.touchSteer=0,this.pointerSteer=0,this.wheelSteer=0,this.keySteer=0,this.smoothedSteer=0,this.steerSource="pointer",this.activeTouchId=null,this.touchIndicator.classList.add("hidden")}update(t){this.wheelSteer*=Math.exp(-9.5*t),Math.abs(this.wheelSteer)<.005&&(this.wheelSteer=0);const e=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),i=(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD")?1:0)-(e?1:0),r=i===0?22:18;this.keySteer+=(i-this.keySteer)*(1-Math.exp(-r*t)),i===0&&Math.abs(this.keySteer)<.005&&(this.keySteer=0);let o=0;if(this.activeTouchId!==null)o=this.touchSteer;else if(this.steerSource==="keyboard"||i!==0)o=Math.max(-1,Math.min(1,this.keySteer+this.wheelSteer));else if(this.steerSource==="wheel"&&Math.abs(this.wheelSteer)>.01)o=Math.max(-1,Math.min(1,this.wheelSteer));else{const a=this.pointerActive?this.pointerSteer:0;o=Math.max(-1,Math.min(1,a+this.wheelSteer+this.keySteer))}return this.smoothedSteer+=(o-this.smoothedSteer)*(1-Math.exp(-28*t)),this.smoothedSteer}bindEvents(t){t.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.callbacks.onBoost()}),this.canvas.addEventListener("contextmenu",i=>{i.preventDefault()}),this.canvas.addEventListener("pointerdown",i=>{i.pointerType==="touch"?this.activeTouchId===null&&(this.activeTouchId=i.pointerId,this.touchAnchorX=i.clientX,this.touchAnchorY=i.clientY,this.touchStartTime=performance.now(),this.touchMovedFar=!1,this.touchSteer=0,this.canvas.setPointerCapture(i.pointerId),this.spectating||(this.steerSource="touch",this.showTouchIndicator(i.clientX,i.clientY,0))):this.spectating?i.button===0?this.callbacks.onSpectateNext():i.button===2&&(i.preventDefault(),this.callbacks.onSpectatePrev()):(i.button===0||i.button===2)&&(i.button===2&&i.preventDefault(),this.callbacks.onBoost())}),this.canvas.addEventListener("pointermove",i=>{if(i.pointerType==="touch"){if(i.pointerId!==this.activeTouchId)return;const r=i.clientX-this.touchAnchorX,o=i.clientY-this.touchAnchorY;if(r*r+o*o>144&&(this.touchMovedFar=!0),this.spectating)return;const a=48;this.touchSteer=Math.max(-1,Math.min(1,r/a)),this.showTouchIndicator(this.touchAnchorX,this.touchAnchorY,Math.max(-a,Math.min(a,r)))}else{if(this.spectating)return;const r=this.lastPointerX===null||Math.abs(i.clientX-this.lastPointerX)>4;if(this.lastPointerX=i.clientX,this.steerSource==="keyboard"&&!r)return;const o=window.innerWidth||1,a=(i.clientX-o*.5)/(o*.22),l=Math.max(-1,Math.min(1,a)),c=.035;if(Math.abs(l)<=c)this.pointerSteer=0;else{const h=(Math.abs(l)-c)/(1-c);this.pointerSteer=Math.sign(l)*h}this.pointerActive=!0,this.steerSource="pointer"}});const e=i=>{if(i.pointerType!=="touch"||i.pointerId!==this.activeTouchId)return;const r=performance.now()-this.touchStartTime;this.spectating?i.type==="pointerup"&&!this.touchMovedFar&&r<260&&this.callbacks.onSpectateNext():!this.touchMovedFar&&r<190&&this.callbacks.onBoost(),this.activeTouchId=null,this.touchSteer=0,this.steerSource="pointer",this.touchIndicator.classList.add("hidden")};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),this.canvas.addEventListener("pointerleave",i=>{i.pointerType!=="touch"&&(this.pointerActive=!1,this.pointerSteer=0)}),this.canvas.addEventListener("wheel",i=>{i.preventDefault(),Math.abs(i.deltaX)>.5&&(this.steerSource="wheel",this.wheelSteer=Math.max(-1,Math.min(1,this.wheelSteer+i.deltaX*.026)))},{passive:!1});const n=()=>{const i=document.activeElement;return i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement||i instanceof HTMLElement&&i.isContentEditable};window.addEventListener("keydown",i=>{if(n())return;if(i.code==="Tab"&&this.callbacks.onRosterHold){i.preventDefault(),i.repeat||this.callbacks.onRosterHold(!0);return}if(this.spectating){if(i.code==="ArrowLeft"||i.code==="KeyA"||i.code==="BracketLeft"){i.preventDefault(),i.repeat||this.callbacks.onSpectatePrev();return}if(i.code==="ArrowRight"||i.code==="KeyD"||i.code==="BracketRight"){i.preventDefault(),i.repeat||this.callbacks.onSpectateNext();return}if(i.code==="KeyR"||i.code==="KeyN"||i.code==="Enter"){i.preventDefault(),i.repeat||this.callbacks.onForceNextRound();return}if(i.repeat)return;i.code==="KeyP"||i.code==="Escape"?this.callbacks.onPauseToggle():i.code==="KeyM"&&this.callbacks.onMuteToggle();return}if(i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="KeyA"||i.code==="KeyD"){i.preventDefault(),this.keysDown.add(i.code),this.steerSource="keyboard",this.pointerSteer=0;return}i.repeat||(this.keysDown.add(i.code),i.code==="Space"||i.code==="ArrowUp"||i.code==="KeyW"||i.code==="ShiftLeft"||i.code==="ShiftRight"||i.code==="KeyE"?(i.preventDefault(),this.callbacks.onBoost()):i.code==="KeyP"||i.code==="Escape"?this.callbacks.onPauseToggle():i.code==="KeyR"?this.callbacks.onRestart():i.code==="Enter"&&!(document.activeElement instanceof HTMLButtonElement)?this.callbacks.onRestart():i.code==="KeyM"&&this.callbacks.onMuteToggle())}),window.addEventListener("keyup",i=>{this.keysDown.delete(i.code),i.code==="Tab"&&this.callbacks.onRosterHold&&(i.preventDefault(),this.callbacks.onRosterHold(!1))}),window.addEventListener("blur",()=>{this.keysDown.clear(),this.resetSteering(),this.callbacks.onRosterHold?.(!1)})}showTouchIndicator(t,e,n){this.touchIndicator.classList.remove("hidden"),this.touchIndicator.style.left=`${t}px`,this.touchIndicator.style.top=`${e}px`,this.touchKnob.style.transform=`translateX(${n}px)`}}const Bs=[{interceptWeight:1.35,escapeWeight:.9,boostAggression:1.2,flankAngle:0},{interceptWeight:1.1,escapeWeight:1.05,boostAggression:1.1,flankAngle:.32},{interceptWeight:.85,escapeWeight:1.35,boostAggression:.9,flankAngle:-.22}],rh={"ai-orange":Bs[0],"ai-magenta":Bs[1],"ai-yellow":Bs[2]};function t_(s){if(rh[s])return rh[s];let t=0;for(let e=0;e<s.length;e++)t=t*31+s.charCodeAt(e)|0;return Bs[Math.abs(t)%Bs.length]}const e_=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],n_=[-.65,0,.65],i_=8,ea=.16,s_=3,r_=.16,oh=2.85,na=Nc*2.5*(Nc*2.5);class o_{steerState=new Map;decisionTimers=new Map;cachedDecisions=new Map;_tmpVec=new _;_ab=new _;_ap=new _;_closest=new _;reset(){this.steerState.clear(),this.decisionTimers.clear(),this.cachedDecisions.clear()}decide(t,e,n,i,r=Ln){if(!t.alive)return{steer:0,boost:!1};const o=In*Math.max(1,t.speedMultiplier),a=this.collectLocalHazards(t,e,n,r),l=this.collectRivalThreats(t,e,r),c=this.checkImmediateFront(t,o,a,l,r),h=(this.decisionTimers.get(t.id)??0)-i;if(!c&&h>0&&this.cachedDecisions.has(t.id))return this.decisionTimers.set(t.id,h),{steer:this.cachedDecisions.get(t.id).steer,boost:!1};this.decisionTimers.set(t.id,.05+Math.random()*.015);const u=t_(t.id),d=this.computeInterceptTarget(t,e,u,r);let f=0,m=-1/0,v=0;for(const L of e_){const C=this.simulateTrajectory(t,L,o,a,l,r);let R=0;C.safeTime>=.65&&(R=this.measureEscapeSpace(C.endPos,C.endFwd,o,a,l,r));let I=0;if(d&&C.safeTime>=.72){const z=C.endPos.distanceTo(d),X=C.midPos.distanceTo(d),V=Math.min(z,X);I=Math.max(0,(55-V)*.14)*u.interceptWeight}const b=this.steerState.get(t.id)??0,y=(1-Math.abs(L))*1.1,P=-Math.abs(L-b)*.55,F=C.safeTime*22+Math.min(8,C.minDist)*.8+R*u.escapeWeight+I+y+P;F>m&&(m=F,f=L,v=C.safeTime)}const g=this.steerState.get(t.id)??0,p=c||v<.45?.85:.62,w=g+(f-g)*p;this.steerState.set(t.id,w);const S=this.evaluateBoost(t,e,u,f,v,a,l,r),M={steer:w,boost:S};return this.cachedDecisions.set(t.id,M),M}collectLocalHazards(t,e,n,i){const r=i.broadphaseRadius*i.broadphaseRadius,o=[],a=new _;for(const l of e){if(!l.alive)continue;const c=l.segments,h=l.id===t.id;for(let u=0;u<c.length;u++){const d=c[u];h&&n-d.createdAt<eu||d.center.distanceToSquared(t.pos)<=r&&(a.addVectors(d.b0,d.b1).multiplyScalar(.5),o.push({b0:d.b0,b1:d.b1,center:d.center,broadphaseR:oh+Math.sqrt(d.radiusSq)+12,surfaceAlt:Math.abs(i.signedDistance(a))}))}}return o}collectRivalThreats(t,e,n){const i=n.broadphaseRadius*n.broadphaseRadius,r=[];for(const o of e){if(o.id===t.id||!o.alive||o.pos.distanceToSquared(t.pos)>i)continue;const a=In*Math.max(1,o.speedMultiplier),l=Zn(n,o.pos,o.fwd,0,a,Yn,.35),c=Zn(n,l.pos,l.fwd,0,a,Yn,.35);r.push({pos:o.pos,fwd:o.fwd,pred1:l.pos,pred2:c.pos})}return r}checkImmediateFront(t,e,n,i,r){let o=t.pos,a=t.fwd;for(const l of[.16,.14]){const c=Zn(r,o,a,0,e,Yn,l);if(o=c.pos,a=c.fwd,this.pointHitMinDist(o,n,i,r)<=0)return!0}return!1}simulateTrajectory(t,e,n,i,r,o,a=i_){let l=t.pos.clone(),c=t.fwd.clone(),h=l.clone(),u=a*ea,d=12;for(let f=1;f<=a;f++){const m=f<=4?e:0,v=Zn(o,l,c,m,n,Yn,ea);l=v.pos,c=v.fwd,f===4&&(h=l.clone());const g=this.pointHitMinDist(l,i,r,o);if(g<d&&(d=g),g<=0){u=(f-1)*ea;break}}return{safeTime:u,minDist:Math.max(0,d),midPos:h,endPos:l,endFwd:c}}measureEscapeSpace(t,e,n,i,r,o){let a=0;for(const l of n_){let c=t,h=e,u=0;for(let d=0;d<s_;d++){const f=Zn(o,c,h,l,n,Yn,r_);if(c=f.pos,h=f.fwd,this.pointHitMinDist(c,i,r,o)<=0)break;u++}a+=u}return a*1.1}pointHitMinDist(t,e,n,i){let r=12;const o=Math.abs(i.signedDistance(t));for(let a=0;a<n.length;a++){const l=n[a];if(l.pos.distanceToSquared(t)<na||l.pred1.distanceToSquared(t)<na*.85||l.pred2.distanceToSquared(t)<na*.7)return-1}for(let a=0;a<e.length;a++){const l=e[a];if(Math.abs(o-l.surfaceAlt)>pi+1.4||l.center.distanceToSquared(t)>l.broadphaseR*l.broadphaseR)continue;this._ab.subVectors(l.b1,l.b0),this._ap.subVectors(t,l.b0);const h=this._ab.lengthSq(),u=h>1e-6?Math.max(0,Math.min(1,this._ap.dot(this._ab)/h)):0;this._closest.copy(l.b0).addScaledVector(this._ab,u);const d=t.distanceTo(this._closest)-oh;if(d<r&&(r=d,r<=0))return r}return r}computeInterceptTarget(t,e,n,i){let r=null,o=9025;for(const h of e){if(h.id===t.id||!h.alive)continue;const u=h.pos.distanceToSquared(t.pos);u<o&&(o=u,r=h)}if(!r)return null;const a=In*Math.max(1,r.speedMultiplier),l=Math.min(.95,Math.max(.4,Math.sqrt(o)/(a*1.5)));return Zn(i,r.pos,r.fwd,n.flankAngle,a,Yn,l).pos}evaluateBoost(t,e,n,i,r,o,a,l){if(t.boostActive||!t.boostReady)return!1;const c=In*Math.max(1,t.speedMultiplier)*tu,h=this.simulateTrajectory(t,i,c,o,a,l,6);if(h.safeTime<.68)return!1;let u=1/0,d=!1,f=!1;for(const m of e){if(m.id===t.id||!m.alive)continue;this._tmpVec.subVectors(t.pos,m.pos);const v=this._tmpVec.length();if(v<u&&(u=v),v<44){const g=this._tmpVec.clone().divideScalar(Math.max(.001,v)),p=g.dot(m.fwd),S=g.clone().negate().dot(t.fwd);v>=12&&v<42*n.boostAggression&&p>.25&&(d=!0),v<26&&S<.2&&r>=.85&&(f=!0)}}return!!(d||f||n.interceptWeight>=1.1&&u<46&&h.safeTime>=.96)}}class a_{canvas;ctx;basisInv=new oe;_right=new _;_up=new _;_fwd=new _;_tmp=new _;constructor(t){this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("Could not initialize 2D context for radar");this.ctx=e}render(t,e,n,i=Ln){const r=Math.min(window.devicePixelRatio||1,2),o=this.canvas.clientWidth||118,a=Math.round(o*r);(this.canvas.width!==a||this.canvas.height!==a)&&(this.canvas.width=a,this.canvas.height=a);const l=this.ctx,c=this.canvas.width,h=this.canvas.height,u=c*.5,d=h*.5,f=c*.42,m=i.radarRadius;l.clearRect(0,0,c,h),this._up.set(0,1,0);const v=e.clone();v.y=0,v.lengthSq()<.01&&(v.copy(n).negate(),v.y=0),v.lengthSq()<.001?v.set(0,0,-1):v.normalize(),this._fwd.copy(v),this._right.crossVectors(this._up,this._fwd).normalize(),this.basisInv.makeBasis(this._right,this._up,this._fwd).transpose(),l.strokeStyle=i.accentCss,l.globalAlpha=.45,l.lineWidth=Math.max(1,r),l.beginPath(),l.arc(u,d,f,0,Math.PI*2),l.stroke();const g=.28,p=Math.cos(g),w=Math.sin(g),S=C=>{this._tmp.copy(C).applyMatrix4(this.basisInv);const R=this._tmp.x,I=this._tmp.y*p-this._tmp.z*w,b=this._tmp.y*w+this._tmp.z*p;return{x:u+R/m*f,y:d-I/m*f,z:b/m}};l.strokeStyle=i.accentCss,l.globalAlpha=.24,l.lineWidth=Math.max(.8,r*.75);const M=i.getRadarWireframes();for(const C of M)if(!(C.length<2)){l.beginPath();for(let R=0;R<C.length;R++){const I=S(C[R]);R===0?l.moveTo(I.x,I.y):l.lineTo(I.x,I.y)}l.stroke()}l.globalAlpha=1;for(const C of t)if(C.alive){l.strokeStyle=C.cssColor,l.globalAlpha=.56,l.lineWidth=Math.max(1,r*1.1);for(const R of C.trailStrokes){if(R.length<2)continue;l.beginPath();const I=Math.max(1,Math.floor(R.length/42));let b=!1;for(let P=0;P<R.length;P+=I){const B=S(R[P]);b?l.lineTo(B.x,B.y):(l.moveTo(B.x,B.y),b=!0)}const y=S(R[R.length-1]);l.lineTo(y.x,y.y),l.stroke()}}l.globalAlpha=1;const L=t.filter(C=>C.alive).map(C=>({c:C,p:S(C.pos)})).sort((C,R)=>C.p.z-R.p.z);for(const{c:C,p:R}of L){const I=(C.isFocused?4:2.8)*r;l.fillStyle=C.cssColor,l.shadowColor=C.cssColor,l.shadowBlur=8*r,l.beginPath(),l.arc(R.x,R.y,I,0,Math.PI*2),l.fill(),C.isFocused&&(l.strokeStyle="#ffffff",l.lineWidth=1.2*r,l.stroke())}l.shadowBlur=0}}class l_{hudEl;roundEl;levelEl;aliveEl;timeEl;zoneBadgeEl;levelBannerEl;levelBannerEyebrowEl;levelBannerTitleEl;levelBannerSubEl;countdownOverlayEl;countdownValueEl;countdownCaptionEl;steerArcWrapEl;boostHudEl;mobileActionsEl;steerPipEl;boostFillEl;boostValueEl;boostStatusEl;mobileBoostBtn;audioBtn;spectatorDockEl;spectatorStatusEl;spectatorDotEl;spectatorNameEl;spectatorRoleEl;spectatePrevBtn;spectateNextBtn;forceNextRoundBtn;spectatorHintEl;titleOverlay;pauseOverlay;gameOverOverlay;resultEyebrow;resultTitle;resultStats;nextLevelPreviewEl;levelChips;playersBtn;playersCountEl;rosterOverlayEl;rosterMetaEl;rosterListEl;mpBoxEl;mpStatusBadgeEl;nicknameInputEl;joinMpBtn;mpErrorEl;startSoloBtn;pauseEyebrowEl;pauseTitleEl;restartPauseBtn;nextLevelPauseBtn;leaveMpPauseBtn;restartGameOverBtn;leaveMpGameOverBtn;mpIntermissionEl;levelBannerTimer=0;countdownGoTimer=0;lastCountdownText="";mpActive=!1;rosterHeld=!1;rosterPinned=!1;lastPingMs=null;lastHumansCount=0;lastMaxPlayers=J0;constructor(){this.hudEl=document.getElementById("hud"),this.roundEl=document.getElementById("hud-round"),this.levelEl=document.getElementById("hud-level"),this.aliveEl=document.getElementById("hud-alive"),this.timeEl=document.getElementById("hud-time"),this.zoneBadgeEl=document.getElementById("zone-badge"),this.levelBannerEl=document.getElementById("level-banner"),this.levelBannerEyebrowEl=document.getElementById("level-banner-eyebrow"),this.levelBannerTitleEl=document.getElementById("level-banner-title"),this.levelBannerSubEl=document.getElementById("level-banner-sub"),this.countdownOverlayEl=document.getElementById("countdown-overlay"),this.countdownValueEl=document.getElementById("countdown-value"),this.countdownCaptionEl=document.getElementById("countdown-caption"),this.steerArcWrapEl=document.querySelector(".steer-arc-wrap"),this.boostHudEl=document.querySelector(".boost-hud"),this.mobileActionsEl=document.querySelector(".hud-mobile-actions"),this.steerPipEl=document.getElementById("steer-pip"),this.boostFillEl=document.getElementById("boost-bar-fill"),this.boostValueEl=document.getElementById("boost-value"),this.boostStatusEl=document.getElementById("boost-status-badge"),this.mobileBoostBtn=document.getElementById("btn-boost-mobile"),this.audioBtn=document.getElementById("btn-audio"),this.spectatorDockEl=document.getElementById("spectator-dock"),this.spectatorStatusEl=document.getElementById("spectator-status"),this.spectatorDotEl=document.getElementById("spectator-target-dot"),this.spectatorNameEl=document.getElementById("spectator-target-name"),this.spectatorRoleEl=document.getElementById("spectator-target-role"),this.spectatePrevBtn=document.getElementById("btn-spectate-prev"),this.spectateNextBtn=document.getElementById("btn-spectate-next"),this.forceNextRoundBtn=document.getElementById("btn-force-next-round"),this.spectatorHintEl=document.getElementById("spectator-hint"),this.titleOverlay=document.getElementById("overlay-title"),this.pauseOverlay=document.getElementById("overlay-pause"),this.gameOverOverlay=document.getElementById("overlay-gameover"),this.resultEyebrow=document.getElementById("result-eyebrow"),this.resultTitle=document.getElementById("result-title"),this.resultStats=document.getElementById("result-stats"),this.nextLevelPreviewEl=document.getElementById("next-level-preview"),this.levelChips=document.querySelectorAll(".level-chip"),this.playersBtn=document.getElementById("btn-players"),this.playersCountEl=document.getElementById("hud-players-count"),this.rosterOverlayEl=document.getElementById("roster-overlay"),this.rosterMetaEl=document.getElementById("roster-meta"),this.rosterListEl=document.getElementById("roster-list"),this.mpBoxEl=document.getElementById("mp-box"),this.mpStatusBadgeEl=document.getElementById("mp-status-badge"),this.nicknameInputEl=document.getElementById("input-nickname"),this.joinMpBtn=document.getElementById("btn-join-mp"),this.mpErrorEl=document.getElementById("mp-error-msg"),this.startSoloBtn=document.getElementById("btn-start"),this.pauseEyebrowEl=document.getElementById("pause-eyebrow"),this.pauseTitleEl=document.getElementById("pause-title"),this.restartPauseBtn=document.getElementById("btn-restart-pause"),this.nextLevelPauseBtn=document.getElementById("btn-next-level-pause"),this.leaveMpPauseBtn=document.getElementById("btn-leave-mp-pause"),this.restartGameOverBtn=document.getElementById("btn-restart"),this.leaveMpGameOverBtn=document.getElementById("btn-leave-mp-gameover"),this.mpIntermissionEl=document.getElementById("mp-intermission-status")}setScreen(t){this.titleOverlay.classList.toggle("hidden",t!=="title"),this.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.gameOverOverlay.classList.toggle("hidden",t!=="gameover"),this.hudEl.classList.toggle("hidden",t==="title"),(t==="title"||t==="gameover")&&(this.spectatorDockEl.classList.add("hidden"),this.steerArcWrapEl.classList.remove("hidden"),this.boostHudEl.classList.remove("hidden"),this.mobileActionsEl.classList.remove("hidden"),this.levelBannerEl.classList.add("hidden"),this.levelBannerTimer=0,this.countdownOverlayEl.classList.add("hidden"),this.countdownGoTimer=0,this.lastCountdownText="",t==="title"&&(this.rosterHeld=!1,this.rosterPinned=!1,this.syncRosterVisibility()))}setNicknameValue(t){this.nicknameInputEl.value=t}getNicknameValue(){return this.nicknameInputEl.value.trim()}setMultiplayerAvailability(t){if(!t.reachable){this.mpBoxEl.classList.add("hidden"),this.startSoloBtn.textContent="ENTER THE GRID",this.startSoloBtn.className="primary-btn";return}const{health:e,pingMs:n}=t;this.lastPingMs=n,this.mpBoxEl.classList.remove("hidden"),this.startSoloBtn.textContent="PLAY SOLO",this.startSoloBtn.className="secondary-btn",e.full?(this.mpStatusBadgeEl.textContent=`FULL ${e.humans}/${e.maxPlayers} · ${n}ms`,this.mpStatusBadgeEl.classList.add("full"),this.joinMpBtn.disabled=!0,this.joinMpBtn.textContent="ROOM FULL"):(this.mpStatusBadgeEl.textContent=`${e.humans}/${e.maxPlayers} · ${n}ms`,this.mpStatusBadgeEl.classList.remove("full"),this.joinMpBtn.disabled=!1,this.joinMpBtn.textContent="PLAY ONLINE")}setMultiplayerConnecting(t){this.joinMpBtn.disabled=t,this.joinMpBtn.textContent=t?"CONNECTING...":"PLAY ONLINE"}setMultiplayerError(t){t?(this.mpErrorEl.textContent=t,this.mpErrorEl.classList.remove("hidden")):(this.mpErrorEl.textContent="",this.mpErrorEl.classList.add("hidden"))}setMultiplayerActive(t){this.mpActive=t,this.playersBtn.classList.toggle("hidden",!t),this.restartPauseBtn.classList.toggle("hidden",t),this.nextLevelPauseBtn.classList.toggle("hidden",t),this.leaveMpPauseBtn.classList.toggle("hidden",!t),this.restartGameOverBtn.classList.toggle("hidden",t),this.leaveMpGameOverBtn.classList.toggle("hidden",!t),this.mpIntermissionEl.classList.toggle("hidden",!t),t?(this.pauseEyebrowEl.textContent="ONLINE ARENA // LIVE MATCH",this.pauseTitleEl.textContent="MENU"):(this.pauseEyebrowEl.textContent="SIMULATION SUSPENDED",this.pauseTitleEl.textContent="PAUSED",this.rosterHeld=!1,this.rosterPinned=!1,this.syncRosterVisibility())}setLivePing(t){this.lastPingMs=t,this.updateRosterMeta()}setRosterHeld(t){this.mpActive&&(this.rosterHeld=t,this.syncRosterVisibility())}toggleRosterPinned(){this.mpActive&&(this.rosterPinned=!this.rosterPinned,this.syncRosterVisibility())}syncRosterVisibility(){const t=this.mpActive&&(this.rosterHeld||this.rosterPinned);this.rosterOverlayEl.classList.toggle("hidden",!t),this.playersBtn.classList.toggle("active",t)}updateRosterMeta(){const t=this.lastPingMs!==null?` · ${this.lastPingMs}ms`:"";this.rosterMetaEl.textContent=`${this.lastHumansCount}/${this.lastMaxPlayers} HUMANS${t}`}updateRoster(t,e,n,i){this.lastHumansCount=e,this.lastMaxPlayers=n,this.playersCountEl.textContent=`${e}/${n}`,this.updateRosterMeta();const r=document.createDocumentFragment();for(const o of t){const a=document.createElement("div"),l=o.id===i;a.className="roster-row",l&&a.classList.add("is-local"),o.status==="derezzed"&&a.classList.add("is-derezzed");const c=document.createElement("span");c.className="roster-dot",c.style.backgroundColor=o.cssColor,c.style.color=o.cssColor,a.appendChild(c);const h=document.createElement("span");if(h.className="roster-name",h.textContent=o.name,a.appendChild(h),l){const d=document.createElement("span");d.className="roster-tag you",d.textContent="YOU",a.appendChild(d)}else if(o.isBot){const d=document.createElement("span");d.className="roster-tag bot",d.textContent="BOT",a.appendChild(d)}const u=document.createElement("span");u.className=`roster-status ${o.status}`,u.textContent=o.status==="alive"?"ALIVE":o.status==="spectating"?"NEXT RND":"DEREZZED",a.appendChild(u),r.appendChild(a)}this.rosterListEl.replaceChildren(r)}updateIntermissionCountdown(t){const e=Math.max(1,Math.ceil(t));this.mpIntermissionEl.textContent=`NEXT ROUND STARTING IN ${e}s...`}updateCountdown(t){const e=Math.max(1,Math.ceil(t)),n=String(e);this.countdownGoTimer=0,this.countdownOverlayEl.classList.remove("hidden","fading"),this.countdownValueEl.classList.remove("go"),this.countdownCaptionEl.classList.remove("hidden"),this.lastCountdownText!==n&&(this.lastCountdownText=n,this.countdownValueEl.textContent=n,this.countdownValueEl.classList.remove("pop"),this.countdownValueEl.offsetWidth,this.countdownValueEl.classList.add("pop"))}showCountdownGo(){this.lastCountdownText="GO!",this.countdownGoTimer=.65,this.countdownOverlayEl.classList.remove("hidden","fading"),this.countdownValueEl.textContent="GO!",this.countdownValueEl.classList.add("go"),this.countdownValueEl.classList.remove("pop"),this.countdownValueEl.offsetWidth,this.countdownValueEl.classList.add("pop"),this.countdownCaptionEl.classList.add("hidden")}tickCountdownGo(t){this.countdownGoTimer<=0||(this.countdownGoTimer-=t,this.countdownGoTimer<=.28&&this.countdownOverlayEl.classList.add("fading"),this.countdownGoTimer<=0&&(this.countdownGoTimer=0,this.lastCountdownText="",this.countdownOverlayEl.classList.add("hidden"),this.countdownOverlayEl.classList.remove("fading")))}setSelectedLevelChip(t){this.levelChips.forEach(e=>{const n=Number(e.dataset.levelIndex??"-1");e.classList.toggle("selected",n===t)})}showLevelBanner(t,e){this.levelBannerEyebrowEl.textContent=`ROUND ${String(e).padStart(2,"0")} // ${t.mechanicTag}`,this.levelBannerTitleEl.textContent=t.name,this.levelBannerSubEl.textContent=t.subtitle,this.levelBannerEl.style.borderColor=t.accentCss,this.levelBannerTitleEl.style.textShadow=`0 0 18px ${t.accentCss}`,this.levelBannerEl.classList.remove("hidden","fading"),this.levelBannerTimer=3.2}tickLevelBanner(t){this.levelBannerTimer<=0||(this.levelBannerTimer-=t,this.levelBannerTimer<=.65&&this.levelBannerEl.classList.add("fading"),this.levelBannerTimer<=0&&(this.levelBannerTimer=0,this.levelBannerEl.classList.add("hidden"),this.levelBannerEl.classList.remove("fading")))}setNextLevelPreview(t){this.nextLevelPreviewEl.textContent=`NEXT SECTOR: ${t.name} · ${t.mechanicTag}`,this.nextLevelPreviewEl.style.color=t.accentCss}updateGameplay(t){this.roundEl.textContent=String(t.round).padStart(2,"0"),this.levelEl.textContent=t.levelShortName,this.levelEl.style.color=t.levelAccentCss,this.aliveEl.textContent=`${t.aliveCount}/${t.totalCount}`,this.timeEl.textContent=t.elapsed.toFixed(1).padStart(4,"0"),t.zoneLabel?(this.zoneBadgeEl.textContent=t.zoneLabel,this.zoneBadgeEl.classList.remove("hidden")):this.zoneBadgeEl.classList.add("hidden");const e=90+t.steer*70,n=(t.steer+1)*.5,i=(1-n)*(1-n)*20+2*(1-n)*n*2+n*n*20;this.steerPipEl.setAttribute("cx",e.toFixed(1)),this.steerPipEl.setAttribute("cy",i.toFixed(1));const r=t.boostLockRemaining>0,o=!r&&!t.boostActive&&t.boostCharge>=1;if(r){const a=Math.max(0,Math.min(100,(1-t.boostLockRemaining/qe)*100));this.boostFillEl.style.width=`${a.toFixed(1)}%`,this.boostValueEl.textContent=`${t.boostLockRemaining.toFixed(1)}s`,this.boostStatusEl.textContent="LOCKED"}else if(t.boostActive){const a=Math.max(0,Math.min(100,t.boostRemaining/dl*100));this.boostFillEl.style.width=`${a.toFixed(1)}%`,this.boostValueEl.textContent=`${t.boostRemaining.toFixed(1)}s`,this.boostStatusEl.textContent="BOOSTING"}else if(o)this.boostFillEl.style.width="100%",this.boostValueEl.textContent="READY",this.boostStatusEl.textContent="READY";else{const a=Math.max(0,Math.min(100,t.boostCharge*100)),l=Math.max(0,(1-t.boostCharge)*fl);this.boostFillEl.style.width=`${a.toFixed(1)}%`,this.boostValueEl.textContent=`${l.toFixed(1)}s`,this.boostStatusEl.textContent="RECHARGING"}this.boostFillEl.classList.toggle("locked",r),this.boostFillEl.classList.toggle("boosting",!r&&t.boostActive),this.boostFillEl.classList.toggle("ready",o),this.boostFillEl.classList.toggle("recharging",!r&&!t.boostActive&&!o),this.boostStatusEl.classList.toggle("locked",r),this.boostStatusEl.classList.toggle("boosting",!r&&t.boostActive),this.boostStatusEl.classList.toggle("ready",o),this.mobileBoostBtn.classList.toggle("locked",r),this.mobileBoostBtn.classList.toggle("boosting",!r&&t.boostActive),this.mobileBoostBtn.classList.toggle("ready",o),this.mobileBoostBtn.classList.toggle("recharging",!r&&!t.boostActive&&!o)}updateSpectator(t){if(this.spectatorDockEl.classList.toggle("hidden",!t.active),this.steerArcWrapEl.classList.toggle("hidden",t.active),this.boostHudEl.classList.toggle("hidden",t.active),this.mobileActionsEl.classList.toggle("hidden",t.active),!t.active)return;if(t.isHoldingDerez||!t.targetName)this.spectatorStatusEl.textContent=t.isJoiningNextRound?"JOINING NEXT ROUND · ACQUIRING FEED...":"DEREZZED · ACQUIRING FEED...";else{const r=`SPECTATING ${t.index+1}/${t.total}`;t.isJoiningNextRound?this.spectatorStatusEl.textContent=`${r} · JOINING NEXT ROUND`:this.spectatorStatusEl.textContent=!t.canForceNextRound&&t.aliveHumansCount>0?`${r} · HUMANS ACTIVE`:r}const e=t.targetColor??"#00f0ff";this.spectatorDotEl.style.backgroundColor=e,this.spectatorDotEl.style.color=e,this.spectatorNameEl.textContent=t.targetName??"---",t.targetControlType==="local"||t.targetControlType==="remote"?(this.spectatorRoleEl.textContent="PLAYER",this.spectatorRoleEl.classList.add("human"),this.spectatorRoleEl.classList.remove("ai")):t.targetControlType==="ai"?(this.spectatorRoleEl.textContent="AI",this.spectatorRoleEl.classList.add("ai"),this.spectatorRoleEl.classList.remove("human")):(this.spectatorRoleEl.textContent="---",this.spectatorRoleEl.classList.remove("ai","human"));const n=t.total>1;this.spectatePrevBtn.disabled=!n,this.spectateNextBtn.disabled=!n,this.forceNextRoundBtn.classList.toggle("hidden",!t.canForceNextRound),window.matchMedia("(pointer: coarse)").matches||window.innerWidth<=600?t.canForceNextRound?this.spectatorHintEl.textContent=n?"TAP ARENA OR ARROWS TO SWITCH":"ONLY AI REMAINING":this.spectatorHintEl.textContent=n?"TAP ARENA OR ARROWS TO SWITCH · WAITING FOR ROUND END":"WAITING FOR ROUND END":t.canForceNextRound?this.spectatorHintEl.textContent=n?"←/→ OR CLICK TO CYCLE · R / ENTER NEXT ROUND":"ONLY AI REMAINING · R / ENTER NEXT ROUND":this.spectatorHintEl.textContent=n?"←/→ OR CLICK TO CYCLE · WAITING FOR ROUND END":"WAITING FOR ROUND END"}setRoundResult(t){if(t.localParticipated===!1){this.resultEyebrow.textContent=`ROUND ${t.round} COMPLETE · JOINING NEXT`,this.resultEyebrow.classList.remove("victory","defeat"),this.resultTitle.textContent=t.winnerName?`${t.winnerName} WINS THE GRID`:"NO SURVIVORS",this.resultStats.textContent=`Round ${t.roundDuration.toFixed(1)}s · ${t.totalParticipants} Riders`;return}if(t.localWon)this.resultEyebrow.textContent=`ROUND ${t.round} CLEARED`,this.resultEyebrow.classList.add("victory"),this.resultEyebrow.classList.remove("defeat"),this.resultTitle.textContent="VICTORY ON THE GRID",this.resultStats.textContent=`Survival ${t.localSurvivalTime.toFixed(1)}s · Boosts ${t.localBoostsUsed}`;else if(t.winnerName){const e=t.localPlacement?` (#${t.localPlacement}/${t.totalParticipants})`:"";this.resultEyebrow.textContent=`ROUND ${t.round} // DEREZZED${e}`,this.resultEyebrow.classList.remove("victory"),this.resultEyebrow.classList.add("defeat"),this.resultTitle.textContent=`${t.winnerName} WINS THE GRID`,this.resultStats.textContent=`Your Survival ${t.localSurvivalTime.toFixed(1)}s · Round ${t.roundDuration.toFixed(1)}s · Boosts ${t.localBoostsUsed}`}else this.resultEyebrow.textContent=`ROUND ${t.round} // MUTUAL DEREZ`,this.resultEyebrow.classList.remove("victory"),this.resultEyebrow.classList.add("defeat"),this.resultTitle.textContent="NO SURVIVORS",this.resultStats.textContent=`Your Survival ${t.localSurvivalTime.toFixed(1)}s · Round ${t.roundDuration.toFixed(1)}s · Boosts ${t.localBoostsUsed}`}setMuted(t){this.audioBtn.classList.toggle("muted",t)}}const c_=136,wn=60/c_/4,h_=25,u_=.12,d_=[73.42,58.27,65.41,55],f_=[[293.66,349.23,440,523.25,587.33,659.25,587.33,440],[233.08,293.66,349.23,466.16,587.33,466.16,349.23,293.66],[261.63,329.63,392,523.25,587.33,523.25,392,329.63],[220,261.63,329.63,440,493.88,392,329.63,293.66]];class p_{ctx=null;compressor=null;masterGain=null;musicGain=null;musicFilter=null;arpDelayIn=null;engineOsc=null;engineSubOsc=null;engineGain=null;noiseBuffer=null;schedulerTimer=null;nextStepTime=0;currentStep=0;lastKickTime=-10;muted=!1;musicMode="title";isBoosting=!1;unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=12,n.ratio.value=4,n.attack.value=.004,n.release.value=.16;const i=e.createGain();i.gain.value=this.muted?0:.88,n.connect(i),i.connect(e.destination);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=this.musicMode==="playing"?14e3:540,r.Q.value=.85;const o=e.createGain();o.gain.value=this.musicMode==="playing"?.52:.32,r.connect(o),o.connect(n);const a=e.createDelay(1);a.delayTime.value=wn*3;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=2800;const c=e.createGain();c.gain.value=.34;const h=e.createGain();h.gain.value=.28;const u=e.createGain();u.gain.value=1,u.connect(a),a.connect(l),l.connect(c),c.connect(a),l.connect(h),h.connect(r);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=280;const f=e.createGain();f.gain.value=0,d.connect(f),f.connect(n);const m=e.createOscillator();m.type="sawtooth",m.frequency.value=82,m.connect(d),m.start();const v=e.createOscillator();v.type="triangle",v.frequency.value=41,v.connect(d),v.start(),this.compressor=n,this.masterGain=i,this.musicGain=o,this.musicFilter=r,this.arpDelayIn=u,this.engineOsc=m,this.engineSubOsc=v,this.engineGain=f,this.noiseBuffer=this.createNoiseBuffer(e),this.nextStepTime=e.currentTime+.04,this.currentStep=0,this.schedulerTimer=window.setInterval(()=>this.scheduleSteps(),h_)}catch{this.ctx=null}}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.88,this.ctx.currentTime,.04),this.muted}setMusicMode(t,e){if(this.musicMode=t,this.isBoosting=e,!this.ctx||!this.musicFilter||!this.musicGain)return;const n=this.ctx.currentTime;if(t==="playing"){const i=e?15500:13800;this.musicFilter.frequency.setTargetAtTime(i,n,.12),this.musicGain.gain.setTargetAtTime(e?.58:.52,n,.1)}else this.musicFilter.frequency.setTargetAtTime(520,n,.18),this.musicGain.gain.setTargetAtTime(.32,n,.18)}getBeatPulse(){if(!this.ctx||this.muted)return 0;const t=this.ctx.currentTime-this.lastKickTime;return t<0||t>.45?0:Math.exp(-t*7.5)}updateEngine(t,e,n){if(!this.ctx||!this.engineGain||!this.engineOsc||!this.engineSubOsc)return;const i=this.ctx.currentTime,r=t&&!this.muted?e?.052:.038:0;this.engineGain.gain.setTargetAtTime(r,i,.06);const o=(e?124:80)+n*22;this.engineOsc.frequency.setTargetAtTime(o,i,.08),this.engineSubOsc.frequency.setTargetAtTime(o*.5,i,.08)}playBoost(){if(this.muted||!this.ctx||!this.compressor)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(160,t),e.frequency.exponentialRampToValueAtTime(560,t+.24),n.type="triangle",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(920,t+.22),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.32),e.connect(i),n.connect(i),i.connect(this.compressor),e.start(t),n.start(t),e.stop(t+.34),n.stop(t+.34)}playBoostUnavailable(){if(this.muted||!this.ctx||!this.compressor)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(115,t),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.055),e.connect(n),n.connect(this.compressor),e.start(t),e.stop(t+.06)}playCountdownBeep(t){if(this.muted||!this.ctx||!this.compressor)return;const e=this.ctx.currentTime;if(t)for(const n of[660,880]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(n,e),r.gain.setValueAtTime(.14,e),r.gain.exponentialRampToValueAtTime(.001,e+.26),i.connect(r),r.connect(this.compressor),i.start(e),i.stop(e+.28)}else{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(440,e),i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),n.connect(i),i.connect(this.compressor),n.start(e),n.stop(e+.12)}}playDerez(){if(this.muted||!this.ctx||!this.compressor)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();if(e.type="sawtooth",e.frequency.setValueAtTime(460,t),e.frequency.exponentialRampToValueAtTime(44,t+.48),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(this.compressor),e.start(t),e.stop(t+.52),this.noiseBuffer){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(2200,t),r.frequency.exponentialRampToValueAtTime(280,t+.42);const o=this.ctx.createGain();o.gain.setValueAtTime(.22,t),o.gain.exponentialRampToValueAtTime(.001,t+.44),i.connect(r),r.connect(o),o.connect(this.compressor),i.start(t),i.stop(t+.45)}}playSpectateSwitch(){if(this.muted||!this.ctx||!this.compressor)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(520,t),e.frequency.exponentialRampToValueAtTime(780,t+.065),n.gain.setValueAtTime(.08,t),n.gain.exponentialRampToValueAtTime(.001,t+.07),e.connect(n),n.connect(this.compressor),e.start(t),e.stop(t+.075)}playVictory(){if(this.muted||!this.ctx||!this.compressor)return;const t=this.ctx.currentTime;[293.66,440,587.33,880].forEach((n,i)=>{if(!this.ctx||!this.compressor)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t+i*.075),o.gain.setValueAtTime(.14,t+i*.075),o.gain.exponentialRampToValueAtTime(.001,t+i*.075+.42),r.connect(o),o.connect(this.compressor),r.start(t+i*.075),r.stop(t+i*.075+.44)})}dispose(){this.schedulerTimer!==null&&(clearInterval(this.schedulerTimer),this.schedulerTimer=null),this.ctx&&(this.ctx.close(),this.ctx=null)}scheduleSteps(){if(!(!this.ctx||this.ctx.state!=="running"))for(this.nextStepTime<this.ctx.currentTime-.25&&(this.nextStepTime=this.ctx.currentTime+.02);this.nextStepTime<this.ctx.currentTime+u_;)this.triggerStep(this.currentStep,this.nextStepTime),this.nextStepTime+=wn,this.currentStep=(this.currentStep+1)%64}triggerStep(t,e){if(!this.ctx||!this.musicFilter)return;const n=Math.floor(t/16),i=t%16;(i%4===0||t===62)&&(this.triggerKick(e,i%4===0?1:.72),this.lastKickTime=e),(i===4||i===12)&&this.triggerSnare(e,this.musicMode==="playing"?.36:.18);const r=i%4===2,o=r?.16:i%2===1?.07:.1;(this.musicMode==="playing"||i%2===0)&&this.triggerHiHat(e,r,o);let a=d_[n];n===3&&i>=8&&(a=49);const l=i%4===2?a*2:a,c=i%4===0?.14:.26;if((!this.isBoosting||i%2===0)&&this.triggerBass(e,l,c),this.musicMode==="playing"){const h=f_[n],u=(i+n*2)%h.length;if(!(i===0||i===8)){const f=h[u]*(this.isBoosting?1.25:1);this.triggerArp(e,f)}}}triggerKick(t,e){if(!this.ctx||!this.musicFilter)return;const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(155,t),n.frequency.exponentialRampToValueAtTime(42,t+.11),i.gain.setValueAtTime(.56*e,t),i.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(i),i.connect(this.musicFilter),n.start(t),n.stop(t+.18)}triggerSnare(t,e){if(!this.ctx||!this.musicFilter||!this.noiseBuffer)return;const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1950,t),i.Q.value=.7;const r=this.ctx.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(i),i.connect(r),r.connect(this.musicFilter),n.start(t),n.stop(t+.14);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(210,t),o.frequency.exponentialRampToValueAtTime(92,t+.07),a.gain.setValueAtTime(e*.55,t),a.gain.exponentialRampToValueAtTime(.001,t+.08),o.connect(a),a.connect(this.musicFilter),o.start(t),o.stop(t+.09)}triggerHiHat(t,e,n){if(!this.ctx||!this.musicFilter||!this.noiseBuffer)return;const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(e?6800:8800,t);const o=this.ctx.createGain(),a=e?.095:.035;o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(.001,t+a),i.connect(r),r.connect(o),o.connect(this.musicFilter),i.start(t),i.stop(t+a+.01)}triggerBass(t,e,n){if(!this.ctx||!this.musicFilter)return;const i=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();i.type="sawtooth",r.type="sawtooth",i.frequency.setValueAtTime(e,t),r.frequency.setValueAtTime(e*1.006,t),o.type="lowpass",o.frequency.setValueAtTime(920,t),o.frequency.exponentialRampToValueAtTime(220,t+wn*.9),o.Q.value=3.2,a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(.001,t+wn*.92),i.connect(o),r.connect(o),o.connect(a),a.connect(this.musicFilter),i.start(t),r.start(t),i.stop(t+wn),r.stop(t+wn)}triggerArp(t,e){if(!this.ctx||!this.musicFilter||!this.arpDelayIn)return;const n=this.ctx.createOscillator(),i=this.ctx.createBiquadFilter(),r=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(e,t),i.type="lowpass",i.frequency.setValueAtTime(3400,t),i.frequency.exponentialRampToValueAtTime(850,t+wn*.85),r.gain.setValueAtTime(.095,t),r.gain.exponentialRampToValueAtTime(.001,t+wn*.88),n.connect(i),i.connect(r),r.connect(this.musicFilter),r.connect(this.arpDelayIn),n.start(t),n.stop(t+wn*.95)}createNoiseBuffer(t){const e=Math.floor(t.sampleRate*.5),n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}}function zr(s){return s==="local"||s==="remote"}class m_{policy;round=1;roundElapsed=0;roundEndDelay=-1;roundWinnerId=null;localPlayerId=null;totalParticipants=0;eliminatedCount=0;statsById=new Map;constructor(t={}){this.policy={roundEndDelaySec:t.roundEndDelaySec??q0,canClientForceNextRound:t.canClientForceNextRound??!0}}setPolicy(t){this.policy={...this.policy,...t}}startRound(t,e,n){this.round=t,this.roundElapsed=0,this.roundEndDelay=-1,this.roundWinnerId=null,this.localPlayerId=n,this.totalParticipants=e.length,this.eliminatedCount=0,this.statsById.clear();for(const i of e)this.statsById.set(i.id,{survivalTime:0,boostsUsed:0,placement:null,eliminatedById:null})}recordElimination(t,e,n){const i=this.statsById.get(t);if(i&&i.placement!==null)return;const r=Math.max(1,this.totalParticipants-this.eliminatedCount);this.eliminatedCount+=1,this.statsById.set(t,{survivalTime:this.roundElapsed,boostsUsed:n,placement:r,eliminatedById:e})}getRound(){return this.round}getElapsed(){return this.roundElapsed}getAliveHumansCount(t){let e=0;for(const n of t)n.alive&&zr(n.controlType)&&(e+=1);return e}getAliveAiCount(t){let e=0;for(const n of t)n.alive&&n.controlType==="ai"&&(e+=1);return e}isOnlyAiRemaining(t){return this.getAliveHumansCount(t)===0&&this.getAliveAiCount(t)>0}isEnding(){return this.roundEndDelay>=0}canForceNextRound(t){return!this.isEnding()&&this.policy.canClientForceNextRound&&this.isOnlyAiRemaining(t)}step(t,e,n){this.roundElapsed+=t;const i=e.filter(l=>l.alive);let r=!1,o=null;if(i.length<=1&&this.roundEndDelay<0&&(this.roundEndDelay=this.policy.roundEndDelaySec,r=!0,o=i[0]??null,this.roundWinnerId=o?.id??null,o)){const l=this.statsById.get(o.id);this.statsById.set(o.id,{survivalTime:this.roundElapsed,boostsUsed:l?.boostsUsed??0,placement:1,eliminatedById:null})}let a=null;if(this.roundEndDelay>=0&&(this.roundEndDelay-=t,this.roundEndDelay<=0)){const l=i[0]??(this.roundWinnerId!==null?e.find(g=>g.id===this.roundWinnerId)??null:null),c=this.localPlayerId!==null?e.find(g=>g.id===this.localPlayerId)??null:null,h=this.localPlayerId!==null?this.statsById.get(this.localPlayerId):void 0,u=!!c?.alive,d=!!(this.localPlayerId!==null&&l&&l.id===this.localPlayerId),f=u?this.roundElapsed:h?.survivalTime??this.roundElapsed,m=u?n?.boostsUsed??h?.boostsUsed??0:h?.boostsUsed??0,v=d?1:h?.placement??null;a={round:this.round,winnerId:l?.id??null,winnerName:l?.name??null,winnerControlType:l?.controlType??null,winnerColor:l?.cssColor??null,localWon:d,localPlacement:v,totalParticipants:this.totalParticipants||e.length,localSurvivalTime:f,localBoostsUsed:m,roundDuration:this.roundElapsed}}return{roundJustTriggeredEnd:r,winner:o,outcome:a}}}class g_{derezHoldSec;targetDerezHoldSec;active=!1;targetId=null;switchHoldTimer=0;preferredKillerId=null;lastTargetIndex=0;constructor(t={}){this.derezHoldSec=t.derezHoldSec??Y0,this.targetDerezHoldSec=t.targetDerezHoldSec??Z0}reset(){this.active=!1,this.targetId=null,this.switchHoldTimer=0,this.preferredKillerId=null,this.lastTargetIndex=0}isActive(){return this.active}getTargetId(){return this.targetId}getSpectatableTargets(t,e){const n=[],i=[];for(const r of t)!r.alive||r.id===e||(zr(r.controlType)?n.push(r):i.push(r));return[...n,...i]}onLocalEliminated(t,e,n){this.active=!0,this.targetId=null,this.preferredKillerId=t,this.switchHoldTimer=this.derezHoldSec,this.lastTargetIndex=0}update(t,e,n){const i=n!==null?e.find(l=>l.id===n)??null:null;if(i&&i.alive)return this.reset(),{target:i,targetChanged:!1,isSpectating:!1,isHoldingDerez:!1,index:-1,total:0};this.active=!0;const r=this.getSpectatableTargets(e,n);if(r.length===0)return this.targetId=null,{target:null,targetChanged:!1,isSpectating:!0,isHoldingDerez:!1,index:-1,total:0};if(this.targetId!==null){const l=r.findIndex(c=>c.id===this.targetId);if(l!==-1)return this.lastTargetIndex=l,{target:r[l],targetChanged:!1,isSpectating:!0,isHoldingDerez:!1,index:l,total:r.length};this.targetId=null,this.switchHoldTimer=this.targetDerezHoldSec,this.preferredKillerId=null}if(this.switchHoldTimer>0&&(this.switchHoldTimer=Math.max(0,this.switchHoldTimer-t),this.switchHoldTimer>0))return{target:null,targetChanged:!1,isSpectating:!0,isHoldingDerez:!0,index:-1,total:r.length};const o=this.pickTargetIndex(r),a=r[o];return this.targetId=a.id,this.lastTargetIndex=o,this.preferredKillerId=null,{target:a,targetChanged:!0,isSpectating:!0,isHoldingDerez:!1,index:o,total:r.length}}cycle(t,e,n){this.switchHoldTimer=0,this.preferredKillerId=null;const i=n!==null?e.find(h=>h.id===n)??null:null;if(i&&i.alive)return{target:i,targetChanged:!1,index:-1,total:0};const r=this.getSpectatableTargets(e,n);if(r.length===0)return this.targetId=null,{target:null,targetChanged:!1,index:-1,total:0};const o=this.targetId!==null?r.findIndex(h=>h.id===this.targetId):-1,a=o!==-1?(o+t+r.length)%r.length:t>0?0:r.length-1,l=this.targetId,c=r[a];return this.targetId=c.id,this.lastTargetIndex=a,{target:c,targetChanged:l!==c.id,index:a,total:r.length}}pickTargetIndex(t){const e=t.filter(n=>zr(n.controlType)).length;if(this.preferredKillerId!==null){const n=t.findIndex(i=>i.id===this.preferredKillerId&&zr(i.controlType));if(n!==-1)return n}if(e>0)return this.lastTargetIndex%e;if(this.preferredKillerId!==null){const n=t.findIndex(i=>i.id===this.preferredKillerId);if(n!==-1)return n}return this.lastTargetIndex%t.length}}function v_(s){return Math.round(s*100)/100}const ou="light_cycle_nickname";function __(){try{return window.localStorage.getItem(ou)??window.localStorage.getItem("sphere_cycle_nickname")??""}catch{return""}}function x_(s){try{window.localStorage.setItem(ou,s)}catch{}}function M_(){try{const e=new URLSearchParams(window.location.search).get("mp")?.trim();if(e)return e.replace(/\/+$/,"")}catch{}const s="https://sphere-cycle-multiplayer.matthew-rendely.workers.dev".trim();return s?s.replace(/\/+$/,""):null}function y_(s){return s.startsWith("https://")?`wss://${s.slice(8)}`:s.startsWith("http://")?`ws://${s.slice(7)}`:s}class S_{baseUrl;callbacks;ws=null;intentionalClose=!1;pingTimer=null;lastInputSentAt=0;lastSentSteer=0;livePingMs=null;handlePageHide;constructor(t,e){this.callbacks=t,this.baseUrl=e!==void 0?e:M_(),this.handlePageHide=()=>{if(this.ws&&this.ws.readyState<=WebSocket.OPEN){this.intentionalClose=!0;try{this.ws.close(1e3,"Tab closed")}catch{}}},window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("beforeunload",this.handlePageHide)}isConfigured(){return!!this.baseUrl}isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}getLivePingMs(){return this.livePingMs}async checkHealth(){if(!this.baseUrl)return{reachable:!1};const t=new AbortController,e=window.setTimeout(()=>t.abort(),tv),n=performance.now();try{const i=await fetch(`${this.baseUrl}/health`,{method:"GET",mode:"cors",cache:"no-store",signal:t.signal});if(!i.ok)return{reachable:!1};const r=await i.json();if(!r||r.ok!==!0)return{reachable:!1};const o=Math.max(1,Math.round(performance.now()-n));return this.livePingMs=o,{reachable:!0,pingMs:o,health:r}}catch{return{reachable:!1}}finally{window.clearTimeout(e)}}connect(t){if(!this.baseUrl)return!1;this.disconnect(),this.intentionalClose=!1,this.lastInputSentAt=0,this.lastSentSteer=0;const n=`${y_(this.baseUrl)}/ws?name=${encodeURIComponent(t)}`,i=new WebSocket(n);return this.ws=i,i.addEventListener("open",()=>{this.ws===i&&(this.startHeartbeat(),this.send({t:"ping",ts:Date.now()}))}),i.addEventListener("message",r=>{if(this.ws!==i||typeof r.data!="string")return;let o;try{o=JSON.parse(r.data)}catch{return}if(o.t==="pong"){const a=Math.max(1,Date.now()-o.ts);this.livePingMs=a,this.callbacks.onPingUpdate(a);return}this.callbacks.onMessage(o)}),i.addEventListener("close",r=>{if(this.ws!==i)return;this.stopHeartbeat(),this.ws=null;const o=this.intentionalClose;this.intentionalClose=!1;const a=r.reason||(r.code===4001?"Room full":"Connection closed");this.callbacks.onDisconnect(a,o)}),i.addEventListener("error",()=>{}),!0}disconnect(){if(this.stopHeartbeat(),this.ws){this.intentionalClose=!0;const t=this.ws;this.ws=null;try{t.close(1e3,"Left room")}catch{}}}sendInput(t,e=!1){if(!this.isConnected())return;const n=v_(Math.max(-1,Math.min(1,t))),i=performance.now(),r=i-this.lastInputSentAt,o=n===0&&this.lastSentSteer!==0,a=n*this.lastSentSteer<0,l=Math.abs(n-this.lastSentSteer)>=.03;if(!e&&!o&&!a&&(!l||r<Q0))return;this.lastInputSentAt=i,this.lastSentSteer=n;const c=e?{t:"in",s:n,b:1}:{t:"in",s:n};this.send(c)}sendSkipRound(){this.isConnected()&&this.send({t:"skip"})}dispose(){this.disconnect(),window.removeEventListener("pagehide",this.handlePageHide),window.removeEventListener("beforeunload",this.handlePageHide)}startHeartbeat(){this.stopHeartbeat(),this.pingTimer=window.setInterval(()=>{this.isConnected()&&this.send({t:"ping",ts:Date.now()})},4500)}stopHeartbeat(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}send(t){if(!(!this.ws||this.ws.readyState!==WebSocket.OPEN))try{this.ws.send(JSON.stringify(t))}catch{}}}class E_{sceneRenderer;arena;effects;cameraController;input;ai=new o_;radar;hud;audio=new p_;roundManager=new m_;spectator=new g_;mpClient;cycles=[];_tailPos=new _;_rearDir=new _;_tmpVecA=new _;_tmpVecB=new _;remoteInputs=new Map;mode="title";round=1;startLevelOffset=0;currentLevel=He[0];localPlayerId=ki.find(t=>t.controlType==="local")?.id??null;observedCycleId=null;spectateInputLockTimer=0;countdownRemaining=0;lastCountdownInt=0;isMultiplayer=!1;mpMenuOpen=!1;mpPhase="idle";mpElapsed=0;mpIntermissionRemaining=0;mpWaitingForNextRound=!1;mpCanForceNextRound=!1;mpRoster=[];mpHumansCount=0;mpMaxPlayers=20;mpHealthTimer=null;totalTime=0;lastFrameTime=performance.now();rafId=0;constructor(){const t=document.getElementById("game-canvas"),e=document.getElementById("radar-canvas"),n=document.getElementById("btn-boost-mobile"),i=document.getElementById("touch-indicator"),r=document.getElementById("touch-knob");this.sceneRenderer=new jv(t),this.arena=new Uv(this.currentLevel),this.effects=new kv,this.sceneRenderer.scene.add(this.arena.group,this.effects.group),this.cameraController=new Jv,this.radar=new a_(e),this.hud=new l_,this.hud.setNicknameValue(__()),this.mpClient=new S_({onMessage:o=>this.handleServerMessage(o),onPingUpdate:o=>this.hud.setLivePing(o),onDisconnect:(o,a)=>this.handleMultiplayerDisconnect(o,a)}),this.rebuildCycles(ki),this.input=new Qv(t,n,i,r,{onBoost:()=>this.handleBoostInput(),onPauseToggle:()=>this.togglePause(),onRestart:()=>{!this.isMultiplayer&&this.mode==="gameover"&&this.startNewRound(!0)},onMuteToggle:()=>this.toggleAudio(),onSpectatePrev:()=>{this.spectateInputLockTimer<=0&&this.cycleSpectator(-1)},onSpectateNext:()=>{this.spectateInputLockTimer<=0&&this.cycleSpectator(1)},onForceNextRound:()=>{this.spectateInputLockTimer<=0&&this.forceStartNextRound()},onRosterHold:o=>{this.isMultiplayer&&this.mode!=="title"&&this.hud.setRosterHeld(o)}}),this.bindUiButtons(),window.addEventListener("resize",()=>{this.sceneRenderer.resize(window.innerWidth,window.innerHeight)}),this.exposeDebugHandle(),this.resetArena(),this.hud.setSelectedLevelChip(this.startLevelOffset),this.hud.setMultiplayerActive(!1),this.hud.setScreen("title"),this.startHealthPolling()}start(){this.lastFrameTime=performance.now();const t=e=>{const n=(e-this.lastFrameTime)/1e3;this.lastFrameTime=e;const i=Math.min(.05,Math.max(.001,n));this.update(i),this.sceneRenderer.render(),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}dispose(){cancelAnimationFrame(this.rafId),this.mpHealthTimer!==null&&(window.clearInterval(this.mpHealthTimer),this.mpHealthTimer=null),this.mpClient.dispose(),this.audio.dispose(),this.arena.dispose(),this.effects.dispose(),this.clearCycles(),this.sceneRenderer.dispose(),jr().dispose()}clearCycles(){for(const t of this.cycles)this.sceneRenderer.scene.remove(t.mesh.root,t.mesh.reticle,t.trail.mesh),t.mesh.dispose(),t.trail.dispose();this.cycles.length=0}rebuildCycles(t){this.clearCycles();for(const e of t){const n=new Fv(e.colorHex,e.controlType==="local"),i=new zv(e.colorHex);this.sceneRenderer.scene.add(n.root,n.reticle,i.mesh),this.cycles.push({config:e,pos:new _,prevPos:new _,fwd:new _(0,0,-1),up:new _(0,1,0),netPos:new _,netFwd:new _(0,0,-1),netUp:new _(0,1,0),hasNetTarget:!1,alive:!0,boost:Fc(),boostsUsed:0,steerInput:0,zoneSurgeTimer:0,speedMultiplier:1,activeZoneLabel:null,mesh:n,trail:i,radarStrokes:[],lastRadarSample:new _})}}setRemoteInput(t,e){this.remoteInputs.set(t,e)}forceStartNextRound(){if(this.mode!=="playing")return!1;if(this.isMultiplayer)return this.mpCanForceNextRound?(this.audio.unlock(),this.audio.playSpectateSwitch(),this.mpClient.sendSkipRound(),!0):!1;const t=this.getParticipantSummaries();return this.roundManager.canForceNextRound(t)?(this.audio.unlock(),this.audio.playSpectateSwitch(),this.startNewRound(!0),!0):!1}cycleSpectator(t){if(this.mode!=="playing")return;const e=this.getParticipantSummaries(),n=this.spectator.cycle(t,e,this.localPlayerId);if(n.target&&(this.observedCycleId=n.target.id,n.targetChanged)){const i=this.getCycleById(n.target.id);i&&this.cameraController.snapToCycle(i.pos,i.fwd,i.up,this.currentLevel),this.audio.playSpectateSwitch()}}getCycleById(t){return this.cycles.find(e=>e.config.id===t)??null}getLocalCycle(){return this.localPlayerId===null?null:this.getCycleById(this.localPlayerId)}getParticipantSummaries(){return this.cycles.map(t=>({id:t.config.id,name:t.config.name,controlType:t.config.controlType,alive:t.alive,colorHex:t.config.colorHex,cssColor:t.config.cssColor}))}bindUiButtons(){document.getElementById("btn-start")?.addEventListener("click",()=>{this.audio.unlock(),this.hud.setMultiplayerError(null),this.isMultiplayer=!1,this.mpMenuOpen=!1,this.hud.setMultiplayerActive(!1),this.localPlayerId=ki.find(t=>t.controlType==="local")?.id??null,this.rebuildCycles(ki),this.round=1,this.startNewRound(!1)}),document.getElementById("btn-join-mp")?.addEventListener("click",()=>{this.joinMultiplayer()}),document.getElementById("input-nickname")?.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),this.joinMultiplayer())}),document.getElementById("btn-resume")?.addEventListener("click",()=>{this.audio.unlock(),this.isMultiplayer?(this.mpMenuOpen=!1,this.hud.setScreen(this.mpPhase==="intermission"?"gameover":"playing")):this.mode==="paused"&&(this.mode="playing",this.hud.setScreen("playing"))}),document.getElementById("btn-leave-mp-pause")?.addEventListener("click",()=>{this.audio.unlock(),this.leaveMultiplayer()}),document.getElementById("btn-leave-mp-gameover")?.addEventListener("click",()=>{this.audio.unlock(),this.leaveMultiplayer()}),document.getElementById("btn-players")?.addEventListener("click",t=>{t.stopPropagation(),t.currentTarget.blur(),this.hud.toggleRosterPinned()}),document.getElementById("btn-restart-pause")?.addEventListener("click",()=>{this.audio.unlock(),this.startNewRound(!1)}),document.getElementById("btn-next-level-pause")?.addEventListener("click",()=>{this.audio.unlock(),this.startNewRound(!0)}),document.getElementById("btn-restart")?.addEventListener("click",()=>{this.audio.unlock(),this.startNewRound(!0)}),document.getElementById("btn-pause")?.addEventListener("click",()=>{this.togglePause()}),document.getElementById("btn-audio")?.addEventListener("click",()=>{this.audio.unlock(),this.toggleAudio()}),document.querySelectorAll(".level-chip").forEach(t=>{t.addEventListener("click",()=>{const e=Number(t.dataset.levelIndex??"0");Number.isFinite(e)&&(this.startLevelOffset=(e%He.length+He.length)%He.length,this.round=1,this.hud.setSelectedLevelChip(this.startLevelOffset),this.resetArena())})}),document.getElementById("btn-spectate-prev")?.addEventListener("click",t=>{t.stopPropagation(),t.currentTarget.blur(),this.audio.unlock(),this.cycleSpectator(-1)}),document.getElementById("btn-spectate-next")?.addEventListener("click",t=>{t.stopPropagation(),t.currentTarget.blur(),this.audio.unlock(),this.cycleSpectator(1)}),document.getElementById("btn-force-next-round")?.addEventListener("click",t=>{t.stopPropagation(),t.currentTarget.blur(),this.audio.unlock(),this.forceStartNextRound()})}toggleAudio(){const t=this.audio.toggleMute();this.hud.setMuted(t)}togglePause(){if(this.isMultiplayer){if(this.mode==="title")return;this.mpMenuOpen=!this.mpMenuOpen,this.mpMenuOpen?this.hud.setScreen("paused"):this.hud.setScreen(this.mpPhase==="intermission"?"gameover":"playing");return}this.mode==="playing"?(this.mode="paused",this.audio.updateEngine(!1,!1,0),this.hud.setScreen("paused")):this.mode==="paused"&&(this.mode="playing",this.hud.setScreen("playing"))}startNewRound(t){t&&(this.round+=1),this.input.setSpectating(!1),this.hud.updateSpectator({active:!1,isHoldingDerez:!1,targetName:null,targetColor:null,targetControlType:null,index:-1,total:0,canForceNextRound:!1,aliveHumansCount:0}),this.resetArena(),this.input.resetSteering(),this.mode="playing",this.countdownRemaining=Dc,this.lastCountdownInt=Math.ceil(Dc),this.hud.setScreen("playing"),this.hud.showLevelBanner(this.currentLevel,this.round),this.hud.updateCountdown(this.countdownRemaining),this.audio.playCountdownBeep(!1)}resetArena(){this.ai.reset(),this.effects.clear(),this.spectator.reset(),this.remoteInputs.clear(),this.spectateInputLockTimer=0,this.countdownRemaining=0,this.lastCountdownInt=0,this.currentLevel=ih(this.round,this.startLevelOffset),this.arena.setLevel(this.currentLevel);const t=this.currentLevel.getSpawns(this.cycles.length);this.cycles.forEach((n,i)=>{const r=t[i%t.length];this.currentLevel.projectToSurface(r.pos,n.pos),n.prevPos.copy(n.pos),this.currentLevel.inwardNormal(n.pos,n.up),n.fwd.copy(r.fwd),n.fwd.addScaledVector(n.up,-n.fwd.dot(n.up)),n.fwd.lengthSq()<1e-4?n.fwd.set(0,0,-1).addScaledVector(n.up,n.up.z).normalize():n.fwd.normalize(),n.alive=!0,n.boost=Fc(),n.boostsUsed=0,n.steerInput=0,n.zoneSurgeTimer=0,n.speedMultiplier=1,n.activeZoneLabel=null,n.mesh.setVisible(!0),n.mesh.setWallActive(!0),n.mesh.setBoostActive(!1),n.mesh.updateLandingReticle(!1),n.mesh.syncTransform(n.pos,n.fwd,n.up,0,0,1),n.trail.reset(),this.computeTailPos(n,this._tailPos),n.trail.beginRibbon(this._tailPos,n.up,n.fwd),n.radarStrokes=[[n.pos.clone()]],n.lastRadarSample.copy(n.pos)}),this.roundManager.startRound(this.round,this.getParticipantSummaries(),this.localPlayerId);const e=this.getLocalCycle()??this.cycles[0];this.observedCycleId=e.config.id,this.cameraController.snapToCycle(e.pos,e.fwd,e.up,this.currentLevel)}pruneRadarHistory(t){let e=0;for(const n of t.radarStrokes)e+=n.length;for(;e>180&&t.radarStrokes.length>0;){const n=t.radarStrokes[0];if(n.length>2)n.shift(),e-=1;else if(t.radarStrokes.length>1)e-=n.length,t.radarStrokes.shift();else break}}handleBoostInput(){if(this.audio.unlock(),this.mode!=="playing")return;if(this.isMultiplayer){if(this.mpMenuOpen||this.mpPhase!=="playing"||this.mpWaitingForNextRound)return;const e=this.getLocalCycle();if(!e||!e.alive)return;if(!Br(e.boost,this.mpElapsed,qe)){this.audio.playBoostUnavailable();return}this.mpClient.sendInput(this.input.getSteer(),!0);return}const t=this.getLocalCycle();!t||!t.alive||this.executeBoost(t,!0)||this.audio.playBoostUnavailable()}executeBoost(t,e){if(this.countdownRemaining>0)return!1;const n=this.roundManager.getElapsed();return ev(t.boost,dl,n,qe)?(t.boostsUsed+=1,t.mesh.setBoostActive(!0),this.effects.spawnPulseRing(t.pos,t.up,t.config.colorHex,5.2,.4),this._rearDir.copy(t.fwd).negate(),this.effects.spawnSparks(t.pos,this._rearDir,t.config.colorHex,20,18,.38),e&&t.config.id===this.observedCycleId&&(this.cameraController.addShake(.22),this.audio.playBoost()),!0):!1}update(t){this.totalTime+=t,this.effects.update(t),this.hud.tickLevelBanner(t);for(const n of this.cycles)n.trail.update(this.totalTime,t);if(this.isMultiplayer){const n=this.mpMenuOpen?0:this.input.update(t);this.updateMultiplayer(t,n);return}if(this.mode==="paused"){this.audio.setMusicMode("paused",!1),this.arena.update(this.totalTime,0,this.cyclesToArenaData());return}const e=this.input.update(t);if(this.mode==="title"){this.audio.setMusicMode("title",!1),this.stepSimulation(t,!0,0),this.cameraController.updateAttract(this.sceneRenderer.camera,this.totalTime,t,this.currentLevel),this.cycles.filter(r=>r.alive).length<=1&&this.resetArena();const i=this.cycles[0];this.sceneRenderer.updateHeroLight(i.pos,i.fwd,i.up),this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData());return}if(this.mode==="playing"){if(this.hud.tickCountdownGo(t),this.countdownRemaining>0){this.countdownRemaining=Math.max(0,this.countdownRemaining-t);const m=Math.ceil(this.countdownRemaining);m>0&&m<this.lastCountdownInt&&(this.lastCountdownInt=m,this.audio.playCountdownBeep(!1)),this.countdownRemaining>0?this.hud.updateCountdown(this.countdownRemaining):(this.lastCountdownInt=0,this.audio.playCountdownBeep(!0),this.hud.showCountdownGo());const v=(this.observedCycleId?this.getCycleById(this.observedCycleId):null)??this.getLocalCycle()??this.cycles[0];this.cameraController.updateChase(this.sceneRenderer.camera,v.pos,v.fwd,v.up,t,this.currentLevel,0),this.sceneRenderer.updateHeroLight(v.pos,v.fwd,v.up),this.audio.setMusicMode("playing",!1),this.audio.updateEngine(!1,!1,0),this.hud.updateGameplay({round:this.roundManager.getRound(),levelShortName:this.currentLevel.shortName,levelAccentCss:this.currentLevel.accentCss,zoneLabel:null,aliveCount:this.cycles.length,totalCount:this.cycles.length,elapsed:0,boostActive:!1,boostRemaining:0,boostCharge:1,boostLockRemaining:qe,steer:0}),this.radar.render(this.cycles.map(g=>({pos:g.pos,cssColor:g.config.cssColor,alive:g.alive,isFocused:g.config.id===v.config.id,trailStrokes:g.radarStrokes})),v.fwd,v.up,this.currentLevel),this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData());return}this.spectateInputLockTimer=Math.max(0,this.spectateInputLockTimer-t),this.stepSimulation(t,!1,e);const n=this.getParticipantSummaries(),i=this.getLocalCycle(),r=this.roundManager.step(t,n,i?{boostsUsed:i.boostsUsed}:void 0);r.roundJustTriggeredEnd&&r.winner?.id===this.localPlayerId&&this.audio.playVictory();const o=this.spectator.update(t,n,this.localPlayerId);if(this.input.setSpectating(o.isSpectating),this.observedCycleId=o.target?.id??null,o.targetChanged&&o.target){const m=this.getCycleById(o.target.id);m&&this.cameraController.snapToCycle(m.pos,m.fwd,m.up,this.currentLevel)}const a=this.observedCycleId?this.getCycleById(this.observedCycleId):null;if(a&&a.alive){const m=a.boost.active?1:Math.max(0,Math.min(.6,(a.speedMultiplier-1)/.35));this.cameraController.updateChase(this.sceneRenderer.camera,a.pos,a.fwd,a.up,t,this.currentLevel,m),this.sceneRenderer.updateHeroLight(a.pos,a.fwd,a.up)}else this.cameraController.updateDerezHold(this.sceneRenderer.camera,t,this.currentLevel);const l=!!(a&&a.alive),c=!!(l&&a.boost.active);this.audio.setMusicMode("playing",c),this.audio.updateEngine(l,c,l?Math.abs(a.steerInput):0);const h=a??i??this.cycles[0],u=n.filter(m=>m.alive).length,d=Math.max(0,qe-this.roundManager.getElapsed());this.hud.updateGameplay({round:this.roundManager.getRound(),levelShortName:this.currentLevel.shortName,levelAccentCss:this.currentLevel.accentCss,zoneLabel:l?h.activeZoneLabel:null,aliveCount:u,totalCount:this.cycles.length,elapsed:this.roundManager.getElapsed(),boostActive:h.boost.active,boostRemaining:h.boost.remainingSec,boostCharge:h.boost.charge,boostLockRemaining:d,steer:l?h.steerInput:0}),this.hud.updateSpectator({active:o.isSpectating,isHoldingDerez:o.isHoldingDerez,targetName:o.target?.name??null,targetColor:o.target?.cssColor??null,targetControlType:o.target?.controlType??null,index:o.index,total:o.total,canForceNextRound:this.roundManager.canForceNextRound(n),aliveHumansCount:this.roundManager.getAliveHumansCount(n)});const f=a??i??this.cycles[0];this.radar.render(this.cycles.map(m=>({pos:m.pos,cssColor:m.config.cssColor,alive:m.alive,isFocused:m.config.id===f.config.id,trailStrokes:m.radarStrokes})),f.fwd,f.up,this.currentLevel),r.outcome&&(this.mode="gameover",this.input.setSpectating(!1),this.audio.updateEngine(!1,!1,0),this.hud.setRoundResult(r.outcome),this.hud.setNextLevelPreview(ih(this.round+1,this.startLevelOffset)),this.hud.setScreen("gameover"))}else this.mode==="gameover"&&(this.audio.setMusicMode("gameover",!1),this.cameraController.updateAttract(this.sceneRenderer.camera,this.totalTime,t,this.currentLevel));this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData())}stepSimulation(t,e,n){const i=t>.018?2:1,r=t/i,o=this.roundManager.getElapsed(),a=this.cycles.map(l=>({id:l.config.id,alive:l.alive,boostActive:l.boost.active,boostReady:Br(l.boost,o,qe),boostRemaining:l.boost.remainingSec,speedMultiplier:l.speedMultiplier,pos:l.pos,fwd:l.fwd,up:l.up,segments:l.trail.segments}));for(let l=0;l<i;l++){for(let c=0;c<this.cycles.length;c++){const h=this.cycles[c],u=a[c];u.alive=h.alive,u.boostActive=h.boost.active,u.boostReady=Br(h.boost,o,qe),u.boostRemaining=h.boost.remainingSec,u.speedMultiplier=h.speedMultiplier}for(let c=0;c<this.cycles.length;c++){const h=this.cycles[c];if(!h.alive)continue;if(h.prevPos.copy(h.pos),e||h.config.controlType==="ai"){const v=this.ai.decide(a[c],a,o,r,this.currentLevel);h.steerInput=v.steer,v.boost&&this.executeBoost(h,!e)}else if(h.config.controlType==="local")h.steerInput=n;else{const v=this.remoteInputs.get(h.config.id);h.steerInput=v?.steer??0,v?.boost&&(this.executeBoost(h,!1),v.boost=!1)}const u=this.currentLevel.getZoneModifier(h.pos,h.fwd);nv(h.boost,r,fl,u.boostRechargeMultiplier),h.mesh.setBoostActive(h.boost.active),u.surgeDuration>0?h.zoneSurgeTimer=Math.max(h.zoneSurgeTimer,u.surgeDuration):h.zoneSurgeTimer=Math.max(0,h.zoneSurgeTimer-r);const d=Math.max(u.speedMultiplier,h.zoneSurgeTimer>0?1.2:1),f=(h.boost.active?tu:1)*d;h.speedMultiplier=f,h.activeZoneLabel=h.boost.active?"BOOST ×1.5":u.zoneLabel??(h.zoneSurgeTimer>0?"SLIPSTREAM":null);const m=Zn(this.currentLevel,h.pos,h.fwd,h.steerInput,In*f,Yn,r);if(h.pos.copy(m.pos),h.fwd.copy(m.fwd),h.up.copy(m.up),this.computeTailPos(h,this._tailPos),h.trail.appendPoint(this._tailPos,h.up,o,h.fwd),h.pos.distanceToSquared(h.lastRadarSample)>=7.5){let v=h.radarStrokes[h.radarStrokes.length-1];v||(v=[],h.radarStrokes.push(v)),v.push(h.pos.clone()),h.lastRadarSample.copy(h.pos),this.pruneRadarHistory(h)}}this.checkCollisions(e)}for(const l of this.cycles){if(!l.alive)continue;const c=In*l.speedMultiplier;l.mesh.syncTransform(l.pos,l.fwd,l.up,l.steerInput,0,t,c)}}checkCollisions(t){const e=[],n=this.roundManager.getElapsed();for(const i of this.cycles){if(!i.alive)continue;let r=!1,o=null;for(const a of this.cycles){if(!a.alive)continue;const l=a.trail.segments,c=a===i;for(let h=0;h<l.length;h++){const u=l[h];if(!(c&&n-u.createdAt<eu)&&ov(i.prevPos,i.pos,i.up,u,$0,i.fwd)){r=!0,o=c?null:a.config.id;break}}if(r)break}if(!r&&n>1.4){for(const a of this.cycles)if(!(a===i||!a.alive)&&uv(i.prevPos,i.pos,i.fwd,i.up,a.prevPos,a.pos,a.fwd,a.up)){r=!0,o=a.config.id;break}}r&&e.push({cycle:i,killerId:o})}for(const i of e)this.derezCycle(i.cycle,i.killerId,t)}derezCycle(t,e,n){t.alive&&(t.alive=!1,t.radarStrokes=[],t.mesh.setWallActive(!1),t.mesh.setBoostActive(!1),t.mesh.setVisible(!1),t.trail.startDerezFade(),this.effects.spawnPulseRing(t.pos,t.up,t.config.colorHex,9,.65),this.effects.spawnSparks(t.pos,t.up,t.config.colorHex,42,24,.75),n||(this.roundManager.recordElimination(t.config.id,e,t.boostsUsed),t.config.id===this.localPlayerId?(this.cameraController.addShake(1),this.audio.playDerez(),this.input.resetSteering(),this.spectateInputLockTimer=.25,this.spectator.onLocalEliminated(e,this.getParticipantSummaries(),this.localPlayerId)):t.config.id===this.observedCycleId&&(this.cameraController.addShake(.85),this.audio.playDerez())))}computeTailPos(t,e){return e.copy(t.pos).addScaledVector(t.fwd,-1.58),this.currentLevel.projectToSurface(e,e),e}cyclesToArenaData(){const t=this.cycles.filter(i=>i.alive);if(t.length<=4)return t.map(i=>({pos:i.pos,fwd:i.fwd,colorHex:i.config.colorHex,alive:i.alive}));const e=(this.observedCycleId?this.getCycleById(this.observedCycleId):null)??this.getLocalCycle()??t[0];return t.map(i=>({c:i,distSq:i===e?-1:i.pos.distanceToSquared(e.pos)})).sort((i,r)=>i.distSq-r.distSq).slice(0,4).map(({c:i})=>({pos:i.pos,fwd:i.fwd,colorHex:i.config.colorHex,alive:i.alive}))}startHealthPolling(){if(!this.mpClient.isConfigured()){this.hud.setMultiplayerAvailability({reachable:!1});return}this.refreshBackendHealth(),this.mpHealthTimer=window.setInterval(()=>{this.mode==="title"&&!this.isMultiplayer&&this.refreshBackendHealth()},1e4)}async refreshBackendHealth(){const t=await this.mpClient.checkHealth();this.isMultiplayer||this.hud.setMultiplayerAvailability(t)}joinMultiplayer(){if(this.isMultiplayer||!this.mpClient.isConfigured())return;this.audio.unlock();const t=this.hud.getNicknameValue();x_(t),this.hud.setMultiplayerError(null),this.hud.setMultiplayerConnecting(!0),this.mpClient.connect(t)}leaveMultiplayer(t=null){this.mpClient.disconnect(),this.isMultiplayer=!1,this.mpMenuOpen=!1,this.mpPhase="idle",this.mpWaitingForNextRound=!1,this.mpCanForceNextRound=!1,this.mpRoster=[],this.mpHumansCount=0,this.input.setSpectating(!1),this.input.resetSteering(),this.audio.updateEngine(!1,!1,0),this.hud.setMultiplayerActive(!1),this.hud.setMultiplayerConnecting(!1),this.hud.setMultiplayerError(t),this.localPlayerId=ki.find(e=>e.controlType==="local")?.id??null,this.rebuildCycles(ki),this.round=1,this.resetArena(),this.mode="title",this.hud.setScreen("title"),this.refreshBackendHealth()}handleMultiplayerDisconnect(t,e){e||(this.isMultiplayer?this.leaveMultiplayer(`DISCONNECTED (${t.toUpperCase()})`):(this.hud.setMultiplayerConnecting(!1),this.hud.setMultiplayerError(t),this.refreshBackendHealth()))}handleServerMessage(t){switch(t.t){case"welcome":this.applyWelcome(t.data);break;case"round_start":this.applyRoundStart(t.round,t.levelId,t.countdown,t.cycles,t.roster);break;case"snap":this.applySnapshot(t);break;case"roster":this.mpRoster=t.roster,this.mpHumansCount=t.humans,this.mpMaxPlayers=t.maxPlayers,this.mpCanForceNextRound=t.canForceNextRound,this.hud.updateRoster(this.mpRoster,this.mpHumansCount,this.mpMaxPlayers,this.localPlayerId);break;case"round_end":this.applyRoundEnd(t.outcome,t.nextLevelId,t.intermission,t.roster);break;case"error":this.leaveMultiplayer(t.message);break}}buildCyclesFromNetMeta(t,e){const n=t.map(i=>({id:i.id,name:i.name,controlType:i.id===e?"local":i.controlType,colorName:i.colorName,colorHex:i.colorHex,cssColor:i.cssColor,emissiveHex:i.emissiveHex}));this.rebuildCycles(n);for(let i=0;i<t.length;i++){const r=t[i],o=this.cycles[i];o.pos.set(r.pose[0],r.pose[1],r.pose[2]),o.prevPos.copy(o.pos),o.fwd.set(r.pose[3],r.pose[4],r.pose[5]).normalize(),o.up.set(r.pose[6],r.pose[7],r.pose[8]).normalize(),o.netPos.copy(o.pos),o.netFwd.copy(o.fwd),o.netUp.copy(o.up),o.hasNetTarget=!0,o.alive=r.alive,o.steerInput=r.steer,o.speedMultiplier=r.speedMult,o.boost.active=r.boostActive,o.boost.remainingSec=r.boostRem,o.boost.charge=r.boostCharge,o.activeZoneLabel=r.zoneLabel,o.mesh.setVisible(o.alive),o.mesh.setWallActive(o.alive),o.mesh.setBoostActive(o.alive&&o.boost.active),o.mesh.updateLandingReticle(!1),o.mesh.syncTransform(o.pos,o.fwd,o.up,o.steerInput,0,1),o.trail.reset(),o.alive?(this.computeTailPos(o,this._tailPos),o.trail.beginRibbon(this._tailPos,o.up,o.fwd),o.radarStrokes=[[o.pos.clone()]],o.lastRadarSample.copy(o.pos)):o.radarStrokes=[]}}replayTrailPoints(t,e,n){if(!(e.length<6)){for(let i=0;i+5<e.length;i+=6)if(this._tmpVecA.set(e[i],e[i+1],e[i+2]),this._tmpVecB.set(e[i+3],e[i+4],e[i+5]).normalize(),t.trail.isRibbonActive()?t.trail.appendPoint(this._tmpVecA,this._tmpVecB,n,t.fwd):t.trail.beginRibbon(this._tmpVecA,this._tmpVecB,t.fwd),this._tmpVecA.distanceToSquared(t.lastRadarSample)>=7.5){let r=t.radarStrokes[t.radarStrokes.length-1];r||(r=[],t.radarStrokes.push(r)),r.push(this._tmpVecA.clone()),t.lastRadarSample.copy(this._tmpVecA),this.pruneRadarHistory(t)}}}applyWelcome(t){this.isMultiplayer=!0,this.mpMenuOpen=!1,this.localPlayerId=t.playerId,this.mpPhase=t.phase,this.round=t.round,this.mpElapsed=t.elapsed,this.countdownRemaining=t.countdown,this.lastCountdownInt=Math.ceil(t.countdown),this.mpIntermissionRemaining=t.intermission,this.mpWaitingForNextRound=t.waitingForNextRound,this.mpCanForceNextRound=t.canForceNextRound,this.mpRoster=t.roster,this.mpHumansCount=t.roster.filter(n=>!n.isBot).length,this.hud.setMultiplayerConnecting(!1),this.hud.setMultiplayerError(null),this.hud.setMultiplayerActive(!0),this.hud.updateRoster(this.mpRoster,this.mpHumansCount,this.mpMaxPlayers,this.localPlayerId),this.effects.clear(),this.spectator.reset(),this.input.resetSteering(),this.spectateInputLockTimer=0,this.currentLevel=Cr(t.levelId),this.arena.setLevel(this.currentLevel),this.buildCyclesFromNetMeta(t.cycles,t.playerId);for(const n of this.cycles){const i=t.trails[n.config.id];i&&i.length>=6&&(n.trail.reset(),n.radarStrokes=[],n.lastRadarSample.set(1/0,1/0,1/0),this.replayTrailPoints(n,i,t.elapsed))}if(t.phase==="intermission"&&t.lastOutcome){this.applyRoundEnd(t.lastOutcome,t.nextLevelId,t.intermission,t.roster);return}this.mode="playing",this.hud.setScreen("playing"),this.hud.showLevelBanner(this.currentLevel,this.round),t.phase==="countdown"&&t.countdown>0&&(this.hud.updateCountdown(t.countdown),this.audio.playCountdownBeep(!1));const e=(this.mpWaitingForNextRound?null:this.getLocalCycle())??this.cycles.find(n=>n.alive)??this.cycles[0];e&&(this.observedCycleId=e.config.id,this.cameraController.snapToCycle(e.pos,e.fwd,e.up,this.currentLevel))}applyRoundStart(t,e,n,i,r){this.round=t,this.mpPhase="countdown",this.mpElapsed=0,this.countdownRemaining=n,this.lastCountdownInt=Math.ceil(n),this.mpIntermissionRemaining=0,this.mpWaitingForNextRound=!1,this.mpCanForceNextRound=!1,this.mpRoster=r,this.mpHumansCount=r.filter(a=>!a.isBot).length,this.effects.clear(),this.spectator.reset(),this.input.setSpectating(!1),this.input.resetSteering(),this.spectateInputLockTimer=0,this.currentLevel=Cr(e),this.arena.setLevel(this.currentLevel),this.buildCyclesFromNetMeta(i,this.localPlayerId??""),this.mode="playing",this.hud.updateSpectator({active:!1,isHoldingDerez:!1,isJoiningNextRound:!1,targetName:null,targetColor:null,targetControlType:null,index:-1,total:0,canForceNextRound:!1,aliveHumansCount:0}),this.hud.updateRoster(this.mpRoster,this.mpHumansCount,this.mpMaxPlayers,this.localPlayerId),this.hud.setScreen(this.mpMenuOpen?"paused":"playing"),this.hud.showLevelBanner(this.currentLevel,this.round),this.hud.updateCountdown(n),this.audio.playCountdownBeep(!1);const o=this.getLocalCycle()??this.cycles[0];o&&(this.observedCycleId=o.config.id,this.cameraController.snapToCycle(o.pos,o.fwd,o.up,this.currentLevel))}applySnapshot(t){if(this.mpPhase=t.phase,this.mpElapsed=t.elapsed,this.mpCanForceNextRound=t.canForceNextRound,t.phase==="countdown"){this.countdownRemaining=t.countdown;const e=Math.ceil(t.countdown);e>0&&e<this.lastCountdownInt&&(this.lastCountdownInt=e,this.audio.playCountdownBeep(!1)),t.countdown>0&&this.hud.updateCountdown(t.countdown)}else t.phase==="intermission"?(this.mpIntermissionRemaining=t.intermission,this.hud.updateIntermissionCountdown(t.intermission)):this.countdownRemaining=0;for(const e of t.cycles){const n=this.getCycleById(e[0]);if(!n)continue;const i=e[1]===1;n.alive=i,n.netPos.set(e[2],e[3],e[4]),n.netFwd.set(e[5],e[6],e[7]).normalize(),n.netUp.set(e[8],e[9],e[10]).normalize(),n.hasNetTarget=!0,n.pos.distanceToSquared(n.netPos)>144&&(n.pos.copy(n.netPos),n.fwd.copy(n.netFwd),n.up.copy(n.netUp)),n.steerInput=e[11],n.speedMultiplier=e[12],n.boost.active=e[13]===1,n.boost.remainingSec=e[14],n.boost.charge=e[15],n.activeZoneLabel=e[16],n.mesh.setVisible(n.alive),n.mesh.setWallActive(n.alive),n.mesh.setBoostActive(n.alive&&n.boost.active)}for(const[e,n]of Object.entries(t.trailDeltas)){const i=this.getCycleById(e);i&&i.alive&&this.replayTrailPoints(i,n,t.elapsed)}for(const e of t.events)this.applySimEvent(e)}applySimEvent(t){if(t.kind==="countdown_go"){this.lastCountdownInt=0,this.countdownRemaining=0,this.audio.playCountdownBeep(!0),this.hud.showCountdownGo();return}if(t.kind==="boost"){this._tmpVecA.set(t.pos[0],t.pos[1],t.pos[2]),this._tmpVecB.set(t.up[0],t.up[1],t.up[2]),this._rearDir.set(t.fwd[0],t.fwd[1],t.fwd[2]).negate(),this.effects.spawnPulseRing(this._tmpVecA,this._tmpVecB,t.colorHex,5.2,.4),this.effects.spawnSparks(this._tmpVecA,this._rearDir,t.colorHex,20,18,.38),t.cycleId===this.observedCycleId&&(this.cameraController.addShake(.22),this.audio.playBoost());return}if(t.kind==="derez"){const e=this.getCycleById(t.cycleId);e&&(e.alive=!1,e.radarStrokes=[],e.mesh.setWallActive(!1),e.mesh.setBoostActive(!1),e.mesh.setVisible(!1),e.trail.startDerezFade()),this._tmpVecA.set(t.pos[0],t.pos[1],t.pos[2]),this._tmpVecB.set(t.up[0],t.up[1],t.up[2]),this.effects.spawnPulseRing(this._tmpVecA,this._tmpVecB,t.colorHex,9,.65),this.effects.spawnSparks(this._tmpVecA,this._tmpVecB,t.colorHex,42,24,.75),t.cycleId===this.localPlayerId?(this.cameraController.addShake(1),this.audio.playDerez(),this.input.resetSteering(),this.spectateInputLockTimer=.25,this.spectator.onLocalEliminated(t.killerId,this.getParticipantSummaries(),this.localPlayerId)):t.cycleId===this.observedCycleId&&(this.cameraController.addShake(.85),this.audio.playDerez())}}applyRoundEnd(t,e,n,i){this.mpPhase="intermission",this.mpIntermissionRemaining=n,this.mpRoster=i,this.mpHumansCount=i.filter(c=>!c.isBot).length,this.mode="gameover",this.input.setSpectating(!1),this.audio.updateEngine(!1,!1,0);const r=this.localPlayerId!==null?t.statsById[this.localPlayerId]:void 0,o=!this.mpWaitingForNextRound&&!!r,a=!!(o&&this.localPlayerId&&t.winnerId===this.localPlayerId);a&&this.audio.playVictory();const l={round:t.round,winnerId:t.winnerId,winnerName:t.winnerName,winnerControlType:t.winnerId?t.winnerIsBot?"ai":t.winnerId===this.localPlayerId?"local":"remote":null,winnerColor:t.winnerColor,localWon:a,localPlacement:a?1:r?.placement??null,totalParticipants:t.totalParticipants,localSurvivalTime:r?.survivalTime??0,localBoostsUsed:r?.boostsUsed??0,roundDuration:t.roundDuration,localParticipated:o};this.hud.updateRoster(this.mpRoster,this.mpHumansCount,this.mpMaxPlayers,this.localPlayerId),this.hud.setRoundResult(l),this.hud.setNextLevelPreview(Cr(e)),this.hud.updateIntermissionCountdown(n),this.hud.setScreen(this.mpMenuOpen?"paused":"gameover")}updateMultiplayer(t,e){if(this.hud.tickCountdownGo(t),this.mpPhase==="intermission"){this.mpIntermissionRemaining=Math.max(0,this.mpIntermissionRemaining-t),this.hud.updateIntermissionCountdown(this.mpIntermissionRemaining),this.audio.setMusicMode("gameover",!1),this.audio.updateEngine(!1,!1,0),this.cameraController.updateAttract(this.sceneRenderer.camera,this.totalTime,t,this.currentLevel),this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData());return}const n=1-Math.exp(-20*t);for(const v of this.cycles){if(!v.alive)continue;if(this.mpPhase==="playing"&&v.hasNetTarget){const p=Zn(this.currentLevel,v.pos,v.fwd,v.steerInput,In*v.speedMultiplier,Yn,t);v.pos.copy(p.pos),v.fwd.copy(p.fwd),v.up.copy(p.up),v.pos.lerp(v.netPos,n),this.currentLevel.projectToSurface(v.pos,v.pos),v.up.lerp(v.netUp,n).normalize(),v.fwd.lerp(v.netFwd,n),v.fwd.addScaledVector(v.up,-v.fwd.dot(v.up)),v.fwd.lengthSq()>1e-6&&v.fwd.normalize(),this.computeTailPos(v,this._tailPos),v.trail.updateLiveTip(this._tailPos,v.up,v.fwd)}else v.hasNetTarget&&(v.pos.lerp(v.netPos,n),v.fwd.lerp(v.netFwd,n).normalize(),v.up.lerp(v.netUp,n).normalize());const g=this.mpPhase==="playing"?In*v.speedMultiplier:0;v.mesh.syncTransform(v.pos,v.fwd,v.up,v.steerInput,0,t,g)}const i=this.getParticipantSummaries(),r=this.getLocalCycle(),o=!!(!this.mpWaitingForNextRound&&r&&r.alive);if(this.mpPhase==="playing"&&o&&!this.mpMenuOpen&&this.mpClient.sendInput(e,!1),this.mpPhase==="countdown"){const v=(this.mpWaitingForNextRound?null:r)??this.cycles.find(g=>g.alive)??this.cycles[0];if(v&&(this.observedCycleId=v.config.id,this.cameraController.updateChase(this.sceneRenderer.camera,v.pos,v.fwd,v.up,t,this.currentLevel,0),this.sceneRenderer.updateHeroLight(v.pos,v.fwd,v.up),this.radar.render(this.cycles.map(g=>({pos:g.pos,cssColor:g.config.cssColor,alive:g.alive,isFocused:g.config.id===v.config.id,trailStrokes:g.radarStrokes})),v.fwd,v.up,this.currentLevel)),this.audio.setMusicMode("playing",!1),this.audio.updateEngine(!1,!1,0),this.hud.updateGameplay({round:this.round,levelShortName:this.currentLevel.shortName,levelAccentCss:this.currentLevel.accentCss,zoneLabel:null,aliveCount:i.filter(g=>g.alive).length,totalCount:i.length,elapsed:0,boostActive:!1,boostRemaining:0,boostCharge:1,boostLockRemaining:qe,steer:0}),this.mpWaitingForNextRound){const g=this.spectator.getSpectatableTargets(i,null);this.hud.updateSpectator({active:!0,isHoldingDerez:!1,isJoiningNextRound:!0,targetName:v?.config.name??null,targetColor:v?.config.cssColor??null,targetControlType:v?.config.controlType??null,index:v?Math.max(0,g.findIndex(p=>p.id===v.config.id)):-1,total:g.length,canForceNextRound:!1,aliveHumansCount:i.filter(p=>p.alive&&p.controlType!=="ai").length})}this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData());return}this.spectateInputLockTimer=Math.max(0,this.spectateInputLockTimer-t);const a=this.mpWaitingForNextRound?null:this.localPlayerId,l=this.spectator.update(t,i,a);if(this.input.setSpectating(l.isSpectating),this.observedCycleId=l.target?.id??null,l.targetChanged&&l.target){const v=this.getCycleById(l.target.id);v&&this.cameraController.snapToCycle(v.pos,v.fwd,v.up,this.currentLevel)}const c=this.observedCycleId?this.getCycleById(this.observedCycleId):null;if(c&&c.alive){const v=c.boost.active?1:Math.max(0,Math.min(.6,(c.speedMultiplier-1)/.35));this.cameraController.updateChase(this.sceneRenderer.camera,c.pos,c.fwd,c.up,t,this.currentLevel,v),this.sceneRenderer.updateHeroLight(c.pos,c.fwd,c.up)}else this.cameraController.updateDerezHold(this.sceneRenderer.camera,t,this.currentLevel);const h=!!(c&&c.alive),u=!!(h&&c.boost.active);this.audio.setMusicMode("playing",u),this.audio.updateEngine(h,u,h?Math.abs(c.steerInput):0);const d=c??r??this.cycles[0],f=i.filter(v=>v.alive).length,m=Math.max(0,qe-this.mpElapsed);d&&(this.hud.updateGameplay({round:this.round,levelShortName:this.currentLevel.shortName,levelAccentCss:this.currentLevel.accentCss,zoneLabel:h?d.activeZoneLabel:null,aliveCount:f,totalCount:this.cycles.length,elapsed:this.mpElapsed,boostActive:d.boost.active,boostRemaining:d.boost.remainingSec,boostCharge:d.boost.charge,boostLockRemaining:m,steer:h?d.steerInput:0}),this.radar.render(this.cycles.map(v=>({pos:v.pos,cssColor:v.config.cssColor,alive:v.alive,isFocused:v.config.id===d.config.id,trailStrokes:v.radarStrokes})),d.fwd,d.up,this.currentLevel)),this.hud.updateSpectator({active:l.isSpectating,isHoldingDerez:l.isHoldingDerez,isJoiningNextRound:this.mpWaitingForNextRound,targetName:l.target?.name??null,targetColor:l.target?.cssColor??null,targetControlType:l.target?.controlType??null,index:l.index,total:l.total,canForceNextRound:this.mpCanForceNextRound,aliveHumansCount:i.filter(v=>v.alive&&v.controlType!=="ai").length}),this.arena.update(this.totalTime,this.audio.getBeatPulse(),this.cyclesToArenaData())}exposeDebugHandle(){const t=window;t.__LIGHT_CYCLE__={setLevel:e=>{const n=typeof e=="number"?He[(Math.floor(e)%He.length+He.length)%He.length]:Cr(e);this.startLevelOffset=n.index,this.round=1,this.hud.setSelectedLevelChip(n.index),this.resetArena(),this.mode==="playing"&&this.hud.showLevelBanner(this.currentLevel,this.round)},getState:()=>{const e=this.getLocalCycle()??this.cycles[0],n=this.getParticipantSummaries();return{mode:this.mode,round:this.round,levelId:this.currentLevel.id,levelName:this.currentLevel.name,levelIndex:this.currentLevel.index,zoneLabel:e.activeZoneLabel,countdownRemaining:this.countdownRemaining,boostLockRemaining:Math.max(0,qe-this.roundManager.getElapsed()),elapsed:this.roundManager.getElapsed(),aliveCount:n.filter(i=>i.alive).length,spectating:this.spectator.isActive(),observedCycleId:this.observedCycleId,canForceNextRound:this.roundManager.canForceNextRound(n),participants:n,player:{alive:e.alive,boostActive:e.boost.active,boostRemaining:e.boost.remainingSec,boostCharge:e.boost.charge,boostsUsed:e.boostsUsed,steerInput:e.steerInput,speedMultiplier:e.speedMultiplier,pos:{x:e.pos.x,y:e.pos.y,z:e.pos.z,sdf:this.currentLevel.signedDistance(e.pos)},trailSegments:e.trail.segments.length}}}}}}const b_=new E_;b_.start();
//# sourceMappingURL=index-CvDXai9e.js.map
