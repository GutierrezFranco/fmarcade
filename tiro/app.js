(()=>{var $l="160";var Uu=0,_c=1,Nu=2;var ca=1,Ou=2,Si=3,Vi=0,En=1,xn=2;var zi=0,$s=1,Nn=2,yc=3,vc=4,Fu=5,us=100,Bu=101,Hu=102,Mc=103,Ec=104,zu=200,ku=201,Gu=202,Vu=203,il=204,sl=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,Ju=211,$u=212,Ku=213,ju=214,Qu=0,ed=1,td=2,Po=3,nd=4,id=5,sd=6,rd=7,tu=0,od=1,ad=2,ki=0,ld=1,cd=2,hd=3,Kl=4,ud=5,dd=6;var nu=300,Qs=301,er=302,Cr=303,rl=304,ha=306,Wi=1e3,Un=1001,ol=1002,mn=1003,Sc=1004;var Ma=1005;var pn=1006,fd=1007;var tr=1008;var Gi=1009,pd=1010,md=1011,jl=1012,iu=1013,Hi=1014,zn=1015,ui=1016,su=1017,ru=1018,ps=1020,gd=1021,jn=1023,xd=1024,_d=1025,ms=1026,nr=1027,yd=1028,ou=1029,vd=1030,au=1031,lu=1033,Ea=33776,Sa=33777,ba=33778,wa=33779,bc=35840,wc=35841,Tc=35842,Ac=35843,cu=36196,Rc=37492,Cc=37496,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Uc=37812,Nc=37813,Oc=37814,Fc=37815,Bc=37816,Hc=37817,zc=37818,kc=37819,Gc=37820,Vc=37821,Ta=36492,Wc=36494,Xc=36495,Md=36283,qc=36284,Yc=36285,Zc=36286;var Io=2300,Lo=2301,Aa=2302,Jc=2400,$c=2401,Kc=2402;var hu=3e3,gs=3001,Ed=3200,Sd=3201,uu=0,bd=1,Hn="",Kt="srgb",Qn="srgb-linear",Ql="display-p3",ua="display-p3-linear",Do="linear",Xt="srgb",Uo="rec709",No="p3";var Ts=7680;var jc=519,wd=512,Td=513,Ad=514,du=515,Rd=516,Cd=517,Pd=518,Id=519,al=35044;var Qc="300 es",ll=1035,Ti=2e3,Oo=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Er=Math.PI/180,Pr=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function ec(i,e){return(i%e+e)%e}function Ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function Sr(i,e,t){return(1-t)*i+t*e}function Ud(i,e,t,n){return Sr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(ec(i,e*2)-e)}function Od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hd(i,e){return i+Math.random()*(e-i)}function zd(i){return i*(.5-Math.random())}function kd(i){i!==void 0&&(eh=i);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*Er}function Vd(i){return i*Pr}function cl(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ss={DEG2RAD:Er,RAD2DEG:Pr,generateUUID:hi,clamp:an,euclideanModulo:ec,mapLinear:Ld,inverseLerp:Dd,lerp:Sr,damp:Ud,pingpong:Nd,smoothstep:Od,smootherstep:Fd,randInt:Bd,randFloat:Hd,randFloatSpread:zd,seededRandom:kd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:cl,ceilPowerOfTwo:Wd,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:Xd,normalize:Bt,denormalize:ci},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],d=s[6],v=s[1],y=s[4],b=s[7],U=s[2],R=s[5],L=s[8];return r[0]=a*_+o*v+l*U,r[3]=a*p+o*y+l*R,r[6]=a*d+o*b+l*L,r[1]=c*_+h*v+u*U,r[4]=c*p+h*y+u*R,r[7]=c*d+h*b+u*L,r[2]=f*_+m*v+g*U,r[5]=f*p+m*y+g*R,r[8]=f*d+m*b+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Mt;function fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Ir("canvas");return i.style.display="block",i}var th={};function br(i){i in th||(th[i]=!0,console.warn(i))}var nh=new Mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ih=new Mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$r={[Qn]:{transfer:Do,primaries:Uo,toReference:i=>i,fromReference:i=>i},[Kt]:{transfer:Xt,primaries:Uo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ua]:{transfer:Do,primaries:No,toReference:i=>i.applyMatrix3(ih),fromReference:i=>i.applyMatrix3(nh)},[Ql]:{transfer:Xt,primaries:No,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ih),fromReference:i=>i.applyMatrix3(nh).convertLinearToSRGB()}},Yd=new Set([Qn,ua]),Ht={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=$r[e].toReference,s=$r[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return $r[i].primaries},getTransfer:function(i){return i===Hn?Do:$r[i].transfer}};function Ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Ir("canvas")),As.width=e.width,As.height=e.height;let n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ks(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=hi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,Sn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=pn,a=tr,o=jn,l=Gi,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=hi(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gs?Kt:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Kt?gs:hu}set encoding(e){br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gs?Kt:Hn}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=nu;Sn.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(m+1)/2,U=(d+1)/2,R=(h+f)/4,L=(u+_)/4,F=(g+p)/4;return y>b&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=L/n):b>U?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=F/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=L/r,s=F/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===gs?Kt:Hn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ul=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==m||h!==g){let p=1-o,d=l*f+c*m+h*g+u*_,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let U=Math.sqrt(y),R=Math.atan2(U,d*v);p=Math.sin(p*R)/U,o=Math.sin(o*R)/U}let b=o*v;if(l=l*p+f*b,c=c*p+m*b,h=h*p+g*b,u=u*p+_*b,p===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*f,e[t+1]=l*g+h*f+c*u-o*m,e[t+2]=c*g+h*m+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new I,sh=new bn,Ri=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),Rs.subVectors(e.a,dr),Cs.subVectors(e.b,dr),Ps.subVectors(e.c,dr),Ui.subVectors(Cs,Rs),Ni.subVectors(Ps,Cs),os.subVectors(Rs,Ps);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-os.z,os.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,os.z,0,-os.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-os.y,os.x,0];return!La(t,Rs,Cs,Ps,jr)||(t=[1,0,0,0,1,0,0,0,1],!La(t,Rs,Cs,Ps,jr))?!1:(Qr.crossVectors(Ui,Ni),t=[Qr.x,Qr.y,Qr.z],La(t,Rs,Cs,Ps,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,Kr=new Ri,Rs=new I,Cs=new I,Ps=new I,Ui=new I,Ni=new I,os=new I,dr=new I,jr=new I,Qr=new I,as=new I;function La(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $d=new Ri,fr=new I,Da=new I,Ci=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Da)),this.expandByPoint(fr.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new I,Ua=new I,eo=new I,Oi=new I,Na=new I,to=new I,Oa=new I,ir=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Ua);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=Oi.dot(this.direction),l=-Oi.dot(eo),c=Oi.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(eo,f),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Na.subVectors(t,e),to.subVectors(n,e),Oa.crossVectors(Na,to);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot(to.crossVectors(Oi,to));if(l<0)return null;let c=o*this.direction.dot(Na.cross(Oi));if(c<0||l+c>a)return null;let h=-o*Oi.dot(Oa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,_,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,jd)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),no.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=no.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=no.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=no.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],v=n[3],y=n[7],b=n[11],U=n[15],R=s[0],L=s[4],F=s[8],E=s[12],w=s[1],V=s[5],$=s[9],ue=s[13],N=s[2],X=s[6],q=s[10],pe=s[14],ge=s[3],de=s[7],ve=s[11],Te=s[15];return r[0]=a*R+o*w+l*N+c*ge,r[4]=a*L+o*V+l*X+c*de,r[8]=a*F+o*$+l*q+c*ve,r[12]=a*E+o*ue+l*pe+c*Te,r[1]=h*R+u*w+f*N+m*ge,r[5]=h*L+u*V+f*X+m*de,r[9]=h*F+u*$+f*q+m*ve,r[13]=h*E+u*ue+f*pe+m*Te,r[2]=g*R+_*w+p*N+d*ge,r[6]=g*L+_*V+p*X+d*de,r[10]=g*F+_*$+p*q+d*ve,r[14]=g*E+_*ue+p*pe+d*Te,r[3]=v*R+y*w+b*N+U*ge,r[7]=v*L+y*V+b*X+U*de,r[11]=v*F+y*$+b*q+U*ve,r[15]=v*E+y*ue+b*pe+U*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*m-n*l*m)+_*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+p*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],v=u*p*c-_*f*c+_*l*m-o*p*m-u*l*d+o*f*d,y=g*f*c-h*p*c-g*l*m+a*p*m+h*l*d-a*f*d,b=h*_*c-g*u*c+g*o*m-a*_*m-h*o*d+a*u*d,U=g*u*l-h*_*l-g*o*f+a*_*f+h*o*p-a*u*p,R=t*v+n*y+s*b+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=v*L,e[1]=(_*f*r-u*p*r-_*s*m+n*p*m+u*s*d-n*f*d)*L,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*d+n*l*d)*L,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*m-n*l*m)*L,e[4]=y*L,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*d+t*f*d)*L,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*d-t*l*d)*L,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*L,e[8]=b*L,e[9]=(g*u*r-h*_*r-g*n*m+t*_*m+h*n*d-t*u*d)*L,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*L,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*L,e[12]=U*L,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*p+t*u*p)*L,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*p-t*o*p)*L,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,_=a*h,p=a*u,d=o*u,v=l*c,y=l*h,b=l*u,U=n.x,R=n.y,L=n.z;return s[0]=(1-(_+d))*U,s[1]=(m+b)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(f+d))*R,s[6]=(p+v)*R,s[7]=0,s[8]=(g+y)*L,s[9]=(p-v)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,h=1/a,u=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ti){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===Ti)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Oo)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ti){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,_;if(o===Ti)g=(a+r)*u,_=-2*u;else if(o===Oo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new I,$n=new Ut,Kd=new I(0,0,0),jd=new I(1,1,1),Fi=new I,no=new I,Ln=new I,rh=new Ut,oh=new bn,qi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qd=0,ah=new I,Ls=new bn,yi=new Ut,io=new I,pr=new I,ef=new I,tf=new bn,lh=new I(1,0,0),ch=new I(0,1,0),hh=new I(0,0,1),nf={type:"added"},sf={type:"removed"},Dt=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new qi,n=new bn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Mt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(pr,io,this.up):yi.lookAt(io,pr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(yi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new I(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new I,vi=new I,Fa=new I,Mi=new I,Ds=new I,Us=new I,uh=new I,Ba=new I,Ha=new I,za=new I,so=!1,fs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),vi.subVectors(n,t),Fa.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(vi),l=Kn.dot(Fa),c=vi.dot(vi),h=vi.dot(Fa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(e,t,n,s,r,a,o,l){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),vi.subVectors(e,t),Kn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Us.subVectors(r,n),Ba.subVectors(e,n);let l=Ds.dot(Ba),c=Us.dot(Ba);if(l<=0&&c<=0)return t.copy(n);Ha.subVectors(e,s);let h=Ds.dot(Ha),u=Us.dot(Ha);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ds,a);za.subVectors(e,r);let m=Ds.dot(za),g=Us.dot(za);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Us,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return uh.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(uh,o);let d=1/(p+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Ds,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=ec(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ka(a,r,e+1/3),this.g=ka(a,r,e),this.b=ka(a,r,e-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Ht.fromWorkingColorSpace(Mn.copy(this),e),Math.round(an(Mn.r*255,0,255))*65536+Math.round(an(Mn.g*255,0,255))*256+Math.round(an(Mn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Kt){Ht.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ro);let n=Sr(Bi.h,ro.h,t),s=Sr(Bi.s,ro.s,t),r=Sr(Bi.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ft;ft.NAMES=pu;var rf=0,di=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=$s,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wi=of();function of(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function af(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=an(i,-65504,65504),wi.floatView[0]=i;let e=wi.uint32View[0],t=e>>23&511;return wi.baseTable[t]+((e&8388607)>>wi.shiftTable[t])}function lf(i){let e=i>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[e]+(i&1023)]+wi.exponentTable[e],wi.floatView[0]}var qr={toHalfFloat:af,fromHalfFloat:lf},on=new I,oo=new Se,ln=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}};var ko=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}};var cf=0,Bn=new Ut,Ga=new Dt,Ns=new I,Dn=new Ri,mr=new Ri,fn=new I,$t=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Go:ko)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Dn.min,mr.min),Dn.expandByPoint(fn),fn.addVectors(Dn.max,mr.max),Dn.expandByPoint(fn)):(Dn.expandByPoint(mr.min),Dn.expandByPoint(mr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(e,c),fn.add(Ns)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new I,h[w]=new I;let u=new I,f=new I,m=new I,g=new Se,_=new Se,p=new Se,d=new I,v=new I;function y(w,V,$){u.fromArray(s,w*3),f.fromArray(s,V*3),m.fromArray(s,$*3),g.fromArray(a,w*2),_.fromArray(a,V*2),p.fromArray(a,$*2),f.sub(u),m.sub(u),_.sub(g),p.sub(g);let ue=1/(_.x*p.y-p.x*_.y);isFinite(ue)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ue),v.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(ue),c[w].add(d),c[V].add(d),c[$].add(d),h[w].add(v),h[V].add(v),h[$].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,V=b.length;w<V;++w){let $=b[w],ue=$.start,N=$.count;for(let X=ue,q=ue+N;X<q;X+=3)y(n[X+0],n[X+1],n[X+2])}let U=new I,R=new I,L=new I,F=new I;function E(w){L.fromArray(r,w*3),F.copy(L);let V=c[w];U.copy(V),U.sub(L.multiplyScalar(L.dot(V))).normalize(),R.crossVectors(F,V);let ue=R.dot(h[w])<0?-1:1;l[w*4]=U.x,l[w*4+1]=U.y,l[w*4+2]=U.z,l[w*4+3]=ue}for(let w=0,V=b.length;w<V;++w){let $=b[w],ue=$.start,N=$.count;for(let X=ue,q=ue+N;X<q;X+=3)E(n[X+0]),E(n[X+1]),E(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new Ut,ls=new ir,ao=new Ci,fh=new I,Os=new I,Fs=new I,Bs=new I,Va=new I,lo=new I,co=new Se,ho=new Se,uo=new Se,ph=new I,mh=new I,gh=new I,fo=new I,po=new I,ce=class extends Dt{constructor(e=new $t,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Va.fromBufferAttribute(u,e),a?lo.addScaledVector(Va,h):lo.addScaledVector(Va.sub(t),h))}t.add(lo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(ao.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ao,fh)===null||ls.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(dh.copy(r).invert(),ls.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,U=y;b<U;b+=3){let R=o.getX(b),L=o.getX(b+1),F=o.getX(b+2);s=mo(this,d,e,n,c,h,u,R,L,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let v=o.getX(p),y=o.getX(p+1),b=o.getX(p+2);s=mo(this,a,e,n,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=v,U=y;b<U;b+=3){let R=b,L=b+1,F=b+2;s=mo(this,d,e,n,c,h,u,R,L,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let v=p,y=p+1,b=p+2;s=mo(this,a,e,n,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function hf(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vi,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Os),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Bs);let h=hf(i,e,t,n,Os,Fs,Bs,fo);if(h){s&&(co.fromBufferAttribute(s,o),ho.fromBufferAttribute(s,l),uo.fromBufferAttribute(s,c),h.uv=fs.getInterpolation(fo,Os,Fs,Bs,co,ho,uo,new Se)),r&&(co.fromBufferAttribute(r,o),ho.fromBufferAttribute(r,l),uo.fromBufferAttribute(r,c),h.uv1=fs.getInterpolation(fo,Os,Fs,Bs,co,ho,uo,new Se),h.uv2=h.uv1),a&&(ph.fromBufferAttribute(a,o),mh.fromBufferAttribute(a,l),gh.fromBufferAttribute(a,c),h.normal=fs.getInterpolation(fo,Os,Fs,Bs,ph,mh,gh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};fs.getNormal(Os,Fs,Bs,u.normal),h.face=u}return h}var Je=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function g(_,p,d,v,y,b,U,R,L,F,E){let w=b/L,V=U/F,$=b/2,ue=U/2,N=R/2,X=L+1,q=F+1,pe=0,ge=0,de=new I;for(let ve=0;ve<q;ve++){let Te=ve*V-ue;for(let k=0;k<X;k++){let C=k*w-$;de[_]=C*v,de[p]=Te*y,de[d]=N,c.push(de.x,de.y,de.z),de[_]=0,de[p]=0,de[d]=R>0?1:-1,h.push(de.x,de.y,de.z),u.push(k/L),u.push(1-ve/F),pe+=1}}for(let ve=0;ve<F;ve++)for(let Te=0;Te<L;Te++){let k=f+Te+X*ve,C=f+Te+X*(ve+1),B=f+(Te+1)+X*(ve+1),W=f+(Te+1)+X*ve;l.push(k,C,W),l.push(C,B,W),ge+=6}o.addGroup(m,ge,E),m+=ge,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function uf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ht.workingColorSpace}var tc={clone:sr,merge:Tn},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vo=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=class extends Vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,zs=1,dl=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Hs,zs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Hs,zs,e,t);r.layers=this.layers,this.add(r);let a=new gn(Hs,zs,e,t);a.layers=this.layers,this.add(a);let o=new gn(Hs,zs,e,t);o.layers=this.layers,this.add(o);let l=new gn(Hs,zs,e,t);l.layers=this.layers,this.add(l);let c=new gn(Hs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wo=class extends Sn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gs?Kt:Hn),this.texture=new Wo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:zi});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===tr&&(t.minFilter=pn),new dl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wa=new I,pf=new I,mf=new Mt,bi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wa.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Ci,go=new I,Dr=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],v=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,p-m,b-d).normalize(),n[1].setComponents(l+r,f+c,p+m,b+d).normalize(),n[2].setComponents(l+a,f+h,p+g,b+v).normalize(),n[3].setComponents(l-a,f-h,p-g,b-v).normalize(),n[4].setComponents(l-o,f-u,p-_,b-y).normalize(),t===Ti)n[5].setComponents(l+o,f+u,p+_,b+y).normalize();else if(t===Oo)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gf(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let d=g[_];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var jt=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let v=d*f-a;for(let y=0;y<c;y++){let b=y*u-r;g.push(b,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+c*d,b=v+c*(d+1),U=v+1+c*(d+1),R=v+1+c*d;m.push(y,b,R),m.push(b,U,R)}this.setIndex(m),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`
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
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:xf,alphahash_pars_fragment:_f,alphamap_fragment:yf,alphamap_pars_fragment:vf,alphatest_fragment:Mf,alphatest_pars_fragment:Ef,aomap_fragment:Sf,aomap_pars_fragment:bf,batching_pars_vertex:wf,batching_vertex:Tf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:If,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Nf,color_fragment:Of,color_pars_fragment:Ff,color_pars_vertex:Bf,color_vertex:Hf,common:zf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Kf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:hp,envmap_vertex:Qf,fog_vertex:ep,fog_pars_vertex:tp,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:yp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:wp,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Lp,morphtarget_vertex:Dp,normal_fragment_begin:Up,normal_fragment_maps:Np,normal_pars_fragment:Op,normal_pars_vertex:Fp,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Vp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:em,shadowmask_pars_fragment:tm,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:ym,cube_vert:vm,cube_frag:Mm,depth_vert:Em,depth_frag:Sm,distanceRGBA_vert:bm,distanceRGBA_frag:wm,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Im,meshlambert_vert:Lm,meshlambert_frag:Dm,meshmatcap_vert:Um,meshmatcap_frag:Nm,meshnormal_vert:Om,meshnormal_frag:Fm,meshphong_vert:Bm,meshphong_frag:Hm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Gm,meshtoon_frag:Vm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Jm},We={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},li={basic:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ft(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Tn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Tn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ft(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Tn([We.points,We.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Tn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Tn([We.common,We.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Tn([We.sprite,We.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Tn([We.common,We.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Tn([We.lights,We.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};li.physical={uniforms:Tn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var xo={r:0,b:0,g:0};function $m(i,e,t,n,s,r,a){let o=new ft(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(p,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ha)?(h===void 0&&(h=new ce(new Je(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:sr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Ht.getTransfer(y.colorSpace)!==Xt,(u!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new jt(2,2),new ti({name:"BackgroundMaterial",uniforms:sr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(y.colorSpace)!==Xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,d){p.getRGB(xo,mu(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),l=d,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:g}}function Km(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(N,X,q,pe,ge){let de=!1;if(a){let ve=_(pe,q,X);c!==ve&&(c=ve,m(c.object)),de=d(N,pe,q,ge),de&&v(N,pe,q,ge)}else{let ve=X.wireframe===!0;(c.geometry!==pe.id||c.program!==q.id||c.wireframe!==ve)&&(c.geometry=pe.id,c.program=q.id,c.wireframe=ve,de=!0)}ge!==null&&t.update(ge,i.ELEMENT_ARRAY_BUFFER),(de||h)&&(h=!1,F(N,X,q,pe),ge!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ge).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(N){return n.isWebGL2?i.bindVertexArray(N):r.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?i.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function _(N,X,q){let pe=q.wireframe===!0,ge=o[N.id];ge===void 0&&(ge={},o[N.id]=ge);let de=ge[X.id];de===void 0&&(de={},ge[X.id]=de);let ve=de[pe];return ve===void 0&&(ve=p(f()),de[pe]=ve),ve}function p(N){let X=[],q=[],pe=[];for(let ge=0;ge<s;ge++)X[ge]=0,q[ge]=0,pe[ge]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:q,attributeDivisors:pe,object:N,attributes:{},index:null}}function d(N,X,q,pe){let ge=c.attributes,de=X.attributes,ve=0,Te=q.getAttributes();for(let k in Te)if(Te[k].location>=0){let B=ge[k],W=de[k];if(W===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;ve++}return c.attributesNum!==ve||c.index!==pe}function v(N,X,q,pe){let ge={},de=X.attributes,ve=0,Te=q.getAttributes();for(let k in Te)if(Te[k].location>=0){let B=de[k];B===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(B=N.instanceColor));let W={};W.attribute=B,B&&B.data&&(W.data=B.data),ge[k]=W,ve++}c.attributes=ge,c.attributesNum=ve,c.index=pe}function y(){let N=c.newAttributes;for(let X=0,q=N.length;X<q;X++)N[X]=0}function b(N){U(N,0)}function U(N,X){let q=c.newAttributes,pe=c.enabledAttributes,ge=c.attributeDivisors;q[N]=1,pe[N]===0&&(i.enableVertexAttribArray(N),pe[N]=1),ge[N]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,X),ge[N]=X)}function R(){let N=c.newAttributes,X=c.enabledAttributes;for(let q=0,pe=X.length;q<pe;q++)X[q]!==N[q]&&(i.disableVertexAttribArray(q),X[q]=0)}function L(N,X,q,pe,ge,de,ve){ve===!0?i.vertexAttribIPointer(N,X,q,ge,de):i.vertexAttribPointer(N,X,q,pe,ge,de)}function F(N,X,q,pe){if(n.isWebGL2===!1&&(N.isInstancedMesh||pe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ge=pe.attributes,de=q.getAttributes(),ve=X.defaultAttributeValues;for(let Te in de){let k=de[Te];if(k.location>=0){let C=ge[Te];if(C===void 0&&(Te==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),Te==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),C!==void 0){let B=C.normalized,W=C.itemSize,J=t.get(C);if(J===void 0)continue;let ee=J.buffer,we=J.type,Ae=J.bytesPerElement,Le=n.isWebGL2===!0&&(we===i.INT||we===i.UNSIGNED_INT||C.gpuType===iu);if(C.isInterleavedBufferAttribute){let Be=C.data,D=Be.stride,Ce=C.offset;if(Be.isInstancedInterleavedBuffer){for(let me=0;me<k.locationSize;me++)U(k.location+me,Be.meshPerAttribute);N.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let me=0;me<k.locationSize;me++)b(k.location+me);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let me=0;me<k.locationSize;me++)L(k.location+me,W/k.locationSize,we,B,D*Ae,(Ce+W/k.locationSize*me)*Ae,Le)}else{if(C.isInstancedBufferAttribute){for(let Be=0;Be<k.locationSize;Be++)U(k.location+Be,C.meshPerAttribute);N.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let Be=0;Be<k.locationSize;Be++)b(k.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Be=0;Be<k.locationSize;Be++)L(k.location+Be,W/k.locationSize,we,B,W*Ae,W/k.locationSize*Be*Ae,Le)}}else if(ve!==void 0){let B=ve[Te];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(k.location,B);break;case 3:i.vertexAttrib3fv(k.location,B);break;case 4:i.vertexAttrib4fv(k.location,B);break;default:i.vertexAttrib1fv(k.location,B)}}}}R()}function E(){$();for(let N in o){let X=o[N];for(let q in X){let pe=X[q];for(let ge in pe)g(pe[ge].object),delete pe[ge];delete X[q]}delete o[N]}}function w(N){if(o[N.id]===void 0)return;let X=o[N.id];for(let q in X){let pe=X[q];for(let ge in pe)g(pe[ge].object),delete pe[ge];delete X[q]}delete o[N.id]}function V(N){for(let X in o){let q=o[X];if(q[N.id]===void 0)continue;let pe=q[N.id];for(let ge in pe)g(pe[ge].object),delete pe[ge];delete q[N.id]}}function $(){ue(),h=!0,c!==l&&(c=l,m(c.object))}function ue(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:$,resetDefaultState:ue,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:V,initAttributes:y,enableAttribute:b,disableUnusedAttributes:R}}function jm(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Qm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=a||e.has("OES_texture_float"),U=y&&b,R=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:U,maxSamples:R}}function e0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bi,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,b=d.clippingState||null;l.value=b,b=h(g,f,y,m);for(let U=0;U!==y;++U)b[U]=t[U];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let d=m+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,b=m;y!==_;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function t0(i){let e=new WeakMap;function t(a,o){return o===Cr?a.mapping=Qs:o===rl&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cr||o===rl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new fl(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xo=class extends Vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=4,xh=[.125,.215,.35,.446,.526,.582],ds=20,Xa=new Xo,_h=new ft,qa=null,Ya=0,Za=0,hs=(1+Math.sqrt(5))/2,ks=1/hs,yh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,hs,ks),new I(0,hs,-ks),new I(ks,0,hs),new I(-ks,0,hs),new I(hs,ks,0),new I(-hs,ks,0)],Yi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Ya,Za),e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:ui,format:jn,colorSpace:Qn,depthBuffer:!1},s=vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,s){let o=new gn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(_h),h.toneMapping=ki,h.autoClear=!1;let m=new ei({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new ce(new Je,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(_h),_=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;_o(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;_o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yh[(s-1)%yh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ds-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);let d=[],v=0;for(let L=0;L<ds;++L){let F=L/_,E=Math.exp(-F*F/2);d.push(E),L===0?v+=E:L<p&&(v+=2*E)}for(let L=0;L<d.length;L++)d[L]=d[L]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],U=3*b*(s>y-Ys?s-y+Ys:0),R=4*(this._cubeSize-b);_o(t,U,R,3*b,2*b),l.setRenderTarget(t),l.render(u,Xa)}};function n0(i){let e=[],t=[],n=[],s=i,r=i-Ys+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ys?l=xh[a-i+Ys-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,v=new Float32Array(_*g*m),y=new Float32Array(p*g*m),b=new Float32Array(d*g*m);for(let R=0;R<m;R++){let L=R%3*2/3-1,F=R>2?0:-1,E=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];v.set(E,_*g*R),y.set(f,p*g*R);let w=[R,R,R,R,R,R];b.set(w,d*g*R)}let U=new $t;U.setAttribute("position",new ln(v,_)),U.setAttribute("uv",new ln(y,p)),U.setAttribute("faceIndex",new ln(b,d)),e.push(U),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vh(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function i0(i,e,t){let n=new Float32Array(ds),s=new I(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Mh(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Eh(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function s0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Cr||l===rl,h=l===Qs||l===er;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Yi(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Yi(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function r0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let _=m[g];for(let p=0,d=_.length;p<d;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let y=0,b=v.length;y<b;y+=3){let U=v[y+0],R=v[y+1],L=v[y+2];f.push(U,R,R,L,L,U)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let U=y+0,R=y+1,L=y+2;f.push(U,R,R,L,L,U)}}else return;let p=new(fu(f)?Go:ko)(f,1);p.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function a0(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),t.update(g,r,1)}function u(m,g,_){if(_===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,o,m*l,_),t.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<_;d++)this.render(m[d]/l,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,_);let d=0;for(let v=0;v<_;v++)d+=g[v];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function l0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c0(i,e){return i[0]-e[0]}function h0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function u0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Yt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let N=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,U=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],F=0;v===!0&&(F=1),y===!0&&(F=2),b===!0&&(F=3);let E=h.attributes.position.count*F,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let V=new Float32Array(E*w*4*g),$=new zo(V,E,w,g);$.type=zn,$.needsUpdate=!0;let ue=F*4;for(let X=0;X<g;X++){let q=U[X],pe=R[X],ge=L[X],de=E*w*4*X;for(let ve=0;ve<q.count;ve++){let Te=ve*ue;v===!0&&(a.fromBufferAttribute(q,ve),V[de+Te+0]=a.x,V[de+Te+1]=a.y,V[de+Te+2]=a.z,V[de+Te+3]=0),y===!0&&(a.fromBufferAttribute(pe,ve),V[de+Te+4]=a.x,V[de+Te+5]=a.y,V[de+Te+6]=a.z,V[de+Te+7]=0),b===!0&&(a.fromBufferAttribute(ge,ve),V[de+Te+8]=a.x,V[de+Te+9]=a.y,V[de+Te+10]=a.z,V[de+Te+11]=ge.itemSize===4?a.w:1)}}_={count:g,texture:$,size:new Se(E,w)},r.set(h,_),h.addEventListener("dispose",N)}let p=0;for(let v=0;v<f.length;v++)p+=f[v];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<m;y++){let b=g[y];b[0]=y,b[1]=f[y]}g.sort(h0);for(let y=0;y<8;y++)y<m&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(c0);let _=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=o[y],U=b[0],R=b[1];U!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+y)!==_[U]&&h.setAttribute("morphTarget"+y,_[U]),p&&h.getAttribute("morphNormal"+y)!==p[U]&&h.setAttribute("morphNormal"+y,p[U]),s[y]=R,d+=R):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function d0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var qo=class extends Sn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:ms,h!==ms&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Hi),n===void 0&&h===nr&&(n=ps),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xu=new Sn,_u=new qo(1,1);_u.compareFunction=du;var yu=new zo,vu=new ul,Mu=new Wo,Sh=[],bh=[],wh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=bh[e];t===void 0&&(t=new Int32Array(e),bh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function x0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),hn(t,n)}}function _0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),hn(t,n)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),hn(t,n)}}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?_u:xu;t.setTexture2D(e||r,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vu,s)}function P0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mu,s)}function I0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return v0;case 35667:case 35671:return M0;case 35668:case 35672:return E0;case 35669:case 35673:return S0;case 5125:return b0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}function D0(i,e){i.uniform1fv(this.addr,e)}function U0(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function N0(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function O0(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function F0(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function B0(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H0(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z0(i,e){i.uniform1iv(this.addr,e)}function k0(i,e){i.uniform2iv(this.addr,e)}function G0(i,e){i.uniform3iv(this.addr,e)}function V0(i,e){i.uniform4iv(this.addr,e)}function W0(i,e){i.uniform1uiv(this.addr,e)}function X0(i,e){i.uniform2uiv(this.addr,e)}function q0(i,e){i.uniform3uiv(this.addr,e)}function Y0(i,e){i.uniform4uiv(this.addr,e)}function Z0(i,e,t){let n=this.cache,s=e.length,r=da(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||xu,r[a])}function J0(i,e,t){let n=this.cache,s=e.length,r=da(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vu,r[a])}function $0(i,e,t){let n=this.cache,s=e.length,r=da(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Mu,r[a])}function K0(i,e,t){let n=this.cache,s=e.length,r=da(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yu,r[a])}function j0(i){switch(i){case 5126:return D0;case 35664:return U0;case 35665:return N0;case 35666:return O0;case 35674:return F0;case 35675:return B0;case 35676:return H0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}var pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L0(t.type)}},ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}},gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function Q0(i,e,t){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),a=Ja.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(t,c===void 0?new pl(o,i,e):new ml(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gl(o),Rh(t,u)),t=u}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Q0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ch(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eg=37297,tg=0;function ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function ig(i){let e=Ht.getPrimaries(Ht.workingColorSpace),t=Ht.getPrimaries(i),n;switch(e===t?n="":e===No&&t===Uo?n="LinearDisplayP3ToLinearSRGB":e===Uo&&t===No&&(n="LinearSRGBToLinearDisplayP3"),i){case Qn:case ua:return[n,"LinearTransferOETF"];case Kt:case Ql:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ng(i.getShaderSource(e),a)}else return s}function sg(i,e){let t=ig(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rg(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="OptimizedCineon";break;case Kl:t="ACESFilmic";break;case dd:t="AgX";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function og(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zs(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(hg,dg)}var ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dg(i,e){let t=_t[e];if(t===void 0){let n=ug.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(i){return i.replace(fg,pg)}function pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ca?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function gg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function _g(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function yg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function vg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mg(t),c=gg(t),h=xg(t),u=_g(t),f=yg(t),m=t.isWebGL2?"":og(t),g=ag(t),_=lg(r),p=s.createProgram(),d,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zs).join(`
`),d.length>0&&(d+=`
`),v=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zs).join(`
`),v.length>0&&(v+=`
`)):(d=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),v=[m,Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?_t.tonemapping_pars_fragment:"",t.toneMapping!==ki?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),a=xl(a),a=Ih(a,t),a=Lh(a,t),o=xl(o),o=Ih(o,t),o=Lh(o,t),a=Dh(a),o=Dh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+d+a,U=y+v+o,R=Ch(s,s.VERTEX_SHADER,b),L=Ch(s,s.FRAGMENT_SHADER,U);s.attachShader(p,R),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function F($){if(i.debug.checkShaderErrors){let ue=s.getProgramInfoLog(p).trim(),N=s.getShaderInfoLog(R).trim(),X=s.getShaderInfoLog(L).trim(),q=!0,pe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,L);else{let ge=Ph(s,R,"vertex"),de=Ph(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ue+`
`+ge+`
`+de)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(N===""||X==="")&&(pe=!1);pe&&($.diagnostics={runnable:q,programLog:ue,vertexShader:{log:N,prefix:d},fragmentShader:{log:X,prefix:v}})}s.deleteShader(R),s.deleteShader(L),E=new js(s,p),w=cg(s,p)}let E;this.getUniforms=function(){return E===void 0&&F(this),E};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(p,eg)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=L,this}var Mg=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function Eg(i,e,t,n,s,r,a){let o=new Lr,l=new _l,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function p(E,w,V,$,ue){let N=$.fog,X=ue.geometry,q=E.isMeshStandardMaterial?$.environment:null,pe=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),ge=pe&&pe.mapping===ha?pe.image.height:null,de=g[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=ve!==void 0?ve.length:0,k=0;X.morphAttributes.position!==void 0&&(k=1),X.morphAttributes.normal!==void 0&&(k=2),X.morphAttributes.color!==void 0&&(k=3);let C,B,W,J;if(de){let Qe=li[de];C=Qe.vertexShader,B=Qe.fragmentShader}else C=E.vertexShader,B=E.fragmentShader,l.update(E),W=l.getVertexShaderID(E),J=l.getFragmentShaderID(E);let ee=i.getRenderTarget(),we=ue.isInstancedMesh===!0,Ae=ue.isBatchedMesh===!0,Le=!!E.map,Be=!!E.matcap,D=!!pe,Ce=!!E.aoMap,me=!!E.lightMap,be=!!E.bumpMap,xe=!!E.normalMap,He=!!E.displacementMap,Fe=!!E.emissiveMap,T=!!E.metalnessMap,M=!!E.roughnessMap,Y=E.anisotropy>0,re=E.clearcoat>0,_e=E.iridescence>0,oe=E.sheen>0,ze=E.transmission>0,fe=Y&&!!E.anisotropyMap,Ge=re&&!!E.clearcoatMap,qe=re&&!!E.clearcoatNormalMap,it=re&&!!E.clearcoatRoughnessMap,Ie=_e&&!!E.iridescenceMap,rt=_e&&!!E.iridescenceThicknessMap,ut=oe&&!!E.sheenColorMap,Ke=oe&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ve=!!E.specularColorMap,ct=!!E.specularIntensityMap,mt=ze&&!!E.transmissionMap,zt=ze&&!!E.thicknessMap,ht=!!E.gradientMap,ae=!!E.alphaMap,G=E.alphaTest>0,ke=!!E.alphaHash,ye=!!E.extensions,je=!!X.attributes.uv1,Ye=!!X.attributes.uv2,xt=!!X.attributes.uv3,at=ki;return E.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(at=i.toneMapping),{isWebGL2:h,shaderID:de,shaderType:E.type,shaderName:E.name,vertexShader:C,fragmentShader:B,defines:E.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ae,instancing:we,instancingColor:we&&ue.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Qn,map:Le,matcap:Be,envMap:D,envMapMode:D&&pe.mapping,envMapCubeUVHeight:ge,aoMap:Ce,lightMap:me,bumpMap:be,normalMap:xe,displacementMap:f&&He,emissiveMap:Fe,normalMapObjectSpace:xe&&E.normalMapType===bd,normalMapTangentSpace:xe&&E.normalMapType===uu,metalnessMap:T,roughnessMap:M,anisotropy:Y,anisotropyMap:fe,clearcoat:re,clearcoatMap:Ge,clearcoatNormalMap:qe,clearcoatRoughnessMap:it,iridescence:_e,iridescenceMap:Ie,iridescenceThicknessMap:rt,sheen:oe,sheenColorMap:ut,sheenRoughnessMap:Ke,specularMap:et,specularColorMap:Ve,specularIntensityMap:ct,transmission:ze,transmissionMap:mt,thicknessMap:zt,gradientMap:ht,opaque:E.transparent===!1&&E.blending===$s,alphaMap:ae,alphaTest:G,alphaHash:ke,combine:E.combine,mapUv:Le&&_(E.map.channel),aoMapUv:Ce&&_(E.aoMap.channel),lightMapUv:me&&_(E.lightMap.channel),bumpMapUv:be&&_(E.bumpMap.channel),normalMapUv:xe&&_(E.normalMap.channel),displacementMapUv:He&&_(E.displacementMap.channel),emissiveMapUv:Fe&&_(E.emissiveMap.channel),metalnessMapUv:T&&_(E.metalnessMap.channel),roughnessMapUv:M&&_(E.roughnessMap.channel),anisotropyMapUv:fe&&_(E.anisotropyMap.channel),clearcoatMapUv:Ge&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&_(E.sheenRoughnessMap.channel),specularMapUv:et&&_(E.specularMap.channel),specularColorMapUv:Ve&&_(E.specularColorMap.channel),specularIntensityMapUv:ct&&_(E.specularIntensityMap.channel),transmissionMapUv:mt&&_(E.transmissionMap.channel),thicknessMapUv:zt&&_(E.thicknessMap.channel),alphaMapUv:ae&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||Y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:je,vertexUv2s:Ye,vertexUv3s:xt,pointsUvs:ue.isPoints===!0&&!!X.attributes.uv&&(Le||ae),fog:!!N,useFog:E.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ue.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:k,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Le&&E.map.isVideoTexture===!0&&Ht.getTransfer(E.map.colorSpace)===Xt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xn,flipSided:E.side===En,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:ye&&E.extensions.derivatives===!0,extensionFragDepth:ye&&E.extensions.fragDepth===!0,extensionDrawBuffers:ye&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let V in E.defines)w.push(V),w.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(v(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function v(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function b(E){let w=g[E.type],V;if(w){let $=li[w];V=tc.clone($.uniforms)}else V=E.uniforms;return V}function U(E,w){let V;for(let $=0,ue=c.length;$<ue;$++){let N=c[$];if(N.cacheKey===w){V=N,++V.usedTimes;break}}return V===void 0&&(V=new vg(i,w,E,r),c.push(V)),V}function R(E){if(--E.usedTimes===0){let w=c.indexOf(E);c[w]=c[c.length-1],c.pop(),E.destroy()}}function L(E){l.remove(E)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:b,acquireProgram:U,releaseProgram:R,releaseShaderCache:L,programs:c,dispose:F}}function Sg(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,g,_,p){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),e++,d}function o(u,f,m,g,_,p){let d=a(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(u,f,m,g,_,p){let d=a(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||bg),n.length>1&&n.sort(f||Nh),s.length>1&&s.sort(f||Nh)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ft};break;case"SpotLight":t={position:new I,direction:new I,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rg=0;function Cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pg(i,e){let t=new Tg,n=Ag(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Ut,o=new Ut;function l(h,u){let f=0,m=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let _=0,p=0,d=0,v=0,y=0,b=0,U=0,R=0,L=0,F=0,E=0;h.sort(Cg);let w=u===!0?Math.PI:1;for(let $=0,ue=h.length;$<ue;$++){let N=h[$],X=N.color,q=N.intensity,pe=N.distance,ge=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=X.r*q*w,m+=X.g*q*w,g+=X.b*q*w;else if(N.isLightProbe){for(let de=0;de<9;de++)s.probe[de].addScaledVector(N.sh.coefficients[de],q);E++}else if(N.isDirectionalLight){let de=t.get(N);if(de.color.copy(N.color).multiplyScalar(N.intensity*w),N.castShadow){let ve=N.shadow,Te=n.get(N);Te.shadowBias=ve.bias,Te.shadowNormalBias=ve.normalBias,Te.shadowRadius=ve.radius,Te.shadowMapSize=ve.mapSize,s.directionalShadow[_]=Te,s.directionalShadowMap[_]=ge,s.directionalShadowMatrix[_]=N.shadow.matrix,b++}s.directional[_]=de,_++}else if(N.isSpotLight){let de=t.get(N);de.position.setFromMatrixPosition(N.matrixWorld),de.color.copy(X).multiplyScalar(q*w),de.distance=pe,de.coneCos=Math.cos(N.angle),de.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),de.decay=N.decay,s.spot[d]=de;let ve=N.shadow;if(N.map&&(s.spotLightMap[L]=N.map,L++,ve.updateMatrices(N),N.castShadow&&F++),s.spotLightMatrix[d]=ve.matrix,N.castShadow){let Te=n.get(N);Te.shadowBias=ve.bias,Te.shadowNormalBias=ve.normalBias,Te.shadowRadius=ve.radius,Te.shadowMapSize=ve.mapSize,s.spotShadow[d]=Te,s.spotShadowMap[d]=ge,R++}d++}else if(N.isRectAreaLight){let de=t.get(N);de.color.copy(X).multiplyScalar(q),de.halfWidth.set(N.width*.5,0,0),de.halfHeight.set(0,N.height*.5,0),s.rectArea[v]=de,v++}else if(N.isPointLight){let de=t.get(N);if(de.color.copy(N.color).multiplyScalar(N.intensity*w),de.distance=N.distance,de.decay=N.decay,N.castShadow){let ve=N.shadow,Te=n.get(N);Te.shadowBias=ve.bias,Te.shadowNormalBias=ve.normalBias,Te.shadowRadius=ve.radius,Te.shadowMapSize=ve.mapSize,Te.shadowCameraNear=ve.camera.near,Te.shadowCameraFar=ve.camera.far,s.pointShadow[p]=Te,s.pointShadowMap[p]=ge,s.pointShadowMatrix[p]=N.shadow.matrix,U++}s.point[p]=de,p++}else if(N.isHemisphereLight){let de=t.get(N);de.skyColor.copy(N.color).multiplyScalar(q*w),de.groundColor.copy(N.groundColor).multiplyScalar(q*w),s.hemi[y]=de,y++}}v>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=We.LTC_FLOAT_1,s.rectAreaLTC2=We.LTC_FLOAT_2):(s.rectAreaLTC1=We.LTC_HALF_1,s.rectAreaLTC2=We.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=We.LTC_FLOAT_1,s.rectAreaLTC2=We.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=We.LTC_HALF_1,s.rectAreaLTC2=We.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let V=s.hash;(V.directionalLength!==_||V.pointLength!==p||V.spotLength!==d||V.rectAreaLength!==v||V.hemiLength!==y||V.numDirectionalShadows!==b||V.numPointShadows!==U||V.numSpotShadows!==R||V.numSpotMaps!==L||V.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=v,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=R+L-F,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=E,V.directionalLength=_,V.pointLength=p,V.spotLength=d,V.rectAreaLength=v,V.hemiLength=y,V.numDirectionalShadows=b,V.numPointShadows=U,V.numSpotShadows=R,V.numSpotMaps=L,V.numLightProbes=E,s.version=Rg++)}function c(h,u){let f=0,m=0,g=0,_=0,p=0,d=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let b=h[v];if(b.isDirectionalLight){let U=s.directional[f];U.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),f++}else if(b.isSpotLight){let U=s.spot[g];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(d),U.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let U=s.rectArea[_];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let U=s.point[m];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let U=s.hemi[p];U.direction.setFromMatrixPosition(b.matrixWorld),U.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function Fh(i,e){let t=new Pg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ig(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Fh(i,e),t.set(r,[l])):a>=o.length?(l=new Fh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var vl=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,e,t){let n=new Dr,s=new Se,r=new Se,a=new Yt,o=new vl({depthPacking:Sd}),l=new Ml,c={},h=t.maxTextureSize,u={[Vi]:En,[En]:Vi,[xn]:xn},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let d=this.type;this.render=function(R,L,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),$=i.state;$.setBlending(zi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let ue=d!==Si&&this.type===Si,N=d===Si&&this.type!==Si;for(let X=0,q=R.length;X<q;X++){let pe=R[X],ge=pe.shadow;if(ge===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(ge.autoUpdate===!1&&ge.needsUpdate===!1)continue;s.copy(ge.mapSize);let de=ge.getFrameExtents();if(s.multiply(de),r.copy(ge.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,ge.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,ge.mapSize.y=r.y)),ge.map===null||ue===!0||N===!0){let Te=this.type!==Si?{minFilter:mn,magFilter:mn}:{};ge.map!==null&&ge.map.dispose(),ge.map=new Ai(s.x,s.y,Te),ge.map.texture.name=pe.name+".shadowMap",ge.camera.updateProjectionMatrix()}i.setRenderTarget(ge.map),i.clear();let ve=ge.getViewportCount();for(let Te=0;Te<ve;Te++){let k=ge.getViewport(Te);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),$.viewport(a),ge.updateMatrices(pe,Te),n=ge.getFrustum(),b(L,F,ge.camera,pe,this.type)}ge.isPointLightShadow!==!0&&this.type===Si&&v(ge,F),ge.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(E,w,V)};function v(R,L){let F=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,F,f,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,F,m,_,null)}function y(R,L,F,E){let w=null,V=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)w=V;else if(w=F.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let $=w.uuid,ue=L.uuid,N=c[$];N===void 0&&(N={},c[$]=N);let X=N[ue];X===void 0&&(X=w.clone(),N[ue]=X,L.addEventListener("dispose",U)),w=X}if(w.visible=L.visible,w.wireframe=L.wireframe,E===Si?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let $=i.properties.get(w);$.light=F}return w}function b(R,L,F,E,w){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Si)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let ue=e.update(R),N=R.material;if(Array.isArray(N)){let X=ue.groups;for(let q=0,pe=X.length;q<pe;q++){let ge=X[q],de=N[ge.materialIndex];if(de&&de.visible){let ve=y(R,de,E,w);R.onBeforeShadow(i,R,L,F,ue,ve,ge),i.renderBufferDirect(F,null,ue,ve,R,ge),R.onAfterShadow(i,R,L,F,ue,ve,ge)}}}else if(N.visible){let X=y(R,N,E,w);R.onBeforeShadow(i,R,L,F,ue,X,null),i.renderBufferDirect(F,null,ue,X,R,null),R.onAfterShadow(i,R,L,F,ue,X,null)}}let $=R.children;for(let ue=0,N=$.length;ue<N;ue++)b($[ue],L,F,E,w)}function U(R){R.target.removeEventListener("dispose",U);for(let F in c){let E=c[F],w=R.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Ng(i,e,t){let n=t.isWebGL2;function s(){let G=!1,ke=new Yt,ye=null,je=new Yt(0,0,0,0);return{setMask:function(Ye){ye!==Ye&&!G&&(i.colorMask(Ye,Ye,Ye,Ye),ye=Ye)},setLocked:function(Ye){G=Ye},setClear:function(Ye,xt,at,wt,Qe){Qe===!0&&(Ye*=wt,xt*=wt,at*=wt),ke.set(Ye,xt,at,wt),je.equals(ke)===!1&&(i.clearColor(Ye,xt,at,wt),je.copy(ke))},reset:function(){G=!1,ye=null,je.set(-1,0,0,0)}}}function r(){let G=!1,ke=null,ye=null,je=null;return{setTest:function(Ye){Ye?Ae(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ye){ke!==Ye&&!G&&(i.depthMask(Ye),ke=Ye)},setFunc:function(Ye){if(ye!==Ye){switch(Ye){case Qu:i.depthFunc(i.NEVER);break;case ed:i.depthFunc(i.ALWAYS);break;case td:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case nd:i.depthFunc(i.EQUAL);break;case id:i.depthFunc(i.GEQUAL);break;case sd:i.depthFunc(i.GREATER);break;case rd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Ye}},setLocked:function(Ye){G=Ye},setClear:function(Ye){je!==Ye&&(i.clearDepth(Ye),je=Ye)},reset:function(){G=!1,ke=null,ye=null,je=null}}}function a(){let G=!1,ke=null,ye=null,je=null,Ye=null,xt=null,at=null,wt=null,Qe=null;return{setTest:function(St){G||(St?Ae(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(St){ke!==St&&!G&&(i.stencilMask(St),ke=St)},setFunc:function(St,Gt,dn){(ye!==St||je!==Gt||Ye!==dn)&&(i.stencilFunc(St,Gt,dn),ye=St,je=Gt,Ye=dn)},setOp:function(St,Gt,dn){(xt!==St||at!==Gt||wt!==dn)&&(i.stencilOp(St,Gt,dn),xt=St,at=Gt,wt=dn)},setLocked:function(St){G=St},setClear:function(St){Qe!==St&&(i.clearStencil(St),Qe=St)},reset:function(){G=!1,ke=null,ye=null,je=null,Ye=null,xt=null,at=null,wt=null,Qe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,d=!1,v=null,y=null,b=null,U=null,R=null,L=null,F=null,E=new ft(0,0,0),w=0,V=!1,$=null,ue=null,N=null,X=null,q=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ge=!1,de=0,ve=i.getParameter(i.VERSION);ve.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ve)[1]),ge=de>=1):ve.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ve)[1]),ge=de>=2);let Te=null,k={},C=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),W=new Yt().fromArray(C),J=new Yt().fromArray(B);function ee(G,ke,ye,je){let Ye=new Uint8Array(4),xt=i.createTexture();i.bindTexture(G,xt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<ye;at++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(ke,0,i.RGBA,1,1,je,0,i.RGBA,i.UNSIGNED_BYTE,Ye):i.texImage2D(ke+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ye);return xt}let we={};we[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(we[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ae(i.DEPTH_TEST),l.setFunc(Po),Fe(!1),T(_c),Ae(i.CULL_FACE),xe(zi);function Ae(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function Le(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function Be(G,ke){return m[G]!==ke?(i.bindFramebuffer(G,ke),m[G]=ke,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ke),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ke)),!0):!1}function D(G,ke){let ye=_,je=!1;if(G)if(ye=g.get(ke),ye===void 0&&(ye=[],g.set(ke,ye)),G.isWebGLMultipleRenderTargets){let Ye=G.texture;if(ye.length!==Ye.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,at=Ye.length;xt<at;xt++)ye[xt]=i.COLOR_ATTACHMENT0+xt;ye.length=Ye.length,je=!0}}else ye[0]!==i.COLOR_ATTACHMENT0&&(ye[0]=i.COLOR_ATTACHMENT0,je=!0);else ye[0]!==i.BACK&&(ye[0]=i.BACK,je=!0);je&&(t.isWebGL2?i.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function Ce(G){return p!==G?(i.useProgram(G),p=G,!0):!1}let me={[us]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};if(n)me[Mc]=i.MIN,me[Ec]=i.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(me[Mc]=G.MIN_EXT,me[Ec]=G.MAX_EXT)}let be={[zu]:i.ZERO,[ku]:i.ONE,[Gu]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[sl]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(G,ke,ye,je,Ye,xt,at,wt,Qe,St){if(G===zi){d===!0&&(Le(i.BLEND),d=!1);return}if(d===!1&&(Ae(i.BLEND),d=!0),G!==Fu){if(G!==v||St!==V){if((y!==us||R!==us)&&(i.blendEquation(i.FUNC_ADD),y=us,R=us),St)switch(G){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,U=null,L=null,F=null,E.set(0,0,0),w=0,v=G,V=St}return}Ye=Ye||ke,xt=xt||ye,at=at||je,(ke!==y||Ye!==R)&&(i.blendEquationSeparate(me[ke],me[Ye]),y=ke,R=Ye),(ye!==b||je!==U||xt!==L||at!==F)&&(i.blendFuncSeparate(be[ye],be[je],be[xt],be[at]),b=ye,U=je,L=xt,F=at),(wt.equals(E)===!1||Qe!==w)&&(i.blendColor(wt.r,wt.g,wt.b,Qe),E.copy(wt),w=Qe),v=G,V=!1}function He(G,ke){G.side===xn?Le(i.CULL_FACE):Ae(i.CULL_FACE);let ye=G.side===En;ke&&(ye=!ye),Fe(ye),G.blending===$s&&G.transparent===!1?xe(zi):xe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let je=G.stencilWrite;c.setTest(je),je&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Y(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(G){$!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),$=G)}function T(G){G!==Uu?(Ae(i.CULL_FACE),G!==ue&&(G===_c?i.cullFace(i.BACK):G===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),ue=G}function M(G){G!==N&&(ge&&i.lineWidth(G),N=G)}function Y(G,ke,ye){G?(Ae(i.POLYGON_OFFSET_FILL),(X!==ke||q!==ye)&&(i.polygonOffset(ke,ye),X=ke,q=ye)):Le(i.POLYGON_OFFSET_FILL)}function re(G){G?Ae(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function _e(G){G===void 0&&(G=i.TEXTURE0+pe-1),Te!==G&&(i.activeTexture(G),Te=G)}function oe(G,ke,ye){ye===void 0&&(Te===null?ye=i.TEXTURE0+pe-1:ye=Te);let je=k[ye];je===void 0&&(je={type:void 0,texture:void 0},k[ye]=je),(je.type!==G||je.texture!==ke)&&(Te!==ye&&(i.activeTexture(ye),Te=ye),i.bindTexture(G,ke||we[G]),je.type=G,je.texture=ke)}function ze(){let G=k[Te];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function mt(G){J.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function zt(G,ke){let ye=u.get(ke);ye===void 0&&(ye=new WeakMap,u.set(ke,ye));let je=ye.get(G);je===void 0&&(je=i.getUniformBlockIndex(ke,G.name),ye.set(G,je))}function ht(G,ke){let je=u.get(ke).get(G);h.get(ke)!==je&&(i.uniformBlockBinding(ke,je,G.__bindingPointIndex),h.set(ke,je))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Te=null,k={},m={},g=new WeakMap,_=[],p=null,d=!1,v=null,y=null,b=null,U=null,R=null,L=null,F=null,E=new ft(0,0,0),w=0,V=!1,$=null,ue=null,N=null,X=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ae,disable:Le,bindFramebuffer:Be,drawBuffers:D,useProgram:Ce,setBlending:xe,setMaterial:He,setFlipSided:Fe,setCullFace:T,setLineWidth:M,setPolygonOffset:Y,setScissorTest:re,activeTexture:_e,bindTexture:oe,unbindTexture:ze,compressedTexImage2D:fe,compressedTexImage3D:Ge,texImage2D:et,texImage3D:Ve,updateUBOMapping:zt,uniformBlockBinding:ht,texStorage2D:ut,texStorage3D:Ke,texSubImage2D:qe,texSubImage3D:it,compressedTexSubImage2D:Ie,compressedTexSubImage3D:rt,scissor:ct,viewport:mt,reset:ae}}function Og(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,M){return m?new OffscreenCanvas(T,M):Ir("canvas")}function _(T,M,Y,re){let _e=1;if((T.width>re||T.height>re)&&(_e=re/Math.max(T.width,T.height)),_e<1||M===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let oe=M?Fo:Math.floor,ze=oe(_e*T.width),fe=oe(_e*T.height);u===void 0&&(u=g(ze,fe));let Ge=Y?g(ze,fe):u;return Ge.width=ze,Ge.height=fe,Ge.getContext("2d").drawImage(T,0,0,ze,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ze+"x"+fe+")."),Ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return cl(T.width)&&cl(T.height)}function d(T){return o?!1:T.wrapS!==Un||T.wrapT!==Un||T.minFilter!==mn&&T.minFilter!==pn}function v(T,M){return T.generateMipmaps&&M&&T.minFilter!==mn&&T.minFilter!==pn}function y(T){i.generateMipmap(T)}function b(T,M,Y,re,_e=!1){if(o===!1)return M;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let oe=M;if(M===i.RED&&(Y===i.FLOAT&&(oe=i.R32F),Y===i.HALF_FLOAT&&(oe=i.R16F),Y===i.UNSIGNED_BYTE&&(oe=i.R8)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(oe=i.R8UI),Y===i.UNSIGNED_SHORT&&(oe=i.R16UI),Y===i.UNSIGNED_INT&&(oe=i.R32UI),Y===i.BYTE&&(oe=i.R8I),Y===i.SHORT&&(oe=i.R16I),Y===i.INT&&(oe=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(oe=i.RG32F),Y===i.HALF_FLOAT&&(oe=i.RG16F),Y===i.UNSIGNED_BYTE&&(oe=i.RG8)),M===i.RGBA){let ze=_e?Do:Ht.getTransfer(re);Y===i.FLOAT&&(oe=i.RGBA32F),Y===i.HALF_FLOAT&&(oe=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(oe=ze===Xt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function U(T,M,Y){return v(T,Y)===!0||T.isFramebufferTexture&&T.minFilter!==mn&&T.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function R(T){return T===mn||T===Sc||T===Ma?i.NEAREST:i.LINEAR}function L(T){let M=T.target;M.removeEventListener("dispose",L),E(M),M.isVideoTexture&&h.delete(M)}function F(T){let M=T.target;M.removeEventListener("dispose",F),V(M)}function E(T){let M=n.get(T);if(M.__webglInit===void 0)return;let Y=T.source,re=f.get(Y);if(re){let _e=re[M.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&w(T),Object.keys(re).length===0&&f.delete(Y)}n.remove(T)}function w(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let Y=T.source,re=f.get(Y);delete re[M.__cacheKey],a.memory.textures--}function V(T){let M=T.texture,Y=n.get(T),re=n.get(M);if(re.__webglTexture!==void 0&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(Y.__webglFramebuffer[_e]))for(let oe=0;oe<Y.__webglFramebuffer[_e].length;oe++)i.deleteFramebuffer(Y.__webglFramebuffer[_e][oe]);else i.deleteFramebuffer(Y.__webglFramebuffer[_e]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[_e])}else{if(Array.isArray(Y.__webglFramebuffer))for(let _e=0;_e<Y.__webglFramebuffer.length;_e++)i.deleteFramebuffer(Y.__webglFramebuffer[_e]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let _e=0;_e<Y.__webglColorRenderbuffer.length;_e++)Y.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[_e]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let _e=0,oe=M.length;_e<oe;_e++){let ze=n.get(M[_e]);ze.__webglTexture&&(i.deleteTexture(ze.__webglTexture),a.memory.textures--),n.remove(M[_e])}n.remove(M),n.remove(T)}let $=0;function ue(){$=0}function N(){let T=$;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),$+=1,T}function X(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function q(T,M){let Y=n.get(T);if(T.isVideoTexture&&He(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let re=T.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,T,M);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function pe(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){W(Y,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function ge(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){W(Y,T,M);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function de(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){J(Y,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let ve={[Wi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Te={[mn]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[fd]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},k={[wd]:i.NEVER,[Id]:i.ALWAYS,[Td]:i.LESS,[du]:i.LEQUAL,[Ad]:i.EQUAL,[Pd]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function C(T,M,Y){if(Y?(i.texParameteri(T,i.TEXTURE_WRAP_S,ve[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ve[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ve[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Te[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Te[M.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Un||M.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,R(M.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==mn&&M.minFilter!==pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,k[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===mn||M.minFilter!==Ma&&M.minFilter!==tr||M.type===zn&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===ui&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function B(T,M){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",L));let re=M.source,_e=f.get(re);_e===void 0&&(_e={},f.set(re,_e));let oe=X(M);if(oe!==T.__cacheKey){_e[oe]===void 0&&(_e[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),_e[oe].usedTimes++;let ze=_e[T.__cacheKey];ze!==void 0&&(_e[T.__cacheKey].usedTimes--,ze.usedTimes===0&&w(M)),T.__cacheKey=oe,T.__webglTexture=_e[oe].texture}return Y}function W(T,M,Y){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);let _e=B(T,M),oe=M.source;t.bindTexture(re,T.__webglTexture,i.TEXTURE0+Y);let ze=n.get(oe);if(oe.version!==ze.__version||_e===!0){t.activeTexture(i.TEXTURE0+Y);let fe=Ht.getPrimaries(Ht.workingColorSpace),Ge=M.colorSpace===Hn?null:Ht.getPrimaries(M.colorSpace),qe=M.colorSpace===Hn||fe===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let it=d(M)&&p(M.image)===!1,Ie=_(M.image,it,!1,s.maxTextureSize);Ie=Fe(M,Ie);let rt=p(Ie)||o,ut=r.convert(M.format,M.colorSpace),Ke=r.convert(M.type),et=b(M.internalFormat,ut,Ke,M.colorSpace,M.isVideoTexture);C(re,M,rt);let Ve,ct=M.mipmaps,mt=o&&M.isVideoTexture!==!0&&et!==cu,zt=ze.__version===void 0||_e===!0,ht=U(M,Ie,rt);if(M.isDepthTexture)et=i.DEPTH_COMPONENT,o?M.type===zn?et=i.DEPTH_COMPONENT32F:M.type===Hi?et=i.DEPTH_COMPONENT24:M.type===ps?et=i.DEPTH24_STENCIL8:et=i.DEPTH_COMPONENT16:M.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ms&&et===i.DEPTH_COMPONENT&&M.type!==jl&&M.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Hi,Ke=r.convert(M.type)),M.format===nr&&et===i.DEPTH_COMPONENT&&(et=i.DEPTH_STENCIL,M.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ps,Ke=r.convert(M.type))),zt&&(mt?t.texStorage2D(i.TEXTURE_2D,1,et,Ie.width,Ie.height):t.texImage2D(i.TEXTURE_2D,0,et,Ie.width,Ie.height,0,ut,Ke,null));else if(M.isDataTexture)if(ct.length>0&&rt){mt&&zt&&t.texStorage2D(i.TEXTURE_2D,ht,et,ct[0].width,ct[0].height);for(let ae=0,G=ct.length;ae<G;ae++)Ve=ct[ae],mt?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ut,Ke,Ve.data):t.texImage2D(i.TEXTURE_2D,ae,et,Ve.width,Ve.height,0,ut,Ke,Ve.data);M.generateMipmaps=!1}else mt?(zt&&t.texStorage2D(i.TEXTURE_2D,ht,et,Ie.width,Ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie.width,Ie.height,ut,Ke,Ie.data)):t.texImage2D(i.TEXTURE_2D,0,et,Ie.width,Ie.height,0,ut,Ke,Ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){mt&&zt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,et,ct[0].width,ct[0].height,Ie.depth);for(let ae=0,G=ct.length;ae<G;ae++)Ve=ct[ae],M.format!==jn?ut!==null?mt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ve.width,Ve.height,Ie.depth,ut,Ve.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,et,Ve.width,Ve.height,Ie.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ve.width,Ve.height,Ie.depth,ut,Ke,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,et,Ve.width,Ve.height,Ie.depth,0,ut,Ke,Ve.data)}else{mt&&zt&&t.texStorage2D(i.TEXTURE_2D,ht,et,ct[0].width,ct[0].height);for(let ae=0,G=ct.length;ae<G;ae++)Ve=ct[ae],M.format!==jn?ut!==null?mt?t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ut,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,et,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ut,Ke,Ve.data):t.texImage2D(i.TEXTURE_2D,ae,et,Ve.width,Ve.height,0,ut,Ke,Ve.data)}else if(M.isDataArrayTexture)mt?(zt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,et,Ie.width,Ie.height,Ie.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,ut,Ke,Ie.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Ie.width,Ie.height,Ie.depth,0,ut,Ke,Ie.data);else if(M.isData3DTexture)mt?(zt&&t.texStorage3D(i.TEXTURE_3D,ht,et,Ie.width,Ie.height,Ie.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,ut,Ke,Ie.data)):t.texImage3D(i.TEXTURE_3D,0,et,Ie.width,Ie.height,Ie.depth,0,ut,Ke,Ie.data);else if(M.isFramebufferTexture){if(zt)if(mt)t.texStorage2D(i.TEXTURE_2D,ht,et,Ie.width,Ie.height);else{let ae=Ie.width,G=Ie.height;for(let ke=0;ke<ht;ke++)t.texImage2D(i.TEXTURE_2D,ke,et,ae,G,0,ut,Ke,null),ae>>=1,G>>=1}}else if(ct.length>0&&rt){mt&&zt&&t.texStorage2D(i.TEXTURE_2D,ht,et,ct[0].width,ct[0].height);for(let ae=0,G=ct.length;ae<G;ae++)Ve=ct[ae],mt?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ut,Ke,Ve):t.texImage2D(i.TEXTURE_2D,ae,et,ut,Ke,Ve);M.generateMipmaps=!1}else mt?(zt&&t.texStorage2D(i.TEXTURE_2D,ht,et,Ie.width,Ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ke,Ie)):t.texImage2D(i.TEXTURE_2D,0,et,ut,Ke,Ie);v(M,rt)&&y(re),ze.__version=oe.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function J(T,M,Y){if(M.image.length!==6)return;let re=B(T,M),_e=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let oe=n.get(_e);if(_e.version!==oe.__version||re===!0){t.activeTexture(i.TEXTURE0+Y);let ze=Ht.getPrimaries(Ht.workingColorSpace),fe=M.colorSpace===Hn?null:Ht.getPrimaries(M.colorSpace),Ge=M.colorSpace===Hn||ze===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let qe=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,Ie=[];for(let ae=0;ae<6;ae++)!qe&&!it?Ie[ae]=_(M.image[ae],!1,!0,s.maxCubemapSize):Ie[ae]=it?M.image[ae].image:M.image[ae],Ie[ae]=Fe(M,Ie[ae]);let rt=Ie[0],ut=p(rt)||o,Ke=r.convert(M.format,M.colorSpace),et=r.convert(M.type),Ve=b(M.internalFormat,Ke,et,M.colorSpace),ct=o&&M.isVideoTexture!==!0,mt=oe.__version===void 0||re===!0,zt=U(M,rt,ut);C(i.TEXTURE_CUBE_MAP,M,ut);let ht;if(qe){ct&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ve,rt.width,rt.height);for(let ae=0;ae<6;ae++){ht=Ie[ae].mipmaps;for(let G=0;G<ht.length;G++){let ke=ht[G];M.format!==jn?Ke!==null?ct?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G,0,0,ke.width,ke.height,Ke,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G,0,0,ke.width,ke.height,Ke,et,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G,Ve,ke.width,ke.height,0,Ke,et,ke.data)}}}else{ht=M.mipmaps,ct&&mt&&(ht.length>0&&zt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ve,Ie[0].width,Ie[0].height));for(let ae=0;ae<6;ae++)if(it){ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie[ae].width,Ie[ae].height,Ke,et,Ie[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ve,Ie[ae].width,Ie[ae].height,0,Ke,et,Ie[ae].data);for(let G=0;G<ht.length;G++){let ye=ht[G].image[ae].image;ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G+1,0,0,ye.width,ye.height,Ke,et,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G+1,Ve,ye.width,ye.height,0,Ke,et,ye.data)}}else{ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ke,et,Ie[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ve,Ke,et,Ie[ae]);for(let G=0;G<ht.length;G++){let ke=ht[G];ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G+1,0,0,Ke,et,ke.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,G+1,Ve,Ke,et,ke.image[ae])}}}v(M,ut)&&y(i.TEXTURE_CUBE_MAP),oe.__version=_e.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ee(T,M,Y,re,_e,oe){let ze=r.convert(Y.format,Y.colorSpace),fe=r.convert(Y.type),Ge=b(Y.internalFormat,ze,fe,Y.colorSpace);if(!n.get(M).__hasExternalTextures){let it=Math.max(1,M.width>>oe),Ie=Math.max(1,M.height>>oe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,oe,Ge,it,Ie,M.depth,0,ze,fe,null):t.texImage2D(_e,oe,Ge,it,Ie,0,ze,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),xe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,_e,n.get(Y).__webglTexture,0,be(M)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,_e,n.get(Y).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(T,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let re=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||xe(M)){let _e=M.depthTexture;_e&&_e.isDepthTexture&&(_e.type===zn?re=i.DEPTH_COMPONENT32F:_e.type===Hi&&(re=i.DEPTH_COMPONENT24));let oe=be(M);xe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,re,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,re,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,re,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let re=be(M);Y&&xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,i.DEPTH24_STENCIL8,M.width,M.height):xe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let re=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let _e=0;_e<re.length;_e++){let oe=re[_e],ze=r.convert(oe.format,oe.colorSpace),fe=r.convert(oe.type),Ge=b(oe.internalFormat,ze,fe,oe.colorSpace),qe=be(M);Y&&xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ge,M.width,M.height):xe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let re=n.get(M.depthTexture).__webglTexture,_e=be(M);if(M.depthTexture.format===ms)xe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(M.depthTexture.format===nr)xe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Le(T){let M=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ae(M.__webglFramebuffer,T)}else if(Y){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]=i.createRenderbuffer(),we(M.__webglDepthbuffer[re],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(T,M,Y){let re=n.get(T);M!==void 0&&ee(re.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Le(T)}function D(T){let M=T.texture,Y=n.get(T),re=n.get(M);T.addEventListener("dispose",F),T.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,a.memory.textures++);let _e=T.isWebGLCubeRenderTarget===!0,oe=T.isWebGLMultipleRenderTargets===!0,ze=p(T)||o;if(_e){Y.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[fe]=[];for(let Ge=0;Ge<M.mipmaps.length;Ge++)Y.__webglFramebuffer[fe][Ge]=i.createFramebuffer()}else Y.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)Y.__webglFramebuffer[fe]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(oe)if(s.drawBuffers){let fe=T.texture;for(let Ge=0,qe=fe.length;Ge<qe;Ge++){let it=n.get(fe[Ge]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&xe(T)===!1){let fe=oe?M:[M];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ge=0;Ge<fe.length;Ge++){let qe=fe[Ge];Y.__webglColorRenderbuffer[Ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ge]);let it=r.convert(qe.format,qe.colorSpace),Ie=r.convert(qe.type),rt=b(qe.internalFormat,it,Ie,qe.colorSpace,T.isXRRenderTarget===!0),ut=be(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,rt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),we(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),C(i.TEXTURE_CUBE_MAP,M,ze);for(let fe=0;fe<6;fe++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Ge=0;Ge<M.mipmaps.length;Ge++)ee(Y.__webglFramebuffer[fe][Ge],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge);else ee(Y.__webglFramebuffer[fe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(M,ze)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let fe=T.texture;for(let Ge=0,qe=fe.length;Ge<qe;Ge++){let it=fe[Ge],Ie=n.get(it);t.bindTexture(i.TEXTURE_2D,Ie.__webglTexture),C(i.TEXTURE_2D,it,ze),ee(Y.__webglFramebuffer,T,it,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,0),v(it,ze)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?fe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,re.__webglTexture),C(fe,M,ze),o&&M.mipmaps&&M.mipmaps.length>0)for(let Ge=0;Ge<M.mipmaps.length;Ge++)ee(Y.__webglFramebuffer[Ge],T,M,i.COLOR_ATTACHMENT0,fe,Ge);else ee(Y.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,fe,0);v(M,ze)&&y(fe),t.unbindTexture()}T.depthBuffer&&Le(T)}function Ce(T){let M=p(T)||o,Y=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let re=0,_e=Y.length;re<_e;re++){let oe=Y[re];if(v(oe,M)){let ze=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,fe=n.get(oe).__webglTexture;t.bindTexture(ze,fe),y(ze),t.unbindTexture()}}}function me(T){if(o&&T.samples>0&&xe(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],Y=T.width,re=T.height,_e=i.COLOR_BUFFER_BIT,oe=[],ze=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(T),Ge=T.isWebGLMultipleRenderTargets===!0;if(Ge)for(let qe=0;qe<M.length;qe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let qe=0;qe<M.length;qe++){oe.push(i.COLOR_ATTACHMENT0+qe),T.depthBuffer&&oe.push(ze);let it=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(it===!1&&(T.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),Ge&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[qe]),it===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ze]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ze])),Ge){let Ie=n.get(M[qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,Y,re,0,0,Y,re,_e,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ge)for(let qe=0;qe<M.length;qe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[qe]);let it=n.get(M[qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function be(T){return Math.min(s.maxSamples,T.samples)}function xe(T){let M=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function He(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Fe(T,M){let Y=T.colorSpace,re=T.format,_e=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ll||Y!==Qn&&Y!==Hn&&(Ht.getTransfer(Y)===Xt?o===!1?e.has("EXT_sRGB")===!0&&re===jn?(T.format=ll,T.minFilter=pn,T.generateMipmaps=!1):M=Bo.sRGBToLinear(M):(re!==jn||_e!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}this.allocateTextureUnit=N,this.resetTextureUnits=ue,this.setTexture2D=q,this.setTexture2DArray=pe,this.setTexture3D=ge,this.setTextureCube=de,this.rebindTextures=Be,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=xe}function Fg(i,e,t){let n=t.isWebGL2;function s(r,a=Hn){let o,l=Ht.getTransfer(a);if(r===Gi)return i.UNSIGNED_BYTE;if(r===su)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(r===pd)return i.BYTE;if(r===md)return i.SHORT;if(r===jl)return i.UNSIGNED_SHORT;if(r===iu)return i.INT;if(r===Hi)return i.UNSIGNED_INT;if(r===zn)return i.FLOAT;if(r===ui)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===gd)return i.ALPHA;if(r===jn)return i.RGBA;if(r===xd)return i.LUMINANCE;if(r===_d)return i.LUMINANCE_ALPHA;if(r===ms)return i.DEPTH_COMPONENT;if(r===nr)return i.DEPTH_STENCIL;if(r===ll)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===yd)return i.RED;if(r===ou)return i.RED_INTEGER;if(r===vd)return i.RG;if(r===au)return i.RG_INTEGER;if(r===lu)return i.RGBA_INTEGER;if(r===Ea||r===Sa||r===ba||r===wa)if(l===Xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ea)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ea)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bc||r===wc||r===Tc||r===Ac)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===bc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ac)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cu)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rc||r===Cc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Rc)return l===Xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Cc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Pc||r===Ic||r===Lc||r===Dc||r===Uc||r===Nc||r===Oc||r===Fc||r===Bc||r===Hc||r===zc||r===kc||r===Gc||r===Vc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Pc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ic)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vc)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ta||r===Wc||r===Xc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Ta)return l===Xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Wc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Xc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Md||r===qc||r===Yc||r===Zc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ta)return o.COMPRESSED_RED_RGTC1_EXT;if(r===qc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ps?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var El=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sl=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,_=t.getContextAttributes(),p=null,d=null,v=[],y=[],b=new Se,U=null,R=new gn;R.layers.enable(1),R.viewport=new Yt;let L=new gn;L.layers.enable(2),L.viewport=new Yt;let F=[R,L],E=new El;E.layers.enable(1),E.layers.enable(2);let w=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let B=v[C];return B===void 0&&(B=new wr,v[C]=B),B.getTargetRaySpace()},this.getControllerGrip=function(C){let B=v[C];return B===void 0&&(B=new wr,v[C]=B),B.getGripSpace()},this.getHand=function(C){let B=v[C];return B===void 0&&(B=new wr,v[C]=B),B.getHandSpace()};function $(C){let B=y.indexOf(C.inputSource);if(B===-1)return;let W=v[B];W!==void 0&&(W.update(C.inputSource,C.frame,c||a),W.dispatchEvent({type:C.type,data:C.inputSource}))}function ue(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ue),s.removeEventListener("inputsourceschange",N);for(let C=0;C<v.length;C++){let B=y[C];B!==null&&(y[C]=null,v[C].disconnect(B))}w=null,V=null,e.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ue),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let B={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new Ai(m.framebufferWidth,m.framebufferHeight,{format:jn,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let B=null,W=null,J=null;_.depth&&(J=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=_.stencil?nr:ms,W=_.stencil?ps:Hi);let ee={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new Ai(f.textureWidth,f.textureHeight,{format:jn,type:Gi,depthTexture:new qo(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let we=e.properties.get(d);we.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(C){for(let B=0;B<C.removed.length;B++){let W=C.removed[B],J=y.indexOf(W);J>=0&&(y[J]=null,v[J].disconnect(W))}for(let B=0;B<C.added.length;B++){let W=C.added[B],J=y.indexOf(W);if(J===-1){for(let we=0;we<v.length;we++)if(we>=y.length){y.push(W),J=we;break}else if(y[we]===null){y[we]=W,J=we;break}if(J===-1)break}let ee=v[J];ee&&ee.connect(W)}}let X=new I,q=new I;function pe(C,B,W){X.setFromMatrixPosition(B.matrixWorld),q.setFromMatrixPosition(W.matrixWorld);let J=X.distanceTo(q),ee=B.projectionMatrix.elements,we=W.projectionMatrix.elements,Ae=ee[14]/(ee[10]-1),Le=ee[14]/(ee[10]+1),Be=(ee[9]+1)/ee[5],D=(ee[9]-1)/ee[5],Ce=(ee[8]-1)/ee[0],me=(we[8]+1)/we[0],be=Ae*Ce,xe=Ae*me,He=J/(-Ce+me),Fe=He*-Ce;B.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Fe),C.translateZ(He),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let T=Ae+He,M=Le+He,Y=be-Fe,re=xe+(J-Fe),_e=Be*Le/M*T,oe=D*Le/M*T;C.projectionMatrix.makePerspective(Y,re,_e,oe,T,M),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}function ge(C,B){B===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(B.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;E.near=L.near=R.near=C.near,E.far=L.far=R.far=C.far,(w!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,V=E.far);let B=C.parent,W=E.cameras;ge(E,B);for(let J=0;J<W.length;J++)ge(W[J],B);W.length===2?pe(E,R,L):E.projectionMatrix.copy(R.projectionMatrix),de(C,E,B)};function de(C,B,W){W===null?C.matrix.copy(B.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(B.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(B.projectionMatrix),C.projectionMatrixInverse.copy(B.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Pr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(C){l=C,f!==null&&(f.fixedFoveation=C),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=C)};let ve=null;function Te(C,B){if(h=B.getViewerPose(c||a),g=B,h!==null){let W=h.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let J=!1;W.length!==E.cameras.length&&(E.cameras.length=0,J=!0);for(let ee=0;ee<W.length;ee++){let we=W[ee],Ae=null;if(m!==null)Ae=m.getViewport(we);else{let Be=u.getViewSubImage(f,we);Ae=Be.viewport,ee===0&&(e.setRenderTargetTextures(d,Be.colorTexture,f.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(d))}let Le=F[ee];Le===void 0&&(Le=new gn,Le.layers.enable(ee),Le.viewport=new Yt,F[ee]=Le),Le.matrix.fromArray(we.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(we.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ee===0&&(E.matrix.copy(Le.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),J===!0&&E.cameras.push(Le)}}for(let W=0;W<v.length;W++){let J=y[W],ee=v[W];J!==null&&ee!==void 0&&ee.update(J,B,c||a)}ve&&ve(C,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let k=new gu;k.setAnimationLoop(Te),this.setAnimationLoop=function(C){ve=C},this.dispose=function(){}}};function Hg(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,mu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,v,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===En&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===En&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=e.get(d).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=y*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),e.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let v=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;n.uniformBlockBinding(v,b)}function c(v,y){let b=s[v.id];b===void 0&&(g(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",p));let U=y.program;n.updateUBOMapping(v,U);let R=e.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let y=u();v.__bindingPointIndex=y;let b=i.createBuffer(),U=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],b=v.uniforms,U=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,L=b.length;R<L;R++){let F=Array.isArray(b[R])?b[R]:[b[R]];for(let E=0,w=F.length;E<w;E++){let V=F[E];if(m(V,R,E,U)===!0){let $=V.__offset,ue=Array.isArray(V.value)?V.value:[V.value],N=0;for(let X=0;X<ue.length;X++){let q=ue[X],pe=_(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,$+N,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,N),N+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,b,U){let R=v.value,L=y+"_"+b;if(U[L]===void 0)return typeof R=="number"||typeof R=="boolean"?U[L]=R:U[L]=R.clone(),!0;{let F=U[L];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return U[L]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(v){let y=v.uniforms,b=0,U=16;for(let L=0,F=y.length;L<F;L++){let E=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,V=E.length;w<V;w++){let $=E[w],ue=Array.isArray($.value)?$.value:[$.value];for(let N=0,X=ue.length;N<X;N++){let q=ue[N],pe=_(q),ge=b%U;ge!==0&&U-ge<pe.boundary&&(b+=U-ge),$.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=b,b+=pe.storage}}}let R=b%U;return R>0&&(b+=U-R),v.__size=b,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ur=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,d=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this._useLegacyLights=!1,this.toneMapping=ki,this.toneMappingExposure=1;let y=this,b=!1,U=0,R=0,L=null,F=-1,E=null,w=new Yt,V=new Yt,$=null,ue=new ft(0),N=0,X=t.width,q=t.height,pe=1,ge=null,de=null,ve=new Yt(0,0,X,q),Te=new Yt(0,0,X,q),k=!1,C=new Dr,B=!1,W=!1,J=null,ee=new Ut,we=new Se,Ae=new I,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Be(){return L===null?pe:1}let D=n;function Ce(A,Z){for(let ie=0;ie<A.length;ie++){let le=A[ie],Q=t.getContext(le,Z);if(Q!==null)return Q}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",ke,!1),D===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),D=Ce(Z,A),D===null)throw Ce(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let me,be,xe,He,Fe,T,M,Y,re,_e,oe,ze,fe,Ge,qe,it,Ie,rt,ut,Ke,et,Ve,ct,mt;function zt(){me=new r0(D),be=new Qm(D,me,e),me.init(be),Ve=new Fg(D,me,be),xe=new Ng(D,me,be),He=new l0(D),Fe=new Sg,T=new Og(D,me,xe,Fe,be,Ve,He),M=new t0(y),Y=new s0(y),re=new gf(D,be),ct=new Km(D,me,re,be),_e=new o0(D,re,He,ct),oe=new d0(D,_e,re,He),ut=new u0(D,be,T),it=new e0(Fe),ze=new Eg(y,M,Y,me,be,ct,it),fe=new Hg(y,Fe),Ge=new wg,qe=new Ig(me,be),rt=new $m(y,M,Y,xe,oe,f,l),Ie=new Ug(y,oe,be),mt=new zg(D,He,be,xe),Ke=new jm(D,me,He,be),et=new a0(D,me,He,be),He.programs=ze.programs,y.capabilities=be,y.extensions=me,y.properties=Fe,y.renderLists=Ge,y.shadowMap=Ie,y.state=xe,y.info=He}zt();let ht=new Sl(y,D);this.xr=ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(X,q,!1))},this.getSize=function(A){return A.set(X,q)},this.setSize=function(A,Z,ie=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,q=Z,t.width=Math.floor(A*pe),t.height=Math.floor(Z*pe),ie===!0&&(t.style.width=A+"px",t.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(X*pe,q*pe).floor()},this.setDrawingBufferSize=function(A,Z,ie){X=A,q=Z,pe=ie,t.width=Math.floor(A*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,Z,ie,le){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,Z,ie,le),xe.viewport(w.copy(ve).multiplyScalar(pe).floor())},this.getScissor=function(A){return A.copy(Te)},this.setScissor=function(A,Z,ie,le){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,Z,ie,le),xe.scissor(V.copy(Te).multiplyScalar(pe).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(A){xe.setScissorTest(k=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(A=!0,Z=!0,ie=!0){let le=0;if(A){let Q=!1;if(L!==null){let Xe=L.texture.format;Q=Xe===lu||Xe===au||Xe===ou}if(Q){let Xe=L.texture.type,$e=Xe===Gi||Xe===Hi||Xe===jl||Xe===ps||Xe===su||Xe===ru,st=rt.getClearColor(),lt=rt.getClearAlpha(),x=st.r,S=st.g,z=st.b;$e?(m[0]=x,m[1]=S,m[2]=z,m[3]=lt,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=x,g[1]=S,g[2]=z,g[3]=lt,D.clearBufferiv(D.COLOR,0,g))}else le|=D.COLOR_BUFFER_BIT}Z&&(le|=D.DEPTH_BUFFER_BIT),ie&&(le|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Ge.dispose(),qe.dispose(),Fe.dispose(),M.dispose(),Y.dispose(),oe.dispose(),ct.dispose(),mt.dispose(),ze.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Qe),ht.removeEventListener("sessionend",St),J&&(J.dispose(),J=null),Gt.stop()};function ae(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=He.autoReset,Z=Ie.enabled,ie=Ie.autoUpdate,le=Ie.needsUpdate,Q=Ie.type;zt(),He.autoReset=A,Ie.enabled=Z,Ie.autoUpdate=ie,Ie.needsUpdate=le,Ie.type=Q}function ke(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let Z=A.target;Z.removeEventListener("dispose",ye),je(Z)}function je(A){Ye(A),Fe.remove(A)}function Ye(A){let Z=Fe.get(A).programs;Z!==void 0&&(Z.forEach(function(ie){ze.releaseProgram(ie)}),A.isShaderMaterial&&ze.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,ie,le,Q,Xe){Z===null&&(Z=Le);let $e=Q.isMesh&&Q.matrixWorld.determinant()<0,st=Zn(A,Z,ie,le,Q);xe.setMaterial(le,$e);let lt=ie.index,x=1;if(le.wireframe===!0){if(lt=_e.getWireframeAttribute(ie),lt===void 0)return;x=2}let S=ie.drawRange,z=ie.attributes.position,H=S.start*x,te=(S.start+S.count)*x;Xe!==null&&(H=Math.max(H,Xe.start*x),te=Math.min(te,(Xe.start+Xe.count)*x)),lt!==null?(H=Math.max(H,0),te=Math.min(te,lt.count)):z!=null&&(H=Math.max(H,0),te=Math.min(te,z.count));let j=te-H;if(j<0||j===1/0)return;ct.setup(Q,le,st,ie,lt);let ne,Pe=Ke;if(lt!==null&&(ne=re.get(lt),Pe=et,Pe.setIndex(ne)),Q.isMesh)le.wireframe===!0?(xe.setLineWidth(le.wireframeLinewidth*Be()),Pe.setMode(D.LINES)):Pe.setMode(D.TRIANGLES);else if(Q.isLine){let Me=le.linewidth;Me===void 0&&(Me=1),xe.setLineWidth(Me*Be()),Q.isLineSegments?Pe.setMode(D.LINES):Q.isLineLoop?Pe.setMode(D.LINE_LOOP):Pe.setMode(D.LINE_STRIP)}else Q.isPoints?Pe.setMode(D.POINTS):Q.isSprite&&Pe.setMode(D.TRIANGLES);if(Q.isBatchedMesh)Pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Pe.renderInstances(H,j,Q.count);else if(ie.isInstancedBufferGeometry){let Me=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,nt=Math.min(ie.instanceCount,Me);Pe.renderInstances(H,j,nt)}else Pe.render(H,j)};function xt(A,Z,ie){A.transparent===!0&&A.side===xn&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Yn(A,Z,ie),A.side=Vi,A.needsUpdate=!0,Yn(A,Z,ie),A.side=xn):Yn(A,Z,ie)}this.compile=function(A,Z,ie=null){ie===null&&(ie=A),p=qe.get(ie),p.init(),v.push(p),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),A!==ie&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights(y._useLegacyLights);let le=new Set;return A.traverse(function(Q){let Xe=Q.material;if(Xe)if(Array.isArray(Xe))for(let $e=0;$e<Xe.length;$e++){let st=Xe[$e];xt(st,ie,Q),le.add(st)}else xt(Xe,ie,Q),le.add(Xe)}),v.pop(),p=null,le},this.compileAsync=function(A,Z,ie=null){let le=this.compile(A,Z,ie);return new Promise(Q=>{function Xe(){if(le.forEach(function($e){Fe.get($e).currentProgram.isReady()&&le.delete($e)}),le.size===0){Q(A);return}setTimeout(Xe,10)}me.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let at=null;function wt(A){at&&at(A)}function Qe(){Gt.stop()}function St(){Gt.start()}let Gt=new gu;Gt.setAnimationLoop(wt),typeof self!="undefined"&&Gt.setContext(self),this.setAnimationLoop=function(A){at=A,ht.setAnimationLoop(A),A===null?Gt.stop():Gt.start()},ht.addEventListener("sessionstart",Qe),ht.addEventListener("sessionend",St),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Z),Z=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,Z,L),p=qe.get(A,v.length),p.init(),v.push(p),ee.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C.setFromProjectionMatrix(ee),W=this.localClippingEnabled,B=it.init(this.clippingPlanes,W),_=Ge.get(A,d.length),_.init(),d.push(_),dn(A,Z,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(ge,de),this.info.render.frame++,B===!0&&it.beginShadows();let ie=p.state.shadowsArray;if(Ie.render(ie,A,Z),B===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset(),rt.render(_,A),p.setupLights(y._useLegacyLights),Z.isArrayCamera){let le=Z.cameras;for(let Q=0,Xe=le.length;Q<Xe;Q++){let $e=le[Q];si(_,A,$e,$e.viewport)}}else si(_,A,Z);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(y,A,Z),ct.resetDefaultState(),F=-1,E=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function dn(A,Z,ie,le){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||C.intersectsSprite(A)){le&&Ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let $e=oe.update(A),st=A.material;st.visible&&_.push(A,$e,st,ie,Ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||C.intersectsObject(A))){let $e=oe.update(A),st=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ae.copy(A.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Ae.copy($e.boundingSphere.center)),Ae.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(st)){let lt=$e.groups;for(let x=0,S=lt.length;x<S;x++){let z=lt[x],H=st[z.materialIndex];H&&H.visible&&_.push(A,$e,H,ie,Ae.z,z)}}else st.visible&&_.push(A,$e,st,ie,Ae.z,null)}}let Xe=A.children;for(let $e=0,st=Xe.length;$e<st;$e++)dn(Xe[$e],Z,ie,le)}function si(A,Z,ie,le){let Q=A.opaque,Xe=A.transmissive,$e=A.transparent;p.setupLightsView(ie),B===!0&&it.setGlobalState(y.clippingPlanes,ie),Xe.length>0&&qn(Q,Xe,Z,ie),le&&xe.viewport(w.copy(le)),Q.length>0&&ri(Q,Z,ie),Xe.length>0&&ri(Xe,Z,ie),$e.length>0&&ri($e,Z,ie),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function qn(A,Z,ie,le){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let Xe=be.isWebGL2;J===null&&(J=new Ai(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?ui:Gi,minFilter:tr,samples:Xe?4:0})),y.getDrawingBufferSize(we),Xe?J.setSize(we.x,we.y):J.setSize(Fo(we.x),Fo(we.y));let $e=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(ue),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear();let st=y.toneMapping;y.toneMapping=ki,ri(A,ie,le),T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J);let lt=!1;for(let x=0,S=Z.length;x<S;x++){let z=Z[x],H=z.object,te=z.geometry,j=z.material,ne=z.group;if(j.side===xn&&H.layers.test(le.layers)){let Pe=j.side;j.side=En,j.needsUpdate=!0,es(H,ie,le,te,j,ne),j.side=Pe,j.needsUpdate=!0,lt=!0}}lt===!0&&(T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J)),y.setRenderTarget($e),y.setClearColor(ue,N),y.toneMapping=st}function ri(A,Z,ie){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Xe=A.length;Q<Xe;Q++){let $e=A[Q],st=$e.object,lt=$e.geometry,x=le===null?$e.material:le,S=$e.group;st.layers.test(ie.layers)&&es(st,Z,ie,lt,x,S)}}function es(A,Z,ie,le,Q,Xe){A.onBeforeRender(y,Z,ie,le,Q,Xe),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(y,Z,ie,le,A,Xe),Q.transparent===!0&&Q.side===xn&&Q.forceSinglePass===!1?(Q.side=En,Q.needsUpdate=!0,y.renderBufferDirect(ie,Z,le,Q,A,Xe),Q.side=Vi,Q.needsUpdate=!0,y.renderBufferDirect(ie,Z,le,Q,A,Xe),Q.side=xn):y.renderBufferDirect(ie,Z,le,Q,A,Xe),A.onAfterRender(y,Z,ie,le,Q,Xe)}function Yn(A,Z,ie){Z.isScene!==!0&&(Z=Le);let le=Fe.get(A),Q=p.state.lights,Xe=p.state.shadowsArray,$e=Q.state.version,st=ze.getParameters(A,Q.state,Xe,Z,ie),lt=ze.getProgramCacheKey(st),x=le.programs;le.environment=A.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(A.isMeshStandardMaterial?Y:M).get(A.envMap||le.environment),x===void 0&&(A.addEventListener("dispose",ye),x=new Map,le.programs=x);let S=x.get(lt);if(S!==void 0){if(le.currentProgram===S&&le.lightsStateVersion===$e)return mi(A,st),S}else st.uniforms=ze.getUniforms(A),A.onBuild(ie,st,y),A.onBeforeCompile(st,y),S=ze.acquireProgram(st,lt),x.set(lt,S),le.uniforms=st.uniforms;let z=le.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(z.clippingPlanes=it.uniform),mi(A,st),le.needsLights=gi(A),le.lightsStateVersion=$e,le.needsLights&&(z.ambientLightColor.value=Q.state.ambient,z.lightProbe.value=Q.state.probe,z.directionalLights.value=Q.state.directional,z.directionalLightShadows.value=Q.state.directionalShadow,z.spotLights.value=Q.state.spot,z.spotLightShadows.value=Q.state.spotShadow,z.rectAreaLights.value=Q.state.rectArea,z.ltc_1.value=Q.state.rectAreaLTC1,z.ltc_2.value=Q.state.rectAreaLTC2,z.pointLights.value=Q.state.point,z.pointLightShadows.value=Q.state.pointShadow,z.hemisphereLights.value=Q.state.hemi,z.directionalShadowMap.value=Q.state.directionalShadowMap,z.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,z.spotShadowMap.value=Q.state.spotShadowMap,z.spotLightMatrix.value=Q.state.spotLightMatrix,z.spotLightMap.value=Q.state.spotLightMap,z.pointShadowMap.value=Q.state.pointShadowMap,z.pointShadowMatrix.value=Q.state.pointShadowMatrix),le.currentProgram=S,le.uniformsList=null,S}function ts(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=js.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function mi(A,Z){let ie=Fe.get(A);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function Zn(A,Z,ie,le,Q){Z.isScene!==!0&&(Z=Le),T.resetTextureUnits();let Xe=Z.fog,$e=le.isMeshStandardMaterial?Z.environment:null,st=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qn,lt=(le.isMeshStandardMaterial?Y:M).get(le.envMap||$e),x=le.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,S=!!ie.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),z=!!ie.morphAttributes.position,H=!!ie.morphAttributes.normal,te=!!ie.morphAttributes.color,j=ki;le.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(j=y.toneMapping);let ne=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Pe=ne!==void 0?ne.length:0,Me=Fe.get(le),nt=p.state.lights;if(B===!0&&(W===!0||A!==E)){let Ot=A===E&&le.id===F;it.setState(le,A,Ot)}let Ue=!1;le.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==nt.state.version||Me.outputColorSpace!==st||Q.isBatchedMesh&&Me.batching===!1||!Q.isBatchedMesh&&Me.batching===!0||Q.isInstancedMesh&&Me.instancing===!1||!Q.isInstancedMesh&&Me.instancing===!0||Q.isSkinnedMesh&&Me.skinning===!1||!Q.isSkinnedMesh&&Me.skinning===!0||Q.isInstancedMesh&&Me.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Me.instancingColor===!1&&Q.instanceColor!==null||Me.envMap!==lt||le.fog===!0&&Me.fog!==Xe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==it.numPlanes||Me.numIntersection!==it.numIntersection)||Me.vertexAlphas!==x||Me.vertexTangents!==S||Me.morphTargets!==z||Me.morphNormals!==H||Me.morphColors!==te||Me.toneMapping!==j||be.isWebGL2===!0&&Me.morphTargetsCount!==Pe)&&(Ue=!0):(Ue=!0,Me.__version=le.version);let se=Me.currentProgram;Ue===!0&&(se=Yn(le,Z,Q));let ot=!1,Nt=!1,rn=!1,yt=se.getUniforms(),Rt=Me.uniforms;if(xe.useProgram(se.program)&&(ot=!0,Nt=!0,rn=!0),le.id!==F&&(F=le.id,Nt=!0),ot||E!==A){yt.setValue(D,"projectionMatrix",A.projectionMatrix),yt.setValue(D,"viewMatrix",A.matrixWorldInverse);let Ot=yt.map.cameraPosition;Ot!==void 0&&Ot.setValue(D,Ae.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&yt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Nt=!0,rn=!0)}if(Q.isSkinnedMesh){yt.setOptional(D,Q,"bindMatrix"),yt.setOptional(D,Q,"bindMatrixInverse");let Ot=Q.skeleton;Ot&&(be.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),yt.setValue(D,"boneTexture",Ot.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(yt.setOptional(D,Q,"batchingTexture"),yt.setValue(D,"batchingTexture",Q._matricesTexture,T));let Vt=ie.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0&&be.isWebGL2===!0)&&ut.update(Q,ie,se),(Nt||Me.receiveShadow!==Q.receiveShadow)&&(Me.receiveShadow=Q.receiveShadow,yt.setValue(D,"receiveShadow",Q.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Rt.envMap.value=lt,Rt.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),Nt&&(yt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Me.needsLights&&ur(Rt,rn),Xe&&le.fog===!0&&fe.refreshFogUniforms(Rt,Xe),fe.refreshMaterialUniforms(Rt,le,pe,q,J),js.upload(D,ts(Me),Rt,T)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(js.upload(D,ts(Me),Rt,T),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&yt.setValue(D,"center",Q.center),yt.setValue(D,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(D,"normalMatrix",Q.normalMatrix),yt.setValue(D,"modelMatrix",Q.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Ot=le.uniformsGroups;for(let Ft=0,On=Ot.length;Ft<On;Ft++)if(be.isWebGL2){let bt=Ot[Ft];mt.update(bt,se),mt.bind(bt,se)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return se}function ur(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function gi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,Z,ie){Fe.get(A.texture).__webglTexture=Z,Fe.get(A.depthTexture).__webglTexture=ie;let le=Fe.get(A);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ie===void 0,le.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,Z){let ie=Fe.get(A);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,ie=0){L=A,U=Z,R=ie;let le=!0,Q=null,Xe=!1,$e=!1;if(A){let lt=Fe.get(A);lt.__useDefaultFramebuffer!==void 0?(xe.bindFramebuffer(D.FRAMEBUFFER,null),le=!1):lt.__webglFramebuffer===void 0?T.setupRenderTarget(A):lt.__hasExternalTextures&&T.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);let x=A.texture;(x.isData3DTexture||x.isDataArrayTexture||x.isCompressedArrayTexture)&&($e=!0);let S=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(S[Z])?Q=S[Z][ie]:Q=S[Z],Xe=!0):be.isWebGL2&&A.samples>0&&T.useMultisampledRTT(A)===!1?Q=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(S)?Q=S[ie]:Q=S,w.copy(A.viewport),V.copy(A.scissor),$=A.scissorTest}else w.copy(ve).multiplyScalar(pe).floor(),V.copy(Te).multiplyScalar(pe).floor(),$=k;if(xe.bindFramebuffer(D.FRAMEBUFFER,Q)&&be.drawBuffers&&le&&xe.drawBuffers(A,Q),xe.viewport(w),xe.scissor(V),xe.setScissorTest($),Xe){let lt=Fe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt.__webglTexture,ie)}else if($e){let lt=Fe.get(A.texture),x=Z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,ie||0,x)}F=-1},this.readRenderTargetPixels=function(A,Z,ie,le,Q,Xe,$e){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(st=st[$e]),st){xe.bindFramebuffer(D.FRAMEBUFFER,st);try{let lt=A.texture,x=lt.format,S=lt.type;if(x!==jn&&Ve.convert(x)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let z=S===ui&&(me.has("EXT_color_buffer_half_float")||be.isWebGL2&&me.has("EXT_color_buffer_float"));if(S!==Gi&&Ve.convert(S)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(S===zn&&(be.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float")))&&!z){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-le&&ie>=0&&ie<=A.height-Q&&D.readPixels(Z,ie,le,Q,Ve.convert(x),Ve.convert(S),Xe)}finally{let lt=L!==null?Fe.get(L).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,lt)}}},this.copyFramebufferToTexture=function(A,Z,ie=0){let le=Math.pow(2,-ie),Q=Math.floor(Z.image.width*le),Xe=Math.floor(Z.image.height*le);T.setTexture2D(Z,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,A.x,A.y,Q,Xe),xe.unbindTexture()},this.copyTextureToTexture=function(A,Z,ie,le=0){let Q=Z.image.width,Xe=Z.image.height,$e=Ve.convert(ie.format),st=Ve.convert(ie.type);T.setTexture2D(ie,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,ie.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,ie.unpackAlignment),Z.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,A.x,A.y,Q,Xe,$e,st,Z.image.data):Z.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,A.x,A.y,Z.mipmaps[0].width,Z.mipmaps[0].height,$e,Z.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,le,A.x,A.y,$e,st,Z.image),le===0&&ie.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),xe.unbindTexture()},this.copyTextureToTexture3D=function(A,Z,ie,le,Q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Xe=A.max.x-A.min.x+1,$e=A.max.y-A.min.y+1,st=A.max.z-A.min.z+1,lt=Ve.convert(le.format),x=Ve.convert(le.type),S;if(le.isData3DTexture)T.setTexture3D(le,0),S=D.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)T.setTexture2DArray(le,0),S=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,le.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,le.unpackAlignment);let z=D.getParameter(D.UNPACK_ROW_LENGTH),H=D.getParameter(D.UNPACK_IMAGE_HEIGHT),te=D.getParameter(D.UNPACK_SKIP_PIXELS),j=D.getParameter(D.UNPACK_SKIP_ROWS),ne=D.getParameter(D.UNPACK_SKIP_IMAGES),Pe=ie.isCompressedTexture?ie.mipmaps[Q]:ie.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,A.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,A.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,A.min.z),ie.isDataTexture||ie.isData3DTexture?D.texSubImage3D(S,Q,Z.x,Z.y,Z.z,Xe,$e,st,lt,x,Pe.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(S,Q,Z.x,Z.y,Z.z,Xe,$e,st,lt,Pe.data)):D.texSubImage3D(S,Q,Z.x,Z.y,Z.z,Xe,$e,st,lt,x,Pe),D.pixelStorei(D.UNPACK_ROW_LENGTH,z),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,H),D.pixelStorei(D.UNPACK_SKIP_PIXELS,te),D.pixelStorei(D.UNPACK_SKIP_ROWS,j),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ne),Q===0&&le.generateMipmaps&&D.generateMipmap(S),xe.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){U=0,R=0,L=null,xe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ql?"display-p3":"srgb",t.unpackColorSpace=Ht.workingColorSpace===ua?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Kt?gs:hu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gs?Kt:Qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},bl=class extends Ur{};bl.prototype.isWebGL1Renderer=!0;var rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zi=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new I,Nr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},An=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,gr=new I,Vs=new I,Ws=new I,Xs=new Se,xr=new Se,Eu=new Ut,yo=new I,_r=new I,vo=new I,Bh=new Se,$a=new Se,Hh=new Se,In=class extends Dt{constructor(e=new An){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yo(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new Nr(n,3,0,!1)),Gs.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Eu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Mo(yo.set(-.5,-.5,0),Ws,a,Vs,s,r),Mo(_r.set(.5,-.5,0),Ws,a,Vs,s,r),Mo(vo.set(.5,.5,0),Ws,a,Vs,s,r),Bh.set(0,0),$a.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(yo,_r,vo,!1,gr);if(o===null&&(Mo(_r.set(-.5,.5,0),Ws,a,Vs,s,r),$a.set(0,1),o=e.ray.intersectTriangle(yo,vo,_r,!1,gr),o===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:fs.getInterpolation(gr,yo,_r,vo,Bh,$a,Hh,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mo(i,e,t,n,s,r){Xs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Xs.x-s*Xs.y,xr.y=s*Xs.x+r*Xs.y):xr.copy(Xs),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Eu)}var wl=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=mn,h=mn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new Ut,zh=new Ut,Eo=[],kh=new Ri,kg=new Ut,yr=new ce,vr=new Ci,or=class extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),kh.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),vr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),zh.multiplyMatrices(n,qs),yr.matrixWorld=zh,yr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Fr=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gh=new I,Vh=new I,Wh=new Ut,Ka=new ir,So=new Ci,Zo=class extends Dt{constructor(e=new $t,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gh.fromBufferAttribute(t,s-1),Vh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gh.distanceTo(Vh);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;Wh.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,u=new I,f=new I,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let d=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=m){let U=g.getX(y),R=g.getX(y+1);if(c.fromBufferAttribute(p,U),h.fromBufferAttribute(p,R),Ka.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let F=e.ray.origin.distanceTo(f);F<e.near||F>e.far||t.push({distance:F,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=m){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),Ka.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var Br=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xh=new Ut,Tl=new ir,bo=new Ci,wo=new I,Jo=class extends Dt{constructor(e=new $t,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Xh.copy(s).invert(),Tl.copy(e.ray).applyMatrix4(Xh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,_=m;g<_;g++){let p=c.getX(g);wo.fromBufferAttribute(u,p),qh(wo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,_=m;g<_;g++)wo.fromBufferAttribute(u,g),qh(wo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qh(i,e,t,n,s,r,a){let o=Tl.distanceSqToPoint(i);if(o<t){let l=new I;Tl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ni=class extends Sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new Ut;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(an(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(an(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Hr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var To=new I,ja=new ic,Qa=new ic,el=new ic,zr=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),c=To);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),Qa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),el.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),el.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),Qa.calc(l),el.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Gg(i,e){let t=1-i;return t*t*e}function Vg(i,e){return 2*(1-i)*i*e}function Wg(i,e){return i*i*e}function Tr(i,e,t,n){return Gg(i,e)+Vg(i,t)+Wg(i,n)}function Xg(i,e){let t=1-i;return t*t*t*e}function qg(i,e){let t=1-i;return 3*t*t*i*e}function Yg(i,e){return 3*(1-i)*i*i*e}function Zg(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return Xg(i,e)+qg(i,t)+Yg(i,n)+Zg(i,s)}var $o=class extends kn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends kn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y),Ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends kn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends kn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends kn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends kn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y),Tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,l.x,c.x,h.x,u.x),Yh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:zr,CubicBezierCurve:$o,CubicBezierCurve3:Rl,EllipseCurve:Hr,LineCurve:Ko,LineCurve3:Cl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Pl,SplineCurve:Qo}),Ll=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},xs=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new jo(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $o(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Hr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ji=class i extends $t{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,f=new Se,m=new I,g=new I,_=new I,p=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,m.x=d*1,m.y=-p,m.z=d*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*s,b=Math.sin(y),U=Math.cos(y);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*b,u.y=e[R].y,u.z=e[R].x*U,a.push(u.x,u.y,u.z),f.x=v/t,f.y=R/(e.length-1),o.push(f.x,f.y);let L=l[3*R+0]*b,F=l[3*R+1],E=l[3*R+0]*U;c.push(L,F,E)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,U=b,R=b+e.length,L=b+e.length+1,F=b+1;r.push(U,R,F),r.push(L,F,R)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Gn=class i extends Ji{constructor(e=1,t=1,n=4,s=8){let r=new xs;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Vn=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,_=[],p=n/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(m,2));function v(){let b=new I,U=new I,R=0,L=(t-e)/n;for(let F=0;F<=r;F++){let E=[],w=F/r,V=w*(t-e)+e;for(let $=0;$<=s;$++){let ue=$/s,N=ue*l+o,X=Math.sin(N),q=Math.cos(N);U.x=V*X,U.y=-w*n+p,U.z=V*q,u.push(U.x,U.y,U.z),b.set(X,L,q).normalize(),f.push(b.x,b.y,b.z),m.push(ue,1-w),E.push(g++)}_.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let w=_[E][F],V=_[E+1][F],$=_[E+1][F+1],ue=_[E][F+1];h.push(w,V,ue),h.push(V,$,ue),R+=6}c.addGroup(d,R,0),d+=R}function y(b){let U=g,R=new Se,L=new I,F=0,E=b===!0?e:t,w=b===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),g++;let V=g;for(let $=0;$<=s;$++){let N=$/s*l+o,X=Math.cos(N),q=Math.sin(N);L.x=E*q,L.y=p*w,L.z=E*X,u.push(L.x,L.y,L.z),f.push(0,w,0),R.x=X*.5+.5,R.y=q*.5*w+.5,m.push(R.x,R.y),g++}for(let $=0;$<s;$++){let ue=U+$,N=V+$;b===!0?h.push(N,N+1,ue):h.push(N+1,N,ue),F+=3}c.addGroup(d,F,b===!0?1:2),d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends At{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ea=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,b=new I,U=new I;for(let R=0;R<t.length;R+=3)m(t[R+0],y),m(t[R+1],b),m(t[R+2],U),l(y,b,U,v)}function l(v,y,b,U){let R=U+1,L=[];for(let F=0;F<=R;F++){L[F]=[];let E=v.clone().lerp(b,F/R),w=y.clone().lerp(b,F/R),V=R-F;for(let $=0;$<=V;$++)$===0&&F===R?L[F][$]=E:L[F][$]=E.clone().lerp(w,$/V)}for(let F=0;F<R;F++)for(let E=0;E<2*(R-F)-1;E++){let w=Math.floor(E/2);E%2===0?(f(L[F][w+1]),f(L[F+1][w]),f(L[F][w])):(f(L[F][w+1]),f(L[F+1][w+1]),f(L[F+1][w]))}}function c(v){let y=new I;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=p(v)/2/Math.PI+.5,U=d(v)/Math.PI+.5;a.push(b,1-U)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],U=a[v+4],R=Math.max(y,b,U),L=Math.min(y,b,U);R>.9&&L<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),U<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new I,y=new I,b=new I,U=new I,R=new Se,L=new Se,F=new Se;for(let E=0,w=0;E<r.length;E+=9,w+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),R.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),F.set(a[w+4],a[w+5]),U.copy(v).add(y).add(b).divideScalar(3);let V=p(U);_(R,w+0,v,V),_(L,w+2,y,V),_(F,w+4,b,V)}}function _(v,y,b,U){U<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=U/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var fi=class extends xs{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xs().fromJSON(s))}return this}},Jg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Su(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,m;if(n&&(r=ex(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return kr(r,a,t,o,l,m,0),a}};function Su(i,e,t,n,s){let r,a;if(s===ux(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Zh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Zh(r,i[r],i[r+1],a);return a&&fa(a,a.next)&&(Vr(a),a=a.next),a}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fa(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Kg(i,n,s,r):$g(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jg(ys(i),e,t),kr(i,e,t,n,s,r,2)):a===2&&Qg(i,e,t,n,s,r):kr(ys(i),e,t,n,s,r,1);break}}}function $g(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Js(s,o,r,l,a,c,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,d=Dl(m,g,e,t,n),v=Dl(_,p,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=d&&b&&b.z<=v;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Js(o,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Js(o,h,l,u,c,f,b.x,b.y)&&Jt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Js(o,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Js(o,h,l,u,c,f,b.x,b.y)&&Jt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!fa(s,r)&&bu(s,n,n.next,r)&&Gr(s,r)&&Gr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Vr(n),Vr(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function Qg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lx(a,o)){let l=wu(a,o);a=ys(a,a.next),l=ys(l,l.next),kr(a,e,t,n,s,r,0),kr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ex(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Su(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ax(c));for(s.sort(tx),r=0;r<s.length;r++)t=nx(s[r],t);return t}function tx(i,e){return i.x-e.x}function nx(i,e){let t=ix(i,e);if(!t)return e;let n=wu(t,i);return ys(n,n.next),ys(t,t.next)}function ix(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Js(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Gr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&sx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function sx(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function rx(i,e,t,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ax(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Js(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function lx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cx(i,e)&&(Gr(i,e)&&Gr(e,i)&&hx(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||fa(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fa(i,e){return i.x===e.x&&i.y===e.y}function bu(i,e,t,n){let s=Ro(Jt(i,e,t)),r=Ro(Jt(i,e,n)),a=Ro(Jt(t,n,i)),o=Ro(Jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ao(i,t,e)||r===0&&Ao(i,n,e)||a===0&&Ao(t,i,n)||o===0&&Ao(t,e,n))}function Ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ro(i){return i>0?1:i<0?-1:0}function cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gr(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function hx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wu(i,e){let t=new Ul(i.i,i.x,i.y),n=new Ul(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zh(i,e,t,n){let s=new Ul(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jh(e),$h(n,e);let a=e.length;t.forEach(Jh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$h(n,t[l]);let o=Jg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $h(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Pi=class i extends $t{constructor(e=new fi([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:dx,y,b=!1,U,R,L,F;d&&(y=d.getSpacedPoints(h),b=!0,f=!1,U=d.computeFrenetFrames(h,!1),R=new I,L=new I,F=new I),f||(p=0,m=0,g=0,_=0);let E=o.extractPoints(c),w=E.shape,V=E.holes;if(!Rr.isClockWise(w)){w=w.reverse();for(let D=0,Ce=V.length;D<Ce;D++){let me=V[D];Rr.isClockWise(me)&&(V[D]=me.reverse())}}let ue=Rr.triangulateShape(w,V),N=w;for(let D=0,Ce=V.length;D<Ce;D++){let me=V[D];w=w.concat(me)}function X(D,Ce,me){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(Ce,me)}let q=w.length,pe=ue.length;function ge(D,Ce,me){let be,xe,He,Fe=D.x-Ce.x,T=D.y-Ce.y,M=me.x-D.x,Y=me.y-D.y,re=Fe*Fe+T*T,_e=Fe*Y-T*M;if(Math.abs(_e)>Number.EPSILON){let oe=Math.sqrt(re),ze=Math.sqrt(M*M+Y*Y),fe=Ce.x-T/oe,Ge=Ce.y+Fe/oe,qe=me.x-Y/ze,it=me.y+M/ze,Ie=((qe-fe)*Y-(it-Ge)*M)/(Fe*Y-T*M);be=fe+Fe*Ie-D.x,xe=Ge+T*Ie-D.y;let rt=be*be+xe*xe;if(rt<=2)return new Se(be,xe);He=Math.sqrt(rt/2)}else{let oe=!1;Fe>Number.EPSILON?M>Number.EPSILON&&(oe=!0):Fe<-Number.EPSILON?M<-Number.EPSILON&&(oe=!0):Math.sign(T)===Math.sign(Y)&&(oe=!0),oe?(be=-T,xe=Fe,He=Math.sqrt(re)):(be=Fe,xe=T,He=Math.sqrt(re/2))}return new Se(be/He,xe/He)}let de=[];for(let D=0,Ce=N.length,me=Ce-1,be=D+1;D<Ce;D++,me++,be++)me===Ce&&(me=0),be===Ce&&(be=0),de[D]=ge(N[D],N[me],N[be]);let ve=[],Te,k=de.concat();for(let D=0,Ce=V.length;D<Ce;D++){let me=V[D];Te=[];for(let be=0,xe=me.length,He=xe-1,Fe=be+1;be<xe;be++,He++,Fe++)He===xe&&(He=0),Fe===xe&&(Fe=0),Te[be]=ge(me[be],me[He],me[Fe]);ve.push(Te),k=k.concat(Te)}for(let D=0;D<p;D++){let Ce=D/p,me=m*Math.cos(Ce*Math.PI/2),be=g*Math.sin(Ce*Math.PI/2)+_;for(let xe=0,He=N.length;xe<He;xe++){let Fe=X(N[xe],de[xe],be);ee(Fe.x,Fe.y,-me)}for(let xe=0,He=V.length;xe<He;xe++){let Fe=V[xe];Te=ve[xe];for(let T=0,M=Fe.length;T<M;T++){let Y=X(Fe[T],Te[T],be);ee(Y.x,Y.y,-me)}}}let C=g+_;for(let D=0;D<q;D++){let Ce=f?X(w[D],k[D],C):w[D];b?(L.copy(U.normals[0]).multiplyScalar(Ce.x),R.copy(U.binormals[0]).multiplyScalar(Ce.y),F.copy(y[0]).add(L).add(R),ee(F.x,F.y,F.z)):ee(Ce.x,Ce.y,0)}for(let D=1;D<=h;D++)for(let Ce=0;Ce<q;Ce++){let me=f?X(w[Ce],k[Ce],C):w[Ce];b?(L.copy(U.normals[D]).multiplyScalar(me.x),R.copy(U.binormals[D]).multiplyScalar(me.y),F.copy(y[D]).add(L).add(R),ee(F.x,F.y,F.z)):ee(me.x,me.y,u/h*D)}for(let D=p-1;D>=0;D--){let Ce=D/p,me=m*Math.cos(Ce*Math.PI/2),be=g*Math.sin(Ce*Math.PI/2)+_;for(let xe=0,He=N.length;xe<He;xe++){let Fe=X(N[xe],de[xe],be);ee(Fe.x,Fe.y,u+me)}for(let xe=0,He=V.length;xe<He;xe++){let Fe=V[xe];Te=ve[xe];for(let T=0,M=Fe.length;T<M;T++){let Y=X(Fe[T],Te[T],be);b?ee(Y.x,Y.y+y[h-1].y,y[h-1].x+me):ee(Y.x,Y.y,u+me)}}}B(),W();function B(){let D=s.length/3;if(f){let Ce=0,me=q*Ce;for(let be=0;be<pe;be++){let xe=ue[be];we(xe[2]+me,xe[1]+me,xe[0]+me)}Ce=h+p*2,me=q*Ce;for(let be=0;be<pe;be++){let xe=ue[be];we(xe[0]+me,xe[1]+me,xe[2]+me)}}else{for(let Ce=0;Ce<pe;Ce++){let me=ue[Ce];we(me[2],me[1],me[0])}for(let Ce=0;Ce<pe;Ce++){let me=ue[Ce];we(me[0]+q*h,me[1]+q*h,me[2]+q*h)}}n.addGroup(D,s.length/3-D,0)}function W(){let D=s.length/3,Ce=0;J(N,Ce),Ce+=N.length;for(let me=0,be=V.length;me<be;me++){let xe=V[me];J(xe,Ce),Ce+=xe.length}n.addGroup(D,s.length/3-D,1)}function J(D,Ce){let me=D.length;for(;--me>=0;){let be=me,xe=me-1;xe<0&&(xe=D.length-1);for(let He=0,Fe=h+p*2;He<Fe;He++){let T=q*He,M=q*(He+1),Y=Ce+be+T,re=Ce+xe+T,_e=Ce+xe+M,oe=Ce+be+M;Ae(Y,re,_e,oe)}}}function ee(D,Ce,me){l.push(D),l.push(Ce),l.push(me)}function we(D,Ce,me){Le(D),Le(Ce),Le(me);let be=s.length/3,xe=v.generateTopUV(n,s,be-3,be-2,be-1);Be(xe[0]),Be(xe[1]),Be(xe[2])}function Ae(D,Ce,me,be){Le(D),Le(Ce),Le(be),Le(Ce),Le(me),Le(be);let xe=s.length/3,He=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Be(He[0]),Be(He[1]),Be(He[3]),Be(He[1]),Be(He[2]),Be(He[3])}function Le(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Be(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,e.options)}},dx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(f,1-g),new Se(_,1-d)]:[new Se(o,1-l),new Se(h,1-u),new Se(m,1-g),new Se(p,1-d)]}};function fx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ta=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var na=class i extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,m=new I,g=new Se;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let d=r+p/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let d=0;d<n;d++){let v=d+p,y=v,b=v+n+1,U=v+n+2,R=v+1;o.push(y,b,R),o.push(b,U,R)}}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wn=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){let v=[],y=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let U=0;U<=t;U++){let R=U/t;u.x=-e*Math.cos(s+R*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+R*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(R+b,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let y=h[d][v+1],b=h[d][v],U=h[d+1][v],R=h[d+1][v+1];(d!==0||a>0)&&m.push(y,b,R),(d!==n-1||l<Math.PI)&&m.push(b,U,R)}this.setIndex(m),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ia=class i extends ea{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Oe=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pi=class extends Oe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-n;break;case Kc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*n-t;break;case Kc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,d=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*_+.5*g,b=m*p-m*_;for(let U=0;U!==o;++U)r[U]=d*a[h+U]+v*a[c+U]+y*a[l+U]+b*a[u+U];return r}},Ol=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Fl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Lo;var vs=class extends ii{};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Io;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ii{};Bl.prototype.ValueTypeName="color";var Hl=class extends ii{};Hl.prototype.ValueTypeName="number";var zl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends ii{InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.DefaultInterpolation=Lo;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ii{};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Io;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ii{};kl.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},mx=new Gl,Es=class{constructor(e){this.manager=e!==void 0?e:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Vl=class extends Error{constructor(e,t){super(e),this.response=t}},Wl=class extends Es{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=sa.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,_=0,p=new ReadableStream({start(d){v();function v(){u.read().then(({done:y,value:b})=>{if(y)d.close();else{_+=b.byteLength;let U=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let R=0,L=h.length;R<L;R++){let F=h[R];F.onProgress&&F.onProgress(U)}d.enqueue(b),v()}})}}});return new Response(p)}else throw new Vl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{sa.add(e,c);let h=Ei[e];delete Ei[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xl=class extends Es{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=sa.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ir("img");function l(){h(),sa.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ra=class extends Es{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new wl,o=new Wl(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Un,a.wrapT=c.wrapT!==void 0?c.wrapT:Un,a.magFilter=c.magFilter!==void 0?c.magFilter:pn,a.minFilter=c.minFilter!==void 0?c.minFilter:pn,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=tr),c.mipmapCount===1&&(a.minFilter=pn),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,s),a}},oa=class extends Es{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,a=new Xl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},lr=class extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tl=new Ut,Kh=new I,jh=new I,aa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qh=new Ut,Mr=new I,nl=new I,ql=class extends aa{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),nl.copy(n.position),nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nl),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}},$i=class extends Xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yl=class extends aa{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sc="\\[\\]\\.:\\/",gx=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",xx="[^"+sc.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",rc),yx=/(WCOD+)?/.source.replace("WCOD",xx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Ex=new RegExp("^"+_x+yx+vx+Mx+"$"),Sx=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=Ex.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Zl;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var la=class{constructor(e,t,n=0,s=1/0){this.ray=new ir(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(eu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,n,t);return n.sort(eu),n}};function eu(i,e){return i.distance-e.distance}function Jl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Jl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);var ma=class extends ra{constructor(e){super(e),this.type=ui}parse(e){let a=function(F,E){switch(F){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(E||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(E||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(E||""))}},h=`
`,u=function(F,E,w){E=E||1024;let $=F.pos,ue=-1,N=0,X="",q=String.fromCharCode.apply(null,new Uint16Array(F.subarray($,$+128)));for(;0>(ue=q.indexOf(h))&&N<E&&$<F.byteLength;)X+=q,N+=q.length,$+=128,q+=String.fromCharCode.apply(null,new Uint16Array(F.subarray($,$+128)));return-1<ue?(w!==!1&&(F.pos+=N+ue+1),X+q.slice(0,ue)):!1},f=function(F){let E=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,$=/^\s*FORMAT=(\S+)\s*$/,ue=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},X,q;for((F.pos>=F.byteLength||!(X=u(F)))&&a(1,"no header found"),(q=X.match(E))||a(3,"bad initial token"),N.valid|=1,N.programtype=q[1],N.string+=X+`
`;X=u(F),X!==!1;){if(N.string+=X+`
`,X.charAt(0)==="#"){N.comments+=X+`
`;continue}if((q=X.match(w))&&(N.gamma=parseFloat(q[1])),(q=X.match(V))&&(N.exposure=parseFloat(q[1])),(q=X.match($))&&(N.valid|=2,N.format=q[1]),(q=X.match(ue))&&(N.valid|=4,N.height=parseInt(q[1],10),N.width=parseInt(q[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},m=function(F,E,w){let V=E;if(V<8||V>32767||F[0]!==2||F[1]!==2||F[2]&128)return new Uint8Array(F);V!==(F[2]<<8|F[3])&&a(3,"wrong scanline width");let $=new Uint8Array(4*E*w);$.length||a(4,"unable to allocate buffer space");let ue=0,N=0,X=4*V,q=new Uint8Array(4),pe=new Uint8Array(X),ge=w;for(;ge>0&&N<F.byteLength;){N+4>F.byteLength&&a(1),q[0]=F[N++],q[1]=F[N++],q[2]=F[N++],q[3]=F[N++],(q[0]!=2||q[1]!=2||(q[2]<<8|q[3])!=V)&&a(3,"bad rgbe scanline format");let de=0,ve;for(;de<X&&N<F.byteLength;){ve=F[N++];let k=ve>128;if(k&&(ve-=128),(ve===0||de+ve>X)&&a(3,"bad scanline data"),k){let C=F[N++];for(let B=0;B<ve;B++)pe[de++]=C}else pe.set(F.subarray(N,N+ve),de),de+=ve,N+=ve}let Te=V;for(let k=0;k<Te;k++){let C=0;$[ue]=pe[k+C],C+=V,$[ue+1]=pe[k+C],C+=V,$[ue+2]=pe[k+C],C+=V,$[ue+3]=pe[k+C],ue+=4}ge--}return $},g=function(F,E,w,V){let $=F[E+3],ue=Math.pow(2,$-128)/255;w[V+0]=F[E+0]*ue,w[V+1]=F[E+1]*ue,w[V+2]=F[E+2]*ue,w[V+3]=1},_=function(F,E,w,V){let $=F[E+3],ue=Math.pow(2,$-128)/255;w[V+0]=qr.toHalfFloat(Math.min(F[E+0]*ue,65504)),w[V+1]=qr.toHalfFloat(Math.min(F[E+1]*ue,65504)),w[V+2]=qr.toHalfFloat(Math.min(F[E+2]*ue,65504)),w[V+3]=qr.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let d=f(p),v=d.width,y=d.height,b=m(p.subarray(p.pos),v,y),U,R,L;switch(this.type){case zn:L=b.length/4;let F=new Float32Array(L*4);for(let w=0;w<L;w++)g(b,w*4,F,w*4);U=F,R=zn;break;case ui:L=b.length/4;let E=new Uint16Array(L*4);for(let w=0;w<L;w++)_(b,w*4,E,w*4);U=E,R=ui;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:U,header:d.string,gamma:d.gamma,exposure:d.exposure,type:R}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case zn:case ui:a.colorSpace=Qn,a.minFilter=pn,a.magFilter=pn,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};var Yr=new I;function Xn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yr.copy(e),Yr[n]=0,Yr.normalize();let c=.5*a/(a+o),h=1-Yr.angleTo(i)/l;return Math.sign(Yr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Rn=class extends Je{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,g=new I,_=.5/s;for(let p=0,d=0;p<h.length;p+=3,d+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*r,h[p+1]=c.y*Math.sign(o.y)+l.y*r,h[p+2]=c.z*Math.sign(o.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[d+0]=Xn(g,l,"z","y",r,n),f[d+1]=1-Xn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Xn(g,l,"z","y",r,n),f[d+1]=1-Xn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-Xn(g,l,"x","z",r,e),f[d+1]=Xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Xn(g,l,"x","z",r,e),f[d+1]=1-Xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-Xn(g,l,"x","y",r,e),f[d+1]=1-Xn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=Xn(g,l,"x","y",r,e),f[d+1]=1-Xn(g,l,"y","x",r,t);break}}};function bx(i,e){let t=new fi(i.map(n=>new Se(n[0],n[1])));for(let n of e||[])t.holes.push(new xs(n.map(s=>new Se(s[0],s[1]))));return t}function Qt(i,e,t,n,s){let r=n===void 0?Math.min(.0018,e*.12):n,a=new Pi(bx(i,s),{depth:Math.max(5e-4,e-2*r),bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:10});a.translate(0,0,-Math.max(5e-4,e-2*r)/2),a.rotateY(Math.PI/2),a.computeVertexNormals();let o=new ce(a,t);return o.castShadow=!0,o}function Cn(i,e,t,n,s,r,a,o){let l=new At(e,i,n-t,a||20,1,!!o);l.rotateX(-Math.PI/2),l.translate(0,s,-(t+n)/2);let c=new ce(l,r);return c.castShadow=!0,c}function oc(i,e,t,n,s){let r=new Ji(i.map(o=>new Se(o[0],o[1])),s||24);r.rotateX(-Math.PI/2),r.translate(0,t,-e);let a=new ce(r,n);return a.castShadow=!0,a}function sn(i,e,t,n,s,r,a){let o=new ce(new Je(i,e,t),n);return o.position.set(s,r,-a),o.castShadow=!0,o}function Tu(i){let e=i.mats,t={};{let c=new pt,h=new pt;h.add(Qt([[0,-.034],[.186,-.034],[.186,-.013],[.18,-.0062],[.006,-.0062],[0,-.0105]],.0255,e.nitride));for(let g=0;g<7;g++)h.add(sn(.0262,.021,.0011,e.dark,0,-.02,.009+g*.0042));for(let g=0;g<5;g++)h.add(sn(.0262,.016,.0011,e.dark,0,-.022,.15+g*.004));h.add(sn(.004,.0085,.042,e.bore,.0112,-.0105,.083)),h.add(sn(.012,.007,.04,e.barrelSteel,.004,-.011,.083));for(let g of[-.0046,.0046])h.add(sn(.0034,.0062,.007,e.nitride,g,-.0031,.012));h.add(sn(.0034,.0052,.0035,e.nitride,0,-.0034,.176));{let g=new ce(new Vn(.0017,16),e.white);g.position.set(0,-.0019,-.1741),h.add(g)}for(let g of[-.0046,.0046]){let _=new ce(new jt(.0012,.004),e.white);_.position.set(g*.55,-.0035,-.0084),h.add(_)}h.add(Cn(.0058,.0058,.186,.1868,-.0215,e.barrelSteel,18));{let g=new ce(new Vn(.0046,16),e.bore);g.position.set(0,-.0215,-.1869),h.add(g)}c.add(h);let u=[[.004,-.0335],[.17,-.0335],[.17,-.046],[.119,-.046],[.119,-.051],[.117,-.071],[.11,-.079],[.074,-.079],[.067,-.074],[.063,-.09],[.057,-.105],[.05,-.12],[.043,-.139],[.04,-.146],[-.022,-.146],[-.026,-.139],[-.018,-.1],[-.01,-.065],[-.006,-.052],[-.017,-.045],[-.015,-.039],[.004,-.039]];c.add(Qt(u,.0285,e.polymer,.002,[[[.107,-.05],[.107,-.071],[.076,-.071],[.07,-.061],[.07,-.05]]])),c.add(Qt([[-.023,-.1],[.06,-.1],[.044,-.142],[-.024,-.142]],.0302,e.polymerStip,.0015)),c.add(sn(.028,.006,.066,e.polymer,0,-.149,.009));for(let g=0;g<3;g++)c.add(sn(.0288,.0022,.014,e.dark,0,-.039-.0035*g,.155-g*.002));{let g=Qt([[.086,-.05],[.09,-.05],[.088,-.068],[.083,-.066]],.006,e.polymer,.001);c.add(g)}c.add(sn(.0292,.005,.009,e.nitride,0,-.041,.062));let f=new Dt;f.position.set(0,-.0215,-.19),c.add(f);let m=new Dt;m.position.set(.014,-.012,-.08),c.add(m),t.pistola={g:c,slide:h,muz:f,ej:m,h:.0215,hip:[.16,-.17,-.42],ads:[0,0,-.48],rot:-.05,travel:.045}}{let c=new pt,h=new pt;c.add(Qt([[0,-.012],[.2,-.012],[.2,-.06],[.165,-.064],[.045,-.064],[0,-.058]],.0325,e.blued,.002)),c.add(sn(.004,.02,.065,e.bore,.0163,-.03,.11)),c.add(Qt([[.035,-.064],[.13,-.064],[.125,-.071],[.11,-.088],[.06,-.088],[.04,-.072]],.018,e.blued,.0015,[[[.105,-.068],[.1,-.082],[.07,-.082],[.065,-.068]]])),c.add(Qt([[.084,-.066],[.088,-.066],[.085,-.081],[.081,-.079]],.006,e.blued,.001)),c.add(Cn(.0108,.0103,.19,.67,-.022,e.blued,24));{let g=new ce(new Vn(.0092,18),e.bore);g.position.set(0,-.022,-.6705),c.add(g)}c.add(sn(.0075,.0022,.47,e.blued,0,-.0095,.435));for(let g=0;g<14;g++)c.add(sn(.0045,.0028,.004,e.blued,0,-.0118,.22+g*.032));{let g=new ce(new Wn(.0021,12,8),e.brassBright);g.position.set(0,-.0028,-.662),c.add(g)}c.add(Cn(.0112,.0112,.19,.6,-.047,e.blued,20)),c.add(Cn(.0125,.0125,.598,.615,-.047,e.blued,20)),h.add(Qt([[.29,-.032],[.47,-.032],[.475,-.04],[.475,-.063],[.468,-.068],[.295,-.068],[.29,-.06]],.046,e.walnut,.006));for(let g=0;g<9;g++)h.add(sn(.0465,.002,.004,e.walnutDark,0,-.05,.31+g*.018));c.add(h);let u=[Qt([[0,-.016],[-.03,-.018],[-.33,-.032],[-.36,-.034],[-.36,-.152],[-.33,-.154],[-.13,-.094],[-.085,-.098],[-.055,-.125],[-.03,-.122],[-.022,-.09],[0,-.064]],.041,e.walnut,.005),Qt([[-.36,-.033],[-.385,-.033],[-.385,-.153],[-.36,-.153]],.043,e.rubber,.004)];for(let g of u)c.add(g);let f=new Dt;f.position.set(0,-.022,-.675),c.add(f);let m=new Dt;m.position.set(.02,-.03,-.11),c.add(m),t.escopeta={g:c,stock:u,pump:h,muz:f,ej:m,h:.022,hip:[.155,-.175,-.2],ads:[0,0,-.2],rot:-.035,travel:.085}}{let c=new pt,h=new pt,u=-.068;c.add(Qt([[0,-.044],[.185,-.044],[.185,-.085],[.012,-.085],[0,-.078]],.0285,e.anod,.0016));for(let _=0;_<44;_++)c.add(sn(.021,.0034,.0052,e.anod,0,-.0418,.008+_*.0099));c.add(sn(.003,.012,.045,e.bore,.0145,-.066,.1)),c.add(sn(.002,.013,.05,e.anod,.0158,-.066,.1)),c.add(Cn(.0055,.0055,.02,.045,-.074,e.anod,12).translateX(.017)),h.add(Qt([[-.03,-.05],[.01,-.05],[.01,-.056],[-.03,-.056]],.05,e.anod,.002)),c.add(h);{let _=Cn(.0225,.0225,.185,.45,u+.003,e.anod,8);_.rotation.z=Math.PI/8,c.add(_)}for(let _ of[-1,1])for(let p=0;p<5;p++)c.add(sn(.002,.006,.03,e.bore,_*.0205,u+.003,.22+p*.045));c.add(Cn(.0085,.0082,.45,.58,u,e.blued,16)),c.add(Cn(.0105,.0105,.58,.624,u,e.blued,16));for(let _=0;_<4;_++){let p=sn(.0022,.022,.028,e.bore,0,u,.6);p.rotation.z=_*Math.PI/4,p.position.set(0,u,-.603),c.add(p)}{let _=new ce(new Vn(.0068,14),e.bore);_.position.set(0,u,-.6245),c.add(_)}c.add(Qt([[.005,-.085],[.16,-.085],[.16,-.1],[.125,-.104],[.125,-.135],[.07,-.135],[.07,-.104],[.04,-.104],[.005,-.098]],.0275,e.anod,.0016)),c.add(Qt([[.035,-.104],[.07,-.104],[.07,-.12],[.06,-.126],[.03,-.122]],.02,e.anod,.0012,[[[.065,-.107],[.065,-.119],[.04,-.118],[.04,-.107]]])),c.add(Qt([[.012,-.098],[.04,-.1],[.022,-.19],[-.012,-.19],[-.008,-.17]],.029,e.polymerStip,.003)),c.add(Qt([[.073,-.133],[.122,-.133],[.128,-.17],[.142,-.25],[.153,-.288],[.094,-.296],[.085,-.255],[.078,-.18]],.0225,e.fde,.0025)),c.add(Qt([[.09,-.29],[.157,-.284],[.159,-.297],[.092,-.304]],.027,e.fde,.002));let f=[Cn(.0145,.0145,-.24,0,-.07,e.anod,20),Qt([[-.12,-.05],[-.27,-.052],[-.275,-.06],[-.275,-.155],[-.255,-.158],[-.2,-.1],[-.125,-.088]],.036,e.polymer,.004),Qt([[-.275,-.058],[-.288,-.058],[-.288,-.157],[-.275,-.157]],.038,e.rubber,.003)];for(let _ of f)c.add(_);c.add(Cn(.0195,.0195,.03,.1,0,e.anodMatte,28,!0)),c.add(Cn(.0145,.0145,.03,.1,0,e.anodMatte,28,!0));{let _=new na(.0145,.0195,28);_.rotateY(Math.PI);let p=new ce(_,e.anodMatte);p.position.z=-.03,c.add(p);let d=new ce(_.clone().rotateY(Math.PI),e.anodMatte);d.position.z=-.1,c.add(d)}{let _=new ce(new Vn(.0145,28),e.lens);_.position.z=-.099,c.add(_)}c.add(sn(.022,.022,.05,e.anodMatte,0,-.028,.065));{let _=new ce(new At(.0065,.0065,.01,14),e.anodMatte);_.position.set(0,.024,-.065),c.add(_)}let m=new Dt;m.position.set(0,u,-.63),c.add(m);let g=new Dt;g.position.set(.018,-.066,-.1),c.add(g),t.rifle={g:c,stock:f,bolt:h,muz:m,ej:g,h:.068,hip:[.15,-.15,-.2],ads:[0,0,-.2],rot:-.03,travel:.03,redDot:!0}}{let c=new pt,h=new pt,u=-.046;c.add(Qt([[-.39,-.048],[-.12,-.04],[-.02,-.054],[.2,-.06],[.56,-.064],[.565,-.072],[.56,-.088],[.16,-.096],[.13,-.108],[.04,-.108],[0,-.1],[-.035,-.118],[-.065,-.165],[-.095,-.163],[-.085,-.118],[-.12,-.108],[-.36,-.175],[-.39,-.176]],.044,e.walnut,.007)),c.add(Qt([[-.39,-.047],[-.41,-.047],[-.41,-.177],[-.39,-.177]],.046,e.rubber,.004)),c.add(Qt([[.035,-.104],[.13,-.104],[.125,-.111],[.11,-.13],[.06,-.13],[.042,-.112]],.016,e.blued,.0012,[[[.105,-.108],[.1,-.124],[.07,-.124],[.064,-.108]]])),c.add(Cn(.0172,.0172,-.025,.2,u,e.blued,24)),c.add(oc([[0,0],[.0125,0],[.0125,.03],[.0095,.46],[.0092,.475],[0,.475]],.2,u,e.blued,24));{let g=new ce(new Vn(.0038,12),e.bore);g.position.set(0,u,-.6755),c.add(g)}h.add(Cn(.0105,.0105,-.06,-.02,u,e.steelBright,18));{let g=new ce(new At(.0034,.0034,.055,10),e.steelBright);g.rotation.z=Math.PI/2-.55,g.position.set(.028,u-.012,.02),g.castShadow=!0,h.add(g);let _=new ce(new Wn(.0095,16,12),e.steelBright);_.position.set(.052,u-.027,.02),_.castShadow=!0,h.add(_)}c.add(h),c.add(Cn(.0152,.0152,-.04,.22,0,e.anodMatte,32)),c.add(oc([[.0152,0],[.026,.05],[.0265,.1],[.0255,.103],[0,.103]],.22,0,e.anodMatte,32)),c.add(oc([[0,0],[.0205,0],[.021,.06],[.0152,.08]],-.12,0,e.anodMatte,32));{let g=new ce(new Vn(.024,32),e.lens);g.position.z=-.323,c.add(g)}{let g=new ce(new At(.0108,.0108,.026,20),e.anodMatte);g.position.set(0,.026,-.1025),c.add(g);let _=new ce(new At(.0108,.0108,.026,20),e.anodMatte);_.rotation.z=Math.PI/2,_.position.set(.026,0,-.1025),c.add(_)}for(let g of[.015,.165])c.add(Cn(.0185,.0185,g-.008,g+.008,0,e.blued,24)),c.add(sn(.012,.03,.016,e.blued,0,-.022,g));c.add(sn(.014,.006,.22,e.blued,0,-.031,.09));let f=new Dt;f.position.set(0,u,-.68),c.add(f);let m=new Dt;m.position.set(.02,u+.005,-.05),c.add(m),t.sniper={g:c,bolt:h,muz:f,ej:m,h:.046,hip:[.155,-.17,-.22],ads:[0,0,-.2],rot:-.03,travel:.075,scope:!0}}for(let c in t)t[c].g.traverse(h=>{h.isMesh&&(h.castShadow=!1,h.receiveShadow=!1)});let n=new Oe({color:2763565,roughness:.85,metalness:.05}),s=new Oe({color:3816246,roughness:.9}),r=new Oe({color:3027510,roughness:.97}),a=(c,h,u)=>new I(c,h,-u);function o(c,h,u,f,m,g,_,p,d){let v=new ce(new Rn(m,g,_,3,Math.min(m,g,_)*.38),n);v.position.copy(a(h,u,f)),v.rotation.set(p||0,0,d||0),v.castShadow=!0,c.add(v);for(let y=0;y<4;y++){let b=new ce(new Rn(m*.3,g*.2,_*.22,2,.003),s);b.position.set(v.position.x+(h>=0?-1:1)*m*.42,v.position.y+g*(.32-y*.21),v.position.z-_*.05),b.rotation.copy(v.rotation),c.add(b)}return v}function l(c,h,u,f,m){let g=a(...h),_=a(...u),p=_.clone().sub(g),d=p.length(),v=new ce(new Gn(f,d,6,14),m);return v.position.copy(g).addScaledVector(p,.5),v.quaternion.setFromUnitVectors(new I(0,1,0),p.normalize()),v.castShadow=!0,c.add(v),v}{let c=t.pistola.g;o(c,.006,-.103,.014,.05,.086,.07,-.38),o(c,-.03,-.1,.02,.03,.08,.075,-.38),l(c,[-.02,-.047,.035],[-.02,-.05,.1],.0085,n),l(c,[.03,-.145,-.03],[.15,-.33,-.38],.03,r),l(c,[-.038,-.142,-.025],[-.16,-.33,-.38],.03,r)}{let c=t.rifle.g,h=-.068;o(c,.003,-.14,.016,.048,.08,.065,-.3),l(c,[.022,-.18,-.01],[.17,-.31,-.3],.031,r),o(c,-.004,h-.016,.33,.06,.046,.09,0,.25),l(c,[-.022,h-.04,.31],[-.19,-.3,.02],.03,r)}{let c=t.escopeta.g,h=t.escopeta.pump;o(c,.003,-.1,-.045,.05,.075,.07,-.5),l(c,[.022,-.13,-.07],[.17,-.29,-.34],.031,r),o(h,-.003,-.066,.38,.062,.048,.1,0,.25),l(h,[-.024,-.085,.36],[-.19,-.3,.05],.03,r)}{let c=t.sniper.g;o(c,.003,-.135,-.065,.05,.075,.07,-.6),l(c,[.022,-.165,-.09],[.17,-.31,-.37],.031,r),o(c,-.004,-.104,.3,.062,.046,.09,0,.25),l(c,[-.022,-.12,.28],[-.19,-.3,0],.03,r)}return t}function Au(i){let e={pistola:[[0,0],[.005,0],[.005,.001],[.0048,.0012],[.0049,.019],[.0047,.019],[0,.019]],rifle:[[0,0],[.0048,0],[.0048,.001],[.0046,.0013],[.0047,.036],[.0031,.039],[.0031,.045],[0,.045]],sniper:[[0,0],[.006,0],[.006,.0012],[.0057,.0016],[.0059,.039],[.0043,.043],[.0043,.051],[0,.051]],escopeta:[[0,0],[.0104,0],[.0104,.002],[.0101,.003],[.0101,.07],[0,.07]]}[i],t=new Ji(e.map(n=>new Se(n[0],n[1])),12);return t.translate(0,-e[e.length-1][1]/2,0),t}var bs=class i extends ce{constructor(){let e=i.SkyShader,t=new ti({name:e.name,uniforms:tc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:En,depthWrite:!1});super(new Je(1,1,1),t),this.isSky=!0}};bs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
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

		}`};function ac(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $t,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ru(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][f]);let g=Ru(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ru(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new ln(a,t,n);return s!==void 0&&(l.gpuType=s),l}var K=(i,e)=>i+Math.random()*(e-i);function tn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function en(i,e,t){let n=new ni(i);return t!==!1&&(n.colorSpace=Kt),n.anisotropy=8,e&&(n.wrapS=n.wrapT=Wi,n.repeat.set(e[0],e[1])),n}function ws(i,e){let t=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,t,n).data,r=tn(t,n),a=r.getContext("2d"),o=a.createImageData(t,n),l=o.data,c=(h,u)=>s[((u+n)%n*t+(h+t)%t)*4]/255;for(let h=0;h<n;h++)for(let u=0;u<t;u++){let f=(c(u+1,h)-c(u-1,h))*e,m=(c(u,h+1)-c(u,h-1))*e,g=-f,_=-m,p=1,d=Math.hypot(g,_,p);g/=d,_/=d,p/=d;let v=(h*t+u)*4;l[v]=(g*.5+.5)*255,l[v+1]=(_*.5+.5)*255,l[v+2]=(p*.5+.5)*255,l[v+3]=255}return a.putImageData(o,0,0),r}function Ii(i,e,t,n,s,r,a,o,l){for(let c=0;c<n;c++)i.globalAlpha=K(o||.2,l||.7),i.fillStyle=s[Math.random()*s.length|0],i.beginPath(),i.arc(Math.random()*e,Math.random()*t,K(r,a),0,6.283),i.fill();i.globalAlpha=1}function lc(i,e,t,n,s,r){let a=tn(i,e),o=a.getContext("2d");return o.fillStyle=t,o.fillRect(0,0,i,e),Ii(o,i,e,s,n,.4,r),a}function wx(){let e=tn(1024,1024),t=e.getContext("2d"),n=tn(1024,1024),s=n.getContext("2d");t.fillStyle="#7d6c52",t.fillRect(0,0,1024,1024),s.fillStyle="#000",s.fillRect(0,0,1024,1024),Ii(t,1024,1024,2e4,["#6a5a43","#8e7c60","#5c4e3a","#9b8a6c"],.5,2.2,.3,.7);let r=["#9a9187","#857c71","#b0a89c","#6f675e","#a08a6c","#8b7355","#c2b8a8","#5d564e"];for(let a=0;a<9e3;a++){let o=Math.random()*1024,l=Math.random()*1024,c=K(1.5,6.5)*(Math.random()<.08?1.8:1),h=K(.6,1),u=Math.random()*3.14;for(let[f,m]of[[0,0],[1024,0],[-1024,0],[0,1024],[0,-1024]]){let g=o+f,_=l+m;if(g<-20||g>1044||_<-20||_>1044)continue;t.save(),t.translate(g+c*.35,_+c*.35),t.rotate(u),t.scale(1,h),t.fillStyle="rgba(30,22,14,.45)",t.beginPath(),t.arc(0,0,c,0,6.283),t.fill(),t.restore(),t.save(),t.translate(g,_),t.rotate(u),t.scale(1,h);let p=t.createRadialGradient(-c*.35,-c*.35,c*.1,0,0,c),d=r[a%r.length];p.addColorStop(0,"#e8e2d8"),p.addColorStop(.25,d),p.addColorStop(1,"#3f3830"),t.fillStyle=p,t.beginPath(),t.arc(0,0,c,0,6.283),t.fill(),t.restore(),s.save(),s.translate(g,_),s.rotate(u),s.scale(1,h);let v=s.createRadialGradient(0,0,0,0,0,c);v.addColorStop(0,"#fff"),v.addColorStop(1,"#000"),s.fillStyle=v,s.beginPath(),s.arc(0,0,c,0,6.283),s.fill(),s.restore()}}return{map:en(e,[70,70]),normal:en(ws(n,3),[70,70],!1)}}function Cu(i){let e={},t=ws(lc(256,256,"#808080",["#ffffff","#000000"],5e3,1.3),1.6),n=(()=>{let o=tn(256,256),l=o.getContext("2d");l.fillStyle="#808080",l.fillRect(0,0,256,256);for(let c=0;c<500;c++){l.strokeStyle=Math.random()<.5?"rgba(255,255,255,.15)":"rgba(0,0,0,.15)",l.beginPath();let h=Math.random()*256;l.moveTo(0,h),l.lineTo(256,h+K(-1,1)),l.stroke()}return ws(o,.8)})(),s=en(t,[6,6],!1),r=en(n,[2,2],!1);e.polymer=new Oe({color:1513498,roughness:.72,metalness:.02,normalMap:r,normalScale:new Se(.15,.15)}),e.polymerStip=new Oe({color:1447705,roughness:.88,metalness:0,normalMap:s,normalScale:new Se(.9,.9)}),e.nitride=new Oe({color:1908514,roughness:.38,metalness:.85,normalMap:r,normalScale:new Se(.25,.25)}),e.blued=new pi({color:1382172,roughness:.26,metalness:.92,clearcoat:.4,clearcoatRoughness:.2}),e.barrelSteel=new Oe({color:2763824,roughness:.3,metalness:.95}),e.steelBright=new Oe({color:10132899,roughness:.22,metalness:1}),e.anod=new Oe({color:2105894,roughness:.55,metalness:.55,normalMap:r,normalScale:new Se(.1,.1)}),e.anodMatte=new Oe({color:1710877,roughness:.7,metalness:.4,side:xn}),e.fde=new Oe({color:9074262,roughness:.8,metalness:0,normalMap:s,normalScale:new Se(.3,.3)}),e.rubber=new Oe({color:921103,roughness:.95}),e.dark=new Oe({color:657931,roughness:.6,metalness:.5}),e.bore=new ei({color:197379}),e.white=new ei({color:16053486}),e.brassBright=new Oe({color:14201434,metalness:1,roughness:.2}),e.lens=new pi({color:9416912,metalness:0,roughness:.02,transparent:!0,opacity:.1,clearcoat:1,depthWrite:!1});let a=i.wood;return e.walnut=new pi({map:a.map,roughnessMap:a.rough,bumpMap:a.bump,bumpScale:1.5,color:8014378,roughness:.55,clearcoat:.6,clearcoatRoughness:.25}),e.walnutDark=new Oe({color:2758412,roughness:.8}),e.brass=new Oe({color:13212229,metalness:1,roughness:.28}),e.hull=new Oe({color:10689816,roughness:.55}),e}function Pu(i,e,t,n){let s={targets:[],hittables:[],updaters:[],flags:[]},r=(k,C,B)=>(k.userData.kind=C,B&&(k.userData.t=B),s.hittables.push(k),k),a=new bs;a.scale.setScalar(4500),e.add(a);let o=a.material.uniforms;o.turbidity.value=2.6,o.rayleigh.value=2.4,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82;let l=new I().setFromSphericalCoords(1,Ss.degToRad(58),Ss.degToRad(325));o.sunPosition.value.copy(l);let c=new Yi(i);if(t.hdr){let k=c.fromEquirectangular(t.hdr).texture;e.environment=k,e.environmentIntensity=.75}else{let k=new Zi;k.add(a.clone()),e.environment=c.fromScene(k).texture}e.fog=new rr(12570846,.0021);let h=new lr(13624063,5917237,.25);e.add(h);let u=new cr(16773596,3.8);u.position.copy(l).multiplyScalar(200).add(new I(0,0,-60)),u.castShadow=n>=1,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-85,right:85,top:105,bottom:-105,near:20,far:600}),u.shadow.bias=-4e-4,u.shadow.normalBias=.03,u.target.position.set(0,0,-60),e.add(u,u.target),s.sun=u;let f=t.grass;f.wrapS=f.wrapT=Wi,f.repeat.set(120,120),f.colorSpace=Kt,f.anisotropy=8;let m=new ce(new jt(1600,1600,1,1),new Oe({map:f,color:10133616,roughness:1}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,e.add(m),r(m,"grass");let g=wx(),_=new Oe({map:g.map,normalMap:g.normal,normalScale:new Se(1.2,1.2),roughness:.97}),p=new ce(new jt(20,212),_);p.rotation.x=-Math.PI/2,p.position.set(0,.01,-103),p.receiveShadow=!0,e.add(p),r(p,"dirt"),g.map.repeat.set(7,72),g.normal.repeat.set(7,72);let d=new Oe({map:f.clone(),color:9210466,roughness:1});d.map.repeat.set(30,3);function v(k,C,B,W){let J=new fi([new Se(-W/2,0),new Se(W/2,0),new Se(B/2,C),new Se(-B/2,C)]),ee=new Pi(J,{depth:k,bevelEnabled:!1,steps:1}),we=ee.attributes.position;for(let Ae=0;Ae<we.count;Ae++)we.getY(Ae)>.1&&we.setY(Ae,we.getY(Ae)+K(-.25,.25));return ee.computeVertexNormals(),ee}for(let k of[-1,1]){let C=new ce(v(205,4.2,3,12),d);C.position.set(k*19,0,-2),C.rotation.y=Math.PI,C.castShadow=C.receiveShadow=!0,e.add(C),r(C,"berm")}{let k=new ce(v(60,13,8,34),d);k.rotation.y=Math.PI/2,k.position.set(-30,0,-228),k.castShadow=k.receiveShadow=!0,e.add(k),r(k,"berm")}{let k=new jt(2400,2400,80,80);k.rotateX(-Math.PI/2);let C=k.attributes.position;for(let W=0;W<C.count;W++){let J=C.getX(W),ee=C.getZ(W),we=Math.hypot(J,ee+100),Ae=Ss.smoothstep(we,260,700);C.setY(W,Ae*(40*Math.sin(J*.004)+30*Math.cos(ee*.005+1)+25*Math.sin((J+ee)*.009)+55)-1)}k.computeVertexNormals();let B=new ce(k,new Oe({map:f.clone(),color:8359770,roughness:1}));B.material.map.repeat.set(200,200),B.receiveShadow=!1,e.add(B)}{let k=[],C=[],B=[new At(.18,.32,4,7).translate(0,2,0)];for(let He=0;He<5;He++){let Fe=new _s(2.6-He*.42,3.2,14,3),T=Fe.attributes.position;for(let M=0;M<T.count;M++)if(T.getY(M)<1.5){let Y=K(.8,1.25);T.setX(M,T.getX(M)*Y),T.setZ(M,T.getZ(M)*Y),T.setY(M,T.getY(M)-K(0,.35))}B.push(Fe.translate(0,3.2+He*1.8,0))}let W=[new At(.22,.38,4.5,7).translate(0,2.25,0)];for(let He=0;He<7;He++){let Fe=new ta(K(1.6,2.4),2),T=Fe.attributes.position;for(let M=0;M<T.count;M++)T.setXYZ(M,T.getX(M)*K(.85,1.15),T.getY(M)*K(.8,1.1),T.getZ(M)*K(.85,1.15));Fe.translate(K(-1.6,1.6),K(4.8,7.5),K(-1.6,1.6)),W.push(Fe)}let J=(He,Fe,T)=>He.map((M,Y)=>{M=M.index?M.toNonIndexed():M;let re=M.attributes.position.count,_e=new Float32Array(re*3),oe=new ft(Y===0?Fe:T);for(let ze=0;ze<re;ze++){let fe=Y===0?1:K(.75,1.15);_e[ze*3]=oe.r*fe,_e[ze*3+1]=oe.g*fe,_e[ze*3+2]=oe.b*fe}return M.setAttribute("color",new ln(_e,3)),M.deleteAttribute("uv"),M.computeVertexNormals(),M}),ee=ac(J(B,4863268,2242591)),we=ac(J(W,5061162,4019493)),Ae=new Oe({vertexColors:!0,roughness:.95}),Le=n>=2?130:80,Be=new or(ee,Ae,Le),D=new or(we,Ae,Le),Ce=new Ut,me=new bn,be=new I,xe=new I;for(let He=0;He<Le;He++)for(let Fe of[Be,D]){let T,M;do T=K(-160,160),M=K(40,-330);while(Math.abs(T)<28&&M>-250);let Y=K(.8,1.7);me.setFromAxisAngle(new I(0,1,0),K(0,6.28)),be.set(Y,Y*K(.85,1.25),Y),xe.set(T,0,M),Ce.compose(xe,me,be),Fe.setMatrixAt(He,Ce)}Be.castShadow=D.castShadow=n>=2,e.add(Be,D)}if(s.grassU={time:{value:0},wind:{value:1}},n>=1){let k=new jt(.045,.32,1,4),C=k.attributes.position;for(let D=0;D<C.count;D++){let Ce=C.getY(D)+.16;C.setY(D,Ce),C.setX(D,C.getX(D)*(1-Ce/.32*.9))}k.computeVertexNormals();let B=new Oe({color:7309884,roughness:.9,side:xn});B.onBeforeCompile=D=>{D.uniforms.time=s.grassU.time,D.uniforms.wind=s.grassU.wind,D.vertexShader=`uniform float time; uniform float wind;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float hh = position.y / .32;
        transformed.x += sin(time*1.7 + ip.x*.35 + ip.z*.27) * .09 * hh * hh * wind;
        transformed.z += cos(time*1.3 + ip.z*.4) * .03 * hh * hh * wind;`)};let W=n>=2?2e4:9e3,J=new or(k,B,W),ee=new Ut,we=new bn,Ae=new I,Le=new I,Be=new ft;for(let D=0;D<W;D++){let Ce,me,be=Math.random()<.5?-1:1;Math.random()<.72?(Ce=be*K(9.7,13.6),me=K(-2.5,-205)):(Ce=be*K(25.5,60),me=K(10,-200)),we.setFromAxisAngle(new I(0,1,0),K(0,6.28));let xe=K(.6,1.5);Ae.set(xe,xe*K(.7,1.4),xe),Le.set(Ce,0,me),ee.compose(Le,we,Ae),J.setMatrixAt(D,ee),Be.setHSL(K(.2,.27),K(.35,.55),K(.22,.4)),J.setColorAt(D,Be)}e.add(J),s.grassMesh=J}let y=en(lc(512,512,"#9a9893",["#8a8883","#aaa8a2","#7d7b76","#b5b3ad"],9e3,2.2),[3,3]),b=new Oe({map:y,roughness:.95});{let k=new ce(new Je(12,.12,5),b);k.position.set(0,.06,.3),k.receiveShadow=!0,e.add(k),r(k,"concrete")}let U=new Oe({color:5988712,roughness:.5,metalness:.7});for(let[k,C]of[[-5.8,2.6],[5.8,2.6],[-5.8,-1.9],[5.8,-1.9]]){let B=new ce(new Je(.18,3.3,.18),U);B.position.set(k,1.65,C),B.castShadow=!0,e.add(B)}{let k=tn(64,512),C=k.getContext("2d");for(let J=0;J<512;J++){let ee=140+60*Math.sin(J/512*Math.PI*24);C.fillStyle=`rgb(${ee},${ee},${ee+4})`,C.fillRect(0,J,64,1)}let B=en(ws(k,2.5),[1,1],!1),W=new ce(new Je(12.4,.05,5.4),new Oe({color:10133928,metalness:.8,roughness:.4,normalMap:B}));W.position.set(0,3.32,.35),W.rotation.x=-.04,W.castShadow=!0,e.add(W)}for(let k of[-5.8,5.8]){let C=new ce(new Je(.06,2.4,4.4),new Oe({map:t.wood.map,color:11569762,roughness:.8}));C.position.set(k,1.2,.35),C.castShadow=C.receiveShadow=!0,e.add(C)}let R=new Oe({map:t.wood.map,roughnessMap:t.wood.rough,color:12687979,roughness:.7});{let k=new ce(new Je(1.8,.05,.75),R);k.position.set(0,.82,-.8),k.castShadow=k.receiveShadow=!0,e.add(k);for(let C of[-.82,.82])for(let B of[-.45,-1.05]){let W=new ce(new Je(.06,.8,.06),R);W.position.set(C,.41,B),W.castShadow=!0,e.add(W)}}let L=en(lc(256,256,"#8c7c5c",["#7a6b4e","#9c8c6c","#6d5f45"],4e3,1.4),[2,1]);for(let[k,C,B]of[[-.55,-.95,.2],[.55,-.95,-.15]]){let W=new ce(new Gn(.08,.22,6,12),new Oe({map:L,roughness:1}));W.rotation.set(0,B,Math.PI/2),W.scale.set(1,1,.7),W.position.set(k,.9,C),W.castShadow=!0,e.add(W)}{let k=tn(256,128),C=k.getContext("2d");C.fillStyle="#2f4f2a",C.fillRect(0,0,256,128),C.fillStyle="#e8d9a0",C.font="900 34px Arial",C.fillText("9mm LUGER",18,54),C.font="700 22px Arial",C.fillText("50 CARTRIDGES \xB7 124 GR FMJ",14,92);let B=new Oe({map:en(k),roughness:.8});for(let[W,J]of[[.15,-.62],[.3,-.66]]){let ee=new ce(new Je(.13,.05,.08),B);ee.position.set(W,.87,J),ee.rotation.y=K(-.3,.3),ee.castShadow=!0,e.add(ee)}}function F(k,C,B){let W=tn(256,128),J=W.getContext("2d");J.fillStyle="#f0efe8",J.fillRect(0,0,256,128),J.strokeStyle="#1f1f1f",J.lineWidth=10,J.strokeRect(5,5,246,118),J.fillStyle="#1a1a1a",J.font="900 72px Arial",J.textAlign="center",J.textBaseline="middle",J.fillText(k,128,68);let ee=new ce(new jt(1.1,.55),new Oe({map:en(W),roughness:.8}));ee.position.set(C,1,B),ee.castShadow=!0,e.add(ee);let we=new ce(new Je(.07,.8,.07),R);we.position.set(C,.4,B-.04),we.castShadow=!0,e.add(we)}for(let k of[7,10,15,25,50,100,150,200])F(k+" m",12.2,-k);function E(k,C){let B=new ce(new At(.03,.04,4.5,8),U);B.position.set(k,2.25,C),B.castShadow=!0,e.add(B);let W=new jt(1.2,.55,12,4);W.translate(.6,0,0);let J=W.attributes.position.array.slice(),ee=new ce(W,new Oe({color:14701100,roughness:.8,side:xn}));ee.position.set(k,4.15,C),ee.castShadow=!0,e.add(ee),s.flags.push({m:ee,g:W,base:J})}E(13.5,-25),E(-13.5,-100),E(13.5,-175);let w=new Oe({map:t.wood.map,color:14268554,roughness:.85}),V=()=>{let k=tn(256,256),C=k.getContext("2d");C.fillStyle="#eeebe2",C.fillRect(0,0,256,256),Ii(C,256,256,400,["#d6d2c6","#fbf9f2","#c9c4b6"],1,3);let B=en(k);return B.userData={c:k,g:C},B},$=new Oe({color:4080199,roughness:.6,metalness:.7});function ue(k,C){let B=k,W=1-C,J=B>.36&&B<.64&&W>.02&&W<.2,ee=W>=.2&&W<.985&&B>.06+(W<.3?(.3-W)*1.8:0)&&B<.94-(W<.3?(.3-W)*1.8:0);return!J&&!ee?0:B>.43&&B<.57&&W>.07&&W<.14||B>.36&&B<.64&&W>.3&&W<.62?5:B>.25&&B<.75&&W>.22&&W<.8||J?3:1}function N(){let k=tn(360,540),C=k.getContext("2d");C.fillStyle="#b8936a",C.fillRect(0,0,360,540),Ii(C,360,540,1600,["#a7825a","#c9a57a","#9c7a54"],.5,1.3),C.strokeStyle="rgba(120,90,60,.35)";for(let J=0;J<360;J+=9)C.beginPath(),C.moveTo(J,0),C.lineTo(J,540),C.stroke();let B=(J,ee)=>[J*360,ee*540];C.fillStyle="#c9a476",C.strokeStyle="#4a3520",C.lineWidth=2,C.beginPath(),C.rect(...B(.36,.02),.28*360,.18*540),C.fill(),C.stroke(),C.beginPath(),C.moveTo(...B(.24,.2)),C.lineTo(...B(.76,.2)),C.lineTo(...B(.94,.3)),C.lineTo(...B(.94,.985)),C.lineTo(...B(.06,.985)),C.lineTo(...B(.06,.3)),C.closePath(),C.fill(),C.stroke(),C.setLineDash([6,5]),C.strokeStyle="rgba(74,53,32,.75)",C.lineWidth=1.6,C.strokeRect(.25*360,.22*540,.5*360,.58*540),C.strokeRect(.36*360,.3*540,.28*360,.32*540),C.strokeRect(.43*360,.07*540,.14*360,.07*540),C.setLineDash([]),C.fillStyle="rgba(74,53,32,.6)",C.font="700 24px Arial",C.textAlign="center",C.fillText("A",180,.48*540),C.fillText("C",.31*360,.72*540),C.fillText("D",.14*360,.92*540);let W=en(k);return W.userData={c:k,g:C},W}function X(k,C){let B=new pt;B.position.set(k,0,-C),e.add(B);for(let we of[-1,1]){let Ae=new ce(new Je(.045,1.9,.045),w);Ae.position.set(we*.33,.95,0),Ae.castShadow=Ae.receiveShadow=!0,B.add(Ae),r(Ae,"wood")}let W=N(),J=new ce(new Je(.6,.9,.004),[w,w,w,w,new Oe({map:W,roughness:.95}),new Oe({color:11044192,roughness:.95})]);J.position.set(0,1.42,.025),J.castShadow=J.receiveShadow=!0,B.add(J);let ee={kind:"paper",name:"Silueta IPSC "+C+" m",d:C,face:J,tex:W,zone:ue,wob:0,wv:0,holes:[]};r(J,"paper",ee),s.targets.push(ee),s.updaters.push(we=>{ee.wv+=(-ee.wob*60-ee.wv*5)*we,ee.wob+=ee.wv*we,J.rotation.x=ee.wob*.05})}X(-2.4,7),X(2.2,10),X(-4.4,15),X(4.6,25);{let k=new pt;k.position.set(-1,0,-25),e.add(k);for(let we of[-1,1]){let Ae=new ce(new Je(.045,1.9,.045),w);Ae.position.set(we*.33,.95,0),Ae.castShadow=!0,k.add(Ae),r(Ae,"wood")}let C=tn(512,512),B=C.getContext("2d");B.fillStyle="#f2efe6",B.fillRect(0,0,512,512),B.fillStyle="#111",B.beginPath(),B.arc(256,256,160,0,6.283),B.fill();for(let we=1;we<=9;we++){let Ae=240*(1-(we-1)/10);B.strokeStyle=Ae>160?"#111":"#eee",B.lineWidth=2,B.beginPath(),B.arc(256,256,Ae,0,6.283),B.stroke(),B.fillStyle=Ae>160?"#111":"#eee",B.font="700 16px Arial",B.fillText(String(we+1>10?10:we),256+Ae-18,252)}let W=en(C);W.userData={c:C,g:B};let J=new ce(new Je(.55,.55,.004),[w,w,w,w,new Oe({map:W,roughness:.95}),w]);J.position.set(0,1.45,.025),J.castShadow=!0,k.add(J);let ee={kind:"paper",name:"Blanco de anillos 25 m",d:25,face:J,tex:W,ring:!0,zone:(we,Ae)=>{let Le=Math.hypot(we-.5,Ae-.5)/.5*240;return Le>240?0:Math.max(1,Math.min(10,10-Math.floor(Le/24)))},wob:0,wv:0,holes:[]};r(J,"paper",ee),s.targets.push(ee)}{let k=new pt;k.position.set(0,0,-15),e.add(k);let C=new ce(new Je(2.1,.1,.08),$);C.position.set(0,.72,0),C.castShadow=!0,k.add(C),r(C,"steelframe");for(let W of[-1,1]){let J=new ce(new Je(.06,.72,.5),$);J.position.set(W*1.02,.36,0),J.castShadow=!0,k.add(J)}let B={plates:[],t0:0,running:!1,done:0};for(let W=0;W<6;W++){let J=new pt;J.position.set(-.85+W*.34,.77,.05),k.add(J);let ee=V(),we=new ce(new At(.1,.1,.012,28),[$,new Oe({map:ee,roughness:.6,metalness:.2}),$]);we.rotation.x=Math.PI/2,we.position.y=.11,we.castShadow=!0,J.add(we);let Ae={kind:"plate",piv:J,pl:we,tex:ee,down:!1,ang:0,av:0,d:15,r:.1,name:"Plato"};B.plates.push(Ae),r(we,"steel",Ae),s.targets.push(Ae)}s.rack=B,s.updaters.push(W=>{for(let J of B.plates){let ee=J.down?-1.45:0;J.av+=((ee-J.ang)*90-J.av*9)*W,J.ang+=J.av*W,J.piv.rotation.x=J.ang}})}{let k=new pt;k.position.set(6.5,0,-20),e.add(k);let C=new ce(new Je(.08,1.9,.08),$);C.position.y=.95,C.castShadow=!0,k.add(C),r(C,"steelframe");let B=new ce(new Je(1,.06,.5),$);B.position.y=.03,k.add(B);for(let W=0;W<6;W++){let J=W%2?1:-1,ee=new pt;ee.position.set(0,.65+W*.2,0),k.add(ee);let we=new ce(new Je(.25,.025,.02),$);we.position.x=.13,ee.add(we);let Ae=V(),Le=new ce(new At(.075,.075,.012,24),[$,new Oe({map:Ae,roughness:.6,metalness:.2}),$]);Le.rotation.x=Math.PI/2,Le.position.x=.32,Le.castShadow=!0,ee.add(Le);let Be={kind:"paddle",piv:ee,pl:Le,tex:Ae,side:J,ang:J>0?0:Math.PI,d:20,r:.075,name:"\xC1rbol de duelo"};ee.rotation.y=Be.ang,r(Le,"steel",Be),s.targets.push(Be)}s.updaters.push(W=>{for(let J of s.targets)if(J.kind==="paddle"){let ee=J.side>0?0:Math.PI;J.ang+=(ee-J.ang)*Math.min(1,W*12),J.piv.rotation.y=J.ang}})}for(let[k,C]of[[-7,12],[-8.2,13]]){let B=new pt;B.position.set(k,0,-C),e.add(B);let W=new pt;B.add(W);let J=new fi;J.moveTo(-.1,0),J.lineTo(.1,0),J.lineTo(.07,.7),J.absarc(0,.82,.15,-.4,Math.PI+.4,!1),J.lineTo(-.07,.7),J.closePath();let ee=new Pi(J,{depth:.012,bevelEnabled:!1});ee.translate(0,0,-.006);let we=V(),Ae=new ce(ee,new Oe({map:we,roughness:.6,metalness:.2}));Ae.castShadow=!0,W.add(Ae);let Le=new ce(new Je(.4,.05,.4),$);Le.position.y=.025,B.add(Le);let Be={kind:"popper",piv:W,pl:Ae,tex:we,down:!1,ang:0,av:0,t:0,d:C,r:.15,name:"Popper"};r(Ae,"steel",Be),s.targets.push(Be),s.updaters.push(D=>{Be.down&&(Be.t-=D,Be.t<=0&&(Be.down=!1));let Ce=Be.down?-1.5:0;Be.av+=((Ce-Be.ang)*60-Be.av*7)*D,Be.ang+=Be.av*D,W.rotation.x=Be.ang})}for(let[k,C,B]of[[-6,50,.3],[4,100,.4],[-2.5,150,.5],[8,200,.6]]){let W=new pt;W.position.set(k,0,-C),e.add(W);let J=B*2+.9;for(let D of[-1,1]){let Ce=new ce(new Je(.09,2.6,.09),$);Ce.position.set(D*J/2,1.3,0),Ce.castShadow=!0,W.add(Ce),r(Ce,"steelframe")}let ee=new ce(new At(.04,.04,J+.1,10),$);ee.rotation.z=Math.PI/2,ee.position.y=2.6,ee.castShadow=!0,W.add(ee);let we=new pt;we.position.y=2.6,W.add(we);for(let D of[-1,1]){let Ce=new ce(new At(.008,.008,.55,5),$);Ce.position.set(D*B*.6,-.27,0),we.add(Ce)}let Ae=V(),Le=new ce(new At(B,B,.02,40),[$,new Oe({map:Ae,roughness:.6,metalness:.2}),$]);Le.rotation.x=Math.PI/2,Le.position.y=-.55-B,Le.castShadow=!0,we.add(Le);let Be={kind:"gong",piv:we,pl:Le,tex:Ae,ang:0,av:0,d:C,r:B,name:"Gong "+C+" m"};r(Le,"steel",Be),s.targets.push(Be),s.updaters.push(D=>{Be.av+=(-Math.sin(Be.ang)*9.81/(.55+B)-Be.av*.35)*D,Be.ang+=Be.av*D,we.rotation.x=-Be.ang})}let q=new Ji([[0,0],[.036,0],[.038,.01],[.038,.18],[.03,.21],[.014,.25],[.013,.31],[.015,.32],[0,.32]].map(k=>new Se(k[0],k[1])),20),pe=new At(.033,.033,.122,20).translate(0,.061,0),ge=new pi({color:3045946,roughness:.08,metalness:.1,transparent:!0,opacity:.8}),de=new pi({color:8013075,roughness:.08,metalness:.1,transparent:!0,opacity:.8}),ve=new Oe({color:12591130,metalness:.8,roughness:.3}),Te=new Oe({color:2311787,metalness:.5,roughness:.6});s.breakables=[];for(let[k,C]of[[-8.5,20],[-7.3,20],[8.8,30]]){let B=new ce(new At(.29,.29,.88,24),Te);B.position.set(k,.44,-C),B.castShadow=B.receiveShadow=!0,e.add(B),r(B,"metal");for(let W=0;W<3;W++){let J=(W+Math.round(k))%3===0,ee=new ce(J?pe:q,J?ve:W===1?de:ge);ee.position.set(k+(W-1)*.16,.88,-C),ee.castShadow=!0,e.add(ee);let we={kind:J?"can":"bottle",m:ee,home:ee.position.clone(),dead:0,v:new I,av:new I,d:C,name:J?"Lata":"Botella"};r(ee,J?"can":"bottle",we),s.breakables.push(we),s.targets.push(we)}}{let k=new ce(new Je(1.8,.9,1.6),b);k.position.set(0,.45,-17),k.castShadow=k.receiveShadow=!0,e.add(k),r(k,"concrete")}return s.clayG=new At(.055,.045,.026,20),s.clayM=new Oe({color:16736020,roughness:.7}),s.update=(k,C,B)=>{s.grassU.time.value=C,s.grassU.wind.value=.4+Math.abs(B)*.35;for(let W of s.flags){let J=W.g.attributes.position,ee=J.array,we=Math.min(1,.25+Math.abs(B)/4);for(let Ae=0;Ae<J.count;Ae++){let Le=W.base[Ae*3];ee[Ae*3+2]=Math.sin(C*6+Le*5)*.08*Le*we,ee[Ae*3+1]=W.base[Ae*3+1]-(1-we)*Le*.5}J.needsUpdate=!0,W.g.computeVertexNormals(),W.m.rotation.y=B>=0?0:Math.PI}for(let W of s.updaters)W(k)},s}var dt=(i,e,t)=>new I(i,e,t),Ki=(i,e,t)=>Math.max(e,Math.min(t,i)),un=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Tx=i=>i[Math.random()*i.length|0];function Iu(i){let{renderer:e,L:t,Q:n,audio:s,fx:r,api:a}=i,o=new Zi,l={scene:o,hittables:[],breakables:[],flags:[],timeScale:1,coverIn:!1,active:!1,mode:"mision",cam:{pos:dt(0,1.65,16),yaw:0,pitch:0,coverK:0,shake:0,bob:0,gunDown:0}},c=(x,S)=>(x.userData.kind=S,l.hittables.push(x),x),h=x=>{let S=l.hittables.indexOf(x);S>=0&&l.hittables.splice(S,1)},u=new bs;u.scale.setScalar(4500),o.add(u);let f=u.material.uniforms;f.turbidity.value=7,f.rayleigh.value=2.2,f.mieCoefficient.value=.006,f.mieDirectionalG.value=.86;let m=new I().setFromSphericalCoords(1,Ss.degToRad(79),Ss.degToRad(40));f.sunPosition.value.copy(m);let g=new Yi(e);t.hdr&&(o.environment=g.fromEquirectangular(t.hdr).texture),o.fog=new rr(11901572,.0075),o.add(new lr(16767416,3879208,.35));let _=new cr(16761482,3.4);_.castShadow=!0,_.shadow.mapSize.set(2048,2048),Object.assign(_.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300}),_.shadow.bias=-5e-4,_.shadow.normalBias=.03,o.add(_,_.target),l.sun=_;let p=new $i(16747066,0,40,2);o.add(p);function d(x){let z=tn(512,512),H=z.getContext("2d"),te=tn(512,512),j=te.getContext("2d");H.fillStyle=x?"#77736c":"#3d3c3a",H.fillRect(0,0,512,512),j.fillStyle="#808080",j.fillRect(0,0,512,512),Ii(H,512,512,14e3,x?["#6a665f","#858179","#5f5b55"]:["#2f2e2c","#4a4845","#555350","#34332f"],.4,1.6,.3,.8),Ii(j,512,512,9e3,["#9a9a9a","#666"],.4,1.4,.4,.9);for(let ne=0;ne<7;ne++)H.globalAlpha=.25,H.fillStyle="#1c1b1a",H.beginPath(),H.ellipse(K(0,512),K(0,512),K(20,60),K(10,30),K(0,3),0,6.3),H.fill();H.globalAlpha=.6,H.strokeStyle="#1e1d1c",j.strokeStyle="#2a2a2a";for(let ne=0;ne<10;ne++){let Pe=K(0,512),Me=K(0,512);H.lineWidth=j.lineWidth=K(.8,2),H.beginPath(),j.beginPath(),H.moveTo(Pe,Me),j.moveTo(Pe,Me);for(let nt=0;nt<8;nt++)Pe+=K(-30,30),Me+=K(-30,30),H.lineTo(Pe,Me),j.lineTo(Pe,Me);H.stroke(),j.stroke()}return H.globalAlpha=1,{map:en(z,[1,1]),normal:en(ws(te,2),[1,1],!1)}}function v(x,S){let z=tn(256,256),H=z.getContext("2d"),te=tn(64,256),j=te.getContext("2d");H.fillStyle=x,H.fillRect(0,0,256,256);for(let ne=0;ne<256;ne++){let Pe=Math.sin(ne/256*Math.PI*16);H.fillStyle=`rgba(${Pe>0?"255,255,255":"0,0,0"},${Math.abs(Pe)*.07})`,H.fillRect(ne,0,1,256)}if(S)for(let ne=0;ne<40;ne++){let Pe=K(0,256),Me=K(0,256),nt=K(20,90),Ue=H.createLinearGradient(Pe,Me,Pe,Me+nt);Ue.addColorStop(0,"rgba(120,60,25,.55)"),Ue.addColorStop(1,"rgba(120,60,25,0)"),H.fillStyle=Ue,H.fillRect(Pe,Me,K(2,7),nt)}Ii(H,256,256,600,["rgba(0,0,0,.4)","rgba(255,255,255,.3)"],.5,1.5);for(let ne=0;ne<64;ne++){let Pe=128+120*Math.sin(ne/64*Math.PI*4);j.fillStyle=`rgb(${Pe},${Pe},${Pe})`,j.fillRect(ne,0,1,256)}return{map:en(z,[1,1]),normal:en(ws(te,3),[4,1],!1)}}let y=d(!1),b=d(!0);y.map.repeat.set(90,90),y.normal.repeat.set(90,90),b.map.repeat.set(10,12),b.normal.repeat.set(10,12);let U=new Oe({map:y.map,normalMap:y.normal,roughness:.92}),R=new Oe({map:b.map,normalMap:b.normal,roughness:.9}),L=new Oe({map:(()=>{let x=d(!0).map;return x.repeat.set(2,1),x})(),color:14078404,roughness:.95}),F=new Oe({color:5988712,roughness:.5,metalness:.7}),E=new Oe({color:2895925,roughness:.55,metalness:.6}),w=new Oe({color:14725658,roughness:.6});{let x=new ce(new jt(900,900),U);x.rotation.x=-Math.PI/2,x.receiveShadow=!0,o.add(x),c(x,"dirt")}{let x=new Oe({color:14266938,roughness:.8});for(let te=-92;te>-200;te-=6){let j=new ce(new jt(.15,3),x);j.rotation.x=-Math.PI/2,j.position.set(0,.012,te),o.add(j)}let S=tn(512,512),z=S.getContext("2d");z.strokeStyle="#e8e4d8",z.lineWidth=22,z.beginPath(),z.arc(256,256,230,0,6.3),z.stroke(),z.fillStyle="#e8e4d8",z.font="900 300px Arial",z.textAlign="center",z.textBaseline="middle",z.fillText("H",256,270);let H=new ce(new jt(22,22),new Oe({map:en(S),transparent:!0,roughness:.8}));H.rotation.x=-Math.PI/2,H.position.set(0,.013,-238),o.add(H)}let $=[9382690,2379898,3107642,12083743,7171437,8007514].map(x=>v("#"+new ft(x).getHexString(),!0));function ue(x,S,z,H,te){let j=$[H%$.length],ne=new ce(new Je(2.44,2.59,6.06),new Oe({map:j.map,normalMap:j.normal,roughness:.6,metalness:.35}));ne.position.set(x,(te||0)+1.295,S),ne.rotation.y=z||0,ne.castShadow=ne.receiveShadow=!0,o.add(ne),c(ne,"metal");for(let Pe of[-1,1]){let Me=new ce(new Je(2.5,.12,.12),E);Me.position.set(0,Pe*1.24,3),ne.add(Me);let nt=Me.clone();nt.position.z=-3,ne.add(nt)}return ne}let N=(()=>{let x=tn(256,256),S=x.getContext("2d");t.wood.map&&t.wood.map.image?S.drawImage(t.wood.map.image,0,0,256,256):(S.fillStyle="#a07848",S.fillRect(0,0,256,256)),S.fillStyle="rgba(70,45,20,.35)",S.fillRect(0,0,256,256),S.strokeStyle="rgba(40,25,10,.9)",S.lineWidth=6;for(let z=1;z<5;z++)S.beginPath(),S.moveTo(0,z*51),S.lineTo(256,z*51),S.stroke();return S.fillStyle="#7a5530",S.fillRect(0,0,256,22),S.fillRect(0,234,256,22),S.fillRect(0,0,22,256),S.fillRect(234,0,22,256),S.save(),S.translate(128,128),S.rotate(Math.atan2(212,212)),S.fillRect(-150,-11,300,22),S.restore(),S.fillStyle="rgba(20,20,20,.75)",S.font="900 30px Arial",S.textAlign="center",S.fillText("FR\xC1GIL",128,70),en(x)})(),X=new Oe({map:N,roughness:.85});function q(x,S,z,H,te){let j=new ce(new Je(H,H,H),X);return j.position.set(x,S+H/2,z),j.rotation.y=te||0,j.castShadow=j.receiveShadow=!0,o.add(j),c(j,"wood"),j}function pe(x,S,z,H){let te=new fi([new Se(-.3,0),new Se(.3,0),new Se(.2,.2),new Se(.1,.81),new Se(-.1,.81),new Se(-.2,.2)]),j=new Pi(te,{depth:H||3,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});j.translate(0,0,-(H||3)/2),j.rotateY(Math.PI/2);let ne=new ce(j,L);ne.position.set(x,0,S),ne.rotation.y=z||0,ne.castShadow=ne.receiveShadow=!0,o.add(ne),c(ne,"concrete");let Pe=new ce(new jt((H||3)*.9,.12),new Oe({color:13646378,roughness:.7}));return Pe.position.set(0,.6,.156),Pe.rotation.x=-.16,ne.add(Pe),ne}function ge(x,S,z){let H=new pt;for(let te=0;te<5;te++){let j=new ce(new Je(1.2,.022,.1),X);j.position.set(0,.13,-.5+te*.25),H.add(j)}for(let te of[-.55,0,.55]){let j=new ce(new Je(.1,.1,1.2),X);j.position.set(te,.06,0),H.add(j)}return H.position.set(x,0,S),H.rotation.y=z||0,H.traverse(te=>te.castShadow=!0),o.add(H),H}let de=(()=>{let x=tn(256,128),S=x.getContext("2d");S.fillStyle="#a3241b",S.fillRect(0,0,256,128);for(let z of[30,98])S.fillStyle="rgba(0,0,0,.35)",S.fillRect(0,z-3,256,6);return S.save(),S.translate(64,64),S.rotate(Math.PI/4),S.fillStyle="#f0c419",S.fillRect(-22,-22,44,44),S.restore(),S.fillStyle="#111",S.font="900 26px Arial",S.textAlign="center",S.fillText("\u{1F525}",64,74),S.font="900 16px Arial",S.fillStyle="#f2e6d0",S.fillText("INFLAMABLE",180,70),Ii(S,256,128,300,["rgba(60,20,10,.6)","rgba(0,0,0,.5)"],.5,2),en(x)})(),ve=new Oe({map:de,roughness:.5,metalness:.4}),Te=new At(.29,.29,.88,20);function k(x,S){let z=new ce(Te,ve);z.position.set(x,.44,S),z.castShadow=!0,o.add(z);let H={m:z,hp:2,dead:!1,burn:0};return z.userData.onHit=(te,j,ne)=>H.dead?!1:(H.hp-=ne,r.sparkBurst(te.point,8,2),H.hp<=0?(H.dead=!0,setTimeout(()=>C(H),60)):H.burn=1.2,!0),c(z,"barrel"),l.barrels.push(H),H}l.barrels=[];function C(x){x.m.visible&&(x.m.visible=!1,h(x.m),Le(x.m.position.clone().setY(.6),4.5,!0))}{let te=function(j,ne,Pe,Me){let nt=Math.hypot(Pe-j,Me-ne),Ue=z.clone();Ue.repeat.set(nt/1.2,2),Ue.needsUpdate=!0;let se=new ce(new jt(nt,2.4),H.clone());se.material.map=Ue,se.position.set((j+Pe)/2,1.2,(ne+Me)/2),se.rotation.y=-Math.atan2(Me-ne,Pe-j),o.add(se);for(let ot=0;ot<=nt;ot+=3){let Nt=new ce(new At(.04,.04,2.6,6),F);Nt.position.set(j+(Pe-j)*ot/nt,1.3,ne+(Me-ne)*ot/nt),Nt.castShadow=!0,o.add(Nt)}},x=tn(128,128),S=x.getContext("2d");S.strokeStyle="#9aa0a6",S.lineWidth=3;for(let j=-128;j<256;j+=16)S.beginPath(),S.moveTo(j,0),S.lineTo(j+128,128),S.stroke(),S.beginPath(),S.moveTo(j+128,0),S.lineTo(j,128),S.stroke();let z=en(x,[1,1]),H=new Oe({map:z,alphaTest:.5,transparent:!1,side:xn,metalness:.6,roughness:.5});te(-26,10,-3.5,10),te(3.5,10,26,10),te(-26,10,-26,-44),te(26,10,26,-44)}l.coverJersey1=pe(0,-.25,0,3.2),ue(-9,-19,0,0),ue(-9,-19,0,1,2.59),ue(7.5,-21,Math.PI/2,2),ue(13.5,-31,0,3),ue(-15,-33,Math.PI/2,4),ue(-19,-8,.1,5),q(-3.2,0,-14,1.1,.2),q(-4.4,0,-14.2,1.1,.5),q(3.4,0,-15,1.1,-.1),q(4.6,0,-15.3,1.1,.3),q(10,0,-8,1.2,.4),ge(-6,-6,.3),ge(5,-4,-.2),k(-5.6,-16.5),k(-5,-17.2),k(-6.1,-17.4),k(9.2,-26),k(9.8,-25.4),q(3,0,-27.3,1.15,0),q(4.2,0,-27.4,1.15,.1),q(1.8,0,-27.2,1.15,-.1),ue(-10,-38,0,1),k(-6.5,-40),k(-6,-40.6),pe(9,-40,.3,3);let B=v("#7e8b92",!0),W=new Oe({map:B.map,normalMap:B.normal,roughness:.55,metalness:.5,side:xn});B.map.repeat.set(8,2),B.normal.repeat.set(32,2);function J(x,S,z,H,te,j){let ne=new ce(new Je(H,te,j),W);return ne.position.set(x,S,z),ne.castShadow=ne.receiveShadow=!0,o.add(ne),c(ne,"metal"),ne}J(-10,4.5,-45,12,9,.3),J(10,4.5,-45,12,9,.3),J(0,7.5,-45,8,3,.3),J(-16,4.5,-65,.3,9,40),J(16,4.5,-65,.3,9,40),J(-6.5,4.5,-85,19,9,.3),J(11,4.5,-85,10,9,.3),J(3,6.5,-85,6,5,.3);{let x=new ce(new Je(32.6,.35,40.6),W);x.position.set(0,9.15,-65),x.castShadow=!0,o.add(x)}{let x=new ce(new jt(32,40),R);x.rotation.x=-Math.PI/2,x.position.set(0,.015,-65),x.receiveShadow=!0,o.add(x),c(x,"concrete")}{let x=tn(512,128),S=x.getContext("2d");S.fillStyle="#e8e2d2",S.fillRect(0,0,512,128),S.fillStyle="#b3261e",S.fillRect(0,0,512,18),S.fillRect(0,110,512,18),S.fillStyle="#1d1d1d",S.font="900 64px Arial",S.textAlign="center",S.fillText("DEP\xD3SITO 7",256,86);let z=new ce(new jt(6,1.5),new Oe({map:en(x),roughness:.7}));z.position.set(0,7.6,-44.8),o.add(z)}{let x=new ce(new Je(8.2,.6,.5),E);x.position.set(0,6.2,-44.9),o.add(x)}for(let x of[-7,7])for(let S of[-55,-65,-75]){let z=new ce(new Je(.3,9,.3),w);z.position.set(x,4.5,S),z.castShadow=!0,o.add(z),c(z,"metal")}{let x=new Oe({color:2236962,emissive:16773328,emissiveIntensity:3});for(let S of[-8,0,8])for(let z of[-52,-64,-76]){let H=new ce(new Je(1.6,.08,.3),x);H.position.set(S,8.7,z),o.add(H)}}{let x=new $i(16769720,40,40,1.6);x.position.set(0,7.5,-64),o.add(x)}{let x=new ce(new Je(5,.15,34),new Oe({color:4869973,roughness:.6,metalness:.6}));x.position.set(-13.4,4,-66),x.castShadow=x.receiveShadow=!0,o.add(x),c(x,"metal");for(let z=-49;z>=-83;z-=2){let H=new ce(new Je(.05,1.05,.05),w);H.position.set(-10.95,4.6,z),o.add(H)}for(let z of[4.6,5.1]){let H=new ce(new Je(.06,.06,34),w);H.position.set(-10.95,z,-66),o.add(H)}for(let z of[-50,-60,-70,-80]){let H=new ce(new Je(.2,4,.2),F);H.position.set(-11.2,2,z),H.castShadow=!0,o.add(H)}let S=new ce(new Je(1.4,.2,8),F);S.position.set(-9.8,2,-45.5-4),S.rotation.x=Math.atan2(4,8),S.position.set(-9.8,2,-45)}q(-.7,0,-56.4,1.15,0),q(.5,0,-56.3,1.15,.1),q(1.7,0,-56.4,1.15,-.05),q(6,0,-66,1.3,.2),q(6,1.3,-66,1.2,.1),q(7.3,0,-66.3,1.3,-.2),q(-5,0,-71,1.3,0),q(-6.3,0,-71.2,1.3,.2),q(-5.6,1.3,-71.1,1.2,.3),q(9,0,-78,1.3,.1),q(-3,0,-80,1.1,0),k(-2.2,-64),k(-1.7,-64.6),k(3.5,-75),k(4.1,-75.5);{let x=new pt,S=new Oe({color:14262811,roughness:.5}),z=new ce(new Rn(1.2,1.1,2,3,.1),S);z.position.y=.85,x.add(z);let H=new ce(new Je(1.1,1.2,.08),E);H.position.set(0,2,.3),x.add(H);for(let te of[-.5,.5]){let j=new ce(new Je(.06,2.4,.06),E);j.position.set(te,1.5,-.3),x.add(j);let ne=new ce(new Je(.1,2.6,.1),E);ne.position.set(te*.8,1.3,-1.05),x.add(ne);let Pe=new ce(new Je(.12,.05,1.1),F);Pe.position.set(te*.4,.15,-1.6),x.add(Pe)}for(let[te,j]of[[-.6,.6],[.6,.6],[-.6,-.7],[.6,-.7]]){let ne=new ce(new At(.28,.28,.22,16),new Oe({color:1118481,roughness:.9}));ne.rotation.z=Math.PI/2,ne.position.set(te,.28,j),x.add(ne)}x.position.set(-7.5,0,-60),x.rotation.y=.6,x.traverse(te=>{te.isMesh&&(te.castShadow=!0,c(te,"metal"))}),o.add(x)}for(let x=-95;x>-200;x-=13)ue(-12-K(0,3),x,K(-.1,.1),(x|0)&7,0),Math.random()<.5&&ue(-12-K(0,3),x,K(-.1,.1),3,2.59),ue(12+K(0,3),x-6,K(-.1,.1),5+((x|0)&3),0);for(let x=-100;x>-200;x-=25)for(let S of[-1,1]){let z=new ce(new At(.08,.12,8,8),F);z.position.set(S*7,4,x),z.castShadow=!0,o.add(z);let H=new ce(new Je(1.6,.08,.25),F);H.position.set(S*6.3,8,x),o.add(H)}l.coverBoss=pe(0,-206.3,0,3.2),pe(-3.3,-206,.25,3),pe(3.3,-206,-.25,3),k(-9,-228),k(-8.4,-228.5),k(10,-232),ue(-24,-245,.3,0),ue(24,-240,-.4,2),ue(-20,-262,1.2,4);{let x=new Oe({color:4867908,roughness:1});for(let S=0;S<40;S++){let z=K(15,40),H=K(20,70),te=K(15,40),j=K(0,Math.PI*2),ne=K(320,520),Pe=new ce(new Je(z,H,te),x);Pe.position.set(Math.sin(j)*ne,H/2,Math.cos(j)*ne-120),o.add(Pe)}}let ee=(()=>{let x=tn(128,128),S=x.getContext("2d");S.strokeStyle="#ff2a1a",S.lineWidth=9,S.beginPath(),S.arc(64,64,52,0,6.3),S.stroke(),S.lineWidth=3,S.beginPath(),S.arc(64,64,38,0,6.3),S.stroke();for(let z=0;z<4;z++)S.save(),S.translate(64,64),S.rotate(z*Math.PI/2),S.fillStyle="#ff2a1a",S.beginPath(),S.moveTo(0,-62),S.lineTo(-8,-48),S.lineTo(8,-48),S.fill(),S.restore();return new ni(x)})(),we=r.glow,Ae=[];function Le(x,S,z,H){s.boom(x.distanceTo(l.cam.pos)),p.position.copy(x).y+=1,p.intensity=400,l.cam.shake=Math.max(l.cam.shake,Ki(9/(x.distanceTo(l.cam.pos)+2),.15,1.2));for(let te=0;te<(H?6:14);te++){let j=new In(new An({map:we,color:Tx([16765056,16751168,16738848]),blending:Nn,transparent:!0,depthWrite:!1}));j.position.copy(x).add(dt(K(-.6,.6),K(-.2,.8),K(-.6,.6))),o.add(j),Ae.push({s:j,life:K(.5,.9),max:.9,size:K(2,4)*S/4,v:dt(K(-2,2),K(1,4),K(-2,2))})}if(!H){for(let te=0;te<6;te++)r.smoke(x.clone().add(dt(K(-1,1),K(0,1.5),K(-1,1))),K(3,5),K(3,5),dt(K(-.4,.4),K(1,2),K(-.4,.4)),2828068,.75);r.debris(x,E,12,6,2.5)}if(r.sparkBurst(x,H?25:60,H?5:9),z){for(let te of oe)!te.dead&&te.root.position.distanceTo(x)<S&&te.hit(99,"blast",x);for(let te of l.barrels)!te.dead&&te.m.position.distanceTo(x)<S*.8&&(te.dead=!0,setTimeout(()=>C(te),180+Math.random()*200));x.distanceTo(l.cam.pos)<3.2&&M.hurt("\xA1TE ALCANZ\xD3 LA EXPLOSI\xD3N!")}}let Be=[];function D(x,S){let z=new $t().setFromPoints([x,S]),H=new Zo(z,new Fr({color:16765562,transparent:!0,opacity:.9,blending:Nn}));o.add(H),Be.push({l:H,life:.07})}function Ce(x){let S=new In(new An({map:we,blending:Nn,transparent:!0,depthWrite:!1}));S.position.copy(x),S.scale.setScalar(.6),o.add(S),Ae.push({s:S,life:.06,max:.06,size:.6,v:dt(0,0,0)})}let me=document.createElement("div");me.id="mhud",me.innerHTML=`<style>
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
  <div class="boss"><span>HELIC\xD3PTERO DE ATAQUE</span><div><b></b></div></div><div class="ban"></div><div class="cov">A CUBIERTO</div><div class="res"></div>`,document.body.appendChild(me);let be=x=>me.querySelector(x),xe=0;function He(x,S,z){let H=be(".ban");H.innerHTML=x+(S?"<small>"+S+"</small>":""),H.classList.add("on"),clearTimeout(xe),xe=setTimeout(()=>H.classList.remove("on"),(z||1.6)*1e3)}function Fe(x,S,z){let H=x.clone().project(a.camera);if(H.z>1)return;let te=document.createElement("div");te.className="pop",te.textContent=S,z&&(te.style.color=z),te.style.left=(H.x+1)/2*innerWidth+"px",te.style.top=(1-H.y)/2*innerHeight+"px",me.appendChild(te),requestAnimationFrame(()=>{te.style.transform="translate(-50%,-160%)",te.style.opacity=0}),setTimeout(()=>te.remove(),1e3)}function T(x,S,z){let H=be(".boss");H.style.display=x?"block":"none",z&&(H.querySelector("span").textContent=z),S!==void 0&&(H.querySelector("b").style.width=Ki(S,0,1)*100+"%")}let M={lives:5,max:6,score:0,combo:0,comboT:0,inv:0,shots:0,hits:0,heads:0,kills:0,t0:0,hurtN:0,dead:!1,hurt(x){if(this.inv>0||this.dead||!l.active)return;this.lives--,this.hurtN++,this.inv=1.3,this.combo=0,l.cam.shake=1,s.hurt(),a.hurtPhone();let S=be(".dmg");S.style.transition="none",S.style.opacity=1,S.offsetWidth,S.style.transition="opacity .9s",S.style.opacity=0,x&&He(x,null,1),Y(),this.lives<=0&&ie()},add(x,S,z){this.combo++,this.comboT=2.2;let H=1+Math.min(4,Math.floor(this.combo/4));this.score+=x*H,be(".score").textContent=this.score.toLocaleString("es-AR"),be(".combo").textContent=this.combo>1?"COMBO x"+this.combo+(H>1?"  \xB7  PUNTOS x"+H:""):"",S&&Fe(S,(z?z+" ":"")+"+"+x*H,z&&/HEAD|CABEZA/.test(z)?"#ff6a4a":null)}};function Y(){be(".lifes").innerHTML=Array.from({length:Math.max(M.max,M.lives)},(x,S)=>'<i class="'+(S<M.lives?"":"off")+'"></i>').join("")}let re={fabric:new Oe({color:2369324,roughness:.95}),vest:new Oe({color:3817779,roughness:.9}),helmet:new Oe({color:3159339,roughness:.6,metalness:.2}),visor:new Oe({color:2228224,emissive:16719374,emissiveIntensity:3}),boot:new Oe({color:1184274,roughness:.8}),gun:new Oe({color:1316120,roughness:.45,metalness:.6}),armor:new Oe({color:6184005,roughness:.45,metalness:.55}),yellow:new Oe({color:15254046,roughness:.7,emissive:3154944}),shirt:new Oe({color:15328988,roughness:.9}),jeans:new Oe({color:3428474,roughness:.9}),skin:new Oe({color:13212284,roughness:.7}),hair:new Oe({color:2759442,roughness:.9}),pack:new Oe({color:5595183,roughness:.9})},_e={thigh:new Gn(.078,.3,4,10),shin:new Gn(.064,.3,4,10),boot:new Rn(.13,.11,.28,2,.03),pelvis:new Rn(.34,.2,.22,2,.05),chest:new Rn(.36,.48,.22,3,.06),vest:new Rn(.41,.36,.28,3,.05),head:new Wn(.105,16,12),helmet:new Wn(.128,16,10,0,Math.PI*2,0,Math.PI*.55),visor:new Rn(.17,.045,.05,2,.015),upper:new Gn(.056,.22,4,10),fore:new Gn(.05,.2,4,10),hand:new Wn(.05,10,8),pouch:new Rn(.09,.1,.06,2,.015),recv:new Je(.05,.085,.42),barrel:new At(.012,.012,.32,8),mag:new Je(.03,.16,.06),stock:new Je(.04,.1,.2),tube:new At(.055,.055,.8,12),hair:new Wn(.11,14,10,0,Math.PI*2,0,Math.PI*.5)},oe=[];l.enemies=oe;function ze(x){let S=x==="hostage",z=x==="heavy",H=new pt,te=new pt,j=new pt,ne=new pt;H.add(te),te.position.y=.95,te.add(j),j.position.y=.06;let Pe=[],Me=(yt,Rt,Vt,Ot,Ft,On,bt)=>{let Wt=new ce(yt,Rt);return Wt.position.set(Ot,Ft,On),Wt.castShadow=!0,Vt.add(Wt),bt&&(Wt.userData.part=bt,Pe.push(Wt)),Wt},nt=[];for(let yt of[-1,1]){let Rt=new pt;Rt.position.set(yt*.1,0,0),te.add(Rt),Me(_e.thigh,S?re.jeans:re.fabric,Rt,0,-.22,0,"limb");let Vt=new pt;Vt.position.y=-.45,Rt.add(Vt),Me(_e.shin,S?re.jeans:re.fabric,Vt,0,-.21,0,"limb"),Me(_e.boot,re.boot,Vt,0,-.44,.05,"limb"),nt.push({th:Rt,kn:Vt})}if(Me(_e.pelvis,S?re.jeans:re.fabric,te,0,0,0,"body"),Me(_e.chest,S?re.shirt:re.fabric,j,0,.26,0,"body"),!S){Me(_e.vest,z?re.armor:x==="carrier"?re.yellow:re.vest,j,0,.27,0,"body");for(let yt of[-.11,0,.11])Me(_e.pouch,re.vest,j,yt,.2,.16);if(z){let Rt=Me(new Rn(.2,.1,.26,2,.04),re.armor,j,-.24,.5,0,"body").clone();Rt.position.x=.24,j.add(Rt),Rt.userData.part="body",Pe.push(Rt)}(x==="rpg"||x==="carrier")&&Me(new Rn(.3,.38,.16,2,.05),re.pack,j,0,.3,-.2,"body")}ne.position.y=.62,j.add(ne),Me(_e.head,S?re.skin:re.fabric,ne,0,0,0,"head");let Ue=null;S?Me(_e.hair,re.hair,ne,0,.02,-.01,"head"):(Ue=Me(_e.helmet,z?re.armor:re.helmet,ne,0,.03,-.005,"head"),z&&Ue.scale.set(1.08,1.15,1.1),Me(_e.visor,re.visor,ne,0,.005,.088,"head"));let se=[];for(let yt of[-1,1]){let Rt=new pt;Rt.position.set(yt*.23,.46,0),j.add(Rt),Me(_e.upper,S?re.shirt:re.fabric,Rt,0,-.15,0,"limb");let Vt=new pt;Vt.position.y=-.3,Rt.add(Vt),Me(_e.fore,S?re.shirt:re.fabric,Vt,0,-.14,0,"limb"),Me(_e.hand,S?re.skin:re.boot,Vt,0,-.29,0,"limb"),se.push({sh:Rt,el:Vt})}let ot=null,Nt=new Dt;if(!S&&x!=="carrier"){if(ot=new pt,j.add(ot),x==="rpg"){Me(_e.tube,re.pack,ot,0,0,.05).rotation.x=Math.PI/2;let yt=Me(new _s(.08,.22,10),re.armor,ot,0,0,.52);yt.rotation.x=Math.PI/2,Nt.position.set(0,0,.6)}else{Me(_e.recv,re.gun,ot,0,0,.05);let yt=Me(_e.barrel,re.gun,ot,0,.015,.4);yt.rotation.x=Math.PI/2,Me(_e.mag,re.gun,ot,0,-.1,.1).rotation.x=.25,Me(_e.stock,re.gun,ot,0,-.02,-.22),Nt.position.set(0,.015,.57),z&&ot.scale.set(1.6,1.6,1.2)}ot.add(Nt)}z&&H.scale.setScalar(1.18);let rn=new In(new An({map:ee,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return rn.renderOrder=20,rn.visible=!1,rn.position.set(0,1.25,0),H.add(rn),H.traverse(yt=>{yt.isMesh&&(yt.receiveShadow=!1)}),{root:H,hips:te,torso:j,head:ne,legs:nt,arms:se,gun:ot,muz:Nt,helmet:Ue,parts:Pe,ring:rn}}let fe={rifle:{hp:3,tele:1.75,cool:[2.2,4.2],speed:4.2,pts:100},heavy:{hp:18,tele:1.4,cool:[1.8,3],speed:1.3,pts:600},rpg:{hp:3,tele:2.3,cool:[4.5,6.5],speed:3.8,pts:200},grenade:{hp:3,tele:1.1,cool:[5.5,7.5],speed:4,pts:150},carrier:{hp:2,tele:99,cool:[99,99],speed:5.2,pts:300},hostage:{hp:1,tele:99,cool:[99,99],speed:2,pts:0}},Ge=0;function qe(x){let S=x.type||"rifle",z=fe[S],H=ze(S),te=dt(...x.from||x.to),j=dt(...x.to);H.root.position.copy(te),o.add(H.root);let ne=Object.assign(H,{kind:S,sp:z,hp:z.hp,dead:!1,state:x.from?"run":"pop",to:j,crouch:x.crouch?1:0,wantCrouch:!!x.crouch,t:0,cool:K(.4,1.3)+(x.wait||0),tele:0,flinch:0,fall:0,fv:0,ph:K(0,6),aimK:0,hitT:0,onTop:x.to[1]>.1,hold:null,captor:null,side:x.side||0,gone:0,fallDir:1,lastP:te.clone()});ne.state==="pop"&&(ne.crouch=1,ne.popT=x.delay||0);for(let Pe of ne.parts)Pe.userData.onHit=(Me,nt,Ue)=>ne.hit(Ue,Pe.userData.part,Me.point,nt),c(Pe,"enemy");return ne.hit=(Pe,Me,nt,Ue)=>{if(ne.dead)return!1;if(ne.kind==="hostage")return Me!=="blast"&&(M.hurt("\xA1NO LE DISPARES AL REH\xC9N!"),r.smoke(nt,.25,.5,dt(0,.2,0),6949643,.6)),!0;let se=Pe*(Me==="head"?ne.kind==="heavy"?2.5:4:Me==="limb"?.7:1);return ne.hp-=se,ne.flinch=1,ne.hitT=.12,nt&&(Me==="head"&&ne.helmet&&r.sparkBurst(nt,6,2),r.smoke(nt,.22,.45,dt(0,.3,0),5900810,.55)),ne.state==="tele"&&ne.tele<ne.sp.tele*.9&&ne.kind!=="heavy"&&(ne.state="idle",ne.cool=K(.5,.9),ne.ring.visible=!1,Ge=Math.max(0,Ge-1)),ne.hp<=0?it(ne,Me,nt):ne.kind==="heavy"&&(s.thunk(4,0),nt&&Fe(nt,"\xA1BLINDADO!","#9ad0ff")),!0},oe.push(ne),ne}function it(x,S,z){x.dead=!0,x.state="dead",x.ring.visible&&(x.ring.visible=!1,Ge=Math.max(0,Ge-1));for(let j of x.parts)h(j);x.fallDir=Math.random()<.75?1:-1,x.fv=0,M.kills++;let H=S==="head";H&&M.heads++;let te=x.sp.pts+(H?50:0);if(M.add(te,z||x.root.position.clone().setY(1.6),H?"HEADSHOT":null),H&&x.helmet){let j=x.helmet,ne=new I;j.getWorldPosition(ne),x.head.remove(j),j.position.copy(ne),o.add(j),Ie.push({o:j,v:dt(K(-1.5,1.5),K(3,5),K(-3,-1)),s:dt(K(-12,12),K(-12,12),K(-12,12)),life:3})}if(x.kind==="carrier"){let j=Math.random()<.55?"rifle":"escopeta";a.giveWeapon(j,j==="rifle"?90:24),He(j==="rifle"?"\xA1AMETRALLADORA!":"\xA1ESCOPETA!",j==="rifle"?"90 balas \xB7 autom\xE1tica":"24 cartuchos \xB7 bombe\xE1 con el celu",1.6),s.pickup()}if(x.hold){let j=x.hold;j.captor=null,j.state="free",j.t=0,M.lives=Math.min(M.max,M.lives+1),Y(),He("\xA1REH\xC9N A SALVO!","+1 VIDA",1.6),s.pickup()}x.kind==="heavy"&&(l.cam.shake=.5,He("\xA1BLINDADO ABATIDO!",null,1.2))}let Ie=[],rt=[],ut=new Wn(.055,12,10),Ke=new Oe({color:3951146,roughness:.6}),et=r.glow;function Ve(x){let S=x.root.position.clone().add(dt(0,1.7*x.root.scale.y,0)),z=l.cam.pos.clone();z.y=0;let H=z.clone().sub(S).setY(0),te=H.length();H.normalize();let j=S.clone().addScaledVector(H,Math.max(2,te-7.5)).setY(.06),ne=1.9,Pe=j.clone().sub(S).divideScalar(ne);Pe.y=(j.y-S.y+.5*9.81*ne*ne)/ne;let Me=new ce(ut,Ke);Me.position.copy(S),Me.castShadow=!0,o.add(Me);let nt=new In(new An({map:et,color:16722458,blending:Nn,depthTest:!1,transparent:!0}));nt.scale.setScalar(.35),nt.renderOrder=19,Me.add(nt);let Ue={kind:"grenade",m:Me,v:Pe,fuse:3.1,bl:nt,done:!1};Me.userData.onHit=()=>Ue.done?!1:(Ue.done=!0,o.remove(Me),h(Me),Le(Me.position.clone(),3.5,!0),M.add(80,Me.position,"\xA1GRANADA!"),!0),c(Me,"grenade"),rt.push(Ue),He("\xA1GRANADA!","disp\xE1rale antes de que explote",1.2),s.whiz()}let ct=(()=>{let x=new pt,S=new ce(new At(.045,.045,.5,10),new Oe({color:5660730,roughness:.6}));S.rotation.x=Math.PI/2,x.add(S);let z=new ce(new _s(.045,.16,10),new Oe({color:546,metalness:.5}));return z.rotation.x=Math.PI/2,z.position.z=.33,x.add(z),x})();function mt(x,S,z){let H=ct.clone();H.position.copy(x),z&&H.scale.setScalar(1.6),o.add(H);let te=new In(new An({map:we,color:16752704,blending:Nn,transparent:!0,depthWrite:!1}));te.scale.setScalar(.7),te.position.z=-.35,H.add(te);let j=l.cam.pos.clone().add(dt(K(-.3,.3),-.2,0)),ne={kind:"rocket",m:H,v:j.clone().sub(x).normalize().multiplyScalar(S),speed:S,done:!1,smokeT:0};return H.lookAt(j),H.traverse(Pe=>{Pe.isMesh&&(Pe.userData.onHit=()=>ne.done?!1:(ne.done=!0,o.remove(H),H.traverse(Me=>h(Me)),Le(H.position.clone(),2.5,!0),M.add(120,H.position,"\xA1COHETE DERRIBADO!"),!0),c(Pe,"rocket"))}),rt.push(ne),s.rocket(),ne}function zt(){let x=new pt,S=new pt;x.add(S);let z=new Oe({color:2896182,roughness:.45,metalness:.5}),H=new pi({color:1054236,roughness:.05,metalness:.6,clearcoat:1}),te=E,j=new ce(new Gn(1.05,2.6,8,18),z);j.rotation.x=Math.PI/2,j.scale.set(1,1,.9),S.add(j);let ne=new ce(new Wn(.98,18,12,0,Math.PI*2,0,Math.PI*.5),H);ne.rotation.x=Math.PI/2,ne.position.set(0,.1,1.55),ne.scale.set(.95,1,.8),S.add(ne);let Pe=new ce(new At(.18,.42,5.2,12),z);Pe.rotation.x=Math.PI/2,Pe.position.set(0,.35,-4.1),S.add(Pe);let Me=new ce(new Je(.1,1.4,.8),z);Me.position.set(0,.95,-6.4),Me.rotation.x=-.35,S.add(Me);let nt=new ce(new Je(1.6,.06,.45),z);nt.position.set(0,.4,-5.8),S.add(nt);let Ue=new ce(new At(.15,.25,.55,10),te);Ue.position.y=1.25,S.add(Ue);let se=new pt;se.position.y=1.55,S.add(se);for(let bt=0;bt<4;bt++){let Wt=new ce(new Je(.28,.04,5.6),te);Wt.position.z=2.8;let Fn=new pt;Fn.rotation.y=bt*Math.PI/2,Fn.add(Wt),se.add(Fn)}let ot=new ce(new Vn(5.6,40),new ei({color:1118481,transparent:!0,opacity:.16,depthWrite:!1,side:xn}));ot.rotation.x=-Math.PI/2,se.add(ot);let Nt=new pt;Nt.position.set(.12,1,-6.45),S.add(Nt);for(let bt=0;bt<2;bt++){let Wt=new ce(new Je(.03,1.3,.1),te);Wt.rotation.x=bt*Math.PI/2,Nt.add(Wt)}for(let bt of[-1,1]){let Wt=new ce(new At(.05,.05,3.6,8),te);Wt.rotation.x=Math.PI/2,Wt.position.set(bt*.95,-1.35,.2),S.add(Wt);for(let Zr of[-.8,1]){let is=new ce(new At(.04,.04,.6,6),te);is.position.set(bt*.85,-1.08,Zr),is.rotation.z=bt*.3,S.add(is)}let Fn=new ce(new At(.2,.2,1.1,12),te);Fn.rotation.x=Math.PI/2,Fn.position.set(bt*1.55,-.35,.5),S.add(Fn);let ns=new ce(new Je(.6,.08,.4),z);ns.position.set(bt*1.2,-.25,.5),S.add(ns)}let rn=ze("rifle");rn.root.position.set(1,-1.05,.3),rn.root.rotation.y=Math.PI/2,rn.legs.forEach(bt=>{bt.th.rotation.x=-1.5,bt.kn.rotation.x=1.5}),rn.hips.position.y=.62,S.add(rn.root);let yt=new ce(new At(.05,.05,1,8),te);yt.rotation.z=Math.PI/2,yt.position.set(1.65,0,.3),S.add(yt);let Rt=new Dt;Rt.position.set(2.2,0,.3),S.add(Rt);let Vt=new In(new An({map:et,color:16719904,blending:Nn,transparent:!0,depthWrite:!1}));Vt.position.set(0,1.1,-3),Vt.scale.setScalar(.8),S.add(Vt);let Ot=new In(new An({map:ee,depthTest:!1,transparent:!0,sizeAttenuation:!1}));Ot.renderOrder=20,Ot.visible=!1,Ot.position.set(1.4,0,.3),S.add(Ot),x.traverse(bt=>{bt.isMesh&&(bt.castShadow=!0)}),o.add(x),x.visible=!1;let Ft={g:x,body:S,rotor:se,trot:Nt,muz:Rt,beacon:Vt,ring:Ot,hp:1,max:1,vel:dt(0,0,0),target:dt(0,20,-100),alive:!1,dying:0,t:0,atk:null,atkT:3,smokeT:0,name:"",hitFlash:0,spin:0},On=[];return x.traverse(bt=>{bt.isMesh&&bt!==ot&&(bt.userData.onHit=(Wt,Fn,ns)=>Ft.damage(ns,Wt.point),On.push(bt))}),Ft.enable=bt=>{for(let Wt of On)h(Wt),bt&&c(Wt,"heli")},Ft.damage=(bt,Wt)=>!Ft.alive||Ft.dying?!1:(Ft.hp-=bt,r.sparkBurst(Wt,5,3),Ft.hitFlash=.06,M.add(10,null),T(!0,Ft.hp/Ft.max),Ft.ring.visible&&Ft.atk&&Ft.atk.t<Ft.atk.tele*.9&&Math.random()<.12&&(Ft.ring.visible=!1,Ft.atk=null,Ft.atkT=1.2),Ft.hp<=0&&ht(Ft),!0),Ft}function ht(x){x.dying=1,x.ring.visible=!1,x.atk=null,x.enable(!1),T(!1),Le(x.g.position.clone(),6,!0),M.add(x.pts||2e3,x.g.position.clone(),"\xA1DERRIBADO!"),l.slowFor(3.2,.22),s.rotorLevel(0)}let ae=zt(),G=[{type:"intro",pos:[0,1.65,17],look:[0,1.5,-20],dur:3.2},{type:"move",pts:[[0,1.65,17],[0,1.65,9],[0,1.65,.55]],speed:4.2,look:[0,1.4,-20]},{type:"fight",name:"PATIO",peek:[0,1.65,.55],cover:[0,.72,.95],look:[0,1.3,-20],waves:[[{to:[-3.2,0,-15],crouch:1},{from:[-17,0,-24],to:[-11,0,-14.8]},{to:[3.9,0,-16],crouch:1,delay:.6}],[{from:[-2,0,-44],to:[-6.5,0,-18.6],crouch:1},{from:[4,0,-44],to:[7.2,0,-17.6]},{to:[13.5,2.59,-30]},{type:"rpg",from:[16,0,-44],to:[2.6,0,-37],crouch:1,wait:1.5}],[{type:"carrier",from:[-22,0,-27],to:[20,0,-27]},{from:[0,0,-44],to:[1,0,-24]},{type:"grenade",to:[-9,5.18,-19]},{to:[4.6,0,-16.4],crouch:1,delay:.5}]]},{type:"move",pts:[[0,1.65,.55],[2.4,1.65,.4],[3.6,1.65,-8],[3.3,1.65,-18],[3,1.65,-26.2]],speed:4.6,look:[0,1.6,-45]},{type:"fight",name:"DEP\xD3SITO",peek:[3,1.65,-26.2],cover:[3,.74,-25.7],look:[0,2.2,-45],waves:[[{from:[0,0,-55],to:[-2.5,0,-47.5]},{from:[1,0,-55],to:[2.8,0,-47.8],crouch:1},{to:[-6.2,0,-40.5],crouch:1}],[{to:[-7,9.3,-45.4],wait:.5},{to:[8,9.3,-45.4],wait:1.2},{type:"grenade",from:[-1,0,-58],to:[-1,0,-48]},{from:[-16,0,-33],to:[-4.8,0,-38.4],crouch:1}],[{type:"hostage",from:[0,0,-58],to:[.6,0,-45.8]},{type:"rpg",to:[9,0,-41.4],crouch:1,wait:1},{from:[20,0,-38],to:[8.4,0,-39.4],crouch:1}]]},{type:"move",pts:[[3,1.65,-26.2],[1.6,1.65,-36],[0,1.65,-44],[0,1.65,-50],[.5,1.65,-55.3]],speed:4.8,look:[0,2.5,-75]},{type:"fight",name:"ADENTRO",peek:[.5,1.65,-55.3],cover:[.5,.74,-54.8],look:[0,2.6,-72],waves:[[{to:[-12.4,4.07,-76]},{to:[-12.4,4.07,-81],wait:.8},{to:[6.3,0,-64.6],crouch:1}],[{type:"carrier",from:[-14,0,-82],to:[14,0,-72]},{from:[3,0,-92],to:[-5.4,0,-69.6],crouch:1},{type:"grenade",to:[-12.4,4.07,-79]},{to:[9.2,0,-76.6],crouch:1}],[{type:"heavy",from:[3,0,-92],to:[1.5,0,-63.5]},{to:[-12.4,4.07,-77.5],wait:1.5},{from:[-14,0,-82],to:[-3.2,0,-78.6],crouch:1}]]},{type:"move",pts:[[.5,1.65,-55.3],[2.6,1.65,-66],[3,1.65,-80],[3,1.65,-88]],speed:5.2,look:[3,1.7,-100]},{type:"run",pts:[[3,1.65,-88],[1.5,1.65,-100],[-1.5,1.65,-125],[1.5,1.65,-150],[-1,1.65,-175],[0,1.65,-195],[0,1.65,-204.7]],speed:5.6,look:"path"},{type:"boss",name:"HELIPUERTO",peek:[0,1.65,-204.7],cover:[0,.72,-204.25],look:[0,6,-240]},{type:"end"}];G.forEach(x=>{x.pts&&(x.curve=new zr(x.pts.map(S=>dt(...S)),!1,"centripetal"),x.len=x.curve.getLength())});let ke=-1,ye=null,je=0,Ye=-1,xt=0,at=dt(0,1.5,-20),wt=0,Qe=l.cam;function St(x){at.copy(x)}function Gt(){if(ke++,ye=G[ke],je=0,!!ye){for(let x=oe.length-1;x>=0;x--)oe[x].dead&&(o.remove(oe[x].root),oe.splice(x,1));ye.type==="intro"&&(Qe.pos.set(...ye.pos),St(dt(...ye.look)),He("OPERACI\xD3N DEP\xD3SITO 7","Entr\xE1, limpi\xE1 la zona y sal\xED vivo",3)),(ye.type==="move"||ye.type==="run")&&(ye.u=0,ye.look!=="path"&&St(dt(...ye.look))),ye.type==="fight"&&(Ye=-1,xt=.4,St(dt(...ye.look)),He(ye.name,ke===2?"Baj\xE1 el celu (o manten\xE9 CUBRIRSE) para cubrirte y recargar":null,2)),ye.type==="run"&&(wt=0,He("\xA1CORR\xC9!",null,1)),ye.type==="boss"&&(St(dt(...ye.look)),ur()),ye.type==="end"&&Q(!0)}}let dn=dt(0,0,0),si=dt(0,1,0);function qn(){return Qe.coverK>.55}function ri(x){let S=new I;x.muz.getWorldPosition(S),Ce(S);let z=S.distanceTo(Qe.pos);if(s.enemyShot(z,Ki((S.x-Qe.pos.x)/15,-1,1)),x.kind==="rpg"){mt(S,15);return}if(x.kind==="grenade"){Ve(x);return}let H=Qe.pos.clone().add(dt(K(-.4,.4),K(-.3,.2),0));if(qn()){let te=Qe.pos.clone().add(dt(K(-.5,.5),-.25,-.55));D(S,te),r.sparkBurst(te,10,2),s.ric()}else D(S,H),M.hurt(x.kind==="heavy"?"\xA1ESCOPETAZO!":null)}function es(x,S){let z=x.root,H=dn.copy(Qe.pos).sub(z.position);H.y=0;let te=Math.atan2(H.x,H.z);if(x.flinch=Math.max(0,x.flinch-S*5),x.hitT=Math.max(0,x.hitT-S),x.dead){x.fv+=S*7;let Ue=Ki(x.fall+x.fv*S,0,1);x.fall=Ue,z.rotation.x=-x.fallDir*1.45*Ue*Ue,x.hips.position.y=.95-.25*Ue;for(let se of x.legs)se.th.rotation.x=-.5*Ue,se.kn.rotation.x=.9*Ue;for(let se of x.arms)se.sh.rotation.x=-2.2*Ue;x.onTop&&Ue>=1&&x.gone===0&&(x.gone=1);return}if(x.t+=S,x.kind==="hostage"){if(x.state==="free"){x.t+=S;let Ue=dt(x.root.position.x+(x.root.position.x<0?-1:1)*10,0,x.root.position.z);if(Yn(x,Ue,4.5,S),x.t>3.5){x.dead=!0,x.root.visible=!1;for(let se of x.parts)h(se)}return}x.state==="run"&&Yn(x,x.to,1.6,S)&&(x.state="held"),z.rotation.y=un(z.rotation.y,te,6,S);for(let Ue of x.arms)Ue.sh.rotation.x=-.2,Ue.sh.rotation.z=(Ue.sh.position.x>0?1:-1)*-.25;return}if(x.state==="run"){if(x.aimK=un(x.aimK,0,8,S),Yn(x,x.to,x.sp.speed,S)){if(x.kind==="carrier"){x.dead=!0,x.root.visible=!1;for(let se of x.parts)h(se);return}x.state="idle"}}else if(x.state==="pop")x.popT-=S,x.popT<=0&&(x.state="idle");else if(z.rotation.y=un(z.rotation.y,te,7,S),x.kind==="heavy"&&H.length()>7.5&&x.state!=="tele"&&Yn(x,Qe.pos.clone().setY(0),x.sp.speed,S,!0),x.state==="idle")x.crouch=un(x.crouch,x.wantCrouch?1:0,6,S),x.aimK=un(x.aimK,x.wantCrouch?.3:.6,5,S),x.cool-=S,x.cool<=0&&Ge<(ye&&(ye.type==="boss"||ke<=2)?1:2)&&l.active&&M.lives>0&&(x.state="tele",x.tele=0,Ge++,x.ring.visible=!0,s.lock());else if(x.state==="tele"){x.crouch=un(x.crouch,0,9,S),x.aimK=un(x.aimK,1,9,S),x.tele+=S;let Ue=x.tele/x.sp.tele;x.ring.scale.setScalar(.2-.13*Ue),x.ring.material.opacity=.5+.5*Math.abs(Math.sin(x.tele*(8+10*Ue))),Ue>=1&&(x.ring.visible=!1,Ge=Math.max(0,Ge-1),ri(x),x.state="idle",x.cool=K(...x.sp.cool))}let j=x.crouch;if(x.hips.position.y=.95-.37*j,x.state!=="run")for(let Ue of x.legs)Ue.th.rotation.x=un(Ue.th.rotation.x,-1.25*j,10,S),Ue.kn.rotation.x=un(Ue.kn.rotation.x,2.1*j,10,S);let ne=Math.atan2(Qe.pos.y-(z.position.y+1.4),Math.max(1,H.length()));x.torso.rotation.x=.25*j-ne*x.aimK*.8+x.flinch*-.35,x.torso.rotation.z=x.flinch*.15*Math.sin(x.t*40);let[Pe,Me]=x.arms,nt=x.aimK;x.kind==="carrier"?(Pe.sh.rotation.x=Math.sin(x.ph)*.8,Me.sh.rotation.x=-Math.sin(x.ph)*.8):(Me.sh.rotation.x=-.5-1*nt,Me.el.rotation.x=-.9+.5*nt,Me.sh.rotation.z=.15,Pe.sh.rotation.x=-.7-.8*nt,Pe.sh.rotation.z=-.5+.1*nt,Pe.el.rotation.x=-.7+.2*nt),x.gun&&(x.kind==="rpg"?(x.gun.position.set(.18,.56-.05*(1-nt),-.02),x.gun.rotation.set(.6*(1-nt),0,0)):(x.gun.position.set(.07,.3+.14*nt,.26),x.gun.rotation.set(.55*(1-nt),0,0))),x.head.rotation.x=-ne*.5}function Yn(x,S,z,H,te){let j=x.root,ne=dn.copy(S).sub(j.position);ne.y=0;let Pe=ne.length();if(j.position.y=un(j.position.y,S.y,4,H),Pe<.08)return j.position.x=S.x,j.position.z=S.z,!0;let Me=Math.min(Pe,z*H);j.position.addScaledVector(ne.normalize(),Me),te||(j.rotation.y=un(j.rotation.y,Math.atan2(ne.x,ne.z),10,H)),x.ph+=H*z*2.6;let nt=Math.sin(x.ph);for(let Ue=0;Ue<2;Ue++){let se=x.legs[Ue],ot=Ue?1:-1;se.th.rotation.x=ot*nt*.75-.15,se.kn.rotation.x=.25+Math.max(0,-ot*Math.cos(x.ph))*1.1}return x.crouch=un(x.crouch,0,8,H),x.hips.position.y=.95+Math.abs(Math.cos(x.ph))*.04,!1}function ts(){return oe.some(x=>!x.dead&&x.kind!=="hostage"&&x.kind!=="carrier")}function mi(x){let S=null;for(let z of x){if(z.type==="hostage"){let H=qe(z),te=qe({type:"rifle",from:[z.from[0]+.45,0,z.from[2]-.35],to:[z.to[0]+.45,0,z.to[2]-.35]});te.hold=H,H.captor=te,S=te;continue}setTimeout(()=>{l.active&&qe(z)},(z.delay||0)*1e3+Math.random()*250)}}let Zn=0;function ur(){Zn=0,ae.g.visible=!0,ae.alive=!0,ae.dying=0,ae.max=ae.hp=80,ae.pts=5e3,ae.enable(!0),a.giveWeapon("rifle",150),ae.g.position.set(-60,30,-280),ae.target.set(-6,11,-238),ae.atkT=3.5,s.rotorLevel(1),T(!0,1,"HELIC\xD3PTERO DE ATAQUE"),He("\xA1HELIC\xD3PTERO!","Te tiraron una AMETRALLADORA \xB7 cubrite cuando te apunte",2.6),s.music(2),setTimeout(()=>{l.active&&ye&&ye.type==="boss"&&mi([{from:[-20,0,-250],to:[-8.4,0,-229.4],crouch:1},{from:[20,0,-250],to:[9.4,0,-233.4],crouch:1}])},5e3)}function gi(x,S,z){if(!x.alive||x.dying)return;if(!x.atk){if(x.atkT-=S,x.atkT<=0){let te=Math.random()<(z?.5:.45)?"rockets":"gun";x.atk={type:te,t:0,tele:te==="gun"?1.6:1.2,n:0},x.ring.visible=!0,s.lock(),te==="gun"&&He("\xA1TE APUNTA!",z?"disparale r\xE1pido":"cubrite",.9)}return}let H=x.atk;if(H.t+=S,H.t<H.tele){x.ring.scale.setScalar(.3-.18*H.t/H.tele),x.ring.material.opacity=.5+.5*Math.abs(Math.sin(H.t*14));return}if(x.ring.visible=!1,H.type==="gun"){if(H.n===0){let te=new I;x.muz.getWorldPosition(te);for(let j=0;j<6;j++)setTimeout(()=>{D(te,Qe.pos.clone().add(dt(K(-1.5,1.5),K(-1,.5),0))),Ce(te),s.enemyShot(30,0)},j*70);if(qn()){for(let j=0;j<8;j++)r.sparkBurst(Qe.pos.clone().add(dt(K(-1.5,1.5),-.3,-.6)),5,2);s.ric()}else M.hurt("\xA1TE AMETRALL\xD3!");H.n=1}H.t>H.tele+.6&&(x.atk=null,x.atkT=K(2.2,3.6))}else{if(H.n<3&&H.t>H.tele+H.n*.55){let te=new I;x.body.localToWorld(te.set((H.n%2?1:-1)*1.55,-.35,1.1)),mt(te,z?9:13,!0),H.n++}H.n>=3&&H.t>H.tele+2&&(x.atk=null,x.atkT=K(2.4,3.8))}}function A(x,S){if(!x.g.visible)return;if(x.t+=S,x.rotor.rotation.y+=S*28,x.trot.rotation.x+=S*40,x.beacon.material.opacity=x.t%1<.15?1:.1,x.dying){x.dying+=S,x.vel.y-=9.81*S*.6,x.spin+=S*5,x.g.rotation.y+=x.spin*S,x.g.position.addScaledVector(x.vel,S),x.smokeT-=S,x.smokeT<=0&&(x.smokeT=.05,r.smoke(x.g.position.clone(),2.5,3,dt(0,1,0),1907482,.7)),x.g.position.y<1&&x.dying<99&&(x.dying=99,x.g.visible=!1,Le(x.g.position.clone().setY(1),8,!0),Le(x.g.position.clone().add(dt(2,1,1)),6,!1),l.cam.shake=1.4,x.alive=!1);return}let z=dn.copy(x.target).sub(x.g.position);x.vel.addScaledVector(z,S*1.2).multiplyScalar(1-S*1.1),x.g.position.addScaledVector(x.vel,S);let H=Qe.pos.clone().sub(x.g.position),te=Math.atan2(H.x,H.z);x.g.rotation.y=un(x.g.rotation.y,te-(x.side||.9),2,S);let j=x.vel.clone().applyAxisAngle(si,-x.g.rotation.y);x.body.rotation.z=un(x.body.rotation.z,Ki(-j.x*.05,-.4,.4),3,S),x.body.rotation.x=un(x.body.rotation.x,Ki(j.z*.04,-.3,.3),3,S),x.hp<x.max*.5&&(x.smokeT-=S,x.smokeT<=0&&(x.smokeT=x.hp<x.max*.25?.06:.15,r.smoke(x.body.localToWorld(dt(0,.9,-1.5)),1.6,2.4,dt(0,.6,0),2236448,.6))),s.rotorLevel(Ki(30/(x.g.position.distanceTo(Qe.pos)+5),.15,1))}let Z=0;function ie(){M.dead=!0,l.active=!1,Ge=0;for(let x of oe)x.ring.visible=!1;ae.ring.visible=!1,Z=10,s.music(0),He("GAME OVER","Disparale a la pantalla para CONTINUAR",99),a.toast("\xBFContinuar?")}function le(){M.dead=!1,M.lives=5,M.score=Math.floor(M.score/2),be(".score").textContent=M.score.toLocaleString("es-AR"),Y(),l.active=!0,He("\xA1CONTINUAR!",null,1.2),s.music(ye&&ye.type==="boss"?2:1)}function Q(x){l.active=!1,s.music(0),s.rotorLevel(0),T(!1);let S=(performance.now()-M.t0)/1e3,z=M.shots?M.hits/M.shots:0,H=Math.round(z*5e3)+M.lives*1e3+Math.max(0,Math.round((420-S)*10));M.score+=H;let te=M.score,j=te>4e4?"S":te>28e3?"A":te>18e3?"B":te>1e4?"C":"D",ne=be(".res");ne.style.display="block",ne.innerHTML=`<h2>${x?"MISI\xD3N CUMPLIDA":"FIN"}</h2><div class="rk">${j}</div>PUNTOS <b>${te.toLocaleString("es-AR")}</b><br>Bajas ${M.kills} \xB7 Headshots ${M.heads}<br>Precisi\xF3n ${Math.round(z*100)}% \xB7 Tiempo ${Math.floor(S/60)}:${String(Math.round(S%60)).padStart(2,"0")}<br>Vidas perdidas ${M.hurtN}<br><small style="opacity:.7">Bono ${H.toLocaleString("es-AR")} \xB7 Disparale a la pantalla para jugar de nuevo</small>`;try{let Pe=+localStorage.getItem("fmtiro_best")||0;te>Pe?(localStorage.setItem("fmtiro_best",te),ne.innerHTML+='<br><b style="color:#7dff9a">\xA1NUEVO R\xC9CORD!</b>'):ne.innerHTML+="<br><small>R\xE9cord: "+Pe.toLocaleString("es-AR")+"</small>"}catch(Pe){}l.ended=!0}let Xe=0,$e=1;l.slowFor=(x,S)=>{Xe=x,$e=S,s.slow(!0)},l.start=()=>{for(let x of oe)o.remove(x.root);oe.length=0;for(let x of rt)o.remove(x.m);rt.length=0;for(let x of l.barrels)x.dead=!1,x.hp=2,x.m.visible||(x.m.visible=!0,c(x.m,"barrel"));ae.g.visible=!1,ae.alive=!1,ae.dying=0,ae.enable(!1),ae.g.rotation.set(0,0,0),ae.spin=0,ae.vel.set(0,0,0),Object.assign(M,{lives:5,score:0,combo:0,inv:0,shots:0,hits:0,heads:0,kills:0,hurtN:0,dead:!1,t0:performance.now()}),be(".score").textContent="0",be(".combo").textContent="",be(".res").style.display="none",T(!1),Y(),Ge=0,l.ended=!1,me.style.display="block",ke=-1,l.active=!0,Xe=0,l.timeScale=1,s.music(1),a.giveWeapon("pistola"),Gt()},l.skipTo=x=>{for(let S of oe)o.remove(S.root);oe.length=0,ke=x-1,Qe.pos.set(...G[x].peek||G[x].pts[0]),Gt()},l.heli=ae,l.stop=()=>{l.active=!1,me.style.display="none",s.music(0),s.rotorLevel(0),s.slow(!1)},l.onShot=()=>(M.shots++,l.ended?(l.start(),!1):M.dead?(le(),!1):!0),l.onHitCount=()=>{M.hits++},l.canFire=()=>Qe.coverK<.15,l.groundAt=(x,S)=>0,l.update=(x,S)=>{_.target.position.copy(Qe.pos).add(dt(0,0,-18)),_.position.copy(m).multiplyScalar(110).add(_.target.position),p.intensity*=Math.exp(-x*7);for(let se of Ae){se.life-=x;let ot=1-se.life/se.max;se.s.position.addScaledVector(se.v,x),se.s.scale.setScalar(se.size*(.4+ot*1.2)),se.s.material.opacity=Math.max(0,1-ot),se.life<=0&&o.remove(se.s)}for(let se=Ae.length-1;se>=0;se--)Ae[se].life<=0&&Ae.splice(se,1);for(let se of Be)se.life-=x,se.l.material.opacity=Math.max(0,se.life/.07),se.life<=0&&(o.remove(se.l),se.l.geometry.dispose());for(let se=Be.length-1;se>=0;se--)Be[se].life<=0&&Be.splice(se,1);for(let se of Ie)se.life-=x,se.v.y-=9.81*x,se.o.position.addScaledVector(se.v,x),se.o.rotation.x+=se.s.x*x,se.o.rotation.y+=se.s.y*x,se.o.position.y<.1&&(se.o.position.y=.1,se.v.multiplyScalar(.4),se.v.y=Math.abs(se.v.y)*.3);for(let se of l.barrels)se.burn>0&&!se.dead&&(se.burn-=x,Math.random()<.3&&r.smoke(se.m.position.clone().add(dt(0,.5,0)),.4,1,dt(0,1,0),3355443,.5),se.burn<=0&&(se.dead=!0,C(se)));if(!ye)return;if(je+=x,M.inv=Math.max(0,M.inv-x),M.comboT-=x,M.comboT<=0&&M.combo&&(M.combo=0,be(".combo").textContent=""),M.dead){Z-=x;let se=be(".ban");se.innerHTML="GAME OVER<small>Disparale a la pantalla para CONTINUAR \xB7 "+Math.max(0,Math.ceil(Z))+"</small>",se.classList.add("on"),Z<=0&&(M.dead=!1,Q(!1))}Xe>0?(Xe-=x/Math.max(.05,l.timeScale),l.timeScale=un(l.timeScale,$e,6,x/Math.max(.05,l.timeScale)),Xe<=0&&s.slow(!1)):l.timeScale=un(l.timeScale,1,4,x/Math.max(.05,l.timeScale)),be(".slow").style.opacity=Ki((1-l.timeScale)*1.4,0,1),e.domElement.style.filter=l.timeScale<.85?"saturate(.55) contrast(1.12)":"";let z=ye.type,H=null,te=!1;if(z==="intro")H=dt(...ye.pos),je>ye.dur&&Gt();else if(z==="move"||z==="run"){if(ye.u=Math.min(1,ye.u+ye.speed*x/ye.len),H=ye.curve.getPointAt(ye.u),Qe.bob+=x*ye.speed*1.9,H.y+=Math.sin(Qe.bob*2)*.035,H.x+=Math.sin(Qe.bob)*.025,ye.look==="path"){let se=ye.curve.getPointAt(Math.min(1,ye.u+.04));St(se.setY(1.55))}z==="run"&&st(x),ye.u>=1&&Gt()}else if(z==="fight"||z==="boss"){te=l.active;let se=dt(...ye.peek),ot=dt(...ye.cover);H=se.lerp(ot,Qe.coverK),z==="fight"&&l.active&&((Ye<0||!ts()&&xt<=0&&Ye<ye.waves.length)&&(Ye>=0&&Ye+1>=ye.waves.length?(He("\xA1DESPEJADO!",null,1),Ye=99,xt=1.4):(Ye++,xt=1.1,mi(ye.waves[Ye]))),ts()||(xt-=x),Ye===99&&xt<=0&&Gt()),z==="boss"&&lt(x)}H&&Qe.pos.copy(H);let j=te&&l.coverIn;Qe.coverK=un(Qe.coverK,j?1:0,j?10:12,x/Math.max(.05,l.timeScale));let ne=be(".cov");ne.style.opacity=Qe.coverK>.6?1:0,ne.textContent=a.reloading()?"A CUBIERTO \xB7 RECARGANDO":"A CUBIERTO",(Qe.coverK>.6||!te&&l.coverIn)&&a.coverReload();let Pe=at.clone().sub(Qe.pos),Me=Math.atan2(Pe.x,-Pe.z),nt=Math.atan2(Pe.y,Math.hypot(Pe.x,Pe.z)),Ue=Me-Qe.yaw;for(;Ue>Math.PI;)Ue-=2*Math.PI;for(;Ue<-Math.PI;)Ue+=2*Math.PI;Qe.yaw+=Ue*(1-Math.exp(-x*(z==="run"?3:2.4))),Qe.pitch=un(Qe.pitch,nt,2.4,x),Qe.shake=Math.max(0,Qe.shake-x*2.2);for(let se of oe)es(se,x);for(let se of oe)if(se.kind==="hostage"&&se.captor&&!se.captor.dead){let ot=se.captor;ot.root.position.copy(se.root.position).add(dt(.42,0,-.32).applyAxisAngle(si,se.root.rotation.y)),ot.root.rotation.y=se.root.rotation.y,ot.state==="run"&&(ot.state=se.state==="held"?"idle":"run")}for(let se of rt)se.done||(se.kind==="grenade"?(se.fuse-=x,se.bl.material.opacity=se.fuse%.4<.2?1:.2,se.m.position.y>.06?(se.v.y-=9.81*x,se.m.position.addScaledVector(se.v,x),se.m.rotation.x+=x*9):(se.m.position.y=.06,se.v.set(0,0,0)),se.fuse<=0&&(se.done=!0,o.remove(se.m),h(se.m),Le(se.m.position.clone(),3.5,!0),se.m.position.distanceTo(Qe.pos.clone().setY(0))<10&&M.hurt("\xA1GRANADA!"))):(se.m.position.addScaledVector(se.v,x),se.smokeT-=x,se.smokeT<=0&&(se.smokeT=.03,r.smoke(se.m.position.clone(),.4,1.2,dt(0,.2,0),13619151,.5)),se.m.position.distanceTo(Qe.pos)<1.3&&(se.done=!0,o.remove(se.m),se.m.traverse(ot=>h(ot)),qn()?Le(Qe.pos.clone().add(dt(0,-.2,-1.6)),1,!1,!0):(Le(Qe.pos.clone().add(dt(0,-.3,-2.2)),1,!1,!0),M.hurt("\xA1COHETE!")))));for(let se=rt.length-1;se>=0;se--)rt[se].done&&rt.splice(se,1);A(ae,x)};function st(x){let S=ye.u;wt===0&&S>.14&&(wt=1,ae.g.visible=!0,ae.alive=!0,ae.dying=0,ae.max=ae.hp=32,ae.pts=3e3,ae.enable(!0),ae.g.position.copy(Qe.pos).add(dt(45,22,-60)),ae.side=.6,s.rotorLevel(.8),s.music(2)),wt===1&&(ae.target.copy(Qe.pos).add(dt(12,7.5,-24)),ae.g.position.distanceTo(ae.target)<9&&(wt=2,l.slowFor(10,.3),He("\xA1C\xC1MARA LENTA!","Llenalo de tiros antes de que te liquide",1.8),T(!0,1,"HELIC\xD3PTERO"),ae.atkT=1.5)),wt===2&&(ae.target.copy(Qe.pos).add(dt(10+Math.sin(je)*3,7+Math.sin(je*.7)*1.5,-22)),gi(ae,x,!0),ae.dying?wt=4:Xe<=0&&(wt=3,ae.ring.visible=!1,ae.atk=null,T(!1),He("SE ESCAP\xD3\u2026","Va a volver",1.4),ae.enable(!1))),wt===3&&(ae.target.copy(Qe.pos).add(dt(60,35,-120)),ae.g.position.distanceTo(Qe.pos)>90&&(ae.g.visible=!1,ae.alive=!1,wt=5,s.rotorLevel(0))),wt===4&&!ae.alive&&(wt=5)}function lt(x){if(!ae.alive){je>2&&!l.ended&&Zn!==9&&(Zn=9,setTimeout(()=>{ye&&ye.type==="boss"&&Gt()},3500));return}let S=ae.hp/ae.max,z=je;ae.target.set(Math.sin(z*.35)*(S<.5?16:11),10+Math.sin(z*.6)*3-(S<.5?2:0),-236+Math.cos(z*.27)*6),l.active&&gi(ae,x,!1),S<.5&&Zn===0&&(Zn=1,He("\xA1EST\xC1 DA\xD1ADO!","segu\xED d\xE1ndole",1.2),mi([{from:[-24,0,-255],to:[-9.6,0,-228.6],crouch:1},{type:"rpg",from:[22,0,-255],to:[10.6,0,-232.6],crouch:1,wait:1}]))}return Y(),l}var Et=i=>document.getElementById(i),Qi=(i,e,t)=>Math.max(e,Math.min(t,i)),Ax={pistola:1,escopeta:.55,rifle:1.1,sniper:5},cc=Math.PI/180,ji=9.81,Lu=window.FMT&&window.FMT.base||"tiro/",Rx=i=>"fmtiro-"+i,kt={pistola:{name:"Glock 17 \xB7 9 mm",cap:17,action:"semi",mv:360,k:.0021,moa:4,zero:15,pellets:1,kick:{p:.075,y:.025,z:.06,r:.05},rl:[1.5,1.9],ads:1,flash:.16,brass:"pistola"},escopeta:{name:"Remington 870 \xB7 calibre 12",cap:5,action:"pump",mv:400,k:.006,moa:0,zero:0,pellets:9,spread:.011,kick:{p:.17,y:.04,z:.11,r:.06},rl:[.48,.48],ads:1.1,flash:.32,brass:"escopeta"},rifle:{name:"AR-15 \xB7 5.56 mm",cap:30,action:"semi",auto:!0,rate:.08,mv:910,k:.0014,moa:2,zero:50,pellets:1,kick:{p:.032,y:.012,z:.035,r:.02},rl:[2.1,2.5],ads:1.3,flash:.2,brass:"rifle"},sniper:{name:"Remington 700 \xB7 .308 \xB7 8x",cap:5,action:"bolt",mv:830,k:.001,moa:.5,zero:100,pellets:1,kick:{p:.15,y:.03,z:.1,r:.05},rl:[2.8,2.8],ads:8,flash:.3,brass:"sniper"}};function Cx(){let i=new(window.AudioContext||window.webkitAudioContext),e=i.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.attack.value=.002,e.release.value=.2,e.connect(i.destination);let t=i.createGain();t.gain.value=.9;let n=i.createBiquadFilter();n.type="lowpass",n.frequency.value=2e4,t.connect(n),n.connect(e);let s=i.sampleRate*1.2,r=i.createBuffer(1,s,i.sampleRate),a=r.getChannelData(0);for(let p=0;p<s;p++)a[p]=Math.random()*2-1;let o=i.sampleRate*3,l=i.createBuffer(2,o,i.sampleRate);for(let p=0;p<2;p++){let d=l.getChannelData(p);for(let v=0;v<o;v++){let y=v/i.sampleRate;d[v]=(Math.random()*2-1)*Math.pow(1-y/3,4)*.22}for(let[v,y]of[[.009,.8],[.017+p*.004,.6],[.11+p*.01,.55],[.13,.4],[1.3,.3],[1.36,.2]]){let b=Math.floor(v*i.sampleRate);for(let U=0;U<1400;U++)d[b+U]+=(Math.random()*2-1)*y*Math.exp(-U/(260+v*900))}}let c=i.createConvolver();c.buffer=l;let h=i.createGain();h.gain.value=.5,c.connect(h).connect(t);let u=(p,d)=>{let v=i.createGain(),y=i.createStereoPanner?i.createStereoPanner():null;y?(y.pan.value=p||0,v.connect(y).connect(t)):v.connect(t);let b=i.createGain();return b.gain.value=d===void 0?1:d,v.connect(b).connect(c),v};function f(p,d,v,y,b,U,R,L){let F=i.createBufferSource();F.buffer=r,F.playbackRate.value=K(.85,1.15);let E=i.createBiquadFilter();E.type=y,E.frequency.setValueAtTime(b,p),L&&E.frequency.exponentialRampToValueAtTime(L,p+d),U&&(E.Q.value=U);let w=i.createGain();w.gain.setValueAtTime(v,p),w.gain.exponentialRampToValueAtTime(5e-4,p+d),F.connect(E).connect(w).connect(R||u()),F.start(p,Math.random()*.5),F.stop(p+d+.05)}function m(p,d,v,y,b,U,R){let L=i.createOscillator(),F=i.createGain();L.type=U||"sine",L.frequency.setValueAtTime(d,p),L.frequency.exponentialRampToValueAtTime(v,p+y),F.gain.setValueAtTime(b,p),F.gain.exponentialRampToValueAtTime(5e-4,p+y),L.connect(F).connect(R||u()),L.start(p),L.stop(p+y+.05)}let g={pistola:[.9,2600,700,.16,95,0],escopeta:[1.25,1800,350,.3,62,0],rifle:[.95,4200,900,.13,120,1],sniper:[1.4,3600,600,.36,72,1]};return{ac:i,shot(p){let d=i.currentTime+.005,[v,y,b,U,R,L]=g[p],F=u(0,1.1);L&&f(d,.012,1.6*v,"highpass",4e3,0,F),f(d,.008,1.4*v,"highpass",2e3,0,F),f(d,U,1.3*v,"lowpass",y,.7,F,b),f(d+.002,U*1.6,.5*v,"bandpass",500,.6,F,180),m(d,R,28,.2,1.1*v,"sine",F),m(d,R*1.6,40,.09,.4*v,"triangle",F),(p==="pistola"||p==="rifle")&&(f(d+.045,.035,.35,"bandpass",2600,3),m(d+.045,900,300,.03,.1,"square"))},dry(){let p=i.currentTime;f(p,.025,.5,"bandpass",3500,5)},rack(p){let d=i.currentTime,v=p==="sniper"?[0,.18,.36,.5]:p==="escopeta"?[0,.2]:[0,.14];for(let y of v)f(d+y,.07,.6,"bandpass",1400+Math.random()*900,2.5),m(d+y,260,120,.06,.22,"square")},mag(p){let d=i.currentTime;f(d,.06,.5,"bandpass",p?2600:1500,3),m(d,p?420:240,140,.05,.22,"square"),p&&f(d+.12,.04,.4,"bandpass",3e3,4)},shell(){let p=i.currentTime;f(p,.05,.4,"bandpass",1100,2),m(p,300,180,.05,.15,"square")},ding(p,d){let v=i.currentTime,y=1.5/(1+p/30),b=u(Qi(d/12,-1,1),.7);for(let[U,R]of[[1,2.2],[2.32,1.5],[4.25,1],[6.8,.6],[9.6,.35]])m(v,470*U,470*U*.996,R,.2*y,"sine",b);f(v,.03,.9*y,"highpass",3500,0,b)},thunk(p,d){let v=i.currentTime,y=1/(1+p/20),b=u(Qi(d/12,-1,1));f(v,.12,.8*y,"lowpass",700,0,b)},glass(p){let d=i.currentTime,v=u(Qi(p/12,-1,1));f(d,.35,.8,"highpass",3e3,0,v);for(let y=0;y<9;y++)m(d+Math.random()*.2,K(2400,7e3),2e3,.14,.1,"sine",v)},can(p){let d=i.currentTime,v=u(Qi(p/12,-1,1));for(let y of[800,1350,2100])m(d,y,y*.9,.25,.18,"sine",v);f(d,.05,.6,"bandpass",2500,2,v)},clay(){let p=i.currentTime;f(p,.25,.8,"highpass",1500)},trap(){let p=i.currentTime;f(p,.18,.5,"lowpass",500),m(p,120,60,.15,.3,"triangle")},brass(p){let d=i.currentTime,v=p==="escopeta"?K(900,1300):K(3600,6200),y=p==="escopeta"?.1:.07;m(d,v,v*.97,p==="escopeta"?.05:.08,y,"sine",u(.3,.2))},whiz(){let p=i.currentTime;f(p,.08,.15,"bandpass",5e3,8)},enemyShot(p,d){let v=i.currentTime,y=1.1/(1+p/14),b=u(d,1);f(v,.01,y*1.2,"highpass",2500,0,b),f(v,.2,y,"lowpass",2300,.7,b,500),m(v,110,30,.16,y*.8,"sine",b)},boom(p){let d=i.currentTime,v=2/(1+p/16),y=u(0,1.2);f(d,.05,v,"highpass",1500,0,y),f(d,1.8,v*1.4,"lowpass",900,.5,y,70),m(d,70,22,1.1,v*1.3,"sine",y),f(d+.05,1.3,v*.45,"bandpass",300,.5,y,110)},hurt(){let p=i.currentTime;m(p,200,55,.28,.6,"square"),f(p,.3,.9,"lowpass",600),m(p+.05,3900,3800,1.3,.045,"sine")},ric(){let p=i.currentTime;m(p,K(1800,3200),K(500,900),.28,.12,"sine",u(K(-.6,.6),.5)),f(p,.04,.45,"highpass",3e3)},lock(){let p=i.currentTime;m(p,1500,1500,.05,.07,"square"),m(p+.09,1900,1900,.05,.07,"square")},rocket(){let p=i.currentTime;f(p,1.1,.55,"bandpass",700,.8,u(0,.6),250)},pickup(){let p=i.currentTime;[660,880,1320,1760].forEach((d,v)=>m(p+v*.07,d,d,.09,.12,"square"))},slow(p){let d=i.currentTime;n.frequency.cancelScheduledValues(d),n.frequency.setTargetAtTime(p?900:2e4,d,p?.08:.3),p&&(f(d,1,.5,"bandpass",1400,.7,null,200),m(d,220,55,1,.3,"sine"))},rotorLevel(p){if(!this._rot){let d=i.createBufferSource();d.buffer=r,d.loop=!0;let v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=260;let y=i.createGain();y.gain.value=0;let b=i.createOscillator();b.type="square",b.frequency.value=17;let U=i.createGain();U.gain.value=.5,b.connect(U).connect(y.gain);let R=i.createGain();R.gain.value=0,d.connect(v).connect(y).connect(R).connect(u(0,.3)),d.start(),b.start(),this._rot=R}this._rot.gain.setTargetAtTime(p*1.6,i.currentTime,.3)},music(p){let d=this;if(d._ml=p,d._mi||!p)return;let v=i.createGain();v.gain.value=.16,v.connect(t),d._mg=v;let y=0,b=i.currentTime+.1,U=60/128/4,R=[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],L=[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],F=[0,0,12,0,0,0,10,0,0,0,7,0,0,3,5,7],E=[12,15,19,24,19,15,12,7];d._mi=setInterval(()=>{let w=d._ml;if(v.gain.setTargetAtTime(w?.16:0,i.currentTime,.3),!w){i.currentTime>b+1&&(clearInterval(d._mi),d._mi=0);return}for(;b<i.currentTime+.25;){let V=y%16,$=b;R[V]&&m($,150,42,.22,.9,"sine",v),L[V]&&(f($,.16,.55,"bandpass",1800,.8,v),m($,190,120,.08,.25,"triangle",v)),V%2===0&&f($,.03,w>1?.25:.15,"highpass",8e3,0,v);let ue=82.41*Math.pow(2,F[V]/12),N=i.createOscillator(),X=i.createGain(),q=i.createBiquadFilter();if(N.type="sawtooth",N.frequency.value=ue,q.type="lowpass",q.frequency.value=w>1?900:420,X.gain.setValueAtTime(.35,$),X.gain.exponentialRampToValueAtTime(.001,$+U*.95),N.connect(q).connect(X).connect(v),N.start($),N.stop($+U),w>1&&V%2===0){let pe=329.6*Math.pow(2,E[(y/2|0)%8]/12);m($,pe,pe,U*1.6,.07,"square",v)}y++,b+=U}},50)}}}async function Px(){let i=P=>{let O=Et("st");O&&(O.textContent=P)};i("Cargando el pol\xEDgono 3D\u2026");let e=new Ur({antialias:!0,powerPreference:"high-performance",stencil:!1}),t=2;(/SMART-TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|AFT|CrKey|Android TV|GoogleTV/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4)&&(t=1);let n=/[?&]hq/.test(location.search),s=Math.min(devicePixelRatio||1,1);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight),e.toneMapping=Kl,e.toneMappingExposure=.9,e.shadowMap.enabled=t>=1,e.shadowMap.type=ca,Et("gl").appendChild(e.domElement);let r=new oa,a=P=>new Promise(O=>r.load(Lu+P,O,void 0,()=>O(null))),[o,l,c,h,u]=await Promise.all([new Promise(P=>new ma().load(Lu+"quarry_01_1k.hdr",O=>{O.mapping=Cr,P(O)},void 0,()=>P(null))),a("grass.jpg"),a("wood_d.jpg"),a("wood_b.jpg"),a("wood_r.jpg")]);for(let P of[c,h,u])P&&(P.wrapS=P.wrapT=Wi,P.anisotropy=8);c&&(c.colorSpace=Kt);let f={hdr:o,grass:l||new Sn,wood:{map:c,bump:h,rough:u}};i("Armando el pol\xEDgono\u2026");let m=new Zi,g=m,_=new gn(60,innerWidth/innerHeight,.015,5e3);_.position.set(0,1.62,.15),_.rotation.order="YXZ",m.add(_);let p=Cu(f),d=Pu(e,m,f,t),v=d,y="poligono",b=null,U=0,R=0,L=Tu({mats:p}),F=new pt;_.add(F);let E=new Set;for(let P in L)L[P].g.traverse(O=>{O.material&&E.add(O)});m.traverse(P=>{if(P.material)for(let O of[].concat(P.material))O.envMapIntensity!==void 0&&(O.envMapIntensity=E.has(P)?.9:.4)});for(let P in L)L[P].g.visible=!1,F.add(L[P].g);let w=new $i(16773856,1.2,2,2);w.position.set(.3,.4,.2),_.add(w);let V={enabled:!1,resolution:new Se};function $(){e.setSize(innerWidth,innerHeight),_.aspect=innerWidth/innerHeight,_.updateProjectionMatrix()}addEventListener("resize",$);let ue=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let O=P.getContext("2d"),Ee=O.createRadialGradient(64,64,0,64,64,64);return Ee.addColorStop(0,"rgba(255,255,240,1)"),Ee.addColorStop(.18,"rgba(255,220,140,.95)"),Ee.addColorStop(.45,"rgba(255,140,40,.45)"),Ee.addColorStop(1,"rgba(255,90,0,0)"),O.fillStyle=Ee,O.fillRect(0,0,128,128),new ni(P)})(),N=(()=>{let P=document.createElement("canvas");P.width=P.height=256;let O=P.getContext("2d");O.translate(128,128);for(let Ee=0;Ee<7;Ee++){O.rotate(Math.PI*2/7+K(-.2,.2));let Re=K(70,125),he=O.createLinearGradient(0,0,Re,0);he.addColorStop(0,"rgba(255,250,220,1)"),he.addColorStop(.5,"rgba(255,180,70,.7)"),he.addColorStop(1,"rgba(255,100,0,0)"),O.fillStyle=he,O.beginPath(),O.moveTo(0,-7),O.lineTo(Re,0),O.lineTo(0,7),O.fill()}return new ni(P)})(),X=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let O=P.getContext("2d");for(let Ee=0;Ee<40;Ee++){let Re=64+K(-26,26),he=64+K(-26,26),Ze=K(14,36),tt=O.createRadialGradient(Re,he,0,Re,he,Ze);tt.addColorStop(0,"rgba(255,255,255,.18)"),tt.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=tt,O.fillRect(0,0,128,128)}return new ni(P)})(),q=(()=>{let P=document.createElement("canvas");P.width=P.height=64;let O=P.getContext("2d"),Ee=O.createRadialGradient(32,32,2,32,32,30);return Ee.addColorStop(0,"rgba(5,4,3,1)"),Ee.addColorStop(.25,"rgba(20,16,12,.95)"),Ee.addColorStop(.5,"rgba(60,50,40,.5)"),Ee.addColorStop(1,"rgba(60,50,40,0)"),O.fillStyle=Ee,O.fillRect(0,0,64,64),new ni(P)})(),pe=new In(new An({map:ue,blending:Nn,depthWrite:!1,transparent:!0,color:16777215})),ge=new In(new An({map:N,blending:Nn,depthWrite:!1,transparent:!0}));pe.visible=ge.visible=!1,pe.renderOrder=ge.renderOrder=10,m.add(pe,ge);let de=new $i(16754768,0,12,2);m.add(de);let ve=[];function Te(P,O,Ee,Re,he,Ze){let tt=new In(new An({map:X,color:he||14277081,transparent:!0,depthWrite:!1,opacity:Ze||.55}));tt.position.copy(P),tt.scale.setScalar(O*.3),tt.material.rotation=K(0,6),m.add(tt),ve.push({o:tt,kind:"smoke",life:Ee,max:Ee,size:O,v:Re||new I(0,.25,0),op:Ze||.55})}let k=new $t,C=600,B=new Float32Array(C*3),W=new Float32Array(C*3),J=new Float32Array(C),ee=0;k.setAttribute("position",new ln(B,3));let we=new Jo(k,new Br({color:16760928,size:.05,sizeAttenuation:!0,blending:Nn,transparent:!0,depthWrite:!1}));we.frustumCulled=!1,m.add(we);for(let P=0;P<C;P++)B[P*3+1]=-999;function Ae(P,O,Ee){for(let Re=0;Re<O;Re++){let he=ee++%C;B[he*3]=P.x,B[he*3+1]=P.y,B[he*3+2]=P.z,W[he*3]=K(-1,1)*Ee,W[he*3+1]=K(-.2,1.2)*Ee,W[he*3+2]=K(0,1.4)*Ee,J[he]=K(.15,.45)}}let Le=new Je(.02,.008,.02);function Be(P,O,Ee,Re,he){for(let Ze=0;Ze<Ee;Ze++){let tt=new ce(Le,O);tt.scale.setScalar(he||1),tt.position.copy(P),tt.castShadow=!0,m.add(tt),ve.push({o:tt,kind:"chip",life:K(1,2.5),max:2,v:new I(K(-1,1),K(.4,1.8),K(-.2,1.2)).multiplyScalar(Re),spin:new I(K(-15,15),K(-15,15),K(-15,15))})}}let D=[],Ce=new jt(1,1),me=new ei({map:q,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function be(P,O){let Ee=P.face?P.face.normal.clone().transformDirection(P.object.matrixWorld):new I(0,1,0),Re=new ce(Ce,me);Re.position.copy(P.point).addScaledVector(Ee,.003),Re.lookAt(P.point.clone().add(Ee)),Re.rotateZ(K(0,6)),Re.scale.setScalar(O),m.add(Re),D.push(Re),D.length>250&&D.shift().removeFromParent()}let xe={},He={pistola:p.brass,rifle:p.brass,sniper:p.brass,escopeta:p.hull};for(let P of["pistola","rifle","sniper","escopeta"])xe[P]=Au(P);let Fe=[];function T(P,O){let Ee=new ce(xe[P],He[P]);Ee.castShadow=!0;let Re=new I;O.ej.getWorldPosition(Re),Ee.position.copy(Re),Ee.quaternion.copy(_.quaternion),Ee.rotateZ(Math.PI/2);let he=_.quaternion,Ze=new I(1,0,0).applyQuaternion(he),tt=new I(0,1,0).applyQuaternion(he),Ct=new I(0,0,1).applyQuaternion(he),vt=Ze.multiplyScalar(K(1.8,3.2)).add(tt.multiplyScalar(K(1.4,2.6))).add(Ct.multiplyScalar(K(.2,1.1)));m.add(Ee),Fe.push({m:Ee,v:vt,spin:new I(K(-25,25),K(-25,25),K(-25,25)),b:0,rest:!1,kind:P}),Fe.length>160&&Fe.shift().m.removeFromParent()}let M=(P,O)=>y==="mision"?0:Math.abs(P)<6&&O>-2.2&&O<2.8?.12:Math.abs(P)<.9&&O<-.425&&O>-1.175?.845:0,Y=new gn(20,4/3,.05,400),re=null;function _e(P,O){let Ee=O.clone(),Re=P.kind==="paper"?2.2:2.5+(P.r||.3)*5;Y.position.set(Ee.x+.5,Ee.y+.25,Ee.z+Re),Y.lookAt(Ee),re={until:performance.now()+3e3}}let oe={};for(let P in kt)oe[P]={mag:kt[P].cap,ch:1,spent:!1,lock:!1,rl:0,rlEnd:null,mode:kt[P].auto?"auto":"semi"};let ze={pistola:1/0,escopeta:1/0,rifle:1/0,sniper:1/0},fe="pistola",Ge=!1,qe=0,it=!1,Ie=0,rt={shots:0,hits:0,score:0},ut=null,Ke=null,et=!1,Ve=new Proxy({},{get:(P,O)=>(...Ee)=>{ut&&ut[O]&&ut[O](...Ee)}});function ct(){try{ut||(ut=Cx()),ut.ac.state==="suspended"&&ut.ac.resume()}catch(P){}}addEventListener("keydown",ct),addEventListener("click",ct),addEventListener("touchstart",ct),addEventListener("pointerdown",ct);let mt=()=>{if(Ke&&Ke.open){let P=oe[fe],O=kt[fe];Ke.send({t:"st",modo:y,w:fe,ammo:P.mag+P.ch,mag:P.mag,ch:P.ch,rack:zt(),rl:P.rl>0,lock:P.lock,mode:P.mode,cal:at})}},zt=()=>{let P=oe[fe],O=kt[fe].action;return O==="pump"||O==="bolt"?P.spent||P.ch===0&&P.mag>0:P.lock&&P.mag>0},ht={x:0,y:0},ae={x:0,y:0},G=new I(0,0,-1),ke=new qi(0,0,0,"YXZ"),ye=null,je=null,Ye=null,xt=[0,0],at=-1,wt=[],Qe=0,St=0,Gt=0,dn=0,si=0,qn=1,ri=[[0,0],[-.78,.72],[.78,.72],[.78,-.72],[-.78,-.72]];function es(P){let O=P.a*cc,Ee=P.b*cc,Re=[-Math.cos(Ee)*Math.sin(O),Math.cos(O)*Math.cos(Ee),Math.sin(Ee)];return[Math.atan2(Re[0],Re[1]),Math.asin(Qi(Re[2],-1,1))]}function Yn(P){ye=P;let O=es(P);je||(je=O);let Ee=O[0]-je[0];for(;Ee>Math.PI;)Ee-=2*Math.PI;for(;Ee<-Math.PI;)Ee+=2*Math.PI;let Re=Ee,he=O[1]-je[1];xt=[Re,he];let Ze=Ye?Ye[0]*Re+Ye[1]*he+Ye[2]:Re/.42,tt=Ye?Ye[3]*Re+Ye[4]*he+Ye[5]:he/.3;ae.x=Qi(Ze,-1.4,1.4),ae.y=Qi(tt,-1.4,1.4)}function ts(P){let O=[[0,0,0],[0,0,0],[0,0,0]],Ee=[0,0,0],Re=[0,0,0];for(let It of P){let nn=[It[0],It[1],1];for(let yn=0;yn<3;yn++){for(let rs=0;rs<3;rs++)O[yn][rs]+=nn[yn]*nn[rs];Ee[yn]+=nn[yn]*It[2],Re[yn]+=nn[yn]*It[3]}}let[he,Ze,tt]=O[0],[Ct,vt,gt]=O[1],[Zt,Pt,Tt]=O[2],_n=he*(vt*Tt-gt*Pt)-Ze*(Ct*Tt-gt*Zt)+tt*(Ct*Pt-vt*Zt);if(Math.abs(_n)<1e-10)return null;let oi=[[vt*Tt-gt*Pt,tt*Pt-Ze*Tt,Ze*gt-tt*vt],[gt*Zt-Ct*Tt,he*Tt-tt*Zt,tt*Ct-he*gt],[Ct*Pt-vt*Zt,Ze*Zt-he*Pt,he*vt-Ze*Ct]].map(It=>It.map(nn=>nn/_n)),ai=It=>[0,1,2].map(nn=>oi[nn][0]*It[0]+oi[nn][1]*It[1]+oi[nn][2]*It[2]);return ai(Ee).concat(ai(Re))}function mi(){let P=Et("calt"),O=Et("calm");if(at<0){P.classList.add("hidden"),O.classList.add("hidden");return}let[Ee,Re]=ri[at];P.style.left=(Ee+1)/2*innerWidth+"px",P.style.top=(1-Re)/2*innerHeight+"px",P.classList.remove("hidden"),O.classList.remove("hidden"),O.innerHTML="CALIBRACI\xD3N "+(at+1)+"/5<br><span>Apunt\xE1 con el celu al c\xEDrculo como si fuera un arma y toc\xE1 MARCAR</span>"}function Zn(){at=0,wt=[],Et("help").classList.add("hidden"),Ge=!1,mi(),mt()}function ur(){if(ye){if(at===0&&(je=es(ye),xt=[0,0]),wt.push([xt[0],xt[1],ri[at][0],ri[at][1]]),Ve.dry(),at++,at>=5){let P=ts(wt);at=-1,P?(Ye=P,Ue(y==="mision"?"\u2705 Calibrado":"\u2705 Calibrado \xB7 toc\xE1 \u{1F52B} MISI\xD3N en el celu para jugar")):(Ye=null,Ue("No sali\xF3, toc\xE1 CALIBRAR de nuevo"))}mi(),mt()}}let gi=K(-3.5,3.5),A=0,Z=gi,ie={};function le(P,O){let Ee=kt[P],Re=0,he=-L[P].h,Ze=Ee.mv,tt=0,Ct=0,vt=5e-4;for(;Re<O&&Ct<3;){let gt=Math.hypot(Ze,tt);Ze+=-Ee.k*gt*Ze*vt,tt+=(-ji-Ee.k*gt*tt)*vt,Re+=Ze*vt,he+=tt*vt,Ct+=vt}return he}for(let P in kt){let O=kt[P].zero;if(!O){ie[P]=0;continue}let Ee=-.02,Re=.02;for(let he=0;he<40;he++){let Ze=(Ee+Re)/2,tt=kt[P],Ct=0,vt=-L[P].h,gt=tt.mv*Math.cos(Ze),Zt=tt.mv*Math.sin(Ze),Pt=0,Tt=5e-4;for(;Ct<O&&Pt<3;){let _n=Math.hypot(gt,Zt);gt+=-tt.k*_n*gt*Tt,Zt+=(-ji-tt.k*_n*Zt)*Tt,Ct+=gt*Tt,vt+=Zt*Tt,Pt+=Tt}vt>0?Re=Ze:Ee=Ze}ie[P]=(Ee+Re)/2}let Q=[],Xe=new la,$e=new I;function st(P){let O=kt[P],Ee=new bn().setFromEuler(ke),Re=new I(1,0,0).applyQuaternion(Ee),he=new I(0,1,0).applyQuaternion(Ee),Ze=_.getWorldPosition(new I).addScaledVector(he,-L[P].h);for(let tt=0;tt<O.pellets;tt++){let Ct=O.pellets>1?O.spread:O.moa*291e-6/2.3,vt=Math.sqrt(-2*Math.log(Math.random()||1e-9))*Ct,gt=Math.random()*6.283,Zt=G.clone().addScaledVector(he,ie[P]+Math.sin(gt)*vt).addScaledVector(Re,Math.cos(gt)*vt).normalize();Q.push({p:Ze.clone(),v:Zt.multiplyScalar(O.mv*K(.99,1.01)),w:P,t:0,first:tt===0,dist:0})}}function lt(P){for(let O of Q){if(O.dead)continue;let Ee=kt[O.w],Re=P;for(;Re>0&&!O.dead;){let he=Math.min(.0025,Re);Re-=he;let Ze=new I(O.v.x-Z,O.v.y,O.v.z),tt=Ze.length();O.v.x+=-Ee.k*tt*Ze.x*he,O.v.y+=(-ji-Ee.k*tt*Ze.y)*he,O.v.z+=-Ee.k*tt*Ze.z*he,$e.copy(O.v).multiplyScalar(he);let Ct=$e.length();Xe.set(O.p,$e.clone().normalize()),Xe.far=Ct;let vt=Xe.intersectObjects(d.hittables,!1),gt=vt.find(Zt=>Zt.object.visible&&!(Zt.object.userData.t&&Zt.object.userData.t.dead));if(gt){O.dead=!0,x(gt,O);break}O.p.add($e),O.t+=he,O.dist+=Ct,(O.t>2.5||O.p.y<-2)&&(O.dead=!0)}}for(let O=Q.length-1;O>=0;O--)Q[O].dead&&Q.splice(O,1)}function x(P,O){let Ee=P.object,Re=Ee.userData.kind,he=Ee.userData.t,Ze=P.point,tt=_.position.distanceTo(Ze),Ct=O.t;if(window.__hits&&window.__hits.push([Re,+Ze.x.toFixed(3),+Ze.y.toFixed(3),+Ze.z.toFixed(3)]),Ee.userData.onHit){Ee.userData.onHit(P,O,Ax[O.w]||1)&&O.first&&d.onHitCount&&d.onHitCount();return}let vt=Math.round(tt)+" m \xB7 "+Math.round(Ct*1e3)+" ms \xB7 "+Math.round(O.v.length())+" m/s",gt=(Pt,Tt,_n)=>{rt.hits++,rt.score+=Pt,ot(),O.first&&se(Tt+" \xB7 +"+Pt+" \xB7 "+vt,_n||"#8dff9a")};if(Re==="paper"){let Pt=he.zone(P.uv.x,P.uv.y),Tt=he.tex.userData.g,_n=he.tex.userData.c.width,oi=he.tex.userData.c.height,ai=P.uv.x*_n,It=(1-P.uv.y)*oi,nn=(O.w==="escopeta"?.0095:O.w==="pistola"?.009:O.w==="rifle"?.0056:.0078)/(he.ring?.55:.6)*_n/2;Tt.fillStyle="rgba(250,245,235,.5)",Tt.beginPath(),Tt.arc(ai,It,nn*1.8,0,6.3),Tt.fill(),Tt.fillStyle="#0b0805",Tt.beginPath(),Tt.arc(ai,It,nn,0,6.3),Tt.fill(),he.tex.needsUpdate=!0,he.wv+=.8,Be(Ze,new Oe({color:13281146}),2,.5,.5),he.holes.push([P.uv.x,P.uv.y]),Pt>0?gt(Pt,he.ring?"\u{1F3AF} "+Pt+" puntos":Pt===5?"\u{1F3AF} Zona A":Pt===3?"Zona C":"Zona D",Pt>=5?"#8dff9a":"#ffd25a"):O.first&&(se("Cart\xF3n (fuera de zona) \xB7 "+vt,"#ff9a8a"),ot()),O.first&&_e(he,he.face.getWorldPosition(new I));return}if(Re==="steel"){let Pt=he.pl.worldToLocal(Ze.clone()),Tt=he.tex.userData.g,_n=.5+Pt.x/(2*he.r),oi=.5+Pt.z/(2*he.r);Tt.fillStyle="rgba(95,95,98,.9)",Tt.beginPath(),Tt.arc(_n*256,oi*256,K(7,11),0,6.3),Tt.fill();for(let It=0;It<10;It++){let nn=K(0,6.28),yn=K(8,22);Tt.fillRect(_n*256+Math.cos(nn)*yn,oi*256+Math.sin(nn)*yn,2,2)}he.tex.needsUpdate=!0,Ae(Ze,26,4),Te(Ze,.4,.7,new I(0,.1,.4),11579568,.4),setTimeout(()=>Ve.ding(tt,Ze.x),tt/343*1e3);let ai=kt[O.w].mv>600?1.6:1;if(he.kind==="gong")he.av+=1.1*ai,gt(Math.round(he.d/10),"\u{1F514} "+he.name),_e(he,Ze);else if(he.kind==="plate"){if(!he.down){he.down=!0,he.av=-6;let It=d.rack;if(It.running||(It.running=!0,It.t0=performance.now()-Ct*1e3),It.done++,gt(1,"\u{1F37D} Plato "+It.done+"/6"),It.done>=6){let nn=(performance.now()-It.t0)/1e3;It.running=!1,setTimeout(()=>Ue("\u23F1 Rack completo: "+nn.toFixed(2)+" s"),400),setTimeout(()=>{for(let yn of It.plates)yn.down=!1;It.done=0},3500)}}}else he.kind==="paddle"?(he.side*=-1,gt(1,"\u2194 \xC1rbol de duelo")):he.kind==="popper"&&(!he.down&&Pt.y>.45?(he.down=!0,he.t=4,he.av=-5,gt(2,"\u2B07 Popper volteado")):gt(0,he.down?"Popper":"Popper (pegale arriba para voltearlo)","#ffd25a"));return}if(Re==="bottle"||Re==="can"){if(he.dead)return;if(he.dead=4,Re==="bottle"){Ee.visible=!1;for(let Pt=0;Pt<26;Pt++){let Tt=new ce(new ia(K(.006,.02)),Ee.material);Tt.position.copy(Ze),m.add(Tt),ve.push({o:Tt,kind:"chip",life:K(1.2,2.5),max:2,v:new I(K(-1.5,1.5),K(.5,2.5),K(-2,.5)).multiplyScalar(1.4),spin:new I(K(-20,20),K(-20,20),K(-20,20))})}Ve.glass(Ze.x)}else he.v.set(K(-1,1),K(2,4),-K(2,5)),he.av.set(K(-15,15),K(-15,15),K(-15,15)),Ve.can(Ze.x);gt(2,Re==="bottle"?"\u{1F37E} Botella":"\u{1F96B} Lata");return}if(Re==="clay"){let Pt=Ee.userData.c;if(!Pt||Pt.dead)return;Pt.dead=!0,Ee.visible=!1,Be(Ee.position,d.clayM,16,3.2,.8),Te(Ee.position,.9,1.2,new I(Z*.3,.2,0),16751200,.5),Ve.clay(),gt(5,"\u{1F4A5} Plato roto");return}Re==="dirt"||Re==="grass"||Re==="berm"?(Te(Ze,.9,1.6,new I(Z*.25,.35,0),10192228,.55),Be(Ze,new Oe({color:7232581}),6,1.6,.8),be(P,.03)):Re==="wood"?(Be(Ze,new Oe({color:14268554}),5,1.4,.6),be(P,.015),Te(Ze,.25,.6,null,14207144,.35)):(Ae(Ze,10,2.5),be(P,.02),Te(Ze,.3,.6,null,11184810,.35),(Re==="steelframe"||Re==="metal")&&setTimeout(()=>Ve.thunk(tt,Ze.x),tt/343*1e3)),O.first&&y!=="mision"&&(ot(),se("Fallaste \xB7 impacto a "+Math.round(tt)+" m","#ff9a8a"))}let S={p:0,vp:0,y:0,vy:0,z:0,vz:0,r:0,vr:0,slide:0,rack:0};function z(){let P=oe[fe],O=kt[fe],Ee=L[fe];if(d.onShot&&d.onShot()===!1){it=!1;return}if(d.canFire&&!d.canFire()||P.rl>0)return;if(P.ch!==1||P.spent){Ve.dry(),P.dryT=performance.now(),ot();return}P.ch=0,Ie=performance.now(),rt.shots++,Ve.shot(fe),st(fe),O.action==="semi"?(te(fe),P.mag>0?(P.mag--,P.ch=1):P.lock=!0,S.slide=1):P.spent=!0;let Re=O.kick,he=qe>.5?.8:1;S.vp+=Re.p*K(.85,1.15)*16*he,S.vy+=Re.y*K(-1,1)*16,S.vz+=Re.z*30,S.vr+=Re.r*K(-1,1)*30;let Ze=new I;Ee.muz.getWorldPosition(Ze);let tt=G.clone(),Ct=O.flash*(qe>.5?.7:1);if(pe.position.copy(Ze).addScaledVector(tt,Ct*.25),ge.position.copy(Ze).addScaledVector(tt,Ct*.35),pe.scale.setScalar(Ct*K(.8,1.2)),ge.scale.setScalar(Ct*1.4*K(.8,1.2)),ge.material.rotation=K(0,6.28),pe.visible=ge.visible=!(fe==="sniper"&&qe>.85),H=.045,de.position.copy(Ze).addScaledVector(tt,.2),de.intensity=60,!(fe==="sniper"&&qe>.5))for(let vt=0;vt<(fe==="escopeta"?4:2);vt++)Te(Ze.clone().addScaledVector(tt,.1+vt*.12),fe==="escopeta"?.35:.18,2.2,tt.clone().multiplyScalar(K(.4,1.2)).add(new I(Z*.2,.15,0)),14606046,.4);if(fe==="sniper"&&qe>.85){let vt=Et("flash");vt.style.transition="none",vt.style.opacity=.18,vt.offsetWidth,vt.style.transition="opacity .25s",vt.style.opacity=0}mt(),ot()}let H=0;function te(P){setTimeout(()=>T(P,L[P]),25)}function j(){let P=oe[fe],O=kt[fe];if(!(P.rl>0)){if(O.action==="pump"||O.action==="bolt"){if(!P.spent&&P.ch===1)return;Ve.rack(fe),S.rack=1,P.spent&&(P.spent=!1,setTimeout(()=>T(fe,L[fe]),O.action==="bolt"?160:110)),P.mag>0&&(P.mag--,P.ch=1)}else P.lock&&P.mag>0&&(P.lock=!1,P.mag--,P.ch=1,Ve.rack(fe),S.slide=1);mt(),ot()}}function ne(){let P=oe[fe],O=kt[fe];if(!(P.rl>0||P.mag>=O.cap||ze[fe]<=0)){if(O.action==="pump"){let Ee=O.cap-P.mag;P.rl=Ee*O.rl[0]+.2,P.rlShells=Ee,P.rlNext=.2+O.rl[0]}else P.rl=P.lock||P.ch===0&&!P.spent?O.rl[1]:O.rl[0],Ve.mag(!1);mt(),ot()}}function Pe(P){if(kt[P]){fe=P;for(let O in L)L[O].g.visible=O===P;Et("ammoW").textContent=kt[P].name,S.vz+=1.5,Ve.mag(!0),rn=2.5,mt(),ot(),Ue(kt[P].name)}}let Me=0,nt=0;function Ue(P){let O=Et("toast");O.textContent=P,O.style.opacity=1,clearTimeout(Me),Me=setTimeout(()=>{O.style.opacity=0},1600)}function se(P,O){let Ee=Et("shot");Ee.textContent=P,Ee.style.color=O||"#fff",Ee.style.opacity=1,clearTimeout(nt),nt=setTimeout(()=>{Ee.style.opacity=0},3200)}function ot(){let P=oe[fe],O=kt[fe];Et("ammoN").textContent=P.rl>0?"\xB7 \xB7 \xB7":P.mag+(P.ch&&!P.spent?" + 1":" + 0"),Et("ammoW").textContent=O.name+(O.auto?" \xB7 "+(P.mode==="auto"?"AUTOM\xC1TICO":"SEMI"):"");let Ee=rt.shots?Math.round(rt.hits/rt.shots*100):0;Et("stats").innerHTML="PUNTOS "+rt.score+"<br>TIROS "+rt.shots+" \xB7 IMPACTOS "+rt.hits+" \xB7 "+Ee+"%";let Re=Et("need"),he="";P.rl>0?he="Recargando\u2026":zt()?he=O.action==="bolt"?"\u21E6 Cerrojo: tir\xF3n seco del celu hacia vos":O.action==="pump"?"\u21E6 Bombe\xE1: tir\xF3n seco del celu hacia vos":"\u21E6 Solt\xE1 la corredera: tir\xF3n del celu":(P.mag+P.ch===0||P.lock)&&(he=y==="mision"?"\xA1RECARG\xC1! Baj\xE1 el celu o manten\xE9 CUBRIRSE":(O.action==="semi"?"Corredera trabada atr\xE1s \xB7 ":"Sin munici\xF3n \xB7 ")+"apunt\xE1 al piso para recargar"),Re.textContent=he,Re.classList.toggle("hidden",!he)}let Nt=[],rn=3;function yt(){let P=new ce(d.clayG,d.clayM);P.castShadow=!0,P.position.set(0,1.1,-17),m.add(P);let O=K(-.45,.45),Ee=K(24,28),Re=K(.22,.36),he={m:P,v:new I(Math.sin(O)*Ee*Math.cos(Re),Math.sin(Re)*Ee,-Math.cos(O)*Ee*Math.cos(Re)),dead:!1};P.userData={kind:"clay",c:he},d.hittables.push(P),Nt.push(he),Ve.trap(),Ue("\xA1PULL!")}function Rt(P){if(P.t==="o")Yn(P);else if(P.t==="cal")Zn();else if(P.t==="fire"){if(at>=0){P.v&&ur(),it=!1;return}it=!!P.v,it&&z()}else if(P.t==="ads")Ge=!!P.v;else if(P.t==="rack")j();else if(P.t==="reload")ne();else if(P.t==="w")y!=="mision"&&Pe(P.w);else if(P.t==="modo")Fn(P.m==="mision"?"mision":"poligono");else if(P.t==="mode"){let O=oe[fe];kt[fe].auto&&(O.mode=O.mode==="auto"?"semi":"auto",Ve.dry(),Ue(O.mode==="auto"?"Modo AUTOM\xC1TICO":"Modo SEMIAUTOM\xC1TICO"),mt(),ot())}}let Vt="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Ot=null;function Ft(){let P=Array.from({length:4},()=>Vt[Math.random()*Vt.length|0]).join("");Ot=new Peer(Rx(P)),Ot.on("open",()=>{Et("code").textContent=P,Et("qr").innerHTML="",new QRCode(Et("qr"),{text:location.origin+location.pathname+"?c="+P,width:180,height:180}),Et("st").textContent="Escane\xE1 el QR con la c\xE1mara del celu"}),Ot.on("error",O=>{O.type==="unavailable-id"?(Ot.destroy(),Ft()):Et("st").textContent="Error de conexi\xF3n ("+O.type+"). Recarg\xE1."}),Ot.on("connection",O=>O.on("open",()=>{Ke=O,je=null,O.on("data",Rt),O.on("close",()=>{Ke===O&&(Ke=null,Ue("Se desconect\xF3 el celu"))}),On(),Et("help").classList.remove("hidden"),setTimeout(()=>{Et("help").classList.add("hidden"),!Ye&&at<0&&Zn()},9e3),mt()}))}typeof Peer!="undefined"?Ft():Et("st").textContent="No carg\xF3 la conexi\xF3n. Recarg\xE1.";function On(){if(!et){et=!0,ct(),Et("lobby").classList.add("hidden");for(let P of["stats","ammo","wind"])Et(P).classList.remove("hidden");Pe("pistola")}}addEventListener("mousemove",P=>{Ke||(ae.x=P.clientX/innerWidth*2-1,ae.y=-(P.clientY/innerHeight*2-1))}),addEventListener("mousedown",P=>{Ke||(On(),P.button===2?Ge=!0:(it=!0,z()))}),addEventListener("mouseup",P=>{Ke||(P.button===2?Ge=!1:it=!1)}),addEventListener("contextmenu",P=>P.preventDefault()),addEventListener("keydown",P=>{if(P.key==="m"||P.key==="M"){On(),Fn(y==="mision"?"poligono":"mision");return}if(Ke&&!/^[1-4]$/.test(P.key))return;(P.key==="r"||P.key==="R")&&ne(),P.code==="Space"&&j(),(P.key==="b"||P.key==="B")&&Rt({t:"mode"});let O={1:"pistola",2:"escopeta",3:"rifle",4:"sniper"}[P.key];O&&(On(),Pe(O))});{let P="";for(let O=-5;O<=5;O++)O&&(P+='<circle cx="'+O*24+'" cy="0" r="2.4" fill="#000"/>',O>0,P+='<circle cx="0" cy="'+O*24+'" r="2.4" fill="#000"/>');Et("mils").innerHTML=P+'<line x1="-170" y1="0" x2="-6" y2="0" stroke="#000" stroke-width="1.3"/><line x1="6" y1="0" x2="170" y2="0" stroke="#000" stroke-width="1.3"/><line x1="0" y1="-170" x2="0" y2="-6" stroke="#000" stroke-width="1.3"/><line x1="0" y1="6" x2="0" y2="170" stroke="#000" stroke-width="1.3"/><circle cx="0" cy="0" r="1.6" fill="#c00"/>'}let bt={smoke:Te,sparkBurst:Ae,debris:Be,decal:be,glow:ue},Wt={camera:_,toast:Ue,S:oe,WEAP:kt,RES:ze,giveWeapon(P,O){if(P==="pistola"){ze.pistola=1/0,ze.rifle=ze.escopeta=ze.sniper=0;for(let Ee in oe)Object.assign(oe[Ee],{mag:kt[Ee].cap,ch:1,spent:!1,lock:!1,rl:0})}else ze[P]=Math.max(0,O-kt[P].cap-1),Object.assign(oe[P],{mag:kt[P].cap,ch:1,spent:!1,lock:!1,rl:0}),kt[P].auto&&(oe[P].mode="auto");Pe(P)},reloading:()=>oe[fe].rl>0,coverReload(){let P=oe[fe];P.rl<=0&&P.mag<kt[fe].cap&&ze[fe]>0&&ne()},hurtPhone(){Ke&&Ke.open&&Ke.send({t:"hurt"})}};function Fn(P){if(P===y){P==="mision"&&b&&b.start();return}Q.length=0;for(let O of Fe)O.m.removeFromParent();Fe.length=0;for(let O of D)O.removeFromParent();D.length=0;for(let O of ve)O.o.removeFromParent();if(ve.length=0,P==="mision"){b||(Ue("Cargando misi\xF3n\u2026"),b=Iu({renderer:e,L:f,Q:t,audio:Ve,fx:bt,api:Wt}),b.scene.traverse(O=>{if(O.material)for(let Ee of[].concat(O.material))Ee.envMapIntensity!==void 0&&(Ee.envMapIntensity=.45)})),m=b.scene,d=b,y="mision";for(let O of["stats","wind"])Et(O).classList.add("hidden");Et("help").classList.add("hidden"),m.add(_,pe,ge,de,we),b.start()}else{b&&b.stop(),m=g,d=v,y="poligono",U=R=0,_.position.set(0,1.62,.15),e.domElement.style.filter="";for(let O in ze)ze[O]=1/0;for(let O of["stats","wind"])Et(O).classList.remove("hidden");m.add(_,pe,ge,de,we),Pe("pistola")}mt(),ot()}let ns=performance.now(),Zr=performance.now(),is=16,hc=60,uc=performance.now(),ga=0,xa=0,Li=0,Di=0,ss=new I,dc=new bn,_a=new bn,Ix=new qi(0,0,0,"YXZ"),fc=new bn,pc=new qi,mc=new I,gc=new I;function ya(P){let O=Math.min(.05,(P-uc)/1e3)||.016;if(uc=P,Di+=O,ga+=O,xa++,is=.9*is+.1*(P-Zr||16),Zr=P,hc=1e3/is,ga>1.5){let Ne=(P-ns)/1e3/xa;ga=0,xa=0,ns=P,Ne>.022&&Li<5&&!n&&Di>2&&(Li++,Li===1?s=.85:Li===2?(e.shadowMap.enabled=!1,m.traverse(De=>{if(De.material)for(let Pn of[].concat(De.material))Pn.needsUpdate=!0})):Li===3?(d.grassMesh&&(d.grassMesh.visible=!1),s=.7):Li===4?s=.6:s=.5,e.setPixelRatio(s),e.setSize(innerWidth,innerHeight))}let Ee=kt[fe],Re=oe[fe],he=L[fe],Ze=y==="mision",tt=d.timeScale||1,Ct=O*tt;if(A-=O,A<=0&&(A=K(6,14),gi=Qi(gi+K(-1.5,1.5),-4.5,4.5)),Z+=(gi+Math.sin(Di*.7)*.6-Z)*O*.5,Ze&&(Z=0),Et("wind").textContent="Viento "+Math.abs(Z).toFixed(1)+" m/s "+(Z>0?"\u2192":"\u2190"),Ze&&(d.coverIn=Ge||!!Ke&&at<0&&xt[1]<-.55),d.update(Ze?Ct:O,Di,Z),Ze&&fe!=="pistola"&&ze[fe]<=0&&Re.mag===0&&(Re.ch===0||Re.spent)&&Re.rl<=0&&(Pe("pistola"),Ue("Sin balas: volv\xE9s a la pistola")),Re.rl>0&&(Re.rl-=O,Ee.action==="pump"&&(Re.rlNext-=O,Re.rlNext<=0&&Re.mag<Ee.cap&&ze[fe]>0&&(Re.mag++,ze[fe]--,Re.rlNext=Ee.rl[0],Ve.shell(),mt(),ot()),(Re.mag>=Ee.cap||ze[fe]<=0)&&(Re.rl=0)),Re.rl<=0)){if(Re.rl=0,Ee.action!=="pump"){let Ne=Re.lock||Re.ch===0&&!Re.spent,De=Math.min(Ee.cap-Re.mag,ze[fe]);Re.mag+=De,ze[fe]-=De,Ve.mag(!0),Ee.action==="semi"&&Ne&&(Re.lock=!1,Re.mag--,Re.ch=1,setTimeout(()=>Ve.rack(fe),150),S.slide=1)}mt(),ot()}it&&Ee.auto&&Re.mode==="auto"&&P-Ie>Ee.rate*1e3&&z(),!Ze&&Ke&&at<0&&xt[1]<-.85?(si+=O,si>.35&&Re.rl<=0&&(ne(),si=-1)):xt[1]>-.6&&(si=0);let vt=1-Math.exp(-O*30);ht.x+=(ae.x-ht.x)*vt,ht.y+=(ae.y-ht.y)*vt,qe+=(((fe!=="sniper"||Ge)&&at<0?1:0)-qe)*(1-Math.exp(-O*11));let gt=!!he.scope&&qe>.85;gt?qn=Math.max(0,qn-O/7):qn=Math.min(1,qn+O/3);for(let[Ne,De,Pn,Du]of[["p","vp",140,16],["y","vy",150,18],["z","vz",260,24],["r","vr",160,18]])S[De]+=(-Pn*S[Ne]-Du*S[De])*O,S[Ne]+=S[De]*O;S.slide*=Math.exp(-O*28),S.rack*=Math.exp(-O*6);let Zt=gt?45e-5+(1-qn)*.0022:7e-4*(1-qe*.4),Pt=Math.sin(Di*.9)*Zt+Math.sin(Di*2.3)*Zt*.35,Tt=Math.sin(Di*1.3+1)*Zt*.8+Math.sin(Di*.45)*Zt*.6,_n=Math.tan(30*cc),oi=_n*_.aspect;Qe=Math.atan(ht.x*oi)+Pt+S.y*.5,St=Math.atan(ht.y*_n)+Tt+S.p;let ai=gt?1:.06*(1-qe);if(Gt+=(Qe*ai-Gt)*(gt?1:1-Math.exp(-O*6)),dn+=((St-(gt?0:S.p*.6))*ai-dn)*(gt?1:1-Math.exp(-O*6)),Ze){let Ne=d.cam,De=Ne.shake;U=Ne.yaw,R=Ne.pitch,_.position.copy(Ne.pos),De>0&&_.position.add(ss.set(K(-1,1)*De*.04,K(-1,1)*De*.04,0))}let It=Ze?d.cam.shake:0;_.rotation.set(R+dn+S.p*.15+K(-1,1)*It*.012,-(U+Gt)+K(-1,1)*It*.012,S.r*.06+K(-1,1)*It*.02);let nn=gt?60/Ee.ads:60;Math.abs(_.fov-nn)>.01&&(_.fov=nn,_.updateProjectionMatrix()),ke.set(R+St,-(U+Qe),0,"YXZ"),G.set(0,0,-1).applyEuler(ke),dc.setFromEuler(ke),_a.copy(_.quaternion).invert().multiply(dc);let yn=Ze?d.cam.coverK:0;pc.set(S.p*1.2+he.rlK*(.55-qe*.35)-yn*.9,(1-qe)*he.rot,S.r*.5+he.rlK*(.4-qe*.25)),fc.setFromEuler(pc),mc.set(he.hip[0],he.hip[1],he.hip[2]),gc.set(he.ads[0],he.ads[1],he.ads[2]).applyQuaternion(_a),he.rlK=(he.rlK||0)+((Re.rl>0?1:0)-(he.rlK||0))*(1-Math.exp(-O*9)),he.g.position.copy(mc).lerp(gc,qe),he.g.position.z+=S.z*.06,he.g.position.y-=he.rlK*(.09+qe*.06)+yn*.22,he.g.quaternion.copy(_a).multiply(fc);for(let Ne in L)L[Ne].g.visible=Ne===fe&&!gt;if(he.stock)for(let Ne of he.stock)Ne.visible=qe<.6;if(he.slide&&(he.slide.position.z=(Re.lock?1:S.slide)*he.travel),he.pump&&(he.pump.position.z=Math.sin(Math.min(1,S.rack)*Math.PI)*he.travel),he.bolt){let Ne=Math.sin(Math.min(1,S.rack)*Math.PI);he.bolt.position.z=Ne*he.travel+(fe==="rifle"?S.slide*.03:0),fe==="sniper"&&(he.bolt.rotation.z=(Re.spent||Ne>.05?.9:0)*-1*0)}let rs=qe<.5&&et&&at<0;if(Et("dot").classList.toggle("hidden",!rs),rs){ss.copy(G).multiplyScalar(80).add(_.position).project(_);let Ne=Et("dot").style;Ne.left=(ss.x+1)/2*innerWidth+"px",Ne.top=(1-ss.y)/2*innerHeight+"px"}let va=Et("red"),xc=!!he.redDot&&qe>.75;if(va.classList.toggle("hidden",!xc),xc&&(ss.copy(G).multiplyScalar(80).add(_.position).project(_),va.style.left=(ss.x+1)/2*innerWidth+"px",va.style.top=(1-ss.y)/2*innerHeight+"px"),Et("scope").classList.toggle("hidden",!gt),Et("mils").classList.toggle("hidden",!gt),gt){let Ne=Et("scope").style;Ne.setProperty("--sx",50+S.y*60+"%"),Ne.setProperty("--sy",50-S.p*80+"%")}Et("vig").style.opacity=gt?0:.55+qe*.35,H>0&&(H-=Ct,H<=0&&(pe.visible=ge.visible=!1)),de.intensity*=Math.exp(-Ct*45),window.__noRender&&m.updateMatrixWorld(),lt(Ct),!Ze&&fe==="escopeta"&&et&&at<0&&(rn-=O,rn<=0&&(yt(),rn=K(3.5,5)));for(let Ne of Nt)Ne.dead||(Ne.v.y-=ji*O,Ne.v.x+=(Z-Ne.v.x)*.02*O,Ne.m.position.addScaledVector(Ne.v,O),Ne.m.rotation.y+=O*30,Ne.m.position.y<0&&(Ne.dead=!0,Ne.m.visible=!1));for(let Ne=Nt.length-1;Ne>=0;Ne--)if(Nt[Ne].dead&&!Nt[Ne].m.visible){let De=d.hittables.indexOf(Nt[Ne].m);De>=0&&d.hittables.splice(De,1),m.remove(Nt[Ne].m),Nt.splice(Ne,1)}for(let Ne of d.breakables)Ne.dead&&(Ne.dead-=O,Ne.kind==="can"&&Ne.dead>0&&(Ne.v.y-=ji*O,Ne.m.position.addScaledVector(Ne.v,O),Ne.m.rotation.x+=Ne.av.x*O,Ne.m.rotation.z+=Ne.av.z*O,Ne.m.position.y<.06&&(Ne.m.position.y=.06,Ne.v.multiplyScalar(.3),Ne.v.y=Math.abs(Ne.v.y)*.4)),Ne.dead<=0&&(Ne.dead=0,Ne.m.visible=!0,Ne.m.position.copy(Ne.home),Ne.m.rotation.set(0,0,0)));{let Ne=Ct;for(let De of ve){if(De.life-=Ne,De.kind==="smoke"){let Pn=1-De.life/De.max;De.o.position.addScaledVector(De.v,Ne),De.v.multiplyScalar(1-Ne*.8),De.o.scale.setScalar(De.size*(.3+Pn*1.8)),De.o.material.opacity=Math.max(0,De.op*(1-Pn)*(Pn<.1?Pn*10:1))}else{De.v.y-=ji*Ne,De.o.position.addScaledVector(De.v,Ne),De.o.rotation.x+=De.spin.x*Ne,De.o.rotation.y+=De.spin.y*Ne;let Pn=M(De.o.position.x,De.o.position.z);De.o.position.y<Pn+.005&&(De.o.position.y=Pn+.005,De.v.multiplyScalar(.3),De.v.y=Math.abs(De.v.y)*.25,De.spin.multiplyScalar(.5))}De.life<=0&&De.o.removeFromParent()}for(let De=ve.length-1;De>=0;De--)ve[De].life<=0&&ve.splice(De,1);for(let De=0;De<C;De++)J[De]>0&&(J[De]-=Ne,W[De*3+1]-=ji*Ne,B[De*3]+=W[De*3]*Ne,B[De*3+1]+=W[De*3+1]*Ne,B[De*3+2]+=W[De*3+2]*Ne,J[De]<=0&&(B[De*3+1]=-999));k.attributes.position.needsUpdate=!0;for(let De of Fe){if(De.rest)continue;De.v.y-=ji*Ne,De.m.position.addScaledVector(De.v,Ne),De.m.rotation.x+=De.spin.x*Ne,De.m.rotation.y+=De.spin.y*Ne,De.m.rotation.z+=De.spin.z*Ne;let Pn=M(De.m.position.x,De.m.position.z)+.005;De.m.position.y<Pn&&De.v.y<0&&(De.m.position.y=Pn,De.b<3&&(Ve.brass(De.kind),De.b++),De.v.y=-De.v.y*.35,De.v.x*=.55,De.v.z*=.55,De.spin.multiplyScalar(.45),Math.abs(De.v.y)<.25&&(De.rest=!0,De.m.rotation.set(Math.PI/2,K(0,6.28),0,"YXZ")))}}if(window.__noRender){requestAnimationFrame(ya);return}e.setScissorTest(!1),e.setViewport(0,0,innerWidth,innerHeight),e.render(m,_);let Jr=Et("spotf");if(re&&P<re.until&&!gt&&Li<2&&!Ze){let Ne=Math.round(innerWidth*.27),De=Math.round(Ne*.75);Jr.style.width=Ne+6+"px",Jr.style.height=De+6+"px",Jr.classList.remove("hidden"),he.g.visible=!1,e.setScissorTest(!0),e.setScissor(21,21,Ne,De),e.setViewport(21,21,Ne,De),Y.aspect=Ne/De,Y.updateProjectionMatrix(),e.render(m,Y),e.setScissorTest(!1),he.g.visible=!0}else Jr.classList.add("hidden");requestAnimationFrame(ya)}i("Escane\xE1 el QR con la c\xE1mara del celu"),Ot&&Ot.open&&(Et("st").textContent="Escane\xE1 el QR con la c\xE1mara del celu"),requestAnimationFrame(ya),window.__tiro={switchMode:Fn,get MIS(){return b},get MODE(){return y},RES:ze,get fps(){return hc},ndc:ht,renderer:e,scene:m,onData:Rt,setWeapon:Pe,fire:z,rack:j,reload:ne,get stats(){return rt},camera:_,S:oe,ndcT:ae,startCal:Zn,get calStep(){return at},get CM(){return Ye},get cur(){return fe},begin:On,setAds:P=>{Ge=P},setTrig:P=>{it=P,P&&z()},W:d,theta:ie,get Q(){return t},get tuned(){return Li}}}Px();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
