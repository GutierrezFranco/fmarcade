(()=>{var ic="160";var Ju=0,Pc=1,$u=2;var fa=1,Ku=2,Ai=3,ji=0,wn=1,vn=2;var Ji=0,tr=1,Hn=2,Ic=3,Lc=4,ju=5,ms=100,Qu=101,ed=102,Dc=103,Uc=104,td=200,nd=201,id=202,sd=203,hl=204,ul=205,rd=206,od=207,ad=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,pd=0,md=1,gd=2,Uo=3,xd=4,_d=5,yd=6,vd=7,fu=0,Md=1,Ed=2,$i=0,Sd=1,bd=2,wd=3,sc=4,Td=5,Ad=6;var pu=300,sr=301,rr=302,Nr=303,dl=304,pa=306,Qi=1e3,Bn=1001,fl=1002,_n=1003,Nc=1004;var Ra=1005;var gn=1006,Rd=1007;var or=1008;var Ki=1009,Cd=1010,Pd=1011,rc=1012,mu=1013,Zi=1014,Xn=1015,pi=1016,gu=1017,xu=1018,_s=1020,Id=1021,ti=1023,Ld=1024,Dd=1025,ys=1026,ar=1027,Ud=1028,_u=1029,Nd=1030,yu=1031,vu=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Oc=35840,Fc=35841,Bc=35842,Hc=35843,Mu=36196,zc=37492,kc=37496,Gc=37808,Vc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,Jc=37815,$c=37816,Kc=37817,jc=37818,Qc=37819,eh=37820,th=37821,Da=36492,nh=36494,ih=36495,Od=36283,sh=36284,rh=36285,oh=36286;var No=2300,Oo=2301,Ua=2302,ah=2400,lh=2401,ch=2402;var Eu=3e3,vs=3001,Fd=3200,Bd=3201,Su=0,Hd=1,Wn="",Qt="srgb",ni="srgb-linear",oc="display-p3",ma="display-p3-linear",Fo="linear",qt="srgb",Bo="rec709",Ho="p3";var Is=7680;var hh=519,zd=512,kd=513,Gd=514,bu=515,Vd=516,Wd=517,Xd=518,qd=519,pl=35044;var uh="300 es",ml=1035,Pi=2e3,zo=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,Rr=Math.PI/180,Or=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function ac(i,e){return(i%e+e)%e}function Yd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function Jd(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function $d(i,e=1){return e-Math.abs(ac(i,e*2)-e)}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ef(i,e){return i+Math.random()*(e-i)}function tf(i){return i*(.5-Math.random())}function nf(i){i!==void 0&&(dh=i);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sf(i){return i*Rr}function rf(i){return i*Or}function gl(i){return(i&i-1)===0&&i!==0}function of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ko(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function af(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var As={DEG2RAD:Rr,RAD2DEG:Or,generateUUID:fi,clamp:an,euclideanModulo:ac,mapLinear:Yd,inverseLerp:Zd,lerp:Cr,damp:Jd,pingpong:$d,smoothstep:Kd,smootherstep:jd,randInt:Qd,randFloat:ef,randFloatSpread:tf,seededRandom:nf,degToRad:sf,radToDeg:rf,isPowerOfTwo:gl,ceilPowerOfTwo:of,floorPowerOfTwo:ko,setQuaternionFromProperEuler:af,normalize:Wt,denormalize:di},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],u=s[6],v=s[1],y=s[4],b=s[7],N=s[2],C=s[5],L=s[8];return r[0]=a*_+o*v+l*N,r[3]=a*p+o*y+l*C,r[6]=a*u+o*b+l*L,r[1]=c*_+h*v+d*N,r[4]=c*p+h*y+d*C,r[7]=c*u+h*b+d*L,r[2]=f*_+m*v+g*N,r[5]=f*p+m*y+g*C,r[8]=f*u+m*b+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Na=new wt;function wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Fr("canvas");return i.style.display="block",i}var fh={};function Pr(i){i in fh||(fh[i]=!0,console.warn(i))}var ph=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mh=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[ni]:{transfer:Fo,primaries:Bo,toReference:i=>i,fromReference:i=>i},[Qt]:{transfer:qt,primaries:Bo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ma]:{transfer:Fo,primaries:Ho,toReference:i=>i.applyMatrix3(mh),fromReference:i=>i.applyMatrix3(ph)},[oc]:{transfer:qt,primaries:Ho,toReference:i=>i.convertSRGBToLinear().applyMatrix3(mh),fromReference:i=>i.applyMatrix3(ph).convertLinearToSRGB()}},cf=new Set([ni,ma]),Xt={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=eo[e].toReference,s=eo[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return eo[i].primaries},getTransfer:function(i){return i===Wn?Fo:eo[i].transfer}};function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Go=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=Fr("canvas")),Ls.width=e.width,Ls.height=e.height;let n=Ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=nr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hf=0,Vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=fi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,Tn=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=gn,a=or,o=ti,l=Ki,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=fi(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===vs?Qt:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qt?vs:Eu}set encoding(e){Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===vs?Qt:Wn}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=pu;Tn.DEFAULT_ANISOTROPY=1;var Zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(m+1)/2,N=(u+1)/2,C=(h+f)/4,L=(d+_)/4,F=(g+p)/4;return y>b&&y>N?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=L/n):b>N?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=F/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=L/r,s=F/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends es{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===vs?Qt:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _l=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==m||h!==g){let p=1-o,u=l*f+c*m+h*g+d*_,v=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let N=Math.sqrt(y),C=Math.atan2(N,u*v);p=Math.sin(p*C)/N,o=Math.sin(o*C)/N}let b=o*v;if(l=l*p+f*b,c=c*p+m*b,h=h*p+g*b,d=d*p+_*b,p===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-o*m,e[t+2]=c*g+h*m+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new I,gh=new An,Li=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),no.subVectors(this.max,_r),Ds.subVectors(e.a,_r),Us.subVectors(e.b,_r),Ns.subVectors(e.c,_r),Vi.subVectors(Us,Ds),Wi.subVectors(Ns,Us),hs.subVectors(Ds,Ns);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-hs.z,hs.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,hs.z,0,-hs.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-hs.y,hs.x,0];return!Ha(t,Ds,Us,Ns,no)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,Ds,Us,Ns,no))?!1:(io.crossVectors(Vi,Wi),t=[io.x,io.y,io.z],Ha(t,Ds,Us,Ns,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,to=new Li,Ds=new I,Us=new I,Ns=new I,Vi=new I,Wi=new I,hs=new I,_r=new I,no=new I,io=new I,us=new I;function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var df=new Li,yr=new I,za=new I,Di=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(za)),this.expandByPoint(yr.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new I,ka=new I,so=new I,Xi=new I,Ga=new I,ro=new I,Va=new I,lr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ka.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(ka);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=Xi.dot(this.direction),l=-Xi.dot(so),c=Xi.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ka).addScaledVector(so,f),m}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){Ga.subVectors(t,e),ro.subVectors(n,e),Va.crossVectors(Ga,ro);let a=this.direction.dot(Va),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let l=o*this.direction.dot(ro.crossVectors(Xi,ro));if(l<0)return null;let c=o*this.direction.dot(Ga.cross(Xi));if(c<0||l+c>a)return null;let h=-o*Xi.dot(Va);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,m,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,d,f,m,g,_,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,_=c*d;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),qi.crossVectors(n,On),qi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),qi.crossVectors(n,On)),qi.normalize(),oo.crossVectors(On,qi),s[0]=qi.x,s[4]=oo.x,s[8]=On.x,s[1]=qi.y,s[5]=oo.y,s[9]=On.y,s[2]=qi.z,s[6]=oo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],v=n[3],y=n[7],b=n[11],N=n[15],C=s[0],L=s[4],F=s[8],E=s[12],w=s[1],V=s[5],K=s[9],de=s[13],O=s[2],X=s[6],q=s[10],pe=s[14],xe=s[3],fe=s[7],Se=s[11],Re=s[15];return r[0]=a*C+o*w+l*O+c*xe,r[4]=a*L+o*V+l*X+c*fe,r[8]=a*F+o*K+l*q+c*Se,r[12]=a*E+o*de+l*pe+c*Re,r[1]=h*C+d*w+f*O+m*xe,r[5]=h*L+d*V+f*X+m*fe,r[9]=h*F+d*K+f*q+m*Se,r[13]=h*E+d*de+f*pe+m*Re,r[2]=g*C+_*w+p*O+u*xe,r[6]=g*L+_*V+p*X+u*fe,r[10]=g*F+_*K+p*q+u*Se,r[14]=g*E+_*de+p*pe+u*Re,r[3]=v*C+y*w+b*O+N*xe,r[7]=v*L+y*V+b*X+N*fe,r[11]=v*F+y*K+b*q+N*Se,r[15]=v*E+y*de+b*pe+N*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*m-n*l*m)+_*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+p*(+t*c*d-t*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],v=d*p*c-_*f*c+_*l*m-o*p*m-d*l*u+o*f*u,y=g*f*c-h*p*c-g*l*m+a*p*m+h*l*u-a*f*u,b=h*_*c-g*d*c+g*o*m-a*_*m-h*o*u+a*d*u,N=g*d*l-h*_*l-g*o*f+a*_*f+h*o*p-a*d*p,C=t*v+n*y+s*b+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=v*L,e[1]=(_*f*r-d*p*r-_*s*m+n*p*m+d*s*u-n*f*u)*L,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*u+n*l*u)*L,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*m-n*l*m)*L,e[4]=y*L,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*u+t*f*u)*L,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*u-t*l*u)*L,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*L,e[8]=b*L,e[9]=(g*d*r-h*_*r-g*n*m+t*_*m+h*n*u-t*d*u)*L,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*u+t*o*u)*L,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*m-t*o*m)*L,e[12]=N*L,e[13]=(h*_*s-g*d*s+g*n*f-t*_*f-h*n*p+t*d*p)*L,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*p-t*o*p)*L,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,g=r*d,_=a*h,p=a*d,u=o*d,v=l*c,y=l*h,b=l*d,N=n.x,C=n.y,L=n.z;return s[0]=(1-(_+u))*N,s[1]=(m+b)*N,s[2]=(g-y)*N,s[3]=0,s[4]=(m-b)*C,s[5]=(1-(f+u))*C,s[6]=(p+v)*C,s[7]=0,s[8]=(g+y)*L,s[9]=(p-v)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,h=1/a,d=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===Pi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zo)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pi){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,_;if(o===Pi)g=(a+r)*d,_=-2*d;else if(o===zo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new I,Qn=new kt,ff=new I(0,0,0),pf=new I(1,1,1),qi=new I,oo=new I,On=new I,xh=new kt,_h=new An,Ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mf=0,yh=new I,Fs=new An,Si=new kt,ao=new I,vr=new I,gf=new I,xf=new An,vh=new I(1,0,0),Mh=new I(0,1,0),Eh=new I(0,0,1),_f={type:"added"},yf={type:"removed"},Ht=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ui,n=new An,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new wt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(vr,ao,this.up):Si.lookAt(ao,vr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Si),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_f)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new I,bi=new I,Wa=new I,wi=new I,Bs=new I,Hs=new I,Sh=new I,Xa=new I,qa=new I,Ya=new I,lo=!1,xs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),bi.subVectors(n,t),Wa.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(bi),l=ei.dot(Wa),c=bi.dot(bi),h=bi.dot(Wa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(e,t,n,s,r,a,o,l){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),bi.subVectors(e,t),ei.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ei.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Hs.subVectors(r,n),Xa.subVectors(e,n);let l=Bs.dot(Xa),c=Hs.dot(Xa);if(l<=0&&c<=0)return t.copy(n);qa.subVectors(e,s);let h=Bs.dot(qa),d=Hs.dot(qa);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Bs,a);Ya.subVectors(e,r);let m=Bs.dot(Ya),g=Hs.dot(Ya);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Hs,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Sh.subVectors(r,s),o=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(Sh,o);let u=1/(p+_+f);return a=_*u,o=f*u,t.copy(n).addScaledVector(Bs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Xt.workingColorSpace){if(e=ac(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Za(a,r,e+1/3),this.g=Za(a,r,e),this.b=Za(a,r,e-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Xt.fromWorkingColorSpace(bn.copy(this),e),Math.round(an(bn.r*255,0,255))*65536+Math.round(an(bn.g*255,0,255))*256+Math.round(an(bn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Qt){Xt.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(co);let n=Cr(Yi.h,co.h,t),s=Cr(Yi.s,co.s,t),r=Cr(Yi.l,co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ut;ut.NAMES=Tu;var vf=0,mi=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=tr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ii=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ci=Mf();function Mf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ef(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=an(i,-65504,65504),Ci.floatView[0]=i;let e=Ci.uint32View[0],t=e>>23&511;return Ci.baseTable[t]+((e&8388607)>>Ci.shiftTable[t])}function Sf(i){let e=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[e]+(i&1023)]+Ci.exponentTable[e],Ci.floatView[0]}var jr={toHalfFloat:Ef,fromHalfFloat:Sf},on=new I,ho=new be,ln=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}};var Xo=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}};var bf=0,Vn=new kt,Ja=new Ht,zs=new I,Fn=new Li,Mr=new Li,mn=new I,jt=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?qo:Xo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Fn.min,Mr.min),Fn.expandByPoint(mn),mn.addVectors(Fn.max,Mr.max),Fn.expandByPoint(mn)):(Fn.expandByPoint(Mr.min),Fn.expandByPoint(Mr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),mn.add(zs)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new I,h[w]=new I;let d=new I,f=new I,m=new I,g=new be,_=new be,p=new be,u=new I,v=new I;function y(w,V,K){d.fromArray(s,w*3),f.fromArray(s,V*3),m.fromArray(s,K*3),g.fromArray(a,w*2),_.fromArray(a,V*2),p.fromArray(a,K*2),f.sub(d),m.sub(d),_.sub(g),p.sub(g);let de=1/(_.x*p.y-p.x*_.y);isFinite(de)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(de),v.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(de),c[w].add(u),c[V].add(u),c[K].add(u),h[w].add(v),h[V].add(v),h[K].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,V=b.length;w<V;++w){let K=b[w],de=K.start,O=K.count;for(let X=de,q=de+O;X<q;X+=3)y(n[X+0],n[X+1],n[X+2])}let N=new I,C=new I,L=new I,F=new I;function E(w){L.fromArray(r,w*3),F.copy(L);let V=c[w];N.copy(V),N.sub(L.multiplyScalar(L.dot(V))).normalize(),C.crossVectors(F,V);let de=C.dot(h[w])<0?-1:1;l[w*4]=N.x,l[w*4+1]=N.y,l[w*4+2]=N.z,l[w*4+3]=de}for(let w=0,V=b.length;w<V;++w){let K=b[w],de=K.start,O=K.count;for(let X=de,q=de+O;X<q;X+=3)E(n[X+0]),E(n[X+1]),E(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new ln(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new kt,ds=new lr,uo=new Di,wh=new I,ks=new I,Gs=new I,Vs=new I,$a=new I,fo=new I,po=new be,mo=new be,go=new be,Th=new I,Ah=new I,Rh=new I,xo=new I,_o=new I,he=class extends Ht{constructor(e=new jt,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&($a.fromBufferAttribute(d,e),a?fo.addScaledVector($a,h):fo.addScaledVector($a.sub(t),h))}t.add(fo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(uo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(uo,wh)===null||ds.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),ds.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,N=y;b<N;b+=3){let C=o.getX(b),L=o.getX(b+1),F=o.getX(b+2);s=yo(this,u,e,n,c,h,d,C,L,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let v=o.getX(p),y=o.getX(p+1),b=o.getX(p+2);s=yo(this,a,e,n,c,h,d,v,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,N=y;b<N;b+=3){let C=b,L=b+1,F=b+2;s=yo(this,u,e,n,c,h,d,C,L,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let v=p,y=p+1,b=p+2;s=yo(this,a,e,n,c,h,d,v,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wf(i,e,t,n,s,r,a,o){let l;if(e.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_o);return c<t.near||c>t.far?null:{distance:c,point:_o.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ks),i.getVertexPosition(l,Gs),i.getVertexPosition(c,Vs);let h=wf(i,e,t,n,ks,Gs,Vs,xo);if(h){s&&(po.fromBufferAttribute(s,o),mo.fromBufferAttribute(s,l),go.fromBufferAttribute(s,c),h.uv=xs.getInterpolation(xo,ks,Gs,Vs,po,mo,go,new be)),r&&(po.fromBufferAttribute(r,o),mo.fromBufferAttribute(r,l),go.fromBufferAttribute(r,c),h.uv1=xs.getInterpolation(xo,ks,Gs,Vs,po,mo,go,new be),h.uv2=h.uv1),a&&(Th.fromBufferAttribute(a,o),Ah.fromBufferAttribute(a,l),Rh.fromBufferAttribute(a,c),h.normal=xs.getInterpolation(xo,ks,Gs,Vs,Th,Ah,Rh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};xs.getNormal(ks,Gs,Vs,d.normal),h.face=d}return h}var et=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2));function g(_,p,u,v,y,b,N,C,L,F,E){let w=b/L,V=N/F,K=b/2,de=N/2,O=C/2,X=L+1,q=F+1,pe=0,xe=0,fe=new I;for(let Se=0;Se<q;Se++){let Re=Se*V-de;for(let k=0;k<X;k++){let P=k*w-K;fe[_]=P*v,fe[p]=Re*y,fe[u]=O,c.push(fe.x,fe.y,fe.z),fe[_]=0,fe[p]=0,fe[u]=C>0?1:-1,h.push(fe.x,fe.y,fe.z),d.push(k/L),d.push(1-Se/F),pe+=1}}for(let Se=0;Se<F;Se++)for(let Re=0;Re<L;Re++){let k=f+Re+X*Se,P=f+Re+X*(Se+1),B=f+(Re+1)+X*(Se+1),W=f+(Re+1)+X*Se;l.push(k,P,W),l.push(P,B,W),xe+=6}o.addGroup(m,xe,E),m+=xe,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function Tf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Au(i){return i.getRenderTarget()===null?i.outputColorSpace:Xt.workingColorSpace}var lc={clone:cr,merge:Pn},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yo=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yn=class extends Yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,yl=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new yn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new yn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new yn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new yn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new yn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zo=class extends Tn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:sr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===vs?Qt:Wn),this.texture=new Zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new he(s,r),o=t.minFilter;return t.minFilter===or&&(t.minFilter=gn),new yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ka=new I,Cf=new I,Pf=new wt,Ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ka.subVectors(n,t).cross(Cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pf.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Di,vo=new I,Hr=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],v=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,p-m,b-u).normalize(),n[1].setComponents(l+r,f+c,p+m,b+u).normalize(),n[2].setComponents(l+a,f+h,p+g,b+v).normalize(),n[3].setComponents(l-a,f-h,p-g,b-v).normalize(),n[4].setComponents(l-o,f-d,p-_,b-y).normalize(),t===Pi)n[5].setComponents(l+o,f+d,p+_,b+y).normalize();else if(t===zo)n[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ru(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function If(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,f),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,d){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let u=g[_];t?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var en=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){let v=u*f-a;for(let y=0;y<c;y++){let b=y*d-r;g.push(b,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let y=v+c*u,b=v+c*(u+1),N=v+1+c*(u+1),C=v+1+c*u;m.push(y,b,C),m.push(b,N,C)}this.setIndex(m),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,hp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Ip=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Lp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Hm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qm=`#define PHONG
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
}`,e0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,r0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,a0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,h0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Of,alphatest_pars_fragment:Ff,aomap_fragment:Bf,aomap_pars_fragment:Hf,batching_pars_vertex:zf,batching_vertex:kf,begin_vertex:Gf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:ep,common:tp,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:op,emissivemap_pars_fragment:ap,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:_p,gradientmap_pars_fragment:yp,lightmap_fragment:vp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Rp,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Bp,map_fragment:Hp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:Jp,normal_fragment_maps:$p,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:om,premultiplied_alpha_fragment:am,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:_m,skinning_vertex:ym,skinnormal_vertex:vm,specularmap_fragment:Mm,specularmap_pars_fragment:Em,tonemapping_fragment:Sm,tonemapping_pars_fragment:bm,transmission_fragment:wm,transmission_pars_fragment:Tm,uv_pars_fragment:Am,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Om,depth_vert:Fm,depth_frag:Bm,distanceRGBA_vert:Hm,distanceRGBA_frag:zm,equirect_vert:km,equirect_frag:Gm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:Jm,meshmatcap_frag:$m,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:o0,shadow_vert:a0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},Ge={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ui={basic:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Pn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Pn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Pn([Ge.points,Ge.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Pn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Pn([Ge.common,Ge.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Pn([Ge.sprite,Ge.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Pn([Ge.common,Ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Pn([Ge.lights,Ge.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ui.physical={uniforms:Pn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Mo={r:0,b:0,g:0};function u0(i,e,t,n,s,r,a){let o=new ut(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function g(p,u){let v=!1,y=u.isScene===!0?u.background:null;y&&y.isTexture&&(y=(u.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===pa)?(h===void 0&&(h=new he(new et(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:cr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Xt.getTransfer(y.colorSpace)!==qt,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new he(new en(2,2),new si({name:"BackgroundMaterial",uniforms:cr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,u){p.getRGB(Mo,Au(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(p,u=1){o.set(p),l=u,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:g}}function d0(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function d(O,X,q,pe,xe){let fe=!1;if(a){let Se=_(pe,q,X);c!==Se&&(c=Se,m(c.object)),fe=u(O,pe,q,xe),fe&&v(O,pe,q,xe)}else{let Se=X.wireframe===!0;(c.geometry!==pe.id||c.program!==q.id||c.wireframe!==Se)&&(c.geometry=pe.id,c.program=q.id,c.wireframe=Se,fe=!0)}xe!==null&&t.update(xe,i.ELEMENT_ARRAY_BUFFER),(fe||h)&&(h=!1,F(O,X,q,pe),xe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(xe).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function g(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function _(O,X,q){let pe=q.wireframe===!0,xe=o[O.id];xe===void 0&&(xe={},o[O.id]=xe);let fe=xe[X.id];fe===void 0&&(fe={},xe[X.id]=fe);let Se=fe[pe];return Se===void 0&&(Se=p(f()),fe[pe]=Se),Se}function p(O){let X=[],q=[],pe=[];for(let xe=0;xe<s;xe++)X[xe]=0,q[xe]=0,pe[xe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:q,attributeDivisors:pe,object:O,attributes:{},index:null}}function u(O,X,q,pe){let xe=c.attributes,fe=X.attributes,Se=0,Re=q.getAttributes();for(let k in Re)if(Re[k].location>=0){let B=xe[k],W=fe[k];if(W===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(W=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(W=O.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;Se++}return c.attributesNum!==Se||c.index!==pe}function v(O,X,q,pe){let xe={},fe=X.attributes,Se=0,Re=q.getAttributes();for(let k in Re)if(Re[k].location>=0){let B=fe[k];B===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(B=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(B=O.instanceColor));let W={};W.attribute=B,B&&B.data&&(W.data=B.data),xe[k]=W,Se++}c.attributes=xe,c.attributesNum=Se,c.index=pe}function y(){let O=c.newAttributes;for(let X=0,q=O.length;X<q;X++)O[X]=0}function b(O){N(O,0)}function N(O,X){let q=c.newAttributes,pe=c.enabledAttributes,xe=c.attributeDivisors;q[O]=1,pe[O]===0&&(i.enableVertexAttribArray(O),pe[O]=1),xe[O]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,X),xe[O]=X)}function C(){let O=c.newAttributes,X=c.enabledAttributes;for(let q=0,pe=X.length;q<pe;q++)X[q]!==O[q]&&(i.disableVertexAttribArray(q),X[q]=0)}function L(O,X,q,pe,xe,fe,Se){Se===!0?i.vertexAttribIPointer(O,X,q,xe,fe):i.vertexAttribPointer(O,X,q,pe,xe,fe)}function F(O,X,q,pe){if(n.isWebGL2===!1&&(O.isInstancedMesh||pe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let xe=pe.attributes,fe=q.getAttributes(),Se=X.defaultAttributeValues;for(let Re in fe){let k=fe[Re];if(k.location>=0){let P=xe[Re];if(P===void 0&&(Re==="instanceMatrix"&&O.instanceMatrix&&(P=O.instanceMatrix),Re==="instanceColor"&&O.instanceColor&&(P=O.instanceColor)),P!==void 0){let B=P.normalized,W=P.itemSize,Z=t.get(P);if(Z===void 0)continue;let ie=Z.buffer,Te=Z.type,Ce=Z.bytesPerElement,De=n.isWebGL2===!0&&(Te===i.INT||Te===i.UNSIGNED_INT||P.gpuType===mu);if(P.isInterleavedBufferAttribute){let Fe=P.data,U=Fe.stride,Pe=P.offset;if(Fe.isInstancedInterleavedBuffer){for(let me=0;me<k.locationSize;me++)N(k.location+me,Fe.meshPerAttribute);O.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let me=0;me<k.locationSize;me++)b(k.location+me);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let me=0;me<k.locationSize;me++)L(k.location+me,W/k.locationSize,Te,B,U*Ce,(Pe+W/k.locationSize*me)*Ce,De)}else{if(P.isInstancedBufferAttribute){for(let Fe=0;Fe<k.locationSize;Fe++)N(k.location+Fe,P.meshPerAttribute);O.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Fe=0;Fe<k.locationSize;Fe++)b(k.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Fe=0;Fe<k.locationSize;Fe++)L(k.location+Fe,W/k.locationSize,Te,B,W*Ce,W/k.locationSize*Fe*Ce,De)}}else if(Se!==void 0){let B=Se[Re];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(k.location,B);break;case 3:i.vertexAttrib3fv(k.location,B);break;case 4:i.vertexAttrib4fv(k.location,B);break;default:i.vertexAttrib1fv(k.location,B)}}}}C()}function E(){K();for(let O in o){let X=o[O];for(let q in X){let pe=X[q];for(let xe in pe)g(pe[xe].object),delete pe[xe];delete X[q]}delete o[O]}}function w(O){if(o[O.id]===void 0)return;let X=o[O.id];for(let q in X){let pe=X[q];for(let xe in pe)g(pe[xe].object),delete pe[xe];delete X[q]}delete o[O.id]}function V(O){for(let X in o){let q=o[X];if(q[O.id]===void 0)continue;let pe=q[O.id];for(let xe in pe)g(pe[xe].object),delete pe[xe];delete q[O.id]}}function K(){de(),h=!0,c!==l&&(c=l,m(c.object))}function de(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:K,resetDefaultState:de,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:V,initAttributes:y,enableAttribute:b,disableUnusedAttributes:C}}function f0(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function p0(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=a||e.has("OES_texture_float"),N=y&&b,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:N,maxSamples:C}}function m0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ri,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,b=u.clippingState||null;l.value=b,b=h(g,f,y,m);for(let N=0;N!==y;++N)b[N]=t[N];u.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let u=m+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<u)&&(p=new Float32Array(u));for(let y=0,b=m;y!==_;++y,b+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function g0(i){let e=new WeakMap;function t(a,o){return o===Nr?a.mapping=sr:o===dl&&(a.mapping=rr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Nr||o===dl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vl(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jo=class extends Yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},js=4,Ch=[.125,.215,.35,.446,.526,.582],gs=20,ja=new Jo,Ph=new ut,Qa=null,el=0,tl=0,ps=(1+Math.sqrt(5))/2,qs=1/ps,Ih=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ps,qs),new I(0,ps,-qs),new I(qs,0,ps),new I(-qs,0,ps),new I(ps,qs,0),new I(-ps,qs,0)],ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,el,tl),e.scissorTest=!1,Eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:pi,format:ti,colorSpace:ni,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=_0(r,e,t)}return s}_compileMaterial(e){let t=new he(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,n,s){let o=new yn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ph),h.toneMapping=$i,h.autoClear=!1;let m=new ii({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new he(new et,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Ph),_=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):v===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let y=this._cubeSize;Eo(s,v*y,u>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Eo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ja)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ih[(s-1)%Ih.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new he(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):gs;p>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gs}`);let u=[],v=0;for(let L=0;L<gs;++L){let F=L/_,E=Math.exp(-F*F/2);u.push(E),L===0?v+=E:L<p&&(v+=2*E)}for(let L=0;L<u.length;L++)u[L]=u[L]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],N=3*b*(s>y-js?s-y+js:0),C=4*(this._cubeSize-b);Eo(t,N,C,3*b,2*b),l.setRenderTarget(t),l.render(d,ja)}};function x0(i){let e=[],t=[],n=[],s=i,r=i-js+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-js?l=Ch[a-i+js-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,u=1,v=new Float32Array(_*g*m),y=new Float32Array(p*g*m),b=new Float32Array(u*g*m);for(let C=0;C<m;C++){let L=C%3*2/3-1,F=C>2?0:-1,E=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];v.set(E,_*g*C),y.set(f,p*g*C);let w=[C,C,C,C,C,C];b.set(w,u*g*C)}let N=new jt;N.setAttribute("position",new ln(v,_)),N.setAttribute("uv",new ln(y,p)),N.setAttribute("faceIndex",new ln(b,u)),e.push(N),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(i,e,t){let n=new Ii(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _0(i,e,t){let n=new Float32Array(gs),s=new I(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Dh(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Uh(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function y0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Nr||l===dl,h=l===sr||l===rr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new ts(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new ts(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function v0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,g=d.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let y=0,b=v.length;y<b;y+=3){let N=v[y+0],C=v[y+1],L=v[y+2];f.push(N,C,C,L,L,N)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let N=y+0,C=y+1,L=y+2;f.push(N,C,C,L,L,N)}}else return;let p=new(wu(f)?qo:Xo)(f,1);p.version=_;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function E0(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),t.update(g,r,1)}function d(m,g,_){if(_===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,o,m*l,_),t.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,_);let u=0;for(let v=0;v<_;v++)u+=g[v];t.update(u,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function S0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function b0(i,e){return i[0]-e[0]}function w0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function T0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Zt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let O=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",O)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,N=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],F=0;v===!0&&(F=1),y===!0&&(F=2),b===!0&&(F=3);let E=h.attributes.position.count*F,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let V=new Float32Array(E*w*4*g),K=new Wo(V,E,w,g);K.type=Xn,K.needsUpdate=!0;let de=F*4;for(let X=0;X<g;X++){let q=N[X],pe=C[X],xe=L[X],fe=E*w*4*X;for(let Se=0;Se<q.count;Se++){let Re=Se*de;v===!0&&(a.fromBufferAttribute(q,Se),V[fe+Re+0]=a.x,V[fe+Re+1]=a.y,V[fe+Re+2]=a.z,V[fe+Re+3]=0),y===!0&&(a.fromBufferAttribute(pe,Se),V[fe+Re+4]=a.x,V[fe+Re+5]=a.y,V[fe+Re+6]=a.z,V[fe+Re+7]=0),b===!0&&(a.fromBufferAttribute(xe,Se),V[fe+Re+8]=a.x,V[fe+Re+9]=a.y,V[fe+Re+10]=a.z,V[fe+Re+11]=xe.itemSize===4?a.w:1)}}_={count:g,texture:K,size:new be(E,w)},r.set(h,_),h.addEventListener("dispose",O)}let p=0;for(let v=0;v<f.length;v++)p+=f[v];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<m;y++){let b=g[y];b[0]=y,b[1]=f[y]}g.sort(w0);for(let y=0;y<8;y++)y<m&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(b0);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let y=0;y<8;y++){let b=o[y],N=b[0],C=b[1];N!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+y)!==_[N]&&h.setAttribute("morphTarget"+y,_[N]),p&&h.getAttribute("morphNormal"+y)!==p[N]&&h.setAttribute("morphNormal"+y,p[N]),s[y]=C,u+=C):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",v),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function A0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var $o=class extends Tn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:ys,h!==ys&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=Zi),n===void 0&&h===ar&&(n=_s),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cu=new Tn,Pu=new $o(1,1);Pu.compareFunction=bu;var Iu=new Wo,Lu=new _l,Du=new Zo,Nh=[],Oh=[],Fh=new Float32Array(16),Bh=new Float32Array(9),Hh=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ga(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function L0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),un(t,n)}}function D0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),un(t,n)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),un(t,n)}}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function H0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function V0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Pu:Cu;t.setTexture2D(e||r,s)}function W0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Du,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Iu,s)}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return O0;case 35668:case 35672:return F0;case 35669:case 35673:return B0;case 5125:return H0;case 36294:return z0;case 36295:return k0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function Z0(i,e){i.uniform1fv(this.addr,e)}function J0(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function $0(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function K0(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function j0(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q0(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eg(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tg(i,e){i.uniform1iv(this.addr,e)}function ng(i,e){i.uniform2iv(this.addr,e)}function ig(i,e){i.uniform3iv(this.addr,e)}function sg(i,e){i.uniform4iv(this.addr,e)}function rg(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function ag(i,e){i.uniform3uiv(this.addr,e)}function lg(i,e){i.uniform4uiv(this.addr,e)}function cg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cu,r[a])}function hg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function ug(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Du,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Iu,r[a])}function fg(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return $0;case 35666:return K0;case 35674:return j0;case 35675:return Q0;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y0(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}},Sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function pg(i,e,t){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zh(t,c===void 0?new Ml(o,i,e):new El(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Sl(o),zh(t,d)),t=d}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mg=37297,gg=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function _g(i){let e=Xt.getPrimaries(Xt.workingColorSpace),t=Xt.getPrimaries(i),n;switch(e===t?n="":e===Ho&&t===Bo?n="LinearDisplayP3ToLinearSRGB":e===Bo&&t===Ho&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case ma:return[n,"LinearTransferOETF"];case Qt:case oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Gh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xg(i.getShaderSource(e),a)}else return s}function yg(i,e){let t=_g(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function vg(i,e){let t;switch(e){case Sd:t="Linear";break;case bd:t="Reinhard";break;case wd:t="OptimizedCineon";break;case sc:t="ACESFilmic";break;case Ad:t="AgX";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qs).join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qs).join(`
`)}function Sg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qs(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(wg,Ag)}var Tg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ag(i,e){let t=Mt[e];if(t===void 0){let n=Tg.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Rg,Cg)}function Cg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function Ug(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ng(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Pg(t),c=Ig(t),h=Lg(t),d=Dg(t),f=Ug(t),m=t.isWebGL2?"":Mg(t),g=Eg(t),_=Sg(r),p=s.createProgram(),u,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qs).join(`
`),u.length>0&&(u+=`
`),v=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qs).join(`
`),v.length>0&&(v+=`
`)):(u=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),v=[m,qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Mt.tonemapping_pars_fragment:"",t.toneMapping!==$i?vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=bl(a),a=Vh(a,t),a=Wh(a,t),o=bl(o),o=Vh(o,t),o=Wh(o,t),a=Xh(a),o=Xh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+u+a,N=y+v+o,C=kh(s,s.VERTEX_SHADER,b),L=kh(s,s.FRAGMENT_SHADER,N);s.attachShader(p,C),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function F(K){if(i.debug.checkShaderErrors){let de=s.getProgramInfoLog(p).trim(),O=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(L).trim(),q=!0,pe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,L);else{let xe=Gh(s,C,"vertex"),fe=Gh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+de+`
`+xe+`
`+fe)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(O===""||X==="")&&(pe=!1);pe&&(K.diagnostics={runnable:q,programLog:de,vertexShader:{log:O,prefix:u},fragmentShader:{log:X,prefix:v}})}s.deleteShader(C),s.deleteShader(L),E=new ir(s,p),w=bg(s,p)}let E;this.getUniforms=function(){return E===void 0&&F(this),E};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(p,mg)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=L,this}var Og=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Fg(i,e,t,n,s,r,a){let o=new Br,l=new wl,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function p(E,w,V,K,de){let O=K.fog,X=de.geometry,q=E.isMeshStandardMaterial?K.environment:null,pe=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),xe=pe&&pe.mapping===pa?pe.image.height:null,fe=g[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Re=Se!==void 0?Se.length:0,k=0;X.morphAttributes.position!==void 0&&(k=1),X.morphAttributes.normal!==void 0&&(k=2),X.morphAttributes.color!==void 0&&(k=3);let P,B,W,Z;if(fe){let Qe=ui[fe];P=Qe.vertexShader,B=Qe.fragmentShader}else P=E.vertexShader,B=E.fragmentShader,l.update(E),W=l.getVertexShaderID(E),Z=l.getFragmentShaderID(E);let ie=i.getRenderTarget(),Te=de.isInstancedMesh===!0,Ce=de.isBatchedMesh===!0,De=!!E.map,Fe=!!E.matcap,U=!!pe,Pe=!!E.aoMap,me=!!E.lightMap,we=!!E.bumpMap,_e=!!E.normalMap,ze=!!E.displacementMap,Ne=!!E.emissiveMap,T=!!E.metalnessMap,M=!!E.roughnessMap,Y=E.anisotropy>0,ce=E.clearcoat>0,ve=E.iridescence>0,Me=E.sheen>0,Be=E.transmission>0,Ie=Y&&!!E.anisotropyMap,ue=ce&&!!E.clearcoatMap,tt=ce&&!!E.clearcoatNormalMap,je=ce&&!!E.clearcoatRoughnessMap,Ae=ve&&!!E.iridescenceMap,ft=ve&&!!E.iridescenceThicknessMap,at=Me&&!!E.sheenColorMap,ot=Me&&!!E.sheenRoughnessMap,Ze=!!E.specularMap,Ye=!!E.specularColorMap,nt=!!E.specularIntensityMap,Et=Be&&!!E.transmissionMap,Tt=Be&&!!E.thicknessMap,mt=!!E.gradientMap,ae=!!E.alphaMap,z=E.alphaTest>0,Oe=!!E.alphaHash,ye=!!E.extensions,it=!!X.attributes.uv1,Je=!!X.attributes.uv2,lt=!!X.attributes.uv3,St=$i;return E.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(St=i.toneMapping),{isWebGL2:h,shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:P,fragmentShader:B,defines:E.defines,customVertexShaderID:W,customFragmentShaderID:Z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ce,instancing:Te,instancingColor:Te&&de.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ni,map:De,matcap:Fe,envMap:U,envMapMode:U&&pe.mapping,envMapCubeUVHeight:xe,aoMap:Pe,lightMap:me,bumpMap:we,normalMap:_e,displacementMap:f&&ze,emissiveMap:Ne,normalMapObjectSpace:_e&&E.normalMapType===Hd,normalMapTangentSpace:_e&&E.normalMapType===Su,metalnessMap:T,roughnessMap:M,anisotropy:Y,anisotropyMap:Ie,clearcoat:ce,clearcoatMap:ue,clearcoatNormalMap:tt,clearcoatRoughnessMap:je,iridescence:ve,iridescenceMap:Ae,iridescenceThicknessMap:ft,sheen:Me,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:Ze,specularColorMap:Ye,specularIntensityMap:nt,transmission:Be,transmissionMap:Et,thicknessMap:Tt,gradientMap:mt,opaque:E.transparent===!1&&E.blending===tr,alphaMap:ae,alphaTest:z,alphaHash:Oe,combine:E.combine,mapUv:De&&_(E.map.channel),aoMapUv:Pe&&_(E.aoMap.channel),lightMapUv:me&&_(E.lightMap.channel),bumpMapUv:we&&_(E.bumpMap.channel),normalMapUv:_e&&_(E.normalMap.channel),displacementMapUv:ze&&_(E.displacementMap.channel),emissiveMapUv:Ne&&_(E.emissiveMap.channel),metalnessMapUv:T&&_(E.metalnessMap.channel),roughnessMapUv:M&&_(E.roughnessMap.channel),anisotropyMapUv:Ie&&_(E.anisotropyMap.channel),clearcoatMapUv:ue&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:at&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(E.sheenRoughnessMap.channel),specularMapUv:Ze&&_(E.specularMap.channel),specularColorMapUv:Ye&&_(E.specularColorMap.channel),specularIntensityMapUv:nt&&_(E.specularIntensityMap.channel),transmissionMapUv:Et&&_(E.transmissionMap.channel),thicknessMapUv:Tt&&_(E.thicknessMap.channel),alphaMapUv:ae&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_e||Y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:it,vertexUv2s:Je,vertexUv3s:lt,pointsUvs:de.isPoints===!0&&!!X.attributes.uv&&(De||ae),fog:!!O,useFog:E.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:de.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:k,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,useLegacyLights:i._useLegacyLights,decodeVideoTexture:De&&E.map.isVideoTexture===!0&&Xt.getTransfer(E.map.colorSpace)===qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vn,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:ye&&E.extensions.derivatives===!0,extensionFragDepth:ye&&E.extensions.fragDepth===!0,extensionDrawBuffers:ye&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function u(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let V in E.defines)w.push(V),w.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(v(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function v(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function b(E){let w=g[E.type],V;if(w){let K=ui[w];V=lc.clone(K.uniforms)}else V=E.uniforms;return V}function N(E,w){let V;for(let K=0,de=c.length;K<de;K++){let O=c[K];if(O.cacheKey===w){V=O,++V.usedTimes;break}}return V===void 0&&(V=new Ng(i,w,E,r),c.push(V)),V}function C(E){if(--E.usedTimes===0){let w=c.indexOf(E);c[w]=c[c.length-1],c.pop(),E.destroy()}}function L(E){l.remove(E)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:b,acquireProgram:N,releaseProgram:C,releaseShaderCache:L,programs:c,dispose:F}}function Bg(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,m,g,_,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),e++,u}function o(d,f,m,g,_,p){let u=a(d,f,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,_,p){let u=a(d,f,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Hg),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ut};break;case"SpotLight":t={position:new I,direction:new I,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vg=0;function Wg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xg(i,e){let t=new kg,n=Gg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new kt,o=new kt;function l(h,d){let f=0,m=0,g=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let _=0,p=0,u=0,v=0,y=0,b=0,N=0,C=0,L=0,F=0,E=0;h.sort(Wg);let w=d===!0?Math.PI:1;for(let K=0,de=h.length;K<de;K++){let O=h[K],X=O.color,q=O.intensity,pe=O.distance,xe=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=X.r*q*w,m+=X.g*q*w,g+=X.b*q*w;else if(O.isLightProbe){for(let fe=0;fe<9;fe++)s.probe[fe].addScaledVector(O.sh.coefficients[fe],q);E++}else if(O.isDirectionalLight){let fe=t.get(O);if(fe.color.copy(O.color).multiplyScalar(O.intensity*w),O.castShadow){let Se=O.shadow,Re=n.get(O);Re.shadowBias=Se.bias,Re.shadowNormalBias=Se.normalBias,Re.shadowRadius=Se.radius,Re.shadowMapSize=Se.mapSize,s.directionalShadow[_]=Re,s.directionalShadowMap[_]=xe,s.directionalShadowMatrix[_]=O.shadow.matrix,b++}s.directional[_]=fe,_++}else if(O.isSpotLight){let fe=t.get(O);fe.position.setFromMatrixPosition(O.matrixWorld),fe.color.copy(X).multiplyScalar(q*w),fe.distance=pe,fe.coneCos=Math.cos(O.angle),fe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),fe.decay=O.decay,s.spot[u]=fe;let Se=O.shadow;if(O.map&&(s.spotLightMap[L]=O.map,L++,Se.updateMatrices(O),O.castShadow&&F++),s.spotLightMatrix[u]=Se.matrix,O.castShadow){let Re=n.get(O);Re.shadowBias=Se.bias,Re.shadowNormalBias=Se.normalBias,Re.shadowRadius=Se.radius,Re.shadowMapSize=Se.mapSize,s.spotShadow[u]=Re,s.spotShadowMap[u]=xe,C++}u++}else if(O.isRectAreaLight){let fe=t.get(O);fe.color.copy(X).multiplyScalar(q),fe.halfWidth.set(O.width*.5,0,0),fe.halfHeight.set(0,O.height*.5,0),s.rectArea[v]=fe,v++}else if(O.isPointLight){let fe=t.get(O);if(fe.color.copy(O.color).multiplyScalar(O.intensity*w),fe.distance=O.distance,fe.decay=O.decay,O.castShadow){let Se=O.shadow,Re=n.get(O);Re.shadowBias=Se.bias,Re.shadowNormalBias=Se.normalBias,Re.shadowRadius=Se.radius,Re.shadowMapSize=Se.mapSize,Re.shadowCameraNear=Se.camera.near,Re.shadowCameraFar=Se.camera.far,s.pointShadow[p]=Re,s.pointShadowMap[p]=xe,s.pointShadowMatrix[p]=O.shadow.matrix,N++}s.point[p]=fe,p++}else if(O.isHemisphereLight){let fe=t.get(O);fe.skyColor.copy(O.color).multiplyScalar(q*w),fe.groundColor.copy(O.groundColor).multiplyScalar(q*w),s.hemi[y]=fe,y++}}v>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let V=s.hash;(V.directionalLength!==_||V.pointLength!==p||V.spotLength!==u||V.rectAreaLength!==v||V.hemiLength!==y||V.numDirectionalShadows!==b||V.numPointShadows!==N||V.numSpotShadows!==C||V.numSpotMaps!==L||V.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=v,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=C+L-F,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=E,V.directionalLength=_,V.pointLength=p,V.spotLength=u,V.rectAreaLength=v,V.hemiLength=y,V.numDirectionalShadows=b,V.numPointShadows=N,V.numSpotShadows=C,V.numSpotMaps=L,V.numLightProbes=E,s.version=Vg++)}function c(h,d){let f=0,m=0,g=0,_=0,p=0,u=d.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let b=h[v];if(b.isDirectionalLight){let N=s.directional[f];N.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),f++}else if(b.isSpotLight){let N=s.spot[g];N.position.setFromMatrixPosition(b.matrixWorld),N.position.applyMatrix4(u),N.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),g++}else if(b.isRectAreaLight){let N=s.rectArea[_];N.position.setFromMatrixPosition(b.matrixWorld),N.position.applyMatrix4(u),o.identity(),a.copy(b.matrixWorld),a.premultiply(u),o.extractRotation(a),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let N=s.point[m];N.position.setFromMatrixPosition(b.matrixWorld),N.position.applyMatrix4(u),m++}else if(b.isHemisphereLight){let N=s.hemi[p];N.direction.setFromMatrixPosition(b.matrixWorld),N.direction.transformDirection(u),p++}}}return{setup:l,setupView:c,state:s}}function Jh(i,e){let t=new Xg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qg(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Jh(i,e),t.set(r,[l])):a>=o.length?(l=new Jh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Al=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`;function Jg(i,e,t){let n=new Hr,s=new be,r=new be,a=new Zt,o=new Al({depthPacking:Bd}),l=new Rl,c={},h=t.maxTextureSize,d={[ji]:wn,[wn]:ji,[vn]:vn},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Yg,fragmentShader:Zg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let u=this.type;this.render=function(C,L,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Ji),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let de=u!==Ai&&this.type===Ai,O=u===Ai&&this.type!==Ai;for(let X=0,q=C.length;X<q;X++){let pe=C[X],xe=pe.shadow;if(xe===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;s.copy(xe.mapSize);let fe=xe.getFrameExtents();if(s.multiply(fe),r.copy(xe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,xe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,xe.mapSize.y=r.y)),xe.map===null||de===!0||O===!0){let Re=this.type!==Ai?{minFilter:_n,magFilter:_n}:{};xe.map!==null&&xe.map.dispose(),xe.map=new Ii(s.x,s.y,Re),xe.map.texture.name=pe.name+".shadowMap",xe.camera.updateProjectionMatrix()}i.setRenderTarget(xe.map),i.clear();let Se=xe.getViewportCount();for(let Re=0;Re<Se;Re++){let k=xe.getViewport(Re);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),K.viewport(a),xe.updateMatrices(pe,Re),n=xe.getFrustum(),b(L,F,xe.camera,pe,this.type)}xe.isPointLightShadow!==!0&&this.type===Ai&&v(xe,F),xe.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(E,w,V)};function v(C,L){let F=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,F,f,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,F,m,_,null)}function y(C,L,F,E){let w=null,V=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)w=V;else if(w=F.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let K=w.uuid,de=L.uuid,O=c[K];O===void 0&&(O={},c[K]=O);let X=O[de];X===void 0&&(X=w.clone(),O[de]=X,L.addEventListener("dispose",N)),w=X}if(w.visible=L.visible,w.wireframe=L.wireframe,E===Ai?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let K=i.properties.get(w);K.light=F}return w}function b(C,L,F,E,w){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Ai)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let de=e.update(C),O=C.material;if(Array.isArray(O)){let X=de.groups;for(let q=0,pe=X.length;q<pe;q++){let xe=X[q],fe=O[xe.materialIndex];if(fe&&fe.visible){let Se=y(C,fe,E,w);C.onBeforeShadow(i,C,L,F,de,Se,xe),i.renderBufferDirect(F,null,de,Se,C,xe),C.onAfterShadow(i,C,L,F,de,Se,xe)}}}else if(O.visible){let X=y(C,O,E,w);C.onBeforeShadow(i,C,L,F,de,X,null),i.renderBufferDirect(F,null,de,X,C,null),C.onAfterShadow(i,C,L,F,de,X,null)}}let K=C.children;for(let de=0,O=K.length;de<O;de++)b(K[de],L,F,E,w)}function N(C){C.target.removeEventListener("dispose",N);for(let F in c){let E=c[F],w=C.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function $g(i,e,t){let n=t.isWebGL2;function s(){let z=!1,Oe=new Zt,ye=null,it=new Zt(0,0,0,0);return{setMask:function(Je){ye!==Je&&!z&&(i.colorMask(Je,Je,Je,Je),ye=Je)},setLocked:function(Je){z=Je},setClear:function(Je,lt,St,rt,Qe){Qe===!0&&(Je*=rt,lt*=rt,St*=rt),Oe.set(Je,lt,St,rt),it.equals(Oe)===!1&&(i.clearColor(Je,lt,St,rt),it.copy(Oe))},reset:function(){z=!1,ye=null,it.set(-1,0,0,0)}}}function r(){let z=!1,Oe=null,ye=null,it=null;return{setTest:function(Je){Je?Ce(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(Je){Oe!==Je&&!z&&(i.depthMask(Je),Oe=Je)},setFunc:function(Je){if(ye!==Je){switch(Je){case pd:i.depthFunc(i.NEVER);break;case md:i.depthFunc(i.ALWAYS);break;case gd:i.depthFunc(i.LESS);break;case Uo:i.depthFunc(i.LEQUAL);break;case xd:i.depthFunc(i.EQUAL);break;case _d:i.depthFunc(i.GEQUAL);break;case yd:i.depthFunc(i.GREATER);break;case vd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Je}},setLocked:function(Je){z=Je},setClear:function(Je){it!==Je&&(i.clearDepth(Je),it=Je)},reset:function(){z=!1,Oe=null,ye=null,it=null}}}function a(){let z=!1,Oe=null,ye=null,it=null,Je=null,lt=null,St=null,rt=null,Qe=null;return{setTest:function(bt){z||(bt?Ce(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(bt){Oe!==bt&&!z&&(i.stencilMask(bt),Oe=bt)},setFunc:function(bt,Gt,fn){(ye!==bt||it!==Gt||Je!==fn)&&(i.stencilFunc(bt,Gt,fn),ye=bt,it=Gt,Je=fn)},setOp:function(bt,Gt,fn){(lt!==bt||St!==Gt||rt!==fn)&&(i.stencilOp(bt,Gt,fn),lt=bt,St=Gt,rt=fn)},setLocked:function(bt){z=bt},setClear:function(bt){Qe!==bt&&(i.clearStencil(bt),Qe=bt)},reset:function(){z=!1,Oe=null,ye=null,it=null,Je=null,lt=null,St=null,rt=null,Qe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,u=!1,v=null,y=null,b=null,N=null,C=null,L=null,F=null,E=new ut(0,0,0),w=0,V=!1,K=null,de=null,O=null,X=null,q=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xe=!1,fe=0,Se=i.getParameter(i.VERSION);Se.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Se)[1]),xe=fe>=1):Se.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Se)[1]),xe=fe>=2);let Re=null,k={},P=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),W=new Zt().fromArray(P),Z=new Zt().fromArray(B);function ie(z,Oe,ye,it){let Je=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ye;St++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(Oe,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Je):i.texImage2D(Oe+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Je);return lt}let Te={};Te[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Te[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(i.DEPTH_TEST),l.setFunc(Uo),Ne(!1),T(Pc),Ce(i.CULL_FACE),_e(Ji);function Ce(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function De(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function Fe(z,Oe){return m[z]!==Oe?(i.bindFramebuffer(z,Oe),m[z]=Oe,n&&(z===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Oe),z===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Oe)),!0):!1}function U(z,Oe){let ye=_,it=!1;if(z)if(ye=g.get(Oe),ye===void 0&&(ye=[],g.set(Oe,ye)),z.isWebGLMultipleRenderTargets){let Je=z.texture;if(ye.length!==Je.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,St=Je.length;lt<St;lt++)ye[lt]=i.COLOR_ATTACHMENT0+lt;ye.length=Je.length,it=!0}}else ye[0]!==i.COLOR_ATTACHMENT0&&(ye[0]=i.COLOR_ATTACHMENT0,it=!0);else ye[0]!==i.BACK&&(ye[0]=i.BACK,it=!0);it&&(t.isWebGL2?i.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function Pe(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let me={[ms]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};if(n)me[Dc]=i.MIN,me[Uc]=i.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(me[Dc]=z.MIN_EXT,me[Uc]=z.MAX_EXT)}let we={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(z,Oe,ye,it,Je,lt,St,rt,Qe,bt){if(z===Ji){u===!0&&(De(i.BLEND),u=!1);return}if(u===!1&&(Ce(i.BLEND),u=!0),z!==ju){if(z!==v||bt!==V){if((y!==ms||C!==ms)&&(i.blendEquation(i.FUNC_ADD),y=ms,C=ms),bt)switch(z){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,N=null,L=null,F=null,E.set(0,0,0),w=0,v=z,V=bt}return}Je=Je||Oe,lt=lt||ye,St=St||it,(Oe!==y||Je!==C)&&(i.blendEquationSeparate(me[Oe],me[Je]),y=Oe,C=Je),(ye!==b||it!==N||lt!==L||St!==F)&&(i.blendFuncSeparate(we[ye],we[it],we[lt],we[St]),b=ye,N=it,L=lt,F=St),(rt.equals(E)===!1||Qe!==w)&&(i.blendColor(rt.r,rt.g,rt.b,Qe),E.copy(rt),w=Qe),v=z,V=!1}function ze(z,Oe){z.side===vn?De(i.CULL_FACE):Ce(i.CULL_FACE);let ye=z.side===wn;Oe&&(ye=!ye),Ne(ye),z.blending===tr&&z.transparent===!1?_e(Ji):_e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let it=z.stencilWrite;c.setTest(it),it&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Y(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(z){K!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),K=z)}function T(z){z!==Ju?(Ce(i.CULL_FACE),z!==de&&(z===Pc?i.cullFace(i.BACK):z===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),de=z}function M(z){z!==O&&(xe&&i.lineWidth(z),O=z)}function Y(z,Oe,ye){z?(Ce(i.POLYGON_OFFSET_FILL),(X!==Oe||q!==ye)&&(i.polygonOffset(Oe,ye),X=Oe,q=ye)):De(i.POLYGON_OFFSET_FILL)}function ce(z){z?Ce(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ve(z){z===void 0&&(z=i.TEXTURE0+pe-1),Re!==z&&(i.activeTexture(z),Re=z)}function Me(z,Oe,ye){ye===void 0&&(Re===null?ye=i.TEXTURE0+pe-1:ye=Re);let it=k[ye];it===void 0&&(it={type:void 0,texture:void 0},k[ye]=it),(it.type!==z||it.texture!==Oe)&&(Re!==ye&&(i.activeTexture(ye),Re=ye),i.bindTexture(z,Oe||Te[z]),it.type=z,it.texture=Oe)}function Be(){let z=k[Re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function je(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ze(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(z){W.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),W.copy(z))}function Et(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Tt(z,Oe){let ye=d.get(Oe);ye===void 0&&(ye=new WeakMap,d.set(Oe,ye));let it=ye.get(z);it===void 0&&(it=i.getUniformBlockIndex(Oe,z.name),ye.set(z,it))}function mt(z,Oe){let it=d.get(Oe).get(z);h.get(Oe)!==it&&(i.uniformBlockBinding(Oe,it,z.__bindingPointIndex),h.set(Oe,it))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Re=null,k={},m={},g=new WeakMap,_=[],p=null,u=!1,v=null,y=null,b=null,N=null,C=null,L=null,F=null,E=new ut(0,0,0),w=0,V=!1,K=null,de=null,O=null,X=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ce,disable:De,bindFramebuffer:Fe,drawBuffers:U,useProgram:Pe,setBlending:_e,setMaterial:ze,setFlipSided:Ne,setCullFace:T,setLineWidth:M,setPolygonOffset:Y,setScissorTest:ce,activeTexture:ve,bindTexture:Me,unbindTexture:Be,compressedTexImage2D:Ie,compressedTexImage3D:ue,texImage2D:Ze,texImage3D:Ye,updateUBOMapping:Tt,uniformBlockBinding:mt,texStorage2D:at,texStorage3D:ot,texSubImage2D:tt,texSubImage3D:je,compressedTexSubImage2D:Ae,compressedTexSubImage3D:ft,scissor:nt,viewport:Et,reset:ae}}function Kg(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,M){return m?new OffscreenCanvas(T,M):Fr("canvas")}function _(T,M,Y,ce){let ve=1;if((T.width>ce||T.height>ce)&&(ve=ce/Math.max(T.width,T.height)),ve<1||M===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let Me=M?ko:Math.floor,Be=Me(ve*T.width),Ie=Me(ve*T.height);d===void 0&&(d=g(Be,Ie));let ue=Y?g(Be,Ie):d;return ue.width=Be,ue.height=Ie,ue.getContext("2d").drawImage(T,0,0,Be,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Be+"x"+Ie+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return gl(T.width)&&gl(T.height)}function u(T){return o?!1:T.wrapS!==Bn||T.wrapT!==Bn||T.minFilter!==_n&&T.minFilter!==gn}function v(T,M){return T.generateMipmaps&&M&&T.minFilter!==_n&&T.minFilter!==gn}function y(T){i.generateMipmap(T)}function b(T,M,Y,ce,ve=!1){if(o===!1)return M;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Me=M;if(M===i.RED&&(Y===i.FLOAT&&(Me=i.R32F),Y===i.HALF_FLOAT&&(Me=i.R16F),Y===i.UNSIGNED_BYTE&&(Me=i.R8)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Me=i.R8UI),Y===i.UNSIGNED_SHORT&&(Me=i.R16UI),Y===i.UNSIGNED_INT&&(Me=i.R32UI),Y===i.BYTE&&(Me=i.R8I),Y===i.SHORT&&(Me=i.R16I),Y===i.INT&&(Me=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(Me=i.RG32F),Y===i.HALF_FLOAT&&(Me=i.RG16F),Y===i.UNSIGNED_BYTE&&(Me=i.RG8)),M===i.RGBA){let Be=ve?Fo:Xt.getTransfer(ce);Y===i.FLOAT&&(Me=i.RGBA32F),Y===i.HALF_FLOAT&&(Me=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(Me=Be===qt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(Me=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(Me=i.RGB5_A1)}return(Me===i.R16F||Me===i.R32F||Me===i.RG16F||Me===i.RG32F||Me===i.RGBA16F||Me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function N(T,M,Y){return v(T,Y)===!0||T.isFramebufferTexture&&T.minFilter!==_n&&T.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){return T===_n||T===Nc||T===Ra?i.NEAREST:i.LINEAR}function L(T){let M=T.target;M.removeEventListener("dispose",L),E(M),M.isVideoTexture&&h.delete(M)}function F(T){let M=T.target;M.removeEventListener("dispose",F),V(M)}function E(T){let M=n.get(T);if(M.__webglInit===void 0)return;let Y=T.source,ce=f.get(Y);if(ce){let ve=ce[M.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&w(T),Object.keys(ce).length===0&&f.delete(Y)}n.remove(T)}function w(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let Y=T.source,ce=f.get(Y);delete ce[M.__cacheKey],a.memory.textures--}function V(T){let M=T.texture,Y=n.get(T),ce=n.get(M);if(ce.__webglTexture!==void 0&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(Y.__webglFramebuffer[ve]))for(let Me=0;Me<Y.__webglFramebuffer[ve].length;Me++)i.deleteFramebuffer(Y.__webglFramebuffer[ve][Me]);else i.deleteFramebuffer(Y.__webglFramebuffer[ve]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ve])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ve=0;ve<Y.__webglFramebuffer.length;ve++)i.deleteFramebuffer(Y.__webglFramebuffer[ve]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ve=0;ve<Y.__webglColorRenderbuffer.length;ve++)Y.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ve]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ve=0,Me=M.length;ve<Me;ve++){let Be=n.get(M[ve]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),a.memory.textures--),n.remove(M[ve])}n.remove(M),n.remove(T)}let K=0;function de(){K=0}function O(){let T=K;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),K+=1,T}function X(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function q(T,M){let Y=n.get(T);if(T.isVideoTexture&&ze(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let ce=T.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,T,M);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function pe(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){W(Y,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function xe(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){W(Y,T,M);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function fe(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Z(Y,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let Se={[Qi]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},Re={[_n]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Rd]:i.LINEAR_MIPMAP_NEAREST,[or]:i.LINEAR_MIPMAP_LINEAR},k={[zd]:i.NEVER,[qd]:i.ALWAYS,[kd]:i.LESS,[bu]:i.LEQUAL,[Gd]:i.EQUAL,[Xd]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function P(T,M,Y){if(Y?(i.texParameteri(T,i.TEXTURE_WRAP_S,Se[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Se[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Se[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Re[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Re[M.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Bn||M.wrapT!==Bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,C(M.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,C(M.minFilter)),M.minFilter!==_n&&M.minFilter!==gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,k[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ce=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===_n||M.minFilter!==Ra&&M.minFilter!==or||M.type===Xn&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===pi&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(T,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function B(T,M){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",L));let ce=M.source,ve=f.get(ce);ve===void 0&&(ve={},f.set(ce,ve));let Me=X(M);if(Me!==T.__cacheKey){ve[Me]===void 0&&(ve[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ve[Me].usedTimes++;let Be=ve[T.__cacheKey];Be!==void 0&&(ve[T.__cacheKey].usedTimes--,Be.usedTimes===0&&w(M)),T.__cacheKey=Me,T.__webglTexture=ve[Me].texture}return Y}function W(T,M,Y){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);let ve=B(T,M),Me=M.source;t.bindTexture(ce,T.__webglTexture,i.TEXTURE0+Y);let Be=n.get(Me);if(Me.version!==Be.__version||ve===!0){t.activeTexture(i.TEXTURE0+Y);let Ie=Xt.getPrimaries(Xt.workingColorSpace),ue=M.colorSpace===Wn?null:Xt.getPrimaries(M.colorSpace),tt=M.colorSpace===Wn||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let je=u(M)&&p(M.image)===!1,Ae=_(M.image,je,!1,s.maxTextureSize);Ae=Ne(M,Ae);let ft=p(Ae)||o,at=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),Ze=b(M.internalFormat,at,ot,M.colorSpace,M.isVideoTexture);P(ce,M,ft);let Ye,nt=M.mipmaps,Et=o&&M.isVideoTexture!==!0&&Ze!==Mu,Tt=Be.__version===void 0||ve===!0,mt=N(M,Ae,ft);if(M.isDepthTexture)Ze=i.DEPTH_COMPONENT,o?M.type===Xn?Ze=i.DEPTH_COMPONENT32F:M.type===Zi?Ze=i.DEPTH_COMPONENT24:M.type===_s?Ze=i.DEPTH24_STENCIL8:Ze=i.DEPTH_COMPONENT16:M.type===Xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ys&&Ze===i.DEPTH_COMPONENT&&M.type!==rc&&M.type!==Zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Zi,ot=r.convert(M.type)),M.format===ar&&Ze===i.DEPTH_COMPONENT&&(Ze=i.DEPTH_STENCIL,M.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=_s,ot=r.convert(M.type))),Tt&&(Et?t.texStorage2D(i.TEXTURE_2D,1,Ze,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,Ze,Ae.width,Ae.height,0,at,ot,null));else if(M.isDataTexture)if(nt.length>0&&ft){Et&&Tt&&t.texStorage2D(i.TEXTURE_2D,mt,Ze,nt[0].width,nt[0].height);for(let ae=0,z=nt.length;ae<z;ae++)Ye=nt[ae],Et?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ye.width,Ye.height,at,ot,Ye.data):t.texImage2D(i.TEXTURE_2D,ae,Ze,Ye.width,Ye.height,0,at,ot,Ye.data);M.generateMipmaps=!1}else Et?(Tt&&t.texStorage2D(i.TEXTURE_2D,mt,Ze,Ae.width,Ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,at,ot,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ze,Ae.width,Ae.height,0,at,ot,Ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Et&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ze,nt[0].width,nt[0].height,Ae.depth);for(let ae=0,z=nt.length;ae<z;ae++)Ye=nt[ae],M.format!==ti?at!==null?Et?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ye.width,Ye.height,Ae.depth,at,Ye.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ze,Ye.width,Ye.height,Ae.depth,0,Ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ye.width,Ye.height,Ae.depth,at,ot,Ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ze,Ye.width,Ye.height,Ae.depth,0,at,ot,Ye.data)}else{Et&&Tt&&t.texStorage2D(i.TEXTURE_2D,mt,Ze,nt[0].width,nt[0].height);for(let ae=0,z=nt.length;ae<z;ae++)Ye=nt[ae],M.format!==ti?at!==null?Et?t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Ye.width,Ye.height,at,Ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ye.width,Ye.height,at,ot,Ye.data):t.texImage2D(i.TEXTURE_2D,ae,Ze,Ye.width,Ye.height,0,at,ot,Ye.data)}else if(M.isDataArrayTexture)Et?(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ze,Ae.width,Ae.height,Ae.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,at,ot,Ae.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,Ae.width,Ae.height,Ae.depth,0,at,ot,Ae.data);else if(M.isData3DTexture)Et?(Tt&&t.texStorage3D(i.TEXTURE_3D,mt,Ze,Ae.width,Ae.height,Ae.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,at,ot,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,Ae.width,Ae.height,Ae.depth,0,at,ot,Ae.data);else if(M.isFramebufferTexture){if(Tt)if(Et)t.texStorage2D(i.TEXTURE_2D,mt,Ze,Ae.width,Ae.height);else{let ae=Ae.width,z=Ae.height;for(let Oe=0;Oe<mt;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ze,ae,z,0,at,ot,null),ae>>=1,z>>=1}}else if(nt.length>0&&ft){Et&&Tt&&t.texStorage2D(i.TEXTURE_2D,mt,Ze,nt[0].width,nt[0].height);for(let ae=0,z=nt.length;ae<z;ae++)Ye=nt[ae],Et?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,at,ot,Ye):t.texImage2D(i.TEXTURE_2D,ae,Ze,at,ot,Ye);M.generateMipmaps=!1}else Et?(Tt&&t.texStorage2D(i.TEXTURE_2D,mt,Ze,Ae.width,Ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,at,ot,Ae)):t.texImage2D(i.TEXTURE_2D,0,Ze,at,ot,Ae);v(M,ft)&&y(ce),Be.__version=Me.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Z(T,M,Y){if(M.image.length!==6)return;let ce=B(T,M),ve=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let Me=n.get(ve);if(ve.version!==Me.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);let Be=Xt.getPrimaries(Xt.workingColorSpace),Ie=M.colorSpace===Wn?null:Xt.getPrimaries(M.colorSpace),ue=M.colorSpace===Wn||Be===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let tt=M.isCompressedTexture||M.image[0].isCompressedTexture,je=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let ae=0;ae<6;ae++)!tt&&!je?Ae[ae]=_(M.image[ae],!1,!0,s.maxCubemapSize):Ae[ae]=je?M.image[ae].image:M.image[ae],Ae[ae]=Ne(M,Ae[ae]);let ft=Ae[0],at=p(ft)||o,ot=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),Ye=b(M.internalFormat,ot,Ze,M.colorSpace),nt=o&&M.isVideoTexture!==!0,Et=Me.__version===void 0||ce===!0,Tt=N(M,ft,at);P(i.TEXTURE_CUBE_MAP,M,at);let mt;if(tt){nt&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ye,ft.width,ft.height);for(let ae=0;ae<6;ae++){mt=Ae[ae].mipmaps;for(let z=0;z<mt.length;z++){let Oe=mt[z];M.format!==ti?ot!==null?nt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z,0,0,Oe.width,Oe.height,ot,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z,Ye,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z,0,0,Oe.width,Oe.height,ot,Ze,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z,Ye,Oe.width,Oe.height,0,ot,Ze,Oe.data)}}}else{mt=M.mipmaps,nt&&Et&&(mt.length>0&&Tt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ye,Ae[0].width,Ae[0].height));for(let ae=0;ae<6;ae++)if(je){nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ae[ae].width,Ae[ae].height,ot,Ze,Ae[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,Ae[ae].width,Ae[ae].height,0,ot,Ze,Ae[ae].data);for(let z=0;z<mt.length;z++){let ye=mt[z].image[ae].image;nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z+1,0,0,ye.width,ye.height,ot,Ze,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z+1,Ye,ye.width,ye.height,0,ot,Ze,ye.data)}}else{nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ot,Ze,Ae[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,ot,Ze,Ae[ae]);for(let z=0;z<mt.length;z++){let Oe=mt[z];nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z+1,0,0,ot,Ze,Oe.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,z+1,Ye,ot,Ze,Oe.image[ae])}}}v(M,at)&&y(i.TEXTURE_CUBE_MAP),Me.__version=ve.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ie(T,M,Y,ce,ve,Me){let Be=r.convert(Y.format,Y.colorSpace),Ie=r.convert(Y.type),ue=b(Y.internalFormat,Be,Ie,Y.colorSpace);if(!n.get(M).__hasExternalTextures){let je=Math.max(1,M.width>>Me),Ae=Math.max(1,M.height>>Me);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Me,ue,je,Ae,M.depth,0,Be,Ie,null):t.texImage2D(ve,Me,ue,je,Ae,0,Be,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),_e(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ve,n.get(Y).__webglTexture,0,we(M)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ve,n.get(Y).__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(T,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let ce=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||_e(M)){let ve=M.depthTexture;ve&&ve.isDepthTexture&&(ve.type===Xn?ce=i.DEPTH_COMPONENT32F:ve.type===Zi&&(ce=i.DEPTH_COMPONENT24));let Me=we(M);_e(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ce,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ce,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let ce=we(M);Y&&_e(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,M.width,M.height):_e(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let ce=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ve=0;ve<ce.length;ve++){let Me=ce[ve],Be=r.convert(Me.format,Me.colorSpace),Ie=r.convert(Me.type),ue=b(Me.internalFormat,Be,Ie,Me.colorSpace),tt=we(M);Y&&_e(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,ue,M.width,M.height):_e(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let ce=n.get(M.depthTexture).__webglTexture,ve=we(M);if(M.depthTexture.format===ys)_e(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(M.depthTexture.format===ar)_e(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function De(T){let M=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ce(M.__webglFramebuffer,T)}else if(Y){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]=i.createRenderbuffer(),Te(M.__webglDepthbuffer[ce],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Te(M.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(T,M,Y){let ce=n.get(T);M!==void 0&&ie(ce.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&De(T)}function U(T){let M=T.texture,Y=n.get(T),ce=n.get(M);T.addEventListener("dispose",F),T.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,a.memory.textures++);let ve=T.isWebGLCubeRenderTarget===!0,Me=T.isWebGLMultipleRenderTargets===!0,Be=p(T)||o;if(ve){Y.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Ie]=[];for(let ue=0;ue<M.mipmaps.length;ue++)Y.__webglFramebuffer[Ie][ue]=i.createFramebuffer()}else Y.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ie=0;Ie<M.mipmaps.length;Ie++)Y.__webglFramebuffer[Ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Me)if(s.drawBuffers){let Ie=T.texture;for(let ue=0,tt=Ie.length;ue<tt;ue++){let je=n.get(Ie[ue]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&_e(T)===!1){let Ie=Me?M:[M];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ue=0;ue<Ie.length;ue++){let tt=Ie[ue];Y.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue]);let je=r.convert(tt.format,tt.colorSpace),Ae=r.convert(tt.type),ft=b(tt.internalFormat,je,Ae,tt.colorSpace,T.isXRRenderTarget===!0),at=we(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),P(i.TEXTURE_CUBE_MAP,M,Be);for(let Ie=0;Ie<6;Ie++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ie(Y.__webglFramebuffer[Ie][ue],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ue);else ie(Y.__webglFramebuffer[Ie],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);v(M,Be)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){let Ie=T.texture;for(let ue=0,tt=Ie.length;ue<tt;ue++){let je=Ie[ue],Ae=n.get(je);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),P(i.TEXTURE_2D,je,Be),ie(Y.__webglFramebuffer,T,je,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),v(je,Be)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Ie=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,ce.__webglTexture),P(Ie,M,Be),o&&M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ie(Y.__webglFramebuffer[ue],T,M,i.COLOR_ATTACHMENT0,Ie,ue);else ie(Y.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Ie,0);v(M,Be)&&y(Ie),t.unbindTexture()}T.depthBuffer&&De(T)}function Pe(T){let M=p(T)||o,Y=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ce=0,ve=Y.length;ce<ve;ce++){let Me=Y[ce];if(v(Me,M)){let Be=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ie=n.get(Me).__webglTexture;t.bindTexture(Be,Ie),y(Be),t.unbindTexture()}}}function me(T){if(o&&T.samples>0&&_e(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],Y=T.width,ce=T.height,ve=i.COLOR_BUFFER_BIT,Me=[],Be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(T),ue=T.isWebGLMultipleRenderTargets===!0;if(ue)for(let tt=0;tt<M.length;tt++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let tt=0;tt<M.length;tt++){Me.push(i.COLOR_ATTACHMENT0+tt),T.depthBuffer&&Me.push(Be);let je=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(je===!1&&(T.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),ue&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[tt]),je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Be]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Be])),ue){let Ae=n.get(M[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,ve,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let tt=0;tt<M.length;tt++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[tt]);let je=n.get(M[tt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function we(T){return Math.min(s.maxSamples,T.samples)}function _e(T){let M=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Ne(T,M){let Y=T.colorSpace,ce=T.format,ve=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ml||Y!==ni&&Y!==Wn&&(Xt.getTransfer(Y)===qt?o===!1?e.has("EXT_sRGB")===!0&&ce===ti?(T.format=ml,T.minFilter=gn,T.generateMipmaps=!1):M=Go.sRGBToLinear(M):(ce!==ti||ve!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}this.allocateTextureUnit=O,this.resetTextureUnits=de,this.setTexture2D=q,this.setTexture2DArray=pe,this.setTexture3D=xe,this.setTextureCube=fe,this.rebindTextures=Fe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=_e}function jg(i,e,t){let n=t.isWebGL2;function s(r,a=Wn){let o,l=Xt.getTransfer(a);if(r===Ki)return i.UNSIGNED_BYTE;if(r===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Cd)return i.BYTE;if(r===Pd)return i.SHORT;if(r===rc)return i.UNSIGNED_SHORT;if(r===mu)return i.INT;if(r===Zi)return i.UNSIGNED_INT;if(r===Xn)return i.FLOAT;if(r===pi)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Id)return i.ALPHA;if(r===ti)return i.RGBA;if(r===Ld)return i.LUMINANCE;if(r===Dd)return i.LUMINANCE_ALPHA;if(r===ys)return i.DEPTH_COMPONENT;if(r===ar)return i.DEPTH_STENCIL;if(r===ml)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ud)return i.RED;if(r===_u)return i.RED_INTEGER;if(r===Nd)return i.RG;if(r===yu)return i.RG_INTEGER;if(r===vu)return i.RGBA_INTEGER;if(r===Ca||r===Pa||r===Ia||r===La)if(l===qt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===La)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===La)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Oc||r===Fc||r===Bc||r===Hc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Oc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Hc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mu)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zc||r===kc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zc)return l===qt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===kc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gc||r===Vc||r===Wc||r===Xc||r===qc||r===Yc||r===Zc||r===Jc||r===$c||r===Kc||r===jc||r===Qc||r===eh||r===th)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Gc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$c)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qc)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eh)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===th)return l===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Da||r===nh||r===ih)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Da)return l===qt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Od||r===sh||r===rh||r===oh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Da)return o.COMPRESSED_RED_RGTC1_EXT;if(r===sh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_s?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Cl=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pl=class extends es{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,_=t.getContextAttributes(),p=null,u=null,v=[],y=[],b=new be,N=null,C=new yn;C.layers.enable(1),C.viewport=new Zt;let L=new yn;L.layers.enable(2),L.viewport=new Zt;let F=[C,L],E=new Cl;E.layers.enable(1),E.layers.enable(2);let w=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let B=v[P];return B===void 0&&(B=new Ir,v[P]=B),B.getTargetRaySpace()},this.getControllerGrip=function(P){let B=v[P];return B===void 0&&(B=new Ir,v[P]=B),B.getGripSpace()},this.getHand=function(P){let B=v[P];return B===void 0&&(B=new Ir,v[P]=B),B.getHandSpace()};function K(P){let B=y.indexOf(P.inputSource);if(B===-1)return;let W=v[B];W!==void 0&&(W.update(P.inputSource,P.frame,c||a),W.dispatchEvent({type:P.type,data:P.inputSource}))}function de(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",de),s.removeEventListener("inputsourceschange",O);for(let P=0;P<v.length;P++){let B=y[P];B!==null&&(y[P]=null,v[P].disconnect(B))}w=null,V=null,e.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",de),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let B={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Ii(m.framebufferWidth,m.framebufferHeight,{format:ti,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let B=null,W=null,Z=null;_.depth&&(Z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=_.stencil?ar:ys,W=_.stencil?_s:Zi);let ie={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Ii(f.textureWidth,f.textureHeight,{format:ti,type:Ki,depthTexture:new $o(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Te=e.properties.get(u);Te.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(P){for(let B=0;B<P.removed.length;B++){let W=P.removed[B],Z=y.indexOf(W);Z>=0&&(y[Z]=null,v[Z].disconnect(W))}for(let B=0;B<P.added.length;B++){let W=P.added[B],Z=y.indexOf(W);if(Z===-1){for(let Te=0;Te<v.length;Te++)if(Te>=y.length){y.push(W),Z=Te;break}else if(y[Te]===null){y[Te]=W,Z=Te;break}if(Z===-1)break}let ie=v[Z];ie&&ie.connect(W)}}let X=new I,q=new I;function pe(P,B,W){X.setFromMatrixPosition(B.matrixWorld),q.setFromMatrixPosition(W.matrixWorld);let Z=X.distanceTo(q),ie=B.projectionMatrix.elements,Te=W.projectionMatrix.elements,Ce=ie[14]/(ie[10]-1),De=ie[14]/(ie[10]+1),Fe=(ie[9]+1)/ie[5],U=(ie[9]-1)/ie[5],Pe=(ie[8]-1)/ie[0],me=(Te[8]+1)/Te[0],we=Ce*Pe,_e=Ce*me,ze=Z/(-Pe+me),Ne=ze*-Pe;B.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Ne),P.translateZ(ze),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let T=Ce+ze,M=De+ze,Y=we-Ne,ce=_e+(Z-Ne),ve=Fe*De/M*T,Me=U*De/M*T;P.projectionMatrix.makePerspective(Y,ce,ve,Me,T,M),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}function xe(P,B){B===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(B.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;E.near=L.near=C.near=P.near,E.far=L.far=C.far=P.far,(w!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,V=E.far);let B=P.parent,W=E.cameras;xe(E,B);for(let Z=0;Z<W.length;Z++)xe(W[Z],B);W.length===2?pe(E,C,L):E.projectionMatrix.copy(C.projectionMatrix),fe(P,E,B)};function fe(P,B,W){W===null?P.matrix.copy(B.matrixWorld):(P.matrix.copy(W.matrixWorld),P.matrix.invert(),P.matrix.multiply(B.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(B.projectionMatrix),P.projectionMatrixInverse.copy(B.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Or*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(P){l=P,f!==null&&(f.fixedFoveation=P),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=P)};let Se=null;function Re(P,B){if(h=B.getViewerPose(c||a),g=B,h!==null){let W=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let Z=!1;W.length!==E.cameras.length&&(E.cameras.length=0,Z=!0);for(let ie=0;ie<W.length;ie++){let Te=W[ie],Ce=null;if(m!==null)Ce=m.getViewport(Te);else{let Fe=d.getViewSubImage(f,Te);Ce=Fe.viewport,ie===0&&(e.setRenderTargetTextures(u,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(u))}let De=F[ie];De===void 0&&(De=new yn,De.layers.enable(ie),De.viewport=new Zt,F[ie]=De),De.matrix.fromArray(Te.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Te.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ie===0&&(E.matrix.copy(De.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Z===!0&&E.cameras.push(De)}}for(let W=0;W<v.length;W++){let Z=y[W],ie=v[W];Z!==null&&ie!==void 0&&ie.update(Z,B,c||a)}Se&&Se(P,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let k=new Ru;k.setAnimationLoop(Re),this.setAnimationLoop=function(P){Se=P},this.dispose=function(){}}};function ex(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Au(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,v,y,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,b)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,v,y):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===wn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===wn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let v=e.get(u).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*y,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,v,y){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*v,p.scale.value=y*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,v){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wn&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let v=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;n.uniformBlockBinding(v,b)}function c(v,y){let b=s[v.id];b===void 0&&(g(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",p));let N=y.program;n.updateUBOMapping(v,N);let C=e.render.frame;r[v.id]!==C&&(f(v),r[v.id]=C)}function h(v){let y=d();v.__bindingPointIndex=y;let b=i.createBuffer(),N=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,N,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],b=v.uniforms,N=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,L=b.length;C<L;C++){let F=Array.isArray(b[C])?b[C]:[b[C]];for(let E=0,w=F.length;E<w;E++){let V=F[E];if(m(V,C,E,N)===!0){let K=V.__offset,de=Array.isArray(V.value)?V.value:[V.value],O=0;for(let X=0;X<de.length;X++){let q=de[X],pe=_(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,K+O,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,O),O+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,b,N){let C=v.value,L=y+"_"+b;if(N[L]===void 0)return typeof C=="number"||typeof C=="boolean"?N[L]=C:N[L]=C.clone(),!0;{let F=N[L];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return N[L]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(v){let y=v.uniforms,b=0,N=16;for(let L=0,F=y.length;L<F;L++){let E=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,V=E.length;w<V;w++){let K=E[w],de=Array.isArray(K.value)?K.value:[K.value];for(let O=0,X=de.length;O<X;O++){let q=de[O],pe=_(q),xe=b%N;xe!==0&&N-xe<pe.boundary&&(b+=N-xe),K.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=b,b+=pe.storage}}}let C=b%N;return C>0&&(b+=N-C),v.__size=b,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var zr=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,u=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this._useLegacyLights=!1,this.toneMapping=$i,this.toneMappingExposure=1;let y=this,b=!1,N=0,C=0,L=null,F=-1,E=null,w=new Zt,V=new Zt,K=null,de=new ut(0),O=0,X=t.width,q=t.height,pe=1,xe=null,fe=null,Se=new Zt(0,0,X,q),Re=new Zt(0,0,X,q),k=!1,P=new Hr,B=!1,W=!1,Z=null,ie=new kt,Te=new be,Ce=new I,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return L===null?pe:1}let U=n;function Pe(R,j){for(let ee=0;ee<R.length;ee++){let oe=R[ee],re=t.getContext(oe,j);if(re!==null)return re}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ic}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),U===null){let j=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&j.shift(),U=Pe(j,R),U===null)throw Pe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let me,we,_e,ze,Ne,T,M,Y,ce,ve,Me,Be,Ie,ue,tt,je,Ae,ft,at,ot,Ze,Ye,nt,Et;function Tt(){me=new v0(U),we=new p0(U,me,e),me.init(we),Ye=new jg(U,me,we),_e=new $g(U,me,we),ze=new S0(U),Ne=new Bg,T=new Kg(U,me,_e,Ne,we,Ye,ze),M=new g0(y),Y=new y0(y),ce=new If(U,we),nt=new d0(U,me,ce,we),ve=new M0(U,ce,ze,nt),Me=new A0(U,ve,ce,ze),at=new T0(U,we,T),je=new m0(Ne),Be=new Fg(y,M,Y,me,we,nt,je),Ie=new ex(y,Ne),ue=new zg,tt=new qg(me,we),ft=new u0(y,M,Y,_e,Me,f,l),Ae=new Jg(y,Me,we),Et=new tx(U,ze,we,_e),ot=new f0(U,me,ze,we),Ze=new E0(U,me,ze,we),ze.programs=Be.programs,y.capabilities=we,y.extensions=me,y.properties=Ne,y.renderLists=ue,y.shadowMap=Ae,y.state=_e,y.info=ze}Tt();let mt=new Pl(y,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(X,q,!1))},this.getSize=function(R){return R.set(X,q)},this.setSize=function(R,j,ee=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,q=j,t.width=Math.floor(R*pe),t.height=Math.floor(j*pe),ee===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(X*pe,q*pe).floor()},this.setDrawingBufferSize=function(R,j,ee){X=R,q=j,pe=ee,t.width=Math.floor(R*ee),t.height=Math.floor(j*ee),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,j,ee,oe){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,j,ee,oe),_e.viewport(w.copy(Se).multiplyScalar(pe).floor())},this.getScissor=function(R){return R.copy(Re)},this.setScissor=function(R,j,ee,oe){R.isVector4?Re.set(R.x,R.y,R.z,R.w):Re.set(R,j,ee,oe),_e.scissor(V.copy(Re).multiplyScalar(pe).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(R){_e.setScissorTest(k=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,j=!0,ee=!0){let oe=0;if(R){let re=!1;if(L!==null){let Ve=L.texture.format;re=Ve===vu||Ve===yu||Ve===_u}if(re){let Ve=L.texture.type,Ke=Ve===Ki||Ve===Zi||Ve===rc||Ve===_s||Ve===gu||Ve===xu,st=ft.getClearColor(),ct=ft.getClearAlpha(),gt=st.r,x=st.g,S=st.b;Ke?(m[0]=gt,m[1]=x,m[2]=S,m[3]=ct,U.clearBufferuiv(U.COLOR,0,m)):(g[0]=gt,g[1]=x,g[2]=S,g[3]=ct,U.clearBufferiv(U.COLOR,0,g))}else oe|=U.COLOR_BUFFER_BIT}j&&(oe|=U.DEPTH_BUFFER_BIT),ee&&(oe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ue.dispose(),tt.dispose(),Ne.dispose(),M.dispose(),Y.dispose(),Me.dispose(),nt.dispose(),Et.dispose(),Be.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Qe),mt.removeEventListener("sessionend",bt),Z&&(Z.dispose(),Z=null),Gt.stop()};function ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ze.autoReset,j=Ae.enabled,ee=Ae.autoUpdate,oe=Ae.needsUpdate,re=Ae.type;Tt(),ze.autoReset=R,Ae.enabled=j,Ae.autoUpdate=ee,Ae.needsUpdate=oe,Ae.type=re}function Oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){let j=R.target;j.removeEventListener("dispose",ye),it(j)}function it(R){Je(R),Ne.remove(R)}function Je(R){let j=Ne.get(R).programs;j!==void 0&&(j.forEach(function(ee){Be.releaseProgram(ee)}),R.isShaderMaterial&&Be.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ee,oe,re,Ve){j===null&&(j=De);let Ke=re.isMesh&&re.matrixWorld.determinant()<0,st=Bi(R,j,ee,oe,re);_e.setMaterial(oe,Ke);let ct=ee.index,gt=1;if(oe.wireframe===!0){if(ct=ve.getWireframeAttribute(ee),ct===void 0)return;gt=2}let x=ee.drawRange,S=ee.attributes.position,G=x.start*gt,H=(x.start+x.count)*gt;Ve!==null&&(G=Math.max(G,Ve.start*gt),H=Math.min(H,(Ve.start+Ve.count)*gt)),ct!==null?(G=Math.max(G,0),H=Math.min(H,ct.count)):S!=null&&(G=Math.max(G,0),H=Math.min(H,S.count));let ne=H-G;if(ne<0||ne===1/0)return;nt.setup(re,oe,st,ee,ct);let $,J=ot;if(ct!==null&&($=ce.get(ct),J=Ze,J.setIndex($)),re.isMesh)oe.wireframe===!0?(_e.setLineWidth(oe.wireframeLinewidth*Fe()),J.setMode(U.LINES)):J.setMode(U.TRIANGLES);else if(re.isLine){let ge=oe.linewidth;ge===void 0&&(ge=1),_e.setLineWidth(ge*Fe()),re.isLineSegments?J.setMode(U.LINES):re.isLineLoop?J.setMode(U.LINE_LOOP):J.setMode(U.LINE_STRIP)}else re.isPoints?J.setMode(U.POINTS):re.isSprite&&J.setMode(U.TRIANGLES);if(re.isBatchedMesh)J.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)J.renderInstances(G,ne,re.count);else if(ee.isInstancedBufferGeometry){let ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ke=Math.min(ee.instanceCount,ge);J.renderInstances(G,ne,ke)}else J.render(G,ne)};function lt(R,j,ee){R.transparent===!0&&R.side===vn&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,yi(R,j,ee),R.side=ji,R.needsUpdate=!0,yi(R,j,ee),R.side=vn):yi(R,j,ee)}this.compile=function(R,j,ee=null){ee===null&&(ee=R),p=tt.get(ee),p.init(),v.push(p),ee.traverseVisible(function(re){re.isLight&&re.layers.test(j.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),R!==ee&&R.traverseVisible(function(re){re.isLight&&re.layers.test(j.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights(y._useLegacyLights);let oe=new Set;return R.traverse(function(re){let Ve=re.material;if(Ve)if(Array.isArray(Ve))for(let Ke=0;Ke<Ve.length;Ke++){let st=Ve[Ke];lt(st,ee,re),oe.add(st)}else lt(Ve,ee,re),oe.add(Ve)}),v.pop(),p=null,oe},this.compileAsync=function(R,j,ee=null){let oe=this.compile(R,j,ee);return new Promise(re=>{function Ve(){if(oe.forEach(function(Ke){Ne.get(Ke).currentProgram.isReady()&&oe.delete(Ke)}),oe.size===0){re(R);return}setTimeout(Ve,10)}me.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let St=null;function rt(R){St&&St(R)}function Qe(){Gt.stop()}function bt(){Gt.start()}let Gt=new Ru;Gt.setAnimationLoop(rt),typeof self!="undefined"&&Gt.setContext(self),this.setAnimationLoop=function(R){St=R,mt.setAnimationLoop(R),R===null?Gt.stop():Gt.start()},mt.addEventListener("sessionstart",Qe),mt.addEventListener("sessionend",bt),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(j),j=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,L),p=tt.get(R,v.length),p.init(),v.push(p),ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),P.setFromProjectionMatrix(ie),W=this.localClippingEnabled,B=je.init(this.clippingPlanes,W),_=ue.get(R,u.length),_.init(),u.push(_),fn(R,j,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(xe,fe),this.info.render.frame++,B===!0&&je.beginShadows();let ee=p.state.shadowsArray;if(Ae.render(ee,R,j),B===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(_,R),p.setupLights(y._useLegacyLights),j.isArrayCamera){let oe=j.cameras;for(let re=0,Ve=oe.length;re<Ve;re++){let Ke=oe[re];_i(_,R,Ke,Ke.viewport)}}else _i(_,R,j);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(y,R,j),nt.resetDefaultState(),F=-1,E=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function fn(R,j,ee,oe){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||P.intersectsSprite(R)){oe&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let Ke=Me.update(R),st=R.material;st.visible&&_.push(R,Ke,st,ee,Ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||P.intersectsObject(R))){let Ke=Me.update(R),st=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),Ce.copy(Ke.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(st)){let ct=Ke.groups;for(let gt=0,x=ct.length;gt<x;gt++){let S=ct[gt],G=st[S.materialIndex];G&&G.visible&&_.push(R,Ke,G,ee,Ce.z,S)}}else st.visible&&_.push(R,Ke,st,ee,Ce.z,null)}}let Ve=R.children;for(let Ke=0,st=Ve.length;Ke<st;Ke++)fn(Ve[Ke],j,ee,oe)}function _i(R,j,ee,oe){let re=R.opaque,Ve=R.transmissive,Ke=R.transparent;p.setupLightsView(ee),B===!0&&je.setGlobalState(y.clippingPlanes,ee),Ve.length>0&&zn(re,Ve,j,ee),oe&&_e.viewport(w.copy(oe)),re.length>0&&Mn(re,j,ee),Ve.length>0&&Mn(Ve,j,ee),Ke.length>0&&Mn(Ke,j,ee),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function zn(R,j,ee,oe){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;let Ve=we.isWebGL2;Z===null&&(Z=new Ii(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?pi:Ki,minFilter:or,samples:Ve?4:0})),y.getDrawingBufferSize(Te),Ve?Z.setSize(Te.x,Te.y):Z.setSize(ko(Te.x),ko(Te.y));let Ke=y.getRenderTarget();y.setRenderTarget(Z),y.getClearColor(de),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear();let st=y.toneMapping;y.toneMapping=$i,Mn(R,ee,oe),T.updateMultisampleRenderTarget(Z),T.updateRenderTargetMipmap(Z);let ct=!1;for(let gt=0,x=j.length;gt<x;gt++){let S=j[gt],G=S.object,H=S.geometry,ne=S.material,$=S.group;if(ne.side===vn&&G.layers.test(oe.layers)){let J=ne.side;ne.side=wn,ne.needsUpdate=!0,Fi(G,ee,oe,H,ne,$),ne.side=J,ne.needsUpdate=!0,ct=!0}}ct===!0&&(T.updateMultisampleRenderTarget(Z),T.updateRenderTargetMipmap(Z)),y.setRenderTarget(Ke),y.setClearColor(de,O),y.toneMapping=st}function Mn(R,j,ee){let oe=j.isScene===!0?j.overrideMaterial:null;for(let re=0,Ve=R.length;re<Ve;re++){let Ke=R[re],st=Ke.object,ct=Ke.geometry,gt=oe===null?Ke.material:oe,x=Ke.group;st.layers.test(ee.layers)&&Fi(st,j,ee,ct,gt,x)}}function Fi(R,j,ee,oe,re,Ve){R.onBeforeRender(y,j,ee,oe,re,Ve),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(y,j,ee,oe,R,Ve),re.transparent===!0&&re.side===vn&&re.forceSinglePass===!1?(re.side=wn,re.needsUpdate=!0,y.renderBufferDirect(ee,j,oe,re,R,Ve),re.side=ji,re.needsUpdate=!0,y.renderBufferDirect(ee,j,oe,re,R,Ve),re.side=vn):y.renderBufferDirect(ee,j,oe,re,R,Ve),R.onAfterRender(y,j,ee,oe,re,Ve)}function yi(R,j,ee){j.isScene!==!0&&(j=De);let oe=Ne.get(R),re=p.state.lights,Ve=p.state.shadowsArray,Ke=re.state.version,st=Be.getParameters(R,re.state,Ve,j,ee),ct=Be.getProgramCacheKey(st),gt=oe.programs;oe.environment=R.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(R.isMeshStandardMaterial?Y:M).get(R.envMap||oe.environment),gt===void 0&&(R.addEventListener("dispose",ye),gt=new Map,oe.programs=gt);let x=gt.get(ct);if(x!==void 0){if(oe.currentProgram===x&&oe.lightsStateVersion===Ke)return ls(R,st),x}else st.uniforms=Be.getUniforms(R),R.onBuild(ee,st,y),R.onBeforeCompile(st,y),x=Be.acquireProgram(st,ct),gt.set(ct,x),oe.uniforms=st.uniforms;let S=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(S.clippingPlanes=je.uniform),ls(R,st),oe.needsLights=gr(R),oe.lightsStateVersion=Ke,oe.needsLights&&(S.ambientLightColor.value=re.state.ambient,S.lightProbe.value=re.state.probe,S.directionalLights.value=re.state.directional,S.directionalLightShadows.value=re.state.directionalShadow,S.spotLights.value=re.state.spot,S.spotLightShadows.value=re.state.spotShadow,S.rectAreaLights.value=re.state.rectArea,S.ltc_1.value=re.state.rectAreaLTC1,S.ltc_2.value=re.state.rectAreaLTC2,S.pointLights.value=re.state.point,S.pointLightShadows.value=re.state.pointShadow,S.hemisphereLights.value=re.state.hemi,S.directionalShadowMap.value=re.state.directionalShadowMap,S.directionalShadowMatrix.value=re.state.directionalShadowMatrix,S.spotShadowMap.value=re.state.spotShadowMap,S.spotLightMatrix.value=re.state.spotLightMatrix,S.spotLightMap.value=re.state.spotLightMap,S.pointShadowMap.value=re.state.pointShadowMap,S.pointShadowMatrix.value=re.state.pointShadowMatrix),oe.currentProgram=x,oe.uniformsList=null,x}function vi(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=ir.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ls(R,j){let ee=Ne.get(R);ee.outputColorSpace=j.outputColorSpace,ee.batching=j.batching,ee.instancing=j.instancing,ee.instancingColor=j.instancingColor,ee.skinning=j.skinning,ee.morphTargets=j.morphTargets,ee.morphNormals=j.morphNormals,ee.morphColors=j.morphColors,ee.morphTargetsCount=j.morphTargetsCount,ee.numClippingPlanes=j.numClippingPlanes,ee.numIntersection=j.numClipIntersection,ee.vertexAlphas=j.vertexAlphas,ee.vertexTangents=j.vertexTangents,ee.toneMapping=j.toneMapping}function Bi(R,j,ee,oe,re){j.isScene!==!0&&(j=De),T.resetTextureUnits();let Ve=j.fog,Ke=oe.isMeshStandardMaterial?j.environment:null,st=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ni,ct=(oe.isMeshStandardMaterial?Y:M).get(oe.envMap||Ke),gt=oe.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,x=!!ee.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),S=!!ee.morphAttributes.position,G=!!ee.morphAttributes.normal,H=!!ee.morphAttributes.color,ne=$i;oe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ne=y.toneMapping);let $=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,J=$!==void 0?$.length:0,ge=Ne.get(oe),ke=p.state.lights;if(B===!0&&(W===!0||R!==E)){let Rt=R===E&&oe.id===F;je.setState(oe,R,Rt)}let We=!1;oe.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==ke.state.version||ge.outputColorSpace!==st||re.isBatchedMesh&&ge.batching===!1||!re.isBatchedMesh&&ge.batching===!0||re.isInstancedMesh&&ge.instancing===!1||!re.isInstancedMesh&&ge.instancing===!0||re.isSkinnedMesh&&ge.skinning===!1||!re.isSkinnedMesh&&ge.skinning===!0||re.isInstancedMesh&&ge.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ge.instancingColor===!1&&re.instanceColor!==null||ge.envMap!==ct||oe.fog===!0&&ge.fog!==Ve||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==je.numPlanes||ge.numIntersection!==je.numIntersection)||ge.vertexAlphas!==gt||ge.vertexTangents!==x||ge.morphTargets!==S||ge.morphNormals!==G||ge.morphColors!==H||ge.toneMapping!==ne||we.isWebGL2===!0&&ge.morphTargetsCount!==J)&&(We=!0):(We=!0,ge.__version=oe.version);let qe=ge.currentProgram;We===!0&&(qe=yi(oe,j,re));let se=!1,pt=!1,Jt=!1,Lt=qe.getUniforms(),zt=ge.uniforms;if(_e.useProgram(qe.program)&&(se=!0,pt=!0,Jt=!0),oe.id!==F&&(F=oe.id,pt=!0),se||E!==R){Lt.setValue(U,"projectionMatrix",R.projectionMatrix),Lt.setValue(U,"viewMatrix",R.matrixWorldInverse);let Rt=Lt.map.cameraPosition;Rt!==void 0&&Rt.setValue(U,Ce.setFromMatrixPosition(R.matrixWorld)),we.logarithmicDepthBuffer&&Lt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Lt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,pt=!0,Jt=!0)}if(re.isSkinnedMesh){Lt.setOptional(U,re,"bindMatrix"),Lt.setOptional(U,re,"bindMatrixInverse");let Rt=re.skeleton;Rt&&(we.floatVertexTextures?(Rt.boneTexture===null&&Rt.computeBoneTexture(),Lt.setValue(U,"boneTexture",Rt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}re.isBatchedMesh&&(Lt.setOptional(U,re,"batchingTexture"),Lt.setValue(U,"batchingTexture",re._matricesTexture,T));let Vt=ee.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0&&we.isWebGL2===!0)&&at.update(re,ee,qe),(pt||ge.receiveShadow!==re.receiveShadow)&&(ge.receiveShadow=re.receiveShadow,Lt.setValue(U,"receiveShadow",re.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(zt.envMap.value=ct,zt.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),pt&&(Lt.setValue(U,"toneMappingExposure",y.toneMappingExposure),ge.needsLights&&kn(zt,Jt),Ve&&oe.fog===!0&&Ie.refreshFogUniforms(zt,Ve),Ie.refreshMaterialUniforms(zt,oe,pe,q,Z),ir.upload(U,vi(ge),zt,T)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ir.upload(U,vi(ge),zt,T),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Lt.setValue(U,"center",re.center),Lt.setValue(U,"modelViewMatrix",re.modelViewMatrix),Lt.setValue(U,"normalMatrix",re.normalMatrix),Lt.setValue(U,"modelMatrix",re.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Rt=oe.uniformsGroups;for(let xn=0,Ut=Rt.length;xn<Ut;xn++)if(we.isWebGL2){let ai=Rt[xn];Et.update(ai,qe),Et.bind(ai,qe)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qe}function kn(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function gr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,j,ee){Ne.get(R.texture).__webglTexture=j,Ne.get(R.depthTexture).__webglTexture=ee;let oe=Ne.get(R);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=ee===void 0,oe.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,j){let ee=Ne.get(R);ee.__webglFramebuffer=j,ee.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,ee=0){L=R,N=j,C=ee;let oe=!0,re=null,Ve=!1,Ke=!1;if(R){let ct=Ne.get(R);ct.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(U.FRAMEBUFFER,null),oe=!1):ct.__webglFramebuffer===void 0?T.setupRenderTarget(R):ct.__hasExternalTextures&&T.rebindTextures(R,Ne.get(R.texture).__webglTexture,Ne.get(R.depthTexture).__webglTexture);let gt=R.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Ke=!0);let x=Ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(x[j])?re=x[j][ee]:re=x[j],Ve=!0):we.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?re=Ne.get(R).__webglMultisampledFramebuffer:Array.isArray(x)?re=x[ee]:re=x,w.copy(R.viewport),V.copy(R.scissor),K=R.scissorTest}else w.copy(Se).multiplyScalar(pe).floor(),V.copy(Re).multiplyScalar(pe).floor(),K=k;if(_e.bindFramebuffer(U.FRAMEBUFFER,re)&&we.drawBuffers&&oe&&_e.drawBuffers(R,re),_e.viewport(w),_e.scissor(V),_e.setScissorTest(K),Ve){let ct=Ne.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct.__webglTexture,ee)}else if(Ke){let ct=Ne.get(R.texture),gt=j||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.__webglTexture,ee||0,gt)}F=-1},this.readRenderTargetPixels=function(R,j,ee,oe,re,Ve,Ke){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(st=st[Ke]),st){_e.bindFramebuffer(U.FRAMEBUFFER,st);try{let ct=R.texture,gt=ct.format,x=ct.type;if(gt!==ti&&Ye.convert(gt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let S=x===pi&&(me.has("EXT_color_buffer_half_float")||we.isWebGL2&&me.has("EXT_color_buffer_float"));if(x!==Ki&&Ye.convert(x)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(x===Xn&&(we.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float")))&&!S){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-oe&&ee>=0&&ee<=R.height-re&&U.readPixels(j,ee,oe,re,Ye.convert(gt),Ye.convert(x),Ve)}finally{let ct=L!==null?Ne.get(L).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,ct)}}},this.copyFramebufferToTexture=function(R,j,ee=0){let oe=Math.pow(2,-ee),re=Math.floor(j.image.width*oe),Ve=Math.floor(j.image.height*oe);T.setTexture2D(j,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,R.x,R.y,re,Ve),_e.unbindTexture()},this.copyTextureToTexture=function(R,j,ee,oe=0){let re=j.image.width,Ve=j.image.height,Ke=Ye.convert(ee.format),st=Ye.convert(ee.type);T.setTexture2D(ee,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ee.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ee.unpackAlignment),j.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,R.x,R.y,re,Ve,Ke,st,j.image.data):j.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,R.x,R.y,j.mipmaps[0].width,j.mipmaps[0].height,Ke,j.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,oe,R.x,R.y,Ke,st,j.image),oe===0&&ee.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(R,j,ee,oe,re=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ve=R.max.x-R.min.x+1,Ke=R.max.y-R.min.y+1,st=R.max.z-R.min.z+1,ct=Ye.convert(oe.format),gt=Ye.convert(oe.type),x;if(oe.isData3DTexture)T.setTexture3D(oe,0),x=U.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)T.setTexture2DArray(oe,0),x=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,oe.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,oe.unpackAlignment);let S=U.getParameter(U.UNPACK_ROW_LENGTH),G=U.getParameter(U.UNPACK_IMAGE_HEIGHT),H=U.getParameter(U.UNPACK_SKIP_PIXELS),ne=U.getParameter(U.UNPACK_SKIP_ROWS),$=U.getParameter(U.UNPACK_SKIP_IMAGES),J=ee.isCompressedTexture?ee.mipmaps[re]:ee.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,J.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,J.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,R.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,R.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,R.min.z),ee.isDataTexture||ee.isData3DTexture?U.texSubImage3D(x,re,j.x,j.y,j.z,Ve,Ke,st,ct,gt,J.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(x,re,j.x,j.y,j.z,Ve,Ke,st,ct,J.data)):U.texSubImage3D(x,re,j.x,j.y,j.z,Ve,Ke,st,ct,gt,J),U.pixelStorei(U.UNPACK_ROW_LENGTH,S),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,G),U.pixelStorei(U.UNPACK_SKIP_PIXELS,H),U.pixelStorei(U.UNPACK_SKIP_ROWS,ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$),re===0&&oe.generateMipmaps&&U.generateMipmap(x),_e.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){N=0,C=0,L=null,_e.reset(),nt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===oc?"display-p3":"srgb",t.unpackColorSpace=Xt.workingColorSpace===ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qt?vs:Eu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===vs?Qt:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Il=class extends zr{};Il.prototype.isWebGL1Renderer=!0;var hr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new I,kr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},In=class extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ys,Er=new I,Zs=new I,Js=new I,$s=new be,Sr=new be,Uu=new kt,So=new I,br=new I,bo=new I,$h=new be,il=new be,Kh=new be,Un=class extends Ht{constructor(e=new In){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new kr(n,3,0,!1)),Ys.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;wo(So.set(-.5,-.5,0),Js,a,Zs,s,r),wo(br.set(.5,-.5,0),Js,a,Zs,s,r),wo(bo.set(.5,.5,0),Js,a,Zs,s,r),$h.set(0,0),il.set(1,0),Kh.set(1,1);let o=e.ray.intersectTriangle(So,br,bo,!1,Er);if(o===null&&(wo(br.set(-.5,.5,0),Js,a,Zs,s,r),il.set(0,1),o=e.ray.intersectTriangle(So,bo,br,!1,Er),o===null))return;let l=e.ray.origin.distanceTo(Er);l<e.near||l>e.far||t.push({distance:l,point:Er.clone(),uv:xs.getInterpolation(Er,So,br,bo,$h,il,Kh,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wo(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*$s.x-s*$s.y,Sr.y=s*$s.x+r*$s.y):Sr.copy($s),i.copy(e),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Uu)}var Ll=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=_n,h=_n,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new kt,jh=new kt,To=[],Qh=new Li,nx=new kt,wr=new he,Tr=new Di,ur=class extends he{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Qh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Tr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),jh.multiplyMatrices(n,Ks),wr.matrixWorld=jh,wr.raycast(e,To);for(let a=0,o=To.length;a<o;a++){let l=To[a];l.instanceId=r,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vr=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eu=new I,tu=new I,nu=new kt,sl=new lr,Ao=new Di,jo=class extends Ht{constructor(e=new jt,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)eu.fromBufferAttribute(t,s-1),tu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=eu.distanceTo(tu);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;nu.copy(s).invert(),sl.copy(e.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,d=new I,f=new I,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let u=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=u,b=v-1;y<b;y+=m){let N=g.getX(y),C=g.getX(y+1);if(c.fromBufferAttribute(p,N),h.fromBufferAttribute(p,C),sl.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let F=e.ray.origin.distanceTo(f);F<e.near||F>e.far||t.push({distance:F,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let y=u,b=v-1;y<b;y+=m){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),sl.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var Wr=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new kt,Dl=new lr,Ro=new Di,Co=new I,Qo=class extends Ht{constructor(e=new jt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;iu.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,_=m;g<_;g++){let p=c.getX(g);Co.fromBufferAttribute(d,p),su(Co,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,_=m;g<_;g++)Co.fromBufferAttribute(d,g),su(Co,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function su(i,e,t,n,s,r,a){let o=Dl.distanceSqToPoint(i);if(o<t){let l=new I;Dl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ri=class extends Tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new kt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(an(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(an(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new be,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends Xr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Po=new I,rl=new hc,ol=new hc,al=new hc,qr=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),c=Po);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),rl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,p),ol.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,p),al.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ol.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),al.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(rl.calc(l),ol.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ix(i,e){let t=1-i;return t*t*e}function sx(i,e){return 2*(1-i)*i*e}function rx(i,e){return i*i*e}function Lr(i,e,t,n){return ix(i,e)+sx(i,t)+rx(i,n)}function ox(i,e){let t=1-i;return t*t*t*e}function ax(i,e){let t=1-i;return 3*t*t*i*e}function lx(i,e){return 3*(1-i)*i*i*e}function cx(i,e){return i*i*i*e}function Dr(i,e,t,n,s){return ox(i,e)+ax(i,t)+lx(i,n)+cx(i,s)}var ea=class extends qn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends qn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y),Dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends qn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends qn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends qn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends qn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y),Lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ru(o,l.x,c.x,h.x,d.x),ru(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:qr,CubicBezierCurve:ea,CubicBezierCurve3:Nl,EllipseCurve:Xr,LineCurve:ta,LineCurve3:Ol,QuadraticBezierCurve:na,QuadraticBezierCurve3:Fl,SplineCurve:ia}),Hl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Ms=class extends Hl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new na(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ea(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Xr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class i extends jt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,f=new be,m=new I,g=new I,_=new I,p=0,u=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,m.x=u*1,m.y=-p,m.z=u*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*s,b=Math.sin(y),N=Math.cos(y);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*b,d.y=e[C].y,d.z=e[C].x*N,a.push(d.x,d.y,d.z),f.x=v/t,f.y=C/(e.length-1),o.push(f.x,f.y);let L=l[3*C+0]*b,F=l[3*C+1],E=l[3*C+0]*N;c.push(L,F,E)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,N=b,C=b+e.length,L=b+e.length+1,F=b+1;r.push(N,C,F),r.push(L,F,C)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yn=class i extends is{constructor(e=1,t=1,n=4,s=8){let r=new Ms;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Zn=class i extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,_=[],p=n/2,u=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(m,2));function v(){let b=new I,N=new I,C=0,L=(t-e)/n;for(let F=0;F<=r;F++){let E=[],w=F/r,V=w*(t-e)+e;for(let K=0;K<=s;K++){let de=K/s,O=de*l+o,X=Math.sin(O),q=Math.cos(O);N.x=V*X,N.y=-w*n+p,N.z=V*q,d.push(N.x,N.y,N.z),b.set(X,L,q).normalize(),f.push(b.x,b.y,b.z),m.push(de,1-w),E.push(g++)}_.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let w=_[E][F],V=_[E+1][F],K=_[E+1][F+1],de=_[E][F+1];h.push(w,V,de),h.push(V,K,de),C+=6}c.addGroup(u,C,0),u+=C}function y(b){let N=g,C=new be,L=new I,F=0,E=b===!0?e:t,w=b===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),g++;let V=g;for(let K=0;K<=s;K++){let O=K/s*l+o,X=Math.cos(O),q=Math.sin(O);L.x=E*q,L.y=p*w,L.z=E*X,d.push(L.x,L.y,L.z),f.push(0,w,0),C.x=X*.5+.5,C.y=q*.5*w+.5,m.push(C.x,C.y),g++}for(let K=0;K<s;K++){let de=N+K,O=V+K;b===!0?h.push(O,O+1,de):h.push(O+1,O,de),F+=3}c.addGroup(u,F,b===!0?1:2),u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Es=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class i extends jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,b=new I,N=new I;for(let C=0;C<t.length;C+=3)m(t[C+0],y),m(t[C+1],b),m(t[C+2],N),l(y,b,N,v)}function l(v,y,b,N){let C=N+1,L=[];for(let F=0;F<=C;F++){L[F]=[];let E=v.clone().lerp(b,F/C),w=y.clone().lerp(b,F/C),V=C-F;for(let K=0;K<=V;K++)K===0&&F===C?L[F][K]=E:L[F][K]=E.clone().lerp(w,K/V)}for(let F=0;F<C;F++)for(let E=0;E<2*(C-F)-1;E++){let w=Math.floor(E/2);E%2===0?(f(L[F][w+1]),f(L[F+1][w]),f(L[F][w])):(f(L[F][w+1]),f(L[F+1][w+1]),f(L[F+1][w]))}}function c(v){let y=new I;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=p(v)/2/Math.PI+.5,N=u(v)/Math.PI+.5;a.push(b,1-N)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],N=a[v+4],C=Math.max(y,b,N),L=Math.min(y,b,N);C>.9&&L<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),N<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new I,y=new I,b=new I,N=new I,C=new be,L=new be,F=new be;for(let E=0,w=0;E<r.length;E+=9,w+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),C.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),F.set(a[w+4],a[w+5]),N.copy(v).add(y).add(b).divideScalar(3);let V=p(N);_(C,w+0,v,V),_(L,w+2,y,V),_(F,w+4,b,V)}}function _(v,y,b,N){N<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=N/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var gi=class extends Ms{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ms().fromJSON(s))}return this}},hx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,m;if(n&&(r=mx(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)d=i[g],f=i[g+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return Yr(r,a,t,o,l,m,0),a}};function Nu(i,e,t,n,s){let r,a;if(s===Tx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=ou(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=ou(r,i[r],i[r+1],a);return a&&xa(a,a.next)&&(Jr(a),a=a.next),a}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xa(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&vx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?dx(i,n,s,r):ux(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fx(Ss(i),e,t),Yr(i,e,t,n,s,r,2)):a===2&&px(i,e,t,n,s,r):Yr(Ss(i),e,t,n,s,r,1);break}}}function ux(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&er(s,o,r,l,a,c,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,_=o>l?o>c?o:c:l>c?l:c,p=h>d?h>f?h:f:d>f?d:f,u=zl(m,g,e,t,n),v=zl(_,p,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=u&&b&&b.z<=v;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&er(o,h,l,d,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&er(o,h,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=u;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&er(o,h,l,d,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&er(o,h,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!xa(s,r)&&Ou(s,n,n.next,r)&&Zr(s,r)&&Zr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Jr(n),Jr(n.next),n=i=r),n=n.next}while(n!==i);return Ss(n)}function px(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sx(a,o)){let l=Fu(a,o);a=Ss(a,a.next),l=Ss(l,l.next),Yr(a,e,t,n,s,r,0),Yr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mx(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ex(c));for(s.sort(gx),r=0;r<s.length;r++)t=xx(s[r],t);return t}function gx(i,e){return i.x-e.x}function xx(i,e){let t=_x(i,e);if(!t)return e;let n=Fu(t,i);return Ss(n,n.next),Ss(t,t.next)}function _x(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&er(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Zr(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&yx(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function yx(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function vx(i,e,t,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ex(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function er(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Sx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bx(i,e)&&(Zr(i,e)&&Zr(e,i)&&wx(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||xa(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xa(i,e){return i.x===e.x&&i.y===e.y}function Ou(i,e,t,n){let s=Lo(Kt(i,e,t)),r=Lo(Kt(i,e,n)),a=Lo(Kt(t,n,i)),o=Lo(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&Io(i,t,e)||r===0&&Io(i,n,e)||a===0&&Io(t,i,n)||o===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lo(i){return i>0?1:i<0?-1:0}function bx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ou(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fu(i,e){let t=new kl(i.i,i.x,i.y),n=new kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ou(i,e,t,n){let s=new kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ur=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];au(e),lu(n,e);let a=e.length;t.forEach(au);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,lu(n,t[l]);let o=hx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function au(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ni=class i extends jt{constructor(e=new gi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ax,y,b=!1,N,C,L,F;u&&(y=u.getSpacedPoints(h),b=!0,f=!1,N=u.computeFrenetFrames(h,!1),C=new I,L=new I,F=new I),f||(p=0,m=0,g=0,_=0);let E=o.extractPoints(c),w=E.shape,V=E.holes;if(!Ur.isClockWise(w)){w=w.reverse();for(let U=0,Pe=V.length;U<Pe;U++){let me=V[U];Ur.isClockWise(me)&&(V[U]=me.reverse())}}let de=Ur.triangulateShape(w,V),O=w;for(let U=0,Pe=V.length;U<Pe;U++){let me=V[U];w=w.concat(me)}function X(U,Pe,me){return Pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(Pe,me)}let q=w.length,pe=de.length;function xe(U,Pe,me){let we,_e,ze,Ne=U.x-Pe.x,T=U.y-Pe.y,M=me.x-U.x,Y=me.y-U.y,ce=Ne*Ne+T*T,ve=Ne*Y-T*M;if(Math.abs(ve)>Number.EPSILON){let Me=Math.sqrt(ce),Be=Math.sqrt(M*M+Y*Y),Ie=Pe.x-T/Me,ue=Pe.y+Ne/Me,tt=me.x-Y/Be,je=me.y+M/Be,Ae=((tt-Ie)*Y-(je-ue)*M)/(Ne*Y-T*M);we=Ie+Ne*Ae-U.x,_e=ue+T*Ae-U.y;let ft=we*we+_e*_e;if(ft<=2)return new be(we,_e);ze=Math.sqrt(ft/2)}else{let Me=!1;Ne>Number.EPSILON?M>Number.EPSILON&&(Me=!0):Ne<-Number.EPSILON?M<-Number.EPSILON&&(Me=!0):Math.sign(T)===Math.sign(Y)&&(Me=!0),Me?(we=-T,_e=Ne,ze=Math.sqrt(ce)):(we=Ne,_e=T,ze=Math.sqrt(ce/2))}return new be(we/ze,_e/ze)}let fe=[];for(let U=0,Pe=O.length,me=Pe-1,we=U+1;U<Pe;U++,me++,we++)me===Pe&&(me=0),we===Pe&&(we=0),fe[U]=xe(O[U],O[me],O[we]);let Se=[],Re,k=fe.concat();for(let U=0,Pe=V.length;U<Pe;U++){let me=V[U];Re=[];for(let we=0,_e=me.length,ze=_e-1,Ne=we+1;we<_e;we++,ze++,Ne++)ze===_e&&(ze=0),Ne===_e&&(Ne=0),Re[we]=xe(me[we],me[ze],me[Ne]);Se.push(Re),k=k.concat(Re)}for(let U=0;U<p;U++){let Pe=U/p,me=m*Math.cos(Pe*Math.PI/2),we=g*Math.sin(Pe*Math.PI/2)+_;for(let _e=0,ze=O.length;_e<ze;_e++){let Ne=X(O[_e],fe[_e],we);ie(Ne.x,Ne.y,-me)}for(let _e=0,ze=V.length;_e<ze;_e++){let Ne=V[_e];Re=Se[_e];for(let T=0,M=Ne.length;T<M;T++){let Y=X(Ne[T],Re[T],we);ie(Y.x,Y.y,-me)}}}let P=g+_;for(let U=0;U<q;U++){let Pe=f?X(w[U],k[U],P):w[U];b?(L.copy(N.normals[0]).multiplyScalar(Pe.x),C.copy(N.binormals[0]).multiplyScalar(Pe.y),F.copy(y[0]).add(L).add(C),ie(F.x,F.y,F.z)):ie(Pe.x,Pe.y,0)}for(let U=1;U<=h;U++)for(let Pe=0;Pe<q;Pe++){let me=f?X(w[Pe],k[Pe],P):w[Pe];b?(L.copy(N.normals[U]).multiplyScalar(me.x),C.copy(N.binormals[U]).multiplyScalar(me.y),F.copy(y[U]).add(L).add(C),ie(F.x,F.y,F.z)):ie(me.x,me.y,d/h*U)}for(let U=p-1;U>=0;U--){let Pe=U/p,me=m*Math.cos(Pe*Math.PI/2),we=g*Math.sin(Pe*Math.PI/2)+_;for(let _e=0,ze=O.length;_e<ze;_e++){let Ne=X(O[_e],fe[_e],we);ie(Ne.x,Ne.y,d+me)}for(let _e=0,ze=V.length;_e<ze;_e++){let Ne=V[_e];Re=Se[_e];for(let T=0,M=Ne.length;T<M;T++){let Y=X(Ne[T],Re[T],we);b?ie(Y.x,Y.y+y[h-1].y,y[h-1].x+me):ie(Y.x,Y.y,d+me)}}}B(),W();function B(){let U=s.length/3;if(f){let Pe=0,me=q*Pe;for(let we=0;we<pe;we++){let _e=de[we];Te(_e[2]+me,_e[1]+me,_e[0]+me)}Pe=h+p*2,me=q*Pe;for(let we=0;we<pe;we++){let _e=de[we];Te(_e[0]+me,_e[1]+me,_e[2]+me)}}else{for(let Pe=0;Pe<pe;Pe++){let me=de[Pe];Te(me[2],me[1],me[0])}for(let Pe=0;Pe<pe;Pe++){let me=de[Pe];Te(me[0]+q*h,me[1]+q*h,me[2]+q*h)}}n.addGroup(U,s.length/3-U,0)}function W(){let U=s.length/3,Pe=0;Z(O,Pe),Pe+=O.length;for(let me=0,we=V.length;me<we;me++){let _e=V[me];Z(_e,Pe),Pe+=_e.length}n.addGroup(U,s.length/3-U,1)}function Z(U,Pe){let me=U.length;for(;--me>=0;){let we=me,_e=me-1;_e<0&&(_e=U.length-1);for(let ze=0,Ne=h+p*2;ze<Ne;ze++){let T=q*ze,M=q*(ze+1),Y=Pe+we+T,ce=Pe+_e+T,ve=Pe+_e+M,Me=Pe+we+M;Ce(Y,ce,ve,Me)}}}function ie(U,Pe,me){l.push(U),l.push(Pe),l.push(me)}function Te(U,Pe,me){De(U),De(Pe),De(me);let we=s.length/3,_e=v.generateTopUV(n,s,we-3,we-2,we-1);Fe(_e[0]),Fe(_e[1]),Fe(_e[2])}function Ce(U,Pe,me,we){De(U),De(Pe),De(we),De(Pe),De(me),De(we);let _e=s.length/3,ze=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Fe(ze[0]),Fe(ze[1]),Fe(ze[3]),Fe(ze[1]),Fe(ze[2]),Fe(ze[3])}function De(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Fe(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,e.options)}},Ax={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(f,1-g),new be(_,1-u)]:[new be(o,1-l),new be(h,1-d),new be(m,1-g),new be(p,1-u)]}};function Rx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ra=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var oa=class i extends jt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/s,m=new I,g=new be;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let u=r+p/n*a;m.x=d*Math.cos(u),m.y=d*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let u=0;u<n;u++){let v=u+p,y=v,b=v+n+1,N=v+n+2,C=v+1;o.push(y,b,C),o.push(b,N,C)}}this.setIndex(o),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jn=class i extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,f=new I,m=[],g=[],_=[],p=[];for(let u=0;u<=n;u++){let v=[],y=u/n,b=0;u===0&&a===0?b=.5/t:u===n&&l===Math.PI&&(b=-.5/t);for(let N=0;N<=t;N++){let C=N/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(C+b,1-y),v.push(c++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let y=h[u][v+1],b=h[u][v],N=h[u+1][v],C=h[u+1][v+1];(u!==0||a>0)&&m.push(y,b,C),(u!==n-1||l<Math.PI)&&m.push(b,N,C)}this.setIndex(m),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},aa=class i extends sa{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ue=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Ue{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends dr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*n-t;break;case ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,u=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*_+.5*g,b=m*p-m*_;for(let N=0;N!==o;++N)r[N]=u*a[h+N]+v*a[c+N]+y*a[l+N]+b*a[d+N];return r}},Vl=class extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Wl=class extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case Oo:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Oo;var bs=class extends oi{};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=No;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends oi{};Xl.prototype.ValueTypeName="color";var ql=class extends oi{};ql.prototype.ValueTypeName="number";var Yl=class extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends oi{InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.DefaultInterpolation=Oo;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends oi{};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=No;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends oi{};Zl.prototype.ValueTypeName="vector";var la={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Px=new Jl,Ts=class{constructor(e){this.manager=e!==void 0?e:Px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},$l=class extends Error{constructor(e,t){super(e),this.response=t}},Kl=class extends Ts{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=la.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ti[e],d=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,_=0,p=new ReadableStream({start(u){v();function v(){d.read().then(({done:y,value:b})=>{if(y)u.close();else{_+=b.byteLength;let N=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let C=0,L=h.length;C<L;C++){let F=h[C];F.onProgress&&F.onProgress(N)}u.enqueue(b),v()}})}}});return new Response(p)}else throw new $l(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{la.add(e,c);let h=Ti[e];delete Ti[e];for(let d=0,f=h.length;d<f;d++){let m=h[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let d=0,f=h.length;d<f;d++){let m=h[d];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var jl=class extends Ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=la.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Fr("img");function l(){h(),la.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ca=class extends Ts{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ll,o=new Kl(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Bn,a.wrapT=c.wrapT!==void 0?c.wrapT:Bn,a.magFilter=c.magFilter!==void 0?c.magFilter:gn,a.minFilter=c.minFilter!==void 0?c.minFilter:gn,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=or),c.mipmapCount===1&&(a.minFilter=gn),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,s),a}},ha=class extends Ts{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,a=new jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Kr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},fr=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ll=new kt,cu=new I,hu=new I,ua=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var uu=new kt,Ar=new I,cl=new I,Ql=class extends ua{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ar),cl.copy(n.position),cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cl),n.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}},ss=class extends Kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ec=class extends ua{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uc="\\[\\]\\.:\\/",Ix=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",Lx="[^"+uc.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",dc),Ux=/(WCOD+)?/.source.replace("WCOD",Lx),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Fx=new RegExp("^"+Dx+Ux+Nx+Ox+"$"),Bx=["material","materials","bones","map"],tc=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(e){let t=Fx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=tc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);var da=class{constructor(e,t,n=0,s=1/0){this.ray=new lr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(du),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(du),n}};function du(i,e){return i.distance-e.distance}function nc(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)nc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);var ya=class extends ca{constructor(e){super(e),this.type=pi}parse(e){let a=function(F,E){switch(F){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(E||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(E||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(E||""))}},h=`
`,d=function(F,E,w){E=E||1024;let K=F.pos,de=-1,O=0,X="",q=String.fromCharCode.apply(null,new Uint16Array(F.subarray(K,K+128)));for(;0>(de=q.indexOf(h))&&O<E&&K<F.byteLength;)X+=q,O+=q.length,K+=128,q+=String.fromCharCode.apply(null,new Uint16Array(F.subarray(K,K+128)));return-1<de?(w!==!1&&(F.pos+=O+de+1),X+q.slice(0,de)):!1},f=function(F){let E=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,K=/^\s*FORMAT=(\S+)\s*$/,de=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},X,q;for((F.pos>=F.byteLength||!(X=d(F)))&&a(1,"no header found"),(q=X.match(E))||a(3,"bad initial token"),O.valid|=1,O.programtype=q[1],O.string+=X+`
`;X=d(F),X!==!1;){if(O.string+=X+`
`,X.charAt(0)==="#"){O.comments+=X+`
`;continue}if((q=X.match(w))&&(O.gamma=parseFloat(q[1])),(q=X.match(V))&&(O.exposure=parseFloat(q[1])),(q=X.match(K))&&(O.valid|=2,O.format=q[1]),(q=X.match(de))&&(O.valid|=4,O.height=parseInt(q[1],10),O.width=parseInt(q[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},m=function(F,E,w){let V=E;if(V<8||V>32767||F[0]!==2||F[1]!==2||F[2]&128)return new Uint8Array(F);V!==(F[2]<<8|F[3])&&a(3,"wrong scanline width");let K=new Uint8Array(4*E*w);K.length||a(4,"unable to allocate buffer space");let de=0,O=0,X=4*V,q=new Uint8Array(4),pe=new Uint8Array(X),xe=w;for(;xe>0&&O<F.byteLength;){O+4>F.byteLength&&a(1),q[0]=F[O++],q[1]=F[O++],q[2]=F[O++],q[3]=F[O++],(q[0]!=2||q[1]!=2||(q[2]<<8|q[3])!=V)&&a(3,"bad rgbe scanline format");let fe=0,Se;for(;fe<X&&O<F.byteLength;){Se=F[O++];let k=Se>128;if(k&&(Se-=128),(Se===0||fe+Se>X)&&a(3,"bad scanline data"),k){let P=F[O++];for(let B=0;B<Se;B++)pe[fe++]=P}else pe.set(F.subarray(O,O+Se),fe),fe+=Se,O+=Se}let Re=V;for(let k=0;k<Re;k++){let P=0;K[de]=pe[k+P],P+=V,K[de+1]=pe[k+P],P+=V,K[de+2]=pe[k+P],P+=V,K[de+3]=pe[k+P],de+=4}xe--}return K},g=function(F,E,w,V){let K=F[E+3],de=Math.pow(2,K-128)/255;w[V+0]=F[E+0]*de,w[V+1]=F[E+1]*de,w[V+2]=F[E+2]*de,w[V+3]=1},_=function(F,E,w,V){let K=F[E+3],de=Math.pow(2,K-128)/255;w[V+0]=jr.toHalfFloat(Math.min(F[E+0]*de,65504)),w[V+1]=jr.toHalfFloat(Math.min(F[E+1]*de,65504)),w[V+2]=jr.toHalfFloat(Math.min(F[E+2]*de,65504)),w[V+3]=jr.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let u=f(p),v=u.width,y=u.height,b=m(p.subarray(p.pos),v,y),N,C,L;switch(this.type){case Xn:L=b.length/4;let F=new Float32Array(L*4);for(let w=0;w<L;w++)g(b,w*4,F,w*4);N=F,C=Xn;break;case pi:L=b.length/4;let E=new Uint16Array(L*4);for(let w=0;w<L;w++)_(b,w*4,E,w*4);N=E,C=pi;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:N,header:u.string,gamma:u.gamma,exposure:u.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case Xn:case pi:a.colorSpace=ni,a.minFilter=gn,a.magFilter=gn,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};var Qr=new I;function $n(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qr.copy(e),Qr[n]=0,Qr.normalize();let c=.5*a/(a+o),h=1-Qr.angleTo(i)/l;return Math.sign(Qr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ln=class extends et{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,g=new I,_=.5/s;for(let p=0,u=0;p<h.length;p+=3,u+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*r,h[p+1]=c.y*Math.sign(o.y)+l.y*r,h[p+2]=c.z*Math.sign(o.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[u+0]=$n(g,l,"z","y",r,n),f[u+1]=1-$n(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[u+0]=1-$n(g,l,"z","y",r,n),f[u+1]=1-$n(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[u+0]=1-$n(g,l,"x","z",r,e),f[u+1]=$n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[u+0]=1-$n(g,l,"x","z",r,e),f[u+1]=1-$n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[u+0]=1-$n(g,l,"x","y",r,e),f[u+1]=1-$n(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[u+0]=$n(g,l,"x","y",r,e),f[u+1]=1-$n(g,l,"y","x",r,t);break}}};function Hx(i,e){let t=new gi(i.map(n=>new be(n[0],n[1])));for(let n of e||[])t.holes.push(new Ms(n.map(s=>new be(s[0],s[1]))));return t}function tn(i,e,t,n,s){let r=n===void 0?Math.min(.0018,e*.12):n,a=new Ni(Hx(i,s),{depth:Math.max(5e-4,e-2*r),bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:10});a.translate(0,0,-Math.max(5e-4,e-2*r)/2),a.rotateY(Math.PI/2),a.computeVertexNormals();let o=new he(a,t);return o.castShadow=!0,o}function Dn(i,e,t,n,s,r,a,o){let l=new Pt(e,i,n-t,a||20,1,!!o);l.rotateX(-Math.PI/2),l.translate(0,s,-(t+n)/2);let c=new he(l,r);return c.castShadow=!0,c}function fc(i,e,t,n,s){let r=new is(i.map(o=>new be(o[0],o[1])),s||24);r.rotateX(-Math.PI/2),r.translate(0,t,-e);let a=new he(r,n);return a.castShadow=!0,a}function rn(i,e,t,n,s,r,a){let o=new he(new et(i,e,t),n);return o.position.set(s,r,-a),o.castShadow=!0,o}function Bu(i){let e=i.mats,t={};{let c=new dt,h=new dt;h.add(tn([[0,-.034],[.186,-.034],[.186,-.013],[.18,-.0062],[.006,-.0062],[0,-.0105]],.0255,e.nitride));for(let g=0;g<7;g++)h.add(rn(.0262,.021,.0011,e.dark,0,-.02,.009+g*.0042));for(let g=0;g<5;g++)h.add(rn(.0262,.016,.0011,e.dark,0,-.022,.15+g*.004));h.add(rn(.004,.0085,.042,e.bore,.0112,-.0105,.083)),h.add(rn(.012,.007,.04,e.barrelSteel,.004,-.011,.083));for(let g of[-.0046,.0046])h.add(rn(.0034,.0062,.007,e.nitride,g,-.0031,.012));h.add(rn(.0034,.0052,.0035,e.nitride,0,-.0034,.176));{let g=new he(new Zn(.0017,16),e.white);g.position.set(0,-.0019,-.1741),h.add(g)}for(let g of[-.0046,.0046]){let _=new he(new en(.0012,.004),e.white);_.position.set(g*.55,-.0035,-.0084),h.add(_)}h.add(Dn(.0058,.0058,.186,.1868,-.0215,e.barrelSteel,18));{let g=new he(new Zn(.0046,16),e.bore);g.position.set(0,-.0215,-.1869),h.add(g)}c.add(h);let d=[[.004,-.0335],[.17,-.0335],[.17,-.046],[.119,-.046],[.119,-.051],[.117,-.071],[.11,-.079],[.074,-.079],[.067,-.074],[.063,-.09],[.057,-.105],[.05,-.12],[.043,-.139],[.04,-.146],[-.022,-.146],[-.026,-.139],[-.018,-.1],[-.01,-.065],[-.006,-.052],[-.017,-.045],[-.015,-.039],[.004,-.039]];c.add(tn(d,.0285,e.polymer,.002,[[[.107,-.05],[.107,-.071],[.076,-.071],[.07,-.061],[.07,-.05]]])),c.add(tn([[-.023,-.1],[.06,-.1],[.044,-.142],[-.024,-.142]],.0302,e.polymerStip,.0015)),c.add(rn(.028,.006,.066,e.polymer,0,-.149,.009));for(let g=0;g<3;g++)c.add(rn(.0288,.0022,.014,e.dark,0,-.039-.0035*g,.155-g*.002));{let g=tn([[.086,-.05],[.09,-.05],[.088,-.068],[.083,-.066]],.006,e.polymer,.001);c.add(g)}c.add(rn(.0292,.005,.009,e.nitride,0,-.041,.062));let f=new Ht;f.position.set(0,-.0215,-.19),c.add(f);let m=new Ht;m.position.set(.014,-.012,-.08),c.add(m),t.pistola={g:c,slide:h,muz:f,ej:m,h:.0215,hip:[.16,-.17,-.42],ads:[0,0,-.48],rot:-.05,travel:.045}}{let c=new dt,h=new dt;c.add(tn([[0,-.012],[.2,-.012],[.2,-.06],[.165,-.064],[.045,-.064],[0,-.058]],.0325,e.blued,.002)),c.add(rn(.004,.02,.065,e.bore,.0163,-.03,.11)),c.add(tn([[.035,-.064],[.13,-.064],[.125,-.071],[.11,-.088],[.06,-.088],[.04,-.072]],.018,e.blued,.0015,[[[.105,-.068],[.1,-.082],[.07,-.082],[.065,-.068]]])),c.add(tn([[.084,-.066],[.088,-.066],[.085,-.081],[.081,-.079]],.006,e.blued,.001)),c.add(Dn(.0108,.0103,.19,.67,-.022,e.blued,24));{let g=new he(new Zn(.0092,18),e.bore);g.position.set(0,-.022,-.6705),c.add(g)}c.add(rn(.0075,.0022,.47,e.blued,0,-.0095,.435));for(let g=0;g<14;g++)c.add(rn(.0045,.0028,.004,e.blued,0,-.0118,.22+g*.032));{let g=new he(new Jn(.0021,12,8),e.brassBright);g.position.set(0,-.0028,-.662),c.add(g)}c.add(Dn(.0112,.0112,.19,.6,-.047,e.blued,20)),c.add(Dn(.0125,.0125,.598,.615,-.047,e.blued,20)),h.add(tn([[.29,-.032],[.47,-.032],[.475,-.04],[.475,-.063],[.468,-.068],[.295,-.068],[.29,-.06]],.046,e.walnut,.006));for(let g=0;g<9;g++)h.add(rn(.0465,.002,.004,e.walnutDark,0,-.05,.31+g*.018));c.add(h);let d=[tn([[0,-.016],[-.03,-.018],[-.33,-.032],[-.36,-.034],[-.36,-.152],[-.33,-.154],[-.13,-.094],[-.085,-.098],[-.055,-.125],[-.03,-.122],[-.022,-.09],[0,-.064]],.041,e.walnut,.005),tn([[-.36,-.033],[-.385,-.033],[-.385,-.153],[-.36,-.153]],.043,e.rubber,.004)];for(let g of d)c.add(g);let f=new Ht;f.position.set(0,-.022,-.675),c.add(f);let m=new Ht;m.position.set(.02,-.03,-.11),c.add(m),t.escopeta={g:c,stock:d,pump:h,muz:f,ej:m,h:.022,hip:[.155,-.175,-.2],ads:[0,0,-.2],rot:-.035,travel:.085}}{let c=new dt,h=new dt,d=-.068;c.add(tn([[0,-.044],[.185,-.044],[.185,-.085],[.012,-.085],[0,-.078]],.0285,e.anod,.0016));for(let _=0;_<44;_++)c.add(rn(.021,.0034,.0052,e.anod,0,-.0418,.008+_*.0099));c.add(rn(.003,.012,.045,e.bore,.0145,-.066,.1)),c.add(rn(.002,.013,.05,e.anod,.0158,-.066,.1)),c.add(Dn(.0055,.0055,.02,.045,-.074,e.anod,12).translateX(.017)),h.add(tn([[-.03,-.05],[.01,-.05],[.01,-.056],[-.03,-.056]],.05,e.anod,.002)),c.add(h);{let _=Dn(.0225,.0225,.185,.45,d+.003,e.anod,8);_.rotation.z=Math.PI/8,c.add(_)}for(let _ of[-1,1])for(let p=0;p<5;p++)c.add(rn(.002,.006,.03,e.bore,_*.0205,d+.003,.22+p*.045));c.add(Dn(.0085,.0082,.45,.58,d,e.blued,16)),c.add(Dn(.0105,.0105,.58,.624,d,e.blued,16));for(let _=0;_<4;_++){let p=rn(.0022,.022,.028,e.bore,0,d,.6);p.rotation.z=_*Math.PI/4,p.position.set(0,d,-.603),c.add(p)}{let _=new he(new Zn(.0068,14),e.bore);_.position.set(0,d,-.6245),c.add(_)}c.add(tn([[.005,-.085],[.16,-.085],[.16,-.1],[.125,-.104],[.125,-.135],[.07,-.135],[.07,-.104],[.04,-.104],[.005,-.098]],.0275,e.anod,.0016)),c.add(tn([[.035,-.104],[.07,-.104],[.07,-.12],[.06,-.126],[.03,-.122]],.02,e.anod,.0012,[[[.065,-.107],[.065,-.119],[.04,-.118],[.04,-.107]]])),c.add(tn([[.012,-.098],[.04,-.1],[.022,-.19],[-.012,-.19],[-.008,-.17]],.029,e.polymerStip,.003)),c.add(tn([[.073,-.133],[.122,-.133],[.128,-.17],[.142,-.25],[.153,-.288],[.094,-.296],[.085,-.255],[.078,-.18]],.0225,e.fde,.0025)),c.add(tn([[.09,-.29],[.157,-.284],[.159,-.297],[.092,-.304]],.027,e.fde,.002));let f=[Dn(.0145,.0145,-.24,0,-.07,e.anod,20),tn([[-.12,-.05],[-.27,-.052],[-.275,-.06],[-.275,-.155],[-.255,-.158],[-.2,-.1],[-.125,-.088]],.036,e.polymer,.004),tn([[-.275,-.058],[-.288,-.058],[-.288,-.157],[-.275,-.157]],.038,e.rubber,.003)];for(let _ of f)c.add(_);c.add(Dn(.0195,.0195,.03,.1,0,e.anodMatte,28,!0)),c.add(Dn(.0145,.0145,.03,.1,0,e.anodMatte,28,!0));{let _=new oa(.0145,.0195,28);_.rotateY(Math.PI);let p=new he(_,e.anodMatte);p.position.z=-.03,c.add(p);let u=new he(_.clone().rotateY(Math.PI),e.anodMatte);u.position.z=-.1,c.add(u)}{let _=new he(new Zn(.0145,28),e.lens);_.position.z=-.099,c.add(_)}c.add(rn(.022,.022,.05,e.anodMatte,0,-.028,.065));{let _=new he(new Pt(.0065,.0065,.01,14),e.anodMatte);_.position.set(0,.024,-.065),c.add(_)}let m=new Ht;m.position.set(0,d,-.63),c.add(m);let g=new Ht;g.position.set(.018,-.066,-.1),c.add(g),t.rifle={g:c,stock:f,bolt:h,muz:m,ej:g,h:.068,hip:[.15,-.15,-.2],ads:[0,0,-.2],rot:-.03,travel:.03,redDot:!0}}{let c=new dt,h=new dt,d=-.046;c.add(tn([[-.39,-.048],[-.12,-.04],[-.02,-.054],[.2,-.06],[.56,-.064],[.565,-.072],[.56,-.088],[.16,-.096],[.13,-.108],[.04,-.108],[0,-.1],[-.035,-.118],[-.065,-.165],[-.095,-.163],[-.085,-.118],[-.12,-.108],[-.36,-.175],[-.39,-.176]],.044,e.walnut,.007)),c.add(tn([[-.39,-.047],[-.41,-.047],[-.41,-.177],[-.39,-.177]],.046,e.rubber,.004)),c.add(tn([[.035,-.104],[.13,-.104],[.125,-.111],[.11,-.13],[.06,-.13],[.042,-.112]],.016,e.blued,.0012,[[[.105,-.108],[.1,-.124],[.07,-.124],[.064,-.108]]])),c.add(Dn(.0172,.0172,-.025,.2,d,e.blued,24)),c.add(fc([[0,0],[.0125,0],[.0125,.03],[.0095,.46],[.0092,.475],[0,.475]],.2,d,e.blued,24));{let g=new he(new Zn(.0038,12),e.bore);g.position.set(0,d,-.6755),c.add(g)}h.add(Dn(.0105,.0105,-.06,-.02,d,e.steelBright,18));{let g=new he(new Pt(.0034,.0034,.055,10),e.steelBright);g.rotation.z=Math.PI/2-.55,g.position.set(.028,d-.012,.02),g.castShadow=!0,h.add(g);let _=new he(new Jn(.0095,16,12),e.steelBright);_.position.set(.052,d-.027,.02),_.castShadow=!0,h.add(_)}c.add(h),c.add(Dn(.0152,.0152,-.04,.22,0,e.anodMatte,32)),c.add(fc([[.0152,0],[.026,.05],[.0265,.1],[.0255,.103],[0,.103]],.22,0,e.anodMatte,32)),c.add(fc([[0,0],[.0205,0],[.021,.06],[.0152,.08]],-.12,0,e.anodMatte,32));{let g=new he(new Zn(.024,32),e.lens);g.position.z=-.323,c.add(g)}{let g=new he(new Pt(.0108,.0108,.026,20),e.anodMatte);g.position.set(0,.026,-.1025),c.add(g);let _=new he(new Pt(.0108,.0108,.026,20),e.anodMatte);_.rotation.z=Math.PI/2,_.position.set(.026,0,-.1025),c.add(_)}for(let g of[.015,.165])c.add(Dn(.0185,.0185,g-.008,g+.008,0,e.blued,24)),c.add(rn(.012,.03,.016,e.blued,0,-.022,g));c.add(rn(.014,.006,.22,e.blued,0,-.031,.09));let f=new Ht;f.position.set(0,d,-.68),c.add(f);let m=new Ht;m.position.set(.02,d+.005,-.05),c.add(m),t.sniper={g:c,bolt:h,muz:f,ej:m,h:.046,hip:[.155,-.17,-.22],ads:[0,0,-.2],rot:-.03,travel:.075,scope:!0}}for(let c in t)t[c].g.traverse(h=>{h.isMesh&&(h.castShadow=!1,h.receiveShadow=!1)});let n=new Ue({color:2763565,roughness:.85,metalness:.05}),s=new Ue({color:3816246,roughness:.9}),r=new Ue({color:3027510,roughness:.97}),a=(c,h,d)=>new I(c,h,-d);function o(c,h,d,f,m,g,_,p,u){let v=new he(new Ln(m,g,_,3,Math.min(m,g,_)*.38),n);v.position.copy(a(h,d,f)),v.rotation.set(p||0,0,u||0),v.castShadow=!0,c.add(v);for(let y=0;y<4;y++){let b=new he(new Ln(m*.3,g*.2,_*.22,2,.003),s);b.position.set(v.position.x+(h>=0?-1:1)*m*.42,v.position.y+g*(.32-y*.21),v.position.z-_*.05),b.rotation.copy(v.rotation),c.add(b)}return v}function l(c,h,d,f,m){let g=a(...h),_=a(...d),p=_.clone().sub(g),u=p.length(),v=new he(new Yn(f,u,6,14),m);return v.position.copy(g).addScaledVector(p,.5),v.quaternion.setFromUnitVectors(new I(0,1,0),p.normalize()),v.castShadow=!0,c.add(v),v}{let c=t.pistola.g;o(c,.006,-.103,.014,.05,.086,.07,-.38),o(c,-.03,-.1,.02,.03,.08,.075,-.38),l(c,[-.02,-.047,.035],[-.02,-.05,.1],.0085,n),l(c,[.03,-.145,-.03],[.15,-.33,-.38],.03,r),l(c,[-.038,-.142,-.025],[-.16,-.33,-.38],.03,r)}{let c=t.rifle.g,h=-.068;o(c,.003,-.14,.016,.048,.08,.065,-.3),l(c,[.022,-.18,-.01],[.17,-.31,-.3],.031,r),o(c,-.004,h-.016,.33,.06,.046,.09,0,.25),l(c,[-.022,h-.04,.31],[-.19,-.3,.02],.03,r)}{let c=t.escopeta.g,h=t.escopeta.pump;o(c,.003,-.1,-.045,.05,.075,.07,-.5),l(c,[.022,-.13,-.07],[.17,-.29,-.34],.031,r),o(h,-.003,-.066,.38,.062,.048,.1,0,.25),l(h,[-.024,-.085,.36],[-.19,-.3,.05],.03,r)}{let c=t.sniper.g;o(c,.003,-.135,-.065,.05,.075,.07,-.6),l(c,[.022,-.165,-.09],[.17,-.31,-.37],.031,r),o(c,-.004,-.104,.3,.062,.046,.09,0,.25),l(c,[-.022,-.12,.28],[-.19,-.3,0],.03,r)}return t}function Hu(i){let e={pistola:[[0,0],[.005,0],[.005,.001],[.0048,.0012],[.0049,.019],[.0047,.019],[0,.019]],rifle:[[0,0],[.0048,0],[.0048,.001],[.0046,.0013],[.0047,.036],[.0031,.039],[.0031,.045],[0,.045]],sniper:[[0,0],[.006,0],[.006,.0012],[.0057,.0016],[.0059,.039],[.0043,.043],[.0043,.051],[0,.051]],escopeta:[[0,0],[.0104,0],[.0104,.002],[.0101,.003],[.0101,.07],[0,.07]]}[i],t=new is(e.map(n=>new be(n[0],n[1])),12);return t.translate(0,-e[e.length-1][1]/2,0),t}var Rs=class i extends he{constructor(){let e=i.SkyShader,t=new si({name:e.name,uniforms:lc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:wn,depthWrite:!1});super(new et(1,1,1),t),this.isSky=!0}};Rs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function pc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new jt,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=zu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][f]);let g=zu(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function zu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new ln(a,t,n);return s!==void 0&&(l.gpuType=s),l}var Q=(i,e)=>i+Math.random()*(e-i);function sn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function nn(i,e,t){let n=new ri(i);return t!==!1&&(n.colorSpace=Qt),n.anisotropy=8,e&&(n.wrapS=n.wrapT=Qi,n.repeat.set(e[0],e[1])),n}function Cs(i,e){let t=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,t,n).data,r=sn(t,n),a=r.getContext("2d"),o=a.createImageData(t,n),l=o.data,c=(h,d)=>s[((d+n)%n*t+(h+t)%t)*4]/255;for(let h=0;h<n;h++)for(let d=0;d<t;d++){let f=(c(d+1,h)-c(d-1,h))*e,m=(c(d,h+1)-c(d,h-1))*e,g=-f,_=-m,p=1,u=Math.hypot(g,_,p);g/=u,_/=u,p/=u;let v=(h*t+d)*4;l[v]=(g*.5+.5)*255,l[v+1]=(_*.5+.5)*255,l[v+2]=(p*.5+.5)*255,l[v+3]=255}return a.putImageData(o,0,0),r}function Oi(i,e,t,n,s,r,a,o,l){for(let c=0;c<n;c++)i.globalAlpha=Q(o||.2,l||.7),i.fillStyle=s[Math.random()*s.length|0],i.beginPath(),i.arc(Math.random()*e,Math.random()*t,Q(r,a),0,6.283),i.fill();i.globalAlpha=1}function mc(i,e,t,n,s,r){let a=sn(i,e),o=a.getContext("2d");return o.fillStyle=t,o.fillRect(0,0,i,e),Oi(o,i,e,s,n,.4,r),a}function zx(){let e=sn(1024,1024),t=e.getContext("2d"),n=sn(1024,1024),s=n.getContext("2d");t.fillStyle="#7d6c52",t.fillRect(0,0,1024,1024),s.fillStyle="#000",s.fillRect(0,0,1024,1024),Oi(t,1024,1024,2e4,["#6a5a43","#8e7c60","#5c4e3a","#9b8a6c"],.5,2.2,.3,.7);let r=["#9a9187","#857c71","#b0a89c","#6f675e","#a08a6c","#8b7355","#c2b8a8","#5d564e"];for(let a=0;a<9e3;a++){let o=Math.random()*1024,l=Math.random()*1024,c=Q(1.5,6.5)*(Math.random()<.08?1.8:1),h=Q(.6,1),d=Math.random()*3.14;for(let[f,m]of[[0,0],[1024,0],[-1024,0],[0,1024],[0,-1024]]){let g=o+f,_=l+m;if(g<-20||g>1044||_<-20||_>1044)continue;t.save(),t.translate(g+c*.35,_+c*.35),t.rotate(d),t.scale(1,h),t.fillStyle="rgba(30,22,14,.45)",t.beginPath(),t.arc(0,0,c,0,6.283),t.fill(),t.restore(),t.save(),t.translate(g,_),t.rotate(d),t.scale(1,h);let p=t.createRadialGradient(-c*.35,-c*.35,c*.1,0,0,c),u=r[a%r.length];p.addColorStop(0,"#e8e2d8"),p.addColorStop(.25,u),p.addColorStop(1,"#3f3830"),t.fillStyle=p,t.beginPath(),t.arc(0,0,c,0,6.283),t.fill(),t.restore(),s.save(),s.translate(g,_),s.rotate(d),s.scale(1,h);let v=s.createRadialGradient(0,0,0,0,0,c);v.addColorStop(0,"#fff"),v.addColorStop(1,"#000"),s.fillStyle=v,s.beginPath(),s.arc(0,0,c,0,6.283),s.fill(),s.restore()}}return{map:nn(e,[70,70]),normal:nn(Cs(n,3),[70,70],!1)}}function ku(i){let e={},t=Cs(mc(256,256,"#808080",["#ffffff","#000000"],5e3,1.3),1.6),n=(()=>{let o=sn(256,256),l=o.getContext("2d");l.fillStyle="#808080",l.fillRect(0,0,256,256);for(let c=0;c<500;c++){l.strokeStyle=Math.random()<.5?"rgba(255,255,255,.15)":"rgba(0,0,0,.15)",l.beginPath();let h=Math.random()*256;l.moveTo(0,h),l.lineTo(256,h+Q(-1,1)),l.stroke()}return Cs(o,.8)})(),s=nn(t,[6,6],!1),r=nn(n,[2,2],!1);e.polymer=new Ue({color:1513498,roughness:.72,metalness:.02,normalMap:r,normalScale:new be(.15,.15)}),e.polymerStip=new Ue({color:1447705,roughness:.88,metalness:0,normalMap:s,normalScale:new be(.9,.9)}),e.nitride=new Ue({color:1908514,roughness:.38,metalness:.85,normalMap:r,normalScale:new be(.25,.25)}),e.blued=new xi({color:1382172,roughness:.26,metalness:.92,clearcoat:.4,clearcoatRoughness:.2}),e.barrelSteel=new Ue({color:2763824,roughness:.3,metalness:.95}),e.steelBright=new Ue({color:10132899,roughness:.22,metalness:1}),e.anod=new Ue({color:2105894,roughness:.55,metalness:.55,normalMap:r,normalScale:new be(.1,.1)}),e.anodMatte=new Ue({color:1710877,roughness:.7,metalness:.4,side:vn}),e.fde=new Ue({color:9074262,roughness:.8,metalness:0,normalMap:s,normalScale:new be(.3,.3)}),e.rubber=new Ue({color:921103,roughness:.95}),e.dark=new Ue({color:657931,roughness:.6,metalness:.5}),e.bore=new ii({color:197379}),e.white=new ii({color:16053486}),e.brassBright=new Ue({color:14201434,metalness:1,roughness:.2}),e.lens=new xi({color:9416912,metalness:0,roughness:.02,transparent:!0,opacity:.1,clearcoat:1,depthWrite:!1});let a=i.wood;return e.walnut=new xi({map:a.map,roughnessMap:a.rough,bumpMap:a.bump,bumpScale:1.5,color:8014378,roughness:.55,clearcoat:.6,clearcoatRoughness:.25}),e.walnutDark=new Ue({color:2758412,roughness:.8}),e.brass=new Ue({color:13212229,metalness:1,roughness:.28}),e.hull=new Ue({color:10689816,roughness:.55}),e}function Gu(i,e,t,n){let s={targets:[],hittables:[],updaters:[],flags:[]},r=(k,P,B)=>(k.userData.kind=P,B&&(k.userData.t=B),s.hittables.push(k),k),a=new Rs;a.scale.setScalar(4500),e.add(a);let o=a.material.uniforms;o.turbidity.value=2.6,o.rayleigh.value=2.4,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82;let l=new I().setFromSphericalCoords(1,As.degToRad(58),As.degToRad(325));o.sunPosition.value.copy(l);let c=new ts(i);if(t.hdr){let k=c.fromEquirectangular(t.hdr).texture;e.environment=k,e.environmentIntensity=.75}else{let k=new ns;k.add(a.clone()),e.environment=c.fromScene(k).texture}e.fog=new hr(12570846,.0021);let h=new fr(13624063,5917237,.25);e.add(h);let d=new pr(16773596,3.8);d.position.copy(l).multiplyScalar(200).add(new I(0,0,-60)),d.castShadow=n>=1,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-85,right:85,top:105,bottom:-105,near:20,far:600}),d.shadow.bias=-4e-4,d.shadow.normalBias=.03,d.target.position.set(0,0,-60),e.add(d,d.target),s.sun=d;let f=t.grass;f.wrapS=f.wrapT=Qi,f.repeat.set(120,120),f.colorSpace=Qt,f.anisotropy=8;let m=new he(new en(1600,1600,1,1),new Ue({map:f,color:10133616,roughness:1}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,e.add(m),r(m,"grass");let g=zx(),_=new Ue({map:g.map,normalMap:g.normal,normalScale:new be(1.2,1.2),roughness:.97}),p=new he(new en(20,212),_);p.rotation.x=-Math.PI/2,p.position.set(0,.01,-103),p.receiveShadow=!0,e.add(p),r(p,"dirt"),g.map.repeat.set(7,72),g.normal.repeat.set(7,72);let u=new Ue({map:f.clone(),color:9210466,roughness:1});u.map.repeat.set(30,3);function v(k,P,B,W){let Z=new gi([new be(-W/2,0),new be(W/2,0),new be(B/2,P),new be(-B/2,P)]),ie=new Ni(Z,{depth:k,bevelEnabled:!1,steps:1}),Te=ie.attributes.position;for(let Ce=0;Ce<Te.count;Ce++)Te.getY(Ce)>.1&&Te.setY(Ce,Te.getY(Ce)+Q(-.25,.25));return ie.computeVertexNormals(),ie}for(let k of[-1,1]){let P=new he(v(205,4.2,3,12),u);P.position.set(k*19,0,-2),P.rotation.y=Math.PI,P.castShadow=P.receiveShadow=!0,e.add(P),r(P,"berm")}{let k=new he(v(60,13,8,34),u);k.rotation.y=Math.PI/2,k.position.set(-30,0,-228),k.castShadow=k.receiveShadow=!0,e.add(k),r(k,"berm")}{let k=new en(2400,2400,80,80);k.rotateX(-Math.PI/2);let P=k.attributes.position;for(let W=0;W<P.count;W++){let Z=P.getX(W),ie=P.getZ(W),Te=Math.hypot(Z,ie+100),Ce=As.smoothstep(Te,260,700);P.setY(W,Ce*(40*Math.sin(Z*.004)+30*Math.cos(ie*.005+1)+25*Math.sin((Z+ie)*.009)+55)-1)}k.computeVertexNormals();let B=new he(k,new Ue({map:f.clone(),color:8359770,roughness:1}));B.material.map.repeat.set(200,200),B.receiveShadow=!1,e.add(B)}{let k=[],P=[],B=[new Pt(.18,.32,4,7).translate(0,2,0)];for(let ze=0;ze<5;ze++){let Ne=new Es(2.6-ze*.42,3.2,14,3),T=Ne.attributes.position;for(let M=0;M<T.count;M++)if(T.getY(M)<1.5){let Y=Q(.8,1.25);T.setX(M,T.getX(M)*Y),T.setZ(M,T.getZ(M)*Y),T.setY(M,T.getY(M)-Q(0,.35))}B.push(Ne.translate(0,3.2+ze*1.8,0))}let W=[new Pt(.22,.38,4.5,7).translate(0,2.25,0)];for(let ze=0;ze<7;ze++){let Ne=new ra(Q(1.6,2.4),2),T=Ne.attributes.position;for(let M=0;M<T.count;M++)T.setXYZ(M,T.getX(M)*Q(.85,1.15),T.getY(M)*Q(.8,1.1),T.getZ(M)*Q(.85,1.15));Ne.translate(Q(-1.6,1.6),Q(4.8,7.5),Q(-1.6,1.6)),W.push(Ne)}let Z=(ze,Ne,T)=>ze.map((M,Y)=>{M=M.index?M.toNonIndexed():M;let ce=M.attributes.position.count,ve=new Float32Array(ce*3),Me=new ut(Y===0?Ne:T);for(let Be=0;Be<ce;Be++){let Ie=Y===0?1:Q(.75,1.15);ve[Be*3]=Me.r*Ie,ve[Be*3+1]=Me.g*Ie,ve[Be*3+2]=Me.b*Ie}return M.setAttribute("color",new ln(ve,3)),M.deleteAttribute("uv"),M.computeVertexNormals(),M}),ie=pc(Z(B,4863268,2242591)),Te=pc(Z(W,5061162,4019493)),Ce=new Ue({vertexColors:!0,roughness:.95}),De=n>=2?130:80,Fe=new ur(ie,Ce,De),U=new ur(Te,Ce,De),Pe=new kt,me=new An,we=new I,_e=new I;for(let ze=0;ze<De;ze++)for(let Ne of[Fe,U]){let T,M;do T=Q(-160,160),M=Q(40,-330);while(Math.abs(T)<28&&M>-250);let Y=Q(.8,1.7);me.setFromAxisAngle(new I(0,1,0),Q(0,6.28)),we.set(Y,Y*Q(.85,1.25),Y),_e.set(T,0,M),Pe.compose(_e,me,we),Ne.setMatrixAt(ze,Pe)}Fe.castShadow=U.castShadow=n>=2,e.add(Fe,U)}if(s.grassU={time:{value:0},wind:{value:1}},n>=1){let k=new en(.045,.32,1,4),P=k.attributes.position;for(let U=0;U<P.count;U++){let Pe=P.getY(U)+.16;P.setY(U,Pe),P.setX(U,P.getX(U)*(1-Pe/.32*.9))}k.computeVertexNormals();let B=new Ue({color:7309884,roughness:.9,side:vn});B.onBeforeCompile=U=>{U.uniforms.time=s.grassU.time,U.uniforms.wind=s.grassU.wind,U.vertexShader=`uniform float time; uniform float wind;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float hh = position.y / .32;
        transformed.x += sin(time*1.7 + ip.x*.35 + ip.z*.27) * .09 * hh * hh * wind;
        transformed.z += cos(time*1.3 + ip.z*.4) * .03 * hh * hh * wind;`)};let W=n>=2?2e4:9e3,Z=new ur(k,B,W),ie=new kt,Te=new An,Ce=new I,De=new I,Fe=new ut;for(let U=0;U<W;U++){let Pe,me,we=Math.random()<.5?-1:1;Math.random()<.72?(Pe=we*Q(9.7,13.6),me=Q(-2.5,-205)):(Pe=we*Q(25.5,60),me=Q(10,-200)),Te.setFromAxisAngle(new I(0,1,0),Q(0,6.28));let _e=Q(.6,1.5);Ce.set(_e,_e*Q(.7,1.4),_e),De.set(Pe,0,me),ie.compose(De,Te,Ce),Z.setMatrixAt(U,ie),Fe.setHSL(Q(.2,.27),Q(.35,.55),Q(.22,.4)),Z.setColorAt(U,Fe)}e.add(Z),s.grassMesh=Z}let y=nn(mc(512,512,"#9a9893",["#8a8883","#aaa8a2","#7d7b76","#b5b3ad"],9e3,2.2),[3,3]),b=new Ue({map:y,roughness:.95});{let k=new he(new et(12,.12,5),b);k.position.set(0,.06,.3),k.receiveShadow=!0,e.add(k),r(k,"concrete")}let N=new Ue({color:5988712,roughness:.5,metalness:.7});for(let[k,P]of[[-5.8,2.6],[5.8,2.6],[-5.8,-1.9],[5.8,-1.9]]){let B=new he(new et(.18,3.3,.18),N);B.position.set(k,1.65,P),B.castShadow=!0,e.add(B)}{let k=sn(64,512),P=k.getContext("2d");for(let Z=0;Z<512;Z++){let ie=140+60*Math.sin(Z/512*Math.PI*24);P.fillStyle=`rgb(${ie},${ie},${ie+4})`,P.fillRect(0,Z,64,1)}let B=nn(Cs(k,2.5),[1,1],!1),W=new he(new et(12.4,.05,5.4),new Ue({color:10133928,metalness:.8,roughness:.4,normalMap:B}));W.position.set(0,3.32,.35),W.rotation.x=-.04,W.castShadow=!0,e.add(W)}for(let k of[-5.8,5.8]){let P=new he(new et(.06,2.4,4.4),new Ue({map:t.wood.map,color:11569762,roughness:.8}));P.position.set(k,1.2,.35),P.castShadow=P.receiveShadow=!0,e.add(P)}let C=new Ue({map:t.wood.map,roughnessMap:t.wood.rough,color:12687979,roughness:.7});{let k=new he(new et(1.8,.05,.75),C);k.position.set(0,.82,-.8),k.castShadow=k.receiveShadow=!0,e.add(k);for(let P of[-.82,.82])for(let B of[-.45,-1.05]){let W=new he(new et(.06,.8,.06),C);W.position.set(P,.41,B),W.castShadow=!0,e.add(W)}}let L=nn(mc(256,256,"#8c7c5c",["#7a6b4e","#9c8c6c","#6d5f45"],4e3,1.4),[2,1]);for(let[k,P,B]of[[-.55,-.95,.2],[.55,-.95,-.15]]){let W=new he(new Yn(.08,.22,6,12),new Ue({map:L,roughness:1}));W.rotation.set(0,B,Math.PI/2),W.scale.set(1,1,.7),W.position.set(k,.9,P),W.castShadow=!0,e.add(W)}{let k=sn(256,128),P=k.getContext("2d");P.fillStyle="#2f4f2a",P.fillRect(0,0,256,128),P.fillStyle="#e8d9a0",P.font="900 34px Arial",P.fillText("9mm LUGER",18,54),P.font="700 22px Arial",P.fillText("50 CARTRIDGES \xB7 124 GR FMJ",14,92);let B=new Ue({map:nn(k),roughness:.8});for(let[W,Z]of[[.15,-.62],[.3,-.66]]){let ie=new he(new et(.13,.05,.08),B);ie.position.set(W,.87,Z),ie.rotation.y=Q(-.3,.3),ie.castShadow=!0,e.add(ie)}}function F(k,P,B){let W=sn(256,128),Z=W.getContext("2d");Z.fillStyle="#f0efe8",Z.fillRect(0,0,256,128),Z.strokeStyle="#1f1f1f",Z.lineWidth=10,Z.strokeRect(5,5,246,118),Z.fillStyle="#1a1a1a",Z.font="900 72px Arial",Z.textAlign="center",Z.textBaseline="middle",Z.fillText(k,128,68);let ie=new he(new en(1.1,.55),new Ue({map:nn(W),roughness:.8}));ie.position.set(P,1,B),ie.castShadow=!0,e.add(ie);let Te=new he(new et(.07,.8,.07),C);Te.position.set(P,.4,B-.04),Te.castShadow=!0,e.add(Te)}for(let k of[7,10,15,25,50,100,150,200])F(k+" m",12.2,-k);function E(k,P){let B=new he(new Pt(.03,.04,4.5,8),N);B.position.set(k,2.25,P),B.castShadow=!0,e.add(B);let W=new en(1.2,.55,12,4);W.translate(.6,0,0);let Z=W.attributes.position.array.slice(),ie=new he(W,new Ue({color:14701100,roughness:.8,side:vn}));ie.position.set(k,4.15,P),ie.castShadow=!0,e.add(ie),s.flags.push({m:ie,g:W,base:Z})}E(13.5,-25),E(-13.5,-100),E(13.5,-175);let w=new Ue({map:t.wood.map,color:14268554,roughness:.85}),V=()=>{let k=sn(256,256),P=k.getContext("2d");P.fillStyle="#eeebe2",P.fillRect(0,0,256,256),Oi(P,256,256,400,["#d6d2c6","#fbf9f2","#c9c4b6"],1,3);let B=nn(k);return B.userData={c:k,g:P},B},K=new Ue({color:4080199,roughness:.6,metalness:.7});function de(k,P){let B=k,W=1-P,Z=B>.36&&B<.64&&W>.02&&W<.2,ie=W>=.2&&W<.985&&B>.06+(W<.3?(.3-W)*1.8:0)&&B<.94-(W<.3?(.3-W)*1.8:0);return!Z&&!ie?0:B>.43&&B<.57&&W>.07&&W<.14||B>.36&&B<.64&&W>.3&&W<.62?5:B>.25&&B<.75&&W>.22&&W<.8||Z?3:1}function O(){let k=sn(360,540),P=k.getContext("2d");P.fillStyle="#b8936a",P.fillRect(0,0,360,540),Oi(P,360,540,1600,["#a7825a","#c9a57a","#9c7a54"],.5,1.3),P.strokeStyle="rgba(120,90,60,.35)";for(let Z=0;Z<360;Z+=9)P.beginPath(),P.moveTo(Z,0),P.lineTo(Z,540),P.stroke();let B=(Z,ie)=>[Z*360,ie*540];P.fillStyle="#c9a476",P.strokeStyle="#4a3520",P.lineWidth=2,P.beginPath(),P.rect(...B(.36,.02),.28*360,.18*540),P.fill(),P.stroke(),P.beginPath(),P.moveTo(...B(.24,.2)),P.lineTo(...B(.76,.2)),P.lineTo(...B(.94,.3)),P.lineTo(...B(.94,.985)),P.lineTo(...B(.06,.985)),P.lineTo(...B(.06,.3)),P.closePath(),P.fill(),P.stroke(),P.setLineDash([6,5]),P.strokeStyle="rgba(74,53,32,.75)",P.lineWidth=1.6,P.strokeRect(.25*360,.22*540,.5*360,.58*540),P.strokeRect(.36*360,.3*540,.28*360,.32*540),P.strokeRect(.43*360,.07*540,.14*360,.07*540),P.setLineDash([]),P.fillStyle="rgba(74,53,32,.6)",P.font="700 24px Arial",P.textAlign="center",P.fillText("A",180,.48*540),P.fillText("C",.31*360,.72*540),P.fillText("D",.14*360,.92*540);let W=nn(k);return W.userData={c:k,g:P},W}function X(k,P){let B=new dt;B.position.set(k,0,-P),e.add(B);for(let Te of[-1,1]){let Ce=new he(new et(.045,1.9,.045),w);Ce.position.set(Te*.33,.95,0),Ce.castShadow=Ce.receiveShadow=!0,B.add(Ce),r(Ce,"wood")}let W=O(),Z=new he(new et(.6,.9,.004),[w,w,w,w,new Ue({map:W,roughness:.95}),new Ue({color:11044192,roughness:.95})]);Z.position.set(0,1.42,.025),Z.castShadow=Z.receiveShadow=!0,B.add(Z);let ie={kind:"paper",name:"Silueta IPSC "+P+" m",d:P,face:Z,tex:W,zone:de,wob:0,wv:0,holes:[]};r(Z,"paper",ie),s.targets.push(ie),s.updaters.push(Te=>{ie.wv+=(-ie.wob*60-ie.wv*5)*Te,ie.wob+=ie.wv*Te,Z.rotation.x=ie.wob*.05})}X(-2.4,7),X(2.2,10),X(-4.4,15),X(4.6,25);{let k=new dt;k.position.set(-1,0,-25),e.add(k);for(let Te of[-1,1]){let Ce=new he(new et(.045,1.9,.045),w);Ce.position.set(Te*.33,.95,0),Ce.castShadow=!0,k.add(Ce),r(Ce,"wood")}let P=sn(512,512),B=P.getContext("2d");B.fillStyle="#f2efe6",B.fillRect(0,0,512,512),B.fillStyle="#111",B.beginPath(),B.arc(256,256,160,0,6.283),B.fill();for(let Te=1;Te<=9;Te++){let Ce=240*(1-(Te-1)/10);B.strokeStyle=Ce>160?"#111":"#eee",B.lineWidth=2,B.beginPath(),B.arc(256,256,Ce,0,6.283),B.stroke(),B.fillStyle=Ce>160?"#111":"#eee",B.font="700 16px Arial",B.fillText(String(Te+1>10?10:Te),256+Ce-18,252)}let W=nn(P);W.userData={c:P,g:B};let Z=new he(new et(.55,.55,.004),[w,w,w,w,new Ue({map:W,roughness:.95}),w]);Z.position.set(0,1.45,.025),Z.castShadow=!0,k.add(Z);let ie={kind:"paper",name:"Blanco de anillos 25 m",d:25,face:Z,tex:W,ring:!0,zone:(Te,Ce)=>{let De=Math.hypot(Te-.5,Ce-.5)/.5*240;return De>240?0:Math.max(1,Math.min(10,10-Math.floor(De/24)))},wob:0,wv:0,holes:[]};r(Z,"paper",ie),s.targets.push(ie)}{let k=new dt;k.position.set(0,0,-15),e.add(k);let P=new he(new et(2.1,.1,.08),K);P.position.set(0,.72,0),P.castShadow=!0,k.add(P),r(P,"steelframe");for(let W of[-1,1]){let Z=new he(new et(.06,.72,.5),K);Z.position.set(W*1.02,.36,0),Z.castShadow=!0,k.add(Z)}let B={plates:[],t0:0,running:!1,done:0};for(let W=0;W<6;W++){let Z=new dt;Z.position.set(-.85+W*.34,.77,.05),k.add(Z);let ie=V(),Te=new he(new Pt(.1,.1,.012,28),[K,new Ue({map:ie,roughness:.6,metalness:.2}),K]);Te.rotation.x=Math.PI/2,Te.position.y=.11,Te.castShadow=!0,Z.add(Te);let Ce={kind:"plate",piv:Z,pl:Te,tex:ie,down:!1,ang:0,av:0,d:15,r:.1,name:"Plato"};B.plates.push(Ce),r(Te,"steel",Ce),s.targets.push(Ce)}s.rack=B,s.updaters.push(W=>{for(let Z of B.plates){let ie=Z.down?-1.45:0;Z.av+=((ie-Z.ang)*90-Z.av*9)*W,Z.ang+=Z.av*W,Z.piv.rotation.x=Z.ang}})}{let k=new dt;k.position.set(6.5,0,-20),e.add(k);let P=new he(new et(.08,1.9,.08),K);P.position.y=.95,P.castShadow=!0,k.add(P),r(P,"steelframe");let B=new he(new et(1,.06,.5),K);B.position.y=.03,k.add(B);for(let W=0;W<6;W++){let Z=W%2?1:-1,ie=new dt;ie.position.set(0,.65+W*.2,0),k.add(ie);let Te=new he(new et(.25,.025,.02),K);Te.position.x=.13,ie.add(Te);let Ce=V(),De=new he(new Pt(.075,.075,.012,24),[K,new Ue({map:Ce,roughness:.6,metalness:.2}),K]);De.rotation.x=Math.PI/2,De.position.x=.32,De.castShadow=!0,ie.add(De);let Fe={kind:"paddle",piv:ie,pl:De,tex:Ce,side:Z,ang:Z>0?0:Math.PI,d:20,r:.075,name:"\xC1rbol de duelo"};ie.rotation.y=Fe.ang,r(De,"steel",Fe),s.targets.push(Fe)}s.updaters.push(W=>{for(let Z of s.targets)if(Z.kind==="paddle"){let ie=Z.side>0?0:Math.PI;Z.ang+=(ie-Z.ang)*Math.min(1,W*12),Z.piv.rotation.y=Z.ang}})}for(let[k,P]of[[-7,12],[-8.2,13]]){let B=new dt;B.position.set(k,0,-P),e.add(B);let W=new dt;B.add(W);let Z=new gi;Z.moveTo(-.1,0),Z.lineTo(.1,0),Z.lineTo(.07,.7),Z.absarc(0,.82,.15,-.4,Math.PI+.4,!1),Z.lineTo(-.07,.7),Z.closePath();let ie=new Ni(Z,{depth:.012,bevelEnabled:!1});ie.translate(0,0,-.006);let Te=V(),Ce=new he(ie,new Ue({map:Te,roughness:.6,metalness:.2}));Ce.castShadow=!0,W.add(Ce);let De=new he(new et(.4,.05,.4),K);De.position.y=.025,B.add(De);let Fe={kind:"popper",piv:W,pl:Ce,tex:Te,down:!1,ang:0,av:0,t:0,d:P,r:.15,name:"Popper"};r(Ce,"steel",Fe),s.targets.push(Fe),s.updaters.push(U=>{Fe.down&&(Fe.t-=U,Fe.t<=0&&(Fe.down=!1));let Pe=Fe.down?-1.5:0;Fe.av+=((Pe-Fe.ang)*60-Fe.av*7)*U,Fe.ang+=Fe.av*U,W.rotation.x=Fe.ang})}for(let[k,P,B]of[[-6,50,.3],[4,100,.4],[-2.5,150,.5],[8,200,.6]]){let W=new dt;W.position.set(k,0,-P),e.add(W);let Z=B*2+.9;for(let U of[-1,1]){let Pe=new he(new et(.09,2.6,.09),K);Pe.position.set(U*Z/2,1.3,0),Pe.castShadow=!0,W.add(Pe),r(Pe,"steelframe")}let ie=new he(new Pt(.04,.04,Z+.1,10),K);ie.rotation.z=Math.PI/2,ie.position.y=2.6,ie.castShadow=!0,W.add(ie);let Te=new dt;Te.position.y=2.6,W.add(Te);for(let U of[-1,1]){let Pe=new he(new Pt(.008,.008,.55,5),K);Pe.position.set(U*B*.6,-.27,0),Te.add(Pe)}let Ce=V(),De=new he(new Pt(B,B,.02,40),[K,new Ue({map:Ce,roughness:.6,metalness:.2}),K]);De.rotation.x=Math.PI/2,De.position.y=-.55-B,De.castShadow=!0,Te.add(De);let Fe={kind:"gong",piv:Te,pl:De,tex:Ce,ang:0,av:0,d:P,r:B,name:"Gong "+P+" m"};r(De,"steel",Fe),s.targets.push(Fe),s.updaters.push(U=>{Fe.av+=(-Math.sin(Fe.ang)*9.81/(.55+B)-Fe.av*.35)*U,Fe.ang+=Fe.av*U,Te.rotation.x=-Fe.ang})}let q=new is([[0,0],[.036,0],[.038,.01],[.038,.18],[.03,.21],[.014,.25],[.013,.31],[.015,.32],[0,.32]].map(k=>new be(k[0],k[1])),20),pe=new Pt(.033,.033,.122,20).translate(0,.061,0),xe=new xi({color:3045946,roughness:.08,metalness:.1,transparent:!0,opacity:.8}),fe=new xi({color:8013075,roughness:.08,metalness:.1,transparent:!0,opacity:.8}),Se=new Ue({color:12591130,metalness:.8,roughness:.3}),Re=new Ue({color:2311787,metalness:.5,roughness:.6});s.breakables=[];for(let[k,P]of[[-8.5,20],[-7.3,20],[8.8,30]]){let B=new he(new Pt(.29,.29,.88,24),Re);B.position.set(k,.44,-P),B.castShadow=B.receiveShadow=!0,e.add(B),r(B,"metal");for(let W=0;W<3;W++){let Z=(W+Math.round(k))%3===0,ie=new he(Z?pe:q,Z?Se:W===1?fe:xe);ie.position.set(k+(W-1)*.16,.88,-P),ie.castShadow=!0,e.add(ie);let Te={kind:Z?"can":"bottle",m:ie,home:ie.position.clone(),dead:0,v:new I,av:new I,d:P,name:Z?"Lata":"Botella"};r(ie,Z?"can":"bottle",Te),s.breakables.push(Te),s.targets.push(Te)}}{let k=new he(new et(1.8,.9,1.6),b);k.position.set(0,.45,-17),k.castShadow=k.receiveShadow=!0,e.add(k),r(k,"concrete")}return s.clayG=new Pt(.055,.045,.026,20),s.clayM=new Ue({color:16736020,roughness:.7}),s.update=(k,P,B)=>{s.grassU.time.value=P,s.grassU.wind.value=.4+Math.abs(B)*.35;for(let W of s.flags){let Z=W.g.attributes.position,ie=Z.array,Te=Math.min(1,.25+Math.abs(B)/4);for(let Ce=0;Ce<Z.count;Ce++){let De=W.base[Ce*3];ie[Ce*3+2]=Math.sin(P*6+De*5)*.08*De*Te,ie[Ce*3+1]=W.base[Ce*3+1]-(1-Te)*De*.5}Z.needsUpdate=!0,W.g.computeVertexNormals(),W.m.rotation.y=B>=0?0:Math.PI}for(let W of s.updaters)W(k)},s}var ht=(i,e,t)=>new I(i,e,t),rs=(i,e,t)=>Math.max(e,Math.min(t,i)),dn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),kx=i=>i[Math.random()*i.length|0];function Vu(i){let{renderer:e,L:t,Q:n,audio:s,fx:r,api:a}=i,o=new ns,l={scene:o,hittables:[],breakables:[],flags:[],timeScale:1,coverIn:!1,active:!1,mode:"mision",cam:{pos:ht(0,1.65,16),yaw:0,pitch:0,coverK:0,shake:0,bob:0,gunDown:0}},c=(x,S)=>(x.userData.kind=S,l.hittables.push(x),x),h=x=>{let S=l.hittables.indexOf(x);S>=0&&l.hittables.splice(S,1)},d=new Rs;d.scale.setScalar(4500),o.add(d);let f=d.material.uniforms;f.turbidity.value=7,f.rayleigh.value=2.2,f.mieCoefficient.value=.006,f.mieDirectionalG.value=.86;let m=new I().setFromSphericalCoords(1,As.degToRad(79),As.degToRad(40));f.sunPosition.value.copy(m);let g=new ts(e);t.hdr&&(o.environment=g.fromEquirectangular(t.hdr).texture),o.fog=new hr(11901572,.0075),o.add(new fr(16767416,3879208,.35));let _=new pr(16761482,3.4);_.castShadow=!0,_.shadow.mapSize.set(2048,2048),Object.assign(_.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300}),_.shadow.bias=-5e-4,_.shadow.normalBias=.03,o.add(_,_.target),l.sun=_;let p=new ss(16747066,0,40,2);o.add(p);function u(x){let G=sn(512,512),H=G.getContext("2d"),ne=sn(512,512),$=ne.getContext("2d");H.fillStyle=x?"#77736c":"#3d3c3a",H.fillRect(0,0,512,512),$.fillStyle="#808080",$.fillRect(0,0,512,512),Oi(H,512,512,14e3,x?["#6a665f","#858179","#5f5b55"]:["#2f2e2c","#4a4845","#555350","#34332f"],.4,1.6,.3,.8),Oi($,512,512,9e3,["#9a9a9a","#666"],.4,1.4,.4,.9);for(let J=0;J<7;J++)H.globalAlpha=.25,H.fillStyle="#1c1b1a",H.beginPath(),H.ellipse(Q(0,512),Q(0,512),Q(20,60),Q(10,30),Q(0,3),0,6.3),H.fill();H.globalAlpha=.6,H.strokeStyle="#1e1d1c",$.strokeStyle="#2a2a2a";for(let J=0;J<10;J++){let ge=Q(0,512),ke=Q(0,512);H.lineWidth=$.lineWidth=Q(.8,2),H.beginPath(),$.beginPath(),H.moveTo(ge,ke),$.moveTo(ge,ke);for(let We=0;We<8;We++)ge+=Q(-30,30),ke+=Q(-30,30),H.lineTo(ge,ke),$.lineTo(ge,ke);H.stroke(),$.stroke()}return H.globalAlpha=1,{map:nn(G,[1,1]),normal:nn(Cs(ne,2),[1,1],!1)}}function v(x,S){let G=sn(256,256),H=G.getContext("2d"),ne=sn(64,256),$=ne.getContext("2d");H.fillStyle=x,H.fillRect(0,0,256,256);for(let J=0;J<256;J++){let ge=Math.sin(J/256*Math.PI*16);H.fillStyle=`rgba(${ge>0?"255,255,255":"0,0,0"},${Math.abs(ge)*.07})`,H.fillRect(J,0,1,256)}if(S)for(let J=0;J<40;J++){let ge=Q(0,256),ke=Q(0,256),We=Q(20,90),qe=H.createLinearGradient(ge,ke,ge,ke+We);qe.addColorStop(0,"rgba(120,60,25,.55)"),qe.addColorStop(1,"rgba(120,60,25,0)"),H.fillStyle=qe,H.fillRect(ge,ke,Q(2,7),We)}Oi(H,256,256,600,["rgba(0,0,0,.4)","rgba(255,255,255,.3)"],.5,1.5);for(let J=0;J<64;J++){let ge=128+120*Math.sin(J/64*Math.PI*4);$.fillStyle=`rgb(${ge},${ge},${ge})`,$.fillRect(J,0,1,256)}return{map:nn(G,[1,1]),normal:nn(Cs(ne,3),[4,1],!1)}}let y=u(!1),b=u(!0);y.map.repeat.set(90,90),y.normal.repeat.set(90,90),b.map.repeat.set(10,12),b.normal.repeat.set(10,12);let N=new Ue({map:y.map,normalMap:y.normal,roughness:.92}),C=new Ue({map:b.map,normalMap:b.normal,roughness:.9}),L=new Ue({map:(()=>{let x=u(!0).map;return x.repeat.set(2,1),x})(),color:14078404,roughness:.95}),F=new Ue({color:5988712,roughness:.5,metalness:.7}),E=new Ue({color:2895925,roughness:.55,metalness:.6}),w=new Ue({color:14725658,roughness:.6});{let x=new he(new en(900,900),N);x.rotation.x=-Math.PI/2,x.receiveShadow=!0,o.add(x),c(x,"dirt")}{let x=new Ue({color:14266938,roughness:.8});for(let ne=-92;ne>-200;ne-=6){let $=new he(new en(.15,3),x);$.rotation.x=-Math.PI/2,$.position.set(0,.012,ne),o.add($)}let S=sn(512,512),G=S.getContext("2d");G.strokeStyle="#e8e4d8",G.lineWidth=22,G.beginPath(),G.arc(256,256,230,0,6.3),G.stroke(),G.fillStyle="#e8e4d8",G.font="900 300px Arial",G.textAlign="center",G.textBaseline="middle",G.fillText("H",256,270);let H=new he(new en(22,22),new Ue({map:nn(S),transparent:!0,roughness:.8}));H.rotation.x=-Math.PI/2,H.position.set(0,.013,-238),o.add(H)}let K=[9382690,2379898,3107642,12083743,7171437,8007514].map(x=>v("#"+new ut(x).getHexString(),!0));function de(x,S,G,H,ne){let $=K[H%K.length],J=new he(new et(2.44,2.59,6.06),new Ue({map:$.map,normalMap:$.normal,roughness:.6,metalness:.35}));J.position.set(x,(ne||0)+1.295,S),J.rotation.y=G||0,J.castShadow=J.receiveShadow=!0,o.add(J),c(J,"metal");for(let ge of[-1,1]){let ke=new he(new et(2.5,.12,.12),E);ke.position.set(0,ge*1.24,3),J.add(ke);let We=ke.clone();We.position.z=-3,J.add(We)}return J}let O=(()=>{let x=sn(256,256),S=x.getContext("2d");t.wood.map&&t.wood.map.image?S.drawImage(t.wood.map.image,0,0,256,256):(S.fillStyle="#a07848",S.fillRect(0,0,256,256)),S.fillStyle="rgba(70,45,20,.35)",S.fillRect(0,0,256,256),S.strokeStyle="rgba(40,25,10,.9)",S.lineWidth=6;for(let G=1;G<5;G++)S.beginPath(),S.moveTo(0,G*51),S.lineTo(256,G*51),S.stroke();return S.fillStyle="#7a5530",S.fillRect(0,0,256,22),S.fillRect(0,234,256,22),S.fillRect(0,0,22,256),S.fillRect(234,0,22,256),S.save(),S.translate(128,128),S.rotate(Math.atan2(212,212)),S.fillRect(-150,-11,300,22),S.restore(),S.fillStyle="rgba(20,20,20,.75)",S.font="900 30px Arial",S.textAlign="center",S.fillText("FR\xC1GIL",128,70),nn(x)})(),X=new Ue({map:O,roughness:.85});function q(x,S,G,H,ne){let $=new he(new et(H,H,H),X);return $.position.set(x,S+H/2,G),$.rotation.y=ne||0,$.castShadow=$.receiveShadow=!0,o.add($),c($,"wood"),$}function pe(x,S,G,H){let ne=new gi([new be(-.3,0),new be(.3,0),new be(.2,.2),new be(.1,.81),new be(-.1,.81),new be(-.2,.2)]),$=new Ni(ne,{depth:H||3,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});$.translate(0,0,-(H||3)/2),$.rotateY(Math.PI/2);let J=new he($,L);J.position.set(x,0,S),J.rotation.y=G||0,J.castShadow=J.receiveShadow=!0,o.add(J),c(J,"concrete");let ge=new he(new en((H||3)*.9,.12),new Ue({color:13646378,roughness:.7}));return ge.position.set(0,.6,.156),ge.rotation.x=-.16,J.add(ge),J}function xe(x,S,G){let H=new dt;for(let ne=0;ne<5;ne++){let $=new he(new et(1.2,.022,.1),X);$.position.set(0,.13,-.5+ne*.25),H.add($)}for(let ne of[-.55,0,.55]){let $=new he(new et(.1,.1,1.2),X);$.position.set(ne,.06,0),H.add($)}return H.position.set(x,0,S),H.rotation.y=G||0,H.traverse(ne=>ne.castShadow=!0),o.add(H),H}let fe=(()=>{let x=sn(256,128),S=x.getContext("2d");S.fillStyle="#a3241b",S.fillRect(0,0,256,128);for(let G of[30,98])S.fillStyle="rgba(0,0,0,.35)",S.fillRect(0,G-3,256,6);return S.save(),S.translate(64,64),S.rotate(Math.PI/4),S.fillStyle="#f0c419",S.fillRect(-22,-22,44,44),S.restore(),S.fillStyle="#111",S.font="900 26px Arial",S.textAlign="center",S.fillText("\u{1F525}",64,74),S.font="900 16px Arial",S.fillStyle="#f2e6d0",S.fillText("INFLAMABLE",180,70),Oi(S,256,128,300,["rgba(60,20,10,.6)","rgba(0,0,0,.5)"],.5,2),nn(x)})(),Se=new Ue({map:fe,roughness:.5,metalness:.4}),Re=new Pt(.29,.29,.88,20);function k(x,S){let G=new he(Re,Se);G.position.set(x,.44,S),G.castShadow=!0,o.add(G);let H={m:G,hp:2,dead:!1,burn:0};return G.userData.onHit=(ne,$,J)=>H.dead?!1:(H.hp-=J,r.sparkBurst(ne.point,8,2),H.hp<=0?(H.dead=!0,setTimeout(()=>P(H),60)):H.burn=1.2,!0),c(G,"barrel"),l.barrels.push(H),H}l.barrels=[];function P(x){x.m.visible&&(x.m.visible=!1,h(x.m),De(x.m.position.clone().setY(.6),4.5,!0))}{let ne=function($,J,ge,ke){let We=Math.hypot(ge-$,ke-J),qe=G.clone();qe.repeat.set(We/1.2,2),qe.needsUpdate=!0;let se=new he(new en(We,2.4),H.clone());se.material.map=qe,se.position.set(($+ge)/2,1.2,(J+ke)/2),se.rotation.y=-Math.atan2(ke-J,ge-$),o.add(se);for(let pt=0;pt<=We;pt+=3){let Jt=new he(new Pt(.04,.04,2.6,6),F);Jt.position.set($+(ge-$)*pt/We,1.3,J+(ke-J)*pt/We),Jt.castShadow=!0,o.add(Jt)}},x=sn(128,128),S=x.getContext("2d");S.strokeStyle="#9aa0a6",S.lineWidth=3;for(let $=-128;$<256;$+=16)S.beginPath(),S.moveTo($,0),S.lineTo($+128,128),S.stroke(),S.beginPath(),S.moveTo($+128,0),S.lineTo($,128),S.stroke();let G=nn(x,[1,1]),H=new Ue({map:G,alphaTest:.5,transparent:!1,side:vn,metalness:.6,roughness:.5});ne(-26,10,-3.5,10),ne(3.5,10,26,10),ne(-26,10,-26,-44),ne(26,10,26,-44)}l.coverJersey1=pe(0,-.25,0,3.2),de(-9,-19,0,0),de(-9,-19,0,1,2.59),de(7.5,-21,Math.PI/2,2),de(13.5,-31,0,3),de(-15,-33,Math.PI/2,4),de(-19,-8,.1,5),q(-3.2,0,-14,1.1,.2),q(-4.4,0,-14.2,1.1,.5),q(3.4,0,-15,1.1,-.1),q(4.6,0,-15.3,1.1,.3),q(10,0,-8,1.2,.4),xe(-6,-6,.3),xe(5,-4,-.2),k(-5.6,-16.5),k(-5,-17.2),k(-6.1,-17.4),k(9.2,-26),k(9.8,-25.4),q(3,0,-27.3,1.15,0),q(4.2,0,-27.4,1.15,.1),q(1.8,0,-27.2,1.15,-.1),de(-10,-38,0,1),k(-6.5,-40),k(-6,-40.6),pe(9,-40,.3,3);let B=v("#7e8b92",!0),W=new Ue({map:B.map,normalMap:B.normal,roughness:.55,metalness:.5,side:vn});B.map.repeat.set(8,2),B.normal.repeat.set(32,2);function Z(x,S,G,H,ne,$){let J=new he(new et(H,ne,$),W);return J.position.set(x,S,G),J.castShadow=J.receiveShadow=!0,o.add(J),c(J,"metal"),J}Z(-10,4.5,-45,12,9,.3),Z(10,4.5,-45,12,9,.3),Z(0,7.5,-45,8,3,.3),Z(-16,4.5,-65,.3,9,40),Z(16,4.5,-65,.3,9,40),Z(-6.5,4.5,-85,19,9,.3),Z(11,4.5,-85,10,9,.3),Z(3,6.5,-85,6,5,.3);{let x=new he(new et(32.6,.35,40.6),W);x.position.set(0,9.15,-65),x.castShadow=!0,o.add(x)}{let x=new he(new en(32,40),C);x.rotation.x=-Math.PI/2,x.position.set(0,.015,-65),x.receiveShadow=!0,o.add(x),c(x,"concrete")}{let x=sn(512,128),S=x.getContext("2d");S.fillStyle="#e8e2d2",S.fillRect(0,0,512,128),S.fillStyle="#b3261e",S.fillRect(0,0,512,18),S.fillRect(0,110,512,18),S.fillStyle="#1d1d1d",S.font="900 64px Arial",S.textAlign="center",S.fillText("DEP\xD3SITO 7",256,86);let G=new he(new en(6,1.5),new Ue({map:nn(x),roughness:.7}));G.position.set(0,7.6,-44.8),o.add(G)}{let x=new he(new et(8.2,.6,.5),E);x.position.set(0,6.2,-44.9),o.add(x)}for(let x of[-7,7])for(let S of[-55,-65,-75]){let G=new he(new et(.3,9,.3),w);G.position.set(x,4.5,S),G.castShadow=!0,o.add(G),c(G,"metal")}{let x=new Ue({color:2236962,emissive:16773328,emissiveIntensity:3});for(let S of[-8,0,8])for(let G of[-52,-64,-76]){let H=new he(new et(1.6,.08,.3),x);H.position.set(S,8.7,G),o.add(H)}}{let x=new ss(16769720,40,40,1.6);x.position.set(0,7.5,-64),o.add(x)}{let x=new he(new et(5,.15,34),new Ue({color:4869973,roughness:.6,metalness:.6}));x.position.set(-13.4,4,-66),x.castShadow=x.receiveShadow=!0,o.add(x),c(x,"metal");for(let G=-49;G>=-83;G-=2){let H=new he(new et(.05,1.05,.05),w);H.position.set(-10.95,4.6,G),o.add(H)}for(let G of[4.6,5.1]){let H=new he(new et(.06,.06,34),w);H.position.set(-10.95,G,-66),o.add(H)}for(let G of[-50,-60,-70,-80]){let H=new he(new et(.2,4,.2),F);H.position.set(-11.2,2,G),H.castShadow=!0,o.add(H)}let S=new he(new et(1.4,.2,8),F);S.position.set(-9.8,2,-45.5-4),S.rotation.x=Math.atan2(4,8),S.position.set(-9.8,2,-45)}q(-.7,0,-56.4,1.15,0),q(.5,0,-56.3,1.15,.1),q(1.7,0,-56.4,1.15,-.05),q(6,0,-66,1.3,.2),q(6,1.3,-66,1.2,.1),q(7.3,0,-66.3,1.3,-.2),q(-5,0,-71,1.3,0),q(-6.3,0,-71.2,1.3,.2),q(-5.6,1.3,-71.1,1.2,.3),q(9,0,-78,1.3,.1),q(-3,0,-80,1.1,0),k(-2.2,-64),k(-1.7,-64.6),k(3.5,-75),k(4.1,-75.5);{let x=new dt,S=new Ue({color:14262811,roughness:.5}),G=new he(new Ln(1.2,1.1,2,3,.1),S);G.position.y=.85,x.add(G);let H=new he(new et(1.1,1.2,.08),E);H.position.set(0,2,.3),x.add(H);for(let ne of[-.5,.5]){let $=new he(new et(.06,2.4,.06),E);$.position.set(ne,1.5,-.3),x.add($);let J=new he(new et(.1,2.6,.1),E);J.position.set(ne*.8,1.3,-1.05),x.add(J);let ge=new he(new et(.12,.05,1.1),F);ge.position.set(ne*.4,.15,-1.6),x.add(ge)}for(let[ne,$]of[[-.6,.6],[.6,.6],[-.6,-.7],[.6,-.7]]){let J=new he(new Pt(.28,.28,.22,16),new Ue({color:1118481,roughness:.9}));J.rotation.z=Math.PI/2,J.position.set(ne,.28,$),x.add(J)}x.position.set(-7.5,0,-60),x.rotation.y=.6,x.traverse(ne=>{ne.isMesh&&(ne.castShadow=!0,c(ne,"metal"))}),o.add(x)}for(let x=-95;x>-200;x-=13)de(-12-Q(0,3),x,Q(-.1,.1),(x|0)&7,0),Math.random()<.5&&de(-12-Q(0,3),x,Q(-.1,.1),3,2.59),de(12+Q(0,3),x-6,Q(-.1,.1),5+((x|0)&3),0);for(let x=-100;x>-200;x-=25)for(let S of[-1,1]){let G=new he(new Pt(.08,.12,8,8),F);G.position.set(S*7,4,x),G.castShadow=!0,o.add(G);let H=new he(new et(1.6,.08,.25),F);H.position.set(S*6.3,8,x),o.add(H)}l.coverBoss=pe(0,-206.3,0,3.2),pe(-3.3,-206,.25,3),pe(3.3,-206,-.25,3),k(-9,-228),k(-8.4,-228.5),k(10,-232),de(-24,-245,.3,0),de(24,-240,-.4,2),de(-20,-262,1.2,4);{let x=new Ue({color:4867908,roughness:1});for(let S=0;S<40;S++){let G=Q(15,40),H=Q(20,70),ne=Q(15,40),$=Q(0,Math.PI*2),J=Q(320,520),ge=new he(new et(G,H,ne),x);ge.position.set(Math.sin($)*J,H/2,Math.cos($)*J-120),o.add(ge)}}let ie=(()=>{let x=sn(128,128),S=x.getContext("2d");S.strokeStyle="#ff2a1a",S.lineWidth=9,S.beginPath(),S.arc(64,64,52,0,6.3),S.stroke(),S.lineWidth=3,S.beginPath(),S.arc(64,64,38,0,6.3),S.stroke();for(let G=0;G<4;G++)S.save(),S.translate(64,64),S.rotate(G*Math.PI/2),S.fillStyle="#ff2a1a",S.beginPath(),S.moveTo(0,-62),S.lineTo(-8,-48),S.lineTo(8,-48),S.fill(),S.restore();return new ri(x)})(),Te=r.glow,Ce=[];function De(x,S,G,H){s.boom(x.distanceTo(l.cam.pos)),p.position.copy(x).y+=1,p.intensity=400,l.cam.shake=Math.max(l.cam.shake,rs(9/(x.distanceTo(l.cam.pos)+2),.15,1.2));for(let ne=0;ne<(H?6:14);ne++){let $=new Un(new In({map:Te,color:kx([16765056,16751168,16738848]),blending:Hn,transparent:!0,depthWrite:!1}));$.position.copy(x).add(ht(Q(-.6,.6),Q(-.2,.8),Q(-.6,.6))),o.add($),Ce.push({s:$,life:Q(.5,.9),max:.9,size:Q(2,4)*S/4,v:ht(Q(-2,2),Q(1,4),Q(-2,2))})}if(!H){for(let ne=0;ne<6;ne++)r.smoke(x.clone().add(ht(Q(-1,1),Q(0,1.5),Q(-1,1))),Q(3,5),Q(3,5),ht(Q(-.4,.4),Q(1,2),Q(-.4,.4)),2828068,.75);r.debris(x,E,12,6,2.5)}if(r.sparkBurst(x,H?25:60,H?5:9),G){for(let ne of Me)!ne.dead&&ne.root.position.distanceTo(x)<S&&ne.hit(99,"blast",x);for(let ne of l.barrels)!ne.dead&&ne.m.position.distanceTo(x)<S*.8&&(ne.dead=!0,setTimeout(()=>P(ne),180+Math.random()*200));x.distanceTo(l.cam.pos)<3.2&&M.hurt("\xA1TE ALCANZ\xD3 LA EXPLOSI\xD3N!")}}let Fe=[];function U(x,S){let G=new jt().setFromPoints([x,S]),H=new jo(G,new Vr({color:16765562,transparent:!0,opacity:.9,blending:Hn}));o.add(H),Fe.push({l:H,life:.07})}function Pe(x){let S=new Un(new In({map:Te,blending:Hn,transparent:!0,depthWrite:!1}));S.position.copy(x),S.scale.setScalar(.6),o.add(S),Ce.push({s:S,life:.06,max:.06,size:.6,v:ht(0,0,0)})}let me=document.createElement("div");me.id="mhud",me.innerHTML=`<style>
    #mhud{position:fixed;inset:0;pointer-events:none;z-index:4;font-family:system-ui,Arial;color:#fff;display:none}
    #mhud .tl{position:absolute;left:22px;top:16px;text-shadow:0 2px 6px #000}
    #mhud .lifes{display:flex;gap:6px;margin-top:6px}#mhud .lifes i{width:26px;height:12px;border-radius:3px;background:#ff3b2f;box-shadow:0 0 8px #ff3b2f}#mhud .lifes i.off{background:#3a1512;box-shadow:none}
    #mhud .score{font:900 34px system-ui;letter-spacing:1px}#mhud .combo{font:800 18px system-ui;color:#ffd25a;min-height:22px}
    #mhud .ban{position:absolute;left:0;right:0;top:36%;text-align:center;font:900 64px system-ui;letter-spacing:3px;text-shadow:0 4px 18px #000,0 0 30px rgba(255,80,40,.5);opacity:0;transition:opacity .25s,transform .25s;transform:scale(1.2)}
    #mhud .ban.on{opacity:1;transform:scale(1)}#mhud .ban small{display:block;font:700 24px system-ui;letter-spacing:1px;color:#ffd9a0}
    #mhud .boss{position:absolute;left:50%;top:18px;transform:translateX(-50%);width:46%;display:none;text-align:center;font:900 16px system-ui;letter-spacing:2px;text-shadow:0 2px 6px #000}
    #mhud .boss div{height:14px;margin-top:6px;border:2px solid #fff;border-radius:4px;background:rgba(0,0,0,.4);overflow:hidden}#mhud .boss b{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff3b2f,#ffb02f);transition:width .15s}
    #mhud .dmg{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 40%,rgba(200,0,0,.75) 100%);opacity:0;transition:opacity .4s}
    #mhud .slow{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(40,90,140,0) 45%,rgba(20,50,90,.55) 100%);opacity:0;transition:opacity .4s}
    #mhud .cov{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);font:900 22px system-ui;letter-spacing:2px;padding:8px 18px;border-radius:10px;background:rgba(0,0,0,.45);opacity:0;transition:opacity .2s}
    #mhud .pop{position:absolute;font:900 22px system-ui;color:#ffd25a;text-shadow:0 2px 6px #000;transform:translate(-50%,-50%);transition:transform .9s,opacity .9s}
    #mhud .res{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(10,12,16,.82);border:2px solid #ff8a2a;border-radius:18px;padding:28px 46px;text-align:center;font:700 24px system-ui;display:none;line-height:1.6}
    #mhud .res h2{margin:0 0 8px;font:900 46px system-ui;color:#ffb02f}#mhud .res .rk{font:900 90px system-ui;color:#ffd25a;line-height:1}
  </style><div class="dmg"></div><div class="slow"></div><div class="tl"><div class="score">0</div><div class="lifes"></div><div class="combo"></div></div>
  <div class="boss"><span>HELIC\xD3PTERO DE ATAQUE</span><div><b></b></div></div><div class="ban"></div><div class="cov">A CUBIERTO</div><div class="res"></div>`,document.body.appendChild(me);let we=x=>me.querySelector(x),_e=0;function ze(x,S,G){let H=we(".ban");H.innerHTML=x+(S?"<small>"+S+"</small>":""),H.classList.add("on"),clearTimeout(_e),_e=setTimeout(()=>H.classList.remove("on"),(G||1.6)*1e3)}function Ne(x,S,G){let H=x.clone().project(a.camera);if(H.z>1)return;let ne=document.createElement("div");ne.className="pop",ne.textContent=S,G&&(ne.style.color=G),ne.style.left=(H.x+1)/2*innerWidth+"px",ne.style.top=(1-H.y)/2*innerHeight+"px",me.appendChild(ne),requestAnimationFrame(()=>{ne.style.transform="translate(-50%,-160%)",ne.style.opacity=0}),setTimeout(()=>ne.remove(),1e3)}function T(x,S,G){let H=we(".boss");H.style.display=x?"block":"none",G&&(H.querySelector("span").textContent=G),S!==void 0&&(H.querySelector("b").style.width=rs(S,0,1)*100+"%")}let M={lives:5,max:6,score:0,combo:0,comboT:0,inv:0,shots:0,hits:0,heads:0,kills:0,t0:0,hurtN:0,dead:!1,hurt(x,S){if(this.inv>0||this.dead||!l.active)return;this.lives--,this.hurtN++,this.inv=1.3,this.combo=0,l.cam.shake=1,s.hurt(),a.hurtPhone(S),l.duo&&S!=null&&(x=(x?x+" \xB7 ":"")+"\xA1LE DIERON AL JUGADOR "+(S+1)+"!");let G=we(".dmg");G.style.transition="none",G.style.opacity=1,G.offsetWidth,G.style.transition="opacity .9s",G.style.opacity=0,x&&ze(x,null,1),Y(),this.lives<=0&&oe()},add(x,S,G){this.combo++,this.comboT=2.2;let H=1+Math.min(4,Math.floor(this.combo/4));this.score+=x*H,we(".score").textContent=this.score.toLocaleString("es-AR"),we(".combo").textContent=this.combo>1?"COMBO x"+this.combo+(H>1?"  \xB7  PUNTOS x"+H:""):"",S&&Ne(S,(G?G+" ":"")+"+"+x*H,G&&/HEAD|CABEZA/.test(G)?"#ff6a4a":null)}};function Y(){we(".lifes").innerHTML=Array.from({length:Math.max(M.max,M.lives)},(x,S)=>'<i class="'+(S<M.lives?"":"off")+'"></i>').join("")}let ce={fabric:new Ue({color:2369324,roughness:.95}),vest:new Ue({color:3817779,roughness:.9}),helmet:new Ue({color:3159339,roughness:.6,metalness:.2}),visor:new Ue({color:2228224,emissive:16719374,emissiveIntensity:3}),boot:new Ue({color:1184274,roughness:.8}),gun:new Ue({color:1316120,roughness:.45,metalness:.6}),armor:new Ue({color:6184005,roughness:.45,metalness:.55}),yellow:new Ue({color:15254046,roughness:.7,emissive:3154944}),shirt:new Ue({color:15328988,roughness:.9}),jeans:new Ue({color:3428474,roughness:.9}),skin:new Ue({color:13212284,roughness:.7}),hair:new Ue({color:2759442,roughness:.9}),pack:new Ue({color:5595183,roughness:.9})},ve={thigh:new Yn(.078,.3,4,10),shin:new Yn(.064,.3,4,10),boot:new Ln(.13,.11,.28,2,.03),pelvis:new Ln(.34,.2,.22,2,.05),chest:new Ln(.36,.48,.22,3,.06),vest:new Ln(.41,.36,.28,3,.05),head:new Jn(.105,16,12),helmet:new Jn(.128,16,10,0,Math.PI*2,0,Math.PI*.55),visor:new Ln(.17,.045,.05,2,.015),upper:new Yn(.056,.22,4,10),fore:new Yn(.05,.2,4,10),hand:new Jn(.05,10,8),pouch:new Ln(.09,.1,.06,2,.015),recv:new et(.05,.085,.42),barrel:new Pt(.012,.012,.32,8),mag:new et(.03,.16,.06),stock:new et(.04,.1,.2),tube:new Pt(.055,.055,.8,12),hair:new Jn(.11,14,10,0,Math.PI*2,0,Math.PI*.5)},Me=[];l.enemies=Me;function Be(x){let S=x==="hostage",G=x==="heavy",H=new dt,ne=new dt,$=new dt,J=new dt;H.add(ne),ne.position.y=.95,ne.add($),$.position.y=.06;let ge=[],ke=(zt,Vt,Rt,xn,Ut,ai,It)=>{let Ct=new he(zt,Vt);return Ct.position.set(xn,Ut,ai),Ct.castShadow=!0,Rt.add(Ct),It&&(Ct.userData.part=It,ge.push(Ct)),Ct},We=[];for(let zt of[-1,1]){let Vt=new dt;Vt.position.set(zt*.1,0,0),ne.add(Vt),ke(ve.thigh,S?ce.jeans:ce.fabric,Vt,0,-.22,0,"limb");let Rt=new dt;Rt.position.y=-.45,Vt.add(Rt),ke(ve.shin,S?ce.jeans:ce.fabric,Rt,0,-.21,0,"limb"),ke(ve.boot,ce.boot,Rt,0,-.44,.05,"limb"),We.push({th:Vt,kn:Rt})}if(ke(ve.pelvis,S?ce.jeans:ce.fabric,ne,0,0,0,"body"),ke(ve.chest,S?ce.shirt:ce.fabric,$,0,.26,0,"body"),!S){ke(ve.vest,G?ce.armor:x==="carrier"?ce.yellow:ce.vest,$,0,.27,0,"body");for(let zt of[-.11,0,.11])ke(ve.pouch,ce.vest,$,zt,.2,.16);if(G){let Vt=ke(new Ln(.2,.1,.26,2,.04),ce.armor,$,-.24,.5,0,"body").clone();Vt.position.x=.24,$.add(Vt),Vt.userData.part="body",ge.push(Vt)}(x==="rpg"||x==="carrier")&&ke(new Ln(.3,.38,.16,2,.05),ce.pack,$,0,.3,-.2,"body")}J.position.y=.62,$.add(J),ke(ve.head,S?ce.skin:ce.fabric,J,0,0,0,"head");let qe=null;S?ke(ve.hair,ce.hair,J,0,.02,-.01,"head"):(qe=ke(ve.helmet,G?ce.armor:ce.helmet,J,0,.03,-.005,"head"),G&&qe.scale.set(1.08,1.15,1.1),ke(ve.visor,ce.visor,J,0,.005,.088,"head"));let se=[];for(let zt of[-1,1]){let Vt=new dt;Vt.position.set(zt*.23,.46,0),$.add(Vt),ke(ve.upper,S?ce.shirt:ce.fabric,Vt,0,-.15,0,"limb");let Rt=new dt;Rt.position.y=-.3,Vt.add(Rt),ke(ve.fore,S?ce.shirt:ce.fabric,Rt,0,-.14,0,"limb"),ke(ve.hand,S?ce.skin:ce.boot,Rt,0,-.29,0,"limb"),se.push({sh:Vt,el:Rt})}let pt=null,Jt=new Ht;if(!S&&x!=="carrier"){if(pt=new dt,$.add(pt),x==="rpg"){ke(ve.tube,ce.pack,pt,0,0,.05).rotation.x=Math.PI/2;let zt=ke(new Es(.08,.22,10),ce.armor,pt,0,0,.52);zt.rotation.x=Math.PI/2,Jt.position.set(0,0,.6)}else{ke(ve.recv,ce.gun,pt,0,0,.05);let zt=ke(ve.barrel,ce.gun,pt,0,.015,.4);zt.rotation.x=Math.PI/2,ke(ve.mag,ce.gun,pt,0,-.1,.1).rotation.x=.25,ke(ve.stock,ce.gun,pt,0,-.02,-.22),Jt.position.set(0,.015,.57),G&&pt.scale.set(1.6,1.6,1.2)}pt.add(Jt)}G&&H.scale.setScalar(1.18);let Lt=new Un(new In({map:ie,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return Lt.renderOrder=20,Lt.visible=!1,Lt.position.set(0,1.25,0),H.add(Lt),H.traverse(zt=>{zt.isMesh&&(zt.receiveShadow=!1)}),{root:H,hips:ne,torso:$,head:J,legs:We,arms:se,gun:pt,muz:Jt,helmet:qe,parts:ge,ring:Lt}}let Ie={rifle:{hp:3,tele:1.75,cool:[2.2,4.2],speed:4.2,pts:100},heavy:{hp:18,tele:1.4,cool:[1.8,3],speed:1.3,pts:600},rpg:{hp:3,tele:2.3,cool:[4.5,6.5],speed:3.8,pts:200},grenade:{hp:3,tele:1.1,cool:[5.5,7.5],speed:4,pts:150},carrier:{hp:2,tele:99,cool:[99,99],speed:5.2,pts:300},hostage:{hp:1,tele:99,cool:[99,99],speed:2,pts:0}},ue=0;function tt(x){let S=x.type||"rifle",G=Ie[S],H=Be(S),ne=ht(...x.from||x.to),$=ht(...x.to);H.root.position.copy(ne),o.add(H.root);let J=Object.assign(H,{kind:S,sp:G,hp:G.hp,dead:!1,state:x.from?"run":"pop",to:$,crouch:x.crouch?1:0,wantCrouch:!!x.crouch,t:0,cool:Q(.4,1.3)+(x.wait||0),tele:0,flinch:0,fall:0,fv:0,ph:Q(0,6),aimK:0,hitT:0,onTop:x.to[1]>.1,hold:null,captor:null,side:x.side||0,gone:0,fallDir:1,lastP:ne.clone()});J.state==="pop"&&(J.crouch=1,J.popT=x.delay||0);for(let ge of J.parts)ge.userData.onHit=(ke,We,qe)=>J.hit(qe,ge.userData.part,ke.point,We),c(ge,"enemy");return J.hit=(ge,ke,We,qe)=>{if(J.dead)return!1;if(J.kind==="hostage")return ke!=="blast"&&(M.hurt("\xA1NO LE DISPARES AL REH\xC9N!"),r.smoke(We,.25,.5,ht(0,.2,0),6949643,.6)),!0;let se=ge*(ke==="head"?J.kind==="heavy"?2.5:4:ke==="limb"?.7:1);return J.hp-=se,J.flinch=1,J.hitT=.12,We&&(ke==="head"&&J.helmet&&r.sparkBurst(We,6,2),r.smoke(We,.22,.45,ht(0,.3,0),5900810,.55)),J.state==="tele"&&J.tele<J.sp.tele*.9&&J.kind!=="heavy"&&(J.state="idle",J.cool=Q(.5,.9),J.ring.visible=!1,ue=Math.max(0,ue-1)),J.hp<=0?je(J,ke,We):J.kind==="heavy"&&(s.thunk(4,0),We&&Ne(We,"\xA1BLINDADO!","#9ad0ff")),!0},Me.push(J),J}function je(x,S,G){x.dead=!0,x.state="dead",x.ring.visible&&(x.ring.visible=!1,ue=Math.max(0,ue-1));for(let $ of x.parts)h($);x.fallDir=Math.random()<.75?1:-1,x.fv=0,M.kills++;let H=S==="head";H&&M.heads++;let ne=x.sp.pts+(H?50:0);if(M.add(ne,G||x.root.position.clone().setY(1.6),H?"HEADSHOT":null),H&&x.helmet){let $=x.helmet,J=new I;$.getWorldPosition(J),x.head.remove($),$.position.copy(J),o.add($),Ae.push({o:$,v:ht(Q(-1.5,1.5),Q(3,5),Q(-3,-1)),s:ht(Q(-12,12),Q(-12,12),Q(-12,12)),life:3})}if(x.kind==="carrier"){let $=Math.random()<.55?"rifle":"escopeta";a.giveWeapon($,$==="rifle"?90:24),ze($==="rifle"?"\xA1AMETRALLADORA!":"\xA1ESCOPETA!",$==="rifle"?"90 balas \xB7 autom\xE1tica":"24 cartuchos \xB7 bombe\xE1 con el celu",1.6),s.pickup()}if(x.hold){let $=x.hold;$.captor=null,$.state="free",$.t=0,M.lives=Math.min(M.max,M.lives+1),Y(),ze("\xA1REH\xC9N A SALVO!","+1 VIDA",1.6),s.pickup()}x.kind==="heavy"&&(l.cam.shake=.5,ze("\xA1BLINDADO ABATIDO!",null,1.2))}let Ae=[],ft=[],at=new Jn(.055,12,10),ot=new Ue({color:3951146,roughness:.6}),Ze=r.glow;function Ye(x){let S=x.root.position.clone().add(ht(0,1.7*x.root.scale.y,0)),G=l.cam.pos.clone();G.y=0;let H=G.clone().sub(S).setY(0),ne=H.length();H.normalize();let $=S.clone().addScaledVector(H,Math.max(2,ne-7.5)).setY(.06),J=1.9,ge=$.clone().sub(S).divideScalar(J);ge.y=($.y-S.y+.5*9.81*J*J)/J;let ke=new he(at,ot);ke.position.copy(S),ke.castShadow=!0,o.add(ke);let We=new Un(new In({map:Ze,color:16722458,blending:Hn,depthTest:!1,transparent:!0}));We.scale.setScalar(.35),We.renderOrder=19,ke.add(We);let qe={kind:"grenade",m:ke,v:ge,fuse:3.1,bl:We,done:!1};ke.userData.onHit=()=>qe.done?!1:(qe.done=!0,o.remove(ke),h(ke),De(ke.position.clone(),3.5,!0),M.add(80,ke.position,"\xA1GRANADA!"),!0),c(ke,"grenade"),ft.push(qe),ze("\xA1GRANADA!","disp\xE1rale antes de que explote",1.2),s.whiz()}let nt=(()=>{let x=new dt,S=new he(new Pt(.045,.045,.5,10),new Ue({color:5660730,roughness:.6}));S.rotation.x=Math.PI/2,x.add(S);let G=new he(new Es(.045,.16,10),new Ue({color:546,metalness:.5}));return G.rotation.x=Math.PI/2,G.position.z=.33,x.add(G),x})();function Et(x,S,G){let H=nt.clone();H.position.copy(x),G&&H.scale.setScalar(1.6),o.add(H);let ne=new Un(new In({map:Te,color:16752704,blending:Hn,transparent:!0,depthWrite:!1}));ne.scale.setScalar(.7),ne.position.z=-.35,H.add(ne);let $=Mn(),J=l.cam.pos.clone().add(ht($==null?Q(-.3,.3):$?.5:-.5,-.2,0)),ge={kind:"rocket",m:H,v:J.clone().sub(x).normalize().multiplyScalar(S),speed:S,done:!1,smokeT:0,who:$};return H.lookAt(J),H.traverse(ke=>{ke.isMesh&&(ke.userData.onHit=()=>ge.done?!1:(ge.done=!0,o.remove(H),H.traverse(We=>h(We)),De(H.position.clone(),2.5,!0),M.add(120,H.position,"\xA1COHETE DERRIBADO!"),!0),c(ke,"rocket"))}),ft.push(ge),s.rocket(),ge}function Tt(){let x=new dt,S=new dt;x.add(S);let G=new Ue({color:2896182,roughness:.45,metalness:.5}),H=new xi({color:1054236,roughness:.05,metalness:.6,clearcoat:1}),ne=E,$=new he(new Yn(1.05,2.6,8,18),G);$.rotation.x=Math.PI/2,$.scale.set(1,1,.9),S.add($);let J=new he(new Jn(.98,18,12,0,Math.PI*2,0,Math.PI*.5),H);J.rotation.x=Math.PI/2,J.position.set(0,.1,1.55),J.scale.set(.95,1,.8),S.add(J);let ge=new he(new Pt(.18,.42,5.2,12),G);ge.rotation.x=Math.PI/2,ge.position.set(0,.35,-4.1),S.add(ge);let ke=new he(new et(.1,1.4,.8),G);ke.position.set(0,.95,-6.4),ke.rotation.x=-.35,S.add(ke);let We=new he(new et(1.6,.06,.45),G);We.position.set(0,.4,-5.8),S.add(We);let qe=new he(new Pt(.15,.25,.55,10),ne);qe.position.y=1.25,S.add(qe);let se=new dt;se.position.y=1.55,S.add(se);for(let It=0;It<4;It++){let Ct=new he(new et(.28,.04,5.6),ne);Ct.position.z=2.8;let Gn=new dt;Gn.rotation.y=It*Math.PI/2,Gn.add(Ct),se.add(Gn)}let pt=new he(new Zn(5.6,40),new ii({color:1118481,transparent:!0,opacity:.16,depthWrite:!1,side:vn}));pt.rotation.x=-Math.PI/2,se.add(pt);let Jt=new dt;Jt.position.set(.12,1,-6.45),S.add(Jt);for(let It=0;It<2;It++){let Ct=new he(new et(.03,1.3,.1),ne);Ct.rotation.x=It*Math.PI/2,Jt.add(Ct)}for(let It of[-1,1]){let Ct=new he(new Pt(.05,.05,3.6,8),ne);Ct.rotation.x=Math.PI/2,Ct.position.set(It*.95,-1.35,.2),S.add(Ct);for(let li of[-.8,1]){let Hi=new he(new Pt(.04,.04,.6,6),ne);Hi.position.set(It*.85,-1.08,li),Hi.rotation.z=It*.3,S.add(Hi)}let Gn=new he(new Pt(.2,.2,1.1,12),ne);Gn.rotation.x=Math.PI/2,Gn.position.set(It*1.55,-.35,.5),S.add(Gn);let cn=new he(new et(.6,.08,.4),G);cn.position.set(It*1.2,-.25,.5),S.add(cn)}let Lt=Be("rifle");Lt.root.position.set(1,-1.05,.3),Lt.root.rotation.y=Math.PI/2,Lt.legs.forEach(It=>{It.th.rotation.x=-1.5,It.kn.rotation.x=1.5}),Lt.hips.position.y=.62,S.add(Lt.root);let zt=new he(new Pt(.05,.05,1,8),ne);zt.rotation.z=Math.PI/2,zt.position.set(1.65,0,.3),S.add(zt);let Vt=new Ht;Vt.position.set(2.2,0,.3),S.add(Vt);let Rt=new Un(new In({map:Ze,color:16719904,blending:Hn,transparent:!0,depthWrite:!1}));Rt.position.set(0,1.1,-3),Rt.scale.setScalar(.8),S.add(Rt);let xn=new Un(new In({map:ie,depthTest:!1,transparent:!0,sizeAttenuation:!1}));xn.renderOrder=20,xn.visible=!1,xn.position.set(1.4,0,.3),S.add(xn),x.traverse(It=>{It.isMesh&&(It.castShadow=!0)}),o.add(x),x.visible=!1;let Ut={g:x,body:S,rotor:se,trot:Jt,muz:Vt,beacon:Rt,ring:xn,hp:1,max:1,vel:ht(0,0,0),target:ht(0,20,-100),alive:!1,dying:0,t:0,atk:null,atkT:3,smokeT:0,name:"",hitFlash:0,spin:0},ai=[];return x.traverse(It=>{It.isMesh&&It!==pt&&(It.userData.onHit=(Ct,Gn,cn)=>Ut.damage(cn,Ct.point),ai.push(It))}),Ut.enable=It=>{for(let Ct of ai)h(Ct),It&&c(Ct,"heli")},Ut.damage=(It,Ct)=>!Ut.alive||Ut.dying?!1:(Ut.hp-=It,r.sparkBurst(Ct,5,3),Ut.hitFlash=.06,M.add(10,null),T(!0,Ut.hp/Ut.max),Ut.ring.visible&&Ut.atk&&Ut.atk.t<Ut.atk.tele*.9&&Math.random()<.12&&(Ut.ring.visible=!1,Ut.atk=null,Ut.atkT=1.2),Ut.hp<=0&&mt(Ut),!0),Ut}function mt(x){x.dying=1,x.ring.visible=!1,x.atk=null,x.enable(!1),T(!1),De(x.g.position.clone(),6,!0),M.add(x.pts||2e3,x.g.position.clone(),"\xA1DERRIBADO!"),l.slowFor(3.2,.22),s.rotorLevel(0)}let ae=Tt(),z=[{type:"intro",pos:[0,1.65,17],look:[0,1.5,-20],dur:3.2},{type:"move",pts:[[0,1.65,17],[0,1.65,9],[0,1.65,.55]],speed:4.2,look:[0,1.4,-20]},{type:"fight",name:"PATIO",peek:[0,1.65,.55],cover:[0,.72,.95],look:[0,1.3,-20],waves:[[{to:[-3.2,0,-15],crouch:1},{from:[-17,0,-24],to:[-11,0,-14.8]},{to:[3.9,0,-16],crouch:1,delay:.6}],[{from:[-2,0,-44],to:[-6.5,0,-18.6],crouch:1},{from:[4,0,-44],to:[7.2,0,-17.6]},{to:[13.5,2.59,-30]},{type:"rpg",from:[16,0,-44],to:[2.6,0,-37],crouch:1,wait:1.5}],[{type:"carrier",from:[-22,0,-27],to:[20,0,-27]},{from:[0,0,-44],to:[1,0,-24]},{type:"grenade",to:[-9,5.18,-19]},{to:[4.6,0,-16.4],crouch:1,delay:.5}]]},{type:"move",pts:[[0,1.65,.55],[2.4,1.65,.4],[3.6,1.65,-8],[3.3,1.65,-18],[3,1.65,-26.2]],speed:4.6,look:[0,1.6,-45]},{type:"fight",name:"DEP\xD3SITO",peek:[3,1.65,-26.2],cover:[3,.74,-25.7],look:[0,2.2,-45],waves:[[{from:[0,0,-55],to:[-2.5,0,-47.5]},{from:[1,0,-55],to:[2.8,0,-47.8],crouch:1},{to:[-6.2,0,-40.5],crouch:1}],[{to:[-7,9.3,-45.4],wait:.5},{to:[8,9.3,-45.4],wait:1.2},{type:"grenade",from:[-1,0,-58],to:[-1,0,-48]},{from:[-16,0,-33],to:[-4.8,0,-38.4],crouch:1}],[{type:"hostage",from:[0,0,-58],to:[.6,0,-45.8]},{type:"rpg",to:[9,0,-41.4],crouch:1,wait:1},{from:[20,0,-38],to:[8.4,0,-39.4],crouch:1}]]},{type:"move",pts:[[3,1.65,-26.2],[1.6,1.65,-36],[0,1.65,-44],[0,1.65,-50],[.5,1.65,-55.3]],speed:4.8,look:[0,2.5,-75]},{type:"fight",name:"ADENTRO",peek:[.5,1.65,-55.3],cover:[.5,.74,-54.8],look:[0,2.6,-72],waves:[[{to:[-12.4,4.07,-76]},{to:[-12.4,4.07,-81],wait:.8},{to:[6.3,0,-64.6],crouch:1}],[{type:"carrier",from:[-14,0,-82],to:[14,0,-72]},{from:[3,0,-92],to:[-5.4,0,-69.6],crouch:1},{type:"grenade",to:[-12.4,4.07,-79]},{to:[9.2,0,-76.6],crouch:1}],[{type:"heavy",from:[3,0,-92],to:[1.5,0,-63.5]},{to:[-12.4,4.07,-77.5],wait:1.5},{from:[-14,0,-82],to:[-3.2,0,-78.6],crouch:1}]]},{type:"move",pts:[[.5,1.65,-55.3],[2.6,1.65,-66],[3,1.65,-80],[3,1.65,-88]],speed:5.2,look:[3,1.7,-100]},{type:"run",pts:[[3,1.65,-88],[1.5,1.65,-100],[-1.5,1.65,-125],[1.5,1.65,-150],[-1,1.65,-175],[0,1.65,-195],[0,1.65,-204.7]],speed:5.6,look:"path"},{type:"boss",name:"HELIPUERTO",peek:[0,1.65,-204.7],cover:[0,.72,-204.25],look:[0,6,-240]},{type:"end"}];z.forEach(x=>{x.pts&&(x.curve=new qr(x.pts.map(S=>ht(...S)),!1,"centripetal"),x.len=x.curve.getLength())});let Oe=-1,ye=null,it=0,Je=-1,lt=0,St=ht(0,1.5,-20),rt=0,Qe=l.cam;function bt(x){St.copy(x)}function Gt(){if(Oe++,ye=z[Oe],it=0,!!ye){for(let x=Me.length-1;x>=0;x--)Me[x].dead&&(o.remove(Me[x].root),Me.splice(x,1));ye.type==="intro"&&(Qe.pos.set(...ye.pos),bt(ht(...ye.look)),ze("OPERACI\xD3N DEP\xD3SITO 7",l.duo?"Modo 2 jugadores \xB7 cada uno se cubre con su celu":"Entr\xE1, limpi\xE1 la zona y sal\xED vivo",3)),(ye.type==="move"||ye.type==="run")&&(ye.u=0,ye.look!=="path"&&bt(ht(...ye.look))),ye.type==="fight"&&(Je=-1,lt=.4,bt(ht(...ye.look)),ze(ye.name,Oe===2?"Baj\xE1 el celu (o manten\xE9 CUBRIRSE) para cubrirte y recargar":null,2)),ye.type==="run"&&(rt=0,ze("\xA1CORR\xC9!",null,1)),ye.type==="boss"&&(bt(ht(...ye.look)),gr()),ye.type==="end"&&Ve(!0)}}let fn=ht(0,0,0),_i=ht(0,1,0);function zn(x){return Qe.coverK>.55||!!(l.duo&&x!=null&&l.coverOf&&l.coverOf[x])}let Mn=()=>l.duo?Math.random()*2|0:null;function Fi(x){let S=new I;x.muz.getWorldPosition(S),Pe(S);let G=S.distanceTo(Qe.pos);if(s.enemyShot(G,rs((S.x-Qe.pos.x)/15,-1,1)),x.kind==="rpg"){Et(S,15);return}if(x.kind==="grenade"){Ye(x);return}let H=Mn(),ne=Qe.pos.clone().add(ht(H==null?Q(-.4,.4):H?.5:-.5,Q(-.3,.2),0));if(zn(H)){let $=Qe.pos.clone().add(ht(Q(-.5,.5),-.25,-.55));U(S,$),r.sparkBurst($,10,2),s.ric()}else U(S,ne),M.hurt(x.kind==="heavy"?"\xA1ESCOPETAZO!":null,H)}function yi(x,S){let G=x.root,H=fn.copy(Qe.pos).sub(G.position);H.y=0;let ne=Math.atan2(H.x,H.z);if(x.flinch=Math.max(0,x.flinch-S*5),x.hitT=Math.max(0,x.hitT-S),x.dead){x.fv+=S*7;let qe=rs(x.fall+x.fv*S,0,1);x.fall=qe,G.rotation.x=-x.fallDir*1.45*qe*qe,x.hips.position.y=.95-.25*qe;for(let se of x.legs)se.th.rotation.x=-.5*qe,se.kn.rotation.x=.9*qe;for(let se of x.arms)se.sh.rotation.x=-2.2*qe;x.onTop&&qe>=1&&x.gone===0&&(x.gone=1);return}if(x.t+=S,x.kind==="hostage"){if(x.state==="free"){x.t+=S;let qe=ht(x.root.position.x+(x.root.position.x<0?-1:1)*10,0,x.root.position.z);if(vi(x,qe,4.5,S),x.t>3.5){x.dead=!0,x.root.visible=!1;for(let se of x.parts)h(se)}return}x.state==="run"&&vi(x,x.to,1.6,S)&&(x.state="held"),G.rotation.y=dn(G.rotation.y,ne,6,S);for(let qe of x.arms)qe.sh.rotation.x=-.2,qe.sh.rotation.z=(qe.sh.position.x>0?1:-1)*-.25;return}if(x.state==="run"){if(x.aimK=dn(x.aimK,0,8,S),vi(x,x.to,x.sp.speed,S)){if(x.kind==="carrier"){x.dead=!0,x.root.visible=!1;for(let se of x.parts)h(se);return}x.state="idle"}}else if(x.state==="pop")x.popT-=S,x.popT<=0&&(x.state="idle");else if(G.rotation.y=dn(G.rotation.y,ne,7,S),x.kind==="heavy"&&H.length()>7.5&&x.state!=="tele"&&vi(x,Qe.pos.clone().setY(0),x.sp.speed,S,!0),x.state==="idle")x.crouch=dn(x.crouch,x.wantCrouch?1:0,6,S),x.aimK=dn(x.aimK,x.wantCrouch?.3:.6,5,S),x.cool-=S,x.cool<=0&&ue<(ye&&(ye.type==="boss"||Oe<=2)?1:2)&&l.active&&M.lives>0&&(x.state="tele",x.tele=0,ue++,x.ring.visible=!0,s.lock());else if(x.state==="tele"){x.crouch=dn(x.crouch,0,9,S),x.aimK=dn(x.aimK,1,9,S),x.tele+=S;let qe=x.tele/x.sp.tele;x.ring.scale.setScalar(.2-.13*qe),x.ring.material.opacity=.5+.5*Math.abs(Math.sin(x.tele*(8+10*qe))),qe>=1&&(x.ring.visible=!1,ue=Math.max(0,ue-1),Fi(x),x.state="idle",x.cool=Q(...x.sp.cool))}let $=x.crouch;if(x.hips.position.y=.95-.37*$,x.state!=="run")for(let qe of x.legs)qe.th.rotation.x=dn(qe.th.rotation.x,-1.25*$,10,S),qe.kn.rotation.x=dn(qe.kn.rotation.x,2.1*$,10,S);let J=Math.atan2(Qe.pos.y-(G.position.y+1.4),Math.max(1,H.length()));x.torso.rotation.x=.25*$-J*x.aimK*.8+x.flinch*-.35,x.torso.rotation.z=x.flinch*.15*Math.sin(x.t*40);let[ge,ke]=x.arms,We=x.aimK;x.kind==="carrier"?(ge.sh.rotation.x=Math.sin(x.ph)*.8,ke.sh.rotation.x=-Math.sin(x.ph)*.8):(ke.sh.rotation.x=-.5-1*We,ke.el.rotation.x=-.9+.5*We,ke.sh.rotation.z=.15,ge.sh.rotation.x=-.7-.8*We,ge.sh.rotation.z=-.5+.1*We,ge.el.rotation.x=-.7+.2*We),x.gun&&(x.kind==="rpg"?(x.gun.position.set(.18,.56-.05*(1-We),-.02),x.gun.rotation.set(.6*(1-We),0,0)):(x.gun.position.set(.07,.3+.14*We,.26),x.gun.rotation.set(.55*(1-We),0,0))),x.head.rotation.x=-J*.5}function vi(x,S,G,H,ne){let $=x.root,J=fn.copy(S).sub($.position);J.y=0;let ge=J.length();if($.position.y=dn($.position.y,S.y,4,H),ge<.08)return $.position.x=S.x,$.position.z=S.z,!0;let ke=Math.min(ge,G*H);$.position.addScaledVector(J.normalize(),ke),ne||($.rotation.y=dn($.rotation.y,Math.atan2(J.x,J.z),10,H)),x.ph+=H*G*2.6;let We=Math.sin(x.ph);for(let qe=0;qe<2;qe++){let se=x.legs[qe],pt=qe?1:-1;se.th.rotation.x=pt*We*.75-.15,se.kn.rotation.x=.25+Math.max(0,-pt*Math.cos(x.ph))*1.1}return x.crouch=dn(x.crouch,0,8,H),x.hips.position.y=.95+Math.abs(Math.cos(x.ph))*.04,!1}function ls(){return Me.some(x=>!x.dead&&x.kind!=="hostage"&&x.kind!=="carrier")}function Bi(x){let S=null;for(let G of x){if(G.type==="hostage"){let H=tt(G),ne=tt({type:"rifle",from:[G.from[0]+.45,0,G.from[2]-.35],to:[G.to[0]+.45,0,G.to[2]-.35]});ne.hold=H,H.captor=ne,S=ne;continue}setTimeout(()=>{l.active&&tt(G)},(G.delay||0)*1e3+Math.random()*250)}}let kn=0;function gr(){kn=0,ae.g.visible=!0,ae.alive=!0,ae.dying=0,ae.max=ae.hp=80,ae.pts=5e3,ae.enable(!0),a.giveAll("rifle",150),ae.g.position.set(-60,30,-280),ae.target.set(-6,11,-238),ae.atkT=3.5,s.rotorLevel(1),T(!0,1,"HELIC\xD3PTERO DE ATAQUE"),ze("\xA1HELIC\xD3PTERO!","Te tiraron una AMETRALLADORA \xB7 cubrite cuando te apunte",2.6),s.music(2),setTimeout(()=>{l.active&&ye&&ye.type==="boss"&&Bi([{from:[-20,0,-250],to:[-8.4,0,-229.4],crouch:1},{from:[20,0,-250],to:[9.4,0,-233.4],crouch:1}])},5e3)}function R(x,S,G){if(!x.alive||x.dying)return;if(!x.atk){if(x.atkT-=S,x.atkT<=0){let ne=Math.random()<(G?.5:.45)?"rockets":"gun";x.atk={type:ne,t:0,tele:ne==="gun"?1.6:1.2,n:0},x.ring.visible=!0,s.lock(),ne==="gun"&&ze("\xA1TE APUNTA!",G?"disparale r\xE1pido":"cubrite",.9)}return}let H=x.atk;if(H.t+=S,H.t<H.tele){x.ring.scale.setScalar(.3-.18*H.t/H.tele),x.ring.material.opacity=.5+.5*Math.abs(Math.sin(H.t*14));return}if(x.ring.visible=!1,H.type==="gun"){if(H.n===0){let ne=new I;x.muz.getWorldPosition(ne);for(let J=0;J<6;J++)setTimeout(()=>{U(ne,Qe.pos.clone().add(ht(Q(-1.5,1.5),Q(-1,.5),0))),Pe(ne),s.enemyShot(30,0)},J*70);let $=Mn();if(zn($)){for(let J=0;J<8;J++)r.sparkBurst(Qe.pos.clone().add(ht(Q(-1.5,1.5),-.3,-.6)),5,2);s.ric()}else M.hurt("\xA1TE AMETRALL\xD3!",$);H.n=1}H.t>H.tele+.6&&(x.atk=null,x.atkT=Q(2.2,3.6))}else{if(H.n<3&&H.t>H.tele+H.n*.55){let ne=new I;x.body.localToWorld(ne.set((H.n%2?1:-1)*1.55,-.35,1.1)),Et(ne,G?9:13,!0),H.n++}H.n>=3&&H.t>H.tele+2&&(x.atk=null,x.atkT=Q(2.4,3.8))}}function j(x,S){if(!x.g.visible)return;if(x.t+=S,x.rotor.rotation.y+=S*28,x.trot.rotation.x+=S*40,x.beacon.material.opacity=x.t%1<.15?1:.1,x.dying){x.dying+=S,x.vel.y-=9.81*S*.6,x.spin+=S*5,x.g.rotation.y+=x.spin*S,x.g.position.addScaledVector(x.vel,S),x.smokeT-=S,x.smokeT<=0&&(x.smokeT=.05,r.smoke(x.g.position.clone(),2.5,3,ht(0,1,0),1907482,.7)),x.g.position.y<1&&x.dying<99&&(x.dying=99,x.g.visible=!1,De(x.g.position.clone().setY(1),8,!0),De(x.g.position.clone().add(ht(2,1,1)),6,!1),l.cam.shake=1.4,x.alive=!1);return}let G=fn.copy(x.target).sub(x.g.position);x.vel.addScaledVector(G,S*1.2).multiplyScalar(1-S*1.1),x.g.position.addScaledVector(x.vel,S);let H=Qe.pos.clone().sub(x.g.position),ne=Math.atan2(H.x,H.z);x.g.rotation.y=dn(x.g.rotation.y,ne-(x.side||.9),2,S);let $=x.vel.clone().applyAxisAngle(_i,-x.g.rotation.y);x.body.rotation.z=dn(x.body.rotation.z,rs(-$.x*.05,-.4,.4),3,S),x.body.rotation.x=dn(x.body.rotation.x,rs($.z*.04,-.3,.3),3,S),x.hp<x.max*.5&&(x.smokeT-=S,x.smokeT<=0&&(x.smokeT=x.hp<x.max*.25?.06:.15,r.smoke(x.body.localToWorld(ht(0,.9,-1.5)),1.6,2.4,ht(0,.6,0),2236448,.6))),s.rotorLevel(rs(30/(x.g.position.distanceTo(Qe.pos)+5),.15,1))}let ee=0;function oe(){M.dead=!0,l.active=!1,ue=0;for(let x of Me)x.ring.visible=!1;ae.ring.visible=!1,ee=10,s.music(0),ze("GAME OVER","Disparale a la pantalla para CONTINUAR",99),a.toast("\xBFContinuar?")}function re(){M.dead=!1,M.lives=5,M.score=Math.floor(M.score/2),we(".score").textContent=M.score.toLocaleString("es-AR"),Y(),l.active=!0,ze("\xA1CONTINUAR!",null,1.2),s.music(ye&&ye.type==="boss"?2:1)}function Ve(x){l.active=!1,s.music(0),s.rotorLevel(0),T(!1);let S=(performance.now()-M.t0)/1e3,G=M.shots?M.hits/M.shots:0,H=Math.round(G*5e3)+M.lives*1e3+Math.max(0,Math.round((420-S)*10));M.score+=H;let ne=M.score,$=ne>4e4?"S":ne>28e3?"A":ne>18e3?"B":ne>1e4?"C":"D",J=we(".res");J.style.display="block",J.innerHTML=`<h2>${x?"MISI\xD3N CUMPLIDA":"FIN"}</h2><div class="rk">${$}</div>PUNTOS <b>${ne.toLocaleString("es-AR")}</b><br>Bajas ${M.kills} \xB7 Headshots ${M.heads}<br>Precisi\xF3n ${Math.round(G*100)}% \xB7 Tiempo ${Math.floor(S/60)}:${String(Math.round(S%60)).padStart(2,"0")}<br>Vidas perdidas ${M.hurtN}<br><small style="opacity:.7">Bono ${H.toLocaleString("es-AR")} \xB7 Disparale a la pantalla para jugar de nuevo</small>`;try{let ge=+localStorage.getItem("fmtiro_best")||0;ne>ge?(localStorage.setItem("fmtiro_best",ne),J.innerHTML+='<br><b style="color:#7dff9a">\xA1NUEVO R\xC9CORD!</b>'):J.innerHTML+="<br><small>R\xE9cord: "+ge.toLocaleString("es-AR")+"</small>"}catch(ge){}l.ended=!0}let Ke=0,st=1;l.slowFor=(x,S)=>{Ke=x,st=S,s.slow(!0)},l.start=()=>{for(let x of Me)o.remove(x.root);Me.length=0;for(let x of ft)o.remove(x.m);ft.length=0;for(let x of l.barrels)x.dead=!1,x.hp=2,x.m.visible||(x.m.visible=!0,c(x.m,"barrel"));ae.g.visible=!1,ae.alive=!1,ae.dying=0,ae.enable(!1),ae.g.rotation.set(0,0,0),ae.spin=0,ae.vel.set(0,0,0),Object.assign(M,{lives:5,score:0,combo:0,inv:0,shots:0,hits:0,heads:0,kills:0,hurtN:0,dead:!1,t0:performance.now()}),we(".score").textContent="0",we(".combo").textContent="",we(".res").style.display="none",T(!1),Y(),ue=0,l.ended=!1,me.style.display="block",Oe=-1,l.active=!0,Ke=0,l.timeScale=1,s.music(1),a.giveAll("pistola"),Gt()},l.skipTo=x=>{for(let S of Me)o.remove(S.root);Me.length=0,Oe=x-1,Qe.pos.set(...z[x].peek||z[x].pts[0]),Gt()},l.heli=ae,l.stop=()=>{l.active=!1,me.style.display="none",s.music(0),s.rotorLevel(0),s.slow(!1)},l.onShot=()=>(M.shots++,l.ended?(l.start(),!1):M.dead?(re(),!1):!0),l.onHitCount=()=>{M.hits++},l.canFire=()=>l.duo?!(l.coverOf&&l.coverOf[a.curPlayer()])&&Qe.coverK<.15:Qe.coverK<.15,l.groundAt=(x,S)=>0,l.update=(x,S)=>{_.target.position.copy(Qe.pos).add(ht(0,0,-18)),_.position.copy(m).multiplyScalar(110).add(_.target.position),p.intensity*=Math.exp(-x*7);for(let se of Ce){se.life-=x;let pt=1-se.life/se.max;se.s.position.addScaledVector(se.v,x),se.s.scale.setScalar(se.size*(.4+pt*1.2)),se.s.material.opacity=Math.max(0,1-pt),se.life<=0&&o.remove(se.s)}for(let se=Ce.length-1;se>=0;se--)Ce[se].life<=0&&Ce.splice(se,1);for(let se of Fe)se.life-=x,se.l.material.opacity=Math.max(0,se.life/.07),se.life<=0&&(o.remove(se.l),se.l.geometry.dispose());for(let se=Fe.length-1;se>=0;se--)Fe[se].life<=0&&Fe.splice(se,1);for(let se of Ae)se.life-=x,se.v.y-=9.81*x,se.o.position.addScaledVector(se.v,x),se.o.rotation.x+=se.s.x*x,se.o.rotation.y+=se.s.y*x,se.o.position.y<.1&&(se.o.position.y=.1,se.v.multiplyScalar(.4),se.v.y=Math.abs(se.v.y)*.3);for(let se of l.barrels)se.burn>0&&!se.dead&&(se.burn-=x,Math.random()<.3&&r.smoke(se.m.position.clone().add(ht(0,.5,0)),.4,1,ht(0,1,0),3355443,.5),se.burn<=0&&(se.dead=!0,P(se)));if(!ye)return;if(it+=x,M.inv=Math.max(0,M.inv-x),M.comboT-=x,M.comboT<=0&&M.combo&&(M.combo=0,we(".combo").textContent=""),M.dead){ee-=x;let se=we(".ban");se.innerHTML="GAME OVER<small>Disparale a la pantalla para CONTINUAR \xB7 "+Math.max(0,Math.ceil(ee))+"</small>",se.classList.add("on"),ee<=0&&(M.dead=!1,Ve(!1))}Ke>0?(Ke-=x/Math.max(.05,l.timeScale),l.timeScale=dn(l.timeScale,st,6,x/Math.max(.05,l.timeScale)),Ke<=0&&s.slow(!1)):l.timeScale=dn(l.timeScale,1,4,x/Math.max(.05,l.timeScale)),we(".slow").style.opacity=rs((1-l.timeScale)*1.4,0,1),e.domElement.style.filter=l.timeScale<.85?"saturate(.55) contrast(1.12)":"";let G=ye.type,H=null,ne=!1;if(G==="intro")H=ht(...ye.pos),it>ye.dur&&Gt();else if(G==="move"||G==="run"){if(ye.u=Math.min(1,ye.u+ye.speed*x/ye.len),H=ye.curve.getPointAt(ye.u),Qe.bob+=x*ye.speed*1.9,H.y+=Math.sin(Qe.bob*2)*.035,H.x+=Math.sin(Qe.bob)*.025,ye.look==="path"){let se=ye.curve.getPointAt(Math.min(1,ye.u+.04));bt(se.setY(1.55))}G==="run"&&ct(x),ye.u>=1&&Gt()}else if(G==="fight"||G==="boss"){ne=l.active;let se=ht(...ye.peek),pt=ht(...ye.cover);H=se.lerp(pt,Qe.coverK),G==="fight"&&l.active&&((Je<0||!ls()&&lt<=0&&Je<ye.waves.length)&&(Je>=0&&Je+1>=ye.waves.length?(ze("\xA1DESPEJADO!",null,1),Je=99,lt=1.4):(Je++,lt=1.1,Bi(ye.waves[Je]))),ls()||(lt-=x),Je===99&&lt<=0&&Gt()),G==="boss"&&gt(x)}H&&Qe.pos.copy(H);let $=ne&&l.coverIn;Qe.coverK=dn(Qe.coverK,$?1:0,$?10:12,x/Math.max(.05,l.timeScale));let J=we(".cov");J.style.opacity=Qe.coverK>.6&&!l.duo?1:0,J.textContent=a.reloading()?"A CUBIERTO \xB7 RECARGANDO":"A CUBIERTO",!l.duo&&(Qe.coverK>.6||!ne&&l.coverIn)&&a.coverReload();let ge=St.clone().sub(Qe.pos),ke=Math.atan2(ge.x,-ge.z),We=Math.atan2(ge.y,Math.hypot(ge.x,ge.z)),qe=ke-Qe.yaw;for(;qe>Math.PI;)qe-=2*Math.PI;for(;qe<-Math.PI;)qe+=2*Math.PI;Qe.yaw+=qe*(1-Math.exp(-x*(G==="run"?3:2.4))),Qe.pitch=dn(Qe.pitch,We,2.4,x),Qe.shake=Math.max(0,Qe.shake-x*2.2);for(let se of Me)yi(se,x);for(let se of Me)if(se.kind==="hostage"&&se.captor&&!se.captor.dead){let pt=se.captor;pt.root.position.copy(se.root.position).add(ht(.42,0,-.32).applyAxisAngle(_i,se.root.rotation.y)),pt.root.rotation.y=se.root.rotation.y,pt.state==="run"&&(pt.state=se.state==="held"?"idle":"run")}for(let se of ft)se.done||(se.kind==="grenade"?(se.fuse-=x,se.bl.material.opacity=se.fuse%.4<.2?1:.2,se.m.position.y>.06?(se.v.y-=9.81*x,se.m.position.addScaledVector(se.v,x),se.m.rotation.x+=x*9):(se.m.position.y=.06,se.v.set(0,0,0)),se.fuse<=0&&(se.done=!0,o.remove(se.m),h(se.m),De(se.m.position.clone(),3.5,!0),se.m.position.distanceTo(Qe.pos.clone().setY(0))<10&&M.hurt("\xA1GRANADA!"))):(se.m.position.addScaledVector(se.v,x),se.smokeT-=x,se.smokeT<=0&&(se.smokeT=.03,r.smoke(se.m.position.clone(),.4,1.2,ht(0,.2,0),13619151,.5)),se.m.position.distanceTo(Qe.pos)<1.3&&(se.done=!0,o.remove(se.m),se.m.traverse(pt=>h(pt)),zn(se.who)?De(Qe.pos.clone().add(ht(0,-.2,-1.6)),1,!1,!0):(De(Qe.pos.clone().add(ht(0,-.3,-2.2)),1,!1,!0),M.hurt("\xA1COHETE!",se.who)))));for(let se=ft.length-1;se>=0;se--)ft[se].done&&ft.splice(se,1);j(ae,x)};function ct(x){let S=ye.u;rt===0&&S>.14&&(rt=1,ae.g.visible=!0,ae.alive=!0,ae.dying=0,ae.max=ae.hp=32,ae.pts=3e3,ae.enable(!0),ae.g.position.copy(Qe.pos).add(ht(45,22,-60)),ae.side=.6,s.rotorLevel(.8),s.music(2)),rt===1&&(ae.target.copy(Qe.pos).add(ht(12,7.5,-24)),ae.g.position.distanceTo(ae.target)<9&&(rt=2,l.slowFor(10,.3),ze("\xA1C\xC1MARA LENTA!","Llenalo de tiros antes de que te liquide",1.8),T(!0,1,"HELIC\xD3PTERO"),ae.atkT=1.5)),rt===2&&(ae.target.copy(Qe.pos).add(ht(10+Math.sin(it)*3,7+Math.sin(it*.7)*1.5,-22)),R(ae,x,!0),ae.dying?rt=4:Ke<=0&&(rt=3,ae.ring.visible=!1,ae.atk=null,T(!1),ze("SE ESCAP\xD3\u2026","Va a volver",1.4),ae.enable(!1))),rt===3&&(ae.target.copy(Qe.pos).add(ht(60,35,-120)),ae.g.position.distanceTo(Qe.pos)>90&&(ae.g.visible=!1,ae.alive=!1,rt=5,s.rotorLevel(0))),rt===4&&!ae.alive&&(rt=5)}function gt(x){if(!ae.alive){it>2&&!l.ended&&kn!==9&&(kn=9,setTimeout(()=>{ye&&ye.type==="boss"&&Gt()},3500));return}let S=ae.hp/ae.max,G=it;ae.target.set(Math.sin(G*.35)*(S<.5?16:11),10+Math.sin(G*.6)*3-(S<.5?2:0),-236+Math.cos(G*.27)*6),l.active&&R(ae,x,!1),S<.5&&kn===0&&(kn=1,ze("\xA1EST\xC1 DA\xD1ADO!","segu\xED d\xE1ndole",1.2),Bi([{from:[-24,0,-255],to:[-9.6,0,-228.6],crouch:1},{type:"rpg",from:[22,0,-255],to:[10.6,0,-232.6],crouch:1,wait:1}]))}return Y(),l}var xt=i=>document.getElementById(i),as=(i,e,t)=>Math.max(e,Math.min(t,i)),Gx={pistola:1,escopeta:.55,rifle:1.1,sniper:5},gc=Math.PI/180,os=9.81,Wu=window.FMT&&window.FMT.base||"tiro/",Vx=i=>"fmtiro-"+i,Ft={pistola:{name:"Glock 17 \xB7 9 mm",cap:17,action:"semi",mv:360,k:.0021,moa:4,zero:15,pellets:1,kick:{p:.075,y:.025,z:.06,r:.05},rl:[1.5,1.9],ads:1,flash:.16,brass:"pistola"},escopeta:{name:"Remington 870 \xB7 calibre 12",cap:5,action:"pump",mv:400,k:.006,moa:0,zero:0,pellets:9,spread:.011,kick:{p:.17,y:.04,z:.11,r:.06},rl:[.48,.48],ads:1.1,flash:.32,brass:"escopeta"},rifle:{name:"AR-15 \xB7 5.56 mm",cap:30,action:"semi",auto:!0,rate:.08,mv:910,k:.0014,moa:2,zero:50,pellets:1,kick:{p:.032,y:.012,z:.035,r:.02},rl:[2.1,2.5],ads:1.3,flash:.2,brass:"rifle"},sniper:{name:"Remington 700 \xB7 .308 \xB7 8x",cap:5,action:"bolt",mv:830,k:.001,moa:.5,zero:100,pellets:1,kick:{p:.15,y:.03,z:.1,r:.05},rl:[2.8,2.8],ads:8,flash:.3,brass:"sniper"}};function Wx(){let i=new(window.AudioContext||window.webkitAudioContext),e=i.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.attack.value=.002,e.release.value=.2,e.connect(i.destination);let t=i.createGain();t.gain.value=.9;let n=i.createBiquadFilter();n.type="lowpass",n.frequency.value=2e4,t.connect(n),n.connect(e);let s=i.sampleRate*1.2,r=i.createBuffer(1,s,i.sampleRate),a=r.getChannelData(0);for(let p=0;p<s;p++)a[p]=Math.random()*2-1;let o=i.sampleRate*3,l=i.createBuffer(2,o,i.sampleRate);for(let p=0;p<2;p++){let u=l.getChannelData(p);for(let v=0;v<o;v++){let y=v/i.sampleRate;u[v]=(Math.random()*2-1)*Math.pow(1-y/3,4)*.22}for(let[v,y]of[[.009,.8],[.017+p*.004,.6],[.11+p*.01,.55],[.13,.4],[1.3,.3],[1.36,.2]]){let b=Math.floor(v*i.sampleRate);for(let N=0;N<1400;N++)u[b+N]+=(Math.random()*2-1)*y*Math.exp(-N/(260+v*900))}}let c=i.createConvolver();c.buffer=l;let h=i.createGain();h.gain.value=.5,c.connect(h).connect(t);let d=(p,u)=>{let v=i.createGain(),y=i.createStereoPanner?i.createStereoPanner():null;y?(y.pan.value=p||0,v.connect(y).connect(t)):v.connect(t);let b=i.createGain();return b.gain.value=u===void 0?1:u,v.connect(b).connect(c),v};function f(p,u,v,y,b,N,C,L){let F=i.createBufferSource();F.buffer=r,F.playbackRate.value=Q(.85,1.15);let E=i.createBiquadFilter();E.type=y,E.frequency.setValueAtTime(b,p),L&&E.frequency.exponentialRampToValueAtTime(L,p+u),N&&(E.Q.value=N);let w=i.createGain();w.gain.setValueAtTime(v,p),w.gain.exponentialRampToValueAtTime(5e-4,p+u),F.connect(E).connect(w).connect(C||d()),F.start(p,Math.random()*.5),F.stop(p+u+.05)}function m(p,u,v,y,b,N,C){let L=i.createOscillator(),F=i.createGain();L.type=N||"sine",L.frequency.setValueAtTime(u,p),L.frequency.exponentialRampToValueAtTime(v,p+y),F.gain.setValueAtTime(b,p),F.gain.exponentialRampToValueAtTime(5e-4,p+y),L.connect(F).connect(C||d()),L.start(p),L.stop(p+y+.05)}let g={pistola:[.9,2600,700,.16,95,0],escopeta:[1.25,1800,350,.3,62,0],rifle:[.95,4200,900,.13,120,1],sniper:[1.4,3600,600,.36,72,1]};return{ac:i,shot(p){let u=i.currentTime+.005,[v,y,b,N,C,L]=g[p],F=d(0,1.1);L&&f(u,.012,1.6*v,"highpass",4e3,0,F),f(u,.008,1.4*v,"highpass",2e3,0,F),f(u,N,1.3*v,"lowpass",y,.7,F,b),f(u+.002,N*1.6,.5*v,"bandpass",500,.6,F,180),m(u,C,28,.2,1.1*v,"sine",F),m(u,C*1.6,40,.09,.4*v,"triangle",F),(p==="pistola"||p==="rifle")&&(f(u+.045,.035,.35,"bandpass",2600,3),m(u+.045,900,300,.03,.1,"square"))},dry(){let p=i.currentTime;f(p,.025,.5,"bandpass",3500,5)},rack(p){let u=i.currentTime,v=p==="sniper"?[0,.18,.36,.5]:p==="escopeta"?[0,.2]:[0,.14];for(let y of v)f(u+y,.07,.6,"bandpass",1400+Math.random()*900,2.5),m(u+y,260,120,.06,.22,"square")},mag(p){let u=i.currentTime;f(u,.06,.5,"bandpass",p?2600:1500,3),m(u,p?420:240,140,.05,.22,"square"),p&&f(u+.12,.04,.4,"bandpass",3e3,4)},shell(){let p=i.currentTime;f(p,.05,.4,"bandpass",1100,2),m(p,300,180,.05,.15,"square")},ding(p,u){let v=i.currentTime,y=1.5/(1+p/30),b=d(as(u/12,-1,1),.7);for(let[N,C]of[[1,2.2],[2.32,1.5],[4.25,1],[6.8,.6],[9.6,.35]])m(v,470*N,470*N*.996,C,.2*y,"sine",b);f(v,.03,.9*y,"highpass",3500,0,b)},thunk(p,u){let v=i.currentTime,y=1/(1+p/20),b=d(as(u/12,-1,1));f(v,.12,.8*y,"lowpass",700,0,b)},glass(p){let u=i.currentTime,v=d(as(p/12,-1,1));f(u,.35,.8,"highpass",3e3,0,v);for(let y=0;y<9;y++)m(u+Math.random()*.2,Q(2400,7e3),2e3,.14,.1,"sine",v)},can(p){let u=i.currentTime,v=d(as(p/12,-1,1));for(let y of[800,1350,2100])m(u,y,y*.9,.25,.18,"sine",v);f(u,.05,.6,"bandpass",2500,2,v)},clay(){let p=i.currentTime;f(p,.25,.8,"highpass",1500)},trap(){let p=i.currentTime;f(p,.18,.5,"lowpass",500),m(p,120,60,.15,.3,"triangle")},brass(p){let u=i.currentTime,v=p==="escopeta"?Q(900,1300):Q(3600,6200),y=p==="escopeta"?.1:.07;m(u,v,v*.97,p==="escopeta"?.05:.08,y,"sine",d(.3,.2))},whiz(){let p=i.currentTime;f(p,.08,.15,"bandpass",5e3,8)},enemyShot(p,u){let v=i.currentTime,y=1.1/(1+p/14),b=d(u,1);f(v,.01,y*1.2,"highpass",2500,0,b),f(v,.2,y,"lowpass",2300,.7,b,500),m(v,110,30,.16,y*.8,"sine",b)},boom(p){let u=i.currentTime,v=2/(1+p/16),y=d(0,1.2);f(u,.05,v,"highpass",1500,0,y),f(u,1.8,v*1.4,"lowpass",900,.5,y,70),m(u,70,22,1.1,v*1.3,"sine",y),f(u+.05,1.3,v*.45,"bandpass",300,.5,y,110)},hurt(){let p=i.currentTime;m(p,200,55,.28,.6,"square"),f(p,.3,.9,"lowpass",600),m(p+.05,3900,3800,1.3,.045,"sine")},ric(){let p=i.currentTime;m(p,Q(1800,3200),Q(500,900),.28,.12,"sine",d(Q(-.6,.6),.5)),f(p,.04,.45,"highpass",3e3)},lock(){let p=i.currentTime;m(p,1500,1500,.05,.07,"square"),m(p+.09,1900,1900,.05,.07,"square")},rocket(){let p=i.currentTime;f(p,1.1,.55,"bandpass",700,.8,d(0,.6),250)},pickup(){let p=i.currentTime;[660,880,1320,1760].forEach((u,v)=>m(p+v*.07,u,u,.09,.12,"square"))},slow(p){let u=i.currentTime;n.frequency.cancelScheduledValues(u),n.frequency.setTargetAtTime(p?900:2e4,u,p?.08:.3),p&&(f(u,1,.5,"bandpass",1400,.7,null,200),m(u,220,55,1,.3,"sine"))},rotorLevel(p){if(!this._rot){let u=i.createBufferSource();u.buffer=r,u.loop=!0;let v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=260;let y=i.createGain();y.gain.value=0;let b=i.createOscillator();b.type="square",b.frequency.value=17;let N=i.createGain();N.gain.value=.5,b.connect(N).connect(y.gain);let C=i.createGain();C.gain.value=0,u.connect(v).connect(y).connect(C).connect(d(0,.3)),u.start(),b.start(),this._rot=C}this._rot.gain.setTargetAtTime(p*1.6,i.currentTime,.3)},music(p){let u=this;if(u._ml=p,u._mi||!p)return;let v=i.createGain();v.gain.value=.16,v.connect(t),u._mg=v;let y=0,b=i.currentTime+.1,N=60/128/4,C=[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],L=[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],F=[0,0,12,0,0,0,10,0,0,0,7,0,0,3,5,7],E=[12,15,19,24,19,15,12,7];u._mi=setInterval(()=>{let w=u._ml;if(v.gain.setTargetAtTime(w?.16:0,i.currentTime,.3),!w){i.currentTime>b+1&&(clearInterval(u._mi),u._mi=0);return}for(;b<i.currentTime+.25;){let V=y%16,K=b;C[V]&&m(K,150,42,.22,.9,"sine",v),L[V]&&(f(K,.16,.55,"bandpass",1800,.8,v),m(K,190,120,.08,.25,"triangle",v)),V%2===0&&f(K,.03,w>1?.25:.15,"highpass",8e3,0,v);let de=82.41*Math.pow(2,F[V]/12),O=i.createOscillator(),X=i.createGain(),q=i.createBiquadFilter();if(O.type="sawtooth",O.frequency.value=de,q.type="lowpass",q.frequency.value=w>1?900:420,X.gain.setValueAtTime(.35,K),X.gain.exponentialRampToValueAtTime(.001,K+N*.95),O.connect(q).connect(X).connect(v),O.start(K),O.stop(K+N),w>1&&V%2===0){let pe=329.6*Math.pow(2,E[(y/2|0)%8]/12);m(K,pe,pe,N*1.6,.07,"square",v)}y++,b+=N}},50)}}}async function Xx(){let i=A=>{let D=xt("st");D&&(D.textContent=A)};i("Cargando el pol\xEDgono 3D\u2026");let e=new zr({antialias:!0,powerPreference:"high-performance",stencil:!1}),t=2;(/SMART-TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|AFT|CrKey|Android TV|GoogleTV/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4)&&(t=1);let n=/[?&]hq/.test(location.search),s=Math.min(devicePixelRatio||1,1);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight),e.toneMapping=sc,e.toneMappingExposure=.9,e.shadowMap.enabled=t>=1,e.shadowMap.type=fa,xt("gl").appendChild(e.domElement);let r=new ha,a=A=>new Promise(D=>r.load(Wu+A,D,void 0,()=>D(null))),[o,l,c,h,d]=await Promise.all([new Promise(A=>new ya().load(Wu+"quarry_01_1k.hdr",D=>{D.mapping=Nr,A(D)},void 0,()=>A(null))),a("grass.jpg"),a("wood_d.jpg"),a("wood_b.jpg"),a("wood_r.jpg")]);for(let A of[c,h,d])A&&(A.wrapS=A.wrapT=Qi,A.anisotropy=8);c&&(c.colorSpace=Qt);let f={hdr:o,grass:l||new Tn,wood:{map:c,bump:h,rough:d}};i("Armando el pol\xEDgono\u2026");let m=new ns,g=m,_=new yn(60,innerWidth/innerHeight,.015,5e3);_.position.set(0,1.62,.15),_.rotation.order="YXZ",m.add(_);let p=ku(f),u=Gu(e,m,f,t),v=u,y="poligono",b=null,N=0,C=0,L=Bu({mats:p}),F=new dt;_.add(F);let E=new Set;for(let A in L)L[A].g.traverse(D=>{D.material&&E.add(D)});m.traverse(A=>{if(A.material)for(let D of[].concat(A.material))D.envMapIntensity!==void 0&&(D.envMapIntensity=E.has(A)?.9:.4)});for(let A in L)L[A].g.visible=!1,F.add(L[A].g);let w=new ss(16773856,1.2,2,2);w.position.set(.3,.4,.2),_.add(w);let V={enabled:!1,resolution:new be};function K(){e.setSize(innerWidth,innerHeight),_.aspect=innerWidth/innerHeight,_.updateProjectionMatrix()}addEventListener("resize",K);let de=(()=>{let A=document.createElement("canvas");A.width=A.height=128;let D=A.getContext("2d"),le=D.createRadialGradient(64,64,0,64,64,64);return le.addColorStop(0,"rgba(255,255,240,1)"),le.addColorStop(.18,"rgba(255,220,140,.95)"),le.addColorStop(.45,"rgba(255,140,40,.45)"),le.addColorStop(1,"rgba(255,90,0,0)"),D.fillStyle=le,D.fillRect(0,0,128,128),new ri(A)})(),O=(()=>{let A=document.createElement("canvas");A.width=A.height=256;let D=A.getContext("2d");D.translate(128,128);for(let le=0;le<7;le++){D.rotate(Math.PI*2/7+Q(-.2,.2));let He=Q(70,125),Le=D.createLinearGradient(0,0,He,0);Le.addColorStop(0,"rgba(255,250,220,1)"),Le.addColorStop(.5,"rgba(255,180,70,.7)"),Le.addColorStop(1,"rgba(255,100,0,0)"),D.fillStyle=Le,D.beginPath(),D.moveTo(0,-7),D.lineTo(He,0),D.lineTo(0,7),D.fill()}return new ri(A)})(),X=(()=>{let A=document.createElement("canvas");A.width=A.height=128;let D=A.getContext("2d");for(let le=0;le<40;le++){let He=64+Q(-26,26),Le=64+Q(-26,26),$e=Q(14,36),Xe=D.createRadialGradient(He,Le,0,He,Le,$e);Xe.addColorStop(0,"rgba(255,255,255,.18)"),Xe.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=Xe,D.fillRect(0,0,128,128)}return new ri(A)})(),q=(()=>{let A=document.createElement("canvas");A.width=A.height=64;let D=A.getContext("2d"),le=D.createRadialGradient(32,32,2,32,32,30);return le.addColorStop(0,"rgba(5,4,3,1)"),le.addColorStop(.25,"rgba(20,16,12,.95)"),le.addColorStop(.5,"rgba(60,50,40,.5)"),le.addColorStop(1,"rgba(60,50,40,0)"),D.fillStyle=le,D.fillRect(0,0,64,64),new ri(A)})(),pe=new Un(new In({map:de,blending:Hn,depthWrite:!1,transparent:!0,color:16777215})),xe=new Un(new In({map:O,blending:Hn,depthWrite:!1,transparent:!0}));pe.visible=xe.visible=!1,pe.renderOrder=xe.renderOrder=10,m.add(pe,xe);let fe=new ss(16754768,0,12,2);m.add(fe);let Se=[];function Re(A,D,le,He,Le,$e){let Xe=new Un(new In({map:X,color:Le||14277081,transparent:!0,depthWrite:!1,opacity:$e||.55}));Xe.position.copy(A),Xe.scale.setScalar(D*.3),Xe.material.rotation=Q(0,6),m.add(Xe),Se.push({o:Xe,kind:"smoke",life:le,max:le,size:D,v:He||new I(0,.25,0),op:$e||.55})}let k=new jt,P=600,B=new Float32Array(P*3),W=new Float32Array(P*3),Z=new Float32Array(P),ie=0;k.setAttribute("position",new ln(B,3));let Te=new Qo(k,new Wr({color:16760928,size:.05,sizeAttenuation:!0,blending:Hn,transparent:!0,depthWrite:!1}));Te.frustumCulled=!1,m.add(Te);for(let A=0;A<P;A++)B[A*3+1]=-999;function Ce(A,D,le){for(let He=0;He<D;He++){let Le=ie++%P;B[Le*3]=A.x,B[Le*3+1]=A.y,B[Le*3+2]=A.z,W[Le*3]=Q(-1,1)*le,W[Le*3+1]=Q(-.2,1.2)*le,W[Le*3+2]=Q(0,1.4)*le,Z[Le]=Q(.15,.45)}}let De=new et(.02,.008,.02);function Fe(A,D,le,He,Le){for(let $e=0;$e<le;$e++){let Xe=new he(De,D);Xe.scale.setScalar(Le||1),Xe.position.copy(A),Xe.castShadow=!0,m.add(Xe),Se.push({o:Xe,kind:"chip",life:Q(1,2.5),max:2,v:new I(Q(-1,1),Q(.4,1.8),Q(-.2,1.2)).multiplyScalar(He),spin:new I(Q(-15,15),Q(-15,15),Q(-15,15))})}}let U=[],Pe=new en(1,1),me=new ii({map:q,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function we(A,D){let le=A.face?A.face.normal.clone().transformDirection(A.object.matrixWorld):new I(0,1,0),He=new he(Pe,me);He.position.copy(A.point).addScaledVector(le,.003),He.lookAt(A.point.clone().add(le)),He.rotateZ(Q(0,6)),He.scale.setScalar(D),m.add(He),U.push(He),U.length>250&&U.shift().removeFromParent()}let _e={},ze={pistola:p.brass,rifle:p.brass,sniper:p.brass,escopeta:p.hull};for(let A of["pistola","rifle","sniper","escopeta"])_e[A]=Hu(A);let Ne=[];function T(A,D){let le=new he(_e[A],ze[A]);le.castShadow=!0;let He=new I;D.ej.getWorldPosition(He),le.position.copy(He),le.quaternion.copy(_.quaternion),le.rotateZ(Math.PI/2);let Le=_.quaternion,$e=new I(1,0,0).applyQuaternion(Le),Xe=new I(0,1,0).applyQuaternion(Le),Nt=new I(0,0,1).applyQuaternion(Le),_t=$e.multiplyScalar(Q(1.8,3.2)).add(Xe.multiplyScalar(Q(1.4,2.6))).add(Nt.multiplyScalar(Q(.2,1.1)));m.add(le),Ne.push({m:le,v:_t,spin:new I(Q(-25,25),Q(-25,25),Q(-25,25)),b:0,rest:!1,kind:A}),Ne.length>160&&Ne.shift().m.removeFromParent()}let M=(A,D)=>y==="mision"?0:Math.abs(A)<6&&D>-2.2&&D<2.8?.12:Math.abs(A)<.9&&D<-.425&&D>-1.175?.845:0,Y=new yn(20,4/3,.05,400),ce=null;function ve(A,D){let le=D.clone(),He=A.kind==="paper"?2.2:2.5+(A.r||.3)*5;Y.position.set(le.x+.5,le.y+.25,le.z+He),Y.lookAt(le),ce={until:performance.now()+3e3}}let Me=()=>{let A={};for(let D in Ft)A[D]={mag:Ft[D].cap,ch:1,spent:!1,lock:!1,rl:0,rlEnd:null,mode:Ft[D].auto?"auto":"semi"};return A},Be={};for(let A in Ft)Be[A]={mag:Ft[A].cap,ch:1,spent:!1,lock:!1,rl:0,rlEnd:null,mode:Ft[A].auto?"auto":"semi"};let Ie={pistola:1/0,escopeta:1/0,rifle:1/0,sniper:1/0},ue="pistola",tt=!1,je=0,Ae=!1,ft=0,at={shots:0,hits:0,score:0},ot=null,Ze=null,Ye=!1,nt=new Proxy({},{get:(A,D)=>(...le)=>{ot&&ot[D]&&ot[D](...le)}});function Et(){try{ot||(ot=Wx()),ot.ac.state==="suspended"&&ot.ac.resume()}catch(A){}}addEventListener("keydown",Et),addEventListener("click",Et),addEventListener("touchstart",Et),addEventListener("pointerdown",Et);let Tt=()=>{if(Ze&&Ze.open){let A=Be[ue],D=Ft[ue];Ze.send({t:"st",modo:y,w:ue,ammo:A.mag+A.ch,mag:A.mag,ch:A.ch,rack:mt(),rl:A.rl>0,lock:A.lock,mode:A.mode,cal:rt})}},mt=()=>{let A=Be[ue],D=Ft[ue].action;return D==="pump"||D==="bolt"?A.spent||A.ch===0&&A.mag>0:A.lock&&A.mag>0},ae={x:0,y:0},z={x:0,y:0},Oe=new I(0,0,-1),ye=new Ui(0,0,0,"YXZ"),it=null,Je=null,lt=null,St=[0,0],rt=-1,Qe=[],bt=0,Gt=0,fn=0,_i=0,zn=0,Mn=1,Fi=[[0,0],[-.78,.72],[.78,.72],[.78,-.72],[-.78,-.72]];function yi(A){let D=A.a*gc,le=A.b*gc,He=[-Math.cos(le)*Math.sin(D),Math.cos(D)*Math.cos(le),Math.sin(le)];return[Math.atan2(He[0],He[1]),Math.asin(as(He[2],-1,1))]}function vi(A){it=A;let D=yi(A);Je||(Je=D);let le=D[0]-Je[0];for(;le>Math.PI;)le-=2*Math.PI;for(;le<-Math.PI;)le+=2*Math.PI;let He=le,Le=D[1]-Je[1];St=[He,Le];let $e=lt?lt[0]*He+lt[1]*Le+lt[2]:He/.42,Xe=lt?lt[3]*He+lt[4]*Le+lt[5]:Le/.3;z.x=as($e,-1.4,1.4),z.y=as(Xe,-1.4,1.4)}function ls(A){let D=[[0,0,0],[0,0,0],[0,0,0]],le=[0,0,0],He=[0,0,0];for(let Bt of A){let Dt=[Bt[0],Bt[1],1];for(let pn=0;pn<3;pn++){for(let Ps=0;Ps<3;Ps++)D[pn][Ps]+=Dt[pn]*Dt[Ps];le[pn]+=Dt[pn]*Bt[2],He[pn]+=Dt[pn]*Bt[3]}}let[Le,$e,Xe]=D[0],[Nt,_t,yt]=D[1],[$t,Ee,te]=D[2],At=Le*(_t*te-yt*Ee)-$e*(Nt*te-yt*$t)+Xe*(Nt*Ee-_t*$t);if(Math.abs(At)<1e-10)return null;let vt=[[_t*te-yt*Ee,Xe*Ee-$e*te,$e*yt-Xe*_t],[yt*$t-Nt*te,Le*te-Xe*$t,Xe*Nt-Le*yt],[Nt*Ee-_t*$t,$e*$t-Le*Ee,Le*_t-$e*Nt]].map(Bt=>Bt.map(Dt=>Dt/At)),Kn=Bt=>[0,1,2].map(Dt=>vt[Dt][0]*Bt[0]+vt[Dt][1]*Bt[1]+vt[Dt][2]*Bt[2]);return Kn(le).concat(Kn(He))}function Bi(){let A=xt("calt"),D=xt("calm");if(rt<0){A.classList.add("hidden"),D.classList.add("hidden");return}let[le,He]=Fi[rt];A.style.left=(le+1)/2*innerWidth+"px",A.style.top=(1-He)/2*innerHeight+"px",A.classList.remove("hidden"),D.classList.remove("hidden"),D.innerHTML=(se()?'<b style="color:'+J.color+'">JUGADOR '+(J.i+1)+"</b> \xB7 ":"")+"CALIBRACI\xD3N "+(rt+1)+"/5<br><span>Apunt\xE1 con el celu al c\xEDrculo como si fuera un arma y toc\xE1 MARCAR</span>",A.style.borderColor=se()?J.color:""}function kn(){rt=0,Qe=[],xt("help").classList.add("hidden"),tt=!1,Bi(),Tt()}function gr(){if(it){if(rt===0&&(Je=yi(it),St=[0,0]),Qe.push([St[0],St[1],Fi[rt][0],Fi[rt][1]]),nt.dry(),rt++,rt>=5){let A=ls(Qe);rt=-1,A?(lt=A,Ct(y==="mision"?"\u2705 Calibrado":"\u2705 Calibrado \xB7 toc\xE1 \u{1F52B} MISI\xD3N en el celu para jugar")):(lt=null,Ct("No sali\xF3, toc\xE1 CALIBRAR de nuevo"))}Bi(),Tt()}}let R=Q(-3.5,3.5),j=0,ee=R,oe={};function re(A,D){let le=Ft[A],He=0,Le=-L[A].h,$e=le.mv,Xe=0,Nt=0,_t=5e-4;for(;He<D&&Nt<3;){let yt=Math.hypot($e,Xe);$e+=-le.k*yt*$e*_t,Xe+=(-os-le.k*yt*Xe)*_t,He+=$e*_t,Le+=Xe*_t,Nt+=_t}return Le}for(let A in Ft){let D=Ft[A].zero;if(!D){oe[A]=0;continue}let le=-.02,He=.02;for(let Le=0;Le<40;Le++){let $e=(le+He)/2,Xe=Ft[A],Nt=0,_t=-L[A].h,yt=Xe.mv*Math.cos($e),$t=Xe.mv*Math.sin($e),Ee=0,te=5e-4;for(;Nt<D&&Ee<3;){let At=Math.hypot(yt,$t);yt+=-Xe.k*At*yt*te,$t+=(-os-Xe.k*At*$t)*te,Nt+=yt*te,_t+=$t*te,Ee+=te}_t>0?He=$e:le=$e}oe[A]=(le+He)/2}let Ve=[],Ke=new da,st=new I;function ct(A){let D=Ft[A],le=new An().setFromEuler(ye),He=new I(1,0,0).applyQuaternion(le),Le=new I(0,1,0).applyQuaternion(le),$e=_.getWorldPosition(new I).addScaledVector(Le,-L[A].h);for(let Xe=0;Xe<D.pellets;Xe++){let Nt=D.pellets>1?D.spread:D.moa*291e-6/2.3,_t=Math.sqrt(-2*Math.log(Math.random()||1e-9))*Nt,yt=Math.random()*6.283,$t=Oe.clone().addScaledVector(Le,oe[A]+Math.sin(yt)*_t).addScaledVector(He,Math.cos(yt)*_t).normalize();Ve.push({p:$e.clone(),v:$t.multiplyScalar(D.mv*Q(.99,1.01)),w:A,t:0,first:Xe===0,dist:0,owner:J})}}function gt(A){for(let D of Ve){if(D.dead)continue;let le=Ft[D.w],He=A;for(;He>0&&!D.dead;){let Le=Math.min(.0025,He);He-=Le;let $e=new I(D.v.x-ee,D.v.y,D.v.z),Xe=$e.length();D.v.x+=-le.k*Xe*$e.x*Le,D.v.y+=(-os-le.k*Xe*$e.y)*Le,D.v.z+=-le.k*Xe*$e.z*Le,st.copy(D.v).multiplyScalar(Le);let Nt=st.length();Ke.set(D.p,st.clone().normalize()),Ke.far=Nt;let _t=Ke.intersectObjects(u.hittables,!1),yt=_t.find($t=>$t.object.visible&&!($t.object.userData.t&&$t.object.userData.t.dead));if(yt){D.dead=!0,ge(D.owner||$[0]),x(yt,D);break}D.p.add(st),D.t+=Le,D.dist+=Nt,(D.t>2.5||D.p.y<-2)&&(D.dead=!0)}}for(let D=Ve.length-1;D>=0;D--)Ve[D].dead&&Ve.splice(D,1)}function x(A,D){let le=A.object,He=le.userData.kind,Le=le.userData.t,$e=A.point,Xe=_.position.distanceTo($e),Nt=D.t;if(window.__hits&&window.__hits.push([He,+$e.x.toFixed(3),+$e.y.toFixed(3),+$e.z.toFixed(3)]),le.userData.onHit){le.userData.onHit(A,D,Gx[D.w]||1)&&D.first&&u.onHitCount&&u.onHitCount();return}let _t=Math.round(Xe)+" m \xB7 "+Math.round(Nt*1e3)+" ms \xB7 "+Math.round(D.v.length())+" m/s",yt=(Ee,te,At)=>{at.hits++,at.score+=Ee,cn(),D.first&&Gn(te+" \xB7 +"+Ee+" \xB7 "+_t,At||"#8dff9a")};if(He==="paper"){let Ee=Le.zone(A.uv.x,A.uv.y),te=Le.tex.userData.g,At=Le.tex.userData.c.width,vt=Le.tex.userData.c.height,Kn=A.uv.x*At,Bt=(1-A.uv.y)*vt,Dt=(D.w==="escopeta"?.0095:D.w==="pistola"?.009:D.w==="rifle"?.0056:.0078)/(Le.ring?.55:.6)*At/2;te.fillStyle="rgba(250,245,235,.5)",te.beginPath(),te.arc(Kn,Bt,Dt*1.8,0,6.3),te.fill(),te.fillStyle="#0b0805",te.beginPath(),te.arc(Kn,Bt,Dt,0,6.3),te.fill(),Le.tex.needsUpdate=!0,Le.wv+=.8,Fe($e,new Ue({color:13281146}),2,.5,.5),Le.holes.push([A.uv.x,A.uv.y]),Ee>0?yt(Ee,Le.ring?"\u{1F3AF} "+Ee+" puntos":Ee===5?"\u{1F3AF} Zona A":Ee===3?"Zona C":"Zona D",Ee>=5?"#8dff9a":"#ffd25a"):D.first&&(Gn("Cart\xF3n (fuera de zona) \xB7 "+_t,"#ff9a8a"),cn()),D.first&&ve(Le,Le.face.getWorldPosition(new I));return}if(He==="steel"){let Ee=Le.pl.worldToLocal($e.clone()),te=Le.tex.userData.g,At=.5+Ee.x/(2*Le.r),vt=.5+Ee.z/(2*Le.r);te.fillStyle="rgba(95,95,98,.9)",te.beginPath(),te.arc(At*256,vt*256,Q(7,11),0,6.3),te.fill();for(let Bt=0;Bt<10;Bt++){let Dt=Q(0,6.28),pn=Q(8,22);te.fillRect(At*256+Math.cos(Dt)*pn,vt*256+Math.sin(Dt)*pn,2,2)}Le.tex.needsUpdate=!0,Ce($e,26,4),Re($e,.4,.7,new I(0,.1,.4),11579568,.4),setTimeout(()=>nt.ding(Xe,$e.x),Xe/343*1e3);let Kn=Ft[D.w].mv>600?1.6:1;if(Le.kind==="gong")Le.av+=1.1*Kn,yt(Math.round(Le.d/10),"\u{1F514} "+Le.name),ve(Le,$e);else if(Le.kind==="plate"){if(!Le.down){Le.down=!0,Le.av=-6;let Bt=u.rack;if(Bt.running||(Bt.running=!0,Bt.t0=performance.now()-Nt*1e3),Bt.done++,yt(1,"\u{1F37D} Plato "+Bt.done+"/6"),Bt.done>=6){let Dt=(performance.now()-Bt.t0)/1e3;Bt.running=!1,setTimeout(()=>Ct("\u23F1 Rack completo: "+Dt.toFixed(2)+" s"),400),setTimeout(()=>{for(let pn of Bt.plates)pn.down=!1;Bt.done=0},3500)}}}else Le.kind==="paddle"?(Le.side*=-1,yt(1,"\u2194 \xC1rbol de duelo")):Le.kind==="popper"&&(!Le.down&&Ee.y>.45?(Le.down=!0,Le.t=4,Le.av=-5,yt(2,"\u2B07 Popper volteado")):yt(0,Le.down?"Popper":"Popper (pegale arriba para voltearlo)","#ffd25a"));return}if(He==="bottle"||He==="can"){if(Le.dead)return;if(Le.dead=4,He==="bottle"){le.visible=!1;for(let Ee=0;Ee<26;Ee++){let te=new he(new aa(Q(.006,.02)),le.material);te.position.copy($e),m.add(te),Se.push({o:te,kind:"chip",life:Q(1.2,2.5),max:2,v:new I(Q(-1.5,1.5),Q(.5,2.5),Q(-2,.5)).multiplyScalar(1.4),spin:new I(Q(-20,20),Q(-20,20),Q(-20,20))})}nt.glass($e.x)}else Le.v.set(Q(-1,1),Q(2,4),-Q(2,5)),Le.av.set(Q(-15,15),Q(-15,15),Q(-15,15)),nt.can($e.x);yt(2,He==="bottle"?"\u{1F37E} Botella":"\u{1F96B} Lata");return}if(He==="clay"){let Ee=le.userData.c;if(!Ee||Ee.dead)return;Ee.dead=!0,le.visible=!1,Fe(le.position,u.clayM,16,3.2,.8),Re(le.position,.9,1.2,new I(ee*.3,.2,0),16751200,.5),nt.clay(),yt(5,"\u{1F4A5} Plato roto");return}He==="dirt"||He==="grass"||He==="berm"?(Re($e,.9,1.6,new I(ee*.25,.35,0),10192228,.55),Fe($e,new Ue({color:7232581}),6,1.6,.8),we(A,.03)):He==="wood"?(Fe($e,new Ue({color:14268554}),5,1.4,.6),we(A,.015),Re($e,.25,.6,null,14207144,.35)):(Ce($e,10,2.5),we(A,.02),Re($e,.3,.6,null,11184810,.35),(He==="steelframe"||He==="metal")&&setTimeout(()=>nt.thunk(Xe,$e.x),Xe/343*1e3)),D.first&&y!=="mision"&&(cn(),Gn("Fallaste \xB7 impacto a "+Math.round(Xe)+" m","#ff9a8a"))}let S={p:0,vp:0,y:0,vy:0,z:0,vz:0,r:0,vr:0,slide:0,rack:0},G=["#3fb8ff","#ff9f1a"];function H(A){Object.assign(A,{cur:ue,adsHeld:tt,adsK:je,trigger:Ae,lastShot:ft,stats:at,conn:Ze,S:Be,RES:Ie,rec:S,ndc:ae,ndcT:z,aimDir:Oe,aimE:ye,lastO:it,ref:Je,CM:lt,lastRaw:St,calStep:rt,calPts:Qe,aimY:bt,aimP:Gt,downT:zn,breath:Mn})}function ne(A){({cur:ue,adsHeld:tt,adsK:je,trigger:Ae,lastShot:ft,stats:at,conn:Ze,S:Be,RES:Ie,rec:S,ndc:ae,ndcT:z,aimDir:Oe,aimE:ye,lastO:it,ref:Je,CM:lt,lastRaw:St,calStep:rt,calPts:Qe,aimY:bt,aimP:Gt,downT:zn,breath:Mn}=A)}let $=[{i:0,color:G[0]}];H($[0]);let J=$[0];function ge(A){A!==J&&(H(J),ne(A),J=A)}function ke(A){let D={i:A,color:G[A],cur:"pistola",adsHeld:!1,adsK:0,trigger:!1,lastShot:0,stats:{shots:0,hits:0,score:0},conn:null,S:Me(),RES:Object.assign({},$[0].RES===Ie?Ie:$[0].RES),rec:{p:0,vp:0,y:0,vy:0,z:0,vz:0,r:0,vr:0,slide:0,rack:0},ndc:{x:0,y:0},ndcT:{x:0,y:0},aimDir:new I(0,0,-1),aimE:new Ui(0,0,0,"YXZ"),lastO:null,ref:null,CM:null,lastRaw:[0,0],calStep:-1,calPts:[],aimY:0,aimP:0,downT:0,breath:1};for(let le in D.RES)D.RES[le]=y==="mision"?le==="pistola"?1/0:0:1/0;return D}let We=A=>A===J?Ze:A.conn,qe=A=>{let D=We(A);return!!(D&&D.open)},se=()=>$.length>1&&qe($[1]),pt=G.map((A,D)=>{let le=document.createElement("div");return le.className="ret hidden",le.innerHTML='<svg width="64" height="64" viewBox="-32 -32 64 64"><circle r="17" fill="none" stroke="'+A+'" stroke-width="3.5"/><circle r="2.6" fill="'+A+'"/><path d="M0-30V-21M0 30V21M-30 0H-21M30 0H21" stroke="'+A+'" stroke-width="3.5"/></svg><b style="color:'+A+'">J'+(D+1)+"</b><i></i>",document.body.appendChild(le),le});{let A=document.createElement("style");A.textContent=".ret{position:fixed;left:0;top:0;width:64px;height:64px;margin:-32px 0 0 -32px;z-index:5;pointer-events:none;filter:drop-shadow(0 0 3px #000)}.ret b{position:absolute;left:44px;top:-6px;font:900 15px system-ui}.ret i{position:absolute;left:-20px;right:-20px;top:66px;text-align:center;font:800 14px system-ui;color:#fff;font-style:normal;white-space:nowrap}.ret.dim svg{opacity:.3}",document.head.appendChild(A)}function Jt(){let A=Be[ue],D=Ft[ue],le=L[ue];if(u.onShot&&u.onShot()===!1){Ae=!1;return}if(u.canFire&&!u.canFire()||A.rl>0)return;if(A.ch!==1||A.spent){nt.dry(),A.dryT=performance.now(),cn();return}A.ch=0,ft=performance.now(),at.shots++,nt.shot(ue),ct(ue),D.action==="semi"?(Vt(ue),A.mag>0?(A.mag--,A.ch=1):A.lock=!0,S.slide=1):A.spent=!0;let He=D.kick,Le=je>.5?.8:1;S.vp+=He.p*Q(.85,1.15)*16*Le,S.vy+=He.y*Q(-1,1)*16,S.vz+=He.z*30,S.vr+=He.r*Q(-1,1)*30;let $e=new I;se()?$e.copy(_.position).addScaledVector(Oe,1.4).add(zt.set(J.i?.35:-.35,-.45,0).applyQuaternion(_.quaternion)):le.muz.getWorldPosition($e);let Xe=Oe.clone(),Nt=D.flash*(je>.5?.7:1);if(pe.position.copy($e).addScaledVector(Xe,Nt*.25),xe.position.copy($e).addScaledVector(Xe,Nt*.35),pe.scale.setScalar(Nt*Q(.8,1.2)),xe.scale.setScalar(Nt*1.4*Q(.8,1.2)),xe.material.rotation=Q(0,6.28),pe.visible=xe.visible=!(ue==="sniper"&&je>.85),Lt=.045,fe.position.copy($e).addScaledVector(Xe,.2),fe.intensity=60,!(ue==="sniper"&&je>.5))for(let _t=0;_t<(ue==="escopeta"?4:2);_t++)Re($e.clone().addScaledVector(Xe,.1+_t*.12),ue==="escopeta"?.35:.18,2.2,Xe.clone().multiplyScalar(Q(.4,1.2)).add(new I(ee*.2,.15,0)),14606046,.4);if(ue==="sniper"&&je>.85){let _t=xt("flash");_t.style.transition="none",_t.style.opacity=.18,_t.offsetWidth,_t.style.transition="opacity .25s",_t.style.opacity=0}Tt(),cn()}let Lt=0,zt=new I;function Vt(A){se()||setTimeout(()=>T(A,L[A]),25)}function Rt(){let A=Be[ue],D=Ft[ue];if(!(A.rl>0)){if(D.action==="pump"||D.action==="bolt"){if(!A.spent&&A.ch===1)return;if(nt.rack(ue),S.rack=1,A.spent&&(A.spent=!1,!se())){let le=ue;setTimeout(()=>T(le,L[le]),D.action==="bolt"?160:110)}A.mag>0&&(A.mag--,A.ch=1)}else A.lock&&A.mag>0&&(A.lock=!1,A.mag--,A.ch=1,nt.rack(ue),S.slide=1);Tt(),cn()}}function xn(){let A=Be[ue],D=Ft[ue];if(!(A.rl>0||A.mag>=D.cap||Ie[ue]<=0)){if(D.action==="pump"){let le=D.cap-A.mag;A.rl=le*D.rl[0]+.2,A.rlShells=le,A.rlNext=.2+D.rl[0]}else A.rl=A.lock||A.ch===0&&!A.spent?D.rl[1]:D.rl[0],nt.mag(!1);Tt(),cn()}}function Ut(A){if(Ft[A]){ue=A;for(let D in L)L[D].g.visible=D===A;xt("ammoW").textContent=Ft[A].name,S.vz+=1.5,nt.mag(!0),Hi=2.5,Tt(),cn(),Ct(Ft[A].name)}}let ai=0,It=0;function Ct(A){let D=xt("toast");D.textContent=A,D.style.opacity=1,clearTimeout(ai),ai=setTimeout(()=>{D.style.opacity=0},1600)}function Gn(A,D){let le=xt("shot");le.textContent=(se()?"J"+(J.i+1)+" \xB7 ":"")+A,le.style.color=D||"#fff",le.style.opacity=1,clearTimeout(It),It=setTimeout(()=>{le.style.opacity=0},3200)}function cn(){let A=Be[ue],D=Ft[ue];xt("ammoN").textContent=A.rl>0?"\xB7 \xB7 \xB7":A.mag+(A.ch&&!A.spent?" + 1":" + 0"),xt("ammoW").textContent=D.name+(D.auto?" \xB7 "+(A.mode==="auto"?"AUTOM\xC1TICO":"SEMI"):"");let le=at.shots?Math.round(at.hits/at.shots*100):0;xt("stats").innerHTML=se()?$.map($e=>{let Xe=$e.stats,Nt=Xe.shots?Math.round(Xe.hits/Xe.shots*100):0;return'<span style="color:'+$e.color+'">J'+($e.i+1)+"</span> "+Xe.score+" pts \xB7 "+Nt+"%"}).join("<br>"):"PUNTOS "+at.score+"<br>TIROS "+at.shots+" \xB7 IMPACTOS "+at.hits+" \xB7 "+le+"%",xt("ammo").style.display=se()?"none":"";let He=xt("need"),Le="";A.rl>0?Le="Recargando\u2026":mt()?Le=D.action==="bolt"?"\u21E6 Cerrojo: tir\xF3n seco del celu hacia vos":D.action==="pump"?"\u21E6 Bombe\xE1: tir\xF3n seco del celu hacia vos":"\u21E6 Solt\xE1 la corredera: tir\xF3n del celu":(A.mag+A.ch===0||A.lock)&&(Le=y==="mision"?"\xA1RECARG\xC1! Baj\xE1 el celu o manten\xE9 CUBRIRSE":(D.action==="semi"?"Corredera trabada atr\xE1s \xB7 ":"Sin munici\xF3n \xB7 ")+"apunt\xE1 al piso para recargar"),He.textContent=Le,He.classList.toggle("hidden",!Le||se())}let li=[],Hi=3;function Xu(){let A=new he(u.clayG,u.clayM);A.castShadow=!0,A.position.set(0,1.1,-17),m.add(A);let D=Q(-.45,.45),le=Q(24,28),He=Q(.22,.36),Le={m:A,v:new I(Math.sin(D)*le*Math.cos(He),Math.sin(He)*le,-Math.cos(D)*le*Math.cos(He)),dead:!1};A.userData={kind:"clay",c:Le},u.hittables.push(A),li.push(Le),nt.trap(),Ct("\xA1PULL!")}function va(A){if(A.t==="o")vi(A);else if(A.t==="cal")kn();else if(A.t==="fire"){if(rt>=0){A.v&&gr(),Ae=!1;return}Ae=!!A.v,Ae&&Jt()}else if(A.t==="ads")tt=!!A.v;else if(A.t==="rack")Rt();else if(A.t==="reload")xn();else if(A.t==="w")y!=="mision"&&Ut(A.w);else if(A.t==="modo")Ea(A.m==="mision"?"mision":"poligono");else if(A.t==="mode"){let D=Be[ue];Ft[ue].auto&&(D.mode=D.mode==="auto"?"semi":"auto",nt.dry(),Ct(D.mode==="auto"?"Modo AUTOM\xC1TICO":"Modo SEMIAUTOM\xC1TICO"),Tt(),cn())}}let xc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",cs=null;function _c(){let A=Array.from({length:4},()=>xc[Math.random()*xc.length|0]).join("");cs=new Peer(Vx(A)),cs.on("open",()=>{xt("code").textContent=A,xt("qr").innerHTML="",new QRCode(xt("qr"),{text:location.origin+location.pathname+"?c="+A,width:180,height:180});{let D=xt("join2");D||(D=document.createElement("div"),D.id="join2",D.style.cssText="position:fixed;left:14px;bottom:14px;z-index:6;background:rgba(10,12,16,.78);border:2px solid #ff9f1a;border-radius:12px;padding:8px;text-align:center;font:800 12px system-ui;color:#ffd9a0;display:none",D.innerHTML='<div id="qr2" style="background:#fff;padding:5px;border-radius:6px"></div><div style="margin-top:5px">JUGADOR 2<br>escane\xE1 para sumarte</div>',document.body.appendChild(D)),xt("qr2").innerHTML="",new QRCode(xt("qr2"),{text:location.origin+location.pathname+"?c="+A,width:96,height:96})}xt("st").textContent="Escane\xE1 el QR con la c\xE1mara del celu"}),cs.on("error",D=>{D.type==="unavailable-id"?(cs.destroy(),_c()):xt("st").textContent="Error de conexi\xF3n ("+D.type+"). Recarg\xE1."}),cs.on("connection",D=>D.on("open",()=>{let le=$.find(He=>!qe(He));if(!le&&$.length<2&&(le=ke($.length),$.push(le)),!le){D.send({t:"full"}),setTimeout(()=>D.close(),500);return}if(ge(le),Ze=D,Je=null,D.send({t:"you",i:le.i,c:le.color}),D.on("data",He=>{ge(le),va(He)}),D.on("close",()=>{ge(le),Ze===D&&(Ze=null,Ae=!1,Ct("Se desconect\xF3 el JUGADOR "+(le.i+1)),cn())}),le.i>0){Ct("\xA1Entr\xF3 el JUGADOR 2!"),H(J),cn(),setTimeout(()=>{ge(le),!lt&&rt<0&&kn()},6e3),Tt();return}xr(),xt("help").classList.remove("hidden"),setTimeout(()=>{xt("help").classList.add("hidden"),ge(le),!lt&&rt<0&&kn()},9e3),Tt()}))}typeof Peer!="undefined"?_c():xt("st").textContent="No carg\xF3 la conexi\xF3n. Recarg\xE1.";function xr(){if(!Ye){Ye=!0,Et(),xt("lobby").classList.add("hidden");for(let A of["stats","ammo","wind"])xt(A).classList.remove("hidden");Ut("pistola")}}addEventListener("mousemove",A=>{ge($[0]),!Ze&&(z.x=A.clientX/innerWidth*2-1,z.y=-(A.clientY/innerHeight*2-1))}),addEventListener("mousedown",A=>{ge($[0]),!Ze&&(xr(),A.button===2?tt=!0:(Ae=!0,Jt()))}),addEventListener("mouseup",A=>{ge($[0]),!Ze&&(A.button===2?tt=!1:Ae=!1)}),addEventListener("contextmenu",A=>A.preventDefault()),addEventListener("keydown",A=>{if(ge($[0]),A.key==="m"||A.key==="M"){xr(),Ea(y==="mision"?"poligono":"mision");return}if(Ze&&!/^[1-4]$/.test(A.key))return;(A.key==="r"||A.key==="R")&&xn(),A.code==="Space"&&Rt(),(A.key==="b"||A.key==="B")&&va({t:"mode"});let D={1:"pistola",2:"escopeta",3:"rifle",4:"sniper"}[A.key];D&&(xr(),Ut(D))});{let A="";for(let D=-5;D<=5;D++)D&&(A+='<circle cx="'+D*24+'" cy="0" r="2.4" fill="#000"/>',D>0,A+='<circle cx="0" cy="'+D*24+'" r="2.4" fill="#000"/>');xt("mils").innerHTML=A+'<line x1="-170" y1="0" x2="-6" y2="0" stroke="#000" stroke-width="1.3"/><line x1="6" y1="0" x2="170" y2="0" stroke="#000" stroke-width="1.3"/><line x1="0" y1="-170" x2="0" y2="-6" stroke="#000" stroke-width="1.3"/><line x1="0" y1="6" x2="0" y2="170" stroke="#000" stroke-width="1.3"/><circle cx="0" cy="0" r="1.6" fill="#c00"/>'}let qu={smoke:Re,sparkBurst:Ce,debris:Fe,decal:we,glow:de},Ma={camera:_,toast:Ct,S:Be,WEAP:Ft,RES:Ie,giveWeapon(A,D){if(A==="pistola"){Ie.pistola=1/0,Ie.rifle=Ie.escopeta=Ie.sniper=0;for(let le in Be)Object.assign(Be[le],{mag:Ft[le].cap,ch:1,spent:!1,lock:!1,rl:0})}else Ie[A]=Math.max(0,D-Ft[A].cap-1),Object.assign(Be[A],{mag:Ft[A].cap,ch:1,spent:!1,lock:!1,rl:0}),Ft[A].auto&&(Be[A].mode="auto");Ut(A)},reloading:()=>Be[ue].rl>0,coverReload(){let A=Be[ue];A.rl<=0&&A.mag<Ft[ue].cap&&Ie[ue]>0&&xn()},curPlayer:()=>J.i,duo:se,giveAll(A,D){let le=J;for(let He of $)(He.i===0||qe(He))&&(ge(He),Ma.giveWeapon(A,D));ge(le)},hurtPhone(A){for(let D of $)qe(D)&&(A==null||A===D.i)&&We(D).send({t:"hurt"})}};function Ea(A){if(A===y){A==="mision"&&b&&b.start();return}Ve.length=0;for(let D of Ne)D.m.removeFromParent();Ne.length=0;for(let D of U)D.removeFromParent();U.length=0;for(let D of Se)D.o.removeFromParent();if(Se.length=0,A==="mision"){b||(Ct("Cargando misi\xF3n\u2026"),b=Vu({renderer:e,L:f,Q:t,audio:nt,fx:qu,api:Ma}),b.scene.traverse(D=>{if(D.material)for(let le of[].concat(D.material))le.envMapIntensity!==void 0&&(le.envMapIntensity=.45)})),m=b.scene,u=b,y="mision";for(let D of["stats","wind"])xt(D).classList.add("hidden");xt("help").classList.add("hidden"),m.add(_,pe,xe,fe,Te),b.start()}else{b&&b.stop(),m=g,u=v,y="poligono",N=C=0,_.position.set(0,1.62,.15),e.domElement.style.filter="";for(let D in Ie)Ie[D]=1/0;for(let D of["stats","wind"])xt(D).classList.remove("hidden");m.add(_,pe,xe,fe,Te),Ut("pistola")}{let D=J;for(let le of $){if(ge(le),y==="mision")Ie.pistola=1/0;else for(let He in Ie)Ie[He]=1/0;le!==D&&(ue="pistola",Be=Me()),Tt()}ge(D)}cn()}let yc=performance.now(),vc=performance.now(),Sa=16,Mc=60,Ec=performance.now(),ba=0,wa=0,zi=0,ki=0,ci=new I,Sc=new An,Ta=new An,qx=new Ui(0,0,0,"YXZ"),bc=new An,wc=new Ui,Tc=new I,Ac=new I;function Aa(A){let D=Math.min(.05,(A-Ec)/1e3)||.016;if(Ec=A,ki+=D,ba+=D,wa++,Sa=.9*Sa+.1*(A-vc||16),vc=A,Mc=1e3/Sa,ba>1.5){let Ee=(A-yc)/1e3/wa;ba=0,wa=0,yc=A,Ee>.022&&zi<5&&!n&&ki>2&&(zi++,zi===1?s=.85:zi===2?(e.shadowMap.enabled=!1,m.traverse(te=>{if(te.material)for(let At of[].concat(te.material))At.needsUpdate=!0})):zi===3?(u.grassMesh&&(u.grassMesh.visible=!1),s=.7):zi===4?s=.6:s=.5,e.setPixelRatio(s),e.setSize(innerWidth,innerHeight))}ge($[0]);let le=!1,He=Ft[ue],Le=Be[ue],$e=L[ue],Xe=y==="mision",Nt=u.timeScale||1,_t=D*Nt;j-=D,j<=0&&(j=Q(6,14),R=as(R+Q(-1.5,1.5),-4.5,4.5)),ee+=(R+Math.sin(ki*.7)*.6-ee)*D*.5,Xe&&(ee=0),xt("wind").textContent="Viento "+Math.abs(ee).toFixed(1)+" m/s "+(ee>0?"\u2192":"\u2190"),H(J);let yt=se();for(let Ee of $)Ee.coverIn=Ee.adsHeld||qe(Ee)&&Ee.calStep<0&&Ee.lastRaw[1]<-.55;Xe&&(u.duo=yt,u.coverOf=$.map(Ee=>!!Ee.coverIn),u.coverIn=yt?$.every(Ee=>!qe(Ee)||Ee.coverIn):$[0].coverIn),u.update(Xe?_t:D,ki,ee);for(let Ee of $){if(Ee.i>0&&!qe(Ee)){pt[Ee.i].classList.add("hidden");continue}ge(Ee);let te=Be[ue],At=Ft[ue],vt=L[ue],Kn=Ee.i===0;if(Xe&&yt&&Ee.coverIn&&Ma.coverReload(),Xe&&ue!=="pistola"&&Ie[ue]<=0&&te.mag===0&&(te.ch===0||te.spent)&&te.rl<=0&&(Ut("pistola"),Ct("Sin balas: volv\xE9s a la pistola")),te.rl>0&&(te.rl-=D,At.action==="pump"&&(te.rlNext-=D,te.rlNext<=0&&te.mag<At.cap&&Ie[ue]>0&&(te.mag++,Ie[ue]--,te.rlNext=At.rl[0],nt.shell(),Tt(),cn()),(te.mag>=At.cap||Ie[ue]<=0)&&(te.rl=0)),te.rl<=0)){if(te.rl=0,At.action!=="pump"){let En=te.lock||te.ch===0&&!te.spent,Rn=Math.min(At.cap-te.mag,Ie[ue]);te.mag+=Rn,Ie[ue]-=Rn,nt.mag(!0),At.action==="semi"&&En&&(te.lock=!1,te.mag--,te.ch=1,setTimeout(()=>nt.rack(ue),150),S.slide=1)}Tt(),cn()}Ae&&At.auto&&te.mode==="auto"&&A-ft>At.rate*1e3&&Jt(),!Xe&&Ze&&rt<0&&St[1]<-.85?(zn+=D,zn>.35&&te.rl<=0&&(xn(),zn=-1)):St[1]>-.6&&(zn=0);let Bt=1-Math.exp(-D*30);ae.x+=(z.x-ae.x)*Bt,ae.y+=(z.y-ae.y)*Bt,je+=(((ue!=="sniper"||tt)&&rt<0?1:0)-je)*(1-Math.exp(-D*11));let Dt=!!vt.scope&&je>.85&&!yt;Kn&&(le=Dt),Dt?Mn=Math.max(0,Mn-D/7):Mn=Math.min(1,Mn+D/3);for(let[En,Rn,hi,Gi]of[["p","vp",140,16],["y","vy",150,18],["z","vz",260,24],["r","vr",160,18]])S[Rn]+=(-hi*S[En]-Gi*S[Rn])*D,S[En]+=S[Rn]*D;S.slide*=Math.exp(-D*28),S.rack*=Math.exp(-D*6);let pn=Dt?45e-5+(1-Mn)*.0022:7e-4*(1-je*.4),Ps=Math.sin(ki*.9)*pn+Math.sin(ki*2.3)*pn*.35,Yu=Math.sin(ki*1.3+1)*pn*.8+Math.sin(ki*.45)*pn*.6,Rc=Math.tan(30*gc),Zu=Rc*_.aspect;bt=Math.atan(ae.x*Zu)+Ps+S.y*.5,Gt=Math.atan(ae.y*Rc)+Yu+S.p;let Cc=yt?0:Dt?1:.06*(1-je);if(Kn){if(fn+=(bt*Cc-fn)*(Dt?1:1-Math.exp(-D*6)),_i+=((Gt-(Dt?0:S.p*.6))*Cc-_i)*(Dt?1:1-Math.exp(-D*6)),Xe){let hi=u.cam,Gi=hi.shake;N=hi.yaw,C=hi.pitch,_.position.copy(hi.pos),Gi>0&&_.position.add(ci.set(Q(-1,1)*Gi*.04,Q(-1,1)*Gi*.04,0))}let En=Xe?u.cam.shake:0;_.rotation.set(C+_i+S.p*.15+Q(-1,1)*En*.012,-(N+fn)+Q(-1,1)*En*.012,S.r*.06+Q(-1,1)*En*.02);let Rn=Dt?60/At.ads:60;Math.abs(_.fov-Rn)>.01&&(_.fov=Rn,_.updateProjectionMatrix())}ye.set(C+Gt,-(N+bt),0,"YXZ"),Oe.set(0,0,-1).applyEuler(ye);{let En=pt[Ee.i];if(En.classList.toggle("hidden",!yt||!Ye||rt>=0),yt){ci.copy(Oe).multiplyScalar(80).add(_.position).project(_),En.style.transform="translate("+(ci.x+1)/2*innerWidth+"px,"+(1-ci.y)/2*innerHeight+"px) scale("+(1+S.p*3)+")";let Rn=Xe&&Ee.coverIn;En.classList.toggle("dim",Rn||te.rl>0),En.querySelector("i").textContent=te.rl>0?"RECARGANDO":Rn?"A CUBIERTO":te.mag+te.ch===0||te.lock?"\xA1RECARG\xC1!":te.mag+"+"+(te.ch&&!te.spent?1:0)}}if(Kn){Sc.setFromEuler(ye),Ta.copy(_.quaternion).invert().multiply(Sc);let En=Xe?u.cam.coverK:0;wc.set(S.p*1.2+vt.rlK*(.55-je*.35)-En*.9,(1-je)*vt.rot,S.r*.5+vt.rlK*(.4-je*.25)),bc.setFromEuler(wc),Tc.set(vt.hip[0],vt.hip[1],vt.hip[2]),Ac.set(vt.ads[0],vt.ads[1],vt.ads[2]).applyQuaternion(Ta),vt.rlK=(vt.rlK||0)+((te.rl>0?1:0)-(vt.rlK||0))*(1-Math.exp(-D*9)),vt.g.position.copy(Tc).lerp(Ac,je),vt.g.position.z+=S.z*.06,vt.g.position.y-=vt.rlK*(.09+je*.06)+En*.22,vt.g.quaternion.copy(Ta).multiply(bc);for(let Nn in L)L[Nn].g.visible=Nn===ue&&!Dt&&!yt;if(vt.stock)for(let Nn of vt.stock)Nn.visible=je<.6;if(vt.slide&&(vt.slide.position.z=(te.lock?1:S.slide)*vt.travel),vt.pump&&(vt.pump.position.z=Math.sin(Math.min(1,S.rack)*Math.PI)*vt.travel),vt.bolt){let Nn=Math.sin(Math.min(1,S.rack)*Math.PI);vt.bolt.position.z=Nn*vt.travel+(ue==="rifle"?S.slide*.03:0),ue==="sniper"&&(vt.bolt.rotation.z=(te.spent||Nn>.05?.9:0)*-1*0)}let Rn=je<.5&&Ye&&rt<0&&!yt;if(xt("dot").classList.toggle("hidden",!Rn),Rn){ci.copy(Oe).multiplyScalar(80).add(_.position).project(_);let Nn=xt("dot").style;Nn.left=(ci.x+1)/2*innerWidth+"px",Nn.top=(1-ci.y)/2*innerHeight+"px"}let hi=xt("red"),Gi=!!vt.redDot&&je>.75&&!yt;if(hi.classList.toggle("hidden",!Gi),Gi&&(ci.copy(Oe).multiplyScalar(80).add(_.position).project(_),hi.style.left=(ci.x+1)/2*innerWidth+"px",hi.style.top=(1-ci.y)/2*innerHeight+"px"),xt("scope").classList.toggle("hidden",!Dt),xt("mils").classList.toggle("hidden",!Dt),Dt){let Nn=xt("scope").style;Nn.setProperty("--sx",50+S.y*60+"%"),Nn.setProperty("--sy",50-S.p*80+"%")}xt("vig").style.opacity=Dt?0:.55+je*.35}}ge($[0]);{let Ee=xt("join2");Ee&&(Ee.style.display=Ye&&!se()&&rt<0?"block":"none")}Lt>0&&(Lt-=_t,Lt<=0&&(pe.visible=xe.visible=!1)),fe.intensity*=Math.exp(-_t*45),window.__noRender&&m.updateMatrixWorld(),gt(_t),!Xe&&ue==="escopeta"&&Ye&&rt<0&&(Hi-=D,Hi<=0&&(Xu(),Hi=Q(3.5,5)));for(let Ee of li)Ee.dead||(Ee.v.y-=os*D,Ee.v.x+=(ee-Ee.v.x)*.02*D,Ee.m.position.addScaledVector(Ee.v,D),Ee.m.rotation.y+=D*30,Ee.m.position.y<0&&(Ee.dead=!0,Ee.m.visible=!1));for(let Ee=li.length-1;Ee>=0;Ee--)if(li[Ee].dead&&!li[Ee].m.visible){let te=u.hittables.indexOf(li[Ee].m);te>=0&&u.hittables.splice(te,1),m.remove(li[Ee].m),li.splice(Ee,1)}for(let Ee of u.breakables)Ee.dead&&(Ee.dead-=D,Ee.kind==="can"&&Ee.dead>0&&(Ee.v.y-=os*D,Ee.m.position.addScaledVector(Ee.v,D),Ee.m.rotation.x+=Ee.av.x*D,Ee.m.rotation.z+=Ee.av.z*D,Ee.m.position.y<.06&&(Ee.m.position.y=.06,Ee.v.multiplyScalar(.3),Ee.v.y=Math.abs(Ee.v.y)*.4)),Ee.dead<=0&&(Ee.dead=0,Ee.m.visible=!0,Ee.m.position.copy(Ee.home),Ee.m.rotation.set(0,0,0)));{let Ee=_t;for(let te of Se){if(te.life-=Ee,te.kind==="smoke"){let At=1-te.life/te.max;te.o.position.addScaledVector(te.v,Ee),te.v.multiplyScalar(1-Ee*.8),te.o.scale.setScalar(te.size*(.3+At*1.8)),te.o.material.opacity=Math.max(0,te.op*(1-At)*(At<.1?At*10:1))}else{te.v.y-=os*Ee,te.o.position.addScaledVector(te.v,Ee),te.o.rotation.x+=te.spin.x*Ee,te.o.rotation.y+=te.spin.y*Ee;let At=M(te.o.position.x,te.o.position.z);te.o.position.y<At+.005&&(te.o.position.y=At+.005,te.v.multiplyScalar(.3),te.v.y=Math.abs(te.v.y)*.25,te.spin.multiplyScalar(.5))}te.life<=0&&te.o.removeFromParent()}for(let te=Se.length-1;te>=0;te--)Se[te].life<=0&&Se.splice(te,1);for(let te=0;te<P;te++)Z[te]>0&&(Z[te]-=Ee,W[te*3+1]-=os*Ee,B[te*3]+=W[te*3]*Ee,B[te*3+1]+=W[te*3+1]*Ee,B[te*3+2]+=W[te*3+2]*Ee,Z[te]<=0&&(B[te*3+1]=-999));k.attributes.position.needsUpdate=!0;for(let te of Ne){if(te.rest)continue;te.v.y-=os*Ee,te.m.position.addScaledVector(te.v,Ee),te.m.rotation.x+=te.spin.x*Ee,te.m.rotation.y+=te.spin.y*Ee,te.m.rotation.z+=te.spin.z*Ee;let At=M(te.m.position.x,te.m.position.z)+.005;te.m.position.y<At&&te.v.y<0&&(te.m.position.y=At,te.b<3&&(nt.brass(te.kind),te.b++),te.v.y=-te.v.y*.35,te.v.x*=.55,te.v.z*=.55,te.spin.multiplyScalar(.45),Math.abs(te.v.y)<.25&&(te.rest=!0,te.m.rotation.set(Math.PI/2,Q(0,6.28),0,"YXZ")))}}if(window.__noRender){requestAnimationFrame(Aa);return}e.setScissorTest(!1),e.setViewport(0,0,innerWidth,innerHeight),e.render(m,_);let $t=xt("spotf");if(ce&&A<ce.until&&!le&&zi<2&&!Xe&&!se()){let Ee=Math.round(innerWidth*.27),te=Math.round(Ee*.75);$t.style.width=Ee+6+"px",$t.style.height=te+6+"px",$t.classList.remove("hidden"),L[ue].g.visible=!1,e.setScissorTest(!0),e.setScissor(21,21,Ee,te),e.setViewport(21,21,Ee,te),Y.aspect=Ee/te,Y.updateProjectionMatrix(),e.render(m,Y),e.setScissorTest(!1),L[ue].g.visible=!0}else $t.classList.add("hidden");requestAnimationFrame(Aa)}i("Escane\xE1 el QR con la c\xE1mara del celu"),cs&&cs.open&&(xt("st").textContent="Escane\xE1 el QR con la c\xE1mara del celu"),requestAnimationFrame(Aa),window.__tiro={PL:$,switchMode:Ea,get MIS(){return b},get MODE(){return y},RES:Ie,get fps(){return Mc},ndc:ae,renderer:e,scene:m,onData:va,setWeapon:Ut,fire:Jt,rack:Rt,reload:xn,get stats(){return at},camera:_,S:Be,ndcT:z,startCal:kn,get calStep(){return rt},get CM(){return lt},get cur(){return ue},begin:xr,setAds:A=>{tt=A},setTrig:A=>{Ae=A,A&&Jt()},W:u,theta:oe,get Q(){return t},get tuned(){return zi}}}Xx();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
