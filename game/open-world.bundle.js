var mK="187";var uK=0,kQ=1,lK=2;var Y7=1,dK=2,h8=3,x8=0,aJ=1,TJ=2,U8=0,H7=1,AQ=2,IQ=3,PQ=4,cK=5;var g8=100,nK=101,sK=102,iK=103,oK=104,aK=200,rK=201,tK=202,eK=203,JW=204,QW=205,ZW=206,KW=207,WW=208,$W=209,XW=210,UW=211,YW=212,HW=213,NW=214,GW=0,qW=1,FW=2,zQ=3,EW=4,OW=5,DW=6,RW=7,VW=0,MW=1,LW=2,F9=0,TQ=1,CQ=2,wQ=3,N7=4,SQ=5,jQ=6,vQ=7;var G7=301,p8=302,G6=303,q6=304,q7=1000,F6=1001,BW=1002,u9=1003,_W=1004;var F7=1005;var Z9=1006,E6=1007;var l9=1008;var N9=1009,kW=1010,AW=1011,E7=1012,fQ=1013,d9=1014,T9=1015,E9=1016,yQ=1017,bQ=1018,Y8=1020,IW=35902,PW=35899,zW=1021,TW=1022,C9=1023,m8=1026,c9=1027,CW=1028,hQ=1029,H8=1030,xQ=1031;var gQ=1033,O6=33776,D6=33777,R6=33778,V6=33779,pQ=35840,mQ=35841,uQ=35842,lQ=35843,dQ=36196,cQ=37492,nQ=37496,sQ=37488,iQ=37489,M6=37490,oQ=37491,aQ=37808,rQ=37809,tQ=37810,eQ=37811,JZ=37812,QZ=37813,ZZ=37814,KZ=37815,WZ=37816,$Z=37817,XZ=37818,UZ=37819,YZ=37820,HZ=37821,NZ=36492,GZ=36494,qZ=36495,FZ=36283,EZ=36284,L6=36285,OZ=36286;var DZ=0,wW=1,N8="",B6="srgb",RZ="srgb-linear",VZ="linear",MJ="srgb";var SW=512,jW=513,vW=514,MZ=515,fW=516,yW=517,LZ=518,BZ=519;var _Z="300 es",kZ=2000;function t$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function e$(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function $7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function bW(){let J=$7("canvas");return J.style.display="block",J}var HK={},b8=null;function X7(...J){let Q="THREE."+J.shift();if(b8)b8("log",Q,...J);else console.log(Q,...J)}function hW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function i0(...J){J=hW(J);let Q="THREE."+J.shift();if(b8)b8("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function a0(...J){J=hW(J);let Q="THREE."+J.shift();if(b8)b8("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function W7(...J){let Q=J.join(" ");if(Q in HK)return;HK[Q]=!0,i0(...J)}function xW(J,Q,Z){return new Promise(function(K,W){function $(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout($,Z);break;default:K()}}setTimeout($,Z)})}var gW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class w9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let K=Z[J];if(K!==void 0){let W=K.indexOf(Q);if(W!==-1)K.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let K=Z.slice(0);for(let W=0,$=K.length;W<$;W++)K[W].call(this,J);J.target=null}}}var uJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var e6=Math.PI/180,U6=180/Math.PI;function G8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(uJ[J&255]+uJ[J>>8&255]+uJ[J>>16&255]+uJ[J>>24&255]+"-"+uJ[Q&255]+uJ[Q>>8&255]+"-"+uJ[Q>>16&15|64]+uJ[Q>>24&255]+"-"+uJ[Z&63|128]+uJ[Z>>8&255]+"-"+uJ[Z>>16&255]+uJ[Z>>24&255]+uJ[K&255]+uJ[K>>8&255]+uJ[K>>16&255]+uJ[K>>24&255]).toLowerCase()}function YJ(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function JX(J,Q){return(J%Q+Q)%Q}function JQ(J,Q,Z){return(1-Z)*J+Z*Q}function pW(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function _6(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mW(J,Q){if(Q.constructor===Float32Array)return J;let Z=_6(Q);if(Z===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function uW(J,Q){if(Q.constructor===Float32Array)return J;let Z=_6(Q);if(Z===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}class r0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6],this.y=K[1]*Q+K[4]*Z+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(YJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(YJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=this.x-J.x,$=this.y-J.y;return this.x=W*Z-$*K+J.x,this.y=W*K+$*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class S9{constructor(J=0,Q=0,Z=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=K}static slerpFlat(J,Q,Z,K,W,$,X){let U=Z[K+0],Y=Z[K+1],H=Z[K+2],D=Z[K+3],O=W[$+0],N=W[$+1],F=W[$+2],V=W[$+3];if(D!==V||U!==O||Y!==N||H!==F){let k=U*O+Y*N+H*F+D*V;if(k<0)O=-O,N=-N,F=-F,V=-V,k=-k;let G=1-X;if(k<0.9995){let q=Math.acos(k),L=Math.sin(q);G=Math.sin(G*q)/L,X=Math.sin(X*q)/L,U=U*G+O*X,Y=Y*G+N*X,H=H*G+F*X,D=D*G+V*X}else{U=U*G+O*X,Y=Y*G+N*X,H=H*G+F*X,D=D*G+V*X;let q=1/Math.sqrt(U*U+Y*Y+H*H+D*D);U*=q,Y*=q,H*=q,D*=q}}J[Q]=U,J[Q+1]=Y,J[Q+2]=H,J[Q+3]=D}static multiplyQuaternionsFlat(J,Q,Z,K,W,$){let X=Z[K],U=Z[K+1],Y=Z[K+2],H=Z[K+3],D=W[$],O=W[$+1],N=W[$+2],F=W[$+3];return J[Q]=X*F+H*D+U*N-Y*O,J[Q+1]=U*F+H*O+Y*D-X*N,J[Q+2]=Y*F+H*N+X*O-U*D,J[Q+3]=H*F-X*D-U*O-Y*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,K){return this._x=J,this._y=Q,this._z=Z,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:K,_z:W,_order:$}=J,X=Math.cos,U=Math.sin,Y=X(Z/2),H=X(K/2),D=X(W/2),O=U(Z/2),N=U(K/2),F=U(W/2);switch($){case"XYZ":this._x=O*H*D+Y*N*F,this._y=Y*N*D-O*H*F,this._z=Y*H*F+O*N*D,this._w=Y*H*D-O*N*F;break;case"YXZ":this._x=O*H*D+Y*N*F,this._y=Y*N*D-O*H*F,this._z=Y*H*F-O*N*D,this._w=Y*H*D+O*N*F;break;case"ZXY":this._x=O*H*D-Y*N*F,this._y=Y*N*D+O*H*F,this._z=Y*H*F+O*N*D,this._w=Y*H*D-O*N*F;break;case"ZYX":this._x=O*H*D-Y*N*F,this._y=Y*N*D+O*H*F,this._z=Y*H*F-O*N*D,this._w=Y*H*D+O*N*F;break;case"YZX":this._x=O*H*D+Y*N*F,this._y=Y*N*D+O*H*F,this._z=Y*H*F-O*N*D,this._w=Y*H*D-O*N*F;break;case"XZY":this._x=O*H*D-Y*N*F,this._y=Y*N*D-O*H*F,this._z=Y*H*F+O*N*D,this._w=Y*H*D+O*N*F;break;default:i0("Quaternion: .setFromEuler() encountered an unknown order: "+$)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,K=Math.sin(Z);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],K=Q[4],W=Q[8],$=Q[1],X=Q[5],U=Q[9],Y=Q[2],H=Q[6],D=Q[10],O=Z+X+D;if(O>0){let N=0.5/Math.sqrt(O+1);this._w=0.25/N,this._x=(H-U)*N,this._y=(W-Y)*N,this._z=($-K)*N}else if(Z>X&&Z>D){let N=2*Math.sqrt(1+Z-X-D);this._w=(H-U)/N,this._x=0.25*N,this._y=(K+$)/N,this._z=(W+Y)/N}else if(X>D){let N=2*Math.sqrt(1+X-Z-D);this._w=(W-Y)/N,this._x=(K+$)/N,this._y=0.25*N,this._z=(U+H)/N}else{let N=2*Math.sqrt(1+D-Z-X);this._w=($-K)/N,this._x=(W+Y)/N,this._y=(U+H)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(YJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let K=Math.min(1,Q/Z);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:K,_z:W,_w:$}=J,X=Q._x,U=Q._y,Y=Q._z,H=Q._w;return this._x=Z*H+$*X+K*Y-W*U,this._y=K*H+$*U+W*X-Z*Y,this._z=W*H+$*Y+Z*U-K*X,this._w=$*H-Z*X-K*U-W*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:K,_z:W,_w:$}=J,X=this.dot(J);if(X<0)Z=-Z,K=-K,W=-W,$=-$,X=-X;let U=1-Q;if(X<0.9995){let Y=Math.acos(X),H=Math.sin(Y);U=Math.sin(U*Y)/H,Q=Math.sin(Q*Y)/H,this._x=this._x*U+Z*Q,this._y=this._y*U+K*Q,this._z=this._z*U+W*Q,this._w=this._w*U+$*Q,this._onChangeCallback()}else this._x=this._x*U+Z*Q,this._y=this._y*U+K*Q,this._z=this._z*U+W*Q,this._w=this._w*U+$*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),K=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set(K*Math.sin(J),K*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class a{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(NK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(NK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6]*K,this.y=W[1]*Q+W[4]*Z+W[7]*K,this.z=W[2]*Q+W[5]*Z+W[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements,$=1/(W[3]*Q+W[7]*Z+W[11]*K+W[15]);return this.x=(W[0]*Q+W[4]*Z+W[8]*K+W[12])*$,this.y=(W[1]*Q+W[5]*Z+W[9]*K+W[13])*$,this.z=(W[2]*Q+W[6]*Z+W[10]*K+W[14])*$,this}applyQuaternion(J){let Q=this.x,Z=this.y,K=this.z,W=J.x,$=J.y,X=J.z,U=J.w,Y=2*($*K-X*Z),H=2*(X*Q-W*K),D=2*(W*Z-$*Q);return this.x=Q+U*Y+$*D-X*H,this.y=Z+U*H+X*Y-W*D,this.z=K+U*D+W*H-$*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*K,this.y=W[1]*Q+W[5]*Z+W[9]*K,this.z=W[2]*Q+W[6]*Z+W[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this.z=YJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this.z=YJ(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(YJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:K,z:W}=J,$=Q.x,X=Q.y,U=Q.z;return this.x=K*U-W*X,this.y=W*$-Z*U,this.z=Z*X-K*$,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return QQ.copy(this).projectOnVector(J),this.sub(QQ)}reflect(J){return this.sub(QQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(YJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,K=this.z-J.z;return Q*Q+Z*Z+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let K=Math.sin(Q)*J;return this.x=K*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=K*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var QQ=new a,NK=new S9;class t0{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,K,W,$,X,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,$,X,U,Y)}set(J,Q,Z,K,W,$,X,U,Y){let H=this.elements;return H[0]=J,H[1]=K,H[2]=X,H[3]=Q,H[4]=W,H[5]=U,H[6]=Z,H[7]=$,H[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,$=Z[0],X=Z[3],U=Z[6],Y=Z[1],H=Z[4],D=Z[7],O=Z[2],N=Z[5],F=Z[8],V=K[0],k=K[3],G=K[6],q=K[1],L=K[4],I=K[7],A=K[2],_=K[5],y=K[8];return W[0]=$*V+X*q+U*A,W[3]=$*k+X*L+U*_,W[6]=$*G+X*I+U*y,W[1]=Y*V+H*q+D*A,W[4]=Y*k+H*L+D*_,W[7]=Y*G+H*I+D*y,W[2]=O*V+N*q+F*A,W[5]=O*k+N*L+F*_,W[8]=O*G+N*I+F*y,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],$=J[4],X=J[5],U=J[6],Y=J[7],H=J[8];return Q*$*H-Q*X*Y-Z*W*H+Z*X*U+K*W*Y-K*$*U}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],$=J[4],X=J[5],U=J[6],Y=J[7],H=J[8],D=H*$-X*Y,O=X*U-H*W,N=Y*W-$*U,F=Q*D+Z*O+K*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/F;return J[0]=D*V,J[1]=(K*Y-H*Z)*V,J[2]=(X*Z-K*$)*V,J[3]=O*V,J[4]=(H*Q-K*U)*V,J[5]=(K*W-X*Q)*V,J[6]=N*V,J[7]=(Z*U-Y*Q)*V,J[8]=($*Q-Z*W)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,K,W,$,X){let U=Math.cos(W),Y=Math.sin(W);return this.set(Z*U,Z*Y,-Z*(U*$+Y*X)+$+J,-K*Y,K*U,-K*(-Y*$+U*X)+X+Q,0,0,1),this}scale(J,Q){return W7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ZQ.makeScale(J,Q)),this}rotate(J){return W7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ZQ.makeRotation(-J)),this}translate(J,Q){return W7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ZQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<9;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var ZQ=new t0,GK=new t0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qK=new t0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function QX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,$,X){if(this.enabled===!1||$===X||!$||!X)return W;if(this.spaces[$].transfer==="srgb")W.r=P9(W.r),W.g=P9(W.g),W.b=P9(W.b);if(this.spaces[$].primaries!==this.spaces[X].primaries)W.applyMatrix3(this.spaces[$].toXYZ),W.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")W.r=y8(W.r),W.g=y8(W.g),W.b=y8(W.b);return W},workingToColorSpace:function(W,$){return this.convert(W,this.workingColorSpace,$)},colorSpaceToWorking:function(W,$){return this.convert(W,$,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,$=this.workingColorSpace){return W.fromArray(this.spaces[$].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,$,X){return W.copy(this.spaces[X].fromXYZ).multiply(this.spaces[$].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:GK,fromXYZ:qK,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:GK,fromXYZ:qK,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var UJ=QX();function P9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function y8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var R8;class AZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(R8===void 0)R8=$7("canvas");R8.width=J.width,R8.height=J.height;let K=R8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Z=R8}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=$7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let K=Z.getImageData(0,0,J.width,J.height),W=K.data;for(let $=0;$<W.length;$++)W[$]=P9(W[$]/255)*255;return Z.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(P9(Q[Z]/255)*255);else Q[Z]=P9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return i0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var ZX=0;class O7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ZX++}),this.uuid=G8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},K=this.data;if(K!==null){let W;if(Array.isArray(K)){W=[];for(let $=0,X=K.length;$<X;$++)if(K[$].isDataTexture)W.push(KQ(K[$].image));else W.push(KQ(K[$]))}else W=KQ(K);Z.url=W}if(!Q)J.images[this.uuid]=Z;return Z}}function KQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return AZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return i0("Texture: Unable to serialize Texture."),{}}var KX=0,WQ=new a;class bJ extends w9{constructor(J=bJ.DEFAULT_IMAGE,Q=bJ.DEFAULT_MAPPING,Z=1001,K=1001,W=1006,$=1008,X=1023,U=1009,Y=bJ.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:KX++}),this.uuid=G8(),this.name="",this.source=new O7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=K,this.magFilter=W,this.minFilter=$,this.anisotropy=Y,this.format=X,this.internalFormat=null,this.type=U,this.offset=new r0(0,0),this.repeat=new r0(1,1),this.center=new r0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new t0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(WQ).x}get height(){return this.source.getSize(WQ).y}get depth(){return this.source.getSize(WQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){i0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){i0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&Z&&(K.isVector2&&Z.isVector2))K.copy(Z);else if(K&&Z&&(K.isVector3&&Z.isVector3))K.copy(Z);else if(K&&Z&&(K.isMatrix3&&Z.isMatrix3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}bJ.DEFAULT_IMAGE=null;bJ.DEFAULT_MAPPING=300;bJ.DEFAULT_ANISOTROPY=1;class IJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,K=1){this.x=J,this.y=Q,this.z=Z,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,K){return this.x=J,this.y=Q,this.z=Z,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=this.w,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*K+$[12]*W,this.y=$[1]*Q+$[5]*Z+$[9]*K+$[13]*W,this.z=$[2]*Q+$[6]*Z+$[10]*K+$[14]*W,this.w=$[3]*Q+$[7]*Z+$[11]*K+$[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,K,W,$=0.01,X=0.1,U=J.elements,Y=U[0],H=U[4],D=U[8],O=U[1],N=U[5],F=U[9],V=U[2],k=U[6],G=U[10];if(Math.abs(H-O)<0.01&&Math.abs(D-V)<0.01&&Math.abs(F-k)<0.01){if(Math.abs(H+O)<0.1&&Math.abs(D+V)<0.1&&Math.abs(F+k)<0.1&&Math.abs(Y+N+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(Y+1)/2,I=(N+1)/2,A=(G+1)/2,_=(H+O)/4,y=(D+V)/4,E=(F+k)/4;if(L>I&&L>A)if(L<0.01)Z=0,K=0.707106781,W=0.707106781;else Z=Math.sqrt(L),K=_/Z,W=y/Z;else if(I>A)if(I<0.01)Z=0.707106781,K=0,W=0.707106781;else K=Math.sqrt(I),Z=_/K,W=E/K;else if(A<0.01)Z=0.707106781,K=0.707106781,W=0;else W=Math.sqrt(A),Z=y/W,K=E/W;return this.set(Z,K,W,Q),this}let q=Math.sqrt((k-F)*(k-F)+(D-V)*(D-V)+(O-H)*(O-H));if(Math.abs(q)<0.001)q=1;return this.x=(k-F)/q,this.y=(D-V)/q,this.z=(O-H)/q,this.w=Math.acos((Y+N+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this.z=YJ(this.z,J.z,Q.z),this.w=YJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this.z=YJ(this.z,J,Q),this.w=YJ(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(YJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class IZ extends w9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new IJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new IJ(0,0,J,Q),this.textures=[];let K=Z.count;for(let W=0;W<K;W++)this.textures[W]=new bJ({width:J,height:Q,depth:Z.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let K=0,W=this.textures.length;K<W;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=Z,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new O7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class K9 extends IZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class k6 extends bJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class PZ extends bJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class OJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,K,W,$,X,U,Y,H,D,O,N,F,V,k){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,$,X,U,Y,H,D,O,N,F,V,k)}set(J,Q,Z,K,W,$,X,U,Y,H,D,O,N,F,V,k){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=Z,G[12]=K,G[1]=W,G[5]=$,G[9]=X,G[13]=U,G[2]=Y,G[6]=H,G[10]=D,G[14]=O,G[3]=N,G[7]=F,G[11]=V,G[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new OJ().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,K=1/V8.setFromMatrixColumn(J,0).length(),W=1/V8.setFromMatrixColumn(J,1).length(),$=1/V8.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*K,Q[1]=Z[1]*K,Q[2]=Z[2]*K,Q[3]=0,Q[4]=Z[4]*W,Q[5]=Z[5]*W,Q[6]=Z[6]*W,Q[7]=0,Q[8]=Z[8]*$,Q[9]=Z[9]*$,Q[10]=Z[10]*$,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z,$=Math.cos(Z),X=Math.sin(Z),U=Math.cos(K),Y=Math.sin(K),H=Math.cos(W),D=Math.sin(W);if(J.order==="XYZ"){let O=$*H,N=$*D,F=X*H,V=X*D;Q[0]=U*H,Q[4]=-U*D,Q[8]=Y,Q[1]=N+F*Y,Q[5]=O-V*Y,Q[9]=-X*U,Q[2]=V-O*Y,Q[6]=F+N*Y,Q[10]=$*U}else if(J.order==="YXZ"){let O=U*H,N=U*D,F=Y*H,V=Y*D;Q[0]=O+V*X,Q[4]=F*X-N,Q[8]=$*Y,Q[1]=$*D,Q[5]=$*H,Q[9]=-X,Q[2]=N*X-F,Q[6]=V+O*X,Q[10]=$*U}else if(J.order==="ZXY"){let O=U*H,N=U*D,F=Y*H,V=Y*D;Q[0]=O-V*X,Q[4]=-$*D,Q[8]=F+N*X,Q[1]=N+F*X,Q[5]=$*H,Q[9]=V-O*X,Q[2]=-$*Y,Q[6]=X,Q[10]=$*U}else if(J.order==="ZYX"){let O=$*H,N=$*D,F=X*H,V=X*D;Q[0]=U*H,Q[4]=F*Y-N,Q[8]=O*Y+V,Q[1]=U*D,Q[5]=V*Y+O,Q[9]=N*Y-F,Q[2]=-Y,Q[6]=X*U,Q[10]=$*U}else if(J.order==="YZX"){let O=$*U,N=$*Y,F=X*U,V=X*Y;Q[0]=U*H,Q[4]=V-O*D,Q[8]=F*D+N,Q[1]=D,Q[5]=$*H,Q[9]=-X*H,Q[2]=-Y*H,Q[6]=N*D+F,Q[10]=O-V*D}else if(J.order==="XZY"){let O=$*U,N=$*Y,F=X*U,V=X*Y;Q[0]=U*H,Q[4]=-D,Q[8]=Y*H,Q[1]=O*D+V,Q[5]=$*H,Q[9]=N*D-F,Q[2]=F*D-N,Q[6]=X*H,Q[10]=V*D+O}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(WX,J,$X)}lookAt(J,Q,Z){let K=this.elements;if(rJ.subVectors(J,Q),rJ.lengthSq()===0)rJ.z=1;if(rJ.normalize(),h9.crossVectors(Z,rJ),h9.lengthSq()===0){if(Math.abs(Z.z)===1)rJ.x+=0.0001;else rJ.z+=0.0001;rJ.normalize(),h9.crossVectors(Z,rJ)}return h9.normalize(),y7.crossVectors(rJ,h9),K[0]=h9.x,K[4]=y7.x,K[8]=rJ.x,K[1]=h9.y,K[5]=y7.y,K[9]=rJ.y,K[2]=h9.z,K[6]=y7.z,K[10]=rJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,$=Z[0],X=Z[4],U=Z[8],Y=Z[12],H=Z[1],D=Z[5],O=Z[9],N=Z[13],F=Z[2],V=Z[6],k=Z[10],G=Z[14],q=Z[3],L=Z[7],I=Z[11],A=Z[15],_=K[0],y=K[4],E=K[8],R=K[12],T=K[1],g=K[5],b=K[9],h=K[13],X0=K[2],P=K[6],v=K[10],n=K[14],x=K[3],s=K[7],S=K[11],Q0=K[15];return W[0]=$*_+X*T+U*X0+Y*x,W[4]=$*y+X*g+U*P+Y*s,W[8]=$*E+X*b+U*v+Y*S,W[12]=$*R+X*h+U*n+Y*Q0,W[1]=H*_+D*T+O*X0+N*x,W[5]=H*y+D*g+O*P+N*s,W[9]=H*E+D*b+O*v+N*S,W[13]=H*R+D*h+O*n+N*Q0,W[2]=F*_+V*T+k*X0+G*x,W[6]=F*y+V*g+k*P+G*s,W[10]=F*E+V*b+k*v+G*S,W[14]=F*R+V*h+k*n+G*Q0,W[3]=q*_+L*T+I*X0+A*x,W[7]=q*y+L*g+I*P+A*s,W[11]=q*E+L*b+I*v+A*S,W[15]=q*R+L*h+I*n+A*Q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[12],$=J[1],X=J[5],U=J[9],Y=J[13],H=J[2],D=J[6],O=J[10],N=J[14],F=J[3],V=J[7],k=J[11],G=J[15],q=U*N-Y*O,L=X*N-Y*D,I=X*O-U*D,A=$*N-Y*H,_=$*O-U*H,y=$*D-X*H;return Q*(V*q-k*L+G*I)-Z*(F*q-k*A+G*_)+K*(F*L-V*A+G*y)-W*(F*I-V*_+k*y)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[1],$=J[5],X=J[9],U=J[2],Y=J[6],H=J[10];return Q*($*H-X*Y)-Z*(W*H-X*U)+K*(W*Y-$*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],$=J[4],X=J[5],U=J[6],Y=J[7],H=J[8],D=J[9],O=J[10],N=J[11],F=J[12],V=J[13],k=J[14],G=J[15],q=Q*X-Z*$,L=Q*U-K*$,I=Q*Y-W*$,A=Z*U-K*X,_=Z*Y-W*X,y=K*Y-W*U,E=H*V-D*F,R=H*k-O*F,T=H*G-N*F,g=D*k-O*V,b=D*G-N*V,h=O*G-N*k,X0=q*h-L*b+I*g+A*T-_*R+y*E;if(X0===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/X0;return J[0]=(X*h-U*b+Y*g)*P,J[1]=(K*b-Z*h-W*g)*P,J[2]=(V*y-k*_+G*A)*P,J[3]=(O*_-D*y-N*A)*P,J[4]=(U*T-$*h-Y*R)*P,J[5]=(Q*h-K*T+W*R)*P,J[6]=(k*I-F*y-G*L)*P,J[7]=(H*y-O*I+N*L)*P,J[8]=($*b-X*T+Y*E)*P,J[9]=(Z*T-Q*b-W*E)*P,J[10]=(F*_-V*I+G*q)*P,J[11]=(D*I-H*_-N*q)*P,J[12]=(X*R-$*g-U*E)*P,J[13]=(Q*g-Z*R+K*E)*P,J[14]=(V*L-F*A-k*q)*P,J[15]=(H*A-D*L+O*q)*P,this}scale(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z;return Q[0]*=Z,Q[4]*=K,Q[8]*=W,Q[1]*=Z,Q[5]*=K,Q[9]*=W,Q[2]*=Z,Q[6]*=K,Q[10]*=W,Q[3]*=Z,Q[7]*=K,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,K))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=1-Z,$=J.x,X=J.y,U=J.z,Y=W*$,H=W*X;return this.set(Y*$+Z,Y*X-K*U,Y*U+K*X,0,Y*X+K*U,H*X+Z,H*U-K*$,0,Y*U-K*X,H*U+K*$,W*U*U+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,K,W,$){return this.set(1,Z,W,0,J,1,$,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,Z){let K=this.elements,W=Q._x,$=Q._y,X=Q._z,U=Q._w,Y=W+W,H=$+$,D=X+X,O=W*Y,N=W*H,F=W*D,V=$*H,k=$*D,G=X*D,q=U*Y,L=U*H,I=U*D,A=Z.x,_=Z.y,y=Z.z;return K[0]=(1-(V+G))*A,K[1]=(N+I)*A,K[2]=(F-L)*A,K[3]=0,K[4]=(N-I)*_,K[5]=(1-(O+G))*_,K[6]=(k+q)*_,K[7]=0,K[8]=(F+L)*y,K[9]=(k-q)*y,K[10]=(1-(O+V))*y,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,Z){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let W=this.determinantAffine();if(W===0)return Z.set(1,1,1),Q.identity(),this;let $=V8.set(K[0],K[1],K[2]).length(),X=V8.set(K[4],K[5],K[6]).length(),U=V8.set(K[8],K[9],K[10]).length();if(W<0)$=-$;U9.copy(this);let Y=1/$,H=1/X,D=1/U;return U9.elements[0]*=Y,U9.elements[1]*=Y,U9.elements[2]*=Y,U9.elements[4]*=H,U9.elements[5]*=H,U9.elements[6]*=H,U9.elements[8]*=D,U9.elements[9]*=D,U9.elements[10]*=D,Q.setFromRotationMatrix(U9),Z.x=$,Z.y=X,Z.z=U,this}makePerspective(J,Q,Z,K,W,$,X=2000,U=!1){let Y=this.elements,H=2*W/(Q-J),D=2*W/(Z-K),O=(Q+J)/(Q-J),N=(Z+K)/(Z-K),F,V;if(U)F=W/($-W),V=$*W/($-W);else if(X===2000)F=-($+W)/($-W),V=-2*$*W/($-W);else if(X===2001)F=-$/($-W),V=-$*W/($-W);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return Y[0]=H,Y[4]=0,Y[8]=O,Y[12]=0,Y[1]=0,Y[5]=D,Y[9]=N,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,Z,K,W,$,X=2000,U=!1){let Y=this.elements,H=2/(Q-J),D=2/(Z-K),O=-(Q+J)/(Q-J),N=-(Z+K)/(Z-K),F,V;if(U)F=1/($-W),V=$/($-W);else if(X===2000)F=-2/($-W),V=-($+W)/($-W);else if(X===2001)F=-1/($-W),V=-W/($-W);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return Y[0]=H,Y[4]=0,Y[8]=0,Y[12]=O,Y[1]=0,Y[5]=D,Y[9]=0,Y[13]=N,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<16;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var V8=new a,U9=new OJ,WX=new a(0,0,0),$X=new a(1,1,1),h9=new a,y7=new a,rJ=new a,FK=new OJ,EK=new S9;class z9{constructor(J=0,Q=0,Z=0,K=z9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,K=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let K=J.elements,W=K[0],$=K[4],X=K[8],U=K[1],Y=K[5],H=K[9],D=K[2],O=K[6],N=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(YJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,N),this._z=Math.atan2(-$,W);else this._x=Math.atan2(O,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-YJ(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,N),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-D,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(YJ(O,-1,1)),Math.abs(O)<0.9999999)this._y=Math.atan2(-D,N),this._z=Math.atan2(-$,Y);else this._y=0,this._z=Math.atan2(U,W);break;case"ZYX":if(this._y=Math.asin(-YJ(D,-1,1)),Math.abs(D)<0.9999999)this._x=Math.atan2(O,N),this._z=Math.atan2(U,W);else this._x=0,this._z=Math.atan2(-$,Y);break;case"YZX":if(this._z=Math.asin(YJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-H,Y),this._y=Math.atan2(-D,W);else this._x=0,this._y=Math.atan2(X,N);break;case"XZY":if(this._z=Math.asin(-YJ($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(O,Y),this._y=Math.atan2(X,W);else this._x=Math.atan2(-H,N),this._y=0;break;default:i0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return FK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(FK,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return EK.setFromEuler(this),this.setFromQuaternion(EK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}z9.DEFAULT_ORDER="XYZ";class A6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var XX=0,OK=new a,M8=new S9,B9=new OJ,b7=new a,i8=new a,UX=new a,YX=new S9,DK=new a(1,0,0),RK=new a(0,1,0),VK=new a(0,0,1),MK={type:"added"},HX={type:"removed"},L8={type:"childadded",child:null},$Q={type:"childremoved",child:null};class _J extends w9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:XX++}),this.uuid=G8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_J.DEFAULT_UP.clone();let J=new a,Q=new z9,Z=new S9,K=new a(1,1,1);function W(){Z.setFromEuler(Q,!1)}function $(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(W),Z._onChange($),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new OJ},normalMatrix:{value:new t0}}),this.matrix=new OJ,this.matrixWorld=new OJ,this.matrixAutoUpdate=_J.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_J.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new A6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return M8.setFromAxisAngle(J,Q),this.quaternion.multiply(M8),this}rotateOnWorldAxis(J,Q){return M8.setFromAxisAngle(J,Q),this.quaternion.premultiply(M8),this}rotateX(J){return this.rotateOnAxis(DK,J)}rotateY(J){return this.rotateOnAxis(RK,J)}rotateZ(J){return this.rotateOnAxis(VK,J)}translateOnAxis(J,Q){return OK.copy(J).applyQuaternion(this.quaternion),this.position.add(OK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(DK,J)}translateY(J){return this.translateOnAxis(RK,J)}translateZ(J){return this.translateOnAxis(VK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(B9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)b7.copy(J);else b7.set(J,Q,Z);let K=this.parent;if(this.updateWorldMatrix(!0,!1),i8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)B9.lookAt(i8,b7,this.up);else B9.lookAt(b7,i8,this.up);if(this.quaternion.setFromRotationMatrix(B9),K)B9.extractRotation(K.matrixWorld),M8.setFromRotationMatrix(B9),this.quaternion.premultiply(M8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return a0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(MK),L8.child=J,this.dispatchEvent(L8),L8.child=null;else a0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(HX),$Q.child=J,this.dispatchEvent($Q),$Q.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),B9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),B9.multiply(J.parent.matrixWorld);return J.applyMatrix4(B9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(MK),L8.child=J,this.dispatchEvent(L8),L8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,K=this.children.length;Z<K;Z++){let $=this.children[Z].getObjectByProperty(J,Q);if($!==void 0)return $}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let K=this.children;for(let W=0,$=K.length;W<$;W++)K[W].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(i8,J,UX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(i8,YX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:K}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*Z-W[8]*K,W[13]+=Z-W[1]*Q-W[5]*Z-W[9]*K,W[14]+=K-W[2]*Q-W[6]*Z-W[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let W=this.children;for(let $=0,X=W.length;$<X;$++)W[$].updateWorldMatrix(!1,!0,Z)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((X)=>({...X})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function W(X,U){if(X[U.uuid]===void 0)X[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=W(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let U=X.shapes;if(Array.isArray(U))for(let Y=0,H=U.length;Y<H;Y++){let D=U[Y];W(J.shapes,D)}else W(J.shapes,U)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let U=0,Y=this.material.length;U<Y;U++)X.push(W(J.materials,this.material[U]));K.material=X}else K.material=W(J.materials,this.material);if(this.children.length>0){K.children=[];for(let X=0;X<this.children.length;X++)K.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let X=0;X<this.animations.length;X++){let U=this.animations[X];K.animations.push(W(J.animations,U))}}if(Q){let X=$(J.geometries),U=$(J.materials),Y=$(J.textures),H=$(J.images),D=$(J.shapes),O=$(J.skeletons),N=$(J.animations),F=$(J.nodes);if(X.length>0)Z.geometries=X;if(U.length>0)Z.materials=U;if(Y.length>0)Z.textures=Y;if(H.length>0)Z.images=H;if(D.length>0)Z.shapes=D;if(O.length>0)Z.skeletons=O;if(N.length>0)Z.animations=N;if(F.length>0)Z.nodes=F}return Z.object=K,Z;function $(X){let U=[];for(let Y in X){let H=X[Y];delete H.metadata,U.push(H)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let K=J.children[Z];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_J.DEFAULT_UP=new a(0,1,0);_J.DEFAULT_MATRIX_AUTO_UPDATE=!0;_J.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ZJ extends _J{constructor(){super();this.isGroup=!0,this.type="Group"}}var NX={type:"move"};class D7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ZJ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ZJ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new a,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new a;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ZJ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new a,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new a,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let K=null,W=null,$=null,X=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){$=!0;for(let V of J.hand.values()){let k=Q.getJointPose(V,Z),G=this._getHandJoint(Y,V);if(k!==null)G.matrix.fromArray(k.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=k.radius;G.visible=k!==null}let H=Y.joints["index-finger-tip"],D=Y.joints["thumb-tip"],O=H.position.distanceTo(D.position),N=0.02,F=0.005;if(Y.inputState.pinching&&O>N+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&O<=N-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,Z),W!==null){if(U.matrix.fromArray(W.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,W.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(W.linearVelocity);else U.hasLinearVelocity=!1;if(W.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(W.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(K=Q.getPose(J.targetRaySpace,Z),K===null&&W!==null)K=W;if(K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(NX)}}}if(X!==null)X.visible=K!==null;if(U!==null)U.visible=W!==null;if(Y!==null)Y.visible=$!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new ZJ;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var lW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},x9={h:0,s:0,l:0},h7={h:0,s:0,l:0};function XQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class c0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,UJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,K=UJ.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,UJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,Z,K=UJ.workingColorSpace){if(J=JX(J,1),Q=YJ(Q,0,1),Z=YJ(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,$=2*Z-W;this.r=XQ($,W,J+0.3333333333333333),this.g=XQ($,W,J),this.b=XQ($,W,J-0.3333333333333333)}return UJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)i0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,$=K[1],X=K[2];switch($){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return Z(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:i0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=K[1],$=W.length;if($===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if($===6)return this.setHex(parseInt(W,16),Q);else i0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=lW[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else i0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=P9(J.r),this.g=P9(J.g),this.b=P9(J.b),this}copyLinearToSRGB(J){return this.r=y8(J.r),this.g=y8(J.g),this.b=y8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return UJ.workingToColorSpace(lJ.copy(this),J),Math.round(YJ(lJ.r*255,0,255))*65536+Math.round(YJ(lJ.g*255,0,255))*256+Math.round(YJ(lJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=UJ.workingColorSpace){UJ.workingToColorSpace(lJ.copy(this),Q);let{r:Z,g:K,b:W}=lJ,$=Math.max(Z,K,W),X=Math.min(Z,K,W),U,Y,H=(X+$)/2;if(X===$)U=0,Y=0;else{let D=$-X;switch(Y=H<=0.5?D/($+X):D/(2-$-X),$){case Z:U=(K-W)/D+(K<W?6:0);break;case K:U=(W-Z)/D+2;break;case W:U=(Z-K)/D+4;break}U/=6}return J.h=U,J.s=Y,J.l=H,J}getRGB(J,Q=UJ.workingColorSpace){return UJ.workingToColorSpace(lJ.copy(this),Q),J.r=lJ.r,J.g=lJ.g,J.b=lJ.b,J}getStyle(J="srgb"){UJ.workingToColorSpace(lJ.copy(this),J);let{r:Q,g:Z,b:K}=lJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(K*255)})`}offsetHSL(J,Q,Z){return this.getHSL(x9),this.setHSL(x9.h+J,x9.s+Q,x9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(x9),J.getHSL(h7);let Z=JQ(x9.h,h7.h,Q),K=JQ(x9.s,h7.s,Q),W=JQ(x9.l,h7.l,Q);return this.setHSL(Z,K,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,K=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*Z+W[6]*K,this.g=W[1]*Q+W[4]*Z+W[7]*K,this.b=W[2]*Q+W[5]*Z+W[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var lJ=new c0;c0.NAMES=lW;class R7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new c0(J),this.density=Q}clone(){return new R7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class I6 extends _J{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new z9,this.environmentIntensity=1,this.environmentRotation=new z9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var Y9=new a,_9=new a,UQ=new a,k9=new a,B8=new a,_8=new a,LK=new a,YQ=new a,HQ=new a,NQ=new a,GQ=new IJ,qQ=new IJ,FQ=new IJ;class eJ{constructor(J=new a,Q=new a,Z=new a){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,K){K.subVectors(Z,Q),Y9.subVectors(J,Q),K.cross(Y9);let W=K.lengthSq();if(W>0)return K.multiplyScalar(1/Math.sqrt(W));return K.set(0,0,0)}static getBarycoord(J,Q,Z,K,W){Y9.subVectors(K,Q),_9.subVectors(Z,Q),UQ.subVectors(J,Q);let $=Y9.dot(Y9),X=Y9.dot(_9),U=Y9.dot(UQ),Y=_9.dot(_9),H=_9.dot(UQ),D=$*Y-X*X;if(D===0)return W.set(0,0,0),null;let O=1/D,N=(Y*U-X*H)*O,F=($*H-X*U)*O;return W.set(1-N-F,F,N)}static containsPoint(J,Q,Z,K){if(this.getBarycoord(J,Q,Z,K,k9)===null)return!1;return k9.x>=0&&k9.y>=0&&k9.x+k9.y<=1}static getInterpolation(J,Q,Z,K,W,$,X,U){if(this.getBarycoord(J,Q,Z,K,k9)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(W,k9.x),U.addScaledVector($,k9.y),U.addScaledVector(X,k9.z),U}static getInterpolatedAttribute(J,Q,Z,K,W,$){return GQ.setScalar(0),qQ.setScalar(0),FQ.setScalar(0),GQ.fromBufferAttribute(J,Q),qQ.fromBufferAttribute(J,Z),FQ.fromBufferAttribute(J,K),$.setScalar(0),$.addScaledVector(GQ,W.x),$.addScaledVector(qQ,W.y),$.addScaledVector(FQ,W.z),$}static isFrontFacing(J,Q,Z,K){return Y9.subVectors(Z,Q),_9.subVectors(J,Q),Y9.cross(_9).dot(K)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,K){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,Z,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return Y9.subVectors(this.c,this.b),_9.subVectors(this.a,this.b),Y9.cross(_9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return eJ.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return eJ.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,K,W){return eJ.getInterpolation(J,this.a,this.b,this.c,Q,Z,K,W)}containsPoint(J){return eJ.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return eJ.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,K=this.b,W=this.c,$,X;B8.subVectors(K,Z),_8.subVectors(W,Z),YQ.subVectors(J,Z);let U=B8.dot(YQ),Y=_8.dot(YQ);if(U<=0&&Y<=0)return Q.copy(Z);HQ.subVectors(J,K);let H=B8.dot(HQ),D=_8.dot(HQ);if(H>=0&&D<=H)return Q.copy(K);let O=U*D-H*Y;if(O<=0&&U>=0&&H<=0&&U-H>0)return $=U/(U-H),Q.copy(Z).addScaledVector(B8,$);NQ.subVectors(J,W);let N=B8.dot(NQ),F=_8.dot(NQ);if(F>=0&&N<=F)return Q.copy(W);let V=N*Y-U*F;if(V<=0&&Y>=0&&F<=0)return X=Y/(Y-F),Q.copy(Z).addScaledVector(_8,X);let k=H*F-N*D;if(k<=0&&D-H>=0&&N-F>=0)return LK.subVectors(W,K),X=(D-H)/(D-H+(N-F)),Q.copy(K).addScaledVector(LK,X);let G=1/(k+V+O);return $=V*G,X=O*G,Q.copy(Z).addScaledVector(B8,$).addScaledVector(_8,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class j9{constructor(J=new a(1/0,1/0,1/0),Q=new a(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(H9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(H9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=H9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let $=0,X=W.count;$<X;$++){if(J.isMesh===!0)J.getVertexPosition($,H9);else H9.fromBufferAttribute(W,$);H9.applyMatrix4(J.matrixWorld),this.expandByPoint(H9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();x7.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();x7.copy(Z.boundingBox)}x7.applyMatrix4(J.matrixWorld),this.union(x7)}}let K=J.children;for(let W=0,$=K.length;W<$;W++)this.expandByObject(K[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,H9),H9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(o8),g7.subVectors(this.max,o8),k8.subVectors(J.a,o8),A8.subVectors(J.b,o8),I8.subVectors(J.c,o8),g9.subVectors(A8,k8),p9.subVectors(I8,A8),Z8.subVectors(k8,I8);let Q=[0,-g9.z,g9.y,0,-p9.z,p9.y,0,-Z8.z,Z8.y,g9.z,0,-g9.x,p9.z,0,-p9.x,Z8.z,0,-Z8.x,-g9.y,g9.x,0,-p9.y,p9.x,0,-Z8.y,Z8.x,0];if(!EQ(Q,k8,A8,I8,g7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!EQ(Q,k8,A8,I8,g7))return!1;return p7.crossVectors(g9,p9),Q=[p7.x,p7.y,p7.z],EQ(Q,k8,A8,I8,g7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,H9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(H9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return A9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),A9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),A9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),A9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),A9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),A9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),A9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),A9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(A9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var A9=[new a,new a,new a,new a,new a,new a,new a,new a],H9=new a,x7=new j9,k8=new a,A8=new a,I8=new a,g9=new a,p9=new a,Z8=new a,o8=new a,g7=new a,p7=new a,K8=new a;function EQ(J,Q,Z,K,W){for(let $=0,X=J.length-3;$<=X;$+=3){K8.fromArray(J,$);let U=W.x*Math.abs(K8.x)+W.y*Math.abs(K8.y)+W.z*Math.abs(K8.z),Y=Q.dot(K8),H=Z.dot(K8),D=K.dot(K8);if(Math.max(-Math.max(Y,H,D),Math.min(Y,H,D))>U)return!1}return!0}var zJ=new a,m7=new r0,GX=0;class J9 extends w9{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?_6(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let K=0,W=this.itemSize;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)m7.fromBufferAttribute(this,Q),m7.applyMatrix3(J),this.setXY(Q,m7.x,m7.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)zJ.fromBufferAttribute(this,Q),zJ.applyMatrix3(J),this.setXYZ(Q,zJ.x,zJ.y,zJ.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)zJ.fromBufferAttribute(this,Q),zJ.applyMatrix4(J),this.setXYZ(Q,zJ.x,zJ.y,zJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)zJ.fromBufferAttribute(this,Q),zJ.applyNormalMatrix(J),this.setXYZ(Q,zJ.x,zJ.y,zJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)zJ.fromBufferAttribute(this,Q),zJ.transformDirection(J),this.setXYZ(Q,zJ.x,zJ.y,zJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):mW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):uW(J,this.array)}}class P6 extends J9{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class z6 extends J9{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class GJ extends J9{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var qX=new j9,a8=new a,OQ=new a;class n9{constructor(J=new a,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else qX.setFromPoints(J).getCenter(Z);let K=0;for(let W=0,$=J.length;W<$;W++)K=Math.max(K,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;a8.subVectors(J,this.center);let Q=a8.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),K=(Z-this.radius)*0.5;this.center.addScaledVector(a8,K/Z),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else OQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(a8.copy(J.center).add(OQ)),this.expandByPoint(a8.copy(J.center).sub(OQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var FX=0,Q9=new OJ,DQ=new _J,P8=new a,tJ=new j9,r8=new j9,vJ=new a;class fJ extends w9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FX++}),this.uuid=G8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((t$(J))?z6:P6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new t0().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return Q9.makeRotationFromQuaternion(J),this.applyMatrix4(Q9),this}rotateX(J){return Q9.makeRotationX(J),this.applyMatrix4(Q9),this}rotateY(J){return Q9.makeRotationY(J),this.applyMatrix4(Q9),this}rotateZ(J){return Q9.makeRotationZ(J),this.applyMatrix4(Q9),this}translate(J,Q,Z){return Q9.makeTranslation(J,Q,Z),this.applyMatrix4(Q9),this}scale(J,Q,Z){return Q9.makeScale(J,Q,Z),this.applyMatrix4(Q9),this}lookAt(J){return DQ.lookAt(J),DQ.updateMatrix(),this.applyMatrix4(DQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(P8).negate(),this.translate(P8.x,P8.y,P8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let K=0,W=J.length;K<W;K++){let $=J[K];Z.push($.x,$.y,$.z||0)}this.setAttribute("position",new GJ(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let K=0;K<Z;K++){let W=J[K];Q.setXYZ(K,W.x,W.y,W.z||0)}if(J.length>Q.count)i0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new j9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){a0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new a(-1/0,-1/0,-1/0),new a(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let W=Q[Z];if(tJ.setFromBufferAttribute(W),this.morphTargetsRelative)vJ.addVectors(this.boundingBox.min,tJ.min),this.boundingBox.expandByPoint(vJ),vJ.addVectors(this.boundingBox.max,tJ.max),this.boundingBox.expandByPoint(vJ);else this.boundingBox.expandByPoint(tJ.min),this.boundingBox.expandByPoint(tJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))a0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new n9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){a0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new a,1/0);return}if(J){let Z=this.boundingSphere.center;if(tJ.setFromBufferAttribute(J),Q)for(let W=0,$=Q.length;W<$;W++){let X=Q[W];if(r8.setFromBufferAttribute(X),this.morphTargetsRelative)vJ.addVectors(tJ.min,r8.min),tJ.expandByPoint(vJ),vJ.addVectors(tJ.max,r8.max),tJ.expandByPoint(vJ);else tJ.expandByPoint(r8.min),tJ.expandByPoint(r8.max)}tJ.getCenter(Z);let K=0;for(let W=0,$=J.count;W<$;W++)vJ.fromBufferAttribute(J,W),K=Math.max(K,Z.distanceToSquared(vJ));if(Q)for(let W=0,$=Q.length;W<$;W++){let X=Q[W],U=this.morphTargetsRelative;for(let Y=0,H=X.count;Y<H;Y++){if(vJ.fromBufferAttribute(X,Y),U)P8.fromBufferAttribute(J,Y),vJ.add(P8);K=Math.max(K,Z.distanceToSquared(vJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))a0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){a0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:K,uv:W}=Q,$=this.getAttribute("tangent");if($===void 0||$.count!==Z.count)$=new J9(new Float32Array(4*Z.count),4),this.setAttribute("tangent",$);let X=[],U=[],Y=new Uint8Array(Z.count);for(let R=0;R<Z.count;R++)X[R]=new a,U[R]=new a;let H=new a,D=new a,O=new a,N=new r0,F=new r0,V=new r0,k=new a,G=new a;function q(R,T,g){Y[R]=Y[T]=Y[g]=1,H.fromBufferAttribute(Z,R),D.fromBufferAttribute(Z,T),O.fromBufferAttribute(Z,g),N.fromBufferAttribute(W,R),F.fromBufferAttribute(W,T),V.fromBufferAttribute(W,g),D.sub(H),O.sub(H),F.sub(N),V.sub(N);let b=1/(F.x*V.y-V.x*F.y);if(!isFinite(b))return;k.copy(D).multiplyScalar(V.y).addScaledVector(O,-F.y).multiplyScalar(b),G.copy(O).multiplyScalar(F.x).addScaledVector(D,-V.x).multiplyScalar(b),X[R].add(k),X[T].add(k),X[g].add(k),U[R].add(G),U[T].add(G),U[g].add(G)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let R=0,T=L.length;R<T;++R){let g=L[R],b=g.start,h=g.count;for(let X0=b,P=b+h;X0<P;X0+=3)q(J.getX(X0+0),J.getX(X0+1),J.getX(X0+2))}let I=new a,A=new a,_=new a,y=new a;function E(R){_.fromBufferAttribute(K,R),y.copy(_);let T=X[R];I.copy(T),I.sub(_.multiplyScalar(_.dot(T))).normalize(),A.crossVectors(y,T);let b=A.dot(U[R])<0?-1:1;$.setXYZW(R,I.x,I.y,I.z,b)}for(let R=0,T=Z.count;R<T;++R)if(Y[R])E(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new J9(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let O=0,N=Z.count;O<N;O++)Z.setXYZ(O,0,0,0);let K=new a,W=new a,$=new a,X=new a,U=new a,Y=new a,H=new a,D=new a;if(J)for(let O=0,N=J.count;O<N;O+=3){let F=J.getX(O+0),V=J.getX(O+1),k=J.getX(O+2);K.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,k),H.subVectors($,W),D.subVectors(K,W),H.cross(D),X.fromBufferAttribute(Z,F),U.fromBufferAttribute(Z,V),Y.fromBufferAttribute(Z,k),X.add(H),U.add(H),Y.add(H),Z.setXYZ(F,X.x,X.y,X.z),Z.setXYZ(V,U.x,U.y,U.z),Z.setXYZ(k,Y.x,Y.y,Y.z)}else for(let O=0,N=Q.count;O<N;O+=3)K.fromBufferAttribute(Q,O+0),W.fromBufferAttribute(Q,O+1),$.fromBufferAttribute(Q,O+2),H.subVectors($,W),D.subVectors(K,W),H.cross(D),Z.setXYZ(O+0,H.x,H.y,H.z),Z.setXYZ(O+1,H.x,H.y,H.z),Z.setXYZ(O+2,H.x,H.y,H.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)vJ.fromBufferAttribute(J,Q),vJ.normalize(),J.setXYZ(Q,vJ.x,vJ.y,vJ.z)}toNonIndexed(){function J(X,U){let{array:Y,itemSize:H,normalized:D}=X,O=new Y.constructor(U.length*H),N=0,F=0;for(let V=0,k=U.length;V<k;V++){if(X.isInterleavedBufferAttribute)N=U[V]*X.data.stride+X.offset;else N=U[V]*H;for(let G=0;G<H;G++)O[F++]=Y[N++]}return new J9(O,H,D)}if(this.index===null)return i0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new fJ,Z=this.index.array,K=this.attributes;for(let X in K){let U=K[X],Y=J(U,Z);Q.setAttribute(X,Y)}let W=this.morphAttributes;for(let X in W){let U=[],Y=W[X];for(let H=0,D=Y.length;H<D;H++){let O=Y[H],N=J(O,Z);U.push(N)}Q.morphAttributes[X]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;for(let X=0,U=$.length;X<U;X++){let Y=$[X];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let U in Z){let Y=Z[U];J.data.attributes[U]=Y.toJSON(J.data)}let K={},W=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],H=[];for(let D=0,O=Y.length;D<O;D++){let N=Y[D];H.push(N.toJSON(J.data))}if(H.length>0)K[U]=H,W=!0}if(W)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;if($.length>0)J.data.groups=JSON.parse(JSON.stringify($));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let K=J.attributes;for(let Y in K){let H=K[Y];this.setAttribute(Y,H.clone(Q))}let W=J.morphAttributes;for(let Y in W){let H=[],D=W[Y];for(let O=0,N=D.length;O<N;O++)H.push(D[O].clone(Q));this.morphAttributes[Y]=H}this.morphTargetsRelative=J.morphTargetsRelative;let $=J.groups;for(let Y=0,H=$.length;Y<H;Y++){let D=$[Y];this.addGroup(D.start,D.count,D.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zZ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=G8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,Z){J*=this.stride,Z*=Q.stride;for(let K=0,W=this.stride;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=BK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor(Z,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=BK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Z={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return Z.usage=this.usage,Z}}function BK(J){if(J.buffer._uuid===void 0)J.buffer._uuid=G8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var sJ=new a;class U7{constructor(J,Q,Z,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=Z,this.normalized=K,this._normalizationScale=J!==void 0?_6(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,Z=this.data.count;Q<Z;Q++)sJ.fromBufferAttribute(this,Q),sJ.applyMatrix4(J),this.setXYZ(Q,sJ.x,sJ.y,sJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)sJ.fromBufferAttribute(this,Q),sJ.applyNormalMatrix(J),this.setXYZ(Q,sJ.x,sJ.y,sJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)sJ.fromBufferAttribute(this,Q),sJ.transformDirection(J),this.setXYZ(Q,sJ.x,sJ.y,sJ.z);return this}getComponent(J,Q){let Z=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.data.array[J*this.data.stride+this.offset+Q]=Z,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this.data.array[J+3]=W,this}clone(J){if(J===void 0){X7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return new J9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new U7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){X7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):mW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):uW(J,this.data.array)}}var RQ=new a,EX=new a,OX=new t0;class q9{constructor(J=new a(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,K){return this.normal.set(J,Q,Z),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let K=RQ.subVectors(Z,Q).cross(EX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let K=J.delta(RQ),W=this.normal.dot(K);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let $=-(J.start.dot(this.normal)+this.constant)/W;if(Z===!0&&($<0||$>1))return null;return Q.copy(J.start).addScaledVector(K,$)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||OX.getNormalMatrix(J),K=this.coplanarPoint(RQ).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-K.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var DX=0;class v9 extends w9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:DX++}),this.uuid=G8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new c0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){i0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){i0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set(Z);else if(K&&K.isVector2&&(Z&&Z.isVector2)||K&&K.isEuler&&(Z&&Z.isEuler)||K&&K.isVector3&&(Z&&Z.isVector3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function K(W){let $=[];for(let X in W){let U=W[X];delete U.metadata,$.push(U)}return $}if(Q){let W=K(J.textures),$=K(J.images);if(W.length>0)Z.textures=W;if($.length>0)Z.images=$}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new c0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new q9().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new r0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new r0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let K=Q.length;Z=new Array(K);for(let W=0;W!==K;++W)Z[W]=Q[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class V7 extends v9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new c0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var z8,t8=new a,T8=new a,C8=new a,w8=new r0,e8=new r0,dW=new OJ,u7=new a,J7=new a,l7=new a,_K=new r0,VQ=new r0,kK=new r0;class T6 extends _J{constructor(J=new V7){super();if(this.isSprite=!0,this.type="Sprite",z8===void 0){z8=new fJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Z=new zZ(Q,5);z8.setIndex([0,1,2,0,2,3]),z8.setAttribute("position",new U7(Z,3,0,!1)),z8.setAttribute("uv",new U7(Z,2,3,!1))}this.geometry=z8,this.material=J,this.center=new r0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)a0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(T8.setFromMatrixScale(this.matrixWorld),dW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),C8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)T8.multiplyScalar(-C8.z);let Z=this.material.rotation,K,W;if(Z!==0)W=Math.cos(Z),K=Math.sin(Z);let $=this.center;d7(u7.set(-0.5,-0.5,0),C8,$,T8,K,W),d7(J7.set(0.5,-0.5,0),C8,$,T8,K,W),d7(l7.set(0.5,0.5,0),C8,$,T8,K,W),_K.set(0,0),VQ.set(1,0),kK.set(1,1);let X=J.ray.intersectTriangle(u7,J7,l7,!1,t8);if(X===null){if(d7(J7.set(-0.5,0.5,0),C8,$,T8,K,W),VQ.set(0,1),X=J.ray.intersectTriangle(u7,l7,J7,!1,t8),X===null)return}let U=J.ray.origin.distanceTo(t8);if(U<J.near||U>J.far)return;Q.push({distance:U,point:t8.clone(),uv:eJ.getInterpolation(t8,u7,J7,l7,_K,VQ,kK,new r0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function d7(J,Q,Z,K,W,$){if(w8.subVectors(J,Z).addScalar(0.5).multiply(K),W!==void 0)e8.x=$*w8.x-W*w8.y,e8.y=W*w8.x+$*w8.y;else e8.copy(w8);J.copy(Q),J.x+=e8.x,J.y+=e8.y,J.applyMatrix4(dW)}var I9=new a,MQ=new a,c7=new a,n7=new a;class C6{constructor(J=new a,Q=new a(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,I9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=I9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return I9.copy(this.origin).addScaledVector(this.direction,Q),I9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,K){MQ.copy(J).add(Q).multiplyScalar(0.5),c7.copy(Q).sub(J).normalize(),n7.copy(this.origin).sub(MQ);let W=J.distanceTo(Q)*0.5,$=-this.direction.dot(c7),X=n7.dot(this.direction),U=-n7.dot(c7),Y=n7.lengthSq(),H=Math.abs(1-$*$),D,O,N,F;if(H>0)if(D=$*U-X,O=$*X-U,F=W*H,D>=0)if(O>=-F)if(O<=F){let V=1/H;D*=V,O*=V,N=D*(D+$*O+2*X)+O*($*D+O+2*U)+Y}else O=W,D=Math.max(0,-($*O+X)),N=-D*D+O*(O+2*U)+Y;else O=-W,D=Math.max(0,-($*O+X)),N=-D*D+O*(O+2*U)+Y;else if(O<=-F)D=Math.max(0,-(-$*W+X)),O=D>0?-W:Math.min(Math.max(-W,-U),W),N=-D*D+O*(O+2*U)+Y;else if(O<=F)D=0,O=Math.min(Math.max(-W,-U),W),N=O*(O+2*U)+Y;else D=Math.max(0,-($*W+X)),O=D>0?W:Math.min(Math.max(-W,-U),W),N=-D*D+O*(O+2*U)+Y;else O=$>0?-W:W,D=Math.max(0,-($*O+X)),N=-D*D+O*(O+2*U)+Y;if(Z)Z.copy(this.origin).addScaledVector(this.direction,D);if(K)K.copy(MQ).addScaledVector(c7,O);return N}intersectSphere(J,Q){if(J.radius<0)return null;I9.subVectors(J.center,this.origin);let Z=I9.dot(this.direction),K=I9.dot(I9)-Z*Z,W=J.radius*J.radius;if(K>W)return null;let $=Math.sqrt(W-K),X=Z-$,U=Z+$;if(U<0)return null;if(X<0)return this.at(U,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,K,W,$,X,U,Y=1/this.direction.x,H=1/this.direction.y,D=1/this.direction.z,O=this.origin;if(Y>=0)Z=(J.min.x-O.x)*Y,K=(J.max.x-O.x)*Y;else Z=(J.max.x-O.x)*Y,K=(J.min.x-O.x)*Y;if(H>=0)W=(J.min.y-O.y)*H,$=(J.max.y-O.y)*H;else W=(J.max.y-O.y)*H,$=(J.min.y-O.y)*H;if(Z>$||W>K)return null;if(W>Z||isNaN(Z))Z=W;if($<K||isNaN(K))K=$;if(D>=0)X=(J.min.z-O.z)*D,U=(J.max.z-O.z)*D;else X=(J.max.z-O.z)*D,U=(J.min.z-O.z)*D;if(Z>U||X>K)return null;if(X>Z||Z!==Z)Z=X;if(U<K||K!==K)K=U;if(K<0)return null;return this.at(Z>=0?Z:K,Q)}intersectsBox(J){return this.intersectBox(J,I9)!==null}intersectTriangle(J,Q,Z,K,W){let $=this.origin,X=this.direction,U=X.x,Y=X.y,H=X.z,D=J.x-$.x,O=J.y-$.y,N=J.z-$.z,F=Q.x-$.x,V=Q.y-$.y,k=Q.z-$.z,G=Z.x-$.x,q=Z.y-$.y,L=Z.z-$.z,I=Math.abs(U),A=Math.abs(Y),_=Math.abs(H),y,E,R,T,g,b,h,X0,P,v,n,x;if(I>=A&&I>=_)if(R=U,b=D,P=F,x=G,U>=0)y=Y,E=H,T=O,g=N,h=V,X0=k,v=q,n=L;else y=H,E=Y,T=N,g=O,h=k,X0=V,v=L,n=q;else if(A>=_)if(R=Y,b=O,P=V,x=q,Y>=0)y=H,E=U,T=N,g=D,h=k,X0=F,v=L,n=G;else y=U,E=H,T=D,g=N,h=F,X0=k,v=G,n=L;else if(R=H,b=N,P=k,x=L,H>=0)y=U,E=Y,T=D,g=O,h=F,X0=V,v=G,n=q;else y=Y,E=U,T=O,g=D,h=V,X0=F,v=q,n=G;if(R===0)return null;let s=y/R,S=E/R,Q0=1/R,Z0=T-s*b,C=g-S*b,z=h-s*P,c=X0-S*P,f=v-s*x,i=n-S*x,K0=f*c-i*z,o=Z0*i-C*f,Y0=z*C-c*Z0;if(K){if(K0<0||o<0||Y0<0)return null}else if((K0<0||o<0||Y0<0)&&(K0>0||o>0||Y0>0))return null;let E0=K0+o+Y0;if(E0===0)return null;let F0=Q0*(K0*b+o*P+Y0*x);if(E0>0?F0<0:F0>0)return null;return this.at(F0/E0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class DJ extends v9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new c0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new z9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var AK=new OJ,W8=new C6,s7=new n9,IK=new a,i7=new a,o7=new a,a7=new a,LQ=new a,r7=new a,PK=new a,t7=new a;class t extends _J{constructor(J=new fJ,Q=new DJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,$=K.length;W<$;W++){let X=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}getVertexPosition(J,Q){let Z=this.geometry,K=Z.attributes.position,W=Z.morphAttributes.position,$=Z.morphTargetsRelative;Q.fromBufferAttribute(K,J);let X=this.morphTargetInfluences;if(W&&X){r7.set(0,0,0);for(let U=0,Y=W.length;U<Y;U++){let H=X[U],D=W[U];if(H===0)continue;if(LQ.fromBufferAttribute(D,J),$)r7.addScaledVector(LQ,H);else r7.addScaledVector(LQ.sub(Q),H)}Q.add(r7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.material,W=this.matrixWorld;if(K===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(s7.copy(Z.boundingSphere),s7.applyMatrix4(W),W8.copy(J.ray).recast(J.near),s7.containsPoint(W8.origin)===!1){if(W8.intersectSphere(s7,IK)===null)return;if(W8.origin.distanceToSquared(IK)>(J.far-J.near)**2)return}if(AK.copy(W).invert(),W8.copy(J.ray).applyMatrix4(AK),Z.boundingBox!==null){if(W8.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,W8)}_computeIntersections(J,Q,Z){let K,W=this.geometry,$=this.material,X=W.index,U=W.attributes.position,Y=W.attributes.uv,H=W.attributes.uv1,D=W.attributes.normal,O=W.groups,N=W.drawRange;if(X!==null)if(Array.isArray($))for(let F=0,V=O.length;F<V;F++){let k=O[F],G=$[k.materialIndex],q=Math.max(k.start,N.start),L=Math.min(X.count,Math.min(k.start+k.count,N.start+N.count));for(let I=q,A=L;I<A;I+=3){let _=X.getX(I),y=X.getX(I+1),E=X.getX(I+2);if(K=e7(this,G,J,Z,Y,H,D,_,y,E),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=k.materialIndex,Q.push(K)}}else{let F=Math.max(0,N.start),V=Math.min(X.count,N.start+N.count);for(let k=F,G=V;k<G;k+=3){let q=X.getX(k),L=X.getX(k+1),I=X.getX(k+2);if(K=e7(this,$,J,Z,Y,H,D,q,L,I),K)K.faceIndex=Math.floor(k/3),Q.push(K)}}else if(U!==void 0)if(Array.isArray($))for(let F=0,V=O.length;F<V;F++){let k=O[F],G=$[k.materialIndex],q=Math.max(k.start,N.start),L=Math.min(U.count,Math.min(k.start+k.count,N.start+N.count));for(let I=q,A=L;I<A;I+=3){let _=I,y=I+1,E=I+2;if(K=e7(this,G,J,Z,Y,H,D,_,y,E),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=k.materialIndex,Q.push(K)}}else{let F=Math.max(0,N.start),V=Math.min(U.count,N.start+N.count);for(let k=F,G=V;k<G;k+=3){let q=k,L=k+1,I=k+2;if(K=e7(this,$,J,Z,Y,H,D,q,L,I),K)K.faceIndex=Math.floor(k/3),Q.push(K)}}}}function RX(J,Q,Z,K,W,$,X,U){let Y;if(Q.side===1)Y=K.intersectTriangle(X,$,W,!0,U);else Y=K.intersectTriangle(W,$,X,Q.side===0,U);if(Y===null)return null;t7.copy(U),t7.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(t7);if(H<Z.near||H>Z.far)return null;return{distance:H,point:t7.clone(),object:J}}function e7(J,Q,Z,K,W,$,X,U,Y,H){J.getVertexPosition(U,i7),J.getVertexPosition(Y,o7),J.getVertexPosition(H,a7);let D=RX(J,Q,Z,K,i7,o7,a7,PK);if(D){let O=new a;if(eJ.getBarycoord(PK,i7,o7,a7,O),W)D.uv=eJ.getInterpolatedAttribute(W,U,Y,H,O,new r0);if($)D.uv1=eJ.getInterpolatedAttribute($,U,Y,H,O,new r0);if(X){if(D.normal=eJ.getInterpolatedAttribute(X,U,Y,H,O,new a),D.normal.dot(K.direction)>0)D.normal.multiplyScalar(-1)}let N={a:U,b:Y,c:H,normal:new a,materialIndex:0};eJ.getNormal(i7,o7,a7,N.normal),D.face=N,D.barycoord=O}return D}class w6 extends bJ{constructor(J=null,Q=1,Z=1,K,W,$,X,U,Y=1003,H=1003,D,O){super(null,$,X,U,Y,H,K,W,D,O);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Y6 extends J9{constructor(J,Q,Z,K=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var S8=new OJ,zK=new OJ,J6=[],TK=new j9,VX=new OJ,Q7=new t,Z7=new n9;class hJ extends t{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new Y6(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<Z;K++)this.setMatrixAt(K,VX)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new j9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,S8),TK.copy(J.boundingBox).applyMatrix4(S8),this.boundingBox.union(TK)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new n9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,S8),Z7.copy(J.boundingSphere).applyMatrix4(S8),this.boundingSphere.union(Z7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,W=Z.length+1,$=J*W+1;for(let X=0;X<Z.length;X++)Z[X]=K[$+X]}raycast(J,Q){let Z=this.matrixWorld,K=this.count;if(Q7.geometry=this.geometry,Q7.material=this.material,Q7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Z7.copy(this.boundingSphere),Z7.applyMatrix4(Z),J.ray.intersectsSphere(Z7)===!1)return;for(let W=0;W<K;W++){this.getMatrixAt(W,S8),zK.multiplyMatrices(Z,S8),Q7.matrixWorld=zK,Q7.raycast(J,J6);for(let $=0,X=J6.length;$<X;$++){let U=J6[$];U.instanceId=W,U.object=this,Q.push(U)}J6.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new Y6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,K=Z.length+1;if(this.morphTexture===null)this.morphTexture=new w6(new Float32Array(K*this.count),K,this.count,1028,1015);let W=this.morphTexture.source.data.data,$=0;for(let Y=0;Y<Z.length;Y++)$+=Z[Y];let X=this.geometry.morphTargetsRelative?1:1-$,U=K*J;return W[U]=X,W.set(Z,U+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var $8=new n9,MX=new r0(0.5,0.5),Q6=new a;class X8{constructor(J=new q9,Q=new q9,Z=new q9,K=new q9,W=new q9,$=new q9){this.planes=[J,Q,Z,K,W,$]}set(J,Q,Z,K,W,$){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy(Z),X[3].copy(K),X[4].copy(W),X[5].copy($),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let K=this.planes,W=J.elements,$=W[0],X=W[1],U=W[2],Y=W[3],H=W[4],D=W[5],O=W[6],N=W[7],F=W[8],V=W[9],k=W[10],G=W[11],q=W[12],L=W[13],I=W[14],A=W[15];if(K[0].setComponents(Y-$,N-H,G-F,A-q).normalize(),K[1].setComponents(Y+$,N+H,G+F,A+q).normalize(),K[2].setComponents(Y+X,N+D,G+V,A+L).normalize(),K[3].setComponents(Y-X,N-D,G-V,A-L).normalize(),Z)K[4].setComponents(U,O,k,I).normalize(),K[5].setComponents(Y-U,N-O,G-k,A-I).normalize();else if(K[4].setComponents(Y-U,N-O,G-k,A-I).normalize(),Q===2000)K[5].setComponents(Y+U,N+O,G+k,A+I).normalize();else if(Q===2001)K[5].setComponents(U,O,k,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();$8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();$8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere($8)}intersectsSprite(J){$8.center.set(0,0,0);let Q=MX.distanceTo(J.center);return $8.radius=0.7071067811865476+Q,$8.applyMatrix4(J.matrixWorld),this.intersectsSphere($8)}intersectsSphere(J){let Q=this.planes,Z=J.center,K=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(Z)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let K=Q[Z];if(Q6.x=K.normal.x>0?J.max.x:J.min.x,Q6.y=K.normal.y>0?J.max.y:J.min.y,Q6.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(Q6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var CK=new OJ;class S6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let K=0;K<Q.length;K++){let W=Q[K];if(CK.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z[K]===void 0)Z[K]=new X8;Z[K].setFromProjectionMatrix(CK,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new X8;Q[K].copy(Z[K])}return this._count=J._count,this}clone(){return new S6().copy(this)}}class M7 extends v9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new c0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var H6=new a,N6=new a,wK=new OJ,K7=new C6,Z6=new n9,BQ=new a,SK=new a;class TZ extends _J{constructor(J=new fJ,Q=new M7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[0];for(let K=1,W=Q.count;K<W;K++)H6.fromBufferAttribute(Q,K-1),N6.fromBufferAttribute(Q,K),Z[K]=Z[K-1],Z[K]+=H6.distanceTo(N6);J.setAttribute("lineDistance",new GJ(Z,1))}else i0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.matrixWorld,W=J.params.Line.threshold,$=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(Z6.copy(Z.boundingSphere),Z6.applyMatrix4(K),Z6.radius+=W,J.ray.intersectsSphere(Z6)===!1)return;wK.copy(K).invert(),K7.copy(J.ray).applyMatrix4(wK);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),U=X*X,Y=this.isLineSegments?2:1,H=Z.index,O=Z.attributes.position;if(H!==null){let N=Math.max(0,$.start),F=Math.min(H.count,$.start+$.count);for(let V=N,k=F-1;V<k;V+=Y){let G=H.getX(V),q=H.getX(V+1),L=K6(this,J,K7,U,G,q,V);if(L)Q.push(L)}if(this.isLineLoop){let V=H.getX(F-1),k=H.getX(N),G=K6(this,J,K7,U,V,k,F-1);if(G)Q.push(G)}}else{let N=Math.max(0,$.start),F=Math.min(O.count,$.start+$.count);for(let V=N,k=F-1;V<k;V+=Y){let G=K6(this,J,K7,U,V,V+1,V);if(G)Q.push(G)}if(this.isLineLoop){let V=K6(this,J,K7,U,F-1,N,F-1);if(V)Q.push(V)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,$=K.length;W<$;W++){let X=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function K6(J,Q,Z,K,W,$,X){let U=J.geometry.attributes.position;if(H6.fromBufferAttribute(U,W),N6.fromBufferAttribute(U,$),Z.distanceSqToSegment(H6,N6,BQ,SK)>K)return;BQ.applyMatrix4(J.matrixWorld);let H=Q.ray.origin.distanceTo(BQ);if(H<Q.near||H>Q.far)return;return{distance:H,point:SK.clone().applyMatrix4(J.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:J}}var jK=new a,vK=new a;class j6 extends TZ{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[];for(let K=0,W=Q.count;K<W;K+=2)jK.fromBufferAttribute(Q,K),vK.fromBufferAttribute(Q,K+1),Z[K]=K===0?0:Z[K-1],Z[K+1]=Z[K]+jK.distanceTo(vK);J.setAttribute("lineDistance",new GJ(Z,1))}else i0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class v6 extends bJ{constructor(J=[],Q=301,Z,K,W,$,X,U,Y,H){super(J,Q,Z,K,W,$,X,U,Y,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class L7 extends bJ{constructor(J,Q,Z,K,W,$,X,U,Y){super(J,Q,Z,K,W,$,X,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class s9 extends bJ{constructor(J,Q,Z=1014,K,W,$,X=1003,U=1003,Y,H=1026,D=1){if(H!==1026&&H!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let O={width:J,height:Q,depth:D};super(O,K,W,$,X,U,H,Z,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new O7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class f6 extends s9{constructor(J,Q=1014,Z=301,K,W,$=1003,X=1003,U,Y=1026){let H={width:J,height:J,depth:1},D=[H,H,H,H,H,H];super(J,J,Q,Z,K,W,$,X,U,Y);this.image=D,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class y6 extends bJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class M0 extends fJ{constructor(J=1,Q=1,Z=1,K=1,W=1,$=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:K,heightSegments:W,depthSegments:$};let X=this;K=Math.floor(K),W=Math.floor(W),$=Math.floor($);let U=[],Y=[],H=[],D=[],O=0,N=0;F("z","y","x",-1,-1,Z,Q,J,$,W,0),F("z","y","x",1,-1,Z,Q,-J,$,W,1),F("x","z","y",1,1,J,Z,Q,K,$,2),F("x","z","y",1,-1,J,Z,-Q,K,$,3),F("x","y","z",1,-1,J,Q,Z,K,W,4),F("x","y","z",-1,-1,J,Q,-Z,K,W,5),this.setIndex(U),this.setAttribute("position",new GJ(Y,3)),this.setAttribute("normal",new GJ(H,3)),this.setAttribute("uv",new GJ(D,2));function F(V,k,G,q,L,I,A,_,y,E,R){let T=I/y,g=A/E,b=I/2,h=A/2,X0=_/2,P=y+1,v=E+1,n=0,x=0,s=new a;for(let S=0;S<v;S++){let Q0=S*g-h;for(let Z0=0;Z0<P;Z0++){let C=Z0*T-b;s[V]=C*q,s[k]=Q0*L,s[G]=X0,Y.push(s.x,s.y,s.z),s[V]=0,s[k]=0,s[G]=_>0?1:-1,H.push(s.x,s.y,s.z),D.push(Z0/y),D.push(1-S/E),n+=1}}for(let S=0;S<E;S++)for(let Q0=0;Q0<y;Q0++){let Z0=O+Q0+P*S,C=O+Q0+P*(S+1),z=O+(Q0+1)+P*(S+1),c=O+(Q0+1)+P*S;U.push(Z0,C,c),U.push(C,z,c),x+=6}X.addGroup(N,x,R),N+=x,O+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class i9 extends fJ{constructor(J=1,Q=32,Z=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:K},Q=Math.max(3,Q);let W=[],$=[],X=[],U=[],Y=new a,H=new r0;$.push(0,0,0),X.push(0,0,1),U.push(0.5,0.5);for(let D=0,O=3;D<=Q;D++,O+=3){let N=Z+D/Q*K;Y.x=J*Math.cos(N),Y.y=J*Math.sin(N),$.push(Y.x,Y.y,Y.z),X.push(0,0,1),H.x=($[O]/J+1)/2,H.y=($[O+1]/J+1)/2,U.push(H.x,H.y)}for(let D=1;D<=Q;D++)W.push(D,D+1,0);this.setIndex(W),this.setAttribute("position",new GJ($,3)),this.setAttribute("normal",new GJ(X,3)),this.setAttribute("uv",new GJ(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class WJ extends fJ{constructor(J=1,Q=1,Z=1,K=32,W=1,$=!1,X=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:K,heightSegments:W,openEnded:$,thetaStart:X,thetaLength:U};let Y=this;K=Math.floor(K),W=Math.floor(W);let H=[],D=[],O=[],N=[],F=0,V=[],k=Z/2,G=0;if(q(),$===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(H),this.setAttribute("position",new GJ(D,3)),this.setAttribute("normal",new GJ(O,3)),this.setAttribute("uv",new GJ(N,2));function q(){let I=new a,A=new a,_=0,y=(Q-J)/Z;for(let E=0;E<=W;E++){let R=[],T=E/W,g=T*(Q-J)+J;for(let b=0;b<=K;b++){let h=b/K,X0=h*U+X,P=Math.sin(X0),v=Math.cos(X0);A.x=g*P,A.y=-T*Z+k,A.z=g*v,D.push(A.x,A.y,A.z),I.set(P,y,v).normalize(),O.push(I.x,I.y,I.z),N.push(h,1-T),R.push(F++)}V.push(R)}for(let E=0;E<K;E++)for(let R=0;R<W;R++){let T=V[R][E],g=V[R+1][E],b=V[R+1][E+1],h=V[R][E+1];if(J>0||R!==0)H.push(T,g,h),_+=3;if(Q>0||R!==W-1)H.push(g,b,h),_+=3}Y.addGroup(G,_,0),G+=_}function L(I){let A=F,_=new r0,y=new a,E=0,R=I===!0?J:Q,T=I===!0?1:-1;for(let b=1;b<=K;b++)D.push(0,k*T,0),O.push(0,T,0),N.push(0.5,0.5),F++;let g=F;for(let b=0;b<=K;b++){let X0=b/K*U+X,P=Math.cos(X0),v=Math.sin(X0);y.x=R*v,y.y=k*T,y.z=R*P,D.push(y.x,y.y,y.z),O.push(0,T,0),_.x=P*0.5+0.5,_.y=v*0.5*T+0.5,N.push(_.x,_.y),F++}for(let b=0;b<K;b++){let h=A+b,X0=g+b;if(I===!0)H.push(X0,X0+1,h);else H.push(X0+1,X0,h);E+=3}Y.addGroup(G,E,I===!0?1:2),G+=E}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new WJ(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class xJ extends WJ{constructor(J=1,Q=1,Z=32,K=1,W=!1,$=0,X=Math.PI*2){super(0,J,Q,Z,K,W,$,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:$,thetaLength:X}}static fromJSON(J){return new xJ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class B7 extends fJ{constructor(J=[],Q=[],Z=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:Z,detail:K};let W=[],$=[];if(X(K),Y(Z),H(),this.setAttribute("position",new GJ(W,3)),this.setAttribute("normal",new GJ(W.slice(),3)),this.setAttribute("uv",new GJ($,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function X(q){let L=new a,I=new a,A=new a;for(let _=0;_<Q.length;_+=3)N(Q[_+0],L),N(Q[_+1],I),N(Q[_+2],A),U(L,I,A,q)}function U(q,L,I,A){let _=A+1,y=[];for(let E=0;E<=_;E++){y[E]=[];let R=q.clone().lerp(I,E/_),T=L.clone().lerp(I,E/_),g=_-E;for(let b=0;b<=g;b++)if(b===0&&E===_)y[E][b]=R;else y[E][b]=R.clone().lerp(T,b/g)}for(let E=0;E<_;E++)for(let R=0;R<2*(_-E)-1;R++){let T=Math.floor(R/2);if(R%2===0)O(y[E][T+1]),O(y[E+1][T]),O(y[E][T]);else O(y[E][T+1]),O(y[E+1][T+1]),O(y[E+1][T])}}function Y(q){let L=new a;for(let I=0;I<W.length;I+=3)L.x=W[I+0],L.y=W[I+1],L.z=W[I+2],L.normalize().multiplyScalar(q),W[I+0]=L.x,W[I+1]=L.y,W[I+2]=L.z}function H(){let q=new a;for(let L=0;L<W.length;L+=3){q.x=W[L+0],q.y=W[L+1],q.z=W[L+2];let I=k(q)/2/Math.PI+0.5,A=G(q)/Math.PI+0.5;$.push(I,1-A)}F(),D()}function D(){for(let q=0;q<$.length;q+=6){let L=$[q+0],I=$[q+2],A=$[q+4],_=Math.max(L,I,A),y=Math.min(L,I,A);if(_>0.9&&y<0.1){if(L<0.2)$[q+0]+=1;if(I<0.2)$[q+2]+=1;if(A<0.2)$[q+4]+=1}}}function O(q){W.push(q.x,q.y,q.z)}function N(q,L){let I=q*3;L.x=J[I+0],L.y=J[I+1],L.z=J[I+2]}function F(){let q=new a,L=new a,I=new a,A=new a,_=new r0,y=new r0,E=new r0;for(let R=0,T=0;R<W.length;R+=9,T+=6){q.set(W[R+0],W[R+1],W[R+2]),L.set(W[R+3],W[R+4],W[R+5]),I.set(W[R+6],W[R+7],W[R+8]),_.set($[T+0],$[T+1]),y.set($[T+2],$[T+3]),E.set($[T+4],$[T+5]),A.copy(q).add(L).add(I).divideScalar(3);let g=k(A);V(_,T+0,q,g),V(y,T+2,L,g),V(E,T+4,I,g)}}function V(q,L,I,A){if(A<0&&q.x===1)$[L]=q.x-1;if(I.x===0&&I.z===0)$[L]=A/2/Math.PI+0.5}function k(q){return Math.atan2(q.z,-q.x)}function G(q){return Math.atan2(-q.y,Math.sqrt(q.x*q.x+q.z*q.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B7(J.vertices,J.indices,J.radius,J.detail)}}class _7 extends B7{constructor(J=1,Q=0){let Z=(1+Math.sqrt(5))/2,K=[-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,0,0,-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,Z,0,-1,Z,0,1,-Z,0,-1,-Z,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(K,W,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new _7(J.radius,J.detail)}}class k7 extends B7{constructor(J=1,Q=0){let Z=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Z,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new k7(J.radius,J.detail)}}class oJ extends fJ{constructor(J=1,Q=1,Z=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:K};let W=J/2,$=Q/2,X=Math.floor(Z),U=Math.floor(K),Y=X+1,H=U+1,D=J/X,O=Q/U,N=[],F=[],V=[],k=[];for(let G=0;G<H;G++){let q=G*O-$;for(let L=0;L<Y;L++){let I=L*D-W;F.push(I,-q,0),V.push(0,0,1),k.push(L/X),k.push(1-G/U)}}for(let G=0;G<U;G++)for(let q=0;q<X;q++){let L=q+Y*G,I=q+Y*(G+1),A=q+1+Y*(G+1),_=q+1+Y*G;N.push(L,I,_),N.push(I,A,_)}this.setIndex(N),this.setAttribute("position",new GJ(F,3)),this.setAttribute("normal",new GJ(V,3)),this.setAttribute("uv",new GJ(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new oJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class q8 extends fJ{constructor(J=0.5,Q=1,Z=32,K=1,W=0,$=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:Z,phiSegments:K,thetaStart:W,thetaLength:$},Z=Math.max(3,Z),K=Math.max(1,K);let X=[],U=[],Y=[],H=[],D=J,O=(Q-J)/K,N=new a,F=new r0;for(let V=0;V<=K;V++){for(let k=0;k<=Z;k++){let G=W+k/Z*$;N.x=D*Math.cos(G),N.y=D*Math.sin(G),U.push(N.x,N.y,N.z),Y.push(0,0,1),F.x=(N.x/Q+1)/2,F.y=(N.y/Q+1)/2,H.push(F.x,F.y)}D+=O}for(let V=0;V<K;V++){let k=V*(Z+1);for(let G=0;G<Z;G++){let q=G+k,L=q,I=q+Z+1,A=q+Z+2,_=q+1;X.push(L,I,_),X.push(I,A,_)}}this.setIndex(X),this.setAttribute("position",new GJ(U,3)),this.setAttribute("normal",new GJ(Y,3)),this.setAttribute("uv",new GJ(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q8(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class O9 extends fJ{constructor(J=1,Q=32,Z=16,K=0,W=Math.PI*2,$=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:K,phiLength:W,thetaStart:$,thetaLength:X},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let U=Math.min($+X,Math.PI),Y=0,H=[],D=new a,O=new a,N=[],F=[],V=[],k=[];for(let G=0;G<=Z;G++){let q=[],L=G/Z,I=$+L*X,A=J*Math.cos(I),_=Math.sqrt(J*J-A*A),y=0;if(G===0&&$===0)y=0.5/Q;else if(G===Z&&U===Math.PI)y=-0.5/Q;for(let E=0;E<=Q;E++){let R=E/Q,T=K+R*W;D.x=-_*Math.cos(T),D.y=A,D.z=_*Math.sin(T),F.push(D.x,D.y,D.z),O.copy(D).normalize(),V.push(O.x,O.y,O.z),k.push(R+y,1-L),q.push(Y++)}H.push(q)}for(let G=0;G<Z;G++)for(let q=0;q<Q;q++){let L=H[G][q+1],I=H[G][q],A=H[G+1][q],_=H[G+1][q+1];if(G!==0||$>0)N.push(L,I,_);if(G!==Z-1||U<Math.PI)N.push(I,A,_)}this.setIndex(N),this.setAttribute("position",new GJ(F,3)),this.setAttribute("normal",new GJ(V,3)),this.setAttribute("uv",new GJ(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class f9 extends fJ{constructor(J=1,Q=0.4,Z=12,K=48,W=Math.PI*2,$=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:Z,tubularSegments:K,arc:W,thetaStart:$,thetaLength:X},Z=Math.floor(Z),K=Math.floor(K);let U=[],Y=[],H=[],D=[],O=new a,N=new a,F=new a;for(let V=0;V<=Z;V++){let k=$+V/Z*X;for(let G=0;G<=K;G++){let q=G/K*W;N.x=(J+Q*Math.cos(k))*Math.cos(q),N.y=(J+Q*Math.cos(k))*Math.sin(q),N.z=Q*Math.sin(k),Y.push(N.x,N.y,N.z),O.x=J*Math.cos(q),O.y=J*Math.sin(q),F.subVectors(N,O).normalize(),H.push(F.x,F.y,F.z),D.push(G/K),D.push(V/Z)}}for(let V=1;V<=Z;V++)for(let k=1;k<=K;k++){let G=(K+1)*V+k-1,q=(K+1)*(V-1)+k-1,L=(K+1)*(V-1)+k,I=(K+1)*V+k;U.push(G,q,I),U.push(q,L,I)}this.setIndex(U),this.setAttribute("position",new GJ(Y,3)),this.setAttribute("normal",new GJ(H,3)),this.setAttribute("uv",new GJ(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function F8(J){let Q={};for(let Z in J){Q[Z]={};for(let K in J[Z]){let W=J[Z][K];if(fK(W))if(W.isRenderTargetTexture)i0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][K]=null;else Q[Z][K]=W.clone();else if(Array.isArray(W))if(fK(W[0])){let $=[];for(let X=0,U=W.length;X<U;X++)$[X]=W[X].clone();Q[Z][K]=$}else Q[Z][K]=W.slice();else Q[Z][K]=W}}return Q}function dJ(J){let Q={};for(let Z=0;Z<J.length;Z++){let K=F8(J[Z]);for(let W in K)Q[W]=K[W]}return Q}function fK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function LX(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function CZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return UJ.workingColorSpace}var cW={clone:F8,merge:dJ},BX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_X=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class y9 extends v9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BX,this.fragmentShader=_X,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=F8(J.uniforms),this.uniformsGroups=LX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let $=this.uniforms[K].value;if($&&$.isTexture)Q.uniforms[K]={type:"t",value:$.toJSON(J).uuid};else if($&&$.isColor)Q.uniforms[K]={type:"c",value:$.getHex()};else if($&&$.isVector2)Q.uniforms[K]={type:"v2",value:$.toArray()};else if($&&$.isVector3)Q.uniforms[K]={type:"v3",value:$.toArray()};else if($&&$.isVector4)Q.uniforms[K]={type:"v4",value:$.toArray()};else if($&&$.isMatrix3)Q.uniforms[K]={type:"m3",value:$.toArray()};else if($&&$.isMatrix4)Q.uniforms[K]={type:"m4",value:$.toArray()};else Q.uniforms[K]={value:$}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let K in this.extensions)if(this.extensions[K]===!0)Z[K]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let K=J.uniforms[Z];switch(this.uniforms[Z]={},K.type){case"t":this.uniforms[Z].value=Q[K.value]||null;break;case"c":this.uniforms[Z].value=new c0().setHex(K.value);break;case"v2":this.uniforms[Z].value=new r0().fromArray(K.value);break;case"v3":this.uniforms[Z].value=new a().fromArray(K.value);break;case"v4":this.uniforms[Z].value=new IJ().fromArray(K.value);break;case"m3":this.uniforms[Z].value=new t0().fromArray(K.value);break;case"m4":this.uniforms[Z].value=new OJ().fromArray(K.value);break;default:this.uniforms[Z].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class wZ extends y9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class h0 extends v9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new c0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new c0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new z9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class SZ extends v9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class jZ extends v9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function j8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function W6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class E8{constructor(J,Q,Z,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,K=Q[Z],W=Q[Z-1];Z:{J:{let $;Q:{K:if(!(J<K)){for(let X=Z+2;;){if(K===void 0){if(J<W)break K;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===X)break;if(W=K,K=Q[++Z],J<K)break J}$=Q.length;break Q}if(!(J>=W)){let X=Q[1];if(J<X)Z=2,W=X;for(let U=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===U)break;if(K=W,W=Q[--Z-1],J>=W)break J}$=Z,Z=0;break Q}break Z}while(Z<$){let X=Z+$>>>1;if(J<Q[X])$=X;else Z=X+1}if(K=Q[Z],W=Q[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,K)}return this.interpolate_(Z,W,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,K=this.valueSize,W=J*K;for(let $=0;$!==K;++$)Q[$]=Z[W+$];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class vZ extends E8{constructor(J,Q,Z,K){super(J,Q,Z,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let K=this.parameterPositions,W=J-2,$=J+1,X=K[W],U=K[$];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,X=2*Q-Z;break;case 2402:W=K.length-2,X=Q+K[W]-K[W+1];break;default:W=J,X=Z}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:$=J,U=2*Z-Q;break;case 2402:$=1,U=Z+K[1]-K[0];break;default:$=J-1,U=Q}let Y=(Z-Q)*0.5,H=this.valueSize;this._weightPrev=Y/(Q-X),this._weightNext=Y/(U-Z),this._offsetPrev=W*H,this._offsetNext=$*H}interpolate_(J,Q,Z,K){let W=this.resultBuffer,$=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=this._offsetPrev,D=this._offsetNext,O=this._weightPrev,N=this._weightNext,F=(Z-Q)/(K-Q),V=F*F,k=V*F,G=-O*k+2*O*V-O*F,q=(1+O)*k+(-1.5-2*O)*V+(-0.5+O)*F+1,L=(-1-N)*k+(1.5+N)*V+0.5*F,I=N*k-N*V;for(let A=0;A!==X;++A)W[A]=G*$[H+A]+q*$[Y+A]+L*$[U+A]+I*$[D+A];return W}}class fZ extends E8{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,$=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=(Z-Q)/(K-Q),D=1-H;for(let O=0;O!==X;++O)W[O]=$[Y+O]*D+$[U+O]*H;return W}}class yZ extends E8{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class bZ extends E8{interpolate_(J,Q,Z,K){let W=this.resultBuffer,$=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=this.inTangents,D=this.outTangents;if(!H||!D){let F=(Z-Q)/(K-Q),V=1-F;for(let k=0;k!==X;++k)W[k]=$[Y+k]*V+$[U+k]*F;return W}let O=X*2,N=J-1;for(let F=0;F!==X;++F){let V=$[Y+F],k=$[U+F],G=N*O+F*2,q=D[G],L=D[G+1],I=J*O+F*2,A=H[I],_=H[I+1],y=AX(Z,Q,q,A,K);W[F]=nW(y,V,L,_,k)}return W}}function nW(J,Q,Z,K,W){let $=1-J;return $*$*$*Q+3*$*$*J*Z+3*$*J*J*K+J*J*J*W}function kX(J,Q,Z,K,W){let $=1-J;return 3*$*$*(Z-Q)+6*$*J*(K-Z)+3*J*J*(W-K)}function AX(J,Q,Z,K,W){let $=(J-Q)/(W-Q);for(let X=0;X<8;X++){let U=nW($,Q,Z,K,W)-J;if(Math.abs(U)<0.0000000001)break;let Y=kX($,Q,Z,K,W);if(Math.abs(Y)<0.0000000001)break;$=Math.max(0,Math.min(1,$-U/Y))}return $}class W9{constructor(J,Q,Z,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=j8(Q,this.TimeBufferType),this.values=j8(Z,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:j8(J.times,Array),values:j8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)Z.interpolation=K;if(W6(J.settings))Z.settings={inTangents:j8(J.settings.inTangents,Array),outTangents:j8(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new yZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new fZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new vZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new bZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(Z);return i0("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]+=J;if(W6(this.settings))yK(this.settings.inTangents,J),yK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]*=J;if(W6(this.settings))bK(this.settings.inTangents,J),bK(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,K=Z.length,W=0,$=K-1;while(W!==K&&Z[W]<J)++W;while($!==-1&&Z[$]>Q)--$;if(++$,W!==0||$!==K){if(W>=$)$=Math.max($,1),W=$-1;let X=this.getValueSize();this.times=Z.slice(W,$),this.values=this.values.slice(W*X,$*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)a0("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,K=this.values,W=Z.length;if(W===0)a0("KeyframeTrack: Track is empty.",this),J=!1;let $=null;for(let X=0;X!==W;X++){let U=Z[X];if(typeof U==="number"&&isNaN(U)){a0("KeyframeTrack: Time is not a valid number.",this,X,U),J=!1;break}if($!==null&&$>U){a0("KeyframeTrack: Out of order keys.",this,X,U,$),J=!1;break}$=U}if(K!==void 0){if(e$(K))for(let X=0,U=K.length;X!==U;++X){let Y=K[X];if(isNaN(Y)){a0("KeyframeTrack: Value is not a valid number.",this,X,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),K=this.getInterpolation()===2302,W=J.length-1,$=1;for(let X=1;X<W;++X){let U=!1,Y=J[X],H=J[X+1];if(Y!==H&&(X!==1||Y!==J[0]))if(!K){let D=X*Z,O=D-Z,N=D+Z;for(let F=0;F!==Z;++F){let V=Q[D+F];if(V!==Q[O+F]||V!==Q[N+F]){U=!0;break}}}else U=!0;if(U){if(X!==$){J[$]=J[X];let D=X*Z,O=$*Z;for(let N=0;N!==Z;++N)Q[O+N]=Q[D+N]}++$}}if(W>0){J[$]=J[W];for(let X=W*Z,U=$*Z,Y=0;Y!==Z;++Y)Q[U+Y]=Q[X+Y];++$}if($!==J.length)this.times=J.slice(0,$),this.values=Q.slice(0,$*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,W6(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function yK(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]+=Q}function bK(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]*=Q}W9.prototype.ValueTypeName="";W9.prototype.TimeBufferType=Float32Array;W9.prototype.ValueBufferType=Float32Array;W9.prototype.DefaultInterpolation=2301;class O8 extends W9{constructor(J,Q,Z){super(J,Q,Z)}}O8.prototype.ValueTypeName="bool";O8.prototype.ValueBufferType=Array;O8.prototype.DefaultInterpolation=2300;O8.prototype.InterpolantFactoryMethodLinear=void 0;O8.prototype.InterpolantFactoryMethodSmooth=void 0;class hZ extends W9{constructor(J,Q,Z,K){super(J,Q,Z,K)}}hZ.prototype.ValueTypeName="color";class xZ extends W9{constructor(J,Q,Z,K){super(J,Q,Z,K)}}xZ.prototype.ValueTypeName="number";class gZ extends E8{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,$=this.sampleValues,X=this.valueSize,U=(Z-Q)/(K-Q),Y=J*X;for(let H=Y+X;Y!==H;Y+=4)S9.slerpFlat(W,0,$,Y-X,$,Y,U);return W}}class b6 extends W9{constructor(J,Q,Z,K){super(J,Q,Z,K)}InterpolantFactoryMethodLinear(J){return new gZ(this.times,this.values,this.getValueSize(),J)}}b6.prototype.ValueTypeName="quaternion";b6.prototype.InterpolantFactoryMethodSmooth=void 0;class D8 extends W9{constructor(J,Q,Z){super(J,Q,Z)}}D8.prototype.ValueTypeName="string";D8.prototype.ValueBufferType=Array;D8.prototype.DefaultInterpolation=2300;D8.prototype.InterpolantFactoryMethodLinear=void 0;D8.prototype.InterpolantFactoryMethodSmooth=void 0;class pZ extends W9{constructor(J,Q,Z,K){super(J,Q,Z,K)}}pZ.prototype.ValueTypeName="vector";class mZ{constructor(J,Q,Z){let K=this,W=!1,$=0,X=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(H){if(X++,W===!1){if(K.onStart!==void 0)K.onStart(H,$,X)}W=!0},this.itemEnd=function(H){if($++,K.onProgress!==void 0)K.onProgress(H,$,X);if($===X){if(W=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(H){if(K.onError!==void 0)K.onError(H)},this.resolveURL=function(H){if(H=H.normalize("NFC"),U)return U(H);return H},this.setURLModifier=function(H){return U=H,this},this.addHandler=function(H,D){return Y.push(H,D),this},this.removeHandler=function(H){let D=Y.indexOf(H);if(D!==-1)Y.splice(D,2);return this},this.getHandler=function(H){for(let D=0,O=Y.length;D<O;D+=2){let N=Y[D],F=Y[D+1];if(N.global)N.lastIndex=0;if(N.test(H))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var sW=new mZ;class uZ{constructor(J){if(this.manager=J!==void 0?J:sW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(K,W){Z.load(J,K,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}uZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class A7 extends _J{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new c0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class h6 extends A7{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_J.DEFAULT_UP),this.updateMatrix(),this.groundColor=new c0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var _Q=new OJ,hK=new a,xK=new a;class x6{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new OJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new X8,this._frameExtents=new r0(1,1),this._viewportCount=1,this._viewports=[new IJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;hK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(hK),xK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(xK),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,Z,K){_Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(_Q,J.coordinateSystem,J.reversedDepth);let W=this._frameExtents,$=K?K.z/W.x:1,X=K?K.w/W.y:1,U=K?K.x/W.x:0,Y=K?K.y/W.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*$,0,0,0.5*$+U,0,0.5*X,0,0.5*X+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*$,0,0,0.5*$+U,0,0.5*X,0,0.5*X+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(_Q)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var $6=new a,X6=new S9,G9=new a;class g6 extends _J{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new OJ,this.projectionMatrix=new OJ,this.projectionMatrixInverse=new OJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose($6,X6,G9),G9.x===1&&G9.y===1&&G9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($6,X6,G9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){if(super.updateWorldMatrix(J,Q,Z),this.matrixWorld.decompose($6,X6,G9),G9.x===1&&G9.y===1&&G9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($6,X6,G9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var m9=new a,gK=new r0,pK=new r0;class iJ extends g6{constructor(J=50,Q=1,Z=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=U6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(e6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return U6*2*Math.atan(Math.tan(e6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){m9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(m9.x,m9.y).multiplyScalar(-J/m9.z),m9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(m9.x,m9.y).multiplyScalar(-J/m9.z)}getViewSize(J,Q){return this.getViewBounds(J,gK,pK),Q.subVectors(pK,gK)}setViewOffset(J,Q,Z,K,W,$){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(e6*0.5*this.fov)/this.zoom,Z=2*Q,K=this.aspect*Z,W=-0.5*K,$=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=$;W+=$.offsetX*K/U,Q-=$.offsetY*Z/Y,K*=$.width/U,Z*=$.height/Y}let X=this.filmOffset;if(X!==0)W+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+K,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class iW extends x6{constructor(){super(new iJ(90,1,0.5,500));this.isPointLightShadow=!0}}class p6 extends A7{constructor(J,Q,Z=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=K,this.shadow=new iW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class m6 extends g6{constructor(J=-1,Q=1,Z=1,K=-1,W=0.1,$=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=K,this.near=W,this.far=$,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,K,W,$){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,K=(this.top+this.bottom)/2,W=Z-J,$=Z+J,X=K+Q,U=K-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=Y*this.view.offsetX,$=W+Y*this.view.width,X-=H*this.view.offsetY,U=X-H*this.view.height}this.projectionMatrix.makeOrthographic(W,$,X,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class oW extends x6{constructor(){super(new m6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class I7 extends A7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_J.DEFAULT_UP),this.updateMatrix(),this.target=new _J,this.shadow=new oW}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var v8=-90,f8=1;class P7 extends _J{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new iJ(v8,f8,J,Q);K.layers=this.layers,this.add(K);let W=new iJ(v8,f8,J,Q);W.layers=this.layers,this.add(W);let $=new iJ(v8,f8,J,Q);$.layers=this.layers,this.add($);let X=new iJ(v8,f8,J,Q);X.layers=this.layers,this.add(X);let U=new iJ(v8,f8,J,Q);U.layers=this.layers,this.add(U);let Y=new iJ(v8,f8,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,K,W,$,X,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),$.up.set(0,0,1),$.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),$.up.set(0,0,-1),$.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,$,X,U,Y,H]=this.children,D=J.getRenderTarget(),O=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let V=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let k=!1;if(J.isWebGLRenderer===!0)k=J.state.buffers.depth.getReversed();else k=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(Z,1,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(Z,2,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget(Z,3,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget(Z,4,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),Z.texture.mipmapsAutoUpdate=V,J.setRenderTarget(Z,5,K),k&&J.autoClear===!1)J.clearDepth();J.render(Q,H),J.setRenderTarget(D,O,N),J.xr.enabled=F,Z.texture.needsPMREMUpdate=!0}}class lZ extends iJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var dZ="\\[\\]\\.:\\/",IX=new RegExp("["+dZ+"]","g"),cZ="[^"+dZ+"]",PX="[^"+dZ.replace("\\.","")+"]",zX=/((?:WC+[\/:])*)/.source.replace("WC",cZ),TX=/(WCOD+)?/.source.replace("WCOD",PX),CX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cZ),wX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cZ),SX=new RegExp("^"+zX+TX+CX+wX+"$"),jX=["material","materials","bones","map"];class aW{constructor(J,Q,Z){let K=Z||EJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,K=this._bindings[Z];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let K=this._targetGroup.nCachedObjects_,W=Z.length;K!==W;++K)Z[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class EJ{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||EJ.parseTrackName(Q),this.node=EJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new EJ(J,Q,Z);else return new EJ.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(IX,"")}static parseTrackName(J){let Q=SX.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let W=Z.nodeName.substring(K+1);if(jX.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,K),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let $=0;$<W.length;$++){let X=W[$];if(X.name===Q||X.uuid===Q)return X;let U=Z(X.children);if(U)return U}return null},K=Z(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)J[Q++]=Z[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,K=Q.propertyName,W=Q.propertyIndex;if(!J)J=EJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){i0("PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let Y=Q.objectIndex;switch(Z){case"materials":if(!J.material){a0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){a0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){a0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===Y){Y=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){a0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){a0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){a0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(Y!==void 0){if(J[Y]===void 0){a0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let $=J[K];if($===void 0){let Y=Q.nodeName;a0("PropertyBinding: Trying to update property for track: "+Y+"."+K+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(W!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){a0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){a0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}U=this.BindingType.ArrayElement,this.resolvedProperty=$,this.propertyIndex=W}else if($.fromArray!==void 0&&$.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=$;else if(Array.isArray($))U=this.BindingType.EntireArray,this.resolvedProperty=$;else this.propertyName=K;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}EJ.Composite=aW;EJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};EJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};EJ.prototype.GetterByBindingType=[EJ.prototype._getValue_direct,EJ.prototype._getValue_array,EJ.prototype._getValue_arrayElement,EJ.prototype._getValue_toArray];EJ.prototype.SetterByBindingTypeAndVersioning=[[EJ.prototype._setValue_direct,EJ.prototype._setValue_direct_setNeedsUpdate,EJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[EJ.prototype._setValue_array,EJ.prototype._setValue_array_setNeedsUpdate,EJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[EJ.prototype._setValue_arrayElement,EJ.prototype._setValue_arrayElement_setNeedsUpdate,EJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[EJ.prototype._setValue_fromArray,EJ.prototype._setValue_fromArray_setNeedsUpdate,EJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _N=new Float32Array(1);class u6{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,i0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class rW{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,K){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=Z,W[3]=K,this}}function nZ(J,Q,Z,K){let W=vX(K);switch(Z){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${Z} format.`)}function vX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window!=="undefined")if(window.__THREE__)i0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function M$(){let J=null,Q=!1,Z=null,K=null;function W($,X){K=J.requestAnimationFrame(W),Z($,X)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;K=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function($){Z=$},setContext:function($){J=$}}}function fX(J){let Q=new WeakMap;function Z(U,Y){let{array:H,usage:D}=U,O=H.byteLength,N=J.createBuffer();J.bindBuffer(Y,N),J.bufferData(Y,H,D),U.onUploadCallback();let F;if(H instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array!=="undefined"&&H instanceof Float16Array)F=J.HALF_FLOAT;else if(H instanceof Uint16Array)if(U.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)F=J.SHORT;else if(H instanceof Uint32Array)F=J.UNSIGNED_INT;else if(H instanceof Int32Array)F=J.INT;else if(H instanceof Int8Array)F=J.BYTE;else if(H instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:N,type:F,bytesPerElement:H.BYTES_PER_ELEMENT,version:U.version,size:O}}function K(U,Y,H){let{array:D,updateRanges:O}=Y;if(J.bindBuffer(H,U),O.length===0)J.bufferSubData(H,0,D);else{O.sort((F,V)=>F.start-V.start);let N=0;for(let F=1;F<O.length;F++){let V=O[N],k=O[F];if(k.start<=V.start+V.count+1)V.count=Math.max(V.count,k.start+k.count-V.start);else++N,O[N]=k}O.length=N+1;for(let F=0,V=O.length;F<V;F++){let k=O[F];J.bufferSubData(H,k.start*D.BYTES_PER_ELEMENT,D,k.start,k.count)}Y.clearUpdateRanges()}Y.onUploadCallback()}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function $(U){if(U.isInterleavedBufferAttribute)U=U.data;let Y=Q.get(U);if(Y)J.deleteBuffer(Y.buffer),Q.delete(U)}function X(U,Y){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let D=Q.get(U);if(!D||D.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let H=Q.get(U);if(H===void 0)Q.set(U,Z(U,Y));else if(H.version<U.version){if(H.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(H.buffer,U,Y),H.version=U.version}}return{get:W,remove:$,update:X}}var yX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bX=`#ifdef USE_ALPHAHASH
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
#endif`,hX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mX=`#ifdef USE_AOMAP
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
#endif`,uX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lX=`#ifdef USE_BATCHING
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
#endif`,dX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iX=`#ifdef USE_IRIDESCENCE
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
#endif`,oX=`#ifdef USE_BUMPMAP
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
#endif`,aX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ZU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,KU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WU=`#define PI 3.141592653589793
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
} // validated`,$U=`vec3 transformedNormal = objectNormal;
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
#endif`,XU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NU="gl_FragColor = linearToOutputTexel( gl_FragColor );",GU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qU=`#ifdef USE_ENVMAP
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
#endif`,FU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,EU=`#ifdef USE_ENVMAP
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
#endif`,OU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DU=`#ifdef USE_ENVMAP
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
#endif`,RU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BU=`#ifdef USE_GRADIENTMAP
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
}`,_U=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PU=`#ifdef USE_ENVMAP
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
#endif`,zU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SU=`PhysicalMaterial material;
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
#endif`,jU=`uniform sampler2D dfgLUT;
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
}`,vU=`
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
#endif`,fU=`#if defined( RE_IndirectDiffuse )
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
#endif`,yU=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bU=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dU=`#if defined( USE_POINTS_UV )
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
#endif`,cU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iU=`#if defined( USE_MORPHCOLORS )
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
#endif`,oU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aU=`#ifdef USE_MORPHTARGETS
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
#endif`,rU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KY=`#ifdef USE_NORMALMAP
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
#endif`,WY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$Y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MY=`float getShadowMask() {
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
}`,LY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BY=`#ifdef USE_SKINNING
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
#endif`,_Y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kY=`#ifdef USE_SKINNING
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
#endif`,AY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TY=`#ifdef USE_TRANSMISSION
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
#endif`,CY=`#ifdef USE_TRANSMISSION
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
#endif`,wY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yY=`uniform sampler2D t2D;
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
}`,bY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hY=`uniform float backgroundBlurriness;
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
}`,xY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pY=`#include <common>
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
}`,mY=`#if DEPTH_PACKING == 3200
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
}`,uY=`#define DISTANCE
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
}`,lY=`#define DISTANCE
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
}`,dY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nY=`uniform float scale;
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
}`,sY=`uniform vec3 diffuse;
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
}`,iY=`#include <common>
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
}`,oY=`uniform vec3 diffuse;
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
}`,aY=`#define LAMBERT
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
}`,rY=`#define LAMBERT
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
}`,tY=`#define MATCAP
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
}`,eY=`#define MATCAP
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
}`,JH=`#define NORMAL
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
}`,QH=`#define NORMAL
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
}`,ZH=`#define PHONG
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
}`,KH=`#define PHONG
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
}`,WH=`#define STANDARD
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
}`,$H=`#define STANDARD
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
}`,XH=`#define TOON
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
}`,UH=`#define TOON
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
}`,YH=`uniform float size;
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
}`,HH=`uniform vec3 diffuse;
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
}`,NH=`#include <common>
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
}`,GH=`uniform vec3 color;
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
}`,qH=`uniform float rotation;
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
}`,FH=`uniform vec3 diffuse;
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
}`,QJ={alphahash_fragment:yX,alphahash_pars_fragment:bX,alphamap_fragment:hX,alphamap_pars_fragment:xX,alphatest_fragment:gX,alphatest_pars_fragment:pX,aomap_fragment:mX,aomap_pars_fragment:uX,batching_pars_vertex:lX,batching_vertex:dX,begin_vertex:cX,beginnormal_vertex:nX,bsdfs:sX,iridescence_fragment:iX,bumpmap_pars_fragment:oX,clipping_planes_fragment:aX,clipping_planes_pars_fragment:rX,clipping_planes_pars_vertex:tX,clipping_planes_vertex:eX,color_fragment:JU,color_pars_fragment:QU,color_pars_vertex:ZU,color_vertex:KU,common:WU,defaultnormal_vertex:$U,displacementmap_pars_vertex:XU,displacementmap_vertex:UU,emissivemap_fragment:YU,emissivemap_pars_fragment:HU,colorspace_fragment:NU,colorspace_pars_fragment:GU,envmap_fragment:qU,envmap_common_pars_fragment:FU,envmap_pars_fragment:EU,envmap_pars_vertex:OU,envmap_physical_pars_fragment:PU,envmap_vertex:DU,fog_vertex:RU,fog_pars_vertex:VU,fog_fragment:MU,fog_pars_fragment:LU,gradientmap_pars_fragment:BU,lightmap_pars_fragment:_U,lights_lambert_fragment:kU,lights_lambert_pars_fragment:AU,lights_pars_begin:IU,lights_toon_fragment:zU,lights_toon_pars_fragment:TU,lights_phong_fragment:CU,lights_phong_pars_fragment:wU,lights_physical_fragment:SU,lights_physical_pars_fragment:jU,lights_fragment_begin:vU,lights_fragment_maps:fU,lights_fragment_end:yU,lightprobes_pars_fragment:bU,logdepthbuf_fragment:hU,logdepthbuf_pars_fragment:xU,logdepthbuf_pars_vertex:gU,logdepthbuf_vertex:pU,map_fragment:mU,map_pars_fragment:uU,map_particle_fragment:lU,map_particle_pars_fragment:dU,metalnessmap_fragment:cU,metalnessmap_pars_fragment:nU,morphinstance_vertex:sU,morphcolor_vertex:iU,morphnormal_vertex:oU,morphtarget_pars_vertex:aU,morphtarget_vertex:rU,normal_fragment_begin:tU,normal_fragment_maps:eU,normal_pars_fragment:JY,normal_pars_vertex:QY,normal_vertex:ZY,normalmap_pars_fragment:KY,clearcoat_normal_fragment_begin:WY,clearcoat_normal_fragment_maps:$Y,clearcoat_pars_fragment:XY,iridescence_pars_fragment:UY,opaque_fragment:YY,packing:HY,premultiplied_alpha_fragment:NY,project_vertex:GY,dithering_fragment:qY,dithering_pars_fragment:FY,roughnessmap_fragment:EY,roughnessmap_pars_fragment:OY,shadowmap_pars_fragment:DY,shadowmap_pars_vertex:RY,shadowmap_vertex:VY,shadowmask_pars_fragment:MY,skinbase_vertex:LY,skinning_pars_vertex:BY,skinning_vertex:_Y,skinnormal_vertex:kY,specularmap_fragment:AY,specularmap_pars_fragment:IY,tonemapping_fragment:PY,tonemapping_pars_fragment:zY,transmission_fragment:TY,transmission_pars_fragment:CY,uv_pars_fragment:wY,uv_pars_vertex:SY,uv_vertex:jY,worldpos_vertex:vY,background_vert:fY,background_frag:yY,backgroundCube_vert:bY,backgroundCube_frag:hY,cube_vert:xY,cube_frag:gY,depth_vert:pY,depth_frag:mY,distance_vert:uY,distance_frag:lY,equirect_vert:dY,equirect_frag:cY,linedashed_vert:nY,linedashed_frag:sY,meshbasic_vert:iY,meshbasic_frag:oY,meshlambert_vert:aY,meshlambert_frag:rY,meshmatcap_vert:tY,meshmatcap_frag:eY,meshnormal_vert:JH,meshnormal_frag:QH,meshphong_vert:ZH,meshphong_frag:KH,meshphysical_vert:WH,meshphysical_frag:$H,meshtoon_vert:XH,meshtoon_frag:UH,points_vert:YH,points_frag:HH,shadow_vert:NH,shadow_frag:GH,sprite_vert:qH,sprite_frag:FH},j0={common:{diffuse:{value:new c0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new t0}},envmap:{envMap:{value:null},envMapRotation:{value:new t0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new t0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new t0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new t0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new t0},normalScale:{value:new r0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new t0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new t0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new t0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new t0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new c0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new c0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0},uvTransform:{value:new t0}},sprite:{diffuse:{value:new c0(16777215)},opacity:{value:1},center:{value:new r0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}}},R9={basic:{uniforms:dJ([j0.common,j0.specularmap,j0.envmap,j0.aomap,j0.lightmap,j0.fog]),vertexShader:QJ.meshbasic_vert,fragmentShader:QJ.meshbasic_frag},lambert:{uniforms:dJ([j0.common,j0.specularmap,j0.envmap,j0.aomap,j0.lightmap,j0.emissivemap,j0.bumpmap,j0.normalmap,j0.displacementmap,j0.fog,j0.lights,{emissive:{value:new c0(0)},envMapIntensity:{value:1}}]),vertexShader:QJ.meshlambert_vert,fragmentShader:QJ.meshlambert_frag},phong:{uniforms:dJ([j0.common,j0.specularmap,j0.envmap,j0.aomap,j0.lightmap,j0.emissivemap,j0.bumpmap,j0.normalmap,j0.displacementmap,j0.fog,j0.lights,{emissive:{value:new c0(0)},specular:{value:new c0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphong_vert,fragmentShader:QJ.meshphong_frag},standard:{uniforms:dJ([j0.common,j0.envmap,j0.aomap,j0.lightmap,j0.emissivemap,j0.bumpmap,j0.normalmap,j0.displacementmap,j0.roughnessmap,j0.metalnessmap,j0.fog,j0.lights,{emissive:{value:new c0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag},toon:{uniforms:dJ([j0.common,j0.aomap,j0.lightmap,j0.emissivemap,j0.bumpmap,j0.normalmap,j0.displacementmap,j0.gradientmap,j0.fog,j0.lights,{emissive:{value:new c0(0)}}]),vertexShader:QJ.meshtoon_vert,fragmentShader:QJ.meshtoon_frag},matcap:{uniforms:dJ([j0.common,j0.bumpmap,j0.normalmap,j0.displacementmap,j0.fog,{matcap:{value:null}}]),vertexShader:QJ.meshmatcap_vert,fragmentShader:QJ.meshmatcap_frag},points:{uniforms:dJ([j0.points,j0.fog]),vertexShader:QJ.points_vert,fragmentShader:QJ.points_frag},dashed:{uniforms:dJ([j0.common,j0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:QJ.linedashed_vert,fragmentShader:QJ.linedashed_frag},depth:{uniforms:dJ([j0.common,j0.displacementmap]),vertexShader:QJ.depth_vert,fragmentShader:QJ.depth_frag},normal:{uniforms:dJ([j0.common,j0.bumpmap,j0.normalmap,j0.displacementmap,{opacity:{value:1}}]),vertexShader:QJ.meshnormal_vert,fragmentShader:QJ.meshnormal_frag},sprite:{uniforms:dJ([j0.sprite,j0.fog]),vertexShader:QJ.sprite_vert,fragmentShader:QJ.sprite_frag},background:{uniforms:{uvTransform:{value:new t0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:QJ.background_vert,fragmentShader:QJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new t0}},vertexShader:QJ.backgroundCube_vert,fragmentShader:QJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:QJ.cube_vert,fragmentShader:QJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:QJ.equirect_vert,fragmentShader:QJ.equirect_frag},distance:{uniforms:dJ([j0.common,j0.displacementmap,{referencePosition:{value:new a},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:QJ.distance_vert,fragmentShader:QJ.distance_frag},shadow:{uniforms:dJ([j0.lights,j0.fog,{color:{value:new c0(0)},opacity:{value:1}}]),vertexShader:QJ.shadow_vert,fragmentShader:QJ.shadow_frag}};R9.physical={uniforms:dJ([R9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new t0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new t0},clearcoatNormalScale:{value:new r0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new t0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new t0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new t0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new t0},sheen:{value:0},sheenColor:{value:new c0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new t0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new t0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new t0},transmissionSamplerSize:{value:new r0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new t0},attenuationDistance:{value:0},attenuationColor:{value:new c0(0)},specularColor:{value:new c0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new t0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new t0},anisotropyVector:{value:new r0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new t0}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag};var l6={r:0,b:0,g:0},EH=new OJ,L$=new t0;L$.set(-1,0,0,0,1,0,0,0,1);function OH(J,Q,Z,K,W,$){let X=new c0(0),U=W===!0?0:1,Y,H,D=null,O=0,N=null;function F(L){let I=L.isScene===!0?L.background:null;if(I&&I.isTexture){let A=L.backgroundBlurriness>0;I=Q.get(I,A)}return I}function V(L){let I=!1,A=F(L);if(A===null)G(X,U);else if(A&&A.isColor)G(A,1),I=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")Z.buffers.color.setClear(0,0,0,1,$);else if(_==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,$);if(J.autoClear||I)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function k(L,I){let A=F(I);if(A&&A.isCubeTexture){if(H===void 0)H=new t(new M0(1,1,1),new y9({name:"BackgroundCubeMaterial",uniforms:F8(R9.backgroundCube.uniforms),vertexShader:R9.backgroundCube.vertexShader,fragmentShader:R9.backgroundCube.fragmentShader,side:aJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(_,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(H);if(H.material.uniforms.envMap.value=A,H.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(EH.makeRotationFromEuler(I.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1)H.material.uniforms.backgroundRotation.value.premultiply(L$);if(H.material.toneMapped=UJ.getTransfer(A.colorSpace)!==MJ,D!==A||O!==A.version||N!==J.toneMapping)H.material.needsUpdate=!0,D=A,O=A.version,N=J.toneMapping;H.layers.enableAll(),L.unshift(H,H.geometry,H.material,0,0,null)}else if(A&&A.isTexture){if(Y===void 0)Y=new t(new oJ(2,2),new y9({name:"BackgroundMaterial",uniforms:F8(R9.background.uniforms),vertexShader:R9.background.vertexShader,fragmentShader:R9.background.fragmentShader,side:x8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(Y);if(Y.material.uniforms.t2D.value=A,Y.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,Y.material.toneMapped=UJ.getTransfer(A.colorSpace)!==MJ,A.matrixAutoUpdate===!0)A.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(A.matrix),D!==A||O!==A.version||N!==J.toneMapping)Y.material.needsUpdate=!0,D=A,O=A.version,N=J.toneMapping;Y.layers.enableAll(),L.unshift(Y,Y.geometry,Y.material,0,0,null)}}function G(L,I){L.getRGB(l6,CZ(J)),Z.buffers.color.setClear(l6.r,l6.g,l6.b,I,$)}function q(){if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0}return{getClearColor:function(){return X},setClearColor:function(L,I=1){X.set(L),U=I,G(X,U)},getClearAlpha:function(){return U},setClearAlpha:function(L){U=L,G(X,U)},render:V,addToRenderList:k,dispose:q}}function DH(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},W=N(null),$=W,X=!1;function U(b,h,X0,P,v){let n=!1,x=O(b,P,X0,h);if($!==x)$=x,H($.object);if(n=F(b,P,X0,v),n)V(b,P,X0,v);if(v!==null)Q.update(v,J.ELEMENT_ARRAY_BUFFER);if(n||X){if(X=!1,A(b,h,X0,P),v!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(v).buffer)}}function Y(){return J.createVertexArray()}function H(b){return J.bindVertexArray(b)}function D(b){return J.deleteVertexArray(b)}function O(b,h,X0,P){let v=P.wireframe===!0,n=K[h.id];if(n===void 0)n={},K[h.id]=n;let x=b.isInstancedMesh===!0?b.id:0,s=n[x];if(s===void 0)s={},n[x]=s;let S=s[X0.id];if(S===void 0)S={},s[X0.id]=S;let Q0=S[v];if(Q0===void 0)Q0=N(Y()),S[v]=Q0;return Q0}function N(b){let h=[],X0=[],P=[];for(let v=0;v<Z;v++)h[v]=0,X0[v]=0,P[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:X0,attributeDivisors:P,object:b,attributes:{},index:null}}function F(b,h,X0,P){let v=$.attributes,n=h.attributes,x=0,s=X0.getAttributes();for(let S in s)if(s[S].location>=0){let Z0=v[S],C=n[S];if(C===void 0){if(S==="instanceMatrix"&&b.instanceMatrix)C=b.instanceMatrix;if(S==="instanceColor"&&b.instanceColor)C=b.instanceColor}if(Z0===void 0)return!0;if(Z0.attribute!==C)return!0;if(C&&Z0.data!==C.data)return!0;x++}if($.attributesNum!==x)return!0;if($.index!==P)return!0;return!1}function V(b,h,X0,P){let v={},n=h.attributes,x=0,s=X0.getAttributes();for(let S in s)if(s[S].location>=0){let Z0=n[S];if(Z0===void 0){if(S==="instanceMatrix"&&b.instanceMatrix)Z0=b.instanceMatrix;if(S==="instanceColor"&&b.instanceColor)Z0=b.instanceColor}let C={};if(C.attribute=Z0,Z0&&Z0.data)C.data=Z0.data;v[S]=C,x++}$.attributes=v,$.attributesNum=x,$.index=P}function k(){let b=$.newAttributes;for(let h=0,X0=b.length;h<X0;h++)b[h]=0}function G(b){q(b,0)}function q(b,h){let{newAttributes:X0,enabledAttributes:P,attributeDivisors:v}=$;if(X0[b]=1,P[b]===0)J.enableVertexAttribArray(b),P[b]=1;if(v[b]!==h)J.vertexAttribDivisor(b,h),v[b]=h}function L(){let{newAttributes:b,enabledAttributes:h}=$;for(let X0=0,P=h.length;X0<P;X0++)if(h[X0]!==b[X0])J.disableVertexAttribArray(X0),h[X0]=0}function I(b,h,X0,P,v,n,x){if(x===!0)J.vertexAttribIPointer(b,h,X0,v,n);else J.vertexAttribPointer(b,h,X0,P,v,n)}function A(b,h,X0,P){k();let v=P.attributes,n=X0.getAttributes(),x=h.defaultAttributeValues;for(let s in n){let S=n[s];if(S.location>=0){let Q0=v[s];if(Q0===void 0){if(s==="instanceMatrix"&&b.instanceMatrix)Q0=b.instanceMatrix;if(s==="instanceColor"&&b.instanceColor)Q0=b.instanceColor}if(Q0!==void 0){let{normalized:Z0,itemSize:C}=Q0,z=Q.get(Q0);if(z===void 0)continue;let{buffer:c,type:f,bytesPerElement:i}=z,K0=f===J.INT||f===J.UNSIGNED_INT||Q0.gpuType===fQ;if(Q0.isInterleavedBufferAttribute){let o=Q0.data,Y0=o.isInterleavedBuffer===!0?o.stride:o.itemSize,E0=Q0.offset;if(o.isInstancedInterleavedBuffer||o.isInstancedBufferAttribute){for(let F0=0;F0<S.locationSize;F0++)q(S.location+F0,o.meshPerAttribute);if(b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=o.meshPerAttribute*o.count}else for(let F0=0;F0<S.locationSize;F0++)G(S.location+F0);J.bindBuffer(J.ARRAY_BUFFER,c);for(let F0=0;F0<S.locationSize;F0++)I(S.location+F0,C/S.locationSize,f,Z0,Y0*i,(E0+C/S.locationSize*F0)*i,K0)}else{if(Q0.isInstancedBufferAttribute){for(let o=0;o<S.locationSize;o++)q(S.location+o,Q0.meshPerAttribute);if(b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let o=0;o<S.locationSize;o++)G(S.location+o);J.bindBuffer(J.ARRAY_BUFFER,c);for(let o=0;o<S.locationSize;o++)I(S.location+o,C/S.locationSize,f,Z0,C*i,C/S.locationSize*o*i,K0)}}else if(x!==void 0){let Z0=x[s];if(Z0!==void 0)switch(Z0.length){case 2:J.vertexAttrib2fv(S.location,Z0);break;case 3:J.vertexAttrib3fv(S.location,Z0);break;case 4:J.vertexAttrib4fv(S.location,Z0);break;default:J.vertexAttrib1fv(S.location,Z0)}}}}L()}function _(){T();for(let b in K){let h=K[b];for(let X0 in h){let P=h[X0];for(let v in P){let n=P[v];for(let x in n)D(n[x].object),delete n[x];delete P[v]}}delete K[b]}}function y(b){if(K[b.id]===void 0)return;let h=K[b.id];for(let X0 in h){let P=h[X0];for(let v in P){let n=P[v];for(let x in n)D(n[x].object),delete n[x];delete P[v]}}delete K[b.id]}function E(b){for(let h in K){let X0=K[h];for(let P in X0){let v=X0[P];if(v[b.id]===void 0)continue;let n=v[b.id];for(let x in n)D(n[x].object),delete n[x];delete v[b.id]}}}function R(b){for(let h in K){let X0=K[h],P=b.isInstancedMesh===!0?b.id:0,v=X0[P];if(v===void 0)continue;for(let n in v){let x=v[n];for(let s in x)D(x[s].object),delete x[s];delete v[n]}if(delete X0[P],Object.keys(X0).length===0)delete K[h]}}function T(){if(g(),X=!0,$===W)return;$=W,H($.object)}function g(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:U,reset:T,resetDefaultState:g,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:k,enableAttribute:G,disableUnusedAttributes:L}}function RH(J,Q,Z){let K;function W(Y){K=Y}function $(Y,H){J.drawArrays(K,Y,H),Z.update(H,K,1)}function X(Y,H,D){if(D===0)return;J.drawArraysInstanced(K,Y,H,D),Z.update(H,K,D)}function U(Y,H,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,Y,0,H,0,D);let N=0;for(let F=0;F<D;F++)N+=H[F];Z.update(N,K,1)}this.setMode=W,this.render=$,this.renderInstances=X,this.renderMultiDraw=U}function VH(J,Q,Z,K){let W;function $(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let E=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function X(E){if(E!==C9&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(E){let R=E===E9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(E!==N9&&E!==T9&&!R&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(E){if(E==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Z.precision!==void 0?Z.precision:"highp",D=Y(H);if(D!==H)i0("WebGLRenderer:",H,"not supported, using",D,"instead."),H=D;let O=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=Z.logarithmicDepthBuffer===!0&&O===!1;if(Z.reversedDepthBuffer===!0&&O===!1)i0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&O===!0)i0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),A=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),y=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:$,getMaxPrecision:Y,textureFormatReadable:X,textureTypeReadable:U,precision:H,logarithmicDepthBuffer:N,reversedDepthBuffer:O,maxTextures:F,maxVertexTextures:V,maxTextureSize:k,maxCubemapSize:G,maxAttributes:q,maxVertexUniforms:L,maxVaryings:I,maxFragmentUniforms:A,maxSamples:_,samples:y}}function MH(J){let Q=this,Z=null,K=0,W=!1,$=!1,X=new q9,U=new t0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(O,N){let F=O.length!==0||N||K!==0||W;return W=N,K=O.length,F},this.beginShadows=function(){$=!0,D(null)},this.endShadows=function(){$=!1},this.setGlobalState=function(O,N){Z=D(O,N,0)},this.setState=function(O,N,F){let{clippingPlanes:V,clipIntersection:k,clipShadows:G}=O,q=J.get(O);if(!W||V===null||V.length===0||$&&!G)if($)D(null);else H();else{let L=$?0:K,I=L*4,A=q.clippingState||null;Y.value=A,A=D(V,N,I,F);for(let _=0;_!==I;++_)A[_]=Z[_];q.clippingState=A,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=L}};function H(){if(Y.value!==Z)Y.value=Z,Y.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function D(O,N,F,V){let k=O!==null?O.length:0,G=null;if(k!==0){if(G=Y.value,V!==!0||G===null){let q=F+k*4,L=N.matrixWorldInverse;if(U.getNormalMatrix(L),G===null||G.length<q)G=new Float32Array(q);for(let I=0,A=F;I!==k;++I,A+=4)X.copy(O[I]).applyMatrix4(L,U),X.normal.toArray(G,A),G[A+3]=X.constant}Y.value=G,Y.needsUpdate=!0}return Q.numPlanes=k,Q.numIntersection=0,G}}class n6 extends K9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},K=[Z,Z,Z,Z,Z,Z];this.texture=new v6(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new M0(5,5,5),W=new y9({name:"CubemapFromEquirect",uniforms:F8(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:aJ,blending:U8});W.uniforms.tEquirect.value=Q;let $=new t(K,W),X=Q.minFilter;if(Q.minFilter===l9)Q.minFilter=Z9;return new P7(1,10,this).update(J,$),Q.minFilter=X,$.geometry.dispose(),$.material.dispose(),this}clear(J,Q=!0,Z=!0,K=!0){let W=J.getRenderTarget();for(let $=0;$<6;$++)J.setRenderTarget(this,$),J.clear(Q,Z,K);J.setRenderTarget(W)}}var tW=256,LH=3,BH=20,B$=256,_$=16,_H=3,kH=new a,AH=new c0;class c6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new P7(1,10,null),this._boxMesh=new t(new M0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,K=100,W={}){let{size:$=256,position:X=kH}=W,U=this._renderer;this._setSize($);let Y=this._allocateTarget(),H=this._getSourceTarget(!0);if(Q>0)H.texture.mipmapsAutoUpdate=!1;let{autoClear:D,autoClearColor:O,autoClearDepth:N,autoClearStencil:F}=U,V=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,V===null)J.background=U.getClearColor(AH);let k=new P7(Z,K,H);if(k.position.copy(X),k.update(U,J),U.autoClear=D,U.autoClearColor=O,U.autoClearDepth=N,U.autoClearStencil=F,J.background=V,Q>0)H.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Q$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=J$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(tW,pW(J))}_fromTexture(J,Q){if(J.mapping===G7||J.mapping===p8)this._setSize(J.image.length===0?tW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=eW(J,!1,!1),Z=Math.log2(J)-LH;for(let K=0;K<=Z;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=eW(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,Z){let K=this._boxMesh,W=this._cubeCamera;K.material=Z,W.renderTarget=J,W.activeMipmapLevel=Q;let $=J.width>>Q;J.viewport.set(0,0,$,$),W.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===G7||J.mapping===p8){if(this._cubemapMaterial===null)this._cubemapMaterial=Q$();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=J$();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=IH(),this._integrationMaterial=PH();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/_$);for(let $=0;$<=Z;$++){let X=c6.lodToRoughness($,Z);if($>Z-_H)W.roughness.value=X,this._renderCube(J,$,this._integrationMaterial);else{let U=X>0?Math.log2(Q)+0.5*Math.log2(6/(B$*Math.pow(X,4)))+0.5:0;K.roughness.value=X,K.lodBias.value=U,this._renderCube(J,$,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=zH();let Z=this._blurMaterial,K=Z.uniforms,W=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=W.texture,this._renderCube(J,0,Z),K.envMap.value=J.texture,this._renderCube(W,0,Z)}}function eW(J,Q,Z){return new n6(J,{minFilter:l9,generateMipmaps:Q,type:E9,colorSpace:RZ,depthBuffer:Z})}function w7(J,Q,Z){return new y9({name:J,uniforms:Q,vertexShader:QJ.cube_vert,fragmentShader:Z,side:aJ,blending:U8,depthTest:!1,depthWrite:!1})}function IH(){return w7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B$}u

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
	`)}function PH(){return w7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_$}},`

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
	`)}function zH(){return w7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BH}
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
	`)}function J$(){return w7("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Q$(){return w7("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TH(J){let Q=new WeakMap,Z=new WeakMap,K=null;function W(N,F=!1){if(N===null||N===void 0)return null;if(F)return X(N);return $(N)}function $(N){if(N&&N.isTexture){let F=N.mapping;if(F===G6||F===q6)if(Q.has(N)){let V=Q.get(N).texture;return U(V,N.mapping)}else{let V=N.image;if(V&&V.height>0){let k=new n6(V.height);return k.fromEquirectangularTexture(J,N),Q.set(N,k),N.addEventListener("dispose",H),U(k.texture,N.mapping)}else return null}}return N}function X(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let F=N.mapping,V=F===G6||F===q6,k=F===G7||F===p8;if(V||k){let G=Z.get(N),q=G!==void 0?G.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==q){if(K===null)K=new c6(J);return G=V?K.fromEquirectangular(N,G):K.fromCubemap(N,G),G.texture.pmremVersion=N.pmremVersion,Z.set(N,G),G.texture}else if(G!==void 0)return G.texture;else{let L=N.image;if(V&&L&&L.height>0||k&&L&&Y(L)){if(K===null)K=new c6(J);return G=V?K.fromEquirectangular(N):K.fromCubemap(N),G.texture.pmremVersion=N.pmremVersion,Z.set(N,G),N.addEventListener("dispose",D),G.texture}else return null}}}return N}function U(N,F){if(F===G6)N.mapping=G7;else if(F===q6)N.mapping=p8;return N}function Y(N){let F=0,V=6;for(let k=0;k<V;k++)if(N[k]!==void 0)F++;return F===V}function H(N){let F=N.target;F.removeEventListener("dispose",H);let V=Q.get(F);if(V!==void 0)Q.delete(F),V.dispose()}function D(N){let F=N.target;F.removeEventListener("dispose",D);let V=Z.get(F);if(V!==void 0)Z.delete(F),V.dispose()}function O(){if(Q=new WeakMap,Z=new WeakMap,K!==null)K.dispose(),K=null}return{get:W,dispose:O}}function CH(J){let Q={};function Z(K){if(Q[K]!==void 0)return Q[K];let W=J.getExtension(K);return Q[K]=W,W}return{has:function(K){return Z(K)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(K){let W=Z(K);if(W===null)W7("WebGLRenderer: "+K+" extension not supported.");return W}}}function wH(J,Q,Z,K){let W={},$=new WeakMap,X=new FinalizationRegistry((V)=>delete W[V]);function U(V){Y(V.target)}function Y(V){if(V.index!==null)Q.remove(V.index);for(let G in V.attributes)Q.remove(V.attributes[G]);V.removeEventListener("dispose",U),delete W[V.id],X.unregister(V);let k=$.get(V);if(k)Q.remove(k),$.delete(V);if(K.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Z.memory.geometries--}function H(V,k){if(W[k.id]!==void 0)return k;return k.addEventListener("dispose",U),W[k.id]=new WeakRef(k),X.register(k,k.id,k),Z.memory.geometries++,k}function D(V){let k=V.attributes;for(let G in k)Q.update(k[G],J.ARRAY_BUFFER)}function O(V){let k=V.index,G=V.attributes.position,q=0;if(G===void 0)return;let L=k!==null?k.array.length:G.array.length/3-1,A=new(G.count>=65535?z6:P6)(Math.ceil(L/3)*6,1),_=A.array;if(k!==null){let E=k.array;q=k.version;for(let R=0,T=0;R<L;R+=3){let g=E[R+0],b=E[R+1],h=E[R+2];_[T++]=g,_[T++]=b,_[T++]=b,_[T++]=h,_[T++]=h,_[T++]=g}}else{q=G.version;for(let E=0,R=0;E<L;E+=3){let T=E+0,g=E+1,b=E+2;_[R++]=T,_[R++]=g,_[R++]=g,_[R++]=b,_[R++]=b,_[R++]=T}}A.version=q;let y=$.get(V);if(y)Q.remove(y);$.set(V,A)}function N(V){let k=$.get(V);if(k){let G=V.index;if(G!==null){if(k.version<G.version)O(V)}}else O(V);return $.get(V)}function F(){for(let V in W){let k=W[V].deref();if(k!==void 0)Y(k)}}return{get:H,update:D,getWireframeAttribute:N,dispose:F}}function SH(J,Q,Z){let K;function W(O){K=O}let $,X;function U(O){$=O.type,X=O.bytesPerElement}function Y(O,N){J.drawElements(K,N,$,O*X),Z.update(N,K,1)}function H(O,N,F){if(F===0)return;J.drawElementsInstanced(K,N,$,O*X,F),Z.update(N,K,F)}function D(O,N,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,N,0,$,O,0,F);let k=0;for(let G=0;G<F;G++)k+=N[G];Z.update(k,K,1)}this.setMode=W,this.setIndex=U,this.render=Y,this.renderInstances=H,this.renderMultiDraw=D}function jH(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function K($,X,U){switch(Z.calls++,X){case J.TRIANGLES:Z.triangles+=U*($/3);break;case J.LINES:Z.lines+=U*($/2);break;case J.LINE_STRIP:Z.lines+=U*($-1);break;case J.LINE_LOOP:Z.lines+=U*$;break;case J.POINTS:Z.points+=U*$;break;default:a0("WebGLInfo: Unknown draw mode:",X);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:W,update:K}}function vH(J,Q,Z){let K=new WeakMap,W=new IJ;function $(X,U,Y){let H=X.morphTargetInfluences,D=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,O=D!==void 0?D.length:0,N=K.get(U);if(N===void 0||N.count!==O){let T=function(){E.dispose(),K.delete(U),U.removeEventListener("dispose",T)};if(N!==void 0)N.texture.dispose();let F=U.morphAttributes.position!==void 0,V=U.morphAttributes.normal!==void 0,k=U.morphAttributes.color!==void 0,G=U.morphAttributes.position||[],q=U.morphAttributes.normal||[],L=U.morphAttributes.color||[],I=0;if(F===!0)I=1;if(V===!0)I=2;if(k===!0)I=3;let A=U.attributes.position.count*I,_=1;if(A>Q.maxTextureSize)_=Math.ceil(A/Q.maxTextureSize),A=Q.maxTextureSize;let y=new Float32Array(A*_*4*O),E=new k6(y,A,_,O);E.type=T9,E.needsUpdate=!0;let R=I*4;for(let g=0;g<O;g++){let b=G[g],h=q[g],X0=L[g],P=A*_*4*g;for(let v=0;v<b.count;v++){let n=v*R;if(F===!0)W.fromBufferAttribute(b,v),y[P+n+0]=W.x,y[P+n+1]=W.y,y[P+n+2]=W.z,y[P+n+3]=0;if(V===!0)W.fromBufferAttribute(h,v),y[P+n+4]=W.x,y[P+n+5]=W.y,y[P+n+6]=W.z,y[P+n+7]=0;if(k===!0)W.fromBufferAttribute(X0,v),y[P+n+8]=W.x,y[P+n+9]=W.y,y[P+n+10]=W.z,y[P+n+11]=X0.itemSize===4?W.w:1}}N={count:O,texture:E,size:new r0(A,_)},K.set(U,N),U.addEventListener("dispose",T)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",X.morphTexture,Z);else{let F=0;for(let k=0;k<H.length;k++)F+=H[k];let V=U.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",V),Y.getUniforms().setValue(J,"morphTargetInfluences",H)}Y.getUniforms().setValue(J,"morphTargetsTexture",N.texture,Z),Y.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:$}}function fH(J,Q,Z,K,W){let $=new WeakMap;function X(H){let D=W.render.frame,O=H.geometry,N=Q.get(H,O);if($.get(N)!==D)Q.update(N),$.set(N,D);if(H.isInstancedMesh){if(H.hasEventListener("dispose",Y)===!1)H.addEventListener("dispose",Y);if($.get(H)!==D){if(Z.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Z.update(H.instanceColor,J.ARRAY_BUFFER);$.set(H,D)}}if(H.isSkinnedMesh){let F=H.skeleton;if($.get(F)!==D)F.update(),$.set(F,D)}return N}function U(){$=new WeakMap}function Y(H){let D=H.target;if(D.removeEventListener("dispose",Y),K.releaseStatesOfObject(D),Z.remove(D.instanceMatrix),D.instanceColor!==null)Z.remove(D.instanceColor)}return{update:X,dispose:U}}var yH={[TQ]:"LINEAR_TONE_MAPPING",[CQ]:"REINHARD_TONE_MAPPING",[wQ]:"CINEON_TONE_MAPPING",[N7]:"ACES_FILMIC_TONE_MAPPING",[jQ]:"AGX_TONE_MAPPING",[vQ]:"NEUTRAL_TONE_MAPPING",[SQ]:"CUSTOM_TONE_MAPPING"};function bH(J,Q,Z,K,W,$){let X=new K9(Q,Z,{type:J,depthBuffer:W,stencilBuffer:$,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,H=null,D=new fJ;D.setAttribute("position",new GJ([-1,3,0,-1,-1,0,3,-1,0],3)),D.setAttribute("uv",new GJ([0,2,0,0,2,0],2));let O=new wZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new t(D,O),F=new m6(-1,1,1,-1,0,1),V=null,k=null,G=!1,q,L=null,I=[],A=!1;this.setSize=function(_,y){if(X.setSize(_,y),U!==null)U.setSize(_,y);if(Y!==null)Y.setSize(_,y);for(let E=0;E<I.length;E++){let R=I[E];if(R.setSize)R.setSize(_,y)}},this.setEffects=function(_){I=_,A=I.length>0&&I[0].isRenderPass===!0;let{width:y,height:E}=X;if(I.length>0&&U===null)U=new K9(y,E,{type:E9,depthBuffer:!1,stencilBuffer:!1}),Y=new K9(y,E,{type:E9,depthBuffer:!1,stencilBuffer:!1});let R=W===!0&&I.some((T)=>T.needsDepthTexture===!0);if(R!==(X.depthTexture!==null)){if(R===!0&&H===null){if(H=new s9(y,E),$===!0)H.format=c9,H.type=Y8}X.dispose(),X.depthTexture=R?H:null,X.resolveDepthBuffer=R,X.storeMultisampledDepthBuffer=R}for(let T=0;T<I.length;T++){let g=I[T];if(g.setSize)g.setSize(y,E);if(R&&g.needsDepthTexture===!0&&g.setDepthTexture)g.setDepthTexture(H)}},this.begin=function(_,y){if(G)return!1;if(_.toneMapping===F9&&I.length===0)return!1;if(L=y,y!==null){let{width:E,height:R}=y;if(X.width!==E||X.height!==R)this.setSize(E,R)}if(A===!1)_.setRenderTarget(X);return q=_.toneMapping,_.toneMapping=F9,!0},this.hasRenderPass=function(){return A},this.end=function(_,y){_.toneMapping=q,G=!0;let E=X,R=U;for(let T=0;T<I.length;T++){let g=I[T];if(g.enabled===!1)continue;if(g.render(_,R,E,y),g.needsSwap!==!1)E=R,R=R===U?Y:U}if(V!==_.outputColorSpace||k!==_.toneMapping){if(V=_.outputColorSpace,k=_.toneMapping,O.defines={},UJ.getTransfer(V)===MJ)O.defines.SRGB_TRANSFER="";let T=yH[k];if(T)O.defines[T]="";O.needsUpdate=!0}O.uniforms.tDiffuse.value=E.texture,_.setRenderTarget(L),_.render(N,F),L=null,G=!1},this.isCompositing=function(){return G},this.dispose=function(){if(X.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();D.dispose(),O.dispose()}}var k$=new bJ,A$=new s9(1,1),I$=new f6(1),P$=new k6,z$=new PZ,T$=new v6,Z$=[],K$=[],W$=new Float32Array(16),$$=new Float32Array(9),X$=new Float32Array(4);function u8(J,Q,Z){let K=J[0];if(K<=0||K>0)return J;let W=Q*Z,$=Z$[W];if($===void 0)$=new Float32Array(W),Z$[W]=$;if(Q!==0){K.toArray($,0);for(let X=1,U=0;X!==Q;++X)U+=Z,J[X].toArray($,U)}return $}function CJ(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,K=J.length;Z<K;Z++)if(J[Z]!==Q[Z])return!1;return!0}function wJ(J,Q){for(let Z=0,K=Q.length;Z<K;Z++)J[Z]=Q[Z]}function s6(J,Q){let Z=K$[Q];if(Z===void 0)Z=new Int32Array(Q),K$[Q]=Z;for(let K=0;K!==Q;++K)Z[K]=J.allocateTextureUnit();return Z}function hH(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function xH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(CJ(Z,Q))return;J.uniform2fv(this.addr,Q),wJ(Z,Q)}}function gH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(CJ(Z,Q))return;J.uniform3fv(this.addr,Q),wJ(Z,Q)}}function pH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(CJ(Z,Q))return;J.uniform4fv(this.addr,Q),wJ(Z,Q)}}function mH(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(CJ(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),wJ(Z,Q)}else{if(CJ(Z,K))return;X$.set(K),J.uniformMatrix2fv(this.addr,!1,X$),wJ(Z,K)}}function uH(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(CJ(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),wJ(Z,Q)}else{if(CJ(Z,K))return;$$.set(K),J.uniformMatrix3fv(this.addr,!1,$$),wJ(Z,K)}}function lH(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(CJ(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),wJ(Z,Q)}else{if(CJ(Z,K))return;W$.set(K),J.uniformMatrix4fv(this.addr,!1,W$),wJ(Z,K)}}function dH(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function cH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(CJ(Z,Q))return;J.uniform2iv(this.addr,Q),wJ(Z,Q)}}function nH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(CJ(Z,Q))return;J.uniform3iv(this.addr,Q),wJ(Z,Q)}}function sH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(CJ(Z,Q))return;J.uniform4iv(this.addr,Q),wJ(Z,Q)}}function iH(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function oH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(CJ(Z,Q))return;J.uniform2uiv(this.addr,Q),wJ(Z,Q)}}function aH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(CJ(Z,Q))return;J.uniform3uiv(this.addr,Q),wJ(Z,Q)}}function rH(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(CJ(Z,Q))return;J.uniform4uiv(this.addr,Q),wJ(Z,Q)}}function i6(J){if(J.version===0)J.compareFunction=BZ,J.needsUpdate=!0;return J}function tH(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let $;if(this.type===J.SAMPLER_2D_SHADOW)$=i6(A$);else $=k$;Z.setTexture2D(Q||$,W)}function eH(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture3D(Q||z$,W)}function J5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let $;if(this.type===J.SAMPLER_CUBE_SHADOW)$=i6(I$);else $=T$;Z.setTextureCube(Q||$,W)}function Q5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture2DArray(Q||P$,W)}function Z5(J){switch(J){case 5126:return hH;case 35664:return xH;case 35665:return gH;case 35666:return pH;case 35674:return mH;case 35675:return uH;case 35676:return lH;case 5124:case 35670:return dH;case 35667:case 35671:return cH;case 35668:case 35672:return nH;case 35669:case 35673:return sH;case 5125:return iH;case 36294:return oH;case 36295:return aH;case 36296:return rH;case 35678:case 36198:case 36298:case 36306:case 35682:return tH;case 35679:case 36299:case 36307:return eH;case 35680:case 36300:case 36308:case 36293:return J5;case 36289:case 36303:case 36311:case 36292:return Q5}}function K5(J,Q){J.uniform1fv(this.addr,Q)}function W5(J,Q){let Z=u8(Q,this.size,2);J.uniform2fv(this.addr,Z)}function $5(J,Q){let Z=u8(Q,this.size,3);J.uniform3fv(this.addr,Z)}function X5(J,Q){let Z=u8(Q,this.size,4);J.uniform4fv(this.addr,Z)}function U5(J,Q){let Z=u8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function Y5(J,Q){let Z=u8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function H5(J,Q){let Z=u8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function N5(J,Q){J.uniform1iv(this.addr,Q)}function G5(J,Q){J.uniform2iv(this.addr,Q)}function q5(J,Q){J.uniform3iv(this.addr,Q)}function F5(J,Q){J.uniform4iv(this.addr,Q)}function E5(J,Q){J.uniform1uiv(this.addr,Q)}function O5(J,Q){J.uniform2uiv(this.addr,Q)}function D5(J,Q){J.uniform3uiv(this.addr,Q)}function R5(J,Q){J.uniform4uiv(this.addr,Q)}function V5(J,Q,Z){let K=this.cache,W=Q.length,$=s6(Z,W);if(!CJ(K,$))J.uniform1iv(this.addr,$),wJ(K,$);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=i6(A$);else X=k$;for(let U=0;U!==W;++U)Z.setTexture2D(Q[U]||X,$[U])}function M5(J,Q,Z){let K=this.cache,W=Q.length,$=s6(Z,W);if(!CJ(K,$))J.uniform1iv(this.addr,$),wJ(K,$);for(let X=0;X!==W;++X)Z.setTexture3D(Q[X]||z$,$[X])}function L5(J,Q,Z){let K=this.cache,W=Q.length,$=s6(Z,W);if(!CJ(K,$))J.uniform1iv(this.addr,$),wJ(K,$);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=i6(I$);else X=T$;for(let U=0;U!==W;++U)Z.setTextureCube(Q[U]||X,$[U])}function B5(J,Q,Z){let K=this.cache,W=Q.length,$=s6(Z,W);if(!CJ(K,$))J.uniform1iv(this.addr,$),wJ(K,$);for(let X=0;X!==W;++X)Z.setTexture2DArray(Q[X]||P$,$[X])}function _5(J){switch(J){case 5126:return K5;case 35664:return W5;case 35665:return $5;case 35666:return X5;case 35674:return U5;case 35675:return Y5;case 35676:return H5;case 5124:case 35670:return N5;case 35667:case 35671:return G5;case 35668:case 35672:return q5;case 35669:case 35673:return F5;case 5125:return E5;case 36294:return O5;case 36295:return D5;case 36296:return R5;case 35678:case 36198:case 36298:case 36306:case 35682:return V5;case 35679:case 36299:case 36307:return M5;case 35680:case 36300:case 36308:case 36293:return L5;case 36289:case 36303:case 36311:case 36292:return B5}}class C${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=Z5(Q.type)}}class w${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=_5(Q.type)}}class S${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let K=this.seq;for(let W=0,$=K.length;W!==$;++W){let X=K[W];X.setValue(J,Q[X.id],Z)}}}var sZ=/(\w+)(\])?(\[|\.)?/g;function U$(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function k5(J,Q,Z){let K=J.name,W=K.length;sZ.lastIndex=0;while(!0){let $=sZ.exec(K),X=sZ.lastIndex,U=$[1],Y=$[2]==="]",H=$[3];if(Y)U=U|0;if(H===void 0||H==="["&&X+2===W){U$(Z,H===void 0?new C$(U,J,Q):new w$(U,J,Q));break}else{let O=Z.map[U];if(O===void 0)O=new S$(U),U$(Z,O);Z=O}}}class C7{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let $=0;$<Z;++$){let X=J.getActiveUniform(Q,$),U=J.getUniformLocation(Q,X.name);k5(X,U,this)}let K=[],W=[];for(let $ of this.seq)if($.type===J.SAMPLER_2D_SHADOW||$.type===J.SAMPLER_CUBE_SHADOW||$.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push($);else W.push($);if(K.length>0)this.seq=K.concat(W)}setValue(J,Q,Z,K){let W=this.map[Q];if(W!==void 0)W.setValue(J,Z,K)}setOptional(J,Q,Z){let K=Q[Z];if(K!==void 0)this.setValue(J,Z,K)}static upload(J,Q,Z,K){for(let W=0,$=Q.length;W!==$;++W){let X=Q[W],U=Z[X.id];if(U.needsUpdate!==!1)X.setValue(J,U.value,K)}}static seqWithValue(J,Q){let Z=[];for(let K=0,W=J.length;K!==W;++K){let $=J[K];if($.id in Q)Z.push($)}return Z}}function Y$(J,Q,Z){let K=J.createShader(Q);return J.shaderSource(K,Z),J.compileShader(K),K}var A5=37297,I5=0;function P5(J,Q){let Z=J.split(`
`),K=[],W=Math.max(Q-6,0),$=Math.min(Q+6,Z.length);for(let X=W;X<$;X++){let U=X+1;K.push(`${U===Q?">":" "} ${U}: ${Z[X]}`)}return K.join(`
`)}var H$=new t0;function z5(J){UJ._getMatrix(H$,UJ.workingColorSpace,J);let Q=`mat3( ${H$.elements.map((Z)=>Z.toFixed(4))} )`;switch(UJ.getTransfer(J)){case VZ:return[Q,"LinearTransferOETF"];case MJ:return[Q,"sRGBTransferOETF"];default:return i0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function N$(J,Q,Z){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),$=(J.getShaderInfoLog(Q)||"").trim();if(K&&$==="")return"";let X=/ERROR: 0:(\d+)/.exec($);if(X){let U=parseInt(X[1]);return Z.toUpperCase()+`

`+$+`

`+P5(J.getShaderSource(Q),U)}else return $}function T5(J,Q){let Z=z5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C5={[TQ]:"Linear",[CQ]:"Reinhard",[wQ]:"Cineon",[N7]:"ACESFilmic",[jQ]:"AgX",[vQ]:"Neutral",[SQ]:"Custom"};function w5(J,Q){let Z=C5[Q];if(Z===void 0)return i0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var d6=new a;function S5(){UJ.getLuminanceCoefficients(d6);let J=d6.x.toFixed(4),Q=d6.y.toFixed(4),Z=d6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function j5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(T7).join(`
`)}function v5(J){let Q=[];for(let Z in J){let K=J[Z];if(K===!1)continue;Q.push("#define "+Z+" "+K)}return Q.join(`
`)}function f5(J,Q){let Z={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<K;W++){let $=J.getActiveAttrib(Q,W),X=$.name,U=1;if($.type===J.FLOAT_MAT2)U=2;if($.type===J.FLOAT_MAT3)U=3;if($.type===J.FLOAT_MAT4)U=4;Z[X]={type:$.type,location:J.getAttribLocation(Q,X),locationSize:U}}return Z}function T7(J){return J!==""}function G$(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function q$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var y5=/^[ \t]*#include +<([\w\d./]+)>/gm;function oZ(J){return J.replace(y5,b5)}function b5(J,Q){let Z=QJ[Q];if(Z===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return oZ(Z)}var h5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F$(J){return J.replace(h5,x5)}function x5(J,Q,Z,K){let W="";for(let $=parseInt(Q);$<parseInt(Z);$++)W+=K.replace(/\[\s*i\s*\]/g,"[ "+$+" ]").replace(/UNROLLED_LOOP_INDEX/g,$);return W}function E$(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var g5={[Y7]:"SHADOWMAP_TYPE_PCF",[h8]:"SHADOWMAP_TYPE_VSM"};function p5(J){return g5[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m5={[p8]:"ENVMAP_MODE_REFRACTION"};function u5(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return m5[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l5={[VW]:"ENVMAP_BLENDING_MULTIPLY",[MW]:"ENVMAP_BLENDING_MIX",[LW]:"ENVMAP_BLENDING_ADD"};function d5(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return l5[J.combine]||"ENVMAP_BLENDING_NONE"}function c5(J,Q,Z,K){let W=J.getContext(),$=Z.defines,X=Z.vertexShader,U=Z.fragmentShader,Y=p5(Z),H=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",D=u5(Z),O=d5(Z),N=j5(Z),F=v5($),V=W.createProgram(),k,G,q=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(k=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(T7).join(`
`),k.length>0)k+=`
`;if(G=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(T7).join(`
`),G.length>0)G+=`
`}else k=[E$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+D:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+Y:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(T7).join(`
`),G=[E$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+H:"",Z.envMap?"#define "+D:"",Z.envMap?"#define "+O:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+Y:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==F9?"#define TONE_MAPPING":"",Z.toneMapping!==F9?QJ.tonemapping_pars_fragment:"",Z.toneMapping!==F9?w5("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",QJ.colorspace_pars_fragment,T5("linearToOutputTexel",Z.outputColorSpace),S5(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(T7).join(`
`);if(X=oZ(X),X=G$(X,Z),X=q$(X,Z),U=oZ(U),U=G$(U,Z),U=q$(U,Z),X=F$(X),U=F$(U),Z.isRawShaderMaterial!==!0)q=`#version 300 es
`,k=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+k,G=["#define varying in",Z.glslVersion===_Z?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===_Z?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+G;let L=q+k+X,I=q+G+U,A=Y$(W,W.VERTEX_SHADER,L),_=Y$(W,W.FRAGMENT_SHADER,I);if(W.attachShader(V,A),W.attachShader(V,_),Z.index0AttributeName!==void 0)W.bindAttribLocation(V,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)W.bindAttribLocation(V,0,"position");W.linkProgram(V);function y(g){if(J.debug.checkShaderErrors){let b=W.getProgramInfoLog(V)||"",h=W.getShaderInfoLog(A)||"",X0=W.getShaderInfoLog(_)||"",P=b.trim(),v=h.trim(),n=X0.trim(),x=!0,s=!0;if(W.getProgramParameter(V,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,V,A,_);else{let S=N$(W,A,"vertex"),Q0=N$(W,_,"fragment");a0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(V,W.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+P+`
`+S+`
`+Q0)}else if(P!=="")i0("WebGLProgram: Program Info Log:",P);else if(v===""||n==="")s=!1;if(s)g.diagnostics={runnable:x,programLog:P,vertexShader:{log:v,prefix:k},fragmentShader:{log:n,prefix:G}}}W.deleteShader(A),W.deleteShader(_),E=new C7(W,V),R=f5(W,V)}let E;this.getUniforms=function(){if(E===void 0)y(this);return E};let R;this.getAttributes=function(){if(R===void 0)y(this);return R};let T=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=W.getProgramParameter(V,A5);return T},this.destroy=function(){K.releaseStatesOfProgram(this),W.deleteProgram(V),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=I5++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=A,this.fragmentShader=_,this}var n5=0;class j${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new v$(J),Q.set(J,Z);return Z}}class v${constructor(J){this.id=n5++,this.code=J,this.usedTimes=0}}function s5(J){return J===H8||J===M6||J===L6}function i5(J,Q,Z,K,W,$){let X=new A6,U=new j$,Y=new Set,H=[],D=new Map,O=K.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(E){if(Y.add(E),E===0)return"uv";return`uv${E}`}function V(E,R,T,g,b,h){let X0=g.fog,P=b.geometry,v=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?g.environment:null,n=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,x=Q.get(E.envMap||v,n),s=N[E.type],S=K.precision;if(E.precision!==null){if(S=K.getMaxPrecision(E.precision),S!==E.precision)i0("WebGLProgram.getParameters:",E.precision,"not supported, using",S,"instead.")}let Q0=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z0=Q0!==void 0?Q0.length:0,C=0;if(P.morphAttributes.position!==void 0)C=1;if(P.morphAttributes.normal!==void 0)C=2;if(P.morphAttributes.color!==void 0)C=3;let z,c,f,i;if(s){let f0=R9[s];z=f0.vertexShader,c=f0.fragmentShader}else{z=E.vertexShader,c=E.fragmentShader;let f0=U.getVertexShaderStage(E),RJ=U.getFragmentShaderStage(E);U.update(E,f0,RJ),f=f0.id,i=RJ.id}let K0=J.getRenderTarget(),o=J.state.buffers.depth.getReversed(),Y0=b.isInstancedMesh===!0,E0=b.isBatchedMesh===!0,F0=!!E.map,D0=!!E.matcap,m=!!x,N0=m&&x.isPMREMTexture===!0,u=!!E.aoMap,j=!!E.lightMap,_0=!!E.bumpMap&&E.wireframe===!1,O0=!!E.normalMap,V0=!!E.displacementMap,b0=!!E.emissiveMap,u0=!!E.metalnessMap,o0=!!E.roughnessMap,l=E.anisotropy>0,FJ=E.clearcoat>0,KJ=E.diffuseRoughness>0,kJ=E.dispersion>0,w0=E.retroreflectivity>0,B0=E.iridescence>0,S0=E.sheen>0,g0=E.transmission>0,BJ=l&&!!E.anisotropyMap,w=FJ&&!!E.clearcoatMap,M=FJ&&!!E.clearcoatNormalMap,r=FJ&&!!E.clearcoatRoughnessMap,R0=KJ&&!!E.diffuseRoughnessMap,H0=B0&&!!E.iridescenceMap,L0=B0&&!!E.iridescenceThicknessMap,P0=S0&&!!E.sheenColorMap,W0=S0&&!!E.sheenRoughnessMap,G0=!!E.specularMap,I0=!!E.specularColorMap,p=!!E.specularIntensityMap,q0=g0&&!!E.transmissionMap,U0=g0&&!!E.thicknessMap,k0=!!E.gradientMap,A0=!!E.alphaMap,C0=E.alphaTest>0,n0=!!E.alphaHash,d0=!!E.extensions,v0=F9;if(E.toneMapped){if(K0===null||K0.isXRRenderTarget===!0)v0=J.toneMapping}let s0=N0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,JJ={shaderID:s,shaderType:E.type,shaderName:E.name,vertexShader:z,fragmentShader:c,defines:E.defines,customVertexShaderID:f,customFragmentShaderID:i,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:S,batching:E0,batchingColor:E0&&b._colorsTexture!==null,instancing:Y0,instancingColor:Y0&&b.instanceColor!==null,instancingMorph:Y0&&b.morphTexture!==null,outputColorSpace:K0===null?J.outputColorSpace:K0.isXRRenderTarget===!0?K0.texture.colorSpace:UJ.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:F0,matcap:D0,envMap:m,envMapMode:m&&x.mapping,envMapPMREM:N0,envMapMaxLod:N0?s0.length-1:null,envMapSize:N0?s0[0].width:null,aoMap:u,lightMap:j,bumpMap:_0,normalMap:O0,displacementMap:V0,emissiveMap:b0,normalMapObjectSpace:O0&&E.normalMapType===wW,normalMapTangentSpace:O0&&E.normalMapType===DZ,packedNormalMap:O0&&E.normalMapType===DZ&&s5(E.normalMap.format),metalnessMap:u0,roughnessMap:o0,anisotropy:l,anisotropyMap:BJ,clearcoat:FJ,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:r,diffuseRoughness:KJ,diffuseRoughnessMap:R0,dispersion:kJ,retroreflection:w0,iridescence:B0,iridescenceMap:H0,iridescenceThicknessMap:L0,sheen:S0,sheenColorMap:P0,sheenRoughnessMap:W0,specularMap:G0,specularColorMap:I0,specularIntensityMap:p,transmission:g0,transmissionMap:q0,thicknessMap:U0,gradientMap:k0,opaque:E.transparent===!1&&E.blending===H7&&E.alphaToCoverage===!1,alphaMap:A0,alphaTest:C0,alphaHash:n0,combine:E.combine,mapUv:F0&&F(E.map.channel),aoMapUv:u&&F(E.aoMap.channel),lightMapUv:j&&F(E.lightMap.channel),bumpMapUv:_0&&F(E.bumpMap.channel),normalMapUv:O0&&F(E.normalMap.channel),displacementMapUv:V0&&F(E.displacementMap.channel),emissiveMapUv:b0&&F(E.emissiveMap.channel),metalnessMapUv:u0&&F(E.metalnessMap.channel),roughnessMapUv:o0&&F(E.roughnessMap.channel),anisotropyMapUv:BJ&&F(E.anisotropyMap.channel),clearcoatMapUv:w&&F(E.clearcoatMap.channel),clearcoatNormalMapUv:M&&F(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:r&&F(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R0&&F(E.diffuseRoughnessMap.channel),iridescenceMapUv:H0&&F(E.iridescenceMap.channel),iridescenceThicknessMapUv:L0&&F(E.iridescenceThicknessMap.channel),sheenColorMapUv:P0&&F(E.sheenColorMap.channel),sheenRoughnessMapUv:W0&&F(E.sheenRoughnessMap.channel),specularMapUv:G0&&F(E.specularMap.channel),specularColorMapUv:I0&&F(E.specularColorMap.channel),specularIntensityMapUv:p&&F(E.specularIntensityMap.channel),transmissionMapUv:q0&&F(E.transmissionMap.channel),thicknessMapUv:U0&&F(E.thicknessMap.channel),alphaMapUv:A0&&F(E.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(O0||l),vertexNormals:!!P.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!P.attributes.uv&&(F0||A0),fog:!!X0,useFog:E.fog===!0,fogExp2:!!X0&&X0.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||P.attributes.normal===void 0&&O0===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:O,reversedDepthBuffer:o,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z0,morphTextureStride:C,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:h.filter((f0)=>f0.texture!==null).length,numClippingPlanes:$.numPlanes,numClipIntersection:$.numIntersection,dithering:E.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:v0,decodeVideoTexture:F0&&E.map.isVideoTexture===!0&&UJ.getTransfer(E.map.colorSpace)===MJ,decodeVideoTextureEmissive:b0&&E.emissiveMap.isVideoTexture===!0&&UJ.getTransfer(E.emissiveMap.colorSpace)===MJ,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===TJ,flipSided:E.side===aJ,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:d0&&E.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(d0&&E.extensions.multiDraw===!0||E0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return JJ.vertexUv1s=Y.has(1),JJ.vertexUv2s=Y.has(2),JJ.vertexUv3s=Y.has(3),Y.clear(),JJ}function k(E){let R=[];if(E.shaderID)R.push(E.shaderID);else R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let T in E.defines)R.push(T),R.push(E.defines[T]);if(E.isRawShaderMaterial===!1)G(R,E),q(R,E),R.push(J.outputColorSpace);return R.push(E.customProgramCacheKey),R.join()}function G(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function q(E,R){if(X.disableAll(),R.instancing)X.enable(0);if(R.instancingColor)X.enable(1);if(R.instancingMorph)X.enable(2);if(R.matcap)X.enable(3);if(R.envMap)X.enable(4);if(R.normalMapObjectSpace)X.enable(5);if(R.normalMapTangentSpace)X.enable(6);if(R.clearcoat)X.enable(7);if(R.iridescence)X.enable(8);if(R.alphaTest)X.enable(9);if(R.vertexColors)X.enable(10);if(R.vertexAlphas)X.enable(11);if(R.vertexUv1s)X.enable(12);if(R.vertexUv2s)X.enable(13);if(R.vertexUv3s)X.enable(14);if(R.vertexTangents)X.enable(15);if(R.anisotropy)X.enable(16);if(R.alphaHash)X.enable(17);if(R.batching)X.enable(18);if(R.dispersion)X.enable(19);if(R.retroreflection)X.enable(24);if(R.diffuseRoughness)X.enable(25);if(R.batchingColor)X.enable(20);if(R.gradientMap)X.enable(21);if(R.packedNormalMap)X.enable(22);if(R.vertexNormals)X.enable(23);if(E.push(X.mask),X.disableAll(),R.fog)X.enable(0);if(R.useFog)X.enable(1);if(R.flatShading)X.enable(2);if(R.logarithmicDepthBuffer)X.enable(3);if(R.reversedDepthBuffer)X.enable(4);if(R.skinning)X.enable(5);if(R.morphTargets)X.enable(6);if(R.morphNormals)X.enable(7);if(R.morphColors)X.enable(8);if(R.premultipliedAlpha)X.enable(9);if(R.shadowMapEnabled)X.enable(10);if(R.doubleSided)X.enable(11);if(R.flipSided)X.enable(12);if(R.useDepthPacking)X.enable(13);if(R.dithering)X.enable(14);if(R.transmission)X.enable(15);if(R.sheen)X.enable(16);if(R.opaque)X.enable(17);if(R.pointsUvs)X.enable(18);if(R.decodeVideoTexture)X.enable(19);if(R.decodeVideoTextureEmissive)X.enable(20);if(R.alphaToCoverage)X.enable(21);if(R.numLightProbeGrids>0)X.enable(22);if(R.hasPositionAttribute)X.enable(23);E.push(X.mask)}function L(E){let R=N[E.type],T;if(R){let g=R9[R];T=cW.clone(g.uniforms)}else T=E.uniforms;return T}function I(E,R){let T=D.get(R);if(T!==void 0)++T.usedTimes;else T=new c5(J,R,E,W),H.push(T),D.set(R,T);return T}function A(E){if(--E.usedTimes===0){let R=H.indexOf(E);H[R]=H[H.length-1],H.pop(),D.delete(E.cacheKey),E.destroy()}}function _(E){U.remove(E)}function y(){U.dispose()}return{getParameters:V,getProgramCacheKey:k,getUniforms:L,acquireProgram:I,releaseProgram:A,releaseShaderCache:_,programs:H,dispose:y}}function o5(){let J=new WeakMap;function Q(X){return J.has(X)}function Z(X){let U=J.get(X);if(U===void 0)U={},J.set(X,U);return U}function K(X){J.delete(X)}function W(X,U,Y){J.get(X)[U]=Y}function $(){J=new WeakMap}return{has:Q,get:Z,remove:K,update:W,dispose:$}}function a5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function O$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function D$(){let J=[],Q=0,Z=[],K=[],W=[];function $(){Q=0,Z.length=0,K.length=0,W.length=0}function X(N){let F=0;if(N.isInstancedMesh)F+=2;if(N.isSkinnedMesh)F+=1;return F}function U(N,F,V,k,G,q){let L=J[Q];if(L===void 0)L={id:N.id,object:N,geometry:F,material:V,materialVariant:X(N),groupOrder:k,renderOrder:N.renderOrder,z:G,group:q},J[Q]=L;else L.id=N.id,L.object=N,L.geometry=F,L.material=V,L.materialVariant=X(N),L.groupOrder=k,L.renderOrder=N.renderOrder,L.z=G,L.group=q;return Q++,L}function Y(N,F,V,k,G,q,L){if(L.reversedDepth===!0)G=-G;let I=U(N,F,V,k,G,q);if(V.transmission>0)K.push(I);else if(V.transparent===!0)W.push(I);else Z.push(I)}function H(N,F,V,k,G,q){let L=U(N,F,V,k,G,q);if(V.transmission>0)K.unshift(L);else if(V.transparent===!0)W.unshift(L);else Z.unshift(L)}function D(N,F){if(Z.length>1)Z.sort(N||a5);if(K.length>1)K.sort(F||O$);if(W.length>1)W.sort(F||O$)}function O(){for(let N=Q,F=J.length;N<F;N++){let V=J[N];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:Z,transmissive:K,transparent:W,init:$,push:Y,unshift:H,finish:O,sort:D}}function r5(){let J=new WeakMap;function Q(K,W){let $=J.get(K),X;if($===void 0)X=new D$,J.set(K,[X]);else if(W>=$.length)X=new D$,$.push(X);else X=$[W];return X}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function t5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new a,color:new c0};break;case"SpotLight":Z={position:new a,direction:new a,color:new c0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new a,color:new c0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new a,skyColor:new c0,groundColor:new c0};break;case"RectAreaLight":Z={color:new c0,position:new a,halfWidth:new a,halfHeight:new a};break}return J[Q.id]=Z,Z}}}function e5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var JN=0;function QN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function ZN(J){let Q=new t5,Z=e5(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)K.probe.push(new a);let W=new a,$=new OJ,X=new OJ;function U(H){let D=0,O=0,N=0;for(let h=0;h<9;h++)K.probe[h].set(0,0,0);let F=0,V=0,k=0,G=0,q=0,L=0,I=0,A=0,_=0,y=0,E=0,R=0,T=0,g=0;H.sort(QN);for(let h=0,X0=H.length;h<X0;h++){let P=H[h],v=P.color,n=P.intensity,x=P.distance,s=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===H8)s=P.shadow.map.texture;else s=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)D+=v.r*n,O+=v.g*n,N+=v.b*n;else if(P.isLightProbe){for(let S=0;S<9;S++)K.probe[S].addScaledVector(P.sh.coefficients[S],n);g++}else if(P.isSunLight){let S=Q.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q0=P.shadow,Z0=Z.get(P);Z0.shadowIntensity=Q0.intensity,Z0.shadowBias=Q0.bias,Z0.shadowNormalBias=Q0.normalBias,Z0.shadowRadius=Q0.radius,Z0.shadowMapSize.copy(Q0.mapSize).multiply(Q0.getFrameExtents()),K.sunShadow[V]=Z0,K.sunShadowMap[V]=s;let C=Q0.getViewportCount();for(let z=0;z<C;z++)K.sunShadowMatrix[k+z]=Q0.getMatrix(z),K.sunShadowCascade[k+z]=Q0._cascadeData[z];k+=C,V++}K.sun[F]=S,F++}else if(P.isDirectionalLight){let S=Q.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q0=P.shadow,Z0=Z.get(P);Z0.shadowIntensity=Q0.intensity,Z0.shadowBias=Q0.bias,Z0.shadowNormalBias=Q0.normalBias,Z0.shadowRadius=Q0.radius,Z0.shadowMapSize=Q0.mapSize,K.directionalShadow[G]=Z0,K.directionalShadowMap[G]=s,K.directionalShadowMatrix[G]=P.shadow.matrix,_++}K.directional[G]=S,G++}else if(P.isSpotLight){let S=Q.get(P);S.position.setFromMatrixPosition(P.matrixWorld),S.color.copy(v).multiplyScalar(n),S.distance=x,S.coneCos=Math.cos(P.angle),S.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),S.decay=P.decay,K.spot[L]=S;let Q0=P.shadow;if(P.map){if(K.spotLightMap[R]=P.map,R++,Q0.updateMatrices(P),P.castShadow)T++}if(K.spotLightMatrix[L]=Q0.matrix,P.castShadow){let Z0=Z.get(P);Z0.shadowIntensity=Q0.intensity,Z0.shadowBias=Q0.bias,Z0.shadowNormalBias=Q0.normalBias,Z0.shadowRadius=Q0.radius,Z0.shadowMapSize=Q0.mapSize,K.spotShadow[L]=Z0,K.spotShadowMap[L]=s,E++}L++}else if(P.isRectAreaLight){let S=Q.get(P);S.color.copy(v).multiplyScalar(n),S.halfWidth.set(P.width*0.5,0,0),S.halfHeight.set(0,P.height*0.5,0),K.rectArea[I]=S,I++}else if(P.isPointLight){let S=Q.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),S.distance=P.distance,S.decay=P.decay,P.castShadow){let Q0=P.shadow,Z0=Z.get(P);Z0.shadowIntensity=Q0.intensity,Z0.shadowBias=Q0.bias,Z0.shadowNormalBias=Q0.normalBias,Z0.shadowRadius=Q0.radius,Z0.shadowMapSize=Q0.mapSize,Z0.shadowCameraNear=Q0.camera.near,Z0.shadowCameraFar=Q0.camera.far,K.pointShadow[q]=Z0,K.pointShadowMap[q]=s,K.pointShadowMatrix[q]=P.shadow.matrix,y++}K.point[q]=S,q++}else if(P.isHemisphereLight){let S=Q.get(P);S.skyColor.copy(P.color).multiplyScalar(n),S.groundColor.copy(P.groundColor).multiplyScalar(n),K.hemi[A]=S,A++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=j0.LTC_FLOAT_1,K.rectAreaLTC2=j0.LTC_FLOAT_2;else K.rectAreaLTC1=j0.LTC_HALF_1,K.rectAreaLTC2=j0.LTC_HALF_2;K.ambient[0]=D,K.ambient[1]=O,K.ambient[2]=N;let b=K.hash;if(b.sunLength!==F||b.directionalLength!==G||b.pointLength!==q||b.spotLength!==L||b.rectAreaLength!==I||b.hemiLength!==A||b.numSunShadows!==V||b.numDirectionalShadows!==_||b.numPointShadows!==y||b.numSpotShadows!==E||b.numSpotMaps!==R||b.numLightProbes!==g)K.sun.length=F,K.directional.length=G,K.spot.length=L,K.rectArea.length=I,K.point.length=q,K.hemi.length=A,K.sunShadow.length=V,K.sunShadowMap.length=V,K.sunShadowMatrix.length=k,K.sunShadowCascade.length=k,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.directionalShadowMatrix.length=_,K.pointShadow.length=y,K.pointShadowMap.length=y,K.pointShadowMatrix.length=y,K.spotShadow.length=E,K.spotShadowMap.length=E,K.spotLightMatrix.length=E+R-T,K.spotLightMap.length=R,K.numSpotLightShadowsWithMaps=T,K.numLightProbes=g,b.sunLength=F,b.directionalLength=G,b.pointLength=q,b.spotLength=L,b.rectAreaLength=I,b.hemiLength=A,b.numSunShadows=V,b.numDirectionalShadows=_,b.numPointShadows=y,b.numSpotShadows=E,b.numSpotMaps=R,b.numLightProbes=g,K.version=JN++}function Y(H,D){let O=0,N=0,F=0,V=0,k=0,G=0,q=D.matrixWorldInverse;for(let L=0,I=H.length;L<I;L++){let A=H[L];if(A.isSunLight){let _=K.sun[O];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(q),O++}else if(A.isDirectionalLight){let _=K.directional[N];_.direction.setFromMatrixPosition(A.matrixWorld),W.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(q),N++}else if(A.isSpotLight){let _=K.spot[V];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(q),_.direction.setFromMatrixPosition(A.matrixWorld),W.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(q),V++}else if(A.isRectAreaLight){let _=K.rectArea[k];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(q),X.identity(),$.copy(A.matrixWorld),$.premultiply(q),X.extractRotation($),_.halfWidth.set(A.width*0.5,0,0),_.halfHeight.set(0,A.height*0.5,0),_.halfWidth.applyMatrix4(X),_.halfHeight.applyMatrix4(X),k++}else if(A.isPointLight){let _=K.point[F];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(q),F++}else if(A.isHemisphereLight){let _=K.hemi[G];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(q),G++}}}return{setup:U,setupView:Y,state:K}}function R$(J){let Q=new ZN(J),Z=[],K=[],W=[];function $(O){D.camera=O,Z.length=0,K.length=0,W.length=0}function X(O){if(O.isLightProbeGrid)W.push(O);else Z.push(O)}function U(O){K.push(O)}function Y(){Q.setup(Z),W.sort((O,N)=>O.priority-N.priority||O.id-N.id)}function H(O){Q.setupView(Z,O)}let D={lightsArray:Z,shadowsArray:K,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:$,state:D,setupLights:Y,setupLightsView:H,pushLight:X,pushShadow:U}}function KN(J){let Q=new WeakMap;function Z(W,$=0){let X=Q.get(W),U;if(X===void 0)U=new R$(J),Q.set(W,[U]);else if($>=X.length)U=new R$(J),X.push(U);else U=X[$];return U}function K(){Q=new WeakMap}return{get:Z,dispose:K}}var WN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$N=`uniform sampler2D shadow_pass;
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
}`,XN=[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)],UN=[new a(0,-1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1),new a(0,-1,0),new a(0,-1,0)],V$=new OJ,z7=new a,iZ=new a;function YN(J,Q,Z){let K=new X8,W=new r0,$=new r0,X=new IJ,U=new SZ,Y=new jZ,H={},D=Z.maxTextureSize,O={[x8]:aJ,[aJ]:x8,[TJ]:TJ},N=new y9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r0},radius:{value:4}},vertexShader:WN,fragmentShader:$N}),F=N.clone();F.defines.HORIZONTAL_PASS=1;let V=new fJ;V.setAttribute("position",new J9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new t(V,N),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Y7;let q=this.type;this.render=function(y,E,R){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(y.length===0)return;if(this.type===dK)i0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Y7;let T=J.getRenderTarget(),g=J.getActiveCubeFace(),b=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(U8),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let X0=q!==this.type;if(X0)E.traverse(function(P){if(P.material)if(Array.isArray(P.material))P.material.forEach((v)=>v.needsUpdate=!0);else P.material.needsUpdate=!0});for(let P=0,v=y.length;P<v;P++){let n=y[P],x=n.shadow;if(x===void 0){i0("WebGLShadowMap:",n,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let s=x.getFrameExtents();if(W.multiply(s),$.copy(x.mapSize),W.x>D||W.y>D){if(W.x>D)$.x=Math.floor(D/s.x),W.x=$.x*s.x,x.mapSize.x=$.x;if(W.y>D)$.y=Math.floor(D/s.y),W.y=$.y*s.y,x.mapSize.y=$.y}let S=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=S,x.map===null||X0===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===h8){if(n.isPointLight){i0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new K9(W.x,W.y,{format:H8,type:E9,minFilter:Z9,magFilter:Z9,generateMipmaps:!1}),x.map.texture.name=n.name+".shadowMap",x.map.depthTexture=new s9(W.x,W.y,T9),x.map.depthTexture.name=n.name+".shadowMapDepth",x.map.depthTexture.format=m8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=u9,x.map.depthTexture.magFilter=u9}else{if(n.isPointLight)x.map=new n6(W.x),x.map.depthTexture=new f6(W.x,d9);else x.map=new K9(W.x,W.y),x.map.depthTexture=new s9(W.x,W.y,d9);if(x.map.depthTexture.name=n.name+".shadowMap",x.map.depthTexture.format=m8,this.type===Y7)x.map.depthTexture.compareFunction=S?LZ:MZ,x.map.depthTexture.minFilter=Z9,x.map.depthTexture.magFilter=Z9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=u9,x.map.depthTexture.magFilter=u9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==W.x||x.map.height!==W.y))x.map.setSize(W.x,W.y);let Q0=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(n.isPointLight!==!0)x.updateMatrices(n,R);let Z0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:R.layers;for(let C=0;C<Q0;C++){let z=x.getCamera(C);if(n.isPointLight){let{camera:c,matrix:f}=x,i=n.distance||c.far;if(i!==c.far)c.far=i,c.updateProjectionMatrix();z7.setFromMatrixPosition(n.matrixWorld),c.position.copy(z7),iZ.copy(c.position),iZ.add(XN[C]),c.up.copy(UN[C]),c.lookAt(iZ),c.updateMatrixWorld(),f.makeTranslation(-z7.x,-z7.y,-z7.z),V$.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),x._frustum.setFromProjectionMatrix(V$,c.coordinateSystem,c.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,C),J.clear();else{if(C===0)J.setRenderTarget(x.map),J.clear();let c=x.getViewport(C);X.set($.x*c.x,$.y*c.y,$.x*c.z,$.y*c.w),h.viewport(X)}K=x.getFrustum(C),A(E,R,z,n,Z0,this.type)}if(x.isPointLightShadow!==!0&&this.type===h8)L(x,R);x.needsUpdate=!1}q=this.type,G.needsUpdate=!1,J.setRenderTarget(T,g,b)};function L(y,E){let R=Q.update(k);if(N.defines.VSM_SAMPLES!==y.blurSamples)N.defines.VSM_SAMPLES=y.blurSamples,F.defines.VSM_SAMPLES=y.blurSamples,N.needsUpdate=!0,F.needsUpdate=!0;if(y.mapPass===null)y.mapPass=new K9(W.x,W.y,{format:H8,type:E9});else if(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)y.mapPass.setSize(y.map.width,y.map.height);N.uniforms.shadow_pass.value=y.map.depthTexture,N.uniforms.resolution.value.set(y.map.width,y.map.height),N.uniforms.radius.value=y.radius,J.setRenderTarget(y.mapPass),J.clear(),J.renderBufferDirect(E,null,R,N,k,null),F.uniforms.shadow_pass.value=y.mapPass.texture,F.uniforms.resolution.value.set(y.map.width,y.map.height),F.uniforms.radius.value=y.radius,J.setRenderTarget(y.map),J.clear(),J.renderBufferDirect(E,null,R,F,k,null)}function I(y,E,R,T){let g=null,b=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)g=b;else if(g=R.isPointLight===!0?Y:U,J.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let h=g.uuid,X0=E.uuid,P=H[h];if(P===void 0)P={},H[h]=P;let v=P[X0];if(v===void 0)v=g.clone(),P[X0]=v,E.addEventListener("dispose",_);g=v}if(g.visible=E.visible,g.wireframe=E.wireframe,T===h8)g.side=E.shadowSide!==null?E.shadowSide:E.side;else g.side=E.shadowSide!==null?E.shadowSide:O[E.side];if(g.alphaMap=E.alphaMap,g.alphaTest=E.alphaToCoverage===!0?0.5:E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let h=J.properties.get(g);h.light=R}return g}function A(y,E,R,T,g,b){if(y.visible===!1)return;if(y.layers.test(g)&&(y.isMesh||y.isLine||y.isPoints)){if((y.castShadow||y.receiveShadow&&b===h8)&&(!y.frustumCulled||y.intersectsFrustum(K))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);let P=Q.update(y),v=y.material;if(Array.isArray(v)){let n=P.groups;for(let x=0,s=n.length;x<s;x++){let S=n[x],Q0=v[S.materialIndex];if(Q0&&Q0.visible){let Z0=I(y,Q0,T,b);y.onBeforeShadow(J,y,E,R,P,Z0,S),J.renderBufferDirect(R,null,P,Z0,y,S),y.onAfterShadow(J,y,E,R,P,Z0,S)}}}else if(v.visible){let n=I(y,v,T,b);y.onBeforeShadow(J,y,E,R,P,n,null),J.renderBufferDirect(R,null,P,n,y,null),y.onAfterShadow(J,y,E,R,P,n,null)}}}let X0=y.children;for(let P=0,v=X0.length;P<v;P++)A(X0[P],E,R,T,g,b)}function _(y){y.target.removeEventListener("dispose",_);for(let R in H){let T=H[R],g=y.target.uuid;if(g in T)T[g].dispose(),delete T[g]}}}function HN(J,Q){function Z(){let p=!1,q0=new IJ,U0=null,k0=new IJ(0,0,0,0);return{setMask:function(A0){if(U0!==A0&&!p)J.colorMask(A0,A0,A0,A0),U0=A0},setLocked:function(A0){p=A0},setClear:function(A0,C0,n0,d0,v0){if(v0===!0)A0*=d0,C0*=d0,n0*=d0;if(q0.set(A0,C0,n0,d0),k0.equals(q0)===!1)J.clearColor(A0,C0,n0,d0),k0.copy(q0)},reset:function(){p=!1,U0=null,k0.set(-1,0,0,0)}}}function K(){let p=!1,q0=!1,U0=null,k0=null,A0=null;return{setReversed:function(C0){if(q0!==C0){let n0=Q.get("EXT_clip_control");if(C0)n0.clipControlEXT(n0.LOWER_LEFT_EXT,n0.ZERO_TO_ONE_EXT);else n0.clipControlEXT(n0.LOWER_LEFT_EXT,n0.NEGATIVE_ONE_TO_ONE_EXT);q0=C0;let d0=A0;A0=null,this.setClear(d0)}},getReversed:function(){return q0},setTest:function(C0){if(C0)o(J.DEPTH_TEST);else Y0(J.DEPTH_TEST)},setMask:function(C0){if(U0!==C0&&!p)J.depthMask(C0),U0=C0},setFunc:function(C0){if(q0)C0=gW[C0];if(k0!==C0){switch(C0){case GW:J.depthFunc(J.NEVER);break;case qW:J.depthFunc(J.ALWAYS);break;case FW:J.depthFunc(J.LESS);break;case zQ:J.depthFunc(J.LEQUAL);break;case EW:J.depthFunc(J.EQUAL);break;case OW:J.depthFunc(J.GEQUAL);break;case DW:J.depthFunc(J.GREATER);break;case RW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}k0=C0}},setLocked:function(C0){p=C0},setClear:function(C0){if(A0!==C0){if(A0=C0,q0)C0=1-C0;J.clearDepth(C0)}},reset:function(){p=!1,U0=null,k0=null,A0=null,q0=!1}}}function W(){let p=!1,q0=null,U0=null,k0=null,A0=null,C0=null,n0=null,d0=null,v0=null;return{setTest:function(s0){if(!p)if(s0)o(J.STENCIL_TEST);else Y0(J.STENCIL_TEST)},setMask:function(s0){if(q0!==s0&&!p)J.stencilMask(s0),q0=s0},setFunc:function(s0,JJ,f0){if(U0!==s0||k0!==JJ||A0!==f0)J.stencilFunc(s0,JJ,f0),U0=s0,k0=JJ,A0=f0},setOp:function(s0,JJ,f0){if(C0!==s0||n0!==JJ||d0!==f0)J.stencilOp(s0,JJ,f0),C0=s0,n0=JJ,d0=f0},setLocked:function(s0){p=s0},setClear:function(s0){if(v0!==s0)J.clearStencil(s0),v0=s0},reset:function(){p=!1,q0=null,U0=null,k0=null,A0=null,C0=null,n0=null,d0=null,v0=null}}}let $=new Z,X=new K,U=new W,Y={},H=new WeakMap,D={},O={},N={},F=new WeakMap,V=[],k=null,G=!1,q=null,L=null,I=null,A=null,_=null,y=null,E=null,R=new c0(0,0,0),T=0,g=!1,b=null,h=null,X0=null,P=null,v=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,s=0,S=J.getParameter(J.VERSION);if(S.indexOf("WebGL")!==-1)s=parseFloat(/^WebGL (\d)/.exec(S)[1]),x=s>=1;else if(S.indexOf("OpenGL ES")!==-1)s=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),x=s>=2;let Q0=null,Z0={},C=J.getParameter(J.SCISSOR_BOX),z=J.getParameter(J.VIEWPORT),c=new IJ().fromArray(C),f=new IJ().fromArray(z);function i(p,q0,U0,k0){let A0=new Uint8Array(4),C0=J.createTexture();J.bindTexture(p,C0),J.texParameteri(p,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(p,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let n0=0;n0<U0;n0++)if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)J.texImage3D(q0,0,J.RGBA,1,1,k0,0,J.RGBA,J.UNSIGNED_BYTE,A0);else J.texImage2D(q0+n0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,A0);return C0}let K0={};K0[J.TEXTURE_2D]=i(J.TEXTURE_2D,J.TEXTURE_2D,1),K0[J.TEXTURE_CUBE_MAP]=i(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),K0[J.TEXTURE_2D_ARRAY]=i(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),K0[J.TEXTURE_3D]=i(J.TEXTURE_3D,J.TEXTURE_3D,1,1),$.setClear(0,0,0,1),X.setClear(1),U.setClear(0),o(J.DEPTH_TEST),X.setFunc(zQ),_0(!1),O0(kQ),o(J.CULL_FACE),u(U8);function o(p){if(D[p]!==!0)J.enable(p),D[p]=!0}function Y0(p){if(D[p]!==!1)J.disable(p),D[p]=!1}function E0(p,q0){if(N[p]!==q0){if(J.bindFramebuffer(p,q0),N[p]=q0,p===J.DRAW_FRAMEBUFFER)N[J.FRAMEBUFFER]=q0;if(p===J.FRAMEBUFFER)N[J.DRAW_FRAMEBUFFER]=q0;return!0}return!1}function F0(p,q0){let U0=V,k0=!1;if(p){if(U0=F.get(q0),U0===void 0)U0=[],F.set(q0,U0);let A0=p.textures;if(U0.length!==A0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let C0=0,n0=A0.length;C0<n0;C0++)U0[C0]=J.COLOR_ATTACHMENT0+C0;U0.length=A0.length,k0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,k0=!0;if(k0)J.drawBuffers(U0)}function D0(p){if(k!==p)return J.useProgram(p),k=p,!0;return!1}let m={[g8]:J.FUNC_ADD,[nK]:J.FUNC_SUBTRACT,[sK]:J.FUNC_REVERSE_SUBTRACT};m[iK]=J.MIN,m[oK]=J.MAX;let N0={[aK]:J.ZERO,[rK]:J.ONE,[tK]:J.SRC_COLOR,[JW]:J.SRC_ALPHA,[XW]:J.SRC_ALPHA_SATURATE,[WW]:J.DST_COLOR,[ZW]:J.DST_ALPHA,[eK]:J.ONE_MINUS_SRC_COLOR,[QW]:J.ONE_MINUS_SRC_ALPHA,[$W]:J.ONE_MINUS_DST_COLOR,[KW]:J.ONE_MINUS_DST_ALPHA,[UW]:J.CONSTANT_COLOR,[YW]:J.ONE_MINUS_CONSTANT_COLOR,[HW]:J.CONSTANT_ALPHA,[NW]:J.ONE_MINUS_CONSTANT_ALPHA};function u(p,q0,U0,k0,A0,C0,n0,d0,v0,s0){if(p===U8){if(G===!0)Y0(J.BLEND),G=!1;return}if(G===!1)o(J.BLEND),G=!0;if(p!==cK){if(p!==q||s0!==g){if(L!==g8||_!==g8)J.blendEquation(J.FUNC_ADD),L=g8,_=g8;if(s0)switch(p){case H7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case AQ:J.blendFunc(J.ONE,J.ONE);break;case IQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case PQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:a0("WebGLState: Invalid blending: ",p);break}else switch(p){case H7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case AQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case IQ:a0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case PQ:a0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:a0("WebGLState: Invalid blending: ",p);break}I=null,A=null,y=null,E=null,R.set(0,0,0),T=0,q=p,g=s0}return}if(A0=A0||q0,C0=C0||U0,n0=n0||k0,q0!==L||A0!==_)J.blendEquationSeparate(m[q0],m[A0]),L=q0,_=A0;if(U0!==I||k0!==A||C0!==y||n0!==E)J.blendFuncSeparate(N0[U0],N0[k0],N0[C0],N0[n0]),I=U0,A=k0,y=C0,E=n0;if(d0.equals(R)===!1||v0!==T)J.blendColor(d0.r,d0.g,d0.b,v0),R.copy(d0),T=v0;q=p,g=!1}function j(p,q0){p.side===TJ?Y0(J.CULL_FACE):o(J.CULL_FACE);let U0=p.side===aJ;if(q0)U0=!U0;_0(U0),p.blending===H7&&p.transparent===!1?u(U8):u(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),X.setFunc(p.depthFunc),X.setTest(p.depthTest),X.setMask(p.depthWrite),$.setMask(p.colorWrite);let k0=p.stencilWrite;if(U.setTest(k0),k0)U.setMask(p.stencilWriteMask),U.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),U.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass);b0(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?o(J.SAMPLE_ALPHA_TO_COVERAGE):Y0(J.SAMPLE_ALPHA_TO_COVERAGE)}function _0(p){if(b!==p){if(p)J.frontFace(J.CW);else J.frontFace(J.CCW);b=p}}function O0(p){if(p!==uK){if(o(J.CULL_FACE),p!==h)if(p===kQ)J.cullFace(J.BACK);else if(p===lK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Y0(J.CULL_FACE);h=p}function V0(p){if(p!==X0){if(x)J.lineWidth(p);X0=p}}function b0(p,q0,U0){if(p){if(o(J.POLYGON_OFFSET_FILL),P!==q0||v!==U0){if(P=q0,v=U0,X.getReversed())q0=-q0,U0=-U0;J.polygonOffset(q0,U0)}}else Y0(J.POLYGON_OFFSET_FILL)}function u0(p){if(p)o(J.SCISSOR_TEST);else Y0(J.SCISSOR_TEST)}function o0(p){if(p===void 0)p=J.TEXTURE0+n-1;if(Q0!==p)J.activeTexture(p),Q0=p}function l(p,q0,U0){if(U0===void 0)if(Q0===null)U0=J.TEXTURE0+n-1;else U0=Q0;let k0=Z0[U0];if(k0===void 0)k0={type:void 0,texture:void 0},Z0[U0]=k0;if(k0.type!==p||k0.texture!==q0){if(Q0!==U0)J.activeTexture(U0),Q0=U0;J.bindTexture(p,q0||K0[p]),k0.type=p,k0.texture=q0}}function FJ(){let p=Z0[Q0];if(p!==void 0&&p.type!==void 0)J.bindTexture(p.type,null),p.type=void 0,p.texture=void 0}function KJ(){try{J.compressedTexImage2D(...arguments)}catch(p){a0("WebGLState:",p)}}function kJ(){try{J.compressedTexImage3D(...arguments)}catch(p){a0("WebGLState:",p)}}function w0(){try{J.texSubImage2D(...arguments)}catch(p){a0("WebGLState:",p)}}function B0(){try{J.texSubImage3D(...arguments)}catch(p){a0("WebGLState:",p)}}function S0(){try{J.compressedTexSubImage2D(...arguments)}catch(p){a0("WebGLState:",p)}}function g0(){try{J.compressedTexSubImage3D(...arguments)}catch(p){a0("WebGLState:",p)}}function BJ(){try{J.texStorage2D(...arguments)}catch(p){a0("WebGLState:",p)}}function w(){try{J.texStorage3D(...arguments)}catch(p){a0("WebGLState:",p)}}function M(){try{J.texImage2D(...arguments)}catch(p){a0("WebGLState:",p)}}function r(){try{J.texImage3D(...arguments)}catch(p){a0("WebGLState:",p)}}function R0(p){if(O[p]!==void 0)return O[p];else return J.getParameter(p)}function H0(p,q0){if(O[p]!==q0)J.pixelStorei(p,q0),O[p]=q0}function L0(p){if(c.equals(p)===!1)J.scissor(p.x,p.y,p.z,p.w),c.copy(p)}function P0(p){if(f.equals(p)===!1)J.viewport(p.x,p.y,p.z,p.w),f.copy(p)}function W0(p,q0){let U0=H.get(q0);if(U0===void 0)U0=new WeakMap,H.set(q0,U0);let k0=U0.get(p);if(k0===void 0)k0=J.getUniformBlockIndex(q0,p.name),J.uniformBlockBinding(q0,k0,k0),U0.set(p,k0)}function G0(p,q0,U0){let A0=H.get(q0).get(p);if(Y[A0]!==U0)J.bindBufferBase(J.UNIFORM_BUFFER,A0,U0),Y[A0]=U0}function I0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),D={},O={},Q0=null,Z0={},N={},Y={},F=new WeakMap,V=[],k=null,G=!1,q=null,L=null,I=null,A=null,_=null,y=null,E=null,R=new c0(0,0,0),T=0,g=!1,b=null,h=null,X0=null,P=null,v=null,c.set(0,0,J.canvas.width,J.canvas.height),f.set(0,0,J.canvas.width,J.canvas.height),$.reset(),X.reset(),U.reset()}return{buffers:{color:$,depth:X,stencil:U},enable:o,disable:Y0,bindFramebuffer:E0,drawBuffers:F0,useProgram:D0,setBlending:u,setMaterial:j,setFlipSided:_0,setCullFace:O0,setLineWidth:V0,setPolygonOffset:b0,setScissorTest:u0,activeTexture:o0,bindTexture:l,unbindTexture:FJ,compressedTexImage2D:KJ,compressedTexImage3D:kJ,texImage2D:M,texImage3D:r,pixelStorei:H0,getParameter:R0,updateUBOMapping:W0,uniformBlockBinding:G0,texStorage2D:BJ,texStorage3D:w,texSubImage2D:w0,texSubImage3D:B0,compressedTexSubImage2D:S0,compressedTexSubImage3D:g0,scissor:L0,viewport:P0,reset:I0}}function NN(J,Q,Z,K,W,$,X){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new r0,D=new WeakMap,O=new Set,N,F=new WeakMap,V=new Set,k=new FinalizationRegistry((w)=>V.delete(w)),G=!1;try{G=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function q(w,M){return G?new OffscreenCanvas(w,M):$7("canvas")}function L(w,M,r){let R0=1,H0=BJ(w);if(H0.width>r||H0.height>r)R0=r/Math.max(H0.width,H0.height);if(R0<1)if(typeof HTMLImageElement!=="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&w instanceof VideoFrame){let L0=Math.floor(R0*H0.width),P0=Math.floor(R0*H0.height);if(N===void 0)N=q(L0,P0);let W0=M?q(L0,P0):N;return W0.width=L0,W0.height=P0,W0.getContext("2d").drawImage(w,0,0,L0,P0),i0("WebGLRenderer: Texture has been resized from ("+H0.width+"x"+H0.height+") to ("+L0+"x"+P0+")."),W0}else{if("data"in w)i0("WebGLRenderer: Image in DataTexture is too big ("+H0.width+"x"+H0.height+").");return w}return w}function I(w){return w.generateMipmaps}function A(w){J.generateMipmap(w)}function _(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function y(w,M,r,R0,H0,L0=!1){if(w!==null){if(J[w]!==void 0)return J[w];i0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let P0;if(R0){if(P0=Q.get("EXT_texture_norm16"),!P0)i0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W0=M;if(M===J.RED){if(r===J.FLOAT)W0=J.R32F;if(r===J.HALF_FLOAT)W0=J.R16F;if(r===J.UNSIGNED_BYTE)W0=J.R8;if(r===J.UNSIGNED_SHORT&&P0)W0=P0.R16_EXT;if(r===J.SHORT&&P0)W0=P0.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(r===J.UNSIGNED_BYTE)W0=J.R8UI;if(r===J.UNSIGNED_SHORT)W0=J.R16UI;if(r===J.UNSIGNED_INT)W0=J.R32UI;if(r===J.BYTE)W0=J.R8I;if(r===J.SHORT)W0=J.R16I;if(r===J.INT)W0=J.R32I}if(M===J.RG){if(r===J.FLOAT)W0=J.RG32F;if(r===J.HALF_FLOAT)W0=J.RG16F;if(r===J.UNSIGNED_BYTE)W0=J.RG8;if(r===J.UNSIGNED_SHORT&&P0)W0=P0.RG16_EXT;if(r===J.SHORT&&P0)W0=P0.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(r===J.UNSIGNED_BYTE)W0=J.RG8UI;if(r===J.UNSIGNED_SHORT)W0=J.RG16UI;if(r===J.UNSIGNED_INT)W0=J.RG32UI;if(r===J.BYTE)W0=J.RG8I;if(r===J.SHORT)W0=J.RG16I;if(r===J.INT)W0=J.RG32I}if(M===J.RGB_INTEGER){if(r===J.UNSIGNED_BYTE)W0=J.RGB8UI;if(r===J.UNSIGNED_SHORT)W0=J.RGB16UI;if(r===J.UNSIGNED_INT)W0=J.RGB32UI;if(r===J.BYTE)W0=J.RGB8I;if(r===J.SHORT)W0=J.RGB16I;if(r===J.INT)W0=J.RGB32I}if(M===J.RGBA_INTEGER){if(r===J.UNSIGNED_BYTE)W0=J.RGBA8UI;if(r===J.UNSIGNED_SHORT)W0=J.RGBA16UI;if(r===J.UNSIGNED_INT)W0=J.RGBA32UI;if(r===J.BYTE)W0=J.RGBA8I;if(r===J.SHORT)W0=J.RGBA16I;if(r===J.INT)W0=J.RGBA32I}if(M===J.RGB){if(r===J.UNSIGNED_SHORT&&P0)W0=P0.RGB16_EXT;if(r===J.SHORT&&P0)W0=P0.RGB16_SNORM_EXT;if(r===J.UNSIGNED_INT_5_9_9_9_REV)W0=J.RGB9_E5;if(r===J.UNSIGNED_INT_10F_11F_11F_REV)W0=J.R11F_G11F_B10F}if(M===J.RGBA){let G0=L0?VZ:UJ.getTransfer(H0);if(r===J.FLOAT)W0=J.RGBA32F;if(r===J.HALF_FLOAT)W0=J.RGBA16F;if(r===J.UNSIGNED_BYTE)W0=G0===MJ?J.SRGB8_ALPHA8:J.RGBA8;if(r===J.UNSIGNED_SHORT&&P0)W0=P0.RGBA16_EXT;if(r===J.SHORT&&P0)W0=P0.RGBA16_SNORM_EXT;if(r===J.UNSIGNED_SHORT_4_4_4_4)W0=J.RGBA4;if(r===J.UNSIGNED_SHORT_5_5_5_1)W0=J.RGB5_A1}if(W0===J.R16F||W0===J.R32F||W0===J.RG16F||W0===J.RG32F||W0===J.RGBA16F||W0===J.RGBA32F)Q.get("EXT_color_buffer_float");return W0}function E(w,M){let r;if(w){if(M===null||M===d9||M===Y8)r=J.DEPTH24_STENCIL8;else if(M===T9)r=J.DEPTH32F_STENCIL8;else if(M===E7)r=J.DEPTH24_STENCIL8,i0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===d9||M===Y8)r=J.DEPTH_COMPONENT24;else if(M===T9)r=J.DEPTH_COMPONENT32F;else if(M===E7)r=J.DEPTH_COMPONENT16;return r}function R(w,M){if(I(w)===!0||w.isFramebufferTexture&&w.minFilter!==u9&&w.minFilter!==Z9)return Math.log2(Math.max(M.width,M.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return M.mipmaps.length;else return 1}function T(w){let M=new WeakRef(w);K.get(w).__ref=M,V.add(M),k.register(w,M,M)}function g(w){let M=K.get(w).__ref;if(M===void 0)return;V.delete(M),k.unregister(M)}function b(w){X0(w.target)}function h(w){P(w.target)}function X0(w){if(w.removeEventListener("dispose",b),g(w),n(w),w.isVideoTexture)D.delete(w);if(w.isHTMLTexture)O.delete(w)}function P(w){w.removeEventListener("dispose",h),g(w),s(w)}function v(){for(let w of V){let M=w.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)P(M);else X0(M)}V.clear(),O.clear()}function n(w){let M=K.get(w);if(M.__webglInit===void 0)return;let r=w.source,R0=F.get(r);if(R0){let H0=R0[M.__cacheKey];if(H0.usedTimes--,H0.usedTimes===0)x(w);if(Object.keys(R0).length===0)F.delete(r)}K.remove(w)}function x(w){let M=K.get(w);J.deleteTexture(M.__webglTexture);let r=w.source,R0=F.get(r);delete R0[M.__cacheKey],X.memory.textures--}function s(w){let M=K.get(w);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let r=w.depthTexture;if(r&&r.renderTarget===w)X0(r);if(w.isWebGLCubeRenderTarget)for(let H0=0;H0<6;H0++){if(Array.isArray(M.__webglFramebuffer[H0]))for(let L0=0;L0<M.__webglFramebuffer[H0].length;L0++)J.deleteFramebuffer(M.__webglFramebuffer[H0][L0]);else J.deleteFramebuffer(M.__webglFramebuffer[H0]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[H0])}else{if(Array.isArray(M.__webglFramebuffer))for(let H0=0;H0<M.__webglFramebuffer.length;H0++)J.deleteFramebuffer(M.__webglFramebuffer[H0]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let H0=0;H0<M.__webglColorRenderbuffer.length;H0++)if(M.__webglColorRenderbuffer[H0])J.deleteRenderbuffer(M.__webglColorRenderbuffer[H0])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let R0=w.textures;for(let H0=0,L0=R0.length;H0<L0;H0++){let P0=K.get(R0[H0]);if(P0.__webglTexture)J.deleteTexture(P0.__webglTexture),X.memory.textures--;K.remove(R0[H0])}K.remove(w)}let S=0;function Q0(){S=0}function Z0(){return S}function C(w){S=w}function z(){let w=S;if(w>=W.maxTextures)i0("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+W.maxTextures);return S+=1,w}function c(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function f(w,M){let r=K.get(w);if(w.isVideoTexture)S0(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&r.__version!==w.version){let R0=w.image;if(R0===null)i0("WebGLRenderer: Texture marked for update but no image data found.");else if(R0.complete===!1)i0("WebGLRenderer: Texture marked for update but image is incomplete");else{j(r,w,M);return}}else if(w.isExternalTexture)r.__webglTexture=w.sourceTexture?w.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,r.__webglTexture,J.TEXTURE0+M)}function i(w,M){let r=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&r.__version!==w.version){j(r,w,M);return}else if(w.isExternalTexture)r.__webglTexture=w.sourceTexture?w.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,r.__webglTexture,J.TEXTURE0+M)}function K0(w,M){let r=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&r.__version!==w.version){j(r,w,M);return}Z.bindTexture(J.TEXTURE_3D,r.__webglTexture,J.TEXTURE0+M)}function o(w,M){let r=K.get(w);if(w.version>0&&r.__version!==w.version){_0(r,w,M);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,r.__webglTexture,J.TEXTURE0+M)}let Y0={[q7]:J.REPEAT,[F6]:J.CLAMP_TO_EDGE,[BW]:J.MIRRORED_REPEAT},E0={[u9]:J.NEAREST,[_W]:J.NEAREST_MIPMAP_NEAREST,[F7]:J.NEAREST_MIPMAP_LINEAR,[Z9]:J.LINEAR,[E6]:J.LINEAR_MIPMAP_NEAREST,[l9]:J.LINEAR_MIPMAP_LINEAR},F0={[SW]:J.NEVER,[BZ]:J.ALWAYS,[jW]:J.LESS,[MZ]:J.LEQUAL,[vW]:J.EQUAL,[LZ]:J.GEQUAL,[fW]:J.GREATER,[yW]:J.NOTEQUAL};function D0(w,M){if(M.type===T9&&Q.has("OES_texture_float_linear")===!1&&(M.magFilter===Z9||M.magFilter===E6||M.magFilter===F7||M.magFilter===l9||M.minFilter===Z9||M.minFilter===E6||M.minFilter===F7||M.minFilter===l9))i0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,Y0[M.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,Y0[M.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,Y0[M.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,E0[M.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,E0[M.minFilter]),M.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,F0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===u9)return;if(M.minFilter!==F7&&M.minFilter!==l9)return;if(M.type===T9&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||K.get(M).__currentAnisotropy){let r=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,W.getMaxAnisotropy())),K.get(M).__currentAnisotropy=M.anisotropy}}}function m(w,M){let r=!1;if(w.__webglInit===void 0)w.__webglInit=!0,M.addEventListener("dispose",b),T(M);let R0=M.source,H0=F.get(R0);if(H0===void 0)H0={},F.set(R0,H0);let L0=c(M);if(L0!==w.__cacheKey){if(H0[L0]===void 0)H0[L0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,r=!0;H0[L0].usedTimes++;let P0=H0[w.__cacheKey];if(P0!==void 0){if(H0[w.__cacheKey].usedTimes--,P0.usedTimes===0)x(M)}w.__cacheKey=L0,w.__webglTexture=H0[L0].texture}return r}function N0(w,M,r){return Math.floor(Math.floor(w/r)/M)}function u(w,M,r,R0){let L0=w.updateRanges;if(L0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,r,R0,M.data);else{L0.sort((p,q0)=>p.start-q0.start);let P0=0;for(let p=1;p<L0.length;p++){let q0=L0[P0],U0=L0[p],k0=q0.start+q0.count,A0=N0(U0.start,M.width,4),C0=N0(q0.start,M.width,4);if(U0.start<=k0+1&&A0===C0&&N0(U0.start+U0.count-1,M.width,4)===A0)q0.count=Math.max(q0.count,U0.start+U0.count-q0.start);else++P0,L0[P0]=U0}L0.length=P0+1;let W0=Z.getParameter(J.UNPACK_ROW_LENGTH),G0=Z.getParameter(J.UNPACK_SKIP_PIXELS),I0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let p=0,q0=L0.length;p<q0;p++){let U0=L0[p],k0=Math.floor(U0.start/4),A0=Math.ceil(U0.count/4),C0=k0%M.width,n0=Math.floor(k0/M.width),d0=A0,v0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,C0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,n0),Z.texSubImage2D(J.TEXTURE_2D,0,C0,n0,d0,1,r,R0,M.data)}w.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,W0),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,G0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,I0)}}function j(w,M,r){let R0=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)R0=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)R0=J.TEXTURE_3D;let H0=m(w,M),L0=M.source;Z.bindTexture(R0,w.__webglTexture,J.TEXTURE0+r);let P0=K.get(L0);if(L0.version!==P0.__version||H0===!0){if(Z.activeTexture(J.TEXTURE0+r),(typeof ImageBitmap!=="undefined"&&M.image instanceof ImageBitmap)===!1){let v0=UJ.getPrimaries(UJ.workingColorSpace),s0=M.colorSpace===N8?null:UJ.getPrimaries(M.colorSpace),JJ=M.colorSpace===N8||v0===s0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,JJ)}Z.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let G0=L(M.image,!1,W.maxTextureSize);G0=g0(M,G0);let I0=$.convert(M.format,M.colorSpace),p=$.convert(M.type),q0=y(M.internalFormat,I0,p,M.normalized,M.colorSpace,M.isVideoTexture);D0(R0,M);let U0,k0=M.mipmaps,A0=M.isVideoTexture!==!0,C0=P0.__version===void 0||H0===!0,n0=L0.dataReady,d0=R(M,G0);if(M.isDepthTexture){if(q0=E(M.format===c9,M.type),C0)if(A0)Z.texStorage2D(J.TEXTURE_2D,1,q0,G0.width,G0.height);else Z.texImage2D(J.TEXTURE_2D,0,q0,G0.width,G0.height,0,I0,p,null)}else if(M.isDataTexture)if(k0.length>0){if(A0&&C0)Z.texStorage2D(J.TEXTURE_2D,d0,q0,k0[0].width,k0[0].height);for(let v0=0,s0=k0.length;v0<s0;v0++)if(U0=k0[v0],A0){if(n0)Z.texSubImage2D(J.TEXTURE_2D,v0,0,0,U0.width,U0.height,I0,p,U0.data)}else Z.texImage2D(J.TEXTURE_2D,v0,q0,U0.width,U0.height,0,I0,p,U0.data);M.generateMipmaps=!1}else if(A0){if(C0)Z.texStorage2D(J.TEXTURE_2D,d0,q0,G0.width,G0.height);if(n0)u(M,G0,I0,p)}else Z.texImage2D(J.TEXTURE_2D,0,q0,G0.width,G0.height,0,I0,p,G0.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(A0&&C0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,d0,q0,k0[0].width,k0[0].height,G0.depth);for(let v0=0,s0=k0.length;v0<s0;v0++)if(U0=k0[v0],M.format!==C9)if(I0!==null)if(A0){if(n0)if(M.layerUpdates.size>0){let JJ=nZ(U0.width,U0.height,M.format,M.type);for(let f0 of M.layerUpdates){let RJ=U0.data.subarray(f0*JJ/U0.data.BYTES_PER_ELEMENT,(f0+1)*JJ/U0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,v0,0,0,f0,U0.width,U0.height,1,I0,RJ)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,v0,0,0,0,U0.width,U0.height,G0.depth,I0,U0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,v0,q0,U0.width,U0.height,G0.depth,0,U0.data,0,0);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(A0){if(n0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,v0,0,0,0,U0.width,U0.height,G0.depth,I0,p,U0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,v0,q0,U0.width,U0.height,G0.depth,0,I0,p,U0.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(A0&&C0)Z.texStorage2D(J.TEXTURE_2D,d0,q0,k0[0].width,k0[0].height);for(let v0=0,s0=k0.length;v0<s0;v0++)if(U0=k0[v0],M.format!==C9)if(I0!==null)if(A0){if(n0)Z.compressedTexSubImage2D(J.TEXTURE_2D,v0,0,0,U0.width,U0.height,I0,U0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,v0,q0,U0.width,U0.height,0,U0.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(A0){if(n0)Z.texSubImage2D(J.TEXTURE_2D,v0,0,0,U0.width,U0.height,I0,p,U0.data)}else Z.texImage2D(J.TEXTURE_2D,v0,q0,U0.width,U0.height,0,I0,p,U0.data)}else if(M.isDataArrayTexture)if(A0){if(C0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,d0,q0,G0.width,G0.height,G0.depth);if(n0)if(M.layerUpdates.size>0){let v0=nZ(G0.width,G0.height,M.format,M.type);for(let s0 of M.layerUpdates){let JJ=G0.data.subarray(s0*v0/G0.data.BYTES_PER_ELEMENT,(s0+1)*v0/G0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,s0,G0.width,G0.height,1,I0,p,JJ)}M.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,G0.width,G0.height,G0.depth,I0,p,G0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,q0,G0.width,G0.height,G0.depth,0,I0,p,G0.data);else if(M.isData3DTexture)if(A0){if(C0)Z.texStorage3D(J.TEXTURE_3D,d0,q0,G0.width,G0.height,G0.depth);if(n0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,G0.width,G0.height,G0.depth,I0,p,G0.data)}else Z.texImage3D(J.TEXTURE_3D,0,q0,G0.width,G0.height,G0.depth,0,I0,p,G0.data);else if(M.isFramebufferTexture){if(C0)if(A0)Z.texStorage2D(J.TEXTURE_2D,d0,q0,G0.width,G0.height);else{let{width:v0,height:s0}=G0;for(let JJ=0;JJ<d0;JJ++)Z.texImage2D(J.TEXTURE_2D,JJ,q0,v0,s0,0,I0,p,null),v0>>=1,s0>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in J){let v0=J.canvas;if(!v0.hasAttribute("layoutsubtree"))v0.setAttribute("layoutsubtree","true");if(G0.parentNode!==v0){v0.appendChild(G0),O.add(M),v0.onpaint=(s0)=>{let JJ=s0.changedElements;for(let f0 of O)if(JJ.includes(f0.image))f0.needsUpdate=!0},v0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,G0);else{let{RGBA:JJ,RGBA:f0,UNSIGNED_BYTE:RJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,JJ,f0,RJ,G0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(k0.length>0){if(A0&&C0){let v0=BJ(k0[0]);Z.texStorage2D(J.TEXTURE_2D,d0,q0,v0.width,v0.height)}for(let v0=0,s0=k0.length;v0<s0;v0++)if(U0=k0[v0],A0){if(n0)Z.texSubImage2D(J.TEXTURE_2D,v0,0,0,I0,p,U0)}else Z.texImage2D(J.TEXTURE_2D,v0,q0,I0,p,U0);M.generateMipmaps=!1}else if(A0){if(C0){let v0=BJ(G0);Z.texStorage2D(J.TEXTURE_2D,d0,q0,v0.width,v0.height)}if(n0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,I0,p,G0)}else Z.texImage2D(J.TEXTURE_2D,0,q0,I0,p,G0);if(I(M)&&M.mipmapsAutoUpdate===!0)A(R0);if(P0.__version=L0.version,M.onUpdate)M.onUpdate(M)}w.__version=M.version}function _0(w,M,r){if(M.image.length!==6)return;let R0=m(w,M),H0=M.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+r);let L0=K.get(H0);if(H0.version!==L0.__version||R0===!0){Z.activeTexture(J.TEXTURE0+r);let P0=UJ.getPrimaries(UJ.workingColorSpace),W0=M.colorSpace===N8?null:UJ.getPrimaries(M.colorSpace),G0=M.colorSpace===N8||P0===W0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,G0);let I0=M.isCompressedTexture||M.image[0].isCompressedTexture,p=M.image[0]&&M.image[0].isDataTexture,q0=[];for(let f0=0;f0<6;f0++){if(!I0&&!p)q0[f0]=L(M.image[f0],!0,W.maxCubemapSize);else q0[f0]=p?M.image[f0].image:M.image[f0];q0[f0]=g0(M,q0[f0])}let U0=q0[0],k0=$.convert(M.format,M.colorSpace),A0=$.convert(M.type),C0=y(M.internalFormat,k0,A0,M.normalized,M.colorSpace),n0=M.isVideoTexture!==!0,d0=L0.__version===void 0||R0===!0,v0=H0.dataReady,s0=R(M,U0);D0(J.TEXTURE_CUBE_MAP,M);let JJ;if(M.isDepthTexture){if(C0=E(M.format===c9,M.type),d0)if(n0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,C0,U0.width,U0.height);else for(let f0=0;f0<6;f0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,0,C0,U0.width,U0.height,0,k0,A0,null)}else if(I0){if(n0&&d0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,s0,C0,U0.width,U0.height);for(let f0=0;f0<6;f0++){JJ=q0[f0].mipmaps;for(let RJ=0;RJ<JJ.length;RJ++){let SJ=JJ[RJ];if(M.format!==C9)if(k0!==null)if(n0){if(v0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ,0,0,SJ.width,SJ.height,k0,SJ.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ,C0,SJ.width,SJ.height,0,SJ.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(v0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ,0,0,SJ.width,SJ.height,k0,A0,SJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ,C0,SJ.width,SJ.height,0,k0,A0,SJ.data)}}}else{if(JJ=M.mipmaps,n0&&d0){if(JJ.length>0)s0++;let f0=BJ(q0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,s0,C0,f0.width,f0.height)}for(let f0=0;f0<6;f0++)if(p){if(n0){if(v0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,0,0,0,q0[f0].width,q0[f0].height,k0,A0,q0[f0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,0,C0,q0[f0].width,q0[f0].height,0,k0,A0,q0[f0].data);for(let RJ=0;RJ<JJ.length;RJ++){let M9=JJ[RJ].image[f0].image;if(n0){if(v0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ+1,0,0,M9.width,M9.height,k0,A0,M9.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ+1,C0,M9.width,M9.height,0,k0,A0,M9.data)}}else{if(n0){if(v0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,0,0,0,k0,A0,q0[f0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,0,C0,k0,A0,q0[f0]);for(let RJ=0;RJ<JJ.length;RJ++){let SJ=JJ[RJ];if(n0){if(v0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ+1,0,0,k0,A0,SJ.image[f0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+f0,RJ+1,C0,k0,A0,SJ.image[f0])}}}if(I(M)&&M.mipmapsAutoUpdate===!0)A(J.TEXTURE_CUBE_MAP);if(L0.__version=H0.version,M.onUpdate)M.onUpdate(M)}w.__version=M.version}function O0(w,M,r,R0,H0,L0){let P0=$.convert(r.format,r.colorSpace),W0=$.convert(r.type),G0=y(r.internalFormat,P0,W0,r.normalized,r.colorSpace),I0=K.get(M),p=K.get(r);if(p.__renderTarget=M,!I0.__hasExternalTextures){let q0=Math.max(1,M.width>>L0),U0=Math.max(1,M.height>>L0);if(H0===J.TEXTURE_3D||H0===J.TEXTURE_2D_ARRAY)Z.texImage3D(H0,L0,G0,q0,U0,M.depth,0,P0,W0,null);else Z.texImage2D(H0,L0,G0,q0,U0,0,P0,W0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,w),B0(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,R0,H0,p.__webglTexture,0,w0(M));else if(H0===J.TEXTURE_2D||H0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&H0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,R0,H0,p.__webglTexture,L0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function V0(w,M,r){if(J.bindRenderbuffer(J.RENDERBUFFER,w),M.depthBuffer){let R0=M.depthTexture,H0=R0&&R0.isDepthTexture?R0.type:null,L0=E(M.stencilBuffer,H0),P0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B0(M))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,w0(M),L0,M.width,M.height);else if(r)J.renderbufferStorageMultisample(J.RENDERBUFFER,w0(M),L0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,L0,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,P0,J.RENDERBUFFER,w)}else{let R0=M.textures;for(let H0=0;H0<R0.length;H0++){let L0=R0[H0],P0=$.convert(L0.format,L0.colorSpace),W0=$.convert(L0.type),G0=y(L0.internalFormat,P0,W0,L0.normalized,L0.colorSpace);if(B0(M))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,w0(M),G0,M.width,M.height);else if(r)J.renderbufferStorageMultisample(J.RENDERBUFFER,w0(M),G0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,G0,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function b0(w,M,r){let R0=M.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H0=K.get(M.depthTexture);H0.__renderTarget=M;let L0=R0?M.depthTexture.image[0]:M.depthTexture.image;if(!H0.__webglTexture||L0.width!==M.width||L0.height!==M.height)L0.width=M.width,L0.height=M.height,M.depthTexture.needsUpdate=!0;if(R0)o(M.depthTexture,0);else f(M.depthTexture,0);let P0=H0.__webglTexture,W0=w0(M),G0=R0?J.TEXTURE_CUBE_MAP_POSITIVE_X+r:J.TEXTURE_2D,I0=M.depthTexture.format===c9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===m8)if(B0(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,I0,G0,P0,0,W0);else J.framebufferTexture2D(J.FRAMEBUFFER,I0,G0,P0,0);else if(M.depthTexture.format===c9)if(B0(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,I0,G0,P0,0,W0);else J.framebufferTexture2D(J.FRAMEBUFFER,I0,G0,P0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function u0(w){let M=K.get(w),r=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let R0=w.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(R0){let H0=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,R0.removeEventListener("dispose",H0)};R0.addEventListener("dispose",H0),M.__depthDisposeCallback=H0}M.__boundDepthTexture=R0}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(r)for(let R0=0;R0<6;R0++)b0(M.__webglFramebuffer[R0],w,R0);else if(w.texture.mipmaps.length>0)b0(M.__webglFramebuffer[0],w,0);else b0(M.__webglFramebuffer,w,0);else if(r){M.__webglDepthbuffer=[];for(let R0=0;R0<6;R0++)if(Z.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[R0]),M.__webglDepthbuffer[R0]===void 0)M.__webglDepthbuffer[R0]=J.createRenderbuffer(),V0(M.__webglDepthbuffer[R0],w,!1);else{let H0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,L0=M.__webglDepthbuffer[R0];J.bindRenderbuffer(J.RENDERBUFFER,L0),J.framebufferRenderbuffer(J.FRAMEBUFFER,H0,J.RENDERBUFFER,L0)}}else{if(w.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),V0(M.__webglDepthbuffer,w,!1);else{let H0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,L0=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,L0),J.framebufferRenderbuffer(J.FRAMEBUFFER,H0,J.RENDERBUFFER,L0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function o0(w,M,r){let R0=K.get(w);if(M!==void 0)O0(R0.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(r!==void 0)u0(w)}function l(w){let M=w.texture,r=K.get(w),R0=K.get(M);w.addEventListener("dispose",h),T(w);let H0=w.textures,L0=w.isWebGLCubeRenderTarget===!0,P0=H0.length>1;if(!P0){if(R0.__webglTexture===void 0)R0.__webglTexture=J.createTexture();R0.__version=M.version,X.memory.textures++}if(L0){r.__webglFramebuffer=[];for(let W0=0;W0<6;W0++)if(M.mipmaps.length>0){r.__webglFramebuffer[W0]=[];for(let G0=0;G0<M.mipmaps.length;G0++)r.__webglFramebuffer[W0][G0]=J.createFramebuffer()}else r.__webglFramebuffer[W0]=J.createFramebuffer()}else{if(M.mipmaps.length>0){r.__webglFramebuffer=[];for(let W0=0;W0<M.mipmaps.length;W0++)r.__webglFramebuffer[W0]=J.createFramebuffer()}else r.__webglFramebuffer=J.createFramebuffer();if(P0)for(let W0=0,G0=H0.length;W0<G0;W0++){let I0=K.get(H0[W0]);if(I0.__webglTexture===void 0)I0.__webglTexture=J.createTexture(),X.memory.textures++}if(w.samples>0&&B0(w)===!1){r.__webglMultisampledFramebuffer=J.createFramebuffer(),r.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let W0=0;W0<H0.length;W0++){let G0=H0[W0];r.__webglColorRenderbuffer[W0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,r.__webglColorRenderbuffer[W0]);let I0=$.convert(G0.format,G0.colorSpace),p=$.convert(G0.type),q0=y(G0.internalFormat,I0,p,G0.normalized,G0.colorSpace,w.isXRRenderTarget===!0),U0=w0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,U0,q0,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.RENDERBUFFER,r.__webglColorRenderbuffer[W0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)r.__webglDepthRenderbuffer=J.createRenderbuffer(),V0(r.__webglDepthRenderbuffer,w,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(L0){Z.bindTexture(J.TEXTURE_CUBE_MAP,R0.__webglTexture),D0(J.TEXTURE_CUBE_MAP,M);for(let W0=0;W0<6;W0++)if(M.mipmaps.length>0)for(let G0=0;G0<M.mipmaps.length;G0++)O0(r.__webglFramebuffer[W0][G0],w,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,G0);else O0(r.__webglFramebuffer[W0],w,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0);if(I(M))A(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);Z.unbindTexture()}else if(P0){for(let W0=0,G0=H0.length;W0<G0;W0++){let I0=H0[W0],p=K.get(I0),q0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)q0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(q0,p.__webglTexture),D0(q0,I0),O0(r.__webglFramebuffer,w,I0,J.COLOR_ATTACHMENT0+W0,q0,0),I(I0))A(q0)}Z.unbindTexture()}else{let W0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(W0,R0.__webglTexture),D0(W0,M),M.mipmaps.length>0)for(let G0=0;G0<M.mipmaps.length;G0++)O0(r.__webglFramebuffer[G0],w,M,J.COLOR_ATTACHMENT0,W0,G0);else O0(r.__webglFramebuffer,w,M,J.COLOR_ATTACHMENT0,W0,0);if(I(M))A(W0);else if(M.mipmaps.length>0)J.texParameteri(W0,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);Z.unbindTexture()}if(w.depthBuffer)u0(w)}function FJ(w){let M=w.textures;for(let r=0,R0=M.length;r<R0;r++){let H0=M[r];if(I(H0)&&H0.mipmapsAutoUpdate===!0){let L0=_(w),P0=K.get(H0).__webglTexture;Z.bindTexture(L0,P0),A(L0),Z.unbindTexture()}}}let KJ=[];function kJ(w){if(w.samples>0){if(B0(w)===!1){let{textures:M,width:r,height:R0}=w,H0=J.COLOR_BUFFER_BIT,L0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,P0=K.get(w),W0=M.length>1;if(W0)for(let I0=0;I0<M.length;I0++)Z.bindFramebuffer(J.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,P0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,P0.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,P0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,P0.__webglFramebuffer);for(let I0=0;I0<M.length;I0++){if(w.resolveDepthBuffer){if(w.depthBuffer)H0|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)H0|=J.STENCIL_BUFFER_BIT}if(W0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,P0.__webglColorRenderbuffer[I0]);let p=K.get(M[I0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,p,0)}if(J.blitFramebuffer(0,0,r,R0,0,0,r,R0,H0,J.NEAREST),Y===!0){if(KJ.length=0,KJ.push(J.COLOR_ATTACHMENT0+I0),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)KJ.push(L0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,KJ)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),W0)for(let I0=0;I0<M.length;I0++){Z.bindFramebuffer(J.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,P0.__webglColorRenderbuffer[I0]);let p=K.get(M[I0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,P0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,p,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,P0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Y){let M=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function w0(w){return Math.min(W.maxSamples,w.samples)}function B0(w){let M=K.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function S0(w){let M=X.render.frame;if(D.get(w)!==M)D.set(w,M),w.update()}function g0(w,M){let{colorSpace:r,format:R0,type:H0}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return M;if(r!==RZ&&r!==N8)if(UJ.getTransfer(r)===MJ){if(R0!==C9||H0!==N9)i0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else a0("WebGLTextures: Unsupported texture color space:",r);return M}function BJ(w){if(typeof HTMLImageElement!=="undefined"&&w instanceof HTMLImageElement)H.width=w.naturalWidth||w.width,H.height=w.naturalHeight||w.height;else if(typeof VideoFrame!=="undefined"&&w instanceof VideoFrame)H.width=w.displayWidth,H.height=w.displayHeight;else H.width=w.width,H.height=w.height;return H}this.allocateTextureUnit=z,this.resetTextureUnits=Q0,this.getTextureUnits=Z0,this.setTextureUnits=C,this.setTexture2D=f,this.setTexture2DArray=i,this.setTexture3D=K0,this.setTextureCube=o,this.rebindTextures=o0,this.setupRenderTarget=l,this.updateRenderTargetMipmap=FJ,this.updateMultisampleRenderTarget=kJ,this.setupDepthRenderbuffer=u0,this.setupFrameBufferTexture=O0,this.useMultisampledRTT=B0,this.dispose=v}function GN(J,Q){function Z(K,W=N8){let $,X=UJ.getTransfer(W);if(K===N9)return J.UNSIGNED_BYTE;if(K===yQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===bQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===IW)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===PW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===kW)return J.BYTE;if(K===AW)return J.SHORT;if(K===E7)return J.UNSIGNED_SHORT;if(K===fQ)return J.INT;if(K===d9)return J.UNSIGNED_INT;if(K===T9)return J.FLOAT;if(K===E9)return J.HALF_FLOAT;if(K===zW)return J.ALPHA;if(K===TW)return J.RGB;if(K===C9)return J.RGBA;if(K===m8)return J.DEPTH_COMPONENT;if(K===c9)return J.DEPTH_STENCIL;if(K===CW)return J.RED;if(K===hQ)return J.RED_INTEGER;if(K===H8)return J.RG;if(K===xQ)return J.RG_INTEGER;if(K===gQ)return J.RGBA_INTEGER;if(K===O6||K===D6||K===R6||K===V6)if(X===MJ)if($=Q.get("WEBGL_compressed_texture_s3tc_srgb"),$!==null){if(K===O6)return $.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===D6)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===R6)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===V6)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if($=Q.get("WEBGL_compressed_texture_s3tc"),$!==null){if(K===O6)return $.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===D6)return $.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===R6)return $.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===V6)return $.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===pQ||K===mQ||K===uQ||K===lQ)if($=Q.get("WEBGL_compressed_texture_pvrtc"),$!==null){if(K===pQ)return $.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===mQ)return $.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===uQ)return $.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===lQ)return $.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===dQ||K===cQ||K===nQ||K===sQ||K===iQ||K===M6||K===oQ)if($=Q.get("WEBGL_compressed_texture_etc"),$!==null){if(K===dQ||K===cQ)return X===MJ?$.COMPRESSED_SRGB8_ETC2:$.COMPRESSED_RGB8_ETC2;if(K===nQ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:$.COMPRESSED_RGBA8_ETC2_EAC;if(K===sQ)return $.COMPRESSED_R11_EAC;if(K===iQ)return $.COMPRESSED_SIGNED_R11_EAC;if(K===M6)return $.COMPRESSED_RG11_EAC;if(K===oQ)return $.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===aQ||K===rQ||K===tQ||K===eQ||K===JZ||K===QZ||K===ZZ||K===KZ||K===WZ||K===$Z||K===XZ||K===UZ||K===YZ||K===HZ)if($=Q.get("WEBGL_compressed_texture_astc"),$!==null){if(K===aQ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:$.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===rQ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:$.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===tQ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:$.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===eQ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:$.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===JZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:$.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===QZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:$.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===ZZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:$.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===KZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:$.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===WZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:$.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===$Z)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:$.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===XZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:$.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===UZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:$.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===YZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:$.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===HZ)return X===MJ?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:$.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===NZ||K===GZ||K===qZ)if($=Q.get("EXT_texture_compression_bptc"),$!==null){if(K===NZ)return X===MJ?$.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:$.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===GZ)return $.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===qZ)return $.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===FZ||K===EZ||K===L6||K===OZ)if($=Q.get("EXT_texture_compression_rgtc"),$!==null){if(K===FZ)return $.COMPRESSED_RED_RGTC1_EXT;if(K===EZ)return $.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===L6)return $.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===OZ)return $.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===Y8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:Z}}var qN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FN=`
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

}`;class f${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new y6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new y9({vertexShader:qN,fragmentShader:FN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new t(new oJ(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y$ extends w9{constructor(J,Q){super();let Z=this,K=null,W=1,$=null,X="local-floor",U=1,Y=null,H=null,D=null,O=null,N=null,F=null,V=typeof XRWebGLBinding!=="undefined",k=new f$,G={},q=Q.getContextAttributes(),L=null,I=null,A=[],_=[],y=new r0,E=null,R=null,T=new iJ;T.viewport=new IJ;let g=new iJ;g.viewport=new IJ;let b=[T,g],h=new lZ,X0=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let c=A[z];if(c===void 0)c=new D7,A[z]=c;return c.getTargetRaySpace()},this.getControllerGrip=function(z){let c=A[z];if(c===void 0)c=new D7,A[z]=c;return c.getGripSpace()},this.getHand=function(z){let c=A[z];if(c===void 0)c=new D7,A[z]=c;return c.getHandSpace()};function v(z){let c=_.indexOf(z.inputSource);if(c===-1)return;let f=A[c];if(f!==void 0)f.update(z.inputSource,z.frame,Y||$),f.dispatchEvent({type:z.type,data:z.inputSource})}function n(){K.removeEventListener("select",v),K.removeEventListener("selectstart",v),K.removeEventListener("selectend",v),K.removeEventListener("squeeze",v),K.removeEventListener("squeezestart",v),K.removeEventListener("squeezeend",v),K.removeEventListener("end",n),K.removeEventListener("inputsourceschange",x);for(let z=0;z<A.length;z++){let c=_[z];if(c===null)continue;_[z]=null,A[z].disconnect(c)}X0=null,P=null,k.reset();for(let z in G)delete G[z];if(J.setRenderTarget(L),N=null,O=null,D=null,K=null,I=null,C.stop(),Z.isPresenting=!1,J.setPixelRatio(E),J.setSize(y.width,y.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){if(W=z,Z.isPresenting===!0)i0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){if(X=z,Z.isPresenting===!0)i0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||$},this.setReferenceSpace=function(z){Y=z},this.getBaseLayer=function(){return O!==null?O:N},this.getBinding=function(){if(D===null&&V)D=new XRWebGLBinding(K,Q);return D},this.getFrame=function(){return F},this.getSession=function(){return K},this.setSession=async function(z){if(K=z,K!==null){if(L=J.getRenderTarget(),K.addEventListener("select",v),K.addEventListener("selectstart",v),K.addEventListener("selectend",v),K.addEventListener("squeeze",v),K.addEventListener("squeezestart",v),K.addEventListener("squeezeend",v),K.addEventListener("end",n),K.addEventListener("inputsourceschange",x),q.xrCompatible!==!0)await Q.makeXRCompatible();if(E=J.getPixelRatio(),J.getSize(y),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let f={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:W};N=new XRWebGLLayer(K,Q,f),K.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),I=new K9(N.framebufferWidth,N.framebufferHeight,{format:C9,type:N9,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let f=null,i=null,K0=null;if(q.depth)K0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,f=q.stencil?c9:m8,i=q.stencil?Y8:d9;let o={colorFormat:Q.RGBA8,depthFormat:K0,scaleFactor:W};D=this.getBinding(),O=D.createProjectionLayer(o),K.updateRenderState({layers:[O]}),J.setPixelRatio(1),J.setSize(O.textureWidth,O.textureHeight,!1),I=new K9(O.textureWidth,O.textureHeight,{format:C9,type:N9,depthTexture:new s9(O.textureWidth,O.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,f),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:O.ignoreDepthValues===!1,resolveStencilBuffer:O.ignoreDepthValues===!1,storeMultisampledDepthBuffer:O.ignoreDepthValues===!1,storeMultisampledStencilBuffer:O.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(U),Y=null,$=await K.requestReferenceSpace(X),C.setContext(K),C.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function x(z){for(let c=0;c<z.removed.length;c++){let f=z.removed[c],i=_.indexOf(f);if(i>=0)_[i]=null,A[i].disconnect(f)}for(let c=0;c<z.added.length;c++){let f=z.added[c],i=_.indexOf(f);if(i===-1){for(let o=0;o<A.length;o++)if(o>=_.length){_.push(f),i=o;break}else if(_[o]===null){_[o]=f,i=o;break}if(i===-1)break}let K0=A[i];if(K0)K0.connect(f)}}function s(z,c){if(c===null)z.matrixWorld.copy(z.matrix);else z.matrixWorld.multiplyMatrices(c.matrixWorld,z.matrix);z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(K===null)return;let{near:c,far:f}=z;if(k.texture!==null){if(k.depthNear>0)c=k.depthNear;if(k.depthFar>0)f=k.depthFar}if(h.near=g.near=T.near=c,h.far=g.far=T.far=f,X0!==h.near||P!==h.far)K.updateRenderState({depthNear:h.near,depthFar:h.far}),X0=h.near,P=h.far;h.layers.mask=z.layers.mask|6,T.layers.mask=h.layers.mask&-5,g.layers.mask=h.layers.mask&-3;let i=z.parent,K0=h.cameras;s(h,i);for(let o=0;o<K0.length;o++)s(K0[o],i);if(h.projectionMatrix.copy(T.projectionMatrix),h.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&z.isPerspectiveCamera)R={camera:z,fov:z.fov,zoom:z.zoom};S(z,h,i)};function S(z,c,f){if(f===null)z.matrix.copy(c.matrixWorld);else z.matrix.copy(f.matrixWorld),z.matrix.invert(),z.matrix.multiply(c.matrixWorld);if(z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(c.projectionMatrix),z.projectionMatrixInverse.copy(c.projectionMatrixInverse),z.isPerspectiveCamera)z.fov=U6*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(O===null&&N===null)return;return U},this.setFoveation=function(z){if(U=z,O!==null)O.fixedFoveation=z;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=z},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(h)},this.getCameraTexture=function(z){return G[z]};let Q0=null;function Z0(z,c){if(H=c.getViewerPose(Y||$),F=c,H!==null){let f=H.views;if(N!==null)J.setRenderTargetFramebuffer(I,N.framebuffer),J.setRenderTarget(I);let i=!1;if(f.length!==h.cameras.length)h.cameras.length=0,i=!0;for(let E0=0;E0<f.length;E0++){let F0=f[E0],D0=null;if(N!==null)D0=N.getViewport(F0);else{let N0=D.getViewSubImage(O,F0);if(D0=N0.viewport,E0===0)J.setRenderTargetTextures(I,N0.colorTexture,N0.depthStencilTexture),J.setRenderTarget(I)}let m=b[E0];if(m===void 0)m=new iJ,m.layers.enable(E0),m.viewport=new IJ,b[E0]=m;if(m.matrix.fromArray(F0.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.projectionMatrix.fromArray(F0.projectionMatrix),m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),m.viewport.set(D0.x,D0.y,D0.width,D0.height),E0===0)h.matrix.copy(m.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(i===!0)h.cameras.push(m)}let K0=K.enabledFeatures;if(K0&&K0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&V){D=Z.getBinding();let E0=D.getDepthInformation(f[0]);if(E0&&E0.isValid&&E0.texture)k.init(E0,K.renderState)}if(K0&&K0.includes("camera-access")&&V){J.state.unbindTexture(),D=Z.getBinding();for(let E0=0;E0<f.length;E0++){let F0=f[E0].camera;if(F0){let D0=G[F0];if(!D0)D0=new y6,G[F0]=D0;let m=D.getCameraImage(F0);D0.sourceTexture=m}}}}for(let f=0;f<A.length;f++){let i=_[f],K0=A[f];if(i!==null&&K0!==void 0)K0.update(i,c,Y||$)}if(Q0)Q0(z,c);if(c.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:c});F=null}let C=new M$;C.setAnimationLoop(Z0),this.setAnimationLoop=function(z){Q0=z},this.dispose=function(){}}}var EN=new OJ,b$=new t0;b$.set(-1,0,0,0,1,0,0,0,1);function ON(J,Q){function Z(G,q){if(G.matrixAutoUpdate===!0)G.updateMatrix();q.value.copy(G.matrix)}function K(G,q){if(q.color.getRGB(G.fogColor.value,CZ(J)),q.isFog)G.fogNear.value=q.near,G.fogFar.value=q.far;else if(q.isFogExp2)G.fogDensity.value=q.density}function W(G,q,L,I,A){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)$(G,q);else if(q.isMeshLambertMaterial){if($(G,q),q.envMap)G.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)$(G,q),O(G,q);else if(q.isMeshPhongMaterial){if($(G,q),D(G,q),q.envMap)G.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if($(G,q),N(G,q),q.isMeshPhysicalMaterial)F(G,q,A)}else if(q.isMeshMatcapMaterial)$(G,q),V(G,q);else if(q.isMeshDepthMaterial)$(G,q);else if(q.isMeshDistanceMaterial)$(G,q),k(G,q);else if(q.isMeshNormalMaterial)$(G,q);else if(q.isLineBasicMaterial){if(X(G,q),q.isLineDashedMaterial)U(G,q)}else if(q.isPointsMaterial)Y(G,q,L,I);else if(q.isSpriteMaterial)H(G,q);else if(q.isShadowMaterial)G.color.value.copy(q.color),G.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function $(G,q){if(G.opacity.value=q.opacity,q.color)G.diffuse.value.copy(q.color);if(q.emissive)G.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)G.map.value=q.map,Z(q.map,G.mapTransform);if(q.alphaMap)G.alphaMap.value=q.alphaMap,Z(q.alphaMap,G.alphaMapTransform);if(q.bumpMap){if(G.bumpMap.value=q.bumpMap,Z(q.bumpMap,G.bumpMapTransform),G.bumpScale.value=q.bumpScale,q.side===aJ)G.bumpScale.value*=-1}if(q.normalMap){if(G.normalMap.value=q.normalMap,Z(q.normalMap,G.normalMapTransform),G.normalScale.value.copy(q.normalScale),q.side===aJ)G.normalScale.value.negate()}if(q.displacementMap)G.displacementMap.value=q.displacementMap,Z(q.displacementMap,G.displacementMapTransform),G.displacementScale.value=q.displacementScale,G.displacementBias.value=q.displacementBias;if(q.emissiveMap)G.emissiveMap.value=q.emissiveMap,Z(q.emissiveMap,G.emissiveMapTransform);if(q.specularMap)G.specularMap.value=q.specularMap,Z(q.specularMap,G.specularMapTransform);if(q.alphaTest>0)G.alphaTest.value=q.alphaTest;let L=Q.get(q),I=L.envMap,A=L.envMapRotation;if(I){if(G.envMap.value=I,G.envMapRotation.value.setFromMatrix4(EN.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)G.envMapRotation.value.premultiply(b$);G.reflectivity.value=q.reflectivity,G.ior.value=q.ior,G.refractionRatio.value=q.refractionRatio}if(q.lightMap)G.lightMap.value=q.lightMap,G.lightMapIntensity.value=q.lightMapIntensity,Z(q.lightMap,G.lightMapTransform);if(q.aoMap)G.aoMap.value=q.aoMap,G.aoMapIntensity.value=q.aoMapIntensity,Z(q.aoMap,G.aoMapTransform)}function X(G,q){if(G.diffuse.value.copy(q.color),G.opacity.value=q.opacity,q.map)G.map.value=q.map,Z(q.map,G.mapTransform)}function U(G,q){G.dashSize.value=q.dashSize,G.totalSize.value=q.dashSize+q.gapSize,G.scale.value=q.scale}function Y(G,q,L,I){if(G.diffuse.value.copy(q.color),G.opacity.value=q.opacity,G.size.value=q.size*L,G.scale.value=I*0.5,q.map)G.map.value=q.map,Z(q.map,G.uvTransform);if(q.alphaMap)G.alphaMap.value=q.alphaMap,Z(q.alphaMap,G.alphaMapTransform);if(q.alphaTest>0)G.alphaTest.value=q.alphaTest}function H(G,q){if(G.diffuse.value.copy(q.color),G.opacity.value=q.opacity,G.rotation.value=q.rotation,q.map)G.map.value=q.map,Z(q.map,G.mapTransform);if(q.alphaMap)G.alphaMap.value=q.alphaMap,Z(q.alphaMap,G.alphaMapTransform);if(q.alphaTest>0)G.alphaTest.value=q.alphaTest}function D(G,q){G.specular.value.copy(q.specular),G.shininess.value=Math.max(q.shininess,0.0001)}function O(G,q){if(q.gradientMap)G.gradientMap.value=q.gradientMap}function N(G,q){if(G.metalness.value=q.metalness,q.metalnessMap)G.metalnessMap.value=q.metalnessMap,Z(q.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=q.roughness,q.roughnessMap)G.roughnessMap.value=q.roughnessMap,Z(q.roughnessMap,G.roughnessMapTransform);if(q.envMap)G.envMapIntensity.value=q.envMapIntensity}function F(G,q,L){if(G.ior.value=q.ior,q.diffuseRoughness>0){if(G.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)G.diffuseRoughnessMap.value=q.diffuseRoughnessMap,Z(q.diffuseRoughnessMap,G.diffuseRoughnessMapTransform)}if(q.sheen>0){if(G.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),G.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)G.sheenColorMap.value=q.sheenColorMap,Z(q.sheenColorMap,G.sheenColorMapTransform);if(q.sheenRoughnessMap)G.sheenRoughnessMap.value=q.sheenRoughnessMap,Z(q.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(G.clearcoat.value=q.clearcoat,G.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)G.clearcoatMap.value=q.clearcoatMap,Z(q.clearcoatMap,G.clearcoatMapTransform);if(q.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,Z(q.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(G.clearcoatNormalMap.value=q.clearcoatNormalMap,Z(q.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===aJ)G.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)G.dispersion.value=q.dispersion;if(q.retroreflectivity>0)G.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(G.iridescence.value=q.iridescence,G.iridescenceIOR.value=q.iridescenceIOR,G.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,G.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)G.iridescenceMap.value=q.iridescenceMap,Z(q.iridescenceMap,G.iridescenceMapTransform);if(q.iridescenceThicknessMap)G.iridescenceThicknessMap.value=q.iridescenceThicknessMap,Z(q.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(q.transmission>0){if(G.transmission.value=q.transmission,G.transmissionSamplerMap.value=L.texture,G.transmissionSamplerSize.value.set(L.width,L.height),q.transmissionMap)G.transmissionMap.value=q.transmissionMap,Z(q.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=q.thickness,q.thicknessMap)G.thicknessMap.value=q.thicknessMap,Z(q.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=q.attenuationDistance,G.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(G.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)G.anisotropyMap.value=q.anisotropyMap,Z(q.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=q.specularIntensity,G.specularColor.value.copy(q.specularColor),q.specularColorMap)G.specularColorMap.value=q.specularColorMap,Z(q.specularColorMap,G.specularColorMapTransform);if(q.specularIntensityMap)G.specularIntensityMap.value=q.specularIntensityMap,Z(q.specularIntensityMap,G.specularIntensityMapTransform)}function V(G,q){if(q.matcap)G.matcap.value=q.matcap}function k(G,q){let L=Q.get(q).light;G.referencePosition.value.setFromMatrixPosition(L.matrixWorld),G.nearDistance.value=L.shadow.camera.near,G.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:W}}function DN(J,Q,Z,K){let W={},$={};function X(L,I){let A=I.program;K.uniformBlockBinding(L,A,W[L.id])}function U(L,I){let A=W[L.id];if(A===void 0)V(L),A=Y(L),W[L.id]=A,L.addEventListener("dispose",G);let _=I.program;K.updateUBOMapping(L,_);let y=Q.render.frame;if($[L.id]!==y)H(L),$[L.id]=y}function Y(L){let I=J.createBuffer(),A=L.__size,_=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,A,_),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function H(L){let I=W[L.id],A=L.uniforms,_=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let y=0,E=A.length;y<E;y++){let R=A[y];if(Array.isArray(R))for(let T=0,g=R.length;T<g;T++)D(R[T],y,T,_);else D(R,y,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(L,I,A,_){if(N(L,I,A,_)===!0){let{__offset:y,value:E}=L;if(Array.isArray(E)){let R=0;for(let T=0;T<E.length;T++){let g=E[T],b=k(g,!0);O(g,L.__data,R),R+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else O(E,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,y,L.__data)}}function O(L,I,A){if(typeof L==="number"||typeof L==="boolean")I[A]=L;else if(L.isMatrix3)I[A]=L.elements[0],I[A+1]=L.elements[1],I[A+2]=L.elements[2],I[A+3]=0,I[A+4]=L.elements[3],I[A+5]=L.elements[4],I[A+6]=L.elements[5],I[A+7]=0,I[A+8]=L.elements[6],I[A+9]=L.elements[7],I[A+10]=L.elements[8],I[A+11]=0;else if(ArrayBuffer.isView(L))I.set(L.subarray(0,I.length-A),A);else L.toArray(I,A)}function N(L,I,A,_){let y=L.value,E=I+"_"+A;if(Array.isArray(y)){if(_[E]===void 0)_[E]=[];let R=_[E],T=!1;for(let g=0;g<y.length;g++)if(F(y[g],R,g)===!0)T=!0;return T}return F(y,_,E)}function F(L,I,A){if(I[A]===void 0){if(typeof L==="number"||typeof L==="boolean")I[A]=L;else if(ArrayBuffer.isView(L))I[A]=L.slice();else I[A]=L.clone();return!0}else{let _=I[A];if(typeof L==="number"||typeof L==="boolean"){if(_!==L)return I[A]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(_.equals(L)===!1)return _.copy(L),!0}return!1}function V(L){let I=L.uniforms,A=0,_=16;for(let E=0,R=I.length;E<R;E++){let T=Array.isArray(I[E])?I[E]:[I[E]];for(let g=0,b=T.length;g<b;g++){let h=T[g],X0=Array.isArray(h.value)?h.value:[h.value],P=Array.isArray(I[E])||Array.isArray(h.value),v=A;for(let x=0,s=X0.length;x<s;x++){let S=X0[x],Q0=k(S,P),Z0=A%_,C=Z0%Q0.boundary,z=Z0+C;if(A+=C,z!==0&&_-z<Q0.storage)A+=_-z;if(x===0)v=A;A+=Q0.storage}let n=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new n((A-v)/Float32Array.BYTES_PER_ELEMENT),h.__offset=v}}let y=A%_;if(y>0)A+=_-y;return L.__size=A,L.__cache={},this}function k(L,I){let A={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")A.boundary=4,A.storage=4;else if(L.isVector2)A.boundary=8,A.storage=8;else if(L.isVector3||L.isColor)A.boundary=16,A.storage=12;else if(L.isVector4)A.boundary=16,A.storage=16;else if(L.isMatrix3)A.boundary=16,A.storage=48;else if(L.isMatrix4)A.boundary=16,A.storage=64;else if(L.isTexture)i0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))A.boundary=16,A.storage=L.byteLength;else i0("WebGLRenderer: Unsupported uniform value type.",L);if(I===!0)A.boundary=16,A.storage=Math.ceil(A.storage/16)*16;return A}function G(L){let I=L.target;I.removeEventListener("dispose",G),J.deleteBuffer(W[I.id]),delete W[I.id],delete $[I.id]}function q(){for(let L in W)J.deleteBuffer(W[L]);W={},$={}}return{bind:X,update:U,dispose:q}}var RN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),D9=null;function VN(){if(D9===null)D9=new w6(RN,16,16,H8,E9),D9.name="DFG_LUT",D9.minFilter=Z9,D9.magFilter=Z9,D9.wrapS=F6,D9.wrapT=F6,D9.generateMipmaps=!1,D9.needsUpdate=!0;return D9}class aZ{constructor(J={}){let{canvas:Q=bW(),context:Z=null,depth:K=!0,stencil:W=!1,alpha:$=!1,antialias:X=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:O=!1,outputBufferType:N=N9}=J;this.isWebGLRenderer=!0;let F;if(Z!==null){if(typeof WebGLRenderingContext!=="undefined"&&Z instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=Z.getContextAttributes().alpha}else F=$;let V=N,k=new Set([gQ,xQ,hQ]),G=new Set([N9,d9,E7,Y8,yQ,bQ]),q=new Uint32Array(4),L=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},A=null,_=null,y=[],E=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=F9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,g=!1,b=null,h=null,X0=null,P=null;this._outputColorSpace=B6;let v=0,n=0,x=null,s=-1,S=null,Q0=new IJ,Z0=new IJ,C=null,z=new c0(0),c=0,f=Q.width,i=Q.height,K0=1,o=null,Y0=null,E0=new IJ(0,0,f,i),F0=new IJ(0,0,f,i),D0=!1,m=new X8,N0=new S6,u=!1,j=!1,_0=new OJ,O0=new a,V0=new IJ,b0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},u0=!1;function o0(){return x===null?K0:1}let l=Z;function FJ(B,d){return Q.getContext(B,d)}let KJ,kJ,w0,B0,S0,g0,BJ,w,M,r,R0,H0,L0,P0,W0,G0,I0,p,q0,U0,k0,A0,C0;try{let B={alpha:!0,depth:K,stencil:W,antialias:X,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:H,failIfMajorPerformanceCaveat:D};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${mK}`);if(Q.addEventListener("webglcontextlost",v0,!1),Q.addEventListener("webglcontextrestored",s0,!1),Q.addEventListener("webglcontextcreationerror",JJ,!1),l===null){if(l=FJ("webgl2",B),l===null)if(FJ("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}n0()}catch(B){throw Q.removeEventListener("webglcontextlost",v0,!1),Q.removeEventListener("webglcontextrestored",s0,!1),Q.removeEventListener("webglcontextcreationerror",JJ,!1),a0("WebGLRenderer: "+B.message),B}function n0(){if(KJ=new CH(l),KJ.init(),k0=new GN(l,KJ),kJ=new VH(l,KJ,J,k0),w0=new HN(l,KJ),kJ.reversedDepthBuffer&&O)w0.buffers.depth.setReversed(!0);h=l.createFramebuffer(),X0=l.createFramebuffer(),P=l.createFramebuffer(),B0=new jH(l),S0=new o5,g0=new NN(l,KJ,w0,S0,kJ,k0,B0),BJ=new TH(T),w=new fX(l),A0=new DH(l,w),M=new wH(l,w,B0,A0),r=new fH(l,M,w,A0,B0),p=new vH(l,kJ,g0),W0=new MH(S0),R0=new i5(T,BJ,KJ,kJ,A0,W0),H0=new ON(T,S0),L0=new r5,P0=new KN(KJ),I0=new OH(T,BJ,w0,r,F,U),G0=new YN(T,r,kJ),C0=new DN(l,B0,kJ,w0),q0=new RH(l,KJ,B0),U0=new SH(l,KJ,B0),B0.programs=R0.programs,T.capabilities=kJ,T.extensions=KJ,T.properties=S0,T.renderLists=L0,T.shadowMap=G0,T.state=w0,T.info=B0}if(V!==N9)R=new bH(V,Q.width,Q.height,X,K,W);let d0=new y$(T,l);this.xr=d0,this.getContext=function(){return l},this.getContextAttributes=function(){return l.getContextAttributes()},this.forceContextLoss=function(){let B=KJ.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=KJ.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return K0},this.setPixelRatio=function(B){if(B===void 0)return;K0=B,this.setSize(f,i,!1)},this.getSize=function(B){return B.set(f,i)},this.setSize=function(B,d,$0=!0){if(d0.isPresenting){i0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(f=B,i=d,Q.width=Math.floor(B*K0),Q.height=Math.floor(d*K0),$0===!0)Q.style.width=B+"px",Q.style.height=d+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,B,d)},this.getDrawingBufferSize=function(B){return B.set(f*K0,i*K0).floor()},this.setDrawingBufferSize=function(B,d,$0){f=B,i=d,K0=$0,Q.width=Math.floor(B*$0),Q.height=Math.floor(d*$0),this.setViewport(0,0,B,d)},this.setEffects=function(B){if(V===N9){a0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let d=0;d<B.length;d++)if(B[d].isOutputPass===!0){i0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(Q0)},this.getViewport=function(B){return B.copy(E0)},this.setViewport=function(B,d,$0,e){if(B.isVector4)E0.set(B.x,B.y,B.z,B.w);else E0.set(B,d,$0,e);w0.viewport(Q0.copy(E0).multiplyScalar(o0()).round())},this.getScissor=function(B){return B.copy(F0)},this.setScissor=function(B,d,$0,e){if(B.isVector4)F0.set(B.x,B.y,B.z,B.w);else F0.set(B,d,$0,e);w0.scissor(Z0.copy(F0).multiplyScalar(o0()).round())},this.getScissorTest=function(){return D0},this.setScissorTest=function(B){w0.setScissorTest(D0=B)},this.setOpaqueSort=function(B){o=B},this.setTransparentSort=function(B){Y0=B},this.getClearColor=function(B){return B.copy(I0.getClearColor())},this.setClearColor=function(){I0.setClearColor(...arguments)},this.getClearAlpha=function(){return I0.getClearAlpha()},this.setClearAlpha=function(){I0.setClearAlpha(...arguments)},this.clear=function(B=!0,d=!0,$0=!0){let e=0;if(B){let J0=!1;if(x!==null){let T0=x.texture.format;J0=k.has(T0)}if(J0){let T0=x.texture.type,x0=G.has(T0),z0=I0.getClearColor(),y0=I0.getClearAlpha(),l0=z0.r,e0=z0.g,$J=z0.b;if(x0)q[0]=l0,q[1]=e0,q[2]=$J,q[3]=y0,l.clearBufferuiv(l.COLOR,0,q);else L[0]=l0,L[1]=e0,L[2]=$J,L[3]=y0,l.clearBufferiv(l.COLOR,0,L)}else e|=l.COLOR_BUFFER_BIT}if(d)e|=l.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if($0)e|=l.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(e!==0)l.clear(e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),b=B},this.dispose=function(){Q.removeEventListener("webglcontextlost",v0,!1),Q.removeEventListener("webglcontextrestored",s0,!1),Q.removeEventListener("webglcontextcreationerror",JJ,!1),I0.dispose(),L0.dispose(),P0.dispose(),g0.dispose(),S0.dispose(),BJ.dispose(),r.dispose(),M.dispose(),A0.dispose(),C0.dispose(),R0.dispose(),d0.dispose(),d0.removeEventListener("sessionstart",eZ),d0.removeEventListener("sessionend",JK),e9.stop()};function v0(B){B.preventDefault(),X7("WebGLRenderer: Context Lost."),g=!0}function s0(){X7("WebGLRenderer: Context Restored."),g=!1;let B=B0.autoReset,d=G0.enabled,$0=G0.autoUpdate,e=G0.needsUpdate,J0=G0.type;n0(),B0.autoReset=B,G0.enabled=d,G0.autoUpdate=$0,G0.needsUpdate=e,G0.type=J0}function JJ(B){a0("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function f0(B){let d=B.target;d.removeEventListener("dispose",f0),RJ(d)}function RJ(B){SJ(B),S0.remove(B)}function SJ(B){let d=S0.get(B).programs;if(d!==void 0){if(d.forEach(function($0){R0.releaseProgram($0)}),B.isShaderMaterial)R0.releaseShaderCache(B)}}this.renderBufferDirect=function(B,d,$0,e,J0,T0){if(d===null)d=b0;let x0=J0.isMesh&&J0.matrixWorld.determinantAffine()<0,z0=o$(B,d,$0,e,J0);w0.setMaterial(e,x0);let y0=$0.index,l0=1;if(e.wireframe===!0){if(y0=M.getWireframeAttribute($0),y0===void 0)return;l0=2}let e0=$0.drawRange,$J=$0.attributes.position,p0=e0.start*l0,XJ=(e0.start+e0.count)*l0;if(T0!==null)p0=Math.max(p0,T0.start*l0),XJ=Math.min(XJ,(T0.start+T0.count)*l0);if(y0!==null)p0=Math.max(p0,0),XJ=Math.min(XJ,y0.count);else if($J!==void 0&&$J!==null)p0=Math.max(p0,0),XJ=Math.min(XJ,$J.count);let PJ=XJ-p0;if(PJ<0||PJ===1/0)return;A0.setup(J0,e,z0,$0,y0);let LJ,VJ=q0;if(y0!==null)LJ=w.get(y0),VJ=U0,VJ.setIndex(LJ);if(J0.isMesh)if(e.wireframe===!0)w0.setLineWidth(e.wireframeLinewidth*o0()),VJ.setMode(l.LINES);else VJ.setMode(l.TRIANGLES);else if(J0.isLine){let pJ=e.linewidth;if(pJ===void 0)pJ=1;if(w0.setLineWidth(pJ*o0()),J0.isLineSegments)VJ.setMode(l.LINES);else if(J0.isLineLoop)VJ.setMode(l.LINE_LOOP);else VJ.setMode(l.LINE_STRIP)}else if(J0.isPoints)VJ.setMode(l.POINTS);else if(J0.isSprite)VJ.setMode(l.TRIANGLES);if(J0.isBatchedMesh)if(!KJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:pJ,_multiDrawCounts:m0,_multiDrawCount:nJ}=J0,NJ=y0?w.get(y0).bytesPerElement:1,J8=S0.get(e).currentProgram.getUniforms();for(let mJ=0;mJ<nJ;mJ++)J8.setValue(l,"_gl_DrawID",mJ),VJ.render(pJ[mJ]/NJ,m0[mJ])}else VJ.renderMultiDraw(J0._multiDrawStarts,J0._multiDrawCounts,J0._multiDrawCount);else if(J0.isInstancedMesh)VJ.renderInstances(p0,PJ,J0.count);else if($0.isInstancedBufferGeometry){let pJ=$0._maxInstanceCount!==void 0?$0._maxInstanceCount:1/0,m0=Math.min($0.instanceCount,pJ);VJ.renderInstances(p0,PJ,m0)}else VJ.render(p0,PJ)};function M9(B,d,$0,e){if(b!==null&&B.isNodeMaterial)b.setObject(e,B);if(u===!0)W0.setState(B,$0,!1);if(B.transparent===!0&&B.side===TJ&&B.forceSinglePass===!1)B.side=aJ,B.needsUpdate=!0,s8(B,d,e),B.side=x8,B.needsUpdate=!0,s8(B,d,e),B.side=TJ;else s8(B,d,e)}this.compile=function(B,d,$0=null){if($0===null)$0=B;if(b!==null)b.renderStart(B,d,$0);if(_=P0.get($0),_.init(d),E.push(_),$0.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(d.layers)){if(_.pushLight(J0),J0.castShadow)_.pushShadow(J0)}}),B!==$0)B.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(d.layers)){if(_.pushLight(J0),J0.castShadow)_.pushShadow(J0)}});if(_.setupLights(),b!==null)b.updateLights(_.state.lightsArray);if(j=this.localClippingEnabled,u=W0.init(this.clippingPlanes,j),u===!0)W0.setGlobalState(this.clippingPlanes,d);if(b!==null)G0.render(_.state.shadowsArray,$0,d);let e=new Set;if(B.traverse(function(J0){if(!(J0.isMesh||J0.isPoints||J0.isLine||J0.isSprite))return;let T0=J0.material;if(T0)if(Array.isArray(T0))for(let x0=0;x0<T0.length;x0++){let z0=T0[x0];M9(z0,$0,d,J0),e.add(z0)}else M9(T0,$0,d,J0),e.add(T0)}),_=E.pop(),b!==null)b.renderEnd();return e},this.compileAsync=function(B,d,$0=null){let e=this.compile(B,d,$0);return new Promise((J0)=>{function T0(){if(e.forEach(function(x0){let y0=S0.get(x0).currentProgram;if(y0===void 0||y0.isReady())e.delete(x0)}),e.size===0){J0(B);return}setTimeout(T0,10)}if(KJ.get("KHR_parallel_shader_compile")!==null)T0();else setTimeout(T0,10)})};let r6=null;function s$(B){if(r6)r6(B)}function eZ(){e9.stop()}function JK(){e9.start()}let e9=new M$;if(e9.setAnimationLoop(s$),typeof self!=="undefined")e9.setContext(self);this.setAnimationLoop=function(B){r6=B,d0.setAnimationLoop(B),B===null?e9.stop():e9.start()},d0.addEventListener("sessionstart",eZ),d0.addEventListener("sessionend",JK),this.render=function(B,d){if(d!==void 0&&d.isCamera!==!0){a0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(b!==null)b.renderStart(B,d);let $0=d0.enabled===!0&&d0.isPresenting===!0,e=R!==null&&(x===null||$0)&&R.begin(T,x);if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(d.parent===null&&d.matrixWorldAutoUpdate===!0)d.updateMatrixWorld();if(d0.enabled===!0&&d0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(d0.cameraAutoUpdate===!0)d0.updateCamera(d);d=d0.getCamera()}if(B.isScene===!0)B.onBeforeRender(T,B,d,x);if(_=P0.get(B,E.length),_.init(d),_.state.textureUnits=g0.getTextureUnits(),E.push(_),_0.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),d.isArrayCamera)N0.setFromArrayCamera(d);else m.setFromProjectionMatrix(_0,kZ,d.reversedDepth);if(j=this.localClippingEnabled,u=W0.init(this.clippingPlanes,j),A=L0.get(B,y.length),A.init(),y.push(A),this.info.render.frame++,d0.enabled===!0&&d0.isPresenting===!0){let x0=T.xr.getDepthSensingMesh();if(x0!==null)t6(x0,d,-1/0,T.sortObjects)}if(t6(B,d,0,T.sortObjects),A.finish(),b!==null)b.updateLights(_.state.lightsArray);if(T.sortObjects===!0)A.sort(o,Y0);if(u0=d0.enabled===!1||d0.isPresenting===!1||d0.hasDepthSensing()===!1,u0)I0.addToRenderList(A,B);if(this.info.autoReset===!0)this.info.reset();if(u===!0)W0.beginShadows();let J0=_.state.shadowsArray;if(G0.render(J0,B,d),u===!0)W0.endShadows();if((e&&R.hasRenderPass())===!1){let{opaque:x0,transmissive:z0}=A;if(_.setupLights(),d.isArrayCamera){let y0=d.cameras;if(z0.length>0)for(let l0=0,e0=y0.length;l0<e0;l0++){let $J=y0[l0];ZK(x0,z0,B,$J)}if(u0)I0.render(B);for(let l0=0,e0=y0.length;l0<e0;l0++){let $J=y0[l0];QK(A,B,$J,$J.viewport)}}else{if(z0.length>0)ZK(x0,z0,B,d);if(u0)I0.render(B);QK(A,B,d)}}if(x!==null&&n===0)g0.updateMultisampleRenderTarget(x),g0.updateRenderTargetMipmap(x);if(e)R.end(T);if(B.isScene===!0)B.onAfterRender(T,B,d);if(A0.resetDefaultState(),s=-1,S=null,E.pop(),E.length>0){if(_=E[E.length-1],g0.setTextureUnits(_.state.textureUnits),u===!0)W0.setGlobalState(T.clippingPlanes,_.state.camera)}else _=null;if(y.pop(),y.length>0)A=y[y.length-1];else A=null;if(b!==null)b.renderEnd()};function t6(B,d,$0,e){if(B.visible===!1)return;if(B.layers.test(d.layers)){if(B.isGroup)$0=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(d)}else if(B.isLight){if(_.pushLight(B),B.castShadow)_.pushShadow(B)}else if(B.isSprite){let x0=d.isArrayCamera?N0:m;if(!B.frustumCulled||B.intersectsFrustum(x0)){if(e)V0.setFromMatrixPosition(B.matrixWorld).applyMatrix4(_0);let z0=r.update(B),y0=B.material;if(y0.visible)A.push(B,z0,y0,$0,V0.z,null,d)}}else if(B.isMesh||B.isLine||B.isPoints){let x0=d.isArrayCamera?N0:m;if(!B.frustumCulled||B.intersectsFrustum(x0)){let z0=r.update(B),y0=B.material;if(e){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();V0.copy(B.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();V0.copy(z0.boundingSphere.center)}V0.applyMatrix4(B.matrixWorld).applyMatrix4(_0)}if(Array.isArray(y0)){let l0=z0.groups;for(let e0=0,$J=l0.length;e0<$J;e0++){let p0=l0[e0],XJ=y0[p0.materialIndex];if(XJ&&XJ.visible)A.push(B,z0,XJ,$0,V0.z,p0,d)}}else if(y0.visible)A.push(B,z0,y0,$0,V0.z,null,d)}}}let T0=B.children;for(let x0=0,z0=T0.length;x0<z0;x0++)t6(T0[x0],d,$0,e)}function QK(B,d,$0,e){let{opaque:J0,transmissive:T0,transparent:x0}=B;if(_.setupLightsView($0),u===!0)W0.setGlobalState(T.clippingPlanes,$0);if(e)w0.viewport(Q0.copy(e));if(J0.length>0)v7(J0,d,$0);if(T0.length>0)v7(T0,d,$0);if(x0.length>0)v7(x0,d,$0);w0.buffers.depth.setTest(!0),w0.buffers.depth.setMask(!0),w0.buffers.color.setMask(!0),w0.setPolygonOffset(!1)}function ZK(B,d,$0,e){if(($0.isScene===!0?$0.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[e.id]===void 0){let p0=KJ.has("EXT_color_buffer_half_float")||KJ.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[e.id]=new K9(1,1,{generateMipmaps:!0,type:p0?E9:N9,minFilter:l9,samples:Math.max(4,kJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:UJ.workingColorSpace})}let T0=_.state.transmissionRenderTarget[e.id],x0=e.viewport||Q0;T0.setSize(x0.z*T.transmissionResolutionScale,x0.w*T.transmissionResolutionScale);let z0=T.getRenderTarget(),y0=T.getActiveCubeFace(),l0=T.getActiveMipmapLevel();if(T.setRenderTarget(T0),T.getClearColor(z),c=T.getClearAlpha(),c<1)T.setClearColor(16777215,0.5);if(T.clear(),u0)I0.render($0);let e0=T.toneMapping;T.toneMapping=F9;let $J=e.viewport;if(e.viewport!==void 0)e.viewport=void 0;if(_.setupLightsView(e),u===!0)W0.setGlobalState(T.clippingPlanes,e);if(v7(B,$0,e),g0.updateMultisampleRenderTarget(T0),g0.updateRenderTargetMipmap(T0),KJ.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let XJ=0,PJ=d.length;XJ<PJ;XJ++){let LJ=d[XJ],{object:VJ,geometry:pJ,material:m0,group:nJ}=LJ;if(m0.side===TJ&&VJ.layers.test(e.layers)){let NJ=m0.side;m0.side=aJ,m0.needsUpdate=!0,KK(VJ,$0,e,pJ,m0,nJ),m0.side=NJ,m0.needsUpdate=!0,p0=!0}}if(p0===!0)g0.updateMultisampleRenderTarget(T0),g0.updateRenderTargetMipmap(T0)}if(T.setRenderTarget(z0,y0,l0),T.setClearColor(z,c),$J!==void 0)e.viewport=$J;T.toneMapping=e0}function v7(B,d,$0){let e=d.isScene===!0?d.overrideMaterial:null;for(let J0=0,T0=B.length;J0<T0;J0++){let x0=B[J0],{object:z0,geometry:y0,group:l0}=x0,e0=x0.material;if(e0.allowOverride===!0&&e!==null)e0=e;if(z0.layers.test($0.layers))KK(z0,d,$0,y0,e0,l0)}}function KK(B,d,$0,e,J0,T0){if(b!==null&&J0.isNodeMaterial)b.setObject(B,J0);if(B.onBeforeRender(T,d,$0,e,J0,T0),B.modelViewMatrix.multiplyMatrices($0.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),J0.onBeforeRender(T,d,$0,e,B,T0),J0.transparent===!0&&J0.side===TJ&&J0.forceSinglePass===!1)J0.side=aJ,J0.needsUpdate=!0,T.renderBufferDirect($0,d,e,J0,B,T0),J0.side=x8,J0.needsUpdate=!0,T.renderBufferDirect($0,d,e,J0,B,T0),J0.side=TJ;else T.renderBufferDirect($0,d,e,J0,B,T0);B.onAfterRender(T,d,$0,e,J0,T0)}function WK(B){let d=0;for(let $0 of B)if($0.texture!==null)d++;return d}function s8(B,d,$0){if(d.isScene!==!0)d=b0;let e=S0.get(B),J0=_.state.lights,T0=_.state.shadowsArray,x0=J0.state.version,z0=R0.getParameters(B,J0.state,T0,d,$0,_.state.lightProbeGridArray),y0=R0.getProgramCacheKey(z0),l0=e.programs;e.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?d.environment:null,e.fog=d.fog;let e0=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;if(e.envMap=BJ.get(B.envMap||e.environment,e0),e.envMapRotation=e.environment!==null&&B.envMap===null?d.environmentRotation:B.envMapRotation,l0===void 0)B.addEventListener("dispose",f0),l0=new Map,e.programs=l0,e.programVariants=new Map;let $J=l0.get(y0);if($J!==void 0){if(e.currentProgram===$J&&e.lightsStateVersion===x0)return XK(B,z0),$J}else{if(z0.uniforms=R0.getUniforms(B),b!==null&&B.isNodeMaterial)b.build(B,$0,z0);B.onBeforeCompile(z0,T),$J=R0.acquireProgram(z0,y0),l0.set(y0,$J),e.uniforms=z0.uniforms}let p0=e.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)p0.clippingPlanes=W0.uniform;if(XK(B,z0),e.needsLights=r$(B),e.lightsStateVersion=x0,e.needsLights)p0.ambientLightColor.value=J0.state.ambient,p0.lightProbe.value=J0.state.probe,p0.sunLights.value=J0.state.sun,p0.sunLightShadows.value=J0.state.sunShadow,p0.directionalLights.value=J0.state.directional,p0.directionalLightShadows.value=J0.state.directionalShadow,p0.spotLights.value=J0.state.spot,p0.spotLightShadows.value=J0.state.spotShadow,p0.rectAreaLights.value=J0.state.rectArea,p0.ltc_1.value=J0.state.rectAreaLTC1,p0.ltc_2.value=J0.state.rectAreaLTC2,p0.pointLights.value=J0.state.point,p0.pointLightShadows.value=J0.state.pointShadow,p0.hemisphereLights.value=J0.state.hemi,p0.sunShadowMatrix.value=J0.state.sunShadowMatrix,p0.sunShadowCascade.value=J0.state.sunShadowCascade,p0.directionalShadowMatrix.value=J0.state.directionalShadowMatrix,p0.spotLightMatrix.value=J0.state.spotLightMatrix,p0.spotLightMap.value=J0.state.spotLightMap,p0.pointShadowMatrix.value=J0.state.pointShadowMatrix;return e.numLightProbeGrids=WK(_.state.lightProbeGridArray),e.currentProgram=$J,e.uniformsList=null,$J}function i$(B,d,$0,e,J0){let T0=S0.get(B),x0=T0.currentProgram.id+","+e+","+J0,z0=T0.programVariants.get(x0);if(z0===void 0)z0=s8(B,d,$0),T0.programVariants.set(x0,z0);else T0.currentProgram=z0,T0.uniformsList=null,T0.outputColorSpace=e,T0.toneMapping=J0;return z0}function $K(B){if(B.uniformsList===null){let d=B.currentProgram.getUniforms();B.uniformsList=C7.seqWithValue(d.seq,B.uniforms)}return B.uniformsList}function XK(B,d){let $0=S0.get(B);$0.outputColorSpace=d.outputColorSpace,$0.batching=d.batching,$0.batchingColor=d.batchingColor,$0.instancing=d.instancing,$0.instancingColor=d.instancingColor,$0.instancingMorph=d.instancingMorph,$0.skinning=d.skinning,$0.morphTargets=d.morphTargets,$0.morphNormals=d.morphNormals,$0.morphColors=d.morphColors,$0.morphTargetsCount=d.morphTargetsCount,$0.numClippingPlanes=d.numClippingPlanes,$0.numIntersection=d.numClipIntersection,$0.vertexAlphas=d.vertexAlphas,$0.vertexTangents=d.vertexTangents,$0.toneMapping=d.toneMapping}function o$(B,d,$0,e,J0){if(d.isScene!==!0)d=b0;g0.resetTextureUnits();let T0=d.fog,x0=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?d.environment:null,z0=x===null?T.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:UJ.workingColorSpace,y0=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap,l0=BJ.get(e.envMap||x0,y0),e0=e.vertexColors===!0&&!!$0.attributes.color&&$0.attributes.color.itemSize===4,$J=!!$0.attributes.tangent&&(!!e.normalMap||e.anisotropy>0),p0=!!$0.morphAttributes.position,XJ=!!$0.morphAttributes.normal,PJ=!!$0.morphAttributes.color,LJ=F9;if(e.toneMapped){if(x===null||x.isXRRenderTarget===!0)LJ=T.toneMapping}let VJ=$0.morphAttributes.position||$0.morphAttributes.normal||$0.morphAttributes.color,pJ=VJ!==void 0?VJ.length:0,m0=S0.get(e),nJ=_.state.lights;if(u===!0){if(j===!0||B!==S){let AJ=B===S&&e.id===s;W0.setState(e,B,AJ)}}let NJ=!1,J8=!1;if(e.version===m0.__version){if(m0.needsLights&&m0.lightsStateVersion!==nJ.state.version)NJ=!0;else if(J0.isBatchedMesh&&m0.batching===!1)NJ=!0;else if(!J0.isBatchedMesh&&m0.batching===!0)NJ=!0;else if(J0.isBatchedMesh&&m0.batchingColor===!0&&J0._colorsTexture===null)NJ=!0;else if(J0.isBatchedMesh&&m0.batchingColor===!1&&J0._colorsTexture!==null)NJ=!0;else if(J0.isInstancedMesh&&m0.instancing===!1)NJ=!0;else if(!J0.isInstancedMesh&&m0.instancing===!0)NJ=!0;else if(J0.isSkinnedMesh&&m0.skinning===!1)NJ=!0;else if(!J0.isSkinnedMesh&&m0.skinning===!0)NJ=!0;else if(J0.isInstancedMesh&&m0.instancingColor===!0&&J0.instanceColor===null)NJ=!0;else if(J0.isInstancedMesh&&m0.instancingColor===!1&&J0.instanceColor!==null)NJ=!0;else if(J0.isInstancedMesh&&m0.instancingMorph===!0&&J0.morphTexture===null)NJ=!0;else if(J0.isInstancedMesh&&m0.instancingMorph===!1&&J0.morphTexture!==null)NJ=!0;else if(m0.envMap!==l0)NJ=!0;else if(e.fog===!0&&m0.fog!==T0)NJ=!0;else if(m0.numClippingPlanes!==void 0&&(m0.numClippingPlanes!==W0.numPlanes||m0.numIntersection!==W0.numIntersection))NJ=!0;else if(m0.vertexAlphas!==e0)NJ=!0;else if(m0.vertexTangents!==$J)NJ=!0;else if(m0.morphTargets!==p0)NJ=!0;else if(m0.morphNormals!==XJ)NJ=!0;else if(m0.morphColors!==PJ)NJ=!0;else if(m0.morphTargetsCount!==pJ)NJ=!0;else if(m0.numLightProbeGrids!==WK(_.state.lightProbeGridArray))NJ=!0;else if(m0.outputColorSpace!==z0||m0.toneMapping!==LJ)J8=!0}else NJ=!0,m0.__version=e.version;let mJ=m0.currentProgram;if(NJ===!0||J8===!0){if(mJ=J8===!0?i$(e,d,J0,z0,LJ):s8(e,d,J0),b&&e.isNodeMaterial)b.onUpdateProgram(e,mJ,m0)}let f7=!1,b9=!1,Q8=!1,HJ=mJ.getUniforms(),yJ=m0.uniforms;if(w0.useProgram(mJ.program))f7=!0,b9=!0,Q8=!0;if(e.id!==s)s=e.id,b9=!0;if(f7||S!==B){if(w0.buffers.depth.getReversed()&&B.reversedDepth!==!0)B._reversedDepth=!0,B.updateProjectionMatrix();HJ.setValue(l,"projectionMatrix",B.projectionMatrix),HJ.setValue(l,"viewMatrix",B.matrixWorldInverse);let jJ=HJ.map.cameraPosition;if(jJ!==void 0)jJ.setValue(l,O0.setFromMatrixPosition(B.matrixWorld));if(kJ.logarithmicDepthBuffer)HJ.setValue(l,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(e.isMeshPhongMaterial||e.isMeshToonMaterial||e.isMeshLambertMaterial||e.isMeshBasicMaterial||e.isMeshStandardMaterial||e.isShaderMaterial)HJ.setValue(l,"isOrthographic",B.isOrthographicCamera===!0);if(S!==B)S=B,b9=!0,Q8=!0}if(m0.needsLights){if(nJ.state.sunShadowMap.length>0)HJ.setValue(l,"sunShadowMap",nJ.state.sunShadowMap,g0);if(nJ.state.directionalShadowMap.length>0)HJ.setValue(l,"directionalShadowMap",nJ.state.directionalShadowMap,g0);if(nJ.state.spotShadowMap.length>0)HJ.setValue(l,"spotShadowMap",nJ.state.spotShadowMap,g0);if(nJ.state.pointShadowMap.length>0)HJ.setValue(l,"pointShadowMap",nJ.state.pointShadowMap,g0)}if(J0.isSkinnedMesh){HJ.setOptional(l,J0,"bindMatrix"),HJ.setOptional(l,J0,"bindMatrixInverse");let AJ=J0.skeleton;if(AJ){if(AJ.boneTexture===null)AJ.computeBoneTexture();HJ.setValue(l,"boneTexture",AJ.boneTexture,g0)}}if(J0.isBatchedMesh){if(HJ.setOptional(l,J0,"batchingTexture"),HJ.setValue(l,"batchingTexture",J0._matricesTexture,g0),HJ.setOptional(l,J0,"batchingIdTexture"),HJ.setValue(l,"batchingIdTexture",J0._indirectTexture,g0),HJ.setOptional(l,J0,"batchingColorTexture"),J0._colorsTexture!==null)HJ.setValue(l,"batchingColorTexture",J0._colorsTexture,g0)}let X9=$0.morphAttributes;if(X9.position!==void 0||X9.normal!==void 0||X9.color!==void 0)p.update(J0,$0,mJ);if(b9||m0.receiveShadow!==J0.receiveShadow)m0.receiveShadow=J0.receiveShadow,HJ.setValue(l,"receiveShadow",J0.receiveShadow);if((e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)&&e.envMap===null&&d.environment!==null)yJ.envMapIntensity.value=d.environmentIntensity;if(yJ.dfgLUT!==void 0)yJ.dfgLUT.value=VN();if(b9){if(HJ.setValue(l,"toneMappingExposure",T.toneMappingExposure),m0.needsLights)a$(yJ,Q8);if(T0&&e.fog===!0)H0.refreshFogUniforms(yJ,T0);if(H0.refreshMaterialUniforms(yJ,e,K0,i,_.state.transmissionRenderTarget[B.id]),m0.needsLights&&m0.numLightProbeGrids>0){let AJ=I,jJ=0;for(let L9 of _.state.lightProbeGridArray){if(L9.texture===null)continue;AJ.textures[jJ]=L9.texture,AJ.min[jJ]=L9.boundingBox.min,AJ.max[jJ]=L9.boundingBox.max,AJ.resolution[jJ]=L9.resolution,jJ++}for(let L9 in AJ)AJ[L9].length=jJ;yJ.probesSH.value=AJ.textures,yJ.probesMin.value=AJ.min,yJ.probesMax.value=AJ.max,yJ.probesResolution.value=AJ.resolution}C7.upload(l,$K(m0),yJ,g0)}if(e.isShaderMaterial&&e.uniformsNeedUpdate===!0)C7.upload(l,$K(m0),yJ,g0),e.uniformsNeedUpdate=!1;if(e.isSpriteMaterial)HJ.setValue(l,"center",J0.center);if(HJ.setValue(l,"modelViewMatrix",J0.modelViewMatrix),HJ.setValue(l,"normalMatrix",J0.normalMatrix),HJ.setValue(l,"modelMatrix",J0.matrixWorld),e.uniformsGroups!==void 0){let AJ=e.uniformsGroups;for(let jJ=0,L9=AJ.length;jJ<L9;jJ++){let YK=AJ[jJ];C0.update(YK,mJ),C0.bind(YK,mJ)}}return mJ}function a$(B,d){B.ambientLightColor.needsUpdate=d,B.lightProbe.needsUpdate=d,B.sunLights.needsUpdate=d,B.sunLightShadows.needsUpdate=d,B.directionalLights.needsUpdate=d,B.directionalLightShadows.needsUpdate=d,B.pointLights.needsUpdate=d,B.pointLightShadows.needsUpdate=d,B.spotLights.needsUpdate=d,B.spotLightShadows.needsUpdate=d,B.rectAreaLights.needsUpdate=d,B.hemisphereLights.needsUpdate=d}function r$(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(B,d,$0){let e=S0.get(B);if(e.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,e.__autoAllocateDepthBuffer===!1)e.__useRenderToTexture=!1;S0.get(B.texture).__webglTexture=d,S0.get(B.depthTexture).__webglTexture=e.__autoAllocateDepthBuffer?void 0:$0,e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,d){let $0=S0.get(B);$0.__webglFramebuffer=d,$0.__useDefaultFramebuffer=d===void 0},this.setRenderTarget=function(B,d=0,$0=0){x=B,v=d,n=$0;let e=null,J0=!1,T0=!1;if(B){let z0=S0.get(B);if(z0.__useDefaultFramebuffer!==void 0){w0.bindFramebuffer(l.FRAMEBUFFER,z0.__webglFramebuffer),Q0.copy(B.viewport),Z0.copy(B.scissor),C=B.scissorTest,w0.viewport(Q0),w0.scissor(Z0),w0.setScissorTest(C),s=-1;return}else if(z0.__webglFramebuffer===void 0)g0.setupRenderTarget(B);else if(z0.__hasExternalTextures)g0.rebindTextures(B,S0.get(B.texture).__webglTexture,S0.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let e0=B.depthTexture;if(z0.__boundDepthTexture!==e0){if(e0!==null&&S0.has(e0)&&(B.width!==e0.image.width||B.height!==e0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");g0.setupDepthRenderbuffer(B)}}let y0=B.texture;if(y0.isData3DTexture||y0.isDataArrayTexture||y0.isCompressedArrayTexture)T0=!0;let l0=S0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(l0[d]))e=l0[d][$0];else e=l0[d];J0=!0}else if(B.samples>0&&g0.useMultisampledRTT(B)===!1)e=S0.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(l0))e=l0[$0];else e=l0;Q0.copy(B.viewport),Z0.copy(B.scissor),C=B.scissorTest}else Q0.copy(E0).multiplyScalar(K0).floor(),Z0.copy(F0).multiplyScalar(K0).floor(),C=D0;if($0!==0)e=h;if(w0.bindFramebuffer(l.FRAMEBUFFER,e))w0.drawBuffers(B,e);if(w0.viewport(Q0),w0.scissor(Z0),w0.setScissorTest(C),J0){let z0=S0.get(B.texture);l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+d,z0.__webglTexture,$0)}else if(T0){let z0=d;for(let y0=0;y0<B.textures.length;y0++){let l0=S0.get(B.textures[y0]);l.framebufferTextureLayer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+y0,l0.__webglTexture,$0,z0)}}else if(B!==null&&$0!==0){let z0=S0.get(B.texture);l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,z0.__webglTexture,$0)}s=-1};function UK(B){let d=S0.get(B);if(d.__readFormat!==B.format||d.__readType!==B.type)d.__readFormat=B.format,d.__readType=B.type,d.__formatReadable=kJ.textureFormatReadable(B.format),d.__typeReadable=kJ.textureTypeReadable(B.type);return d}if(this.readRenderTargetPixels=function(B,d,$0,e,J0,T0,x0,z0=0){if(!(B&&B.isWebGLRenderTarget)){a0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let y0=S0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&x0!==void 0){if(y0=y0[x0],Array.isArray(y0))y0=y0[0]}if(y0){w0.bindFramebuffer(l.FRAMEBUFFER,y0);try{let l0=B.textures[z0],e0=l0.format,$J=l0.type;if(B.textures.length>1)l.readBuffer(l.COLOR_ATTACHMENT0+z0);let p0=UK(l0);if(p0.__formatReadable===!1){a0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(p0.__typeReadable===!1){a0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(d>=0&&d<=B.width-e&&($0>=0&&$0<=B.height-J0))l.readPixels(d,$0,e,J0,k0.convert(e0),k0.convert($J),T0)}finally{let l0=x!==null?S0.get(x).__webglFramebuffer:null;w0.bindFramebuffer(l.FRAMEBUFFER,l0)}}},this.readRenderTargetPixelsAsync=async function(B,d,$0,e,J0,T0,x0,z0=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let y0=S0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&x0!==void 0){if(y0=y0[x0],Array.isArray(y0))y0=y0[0]}if(y0)if(d>=0&&d<=B.width-e&&($0>=0&&$0<=B.height-J0)){w0.bindFramebuffer(l.FRAMEBUFFER,y0);let l0=B.textures[z0],e0=l0.format,$J=l0.type;if(B.textures.length>1)l.readBuffer(l.COLOR_ATTACHMENT0+z0);let p0=UK(l0);if(p0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(p0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let XJ=l.createBuffer();l.bindBuffer(l.PIXEL_PACK_BUFFER,XJ),l.bufferData(l.PIXEL_PACK_BUFFER,T0.byteLength,l.STREAM_READ),l.readPixels(d,$0,e,J0,k0.convert(e0),k0.convert($J),0),l.bindBuffer(l.PIXEL_PACK_BUFFER,null);let PJ=x!==null?S0.get(x).__webglFramebuffer:null;w0.bindFramebuffer(l.FRAMEBUFFER,PJ);let LJ=l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),await xW(l,LJ,4),l.bindBuffer(l.PIXEL_PACK_BUFFER,XJ),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,T0),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),l.deleteBuffer(XJ),l.deleteSync(LJ),T0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,d=null,$0=0){let e=Math.pow(2,-$0),J0=Math.floor(B.image.width*e),T0=Math.floor(B.image.height*e),x0=d!==null?d.x:0,z0=d!==null?d.y:0;g0.setTexture2D(B,0),l.copyTexSubImage2D(l.TEXTURE_2D,$0,0,0,x0,z0,J0,T0),w0.unbindTexture()},this.copyTextureToTexture=function(B,d,$0=null,e=null,J0=0,T0=0){let x0,z0,y0,l0,e0,$J,p0,XJ,PJ,LJ=B.isCompressedTexture?B.mipmaps[T0]:B.image;if($0!==null)x0=$0.max.x-$0.min.x,z0=$0.max.y-$0.min.y,y0=$0.isBox3?$0.max.z-$0.min.z:1,l0=$0.min.x,e0=$0.min.y,$J=$0.isBox3?$0.min.z:0;else{let HJ=Math.pow(2,-J0);if(x0=Math.floor(LJ.width*HJ),z0=Math.floor(LJ.height*HJ),B.isDataArrayTexture)y0=LJ.depth;else if(B.isData3DTexture)y0=Math.floor(LJ.depth*HJ);else y0=1;l0=0,e0=0,$J=0}if(e!==null)p0=e.x,XJ=e.y,PJ=e.z;else p0=0,XJ=0,PJ=0;let VJ=k0.convert(d.format),pJ=k0.convert(d.type),m0;if(d.isData3DTexture)g0.setTexture3D(d,0),m0=l.TEXTURE_3D;else if(d.isDataArrayTexture||d.isCompressedArrayTexture)g0.setTexture2DArray(d,0),m0=l.TEXTURE_2D_ARRAY;else g0.setTexture2D(d,0),m0=l.TEXTURE_2D;w0.activeTexture(l.TEXTURE0),w0.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,d.flipY),w0.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),w0.pixelStorei(l.UNPACK_ALIGNMENT,d.unpackAlignment);let nJ=w0.getParameter(l.UNPACK_ROW_LENGTH),NJ=w0.getParameter(l.UNPACK_IMAGE_HEIGHT),J8=w0.getParameter(l.UNPACK_SKIP_PIXELS),mJ=w0.getParameter(l.UNPACK_SKIP_ROWS),f7=w0.getParameter(l.UNPACK_SKIP_IMAGES);w0.pixelStorei(l.UNPACK_ROW_LENGTH,LJ.width),w0.pixelStorei(l.UNPACK_IMAGE_HEIGHT,LJ.height),w0.pixelStorei(l.UNPACK_SKIP_PIXELS,l0),w0.pixelStorei(l.UNPACK_SKIP_ROWS,e0),w0.pixelStorei(l.UNPACK_SKIP_IMAGES,$J);let b9=B.isDataArrayTexture||B.isData3DTexture,Q8=d.isDataArrayTexture||d.isData3DTexture;if(B.isDepthTexture){let HJ=S0.get(B),yJ=S0.get(d),X9=S0.get(HJ.__renderTarget),AJ=S0.get(yJ.__renderTarget);w0.bindFramebuffer(l.READ_FRAMEBUFFER,X9.__webglFramebuffer),w0.bindFramebuffer(l.DRAW_FRAMEBUFFER,AJ.__webglFramebuffer);for(let jJ=0;jJ<y0;jJ++){if(b9)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,S0.get(B).__webglTexture,J0,$J+jJ),l.framebufferTextureLayer(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,S0.get(d).__webglTexture,T0,PJ+jJ);l.blitFramebuffer(l0,e0,l0+x0,e0+z0,p0,XJ,p0+x0,XJ+z0,l.DEPTH_BUFFER_BIT,l.NEAREST)}w0.bindFramebuffer(l.READ_FRAMEBUFFER,null),w0.bindFramebuffer(l.DRAW_FRAMEBUFFER,null)}else if(J0!==0||B.isRenderTargetTexture||S0.has(B)){let HJ=S0.get(B),yJ=S0.get(d);w0.bindFramebuffer(l.READ_FRAMEBUFFER,X0),w0.bindFramebuffer(l.DRAW_FRAMEBUFFER,P);for(let X9=0;X9<y0;X9++){if(b9)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,HJ.__webglTexture,J0,$J+X9);else l.framebufferTexture2D(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,HJ.__webglTexture,J0);if(Q8)l.framebufferTextureLayer(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,yJ.__webglTexture,T0,PJ+X9);else l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,yJ.__webglTexture,T0);if(J0!==0)l.blitFramebuffer(l0,e0,l0+x0,e0+z0,p0,XJ,p0+x0,XJ+z0,l.COLOR_BUFFER_BIT,l.NEAREST);else if(Q8)l.copyTexSubImage3D(m0,T0,p0,XJ,PJ+X9,l0,e0,x0,z0);else l.copyTexSubImage2D(m0,T0,p0,XJ,l0,e0,x0,z0)}w0.bindFramebuffer(l.READ_FRAMEBUFFER,null),w0.bindFramebuffer(l.DRAW_FRAMEBUFFER,null)}else if(Q8)if(B.isDataTexture||B.isData3DTexture)l.texSubImage3D(m0,T0,p0,XJ,PJ,x0,z0,y0,VJ,pJ,LJ.data);else if(d.isCompressedArrayTexture)l.compressedTexSubImage3D(m0,T0,p0,XJ,PJ,x0,z0,y0,VJ,LJ.data);else l.texSubImage3D(m0,T0,p0,XJ,PJ,x0,z0,y0,VJ,pJ,LJ);else if(B.isDataTexture)l.texSubImage2D(l.TEXTURE_2D,T0,p0,XJ,x0,z0,VJ,pJ,LJ.data);else if(B.isCompressedTexture)l.compressedTexSubImage2D(l.TEXTURE_2D,T0,p0,XJ,LJ.width,LJ.height,VJ,LJ.data);else l.texSubImage2D(l.TEXTURE_2D,T0,p0,XJ,x0,z0,VJ,pJ,LJ);if(w0.pixelStorei(l.UNPACK_ROW_LENGTH,nJ),w0.pixelStorei(l.UNPACK_IMAGE_HEIGHT,NJ),w0.pixelStorei(l.UNPACK_SKIP_PIXELS,J8),w0.pixelStorei(l.UNPACK_SKIP_ROWS,mJ),w0.pixelStorei(l.UNPACK_SKIP_IMAGES,f7),T0===0&&d.generateMipmaps===!0&&d.mipmapsAutoUpdate===!0)l.generateMipmap(m0);w0.unbindTexture()},this.initRenderTarget=function(B){if(S0.get(B).__webglFramebuffer===void 0)g0.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)g0.setTextureCube(B,0);else if(B.isData3DTexture)g0.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)g0.setTexture2DArray(B,0);else g0.setTexture2D(B,0);w0.unbindTexture()},this.resetState=function(){v=0,n=0,x=null,w0.reset(),A0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=UJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=UJ._getUnpackColorSpace()}}function gJ(J,Q){let Z=document.createElement("canvas");return Z.width=J,Z.height=Q,Z}function cJ(J,Q=1,Z=1,K=!0){let W=new L7(J);if(W.wrapS=q7,W.wrapT=q7,W.repeat.set(Q,Z),W.anisotropy=4,K)W.colorSpace=B6;return W.needsUpdate=!0,W}function o9(J){return function(){let Q=J+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function h$(){let J={};{let $=gJ(256,512),X=$.getContext("2d"),U=gJ(256,512),Y=U.getContext("2d"),H=o9(101),D=X.createLinearGradient(0,0,256,512);D.addColorStop(0,"#1e2c3d"),D.addColorStop(0.5,"#293d54"),D.addColorStop(1,"#182433"),X.fillStyle=D,X.fillRect(0,0,256,512),Y.fillStyle="#000000",Y.fillRect(0,0,256,512);let O=8,N=20,F=256/O,V=512/N;for(let k=0;k<N;k++){let G=H()<0.56;for(let q=0;q<O;q++){let L=q*F+3,I=k*V+4,A=F-6,_=V-8;if(G?H()<0.72:H()<0.22){let E=H(),R=E<0.58?"#ffe7b3":E<0.85?"#c7e8ff":"#ffd28a";if(X.fillStyle=R,X.fillRect(L,I,A,_),Y.fillStyle=R,Y.fillRect(L,I,A,_),H()<0.45)X.fillStyle="rgba(20, 28, 42, 0.32)",X.fillRect(L,I,A,_*(0.25+H()*0.35)),Y.fillStyle="rgba(0,0,0,0.45)",Y.fillRect(L,I,A,_*0.35)}else X.fillStyle=H()<0.5?"#26384d":"#1b2838",X.fillRect(L,I,A,_)}X.fillStyle="#121a24",X.fillRect(0,k*V,256,3)}X.fillStyle="rgba(130, 165, 200, 0.28)";for(let k=0;k<=O;k++)X.fillRect(k*F-1,0,2,512);J.glassDiff=cJ($,1,1,!0),J.glassEm=cJ(U,1,1,!0)}{let $=gJ(256,512),X=$.getContext("2d"),U=gJ(256,512),Y=U.getContext("2d"),H=o9(202);X.fillStyle="#8b8378",X.fillRect(0,0,256,512),Y.fillStyle="#000000",Y.fillRect(0,0,256,512);for(let V=0;V<256;V+=32)X.fillStyle="#9c9488",X.fillRect(V,0,8,512),X.fillStyle="#736c62",X.fillRect(V+8,0,3,512);let D=8,O=22,N=256/D,F=512/O;for(let V=0;V<O;V++)for(let k=0;k<D;k++){let G=k*N+10,q=V*F+4,L=N-14,I=F-8;if(H()<0.42){let _=H()<0.72?"#ffdf9e":"#e0f2fe";X.fillStyle=_,X.fillRect(G,q,L,I),Y.fillStyle=_,Y.fillRect(G,q,L,I)}else X.fillStyle="#2b2b32",X.fillRect(G,q,L,I)}J.decoDiff=cJ($,1,1,!0),J.decoEm=cJ(U,1,1,!0)}{let $=gJ(256,256),X=$.getContext("2d"),U=gJ(256,256),Y=U.getContext("2d"),H=o9(303);X.fillStyle="#6c3b2e",X.fillRect(0,0,256,256),Y.fillStyle="#000000",Y.fillRect(0,0,256,256);for(let V=0;V<256;V+=8){let k=V/8%2*10;for(let G=-10;G<266;G+=20){let q=Math.floor((H()-0.5)*26);X.fillStyle=`rgb(${112+q}, ${58+Math.floor(q*0.5)}, ${45+Math.floor(q*0.4)})`,X.fillRect(G+k,V,18,6)}}let D=4,O=5,N=256/D,F=256/O;for(let V=0;V<O;V++)for(let k=0;k<D;k++){let G=k*N+12,q=V*F+10,L=N-24,I=F-18;if(X.fillStyle="#473d38",X.fillRect(G-3,q-4,L+6,4),X.fillRect(G-2,q+I,L+4,3),H()<0.48){let _=H()<0.8?"#ffcf7d":"#fff0c8";X.fillStyle=_,X.fillRect(G,q,L,I),Y.fillStyle=_,Y.fillRect(G,q,L,I),X.fillStyle="#2d2320",X.fillRect(G+L/2-1,q,2,I),X.fillRect(G,q+I/2-1,L,2)}else X.fillStyle="#1f232c",X.fillRect(G,q,L,I)}X.strokeStyle="#17191d",X.lineWidth=2.5;for(let V=0;V<O;V++){let k=V*F+F-9;if(X.strokeRect(133.12,k-9,107.52,9),V<O-1)X.beginPath(),X.moveTo(143.36,k),X.lineTo(225.28,k+F-9),X.stroke()}J.brickDiff=cJ($,1,1,!0),J.brickEm=cJ(U,1,1,!0)}{let $=gJ(256,256),X=$.getContext("2d"),U=gJ(256,256),Y=U.getContext("2d"),H=o9(404);X.fillStyle="#5f554c",X.fillRect(0,0,256,256),Y.fillStyle="#000000",Y.fillRect(0,0,256,256);let D=4,O=4,N=256/D,F=198/O;for(let V=0;V<O;V++){X.fillStyle="#4a423b",X.fillRect(0,V*F,256,4);for(let k=0;k<D;k++){let G=k*N+10,q=V*F+8,L=N-20,I=F-14;if(H()<0.52){let _=H()<0.65?"#ffd485":"#ffb8a0";X.fillStyle=_,X.fillRect(G,q,L,I),Y.fillStyle=_,Y.fillRect(G,q,L,I)}else X.fillStyle="#202229",X.fillRect(G,q,L,I)}}X.fillStyle="#271a1c",X.fillRect(0,198,256,58),X.fillStyle="#b91c1c",X.fillRect(6,200,244,13),X.fillStyle="#fef08a",X.fillRect(14,218,228,30),Y.fillStyle="#fde68a",Y.fillRect(14,218,228,30),Y.fillStyle="#fb7185",Y.fillRect(10,202,236,7),J.sohoDiff=cJ($,1,1,!0),J.sohoEm=cJ(U,1,1,!0)}{let $=gJ(256,256),X=$.getContext("2d"),U=gJ(256,256),Y=U.getContext("2d"),H=o9(505);X.fillStyle="#62473b",X.fillRect(0,0,256,256),Y.fillStyle="#000000",Y.fillRect(0,0,256,256),X.fillStyle="#473329",X.fillRect(0,0,256,14);for(let V=8;V<256;V+=18)X.fillStyle="#382720",X.fillRect(V,10,8,8);let D=3,O=4,N=256/D,F=232/O;for(let V=0;V<O;V++)for(let k=0;k<D;k++){let G=k*N+18,q=22+V*F+10,L=N-36,I=F-18;if(X.fillStyle="#49352c",X.fillRect(G-4,q-5,L+8,5),H()<0.55)X.fillStyle="#ffe09e",X.fillRect(G,q,L,I),Y.fillStyle="#ffd584",Y.fillRect(G,q,L,I);else X.fillStyle="#1e2028",X.fillRect(G,q,L,I)}J.brownDiff=cJ($,1,1,!0),J.brownEm=cJ(U,1,1,!0)}{let $=gJ(256,256),X=$.getContext("2d"),U=o9(606);X.fillStyle="#25272d",X.fillRect(0,0,256,256);for(let Y=0;Y<1800;Y++){let H=30+Math.floor(U()*20);X.fillStyle=`rgb(${H},${H+1},${H+4})`,X.fillRect(U()*256,U()*256,2,2)}X.fillStyle="#565963",X.fillRect(0,0,12,256),X.fillRect(244,0,12,256),X.fillStyle="#eab308",X.fillRect(123,0,3,256),X.fillRect(130,0,3,256),X.fillStyle="rgba(241, 245, 249, 0.8)";for(let Y=8;Y<256;Y+=44)X.fillRect(62.5,Y,3,22),X.fillRect(190.5,Y,3,22);J.road=cJ($,1,1,!0)}{let $=gJ(128,128),X=$.getContext("2d"),U=o9(707);X.fillStyle="#2a2b30",X.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=10){let H=Y/10%2*8;for(let D=-8;D<136;D+=16){let O=62+Math.floor(U()*26);X.fillStyle=`rgb(${O+4},${O},${O-2})`,X.fillRect(D+H+1,Y+1,14,8)}}J.cobble=cJ($,8,8,!0)}J.billboards=[],[{bg1:"#0f172a",bg2:"#7c3aed",accent:"#f43f5e",title:"HUDSON LIVE",sub:"BROADWAY • TONIGHT 20:00"},{bg1:"#042f2e",bg2:"#0284c7",accent:"#38bdf8",title:"CROSS TOWER",sub:"EAST RIVER FUTURE GRID"},{bg1:"#450a0a",bg2:"#ea580c",accent:"#fde047",title:"NY METRO 24/7",sub:"BREAKING: POWER SURGE ALERT"},{bg1:"#1e1b4b",bg2:"#db2777",accent:"#22d3ee",title:"MIDTOWN PULSE",sub:"TIMES SQ • 42ND ST"}].forEach((K,W)=>{let $=gJ(512,256),X=$.getContext("2d"),U=X.createLinearGradient(0,0,512,256);U.addColorStop(0,K.bg1),U.addColorStop(1,K.bg2),X.fillStyle=U,X.fillRect(0,0,512,256),X.fillStyle=K.accent,X.globalAlpha=0.28,X.beginPath(),X.arc(420,128,110,0,Math.PI*2),X.fill(),X.globalAlpha=1,X.fillRect(0,0,512,12),X.fillRect(0,244,512,12),X.fillStyle="#ffffff",X.font='900 54px "Montserrat", "Inter", sans-serif',X.textAlign="left",X.textBaseline="middle",X.fillText(K.title,28,106),X.fillStyle=K.accent,X.font='800 24px "Inter", sans-serif',X.fillText(K.sub,30,168),X.fillStyle="rgba(0,0,0,0.16)";for(let Y=0;Y<256;Y+=6)X.fillRect(0,Y,512,2);J.billboards[W]=cJ($,1,1,!0)}),J.neonSigns=[],[{bg:"#2e0814",fg:"#fb7185",txt:"DRAGON NOODLE • 龍麵"},{bg:"#08272e",fg:"#22d3ee",txt:"CANAL TECH • 訊電"},{bg:"#2b1b05",fg:"#facc15",txt:"SOHO ESPRESSO • 24H"},{bg:"#0c2614",fg:"#4ade80",txt:"LITTLE ITALY • TRATTORIA"}].forEach((K,W)=>{let $=gJ(256,64),X=$.getContext("2d");X.fillStyle=K.bg,X.fillRect(0,0,256,64),X.strokeStyle=K.fg,X.lineWidth=4,X.strokeRect(4,4,248,56),X.fillStyle=K.fg,X.font='900 20px "Inter", sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText(K.txt,128,33),J.neonSigns[W]=cJ($,1,1,!0)});{let $=gJ(256,256),X=$.getContext("2d"),U=o9(909);X.fillStyle="#0b1e33",X.fillRect(0,0,256,256);for(let Y=0;Y<420;Y++){let H=U()*256,D=U()*256,O=12+U()*34;X.fillStyle=U()<0.5?"rgba(110, 175, 225, 0.14)":"rgba(15, 38, 64, 0.28)",X.fillRect(H,D,O,2.5)}J.water=cJ($,22,22,!0)}{let K=gJ(64,64),W=K.getContext("2d"),$=W.createRadialGradient(32,32,4,32,32,30);$.addColorStop(0,"rgba(235, 245, 255, 0.65)"),$.addColorStop(0.55,"rgba(200, 218, 238, 0.25)"),$.addColorStop(1,"rgba(200, 218, 238, 0)"),W.fillStyle=$,W.fillRect(0,0,64,64),J.steam=new L7(K)}{let K=gJ(256,128),W=K.getContext("2d");W.fillStyle="#57362e",W.fillRect(0,0,256,128);let $=["#ec4899","#22d3ee","#facc15","#a855f7","#4ade80"];for(let X=0;X<12;X++)W.fillStyle=$[X%$.length],W.globalAlpha=0.72,W.beginPath(),W.arc(24+X*20,48+X*29%44,16+X%3*8,0,Math.PI*2),W.fill();W.globalAlpha=1,W.fillStyle="#ffffff",W.font='900 34px "Montserrat", sans-serif',W.fillText("BKLYN",46,78),J.graffiti=cJ(K,1,1,!0)}return J}var d8=-2.2;var rZ=[{id:"manhattan",name:"Манхэттен",x1:-175,x2:135,z1:-620,z2:345,y:0,color:"#2b2d36"},{id:"roosevelt",name:"Остров Рузвельт",x1:178,x2:204,z1:-235,z2:-45,y:0,color:"#334237"},{id:"liberty",name:"Остров Свободы",x1:-265,x2:-215,z1:455,z2:505,y:0.4,color:"#394f3c"},{id:"brooklyn",name:"Бруклин",x1:245,x2:640,z1:15,z2:560,y:0,color:"#2d2b33"},{id:"queens",name:"Квинс",x1:245,x2:740,z1:-380,z2:15,y:0,color:"#2e3236"},{id:"bronx",name:"Бронкс",x1:-75,x2:455,z1:-810,z2:-430,y:0,color:"#2c2930"},{id:"staten",name:"Статен-Айленд",x1:-535,x2:-105,z1:565,z2:910,y:0,color:"#2e3c31"},{id:"palisades",name:"Западный берег Гудзона",x1:-435,x2:-285,z1:-610,z2:-495,y:2.5,color:"#323f35"}],S7=[{id:"fidi",borough:"Манхэттен",name:"Финансовый квартал",sub:"One WTC и набережная",x:-20,z:265,r:130,color:"#38bdf8"},{id:"chinatown",borough:"Манхэттен",name:"Чайнатаун и Сохо",sub:"Неоновые вывески и дворы",x:35,z:92,r:110,color:"#fb7185"},{id:"midtown",borough:"Манхэттен",name:"Мидтаун и Таймс-сквер",sub:"Empire State, Chrysler, щиты",x:-25,z:-90,r:140,color:"#facc15"},{id:"centralpark",borough:"Манхэттен",name:"Центральный парк",sub:"Озёра, аллеи и каменные мосты",x:-20,z:-345,r:135,color:"#4ade80"},{id:"dumbo",borough:"Бруклин",name:"DUMBO",sub:"Брусчатка и склады у моста",x:305,z:220,r:95,color:"#f97316"},{id:"bkheights",borough:"Бруклин",name:"Бруклин-Хайтс",sub:"Таунхаусы и Променад",x:320,z:375,r:110,color:"#fb923c"},{id:"williamsburg",borough:"Бруклин",name:"Уильямсбург",sub:"Граффити, водонапорные баки и пирсы",x:345,z:85,r:105,color:"#e879f9"},{id:"lic",borough:"Квинс",name:"Лонг-Айленд-Сити",sub:"Башни, склады и набережная",x:345,z:-135,r:115,color:"#22d3ee"},{id:"flushing",borough:"Квинс",name:"Флашинг-Медоуз",sub:"Парк и монумент Unisphere",x:595,z:-185,r:130,color:"#34d399"},{id:"bronx",borough:"Бронкс",name:"Бронкс и Депо Эдди",sub:"Эстакады метро, стадион и доки",x:165,z:-595,r:190,color:"#c084fc"},{id:"staten",borough:"Статен-Айленд",name:"Статен-Айленд",sub:"Паромный терминал, порт и маяк",x:-255,z:685,r:175,color:"#60a5fa"},{id:"gwb",borough:"Мост",name:"Мост Дж. Вашингтона",sub:"Двухъярусная переправа через Гудзон",x:-230,z:-550,r:95,color:"#a78bfa"}],c8=[{id:"brooklyn",name:"Бруклинский мост",style:"gothic",x1:120,z1:235,x2:262,z2:235,deckY:11,width:18,color:"#a89f91"},{id:"manhattan",name:"Манхэттенский мост",style:"manhattan",x1:120,z1:175,x2:262,z2:175,deckY:12,width:20,color:"#3b82c4"},{id:"williamsburg",name:"Вильямсбургский мост",style:"truss",x1:120,z1:82,x2:262,z2:82,deckY:11,width:17,color:"#7c8594"},{id:"queensboro",name:"Мост Квинсборо",style:"cantilever",x1:120,z1:-140,x2:262,z2:-140,deckY:13,width:18,color:"#8f98a6"},{id:"gwb",name:"Мост Джорджа Вашингтона",style:"double_deck",x1:-315,z1:-550,x2:-150,z2:-550,deckY:15,width:22,color:"#94a3b8"},{id:"verrazzano",name:"Мост Верразано-Нарроус",style:"verrazzano",x1:-120,z1:615,x2:265,z2:520,deckY:18,width:20,color:"#7f8ea3"},{id:"rfk",name:"Развязка RFK (Triborough)",style:"rfk",x1:120,z1:-425,x2:270,z2:-345,branchX:195,branchZ:-440,deckY:12,width:16,color:"#8596a8"}];function tZ(J,Q){let Z=null;for(let K of c8){let W=K.x2-K.x1,$=K.z2-K.z1,X=Math.hypot(W,$)||1,U=W/X,Y=$/X,H=J-K.x1,D=Q-K.z1,O=H*U+D*Y,N=Math.abs(-H*Y+D*U),F=36;if(O>=-36&&O<=X+36&&N<=K.width*0.58){let V=1;if(O<0)V=1+O/36;else if(O>X)V=1-(O-X)/36;let k=Math.sin(Math.max(0,Math.min(1,O/X))*Math.PI)*2.2,G=Math.max(0,K.deckY*Math.max(0,Math.min(1,V))+k*V);if(Z===null||G>Z)Z=G}if(K.id==="rfk"){let V=(K.x1+K.x2)*0.5,k=(K.z1+K.z2)*0.5,G=K.branchX-V,q=K.branchZ-k,L=Math.hypot(G,q)||1,I=G/L,A=q/L,_=J-V,y=Q-k,E=_*I+y*A,R=Math.abs(-_*A+y*I);if(E>=-10&&E<=L+32&&R<=9.5){let T=E<=L?1:Math.max(0,1-(E-L)/32),g=K.deckY*T;if(Z===null||g>Z)Z=g}}}return Z}function a9(J,Q){let Z=tZ(J,Q);if(Z!==null&&Z>0.2)return{y:Z,onLand:!0,onBridge:!0};for(let K of rZ)if(J>=K.x1&&J<=K.x2&&Q>=K.z1&&Q<=K.z2){let W=K.y;if(K.id==="staten"&&J<-275&&Q>665){let $=Math.sin((J+380)*0.025)*Math.cos((Q-770)*0.025);W+=Math.max(0,$*9.5+4.5)}if(K.id==="manhattan"&&J>-115&&J<85&&Q>-470&&Q<-220){let $=(J+15)/95,X=(Q+345)/115,U=Math.max(0,1-($*$+X*X));W+=U*(Math.sin(J*0.05)*Math.cos(Q*0.04)*1.4+0.8)}if(Z!==null)W=Math.max(W,Z);return{y:W,onLand:!0,onBridge:!1}}if(Z!==null)return{y:Z,onLand:!0,onBridge:!0};return{y:-2.2,onLand:!1,onBridge:!1}}function x$(J,Q){let Z=S7[0],K=1/0;for(let W of S7){let $=Math.hypot(J-W.x,Q-W.z)-W.r*0.35;if($<K)K=$,Z=W}return Z}function MN(J){return function(){let Q=J+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function g$(J,Q){let Z=[],K=[],W=[],$=[],X=[],U=null,Y=null;function H(C,z,c,f,i){Z.push({x1:C-c*0.5,x2:C+c*0.5,z1:z-f*0.5,z2:z+f*0.5,maxY:i})}let D=new h0({map:Q.glassDiff,emissiveMap:Q.glassEm,emissive:new c0("#ffdca8"),emissiveIntensity:0.75,roughness:0.28,metalness:0.55}),O=new h0({map:Q.decoDiff,emissiveMap:Q.decoEm,emissive:new c0("#ffda96"),emissiveIntensity:0.65,roughness:0.58,metalness:0.18}),N=new h0({map:Q.brickDiff,emissiveMap:Q.brickEm,emissive:new c0("#ffcf80"),emissiveIntensity:0.68,roughness:0.78,metalness:0.08}),F=new h0({map:Q.sohoDiff,emissiveMap:Q.sohoEm,emissive:new c0("#ffd699"),emissiveIntensity:0.78,roughness:0.68,metalness:0.14}),V=new h0({map:Q.brownDiff,emissiveMap:Q.brownEm,emissive:new c0("#ffd08a"),emissiveIntensity:0.68,roughness:0.8,metalness:0.06});K.push(D,O,N,F,V);let k=new h0({color:"#474c57",roughness:0.85,metalness:0.1}),G=new h0({color:"#333a45",roughness:0.52,metalness:0.72}),q=new h0({color:"#3d79b3",roughness:0.45,metalness:0.62}),L=new h0({color:"#9c9385",roughness:0.82,metalness:0.08}),I=new h0({color:"#5fa392",roughness:0.46,metalness:0.42}),A=new h0({color:"#262932",roughness:0.88}),_=new h0({color:"#2b5933",roughness:0.92}),y=new h0({color:"#6b4a33",roughness:0.85});{let C=new oJ(3400,3400),z=new h0({color:"#0e2842",map:Q.water,roughness:0.18,metalness:0.68,emissive:new c0("#08192b"),emissiveIntensity:0.4});Y=new t(C,z),Y.rotation.x=-Math.PI/2,Y.position.y=d8,J.add(Y)}{let C=new h0({color:"#3f424a",roughness:0.88});for(let m of rZ){let N0=m.x2-m.x1,u=m.z2-m.z1,j=(m.x1+m.x2)*0.5,_0=(m.z1+m.z2)*0.5,O0=3.2+m.y,V0=new M0(N0,O0,u),b0=new h0({color:m.color,roughness:0.88,metalness:0.06}),u0=new t(V0,[C,C,b0,C,C,C]);u0.position.set(j,m.y-O0*0.5,_0),J.add(u0)}let z=new h0({map:Q.cobble,roughness:0.65,metalness:0.18}),c=new t(new oJ(140,130),z);c.rotation.x=-Math.PI/2,c.position.set(315,0.06,222),J.add(c);let f=new t(new oJ(196,252),_);f.rotation.x=-Math.PI/2,f.position.set(-15,0.07,-345),J.add(f);let i=new h0({color:"#143b5c",roughness:0.14,metalness:0.72}),K0=new t(new i9(28,24),i);K0.rotation.x=-Math.PI/2,K0.scale.set(1.3,0.85,1),K0.position.set(-22,0.12,-295),J.add(K0);let o=new t(new i9(34,24),i);o.rotation.x=-Math.PI/2,o.scale.set(1.2,1,1),o.position.set(-8,0.12,-395),J.add(o);let Y0=new ZJ,E0=new t(new M0(36,1,6.5),L);E0.position.set(-22,2.2,-295),Y0.add(E0);for(let m of[-3.1,3.1]){let N0=new t(new M0(36,1.3,0.45),G);N0.position.set(-22,3.2,-295+m),Y0.add(N0)}for(let m of[-40,-4]){let N0=new t(new M0(10,0.8,6.5),L);N0.position.set(m,1.1,-295),N0.rotation.z=m<-22?0.2:-0.2,Y0.add(N0)}J.add(Y0);let F0=new t(new oJ(255,250),_);F0.rotation.x=-Math.PI/2,F0.position.set(595,0.07,-185),J.add(F0);let D0=new t(new xJ(135,22,18),_);D0.scale.set(1.4,1,1.2),D0.position.set(-390,9.5,785),J.add(D0)}{let C=(z,c,f,i,K0=14)=>{let o=f-z,Y0=i-c,E0=Math.hypot(o,Y0),F0=Q.road.clone();F0.needsUpdate=!0,F0.repeat.set(1,Math.max(1,Math.round(E0/28)));let D0=new h0({map:F0,roughness:0.72,metalness:0.14}),m=new t(new oJ(K0,E0),D0);m.rotation.x=-Math.PI/2,m.rotation.z=-Math.atan2(o,Y0),m.position.set((z+f)*0.5,0.09,(c+i)*0.5),J.add(m)};for(let z of[-135,-75,-20,45,100])C(z,-595,z,325,14);for(let z of[-550,-490,-210,-140,-75,0,82,175,235,305])C(-165,z,128,z,13);C(-72,-205,18,125,14);for(let z of[268,338,425,535])C(z,25,z,535,13);for(let z of[82,175,235,315,420,515])C(255,z,610,z,13);for(let z of[275,365,465])C(z,-355,z,15,13);for(let z of[-335,-230,-140,-40])C(255,z,710,z,13);for(let z of[-35,75,180,310,415])C(z,-785,z,-445,13);for(let z of[-725,-620,-535,-455])C(-60,z,435,z,13);C(-125,615,-485,615,13),C(-175,580,-175,860,13),C(-325,615,-325,845,12),C(-475,615,-475,795,12)}let E={glass:[],deco:[],brick:[],soho:[],brown:[]},R=[],T=[],g=[],b=[],h=MN(202612),X0=[-135,-75,-20,45,100,268,338,425,535,275,365,465,-35,75,180,310,415,-175,-325,-475],P=[-550,-490,-210,-140,-75,0,82,175,235,305,315,420,515,-335,-230,-40,-725,-620,-535,-455,615],v=[{x:-35,z:260,r:34},{x:-18,z:-86,r:38},{x:18,z:-120,r:28},{x:76,z:-130,r:26},{x:10,z:-20,r:22},{x:-120,z:-95,r:36},{x:300,z:175,r:24},{x:295,z:235,r:26},{x:265,z:375,r:28},{x:595,z:-185,r:65},{x:115,z:-570,r:58},{x:340,z:-485,r:36},{x:-155,z:600,r:38},{x:-245,z:660,r:44},{x:-475,z:605,r:32}];function n(C,z,c,f){if(C>-118&&C<88&&z>-475&&z<-218)return!1;if(C>470&&C<725&&z>-312&&z<-58)return!1;for(let i of X0)if(Math.abs(C-i)<c*0.5+9.5)return!1;for(let i of P)if(Math.abs(z-i)<f*0.5+9.5)return!1;for(let i of v)if(Math.hypot(C-i.x,z-i.z)<i.r+Math.max(c,f)*0.45)return!1;return!0}function x(C,z,c,f,i,K0,o,Y0,E0=0,F0=0){for(let D0=C;D0<=z;D0+=i)for(let m=c;m<=f;m+=i){let N0=D0+(h()-0.5)*i*0.28,u=m+(h()-0.5)*i*0.28,j=i*(0.58+h()*0.28),_0=i*(0.58+h()*0.28);if(!n(N0,u,j,_0))continue;let O0=o+Math.pow(h(),1.35)*(Y0-o),V0=K0(N0,u,O0);if(E[V0].push({x:N0,z:u,w:j,d:_0,h:O0}),R.push({x:N0,z:u,w:j*0.96,d:_0*0.96,y:O0+0.35}),O0>48&&h()<0.55){let b0=j*0.62,u0=_0*0.62,o0=10+h()*18;E[V0].push({x:N0,z:u,w:b0,d:u0,h:O0+o0}),R.push({x:N0,z:u,w:b0*0.9,d:u0*0.9,y:O0+o0+0.35})}if(E0>0&&h()<E0)T.push({x:N0+j*0.2,y:O0+2.8,z:u-_0*0.2});if(F0>0&&h()<F0)b.push({x:N0,y:5.5+h()*5,z:u+_0*0.52,idx:Math.floor(h()*4)});if(V0==="soho"||V0==="brick"){if(h()<0.38)g.push({x:N0+j*0.51,y:O0*0.52,z:u,h:O0*0.72})}H(N0,u,j,_0,O0)}}x(-155,118,185,330,22,()=>h()<0.68?"glass":"deco",38,108,0.04,0.05),x(-155,118,12,170,20,()=>h()<0.62?"soho":"brick",16,36,0.22,0.38),x(-155,118,-205,8,23,()=>h()<0.55?"glass":"deco",42,118,0.08,0.14),x(-155,118,-605,-482,22,()=>h()<0.55?"brick":"brown",18,42,0.14,0.08),x(265,420,155,295,22,()=>"brick",16,32,0.24,0.08),x(292,560,305,520,21,()=>h()<0.75?"brown":"brick",11,22,0.08,0.02),x(265,580,25,150,22,()=>h()<0.7?"brick":"soho",12,28,0.36,0.12),x(265,455,-355,5,24,(C)=>C<345?"glass":"brick",16,68,0.12,0.06),x(-55,435,-790,-445,23,()=>h()<0.78?"brick":"brown",14,34,0.16,0.08),x(-510,-125,640,885,28,()=>"brown",7,15,0.02,0);let s=new M0(1,1,1),S=new _J,Q0={glass:D,deco:O,brick:N,soho:F,brown:V};for(let[C,z]of Object.entries(E)){if(!z.length)continue;let c=new hJ(s,Q0[C],z.length);z.forEach((f,i)=>{S.position.set(f.x,f.h*0.5,f.z),S.scale.set(f.w,f.h,f.d),S.rotation.set(0,0,0),S.updateMatrix(),c.setMatrixAt(i,S.matrix)}),c.instanceMatrix.needsUpdate=!0,J.add(c)}if(R.length){let C=new hJ(s,A,R.length);R.forEach((z,c)=>{S.position.set(z.x,z.y,z.z),S.scale.set(z.w,0.7,z.d),S.rotation.set(0,0,0),S.updateMatrix(),C.setMatrixAt(c,S.matrix)}),C.instanceMatrix.needsUpdate=!0,J.add(C)}if(T.length){let C=new WJ(1.6,1.6,2.8,10),z=new xJ(1.75,1.3,10),c=new hJ(C,y,T.length),f=new hJ(z,A,T.length);T.forEach((i,K0)=>{S.position.set(i.x,i.y,i.z),S.scale.set(1,1,1),S.rotation.set(0,0,0),S.updateMatrix(),c.setMatrixAt(K0,S.matrix),S.position.set(i.x,i.y+2,i.z),S.updateMatrix(),f.setMatrixAt(K0,S.matrix)}),J.add(c,f)}if(g.length){let C=new M0(1.2,1,3.6),z=new hJ(C,G,g.length);g.forEach((c,f)=>{S.position.set(c.x,c.y,c.z),S.scale.set(1,c.h,1),S.rotation.set(0,0,0),S.updateMatrix(),z.setMatrixAt(f,S.matrix)}),J.add(z)}let Z0=new oJ(7.2,2);Q.neonSigns.forEach((C)=>{X.push(new DJ({map:C,side:TJ}))}),b.slice(0,56).forEach((C)=>{let z=new t(Z0,X[C.idx%X.length]);z.position.set(C.x,C.y,C.z),J.add(z)});{let C=new ZJ;C.position.set(-35,0,260);let z=new t(new M0(28,22,28),D);z.position.y=11,C.add(z);let c=new t(new WJ(11.5,17,155,8),D);c.position.y=99,c.rotation.y=Math.PI/8,C.add(c);let f=new t(new WJ(11.8,11.8,3.5,16),G);f.position.y=178,C.add(f);let i=new t(new WJ(0.45,2.2,48,8),L);i.position.y=203,C.add(i);let K0=new t(new O9(1.8,12,12),new DJ({color:"#e0f2fe"}));K0.position.y=228,C.add(K0),J.add(C),H(-35,260,29,29,228)}{let C=new ZJ;C.position.set(-240,0.4,480);let z=new t(new WJ(16,19,6,10),L);z.position.y=3,C.add(z);let c=new t(new M0(12,22,12),L);c.position.y=17,C.add(c);let f=new t(new WJ(3.4,5.8,25,12),I);f.position.y=40.5,C.add(f);let i=new t(new O9(2.5,12,12),I);i.position.y=55,C.add(i);for(let F0=0;F0<7;F0++){let D0=-1.1+F0/6*2.2,m=new t(new xJ(0.28,2.4,5),I);m.position.set(Math.sin(D0)*2.7,56.6+Math.cos(D0)*0.9,0.4),m.rotation.z=-D0*0.8,C.add(m)}let K0=new t(new WJ(0.85,1.05,13,8),I);K0.position.set(3.8,56,0),K0.rotation.z=-0.22,C.add(K0);let o=new t(new xJ(1.5,4.2,8),new DJ({color:"#fde047"}));o.position.set(5.2,64.5,0),C.add(o);let Y0=new p6("#fbbf24",18,55);Y0.position.set(5.2,65,0),C.add(Y0);let E0=new t(new M0(1.2,4.2,3),I);E0.position.set(-4,48,1.6),C.add(E0),J.add(C)}{let C=new ZJ;C.position.set(18,0,-120);let z=[[26,32,22,16],[20,88,17,76],[14,24,13,132],[9,16,9,152]];for(let[f,i,K0,o]of z){let Y0=new t(new M0(f,i,K0),O);Y0.position.y=o,C.add(Y0)}let c=new t(new WJ(0.5,3,36,12),new h0({color:"#e2e8f0",emissive:"#a855f7",emissiveIntensity:0.9,metalness:0.8,roughness:0.25}));c.position.y=178,C.add(c),J.add(C),H(18,-120,27,23,196)}{let C=new ZJ;C.position.set(76,0,-130);let z=new t(new M0(20,118,20),O);z.position.y=59,C.add(z);let c=new h0({color:"#e2e8f0",emissive:"#fef3c7",emissiveIntensity:0.48,metalness:0.9,roughness:0.18});for(let i=0;i<6;i++){let K0=9.5-i*1.4,o=new t(new WJ(K0*0.72,K0,5.2,12),c);o.position.y=120+i*5,C.add(o)}let f=new t(new xJ(1.1,22,8),c);f.position.y=160,C.add(f),J.add(C),H(76,-130,21,21,171)}{let C=new ZJ;C.position.set(10,0,-20);let z=new t(new WJ(12,12,58,3),O);z.position.y=29,z.rotation.y=Math.PI,C.add(z);let c=new t(new WJ(12.8,12.8,2.2,3),L);c.position.y=58.5,c.rotation.y=Math.PI,C.add(c),J.add(C),H(10,-20,18,18,60)}{let C=new ZJ;C.position.set(-120,0,-95);let z=new t(new M0(20,118,20),D);z.position.set(-16,59,-12),C.add(z);let c=new t(new M0(16,1.8,10),G);c.position.set(-5,96,-12),C.add(c);let f=new t(new M0(18,92,18),D);f.position.set(14,46,-16),C.add(f);let i=new h0({color:"#b4693e",metalness:0.82,roughness:0.25}),K0=new t(new WJ(9.5,4.5,19,12,1,!0),i);K0.position.set(0,9.5,14),C.add(K0),J.add(C)}{let C=new ZJ;C.position.set(-18,0,-86);let z=[{x:-24,y:20,z:0,ry:Math.PI/2,w:30,h:16,idx:0},{x:-24,y:38,z:-6,ry:Math.PI/2,w:22,h:13,idx:1},{x:24,y:22,z:4,ry:-Math.PI/2,w:32,h:17,idx:2},{x:24,y:41,z:-4,ry:-Math.PI/2,w:24,h:14,idx:3},{x:0,y:24,z:-26,ry:0,w:28,h:18,idx:1},{x:0,y:45,z:-26,ry:0,w:22,h:13,idx:0},{x:0,y:22,z:28,ry:Math.PI,w:26,h:16,idx:2}];for(let f of z){let i=new DJ({map:Q.billboards[f.idx],color:"#ffffff"});W.push(i);let K0=new t(new oJ(f.w,f.h),i);K0.position.set(f.x,f.y,f.z),K0.rotation.y=f.ry,C.add(K0);let o=new t(new M0(f.w+2,f.h+18,6),D);o.position.set(f.x-Math.sin(f.ry)*3.4,f.y-6,f.z-Math.cos(f.ry)*3.4),o.rotation.y=f.ry,C.add(o)}let c=new h0({color:"#dc2626",emissive:"#ef4444",emissiveIntensity:0.45,roughness:0.4});W.push(c);for(let f=0;f<5;f++){let i=new t(new M0(16,1,2.2),c);i.position.set(0,0.5+f*0.9,-12+f*1.9),C.add(i)}J.add(C)}{let C=new ZJ;C.position.set(45,0,98);let z=new h0({color:"#b91c1c",roughness:0.42}),c=new h0({color:"#facc15",emissive:"#eab308",emissiveIntensity:0.4,metalness:0.7});for(let o of[-9,9]){let Y0=new t(new WJ(0.75,0.9,13,8),z);Y0.position.set(o,6.5,0),C.add(Y0)}let f=new t(new M0(22,2.2,2.4),z);f.position.y=12.2,C.add(f);let i=new t(new M0(24,1.2,3.8),c);i.position.y=13.8,C.add(i);let K0=new DJ({color:"#fb7185"});for(let o=-3;o<=3;o++){let Y0=new t(new O9(0.65,8,8),K0);Y0.position.set(o*2.6,10.6-Math.cos(o*0.35)*0.6,0),C.add(Y0)}J.add(C)}{let C=new t(new M0(16,4.2,165),L);C.position.set(256,2.1,380),J.add(C);let z=new t(new M0(15.6,0.4,165),y);z.position.set(256,4.3,380),J.add(z);let c=new t(new M0(0.5,1.3,165),G);c.position.set(248.4,5.1,380),J.add(c);for(let i of[292,468]){let K0=new t(new M0(14,0.6,16),L);K0.position.set(256,2.1,i),K0.rotation.x=i<380?-0.26:0.26,J.add(K0)}for(let i of[52,118]){let K0=new t(new M0(44,1.2,12),y);K0.position.set(224,-0.3,i),J.add(K0)}let f=new t(new oJ(24,10),new h0({map:Q.graffiti,roughness:0.75}));f.position.set(288,5.2,95),f.rotation.y=-Math.PI/2,J.add(f)}{let C=new ZJ;C.position.set(595,0,-185);let z=new t(new WJ(32,34,1.6,32),L);z.position.y=0.8,C.add(z);let c=new t(new i9(30.5,32),new h0({color:"#1b5e7a",roughness:0.14,metalness:0.72}));c.rotation.x=-Math.PI/2,c.position.y=1.66,C.add(c);let f=new h0({color:"#dbe4ef",metalness:0.92,roughness:0.2}),i=new t(new WJ(3.2,6.5,7,3),f);i.position.y=5,C.add(i);let K0=new ZJ;K0.position.y=22.5,K0.rotation.z=0.38;let o=15.5;for(let Y0=0;Y0<6;Y0++){let E0=new t(new f9(o,0.36,8,36),f);E0.rotation.y=Y0/6*Math.PI,K0.add(E0)}for(let Y0 of[-0.55,-0.25,0,0.25,0.55]){let E0=Math.cos(Y0*Math.PI*0.5)*o,F0=Math.sin(Y0*Math.PI*0.5)*o,D0=new t(new f9(E0,0.3,8,32),f);D0.rotation.x=Math.PI/2,D0.position.y=F0,K0.add(D0)}for(let Y0=0;Y0<3;Y0++){let E0=new t(new f9(o+4.2,0.16,6,40),f);E0.rotation.set(0.7+Y0*0.45,Y0*1.1,0.3),K0.add(E0)}C.add(K0),J.add(C);for(let Y0 of[-110,-165]){let E0=new t(new M0(10,15,6),G);E0.position.set(248,7.5,Y0),J.add(E0)}}{let C=(F0,D0,m,N0)=>{let u=m-F0,j=N0-D0,_0=Math.hypot(u,j),O0=Math.atan2(u,j),V0=new t(new M0(9.5,1.4,_0),G);V0.position.set((F0+m)*0.5,12.2,(D0+N0)*0.5),V0.rotation.y=O0,J.add(V0);let b0=Math.floor(_0/28);for(let u0=0;u0<=b0;u0++){let o0=u0/Math.max(1,b0),l=F0+u*o0,FJ=D0+j*o0,KJ=new t(new M0(1.4,12.2,1.4),G);KJ.position.set(l,6.1,FJ),J.add(KJ)}};C(-55,-535,435,-535),C(180,-775,180,-455);let z=new ZJ;z.position.set(115,0,-570);let c=new t(new WJ(44,48,22,24,1,!0),L);c.position.y=11,z.add(c);let f=new t(new i9(42,24),_);f.rotation.x=-Math.PI/2,f.position.y=0.25,z.add(f);let i=new DJ({color:"#f8fafc"});for(let F0=0;F0<4;F0++){let D0=F0*Math.PI/2+0.4,m=new t(new M0(2,34,2),G);m.position.set(Math.cos(D0)*44,17,Math.sin(D0)*44),z.add(m);let N0=new t(new M0(8,3.5,2),i);N0.position.set(Math.cos(D0)*43,35,Math.sin(D0)*43),N0.lookAt(0,12,0),z.add(N0)}J.add(z);let K0=new ZJ;K0.position.set(340,0,-485);let o=new t(new M0(34,13,24),N);o.position.y=6.5,K0.add(o);let Y0=new t(new WJ(12,12,34,12,1,!1,0,Math.PI),G);Y0.rotation.z=Math.PI/2,Y0.position.y=13,K0.add(Y0);let E0=new t(new oJ(12,7.5),new DJ({color:"#fbbf24"}));E0.position.set(0,4.2,12.1),K0.add(E0),J.add(K0),H(340,-485,35,25,18)}{let C=new ZJ;C.position.set(-155,0,575);let z=new t(new M0(44,12,18),D);z.position.y=6,C.add(z);let c=new t(new M0(48,2.2,22),new h0({color:"#2b7a62",roughness:0.45,metalness:0.3}));c.position.y=13,C.add(c);for(let u of[-14,14]){let j=new t(new M0(6,1.8,28),y);j.position.set(u,0.2,-20),C.add(j)}J.add(C);let f=new h0({color:"#dc2626",roughness:0.5,metalness:0.4}),i=["#ef4444","#2563eb","#f59e0b","#16a34a","#0284c7"];for(let u=0;u<3;u++){let j=-215-u*42,_0=595,O0=new t(new M0(2.4,34,2.4),f);O0.position.set(j-7,17,595);let V0=O0.clone();V0.position.set(j+7,17,595);let b0=new t(new M0(22,2.6,44),f);b0.position.set(j,33,587),J.add(O0,V0,b0)}for(let u=0;u<18;u++){let j=i[u%i.length],_0=new t(new M0(12,4.2,5.2),new h0({color:j,roughness:0.65}));_0.position.set(-220-u%6*16,2.1+Math.floor(u/6)*4.3,645+u%2*14),J.add(_0)}let K0=new ZJ;K0.position.set(-475,0,595);let o=new t(new WJ(3.2,5.5,32,16),new h0({color:"#f1f5f9",roughness:0.6}));o.position.y=16,K0.add(o);let Y0=new t(new WJ(4.1,4.6,6.5,16),f);Y0.position.y=18,K0.add(Y0);let E0=new t(new WJ(3.3,3.3,4.5,12),new DJ({color:"#fef08a"}));E0.position.y=34,K0.add(E0);let F0=new t(new xJ(4.2,4.5,12),f);F0.position.y=38.2,K0.add(F0),U=new ZJ,U.position.set(-475,34.5,595);let D0=new DJ({color:"#fef08a",transparent:!0,opacity:0.22,side:TJ,depthWrite:!1}),m=new t(new xJ(16,130,14,1,!0),D0);m.rotation.z=Math.PI/2,m.position.x=65;let N0=m.clone();N0.rotation.z=-Math.PI/2,N0.position.x=-65,U.add(m,N0),J.add(K0,U)}{let c=function(f,i=z){let K0=f.x2-f.x1,o=f.z2-f.z1,Y0=Math.hypot(K0,o),E0=Math.atan2(K0,o),F0=(f.x1+f.x2)*0.5,D0=(f.z1+f.z2)*0.5,m=new ZJ;m.position.set(F0,0,D0),m.rotation.y=E0;let N0=new t(new M0(f.width,1.5,Y0),i);N0.position.y=f.deckY,m.add(N0);let u=36,j=Math.atan2(f.deckY,u);for(let _0 of[-1,1]){let O0=new t(new M0(f.width,1.4,Math.hypot(u,f.deckY)),i);O0.position.set(0,f.deckY*0.5,_0*(Y0*0.5+u*0.5)),O0.rotation.x=_0*j,m.add(O0)}for(let _0 of[-f.width*0.48,f.width*0.48]){let O0=new t(new M0(0.6,1.5,Y0),G);O0.position.set(_0,f.deckY+1.4,0),m.add(O0)}return{g:m,len:Y0}},C=new h0({color:"#cbd5e1",roughness:0.4,metalness:0.75}),z=new h0({map:Q.road,roughness:0.72});for(let f of c8){let{g:i,len:K0}=c(f),o=K0*0.5;if(f.style==="gothic"){let Y0=new t(new M0(4.6,0.8,K0),y);Y0.position.y=f.deckY+2.2,i.add(Y0);for(let E0 of[-o*0.46,o*0.46]){for(let D0 of[-f.width*0.46,0,f.width*0.46]){let m=new t(new M0(3.2,46,5.2),L);m.position.set(D0,21,E0),i.add(m)}let F0=new t(new M0(f.width+2.6,8,5.6),L);F0.position.set(0,42,E0),i.add(F0);for(let D0=-4;D0<=4;D0++){if(D0===0)continue;let m=D0*10,N0=Math.hypot(m,30);for(let u of[-f.width*0.42,f.width*0.42]){let j=new t(new WJ(0.16,0.16,N0,5),C);j.position.set(u,f.deckY+15,E0+m*0.5),j.rotation.x=Math.atan2(m,30),i.add(j)}}}}else if(f.style==="manhattan"){let Y0=new t(new M0(f.width-2,1.1,K0),G);Y0.position.y=f.deckY-2.6,i.add(Y0);for(let E0 of[-o*0.46,o*0.46]){for(let F0 of[-f.width*0.48,f.width*0.48]){let D0=new t(new M0(2.8,52,3.8),q);D0.position.set(F0,24,E0),i.add(D0);let m=new t(new xJ(1.8,5,6),q);m.position.set(F0,52.5,E0),i.add(m)}for(let F0 of[26,38,47]){let D0=new t(new M0(f.width+1,2.2,2.4),q);D0.position.set(0,F0,E0),i.add(D0)}}for(let E0 of[-f.width*0.46,f.width*0.46]){let F0=new t(new WJ(0.42,0.42,K0*0.5,6),q);F0.position.set(E0,f.deckY+18,0),F0.rotation.x=Math.PI/2,i.add(F0)}}else if(f.style==="truss"){for(let Y0 of[-o*0.46,o*0.46]){for(let F0 of[-f.width*0.48,f.width*0.48]){let D0=new t(new M0(2.6,44,3.4),G);D0.position.set(F0,20,Y0),i.add(D0)}let E0=new t(new M0(f.width+2,3.2,3.2),G);E0.position.set(0,41,Y0),i.add(E0)}for(let Y0=-o+10;Y0<=o-10;Y0+=16){let E0=new t(new M0(f.width,0.9,1),G);E0.position.set(0,f.deckY+6.5,Y0),i.add(E0)}}else if(f.style==="cantilever"){let Y0=new h0({color:"#8f98a6",roughness:0.45,metalness:0.72}),E0=[-o*0.6,-o*0.14,o*0.14,o*0.6];for(let F0 of E0){for(let m of[-f.width*0.48,f.width*0.48]){let N0=new t(new M0(2.6,42,3.4),Y0);N0.position.set(m,19,F0),i.add(N0);let u=new t(new xJ(1.7,6,4),Y0);u.position.set(m,43,F0),i.add(u)}let D0=new t(new M0(f.width+1,2.5,2.6),Y0);D0.position.set(0,36,F0),i.add(D0)}for(let F0 of[-f.width*0.46,f.width*0.46]){let D0=new t(new M0(1.2,2.2,K0*0.92),Y0);D0.position.set(F0,f.deckY+14,0),i.add(D0)}}else if(f.style==="double_deck"){let Y0=new t(new M0(f.width-2,1.3,K0),G);Y0.position.y=f.deckY-4.2,i.add(Y0);let E0=new h0({color:"#a8b5c4",roughness:0.42,metalness:0.78});for(let F0 of[-o*0.45,o*0.45]){for(let D0 of[-f.width*0.5,f.width*0.5]){let m=new t(new M0(4.2,66,5.4),E0);m.position.set(D0,31,F0),i.add(m)}for(let D0 of[28,42,56,62]){let m=new t(new M0(f.width+4,3,4),E0);m.position.set(0,D0,F0),i.add(m)}}for(let F0 of[-f.width*0.48,f.width*0.48])for(let D0=-4;D0<=4;D0++){let m=new t(new WJ(0.18,0.18,28,5),C);m.position.set(F0,f.deckY+14,D0*(K0*0.095)),i.add(m)}}else if(f.style==="verrazzano"){let Y0=new h0({color:"#8391a3",roughness:0.46,metalness:0.72});for(let E0 of[-o*0.4,o*0.4]){for(let F0 of[-f.width*0.52,f.width*0.52]){let D0=new t(new M0(4.5,76,5.5),Y0);D0.position.set(F0,36,E0),i.add(D0)}for(let F0 of[32,52,70]){let D0=new t(new M0(f.width+4.5,3.4,4),Y0);D0.position.set(0,F0,E0),i.add(D0)}}}else if(f.style==="rfk"){for(let u of[-o*0.35,o*0.35]){for(let _0 of[-f.width*0.48,f.width*0.48]){let O0=new t(new M0(2.6,40,3.2),G);O0.position.set(_0,18,u),i.add(O0)}let j=new t(new M0(f.width+2,2.5,2.5),G);j.position.set(0,37,u),i.add(j)}let Y0=(f.x1+f.x2)*0.5,E0=(f.z1+f.z2)*0.5,F0=f.branchX-Y0,D0=f.branchZ-E0,m=Math.hypot(F0,D0),N0=new t(new M0(15,1.4,m+28),z);N0.position.set((Y0+f.branchX)*0.5,f.deckY*0.75,(E0+f.branchZ)*0.5),N0.rotation.y=Math.atan2(F0,D0),J.add(N0)}J.add(i)}}{let C=[],z=(N0,u,j,_0,O0,V0=!1)=>{for(let b0=0;b0<O0;b0++){let u0=N0+h()*(u-N0),o0=j+h()*(_0-j);if(V0&&(Math.hypot(u0+22,o0+295)<35||Math.hypot(u0+8,o0+395)<39))continue;if(Math.hypot(u0-595,o0+185)<42)continue;C.push({x:u0,z:o0,s:0.75+h()*0.75,autumn:h()<0.22})}};z(-112,80,-468,-225,190,!0),z(480,710,-305,-70,95,!1),z(-505,-285,685,880,80,!1),z(262,315,310,455,28,!1);let c=new WJ(0.35,0.55,4.2,6),f=new _7(3.3,1),i=new h0({color:"#4a3525",roughness:0.92}),K0=new h0({color:"#276332",roughness:0.85}),o=new h0({color:"#b46224",roughness:0.85}),Y0=new hJ(c,i,C.length),E0=C.filter((N0)=>!N0.autumn),F0=C.filter((N0)=>N0.autumn),D0=new hJ(f,K0,E0.length),m=new hJ(f,o,F0.length);C.forEach((N0,u)=>{S.position.set(N0.x,2.1*N0.s,N0.z),S.scale.set(N0.s,N0.s,N0.s),S.rotation.set(0,u*0.7,0),S.updateMatrix(),Y0.setMatrixAt(u,S.matrix)}),E0.forEach((N0,u)=>{S.position.set(N0.x,5.6*N0.s,N0.z),S.scale.set(N0.s*1.15,N0.s*0.95,N0.s*1.15),S.rotation.set(0,u*1.1,0),S.updateMatrix(),D0.setMatrixAt(u,S.matrix)}),F0.forEach((N0,u)=>{S.position.set(N0.x,5.6*N0.s,N0.z),S.scale.set(N0.s*1.15,N0.s*0.95,N0.s*1.15),S.rotation.set(0,u*1.3,0),S.updateMatrix(),m.setMatrixAt(u,S.matrix)}),J.add(Y0,D0,m)}{let C=[];for(let o=-540;o<=310;o+=44)for(let Y0 of[-83,-12,53])C.push({x:Y0,z:o});for(let o=45;o<=475;o+=48)C.push({x:262,z:o}),C.push({x:345,z:o});for(let o=275;o<=685;o+=55)C.push({x:o,z:-133});for(let o=-30;o<=410;o+=55)C.push({x:o,z:-528});let z=new WJ(0.16,0.22,7.6,6),c=new O9(0.58,7,7),f=new DJ({color:"#ffdfa0"});$.push(f);let i=new hJ(z,G,C.length),K0=new hJ(c,f,C.length);C.forEach((o,Y0)=>{S.position.set(o.x,3.8,o.z),S.scale.set(1,1,1),S.rotation.set(0,0,0),S.updateMatrix(),i.setMatrixAt(Y0,S.matrix),S.position.set(o.x,7.7,o.z),S.updateMatrix(),K0.setMatrixAt(Y0,S.matrix)}),J.add(i,K0)}return{colliders:Z,nightWindowMats:K,billboardMats:W,streetLampGlowMats:$,neonSignMats:X,waterMesh:Y,update(C,z){if(U)U.rotation.y+=C*0.85;if(Q.water)Q.water.offset.x=z*0.015%1,Q.water.offset.y=z*0.01%1}}}function p$(J,Q){let Z=new _J,K=[{x1:-72,z1:-560,x2:-72,z2:310,lanes:[3.2,-3.2]},{x1:-20,z1:-560,x2:-20,z2:310,lanes:[3.2,-3.2]},{x1:45,z1:-560,x2:45,z2:310,lanes:[3.2,-3.2]},{x1:95,z1:235,x2:295,z2:235,lanes:[3.5,-3.5],bridge:!0},{x1:95,z1:175,x2:295,z2:175,lanes:[3.5,-3.5],bridge:!0},{x1:95,z1:82,x2:295,z2:82,lanes:[3.5,-3.5],bridge:!0},{x1:95,z1:-140,x2:295,z2:-140,lanes:[3.5,-3.5],bridge:!0},{x1:-330,z1:-550,x2:-115,z2:-550,lanes:[4,-4],bridge:!0},{x1:-120,z1:615,x2:265,z2:520,lanes:[4,-4],bridge:!0},{x1:338,z1:40,x2:338,z2:500,lanes:[3,-3]},{x1:365,z1:-335,x2:365,z2:5,lanes:[3,-3]},{x1:-40,z1:-535,x2:410,z2:-535,lanes:[3,-3]}],W=[],$=["taxi","taxi","taxi","van","bus","police"];K.forEach((C,z)=>{let c=C.bridge?4:6;for(let f=0;f<c;f++){let i=f%2===0?1:-1,K0=i>0?C.lanes[0]:C.lanes[1],o=$[(z*7+f)%$.length];W.push({rt:C,dir:i,laneOff:K0,type:o,t:(f/c+z*0.17)%1,speed:o==="bus"?11:o==="police"?22:16+f%3*2.5})}});let X=new h0({color:"#facc15",roughness:0.32,metalness:0.35}),U=new h0({color:"#e2e8f0",roughness:0.38,metalness:0.25}),Y=new h0({color:"#2563eb",roughness:0.35}),H=new h0({color:"#cbd5e1",roughness:0.5}),D=new h0({color:"#f8fafc",roughness:0.3,metalness:0.3}),O=new h0({color:"#111827",roughness:0.15,metalness:0.85}),N=new DJ({color:"#fef9c3"}),F=new DJ({color:"#ef4444"}),V=new DJ({color:"#ef4444"}),k=new DJ({color:"#3b82f6"}),G=new ZJ,q=[];W.forEach((C)=>{let z=new ZJ;if(C.type==="bus"){let K0=new t(new M0(2.6,2.7,9.2),U);K0.position.y=1.65,z.add(K0);let o=new t(new M0(2.66,0.7,9.24),Y);o.position.y=1.1,z.add(o);let Y0=new t(new M0(2.68,0.9,7.6),O);Y0.position.y=2.25,z.add(Y0)}else if(C.type==="van"){let K0=new t(new M0(2.2,2.2,5.2),H);K0.position.y=1.35,z.add(K0);let o=new t(new M0(2.24,0.75,1.4),O);o.position.set(0,1.9,1.6),z.add(o)}else{let K0=C.type==="taxi"?X:D,o=new t(new M0(2,0.85,4.4),K0);o.position.y=0.75,z.add(o);let Y0=new t(new M0(1.78,0.75,2.2),K0);Y0.position.set(0,1.45,-0.1),z.add(Y0);let E0=new t(new M0(1.82,0.55,1.9),O);if(E0.position.set(0,1.45,-0.1),z.add(E0),C.type==="taxi"){let F0=new t(new M0(0.7,0.25,0.35),N);F0.position.set(0,1.95,0),z.add(F0)}else{let F0=new t(new M0(2.04,0.28,4.42),Y);F0.position.y=0.75,z.add(F0);let D0=new t(new M0(0.5,0.24,0.32),V);D0.position.set(-0.35,1.96,0);let m=new t(new M0(0.5,0.24,0.32),k);m.position.set(0.35,1.96,0),z.add(D0,m),q.push({lRed:D0,lBlue:m})}}let c=C.type==="bus"?4.65:C.type==="van"?2.65:2.25,f=new t(new M0(1.6,0.26,0.14),N);f.position.set(0,0.72,c);let i=new t(new M0(1.6,0.24,0.14),F);i.position.set(0,0.72,-c),z.add(f,i),C.mesh=z,G.add(z)}),J.add(G);let L=new h0({color:"#cbd5e1",metalness:0.78,roughness:0.25}),I=new DJ({color:"#fef08a"}),A=new h0({color:"#1d4ed8",roughness:0.4});function _(){let C=new ZJ;for(let z=0;z<4;z++){let c=new t(new M0(2.8,3.1,11.2),L);c.position.set(0,1.65,(z-1.5)*12.2),C.add(c);let f=new t(new M0(2.86,1,9.6),I);f.position.set(0,2,(z-1.5)*12.2),C.add(f);let i=new t(new M0(2.88,0.4,11.2),A);i.position.set(0,1.1,(z-1.5)*12.2),C.add(i)}return J.add(C),C}let y=[{mesh:_(),x1:-50,z1:-535,x2:430,z2:-535,y:13,t:0.1,speed:0.065,dir:1},{mesh:_(),x1:180,z1:-770,x2:180,z2:-460,y:13,t:0.6,speed:0.08,dir:-1},{mesh:_(),x1:118,z1:175,x2:264,z2:175,y:10.2,t:0.25,speed:0.11,dir:1}],E=new ZJ;{let C=new h0({color:"#f97316",roughness:0.42,metalness:0.2}),z=new h0({color:"#f8fafc",roughness:0.45}),c=new t(new M0(14,3.8,42),C);c.position.y=1.9,E.add(c);let f=new t(new M0(12.6,3.2,34),C);f.position.y=5.4,E.add(f);let i=new t(new M0(12.9,1.3,30),I);i.position.y=5.6,E.add(i);let K0=new t(new M0(9.5,2.8,18),z);K0.position.y=8.4,E.add(K0);let o=new t(new WJ(1.4,1.8,4.2,10),O);o.position.y=11.4,E.add(o),J.add(E)}let R={x1:-62,z1:355,x2:-155,z2:545,t:0.35,dir:1,controlledByChapter:!1,pos:new a(-100,d8+0.3,445),yaw:0},T=[{x1:-60,x2:30,z1:-115,z2:-55,count:28},{x1:15,x2:85,z1:60,z2:145,count:24},{x1:-65,x2:45,z1:-410,z2:-240,count:24},{x1:270,x2:365,z1:190,z2:410,count:20},{x1:520,x2:660,z1:-245,z2:-120,count:14},{x1:120,x2:360,z1:-560,z2:-475,count:14}],g=[],b=1,h=()=>((b=b*16807%2147483647)-1)/2147483646;for(let C of T)for(let z=0;z<C.count;z++)g.push({x:C.x1+h()*(C.x2-C.x1),z:C.z1+h()*(C.z2-C.z1),dir:h()*Math.PI*2,speed:1.5+h()*1.3,phase:h()*10,zone:C});let X0=new WJ(0.28,0.34,1.35,6),P=new O9(0.24,6,6),v=new xJ(0.75,0.34,7),n=new hJ(X0,new h0({color:"#4b5563",roughness:0.8}),g.length),x=new hJ(P,new h0({color:"#e5b89b",roughness:0.7}),g.length),s=new hJ(v,new h0({color:"#1e293b",roughness:0.5}),g.length);s.visible=!1,J.add(n,x,s);let S=[[-20,-82],[-20,-45],[45,95],[-30,240],[305,225],[25,-135],[-75,-90],[340,350],[180,-520]],Q0=[],Z0=new V7({map:Q.steam,transparent:!0,opacity:0.42,depthWrite:!1});for(let[C,z]of S)for(let c=0;c<3;c++){let f=new T6(Z0);f.position.set(C,1+c*2,z),J.add(f),Q0.push({sp:f,sx:C,sz:z,phase:c*0.33+C*0.05})}return{ferryState:R,ferryMesh:E,trains:y,update(C,z,c="evening_dusk"){let f=c==="rain_night"||c==="storm_bay",i=c==="blackout_night",K0=Math.floor(z*7)%2===0;V.color.set(K0?"#ff2a2a":"#450a0a"),k.color.set(K0?"#172554":"#38bdf8");for(let m of W){let N0=m.rt,u=N0.x2-N0.x1,j=N0.z2-N0.z1,_0=Math.hypot(u,j)||1;m.t=(m.t+m.speed*C/_0*m.dir+1)%1;let O0=u/_0,V0=j/_0,b0=N0.x1+u*m.t-V0*m.laneOff,u0=N0.z1+j*m.t+O0*m.laneOff,o0=0.1;if(N0.bridge){let l=tZ(b0,u0);if(l!==null)o0=l+0.72}m.mesh.position.set(b0,o0,u0),m.mesh.rotation.y=Math.atan2(u*m.dir,j*m.dir)}for(let m of y){if(m.t+=m.speed*C*m.dir,m.t>1)m.t=1,m.dir=-1;if(m.t<0)m.t=0,m.dir=1;let N0=m.x1+(m.x2-m.x1)*m.t,u=m.z1+(m.z2-m.z1)*m.t;m.mesh.position.set(N0,m.y,u),m.mesh.rotation.y=Math.atan2(m.x2-m.x1,m.z2-m.z1)}if(!R.controlledByChapter){if(R.t+=0.016*C*R.dir,R.t>1)R.t=1,R.dir=-1;if(R.t<0)R.t=0,R.dir=1}let o=R.x1+(R.x2-R.x1)*R.t,Y0=R.z1+(R.z2-R.z1)*R.t,E0=Math.sin(z*(f?2.4:1.1))*(f?0.55:0.18),F0=Math.sin(z*1.7)*(f?0.055:0.014);E.position.set(o,d8+0.35+E0,Y0),R.yaw=Math.atan2(R.x2-R.x1,R.z2-R.z1),E.rotation.set(0,R.yaw,F0),R.pos.copy(E.position),s.visible=f;let D0=i?2.4:f?1.55:1;if(g.forEach((m,N0)=>{if(m.x+=Math.sin(m.dir)*m.speed*D0*C,m.z+=Math.cos(m.dir)*m.speed*D0*C,m.x<m.zone.x1||m.x>m.zone.x2||m.z<m.zone.z1||m.z>m.zone.z2)m.dir+=Math.PI*0.85,m.x=Math.max(m.zone.x1,Math.min(m.zone.x2,m.x)),m.z=Math.max(m.zone.z1,Math.min(m.zone.z2,m.z));let u=Math.abs(Math.sin(z*6.5*D0+m.phase))*0.09;if(Z.position.set(m.x,0.72+u,m.z),Z.scale.set(1,1,1),Z.rotation.set(0,m.dir,0),Z.updateMatrix(),n.setMatrixAt(N0,Z.matrix),Z.position.set(m.x,1.58+u,m.z),Z.updateMatrix(),x.setMatrixAt(N0,Z.matrix),f)Z.position.set(m.x,2.15+u,m.z),Z.updateMatrix(),s.setMatrixAt(N0,Z.matrix)}),n.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,f)s.instanceMatrix.needsUpdate=!0;for(let m of Q0){let N0=(z*0.24+m.phase)%1;m.sp.position.set(m.sx+Math.sin(z+m.phase*6)*0.8*N0,0.6+N0*6.5,m.sz+N0*1.4);let u=1.6+N0*4.4;m.sp.scale.set(u,u,1)}}}}var n8={evening_dusk:{label:"Вечерний закат",sky:"#2c2038",fog:"#3a2740",fogDensity:0.00145,sunColor:"#ff9d5c",sunIntensity:1.55,sunPos:[-220,95,160],hemiSky:"#c084fc",hemiGround:"#1e1b2e",hemiIntensity:0.95,windowGlow:0.72,rain:0,storm:!1,blackout:!1},rain_night:{label:"Ночной дождь",sky:"#0c1324",fog:"#111b30",fogDensity:0.00215,sunColor:"#6b8cc7",sunIntensity:0.55,sunPos:[80,160,-120],hemiSky:"#3b5785",hemiGround:"#0d111d",hemiIntensity:0.75,windowGlow:1.15,rain:1,storm:!1,blackout:!1},neon_night:{label:"Ночной мегаполис",sky:"#080e1f",fog:"#101830",fogDensity:0.00135,sunColor:"#7c96d6",sunIntensity:0.65,sunPos:[120,180,-90],hemiSky:"#4f6aa8",hemiGround:"#111424",hemiIntensity:0.85,windowGlow:1.25,rain:0,storm:!1,blackout:!1},blackout_night:{label:"Блэкаут на Таймс-сквер",sky:"#04060d",fog:"#090b16",fogDensity:0.0024,sunColor:"#4c1d3d",sunIntensity:0.35,sunPos:[-80,110,60],hemiSky:"#28213d",hemiGround:"#05060b",hemiIntensity:0.48,windowGlow:0.14,rain:0.25,storm:!1,blackout:!0},foggy_dawn:{label:"Туманный рассвет над Ист-Ривер",sky:"#4b556b",fog:"#707b91",fogDensity:0.00285,sunColor:"#fbcfe8",sunIntensity:1.3,sunPos:[260,75,-40],hemiSky:"#cbd5e1",hemiGround:"#334155",hemiIntensity:1.15,windowGlow:0.35,rain:0,storm:!1,blackout:!1},crisp_day:{label:"Облачный день",sky:"#6fa2cc",fog:"#8cb6d6",fogDensity:0.00095,sunColor:"#fff7e6",sunIntensity:2.05,sunPos:[180,260,120],hemiSky:"#bae6fd",hemiGround:"#475569",hemiIntensity:1.35,windowGlow:0.08,rain:0,storm:!1,blackout:!1},storm_bay:{label:"Гроза над заливом",sky:"#0c1526",fog:"#152338",fogDensity:0.0027,sunColor:"#7dd3fc",sunIntensity:0.5,sunPos:[-160,120,200],hemiSky:"#3b5678",hemiGround:"#0a1220",hemiIntensity:0.72,windowGlow:1.05,rain:1,storm:!0,blackout:!1},storm_sunset:{label:"Грозовой закат",sky:"#4a1d28",fog:"#5e2831",fogDensity:0.00175,sunColor:"#fb7185",sunIntensity:1.65,sunPos:[-280,62,180],hemiSky:"#fda4af",hemiGround:"#241422",hemiIntensity:0.95,windowGlow:0.85,rain:0.45,storm:!0,blackout:!1},night_bridge:{label:"Ветреная ночь на Гудзоне",sky:"#081021",fog:"#121d33",fogDensity:0.0018,sunColor:"#60a5fa",sunIntensity:0.62,sunPos:[-140,150,-140],hemiSky:"#3b5998",hemiGround:"#0d1322",hemiIntensity:0.78,windowGlow:1.15,rain:0.3,storm:!1,blackout:!1},foggy_park:{label:"Туман в Центральном парке",sky:"#283344",fog:"#475569",fogDensity:0.0034,sunColor:"#cbd5e1",sunIntensity:0.9,sunPos:[140,95,-180],hemiSky:"#94a3b8",hemiGround:"#1e293b",hemiIntensity:0.95,windowGlow:0.55,rain:0,storm:!1,blackout:!1},golden_dawn:{label:"Рассвет над Гудзоном",sky:"#85586f",fog:"#c4866b",fogDensity:0.00115,sunColor:"#fde68a",sunIntensity:2.15,sunPos:[260,110,95],hemiSky:"#fed7aa",hemiGround:"#3f3547",hemiIntensity:1.28,windowGlow:0.28,rain:0,storm:!1,blackout:!1}};function m$(J,Q){let Z=new c0("#2c2038"),K=new c0("#3a2740");J.background=Z,J.fog=new R7(K,0.00145);let W=new h6("#c084fc","#1e1b2e",0.95);J.add(W);let $=new I7("#ff9d5c",1.55);$.position.set(-220,95,160),J.add($);let X=new I7("#60a5fa",0.35);X.position.set(160,90,-210),J.add(X);let U=950,Y=new fJ,H=new Float32Array(U*6);for(let R=0;R<U;R++){let T=(Math.random()-0.5)*110,g=Math.random()*55,b=(Math.random()-0.5)*110;H[R*6+0]=T,H[R*6+1]=g,H[R*6+2]=b,H[R*6+3]=T+0.16,H[R*6+4]=g-1.5,H[R*6+5]=b+0.1}Y.setAttribute("position",new J9(H,3));let D=new M7({color:"#bae6fd",transparent:!0,opacity:0}),O=new j6(Y,D);O.frustumCulled=!1,J.add(O);let N="evening_dusk",F=n8.evening_dusk,V=4.5,k=0,G=0,q={ctx:null,muted:!1,started:!1,master:null,cityGain:null,rainGain:null,waterGain:null,trainGain:null,sirenTimer:9,init(){if(this.started){if(this.ctx&&this.ctx.state==="suspended")this.ctx.resume().catch(()=>{});return}try{let R=window.AudioContext||window.webkitAudioContext;if(!R)return;let T=new R;this.ctx=T;let g=T.createGain();g.gain.value=this.muted?0:0.34,g.connect(T.destination),this.master=g;let b=T.sampleRate*2,h=T.createBuffer(1,b,T.sampleRate),X0=h.getChannelData(0);for(let v=0;v<b;v++)X0[v]=Math.random()*2-1;let P=(v,n,x,s)=>{let S=T.createBufferSource();S.buffer=h,S.loop=!0;let Q0=T.createBiquadFilter();Q0.type=v,Q0.frequency.value=n,Q0.Q.value=x;let Z0=T.createGain();return Z0.gain.value=s,S.connect(Q0),Q0.connect(Z0),Z0.connect(g),S.start(),Z0};this.cityGain=P("lowpass",190,0.9,0.22),this.rainGain=P("bandpass",1800,0.65,0),this.waterGain=P("lowpass",420,1.4,0.06),this.trainGain=P("bandpass",320,2.2,0),this.started=!0}catch(R){}},setMuted(R){if(this.muted=!!R,this.master&&this.ctx)this.master.gain.setTargetAtTime(this.muted?0:0.34,this.ctx.currentTime,0.1)},playSfx(R){if(this.muted)return;if(this.init(),!this.ctx||!this.master)return;try{let T=this.ctx.currentTime,g=this.ctx.createOscillator(),b=this.ctx.createGain();if(g.connect(b),b.connect(this.master),R==="phone_ring")g.type="sine",g.frequency.setValueAtTime(660,T),g.frequency.setValueAtTime(880,T+0.12),g.frequency.setValueAtTime(660,T+0.24),b.gain.setValueAtTime(0.18,T),b.gain.exponentialRampToValueAtTime(0.001,T+0.45),g.start(T),g.stop(T+0.46);else if(R==="clue")g.type="triangle",g.frequency.setValueAtTime(523,T),g.frequency.setValueAtTime(784,T+0.09),g.frequency.setValueAtTime(1046,T+0.18),b.gain.setValueAtTime(0.22,T),b.gain.exponentialRampToValueAtTime(0.001,T+0.42),g.start(T),g.stop(T+0.44);else if(R==="thunder")g.type="sawtooth",g.frequency.setValueAtTime(64,T),g.frequency.exponentialRampToValueAtTime(28,T+1.1),b.gain.setValueAtTime(0.32,T),b.gain.exponentialRampToValueAtTime(0.001,T+1.3),g.start(T),g.stop(T+1.35);else if(R==="siren")g.type="sine",g.frequency.setValueAtTime(540,T),g.frequency.linearRampToValueAtTime(840,T+0.7),g.frequency.linearRampToValueAtTime(520,T+1.4),b.gain.setValueAtTime(0.035,T),b.gain.exponentialRampToValueAtTime(0.001,T+1.55),g.start(T),g.stop(T+1.6);else if(R==="sms")g.type="sine",g.frequency.setValueAtTime(740,T),g.frequency.setValueAtTime(988,T+0.08),b.gain.setValueAtTime(0.14,T),b.gain.exponentialRampToValueAtTime(0.001,T+0.25),g.start(T),g.stop(T+0.26);else g.type="sine",g.frequency.setValueAtTime(440,T),b.gain.setValueAtTime(0.12,T),b.gain.exponentialRampToValueAtTime(0.001,T+0.15),g.start(T),g.stop(T+0.16)}catch(T){}}};function L(R){if(!n8[R])return;if(N=R,F=n8[R],R==="blackout_night")G=1.6}let I=new c0,A=new c0,_=new c0,y=new c0,E=new c0;return{audio:q,getPresetKey:()=>N,getPresetLabel:()=>F.label,setPreset:L,update(R,T,g,b=999,h=!1){let X0=Math.min(1,R*1.4);if(I.set(F.sky),A.set(F.fog),_.set(F.sunColor),y.set(F.hemiSky),E.set(F.hemiGround),F.storm){if(V-=R,V<=0)k=1,V=5.5+Math.random()*8.5,q.playSfx("thunder")}if(k>0)k=Math.max(0,k-R*3.8),I.lerp(new c0("#dbeafe"),k*0.72),A.lerp(new c0("#93c5fd"),k*0.55);if(Z.lerp(I,X0),K.lerp(A,X0),J.fog.color.copy(K),J.fog.density+=(F.fogDensity-J.fog.density)*X0,$.color.lerp(_,X0),$.intensity+=(F.sunIntensity+k*2.5-$.intensity)*Math.min(1,R*4),$.position.set(F.sunPos[0],F.sunPos[1],F.sunPos[2]),W.color.lerp(y,X0),W.groundColor.lerp(E,X0),W.intensity+=(F.hemiIntensity+k*1.2-W.intensity)*X0,G>0)G=Math.max(0,G-R);let P=G>0?Math.sin(T*42)>0.2?0.9:0.08:F.blackout?0.05:1;for(let v of Q.nightWindowMats)v.emissiveIntensity+=(F.windowGlow-v.emissiveIntensity)*X0;for(let v of Q.billboardMats){if(v.color)v.color.setScalar(0.08+0.92*P);if(typeof v.emissiveIntensity==="number")v.emissiveIntensity=0.45*P}for(let v of Q.streetLampGlowMats)v.color.set(F.blackout?"#4b2c2c":"#ffdfa0");if(D.opacity+=(F.rain*0.48-D.opacity)*X0,D.opacity>0.02&&g){O.visible=!0,O.position.set(g.x,Math.max(0,g.y-4),g.z);let v=Y.attributes.position.array,n=38*R;for(let x=0;x<U;x++){let s=v[x*6+1]-n;if(s<0)s+=55;v[x*6+1]=s,v[x*6+4]=s-1.5}Y.attributes.position.needsUpdate=!0}else O.visible=!1;if(q.started&&q.ctx){let v=q.ctx.currentTime;q.rainGain.gain.setTargetAtTime(F.rain*0.26,v,0.25),q.waterGain.gain.setTargetAtTime(h?0.22:0.04,v,0.35);let n=b<95?Math.max(0,(1-b/95)*0.28):0;if(q.trainGain.gain.setTargetAtTime(n,v,0.15),q.sirenTimer-=R,q.sirenTimer<=0){if(q.sirenTimer=18+Math.random()*24,!F.blackout)q.playSfx("siren")}}}}}var r9={mason:{id:"mason",name:"Мейсон Рид",role:"Инженер-геодезист (Главный герой)",color:"#38bdf8",coat:"#1e3a5f",inner:"#64748b",pants:"#1e293b",skin:"#e0b394",hair:"#29221d",accent:"#92400e",bio:"Бывший городской инженер-геодезист. Ищет пропавшего брата Дэвида и распутывает заговор вокруг энергосети пяти боро."},clara:{id:"clara",name:"Клара Вэнс",role:"Журналистка-расследователь (Квинс)",color:"#fb7185",coat:"#7f1d1d",inner:"#f1f5f9",pants:"#1f2937",skin:"#eac2a6",hair:"#1c1917",accent:"#fde047",bio:"Упрямая журналистка из Квинса. Помогает раскопать правду, но скрывает личную причину ненависти к корпорации Кросса."},cross:{id:"cross",name:"Виктор Кросс",role:"Застройщик и бывший наставник",color:"#f59e0b",coat:"#18181b",inner:"#e2e8f0",pants:"#0f172a",skin:"#d9ae90",hair:"#94a3b8",accent:"#dc2626",bio:"Харизматичный архитектор крупных проектов на берегах Ист-Ривер. Предлагает сделки, от которых почти невозможно отказаться."},eddie:{id:"eddie",name:"Эдди Моралес",role:"Ветеран-механик старого депо (Бронкс)",color:"#4ade80",coat:"#3f4a3c",inner:"#d97706",pants:"#2c332b",skin:"#c6906b",hair:"#3f3f46",accent:"#f59e0b",bio:"Знает заброшенные тоннели и городские коммуникации Нью-Йорка лучше любых официальных архивов."},nora:{id:"nora",name:"Нора Чэнь",role:"Специалист по энергосетям (Чайнатаун)",color:"#22d3ee",coat:"#111827",inner:"#06b6d4",pants:"#0f172a",skin:"#ecc6a8",hair:"#09090b",accent:"#22d3ee",bio:"Гений закрытых реестров и городских подстанций. Незаменимый союзник, но всегда играет на несколько фронтов."},callahan:{id:"callahan",name:"Фрэнк Каллахан",role:"Детектив NYPD (Бруклин-Хайтс)",color:"#c084fc",coat:"#8c7a62",inner:"#cbd5e1",pants:"#1e293b",skin:"#deb092",hair:"#64748b",accent:"#facc15",bio:"Уставший детектив из Бруклин-Хайтс. Не верит Мейсону с порога, но сам давно сыт по горло грязными схемами наверху."},courier:{id:"courier",name:"Курьер Кросса",role:"Посыльный с закрытого терминала",color:"#f97316",coat:"#27272a",inner:"#f97316",pants:"#18181b",skin:"#d4a382",hair:"#18181b",accent:"#f97316",bio:"Переносит зашифрованные накопители между Чайнатауном и башней Кросса."},witness:{id:"witness",name:"Диспетчер Росс",role:"Свидетель из порта Статен-Айленд",color:"#93c5fd",coat:"#1e3a8a",inner:"#94a3b8",pants:"#1e293b",skin:"#d8ab8c",hair:"#475569",accent:"#38bdf8",bio:"Оформлял ночную разгрузку секретного контейнера в ночь исчезновения Дэвида."}};function o6(J,Q=!1){let Z=r9[J]||r9.mason,K=new ZJ,W=new h0({color:Z.coat,roughness:0.68,metalness:0.12}),$=new h0({color:Z.inner,roughness:0.72}),X=new h0({color:Z.pants,roughness:0.8}),U=new h0({color:Z.skin,roughness:0.65}),Y=new h0({color:Z.hair,roughness:0.75}),H=new h0({color:Z.accent,emissive:Z.accent,emissiveIntensity:J==="nora"?0.55:0.12,roughness:0.45}),D=new ZJ;D.position.set(-0.15,0.84,0);let O=new t(new M0(0.22,0.84,0.24),X);O.position.y=-0.42,D.add(O),K.add(D);let N=new ZJ;N.position.set(0.15,0.84,0);let F=new t(new M0(0.22,0.84,0.24),X);F.position.y=-0.42,N.add(F),K.add(N);let V=new t(new M0(0.62,0.86,0.34),W);if(V.position.y=1.28,K.add(V),J==="clara"||J==="cross"||J==="callahan"){let E=new t(new WJ(0.32,0.4,0.46,8),W);E.position.y=0.74,K.add(E)}let k=new t(new M0(0.24,0.62,0.36),$);if(k.position.y=1.32,K.add(k),J==="mason"){let E=new t(new M0(0.18,0.34,0.32),H);E.position.set(0.36,1,0.02),K.add(E)}else if(J==="nora"){let E=new t(new f9(0.21,0.04,6,14),H);E.rotation.x=Math.PI/2,E.position.y=1.7,K.add(E)}else if(J==="callahan"||J==="clara"){let E=new t(new M0(0.12,0.16,0.05),H);E.position.set(-0.16,1.42,0.19),K.add(E)}else if(J==="cross"){let E=new t(new M0(0.08,0.44,0.04),H);E.position.set(0,1.32,0.19),K.add(E)}let G=new ZJ;G.position.set(-0.4,1.62,0);let q=new t(new M0(0.18,0.72,0.2),W);q.position.y=-0.32,G.add(q),K.add(G);let L=new ZJ;L.position.set(0.4,1.62,0);let I=new t(new M0(0.18,0.72,0.2),W);I.position.y=-0.32,L.add(I),K.add(L);let A=new t(new M0(0.36,0.4,0.36),U);A.position.y=1.94,K.add(A);let _=new t(new M0(0.4,J==="clara"?0.34:0.18,0.4),Y);if(_.position.set(0,J==="clara"?2.02:2.1,-0.02),K.add(_),J==="eddie"){let E=new t(new M0(0.38,0.06,0.24),H);E.position.set(0,2.08,0.2),K.add(E)}let y=null;if(Q)y=new t(new q8(0.8,1.05,24),new DJ({color:Z.color,side:TJ,transparent:!0,opacity:0.75})),y.rotation.x=-Math.PI/2,y.position.y=0.08,K.add(y);return{root:K,bio:Z,ring:y,animate(E,R=!1,T=1){if(R){let g=Math.sin(E*9.5*T)*0.55;D.rotation.x=g,N.rotation.x=-g,G.rotation.x=-g*0.75,L.rotation.x=g*0.75}else D.rotation.x*=0.85,N.rotation.x*=0.85,G.rotation.x=Math.sin(E*1.8)*0.05,L.rotation.x=-Math.sin(E*1.8)*0.05;if(y){let g=1+0.12*Math.sin(E*3.5);y.scale.set(g,g,1)}}}}function u$(){let J=new ZJ,Q=new h0({color:"#1e293b",roughness:0.24,metalness:0.72}),Z=new h0({color:"#090d16",roughness:0.12,metalness:0.9}),K=new h0({color:"#cbd5e1",metalness:0.9,roughness:0.2}),W=new t(new M0(2.1,0.85,4.7),Q);W.position.y=0.75,J.add(W);let $=new t(new M0(1.85,0.75,2.3),Q);$.position.set(0,1.48,-0.15),J.add($);let X=new t(new M0(1.9,0.56,2),Z);X.position.set(0,1.48,-0.15),J.add(X);let U=new t(new M0(1.75,0.24,0.14),new DJ({color:"#fef9c3"}));U.position.set(0,0.76,2.38);let Y=new t(new M0(1.75,0.22,0.14),new DJ({color:"#ef4444"}));Y.position.set(0,0.76,-2.38);let H=new t(new M0(2.14,0.2,0.2),K);return H.position.set(0,0.42,2.35),J.add(U,Y,H),J.visible=!1,J}var $9={dictaphone:{id:"dictaphone",title:"Диктофон Дэвида",kind:"АУДИО",icon:"\uD83C\uDF99️",district:"DUMBO • Бруклинский мост",summary:"Запись обрывается шумом воды: «...не сбой, они подменили нагрузку на узле 48-15. Если меня не найдут — смотри порт Статен-Айленда...»"},grid_badge:{id:"grid_badge",title:"Обрывок пропуска East River Grid",kind:"УЛИКА",icon:"\uD83E\uDEAA",district:"DUMBO • Набережная",summary:"Пропуск подрядчика корпорации Виктора Кросса с допуском в закрытые технические тоннели под рекой."},forged_manifest:{id:"forged_manifest",title:"Поддельный отчёт архива",kind:"ДОКУМЕНТ",icon:"\uD83D\uDCC4",district:"DUMBO • Портовый архив",summary:"Подпись Дэвида под актом списания трансформаторов подделана. Настоящий получатель груза — закрытый пирс Статен-Айленда."},clara_photo:{id:"clara_photo",title:"Снимок с камеры Бруклин-Хайтс",kind:"ФОТО",icon:"\uD83D\uDCF8",district:"Бруклин-Хайтс • Променад",summary:"За два часа до исчезновения Дэвид сам передал конверт человеку Кросса у входа в тоннель. Почему он молчал?"},courier_route:{id:"courier_route",title:"Шифр маршрута курьера",kind:"КАРТА",icon:"\uD83D\uDDFA️",district:"Чайнатаун → Сохо",summary:"Ночные переброски модулей управления идут по закрытому кольцу: Чайнатаун → подстанция Таймс-сквер → башня в FiDi."},grid_override:{id:"grid_override",title:"Модуль каскадного сброса",kind:"ТЕХНИКА",icon:"⚡",district:"Таймс-сквер",summary:"Аппаратная закладка, способная обесточить все пять боро разом, чтобы скрыть вскрытие защищённых банковских шлюзов."},shaft_coords:{id:"shaft_coords",title:"Координаты закрытых шахт",kind:"КАРТА",icon:"\uD83E\uDDED",district:"Флашинг-Медоуз • Unisphere",summary:"Триангуляция меток Дэвида выводит на старую речную перемычку 1938 года — вход скрыт за депо Эдди в Бронксе."},ross_log:{id:"ross_log",title:"Показания диспетчера Росса",kind:"ПРОТОКОЛ",icon:"⚓",district:"Паром • Залив Нью-Йорка",summary:"Контейнер №409 сбросили в воду у кранов Статен-Айленда по личному звонку из ближайшего окружения Мейсона."},container_ledger:{id:"container_ledger",title:"Чёрный реестр Кросса",kind:"ДОКУМЕНТ",icon:"\uD83D\uDD10",district:"Статен-Айленд • Маяк",summary:"Полный список подставных счетов и доказательство, что Дэвид пытался сорвать блэкаут изнутри, притворяясь лояльным."},david_case:{id:"david_case",title:"Кейс Дэвида с ключами шлюза",kind:"УЛИКА",icon:"\uD83D\uDCBC",district:"Центральный парк",summary:"Письмо Дэвида Мейсону и аварийный код отключения реле в One WTC. Брат не предавал город — он выиграл нам время."}},V9=[{id:"hyp_coverup",pair:["dictaphone","forged_manifest"],title:"Инсценировка аварии в DUMBO",desc:"Исчезновение Дэвида прикрыли фиктивным списанием оборудования — узел 48-15 специально перегрузили."},{id:"hyp_double_agent",pair:["clara_photo","courier_route"],title:"Дэвид вёл двойную игру",desc:"Передача конверта на камере была прикрытием: Дэвид внедрился в курьерскую сеть Кросса, чтобы переписать маршруты."},{id:"hyp_ghost_tunnel",pair:["forged_manifest","shaft_coords"],title:"Тоннель-призрак под заливом",desc:"Старая шахта 1938 года соединяет Бронкс, Манхэттен и порт Статен-Айленда в обход городских датчиков."},{id:"hyp_masterplan",pair:["grid_override","container_ledger"],title:"Афера «Чёрный рассвет»",desc:"Кросс планирует управляемый блэкаут пяти боро, чтобы в 12-минутной темноте переоформить права на прибрежную инфраструктуру."}],t9=[{id:1,act:"Акт I. Холодный след",title:"Глава 1. Мост под дождём",borough:"Бруклин • DUMBO",weather:"evening_dusk",spawn:{x:288,z:235,yaw:-1.55},mechanic:"inspect_clues",objective:"Осмотри место исчезновения Дэвида у Бруклинского моста и найди 2 улики [E]",targets:[{id:"c_dict",label:"Диктофон в щели настила",x:268,z:235,clueId:"dictaphone",color:"#facc15"},{id:"c_badge",label:"Обрывок пропуска у пирса",x:265,z:205,clueId:"grid_badge",color:"#38bdf8"}],introCall:{from:"Неизвестный номер",charId:"clara",lines:["Мейсон Рид? Полиция уже списала исчезновение твоего брата на обвал технического настила.","Не верь протоколу. Проверь набережную у опоры Бруклинского моста в DUMBO — пока дождь не смыл следы."]},outroDialogue:[{who:"Мейсон Рид",charId:"mason",text:"На диктофоне голос Дэвида... «Узел 48-15, поддельные отчёты, смотри портовый архив». И этот пропуск с эмблемой корпорации Виктора Кросса."},{who:"Мейсон Рид",charId:"mason",text:"Дождь усиливается. Портовый архив DUMBO в двух кварталах отсюда — нужно пробраться внутрь до смены охраны."}],smsAfter:{from:"clara",text:"Видела, как ты ушёл от моста. Осторожнее у складов DUMBO — там выставили частную охрану с фонарями. Замок архива привязан к номеру узла из записи."}},{id:2,act:"Акт I. Холодный след",title:"Глава 2. Запертый архив",borough:"Бруклин • DUMBO",weather:"rain_night",spawn:{x:302,z:215,yaw:0.4},mechanic:"stealth_keypad",objective:"Незаметно доберись до двери портового архива (избегай лучей охраны) и взломай кодовый замок [E]",keypadCode:"4815",keypadHint:"Номер узла из диктофона Дэвида (4 цифры)",guardPatrol:{cx:332,cz:196,radius:14},target:{label:"Дверь портового архива",x:344,z:185,color:"#f97316"},rewardClue:"forged_manifest",outroDialogue:[{who:"Мейсон Рид",charId:"mason",text:"Готово! Подпись Дэвида в акте подделана — я узнаю его почерк из тысячи. Трансформаторы списали на бумаге, а на деле увезли в порт."},{who:"Мейсон Рид",charId:"mason",text:"Совет: открой Доску улик [B] и свяжи «Диктофон Дэвида» с «Поддельным отчётом». А я иду на Променад Бруклин-Хайтс — там ждёт детектив Каллахан."}],smsAfter:{from:"callahan",text:"Рид. Мне доложили, что ты крутишься у портовых складов. Поднимайся на Променад Бруклин-Хайтс. Разговор короткий — и без фокусов."}},{id:3,act:"Акт I. Холодный след",title:"Глава 3. Променад недоверия",borough:"Бруклин-Хайтс",weather:"rain_night",spawn:{x:258,z:332,yaw:0},mechanic:"dialogue_vetting",objective:"Поговори с детективом Каллаханом на Променаде, затем встреться с Кларой Вэнс [E]",npcs:[{id:"callahan",x:256,z:372,yaw:Math.PI},{id:"clara",x:256,z:428,yaw:Math.PI}],dialogue1:[{who:"Фрэнк Каллахан",charId:"callahan",text:"Значит, ты брат архитектора. Официально дело закрыто. Тоннель затопило, тела нет. Зачем ты вломился в портовый архив под дождём?"},{who:"Мейсон Рид",charId:"mason",text:"Как ты ответишь детективу?",choices:[{label:"Показать поддельный отчёт начистоту (+доверие Каллахана)",trust:{callahan:2},flag:{callahanAlly:!0},reply:{who:"Фрэнк Каллахан",charId:"callahan",text:"Хм... Подпись и правда фальшивая. У меня в участке половину таких бумаг спустили в шредер сверху. Ладно, Рид. Не лезь под пули — прикрою, если найдёшь реальный след."}},{label:"Уйти от ответа и обвинить полицию в прикрытии (-доверие)",trust:{callahan:-2},flag:{callahanAlly:!1},reply:{who:"Фрэнк Каллахан",charId:"callahan",text:"Красивые слова, инженер. Только когда тебя прижмут люди с большими деньгами — не жди, что мой участок успеет доехать."}},{label:"Осторожно спросить про Виктора Кросса (+1 доверие)",trust:{callahan:1},reply:{who:"Фрэнк Каллахан",charId:"callahan",text:"Кросс — неприкасаемый на бумаге. Но последние три недели его грузовики катаются по ночам без ордеров. Поговори с журналисткой в конце променада — она копает под него год."}}]}],dialogue2:[{who:"Клара Вэнс",charId:"clara",text:"Клара Вэнс, «Queens Ledger». Наконец-то лично. Посмотри на Манхэттен за рекой — завтра эти огни могут погаснуть одновременно. И мне нужно показать тебе кое-что неприятное."},{who:"Клара Вэнс",charId:"clara",text:"Камера на входе в тоннель сняла Дэвида за два часа до обвала. Он сам передал пакет людям Виктора Кросса и спокойно ушёл внутрь. Ты уверен, что твой брат — жертва?"},{who:"Мейсон Рид",charId:"mason",text:"Твоя реакция на обвинение против брата:",choices:[{label:"«Дэвид мог вести двойную игру. Давай проверим факты вместе» (+доверие Клары)",trust:{clara:2},reply:{who:"Клара Вэнс",charId:"clara",text:"Трезвая голова — редкость. Мой источник видел их курьера сегодня в Чайнатауне. Перебираемся на Манхэттен, пока ночь не закончилась."}},{label:"«Откуда у тебя такая личная злоба на Кросса, Клара?» (+1 Клара, раскрывает мотив)",trust:{clara:1},flag:{knowsClaraGrudge:!0},reply:{who:"Клара Вэнс",charId:"clara",text:"...Три года назад из-за его экономии на подстанции в Квинсе сгорел дом моего отца. Дело замяли. Поэтому я не отступлю. Увидимся в Чайнатауне."}},{label:"«Не смей очернять Дэвида ради громкой статьи!» (-доверие Клары)",trust:{clara:-2},reply:{who:"Клара Вэнс",charId:"clara",text:"Злись сколько угодно, Мейсон. Фактам всё равно, во что ты хочешь верить. Курьер Кросса в Чайнатауне — проверяй сам."}}]}],rewardClue:"clara_photo",smsAfter:{from:"clara",text:"Акт II открыт. Встречаемся под аркой Чайнатауна — курьер Кросса выходит из переулка через минуту."}},{id:4,act:"Акт II. Чугунные тени",title:"Глава 4. Слежка в Чайнатауне",borough:"Манхэттен • Чайнатаун и Сохо",weather:"neon_night",spawn:{x:45,z:112,yaw:Math.PI},mechanic:"tail_courier",objective:"Незаметно проследи за курьером Кросса через Чайнатаун и Сохо (держи дистанцию 8–32 м!)",courierPath:[{x:45,z:96},{x:45,z:62},{x:-12,z:58},{x:-18,z:18},{x:24,z:16}],noraPos:{x:28,z:14},rewardClue:"courier_route",outroDialogue:[{who:"Нора Чэнь",charId:"nora",text:"Опусти плечи, инженер. Курьер уже ушёл, а вот твой телефон я заглушила ещё три квартала назад. Нора Чэнь. Твой брат оставил у меня копию схемы энергокольца."},{who:"Мейсон Рид",charId:"mason",text:"Выбери тон переговоров с Норой Чэнь:",choices:[{label:"[Доверие] «Дэвид доверил тебе схему — я тоже доверюсь. Помоги остановить сбой» (+2 Нора)",trust:{nora:2},flag:{noraTone:"trust"},reply:{who:"Нора Чэнь",charId:"nora",text:"Редко кто в этом городе не начинает с угроз. Хорошо, Рид. Сбой запустят с тестового узла на Таймс-сквер — иду с тобой."}},{label:"[Сделка] «Отдай доступ к реестру — и я сотру твои следы из логов Кросса» (+1 Нора)",trust:{nora:1},flag:{noraTone:"deal"},reply:{who:"Нора Чэнь",charId:"nora",text:"Деловой разговор я уважаю. По рукам — но если всплывёт полиция, каждый сам за себя. Двигаем к Таймс-сквер."}},{label:"[Давление] «Ты работала на Кросса. Отдавай схему, иначе передам досье Каллахану» (-2 Нора)",trust:{nora:-2},flag:{noraTone:"pressure"},reply:{who:"Нора Чэнь",charId:"nora",text:"Угрожать человеку, который держит ключи от всех подстанций? Смело и глупо. Забирай схему... но должок я запомню."}}]}],smsAfter:{from:"nora",text:"Срочно на Таймс-сквер! Кто-то запустил тестовый импульс раньше графика — нагрузка на 42-й улице уходит в красную зону."}},{id:5,act:"Акт II. Чугунные тени",title:"Глава 5. Каскадный сбой на Таймс-сквер",borough:"Манхэттен • Мидтаун и Таймс-сквер",weather:"neon_night",spawn:{x:-18,z:-48,yaw:Math.PI},mechanic:"grid_blackout",objective:"Дойди до щитка подстанции у красных ступеней Таймс-сквер и перенаправь энергосеть [E]",panelPos:{x:-18,z:-84},crossPos:{x:-18,z:-112},rewardClue:"grid_override",outroDialogue:[{who:"Виктор Кросс",charId:"cross",text:"Посмотри наверх, Мейсон. Один щелчок — и самое яркое сердце мира погружается во тьму. Люди даже не поняли, что это была лишь репетиция."},{who:"Мейсон Рид",charId:"mason",text:"Где Дэвид, Виктор?! Ты втянул его в эту схему с портами и списал под завал!"},{who:"Виктор Кросс",charId:"cross",text:"Твой брат оказался умнее тебя — он понял масштаб проекта. Но если ты не отдашь модуль сброса до рассвета, город узнает, чья подпись стоит под актами. Подумай, пока едешь через Квинсборо."}],smsAfter:{from:"eddie",text:"Мейсон? Это Эдди Моралес из старого депо Бронкса. Дэвид просил передать: если погаснет Таймс-сквер, езжай через мост Квинсборо к Unisphere в Квинсе — там его маячки."}},{id:6,act:"Акт III. Крыши и рельсы",title:"Глава 6. Звонок над Ист-Ривер",borough:"Мост Квинсборо → Квинс (LIC)",weather:"foggy_dawn",spawn:{x:108,z:-140,yaw:Math.PI/2},autoCar:!0,mechanic:"bridge_blackmail",objective:"Пересеки консольный мост Квинсборо через остров Рузвельт в Лонг-Айленд-Сити (на машине [F] или пешком)",target:{label:"Въезд в Лонг-Айленд-Сити",x:288,z:-140,color:"#22d3ee"},midBridgeCall:{from:"Виктор Кросс",charId:"cross",lines:["Красивый туман над островом Рузвельт, правда? Мои юристы уже подготовили ордер на арест Дэвида за диверсию.","Останови расследование сейчас — и я закрою дело, а твой брат вернётся домой целым. Что скажешь?"],choices:[{label:"Блефовать: «У нас уже есть схема твоих тоннелей и протокол Каллахана!»",trust:{clara:1,callahan:1},flag:{crossDeal:!1},reply:"Блеф? Тогда посмотрим, успеешь ли ты доехать до Квинса раньше моих людей."},{label:"Притвориться согласным, чтобы выиграть время («Дай гарантии за брата»)",trust:{clara:-1},flag:{crossDeal:!0},reply:"Вот теперь говорит настоящий инженер. Жду твоего сигнала до заката — и без журналистки."},{label:"Бросить вызов: «Никаких сделок, Виктор. Город узнает всё»",trust:{clara:2,eddie:1},flag:{crossDeal:!1},reply:"Жаль. Ты всегда был упрямее Дэвида. Увидимся в темноте."}]},outroDialogue:[{who:"Мейсон Рид",charId:"mason",text:"Лонг-Айленд-Сити позади. Впереди парк Флашинг-Медоуз и стальная сфера Unisphere — там спрятаны геодезические метки Дэвида."}]},{id:7,act:"Акт III. Крыши и рельсы",title:"Глава 7. Сфера координат",borough:"Квинс • Флашинг-Медоуз (Unisphere)",weather:"crisp_day",spawn:{x:540,z:-185,yaw:Math.PI/2},mechanic:"triangulate_board",objective:"Сними показания с 3 геодезических меток вокруг монумента Unisphere [E]",targets:[{id:"u1",label:"Геометка Север",x:595,z:-224,color:"#34d399"},{id:"u2",label:"Геометка Восток",x:634,z:-185,color:"#38bdf8"},{id:"u3",label:"Геометка Юг",x:595,z:-146,color:"#facc15"}],rewardClue:"shaft_coords",outroDialogue:[{who:"Мейсон Рид",charId:"mason",text:"Триангуляция сошлась! Забытая речная шахта 1938 года — она не числится в цифровом реестре. Вход под эстакадами метро в Бронксе, прямо за депо Эдди!"},{who:"Клара Вэнс",charId:"clara",text:"(по рации) Мейсон, уходи из парка! Две чёрные машины Кросса свернули с развязки RFK — они засекли твой сигнал!"}],smsAfter:{from:"eddie",text:"Держись под надземкой в Бронксе! На эстакадах гремят поезда — их камеры и дроны там слепнут. Жду у ворот депо!"}},{id:8,act:"Акт III. Крыши и рельсы",title:"Глава 8. Эстакады Бронкса",borough:"Бронкс • Эстакады метро и Депо Эдди",weather:"crisp_day",spawn:{x:18,z:-535,yaw:Math.PI/2},autoCar:!0,mechanic:"bronx_chase",objective:"Оторвись от преследователей Кросса вдоль эстакад метро мимо стадиона Бронкса к депо Эдди (успей за 55 сек!)",timeLimit:55,checkpoints:[{x:115,z:-535,label:"У стадиона Бронкса"},{x:245,z:-535,label:"Под надземной линией"},{x:340,z:-468,label:"Ворота старого депо Эдди"}],eddiePos:{x:340,z:-468},outroDialogue:[{who:"Эдди Моралес",charId:"eddie",text:"Заезжай внутрь, парень! Закрываю ворота! Ха — люди Кросса даже не знают, что под этим депо проходит старый водовод 38-го года."},{who:"Эдди Моралес",charId:"eddie",text:"Дэвид был у меня три дня назад. Сказал, что главный груз — чёрный реестр и резервные реле — утопили в контейнере у маяка на Статен-Айленде. Свидетель, диспетчер Росс, плывёт сейчас вечерним паромом!"},{who:"Мейсон Рид",charId:"mason",text:"Как поблагодарить Эдди?",choices:[{label:"«Спасибо, Эдди. Но не рискуй собой — я возьму удар на себя» (+2 Эдди)",trust:{eddie:2},reply:{who:"Эдди Моралес",charId:"eddie",text:"Не учи старого механика, Рид. Если прижмёт в финале — я с вами. Бери мой пропуск на паром!"}},{label:"«Мне пригодится твоя помощь в тоннелях, будь на связи» (+1 Эдди)",trust:{eddie:1},reply:{who:"Эдди Моралес",charId:"eddie",text:"На связи 24/7. Гроза заходит с океана — удачной переправы мимо Леди Свободы!"}}]}],smsAfter:{from:"nora",text:"Штормовое предупреждение над заливом! Паром отходит от Бэттери-парка прямо сейчас. Росс на верхней палубе."}},{id:9,act:"Акт IV. Тёмная вода",title:"Глава 9. Шторм у Статуи Свободы",borough:"Залив Нью-Йорка • Паром",weather:"storm_bay",spawn:{x:-62,z:355,yaw:0},mechanic:"ferry_interrogation",objective:"Во время штормовой переправы мимо Статуи Свободы проведи допрос диспетчера Росса на палубе [E]",rewardClue:"ross_log",dialogue:[{who:"Диспетчер Росс",charId:"witness",text:"Чёрт, какой ливень! Кто вы?! Я ничего не знаю про контейнер №409, все бумаги оформлены по регламенту!"},{who:"Мейсон Рид",charId:"mason",text:"Прижми свидетеля фактами до причаливания:",choices:[{label:"[УЛИКА] «Подпись Дэвида подделана, Росс. Либо говоришь, где контейнер, либо Каллахан берёт тебя на причале»",requireClue:"forged_manifest",trust:{callahan:1},reply:{who:"Диспетчер Росс",charId:"witness",text:"Ладно, ладно, не сдавай меня! Контейнер сбросили на мелководье между портовыми кранами и маяком Статен-Айленда! Маячок до сих пор пищит!"}},{label:"«Кто звонил тебе и велел утопить груз? Говори, пока нас не накрыла волна!»",trust:{clara:1},reply:{who:"Диспетчер Росс",charId:"witness",text:"Голос был женский! Она знала все ваши маршруты от DUMBO до Квинса... Проверь своих союзников, парень! И ищи контейнер у маяка!"}}]},{who:"Диспетчер Росс",charId:"witness",text:"Паром подходит к терминалу Сент-Джордж! За кранами засада, будь осторожен — кто-то из твоей команды слил Кроссу время твоего прибытия!"}]},{id:10,act:"Акт IV. Тёмная вода",title:"Глава 10. Маяк и двойная игра",borough:"Статен-Айленд • Краны и Маяк",weather:"storm_sunset",spawn:{x:-175,z:600,yaw:-Math.PI/2},mechanic:"lighthouse_ambush",objective:"Найди затонувший контейнер по сигналу маячка у портовых кранов, затем доберись до маяка [E]",targets:[{id:"c_sunk",label:"Сигнал контейнера №409 у кранов",x:-255,z:612,clueId:"container_ledger",color:"#38bdf8"},{id:"c_lh",label:"Встреча у маяка Статен-Айленда",x:-455,z:602,color:"#fb7185"}],smsAfter:{from:"callahan",text:"Рид! Вся полиция на ушах: кортеж Виктора Кросса рванул на двухъярусный мост Джорджа Вашингтона с мобильным пультом блэкаута! Срочно туда!"}},{id:11,act:"Акт V. Рассвет над Гудзоном",title:"Глава 11. Верхний ярус",borough:"Мост Джорджа Вашингтона",weather:"night_bridge",spawn:{x:-145,z:-550,yaw:-Math.PI/2},autoCar:!0,mechanic:"gwb_pursuit",objective:"Прорвись по верхнему ярусу моста Джорджа Вашингтона и перехвати ретранслятор Кросса [E]",target:{label:"Ретранслятор Кросса на мосту",x:-295,z:-550,color:"#ef4444"},outroDialogue:[{who:"Мейсон Рид",charId:"mason",text:"Ретранслятор отключён! Но сигнал успел уйти на резервный контур в Финансовом квартале — а в Центральном парке только что сработал тревожный маяк Эдди!"},{who:"Виктор Кросс",charId:"cross",text:"(по громкой связи) У тебя пять минут, Мейсон. В тумане Центрального парка мой курьер несёт последний кейс с правдой о Дэвиде... а на каменном мосту зажали твоего старого механика. Выбирай, кто тебе дороже."}]},{id:12,act:"Акт V. Рассвет над Гудзоном",title:"Глава 12. Туман Центрального парка",borough:"Манхэттен • Центральный парк",weather:"foggy_park",spawn:{x:-22,z:-242,yaw:Math.PI},mechanic:"park_choice",objective:"Сделай выбор в туманном Центральном парке: спаси Эдди на каменном мосту ИЛИ перехвати кейс о брате у озера [E]",choiceA:{label:"Спасти Эдди на каменном мосту",x:-22,z:-295,color:"#4ade80"},choiceB:{label:"Перехватить кейс о Дэвиде за озером",x:32,z:-315,color:"#facc15"},dialogueA:[{who:"Эдди Моралес",charId:"eddie",text:"Чёрт возьми, Мейсон... Ты не бросил старика! Курьер ушёл, но я успел сорвать с него рацию — Дэвид ЖИВ! Его держат в шлюзе под One WTC!"},{who:"Мейсон Рид",charId:"mason",text:"Люди важнее бумаг, Эдди. Идём в Финансовый квартал — закончим это на рассвете."}],dialogueB:[{who:"Мейсон Рид",charId:"mason",text:"Кейс у меня! Внутри письмо Дэвида и аварийный ключ от One WTC... Он действительно притворялся союзником Кросса, чтобы заблокировать блэкаут изнутри."},{who:"Фрэнк Каллахан",charId:"callahan",text:"(по рации) Эдди ранили на мосту, скорая уже едет, но он выкарабкается. Ты получил правду о брате — теперь не упусти Кросса в Финансовом квартале!"}]},{id:13,act:"Акт V. Рассвет над Гудзоном",title:"Глава 13. Рассвет над Гудзоном",borough:"Манхэттен • Финансовый квартал (One WTC)",weather:"golden_dawn",spawn:{x:-35,z:318,yaw:Math.PI},mechanic:"fidi_finale",objective:"Встреться с Виктором Кроссом у подножия One World Trade Center и определи судьбу Нью-Йорка [E]",crossPos:{x:-35,z:282}}],a6={clean_light:{id:"clean_light",title:"Концовка I: «Чистый свет»",color:"#4ade80",subtitle:"Правда торжествует. Энергосеть пяти боро спасена, а семья воссоединилась.",epilogue:["Когда первые лучи рассвета ударили в стеклянные грани One World Trade Center, городские сирены наконец стихли. Собранные на Доске улик доказательства и показания команды не оставили Виктору Кроссу ни единого шанса.","Детектив Каллахан надел на застройщика наручники прямо на набережной под взглядом Статуи Свободы. Статья Клары Вэнс вышла на первых полосах всех газет Нью-Йорка, а Эдди вывел из аварийного шлюза живого и невредимого Дэвида Рида.","Пять боро проснулись при полном свете — без теней над Гудзоном."]},quiet_deal:{id:"quiet_deal",title:"Концовка II: «Тихая сделка»",color:"#facc15",subtitle:"Блэкаут предотвращён за закрытыми дверями, но истинные кукловоды остались в тени.",epilogue:["Аварийные рубильники в Финансовом квартале остановили каскадный сбой за двенадцать секунд до нуля. Миллионы ньюйоркцев так и не узнали, насколько близко город стоял к темноте.","В обмен на молчание и закрытие расследования Виктор Кросс освободил Дэвида и тихо свернул офшорную схему в порту Статен-Айленда. Братья снова вместе на пароме через залив, но в утренней дымке над башнями по-прежнему висит невысказанная сделка."]},ash_in_bay:{id:"ash_in_bay",title:"Концовка III: «Пепел в заливе»",color:"#fb7185",subtitle:"Город спасён дорогой ценой — союзники разошлись, а часть правды ушла под воду.",epilogue:["Раскол внутри команды и нехватка железных улик вынудили Мейсона пойти на отчаянный шаг: аварийно затопить речной тоннель, чтобы сорвать запуск каскадного блэкаута.","Огни Манхэттена, Бруклина, Квинса, Бронкса и Статен-Айленда устояли. Кросс исчез до прибытия полиции, а в заливе над обломками контейнера ещё долго кружил утренний туман. Телефон Мейсона коротко вибрирует: новое сообщение с неизвестного номера — «Я жив. Найди меня»."]}};function qJ(J){return String(J==null?"":J).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function l$(J,Q){let Z=(P)=>document.getElementById(P),K=null;function W(P,v=3200){let n=Z("nycToast");if(!n)return;n.textContent=P,n.classList.add("show"),clearTimeout(K),K=setTimeout(()=>n.classList.remove("show"),v)}let $=[],X=null,U=!1;function Y(P,v,n){if(J.dialogueLog.push({who:P,color:v,text:n,ch:J.chapterId}),J.dialogueLog.length>80)J.dialogueLog.shift()}function H(P,v){if(!P||!P.length){if(v)v();return}$=P.slice(),X=v||null,U=!0,D()}function D(){let P=Z("cinemaSubtitleBox");if(!P)return;if(!$.length){P.classList.remove("open"),U=!1;let Z0=X;if(X=null,Z0)Z0();return}let v=$[0],n=r9[v.charId]||r9.mason,x=v.who||n.name,s=n.color||"#fde047";Z("subSpeaker").textContent=x,Z("subSpeaker").style.color=s,Z("subRole").textContent=n.role||"",Z("subText").textContent=v.text,Y(x,s,v.text);let S=Z("subChoices"),Q0=Z("btnSubNext");if(S.innerHTML="",v.choices&&v.choices.length)Q0.style.display="none",v.choices.forEach((Z0)=>{let C=Z0.requireClue&&!J.clues[Z0.requireClue]||Z0.requireHyp&&!J.hypotheses[Z0.requireHyp],z=document.createElement("button");z.type="button",z.className="nyc-choice-btn"+(C?" locked":""),z.disabled=C,z.textContent=C?"\uD83D\uDD12 "+Z0.label+" (нужна улика)":Z0.label,z.onclick=()=>{if(Q.audioSfx("click"),Z0.trust)Q.applyTrust(Z0.trust);if(Z0.flag)Object.assign(J.flags,Z0.flag);if($.shift(),Z0.reply)if(typeof Z0.reply==="string")$.unshift({who:x,charId:v.charId,text:Z0.reply});else $.unshift(Z0.reply);Q.saveGame(),D()},S.appendChild(z)});else Q0.style.display="inline-flex";P.classList.add("open")}function O(){if(!U)return!1;let P=$[0];if(P&&P.choices&&P.choices.length)return!0;return $.shift(),Q.audioSfx("click"),D(),!0}Z("btnSubNext")?.addEventListener("click",O);let N=null;function F(P,v){N={spec:P,onFinished:v};let n=Z("callBanner");if(!n)return;Z("callCallerName").textContent=P.from||"Входящий звонок",n.classList.add("open"),Q.audioSfx("phone_ring")}Z("btnAnswerCall")?.addEventListener("click",()=>{if(!N)return;let{spec:P,onFinished:v}=N;N=null,Z("callBanner")?.classList.remove("open");let n=[];(P.lines||[]).forEach((x,s)=>{let S=s===P.lines.length-1;n.push({who:P.from,charId:P.charId||"cross",text:"\uD83D\uDCDE "+x,choices:S&&P.choices?P.choices:void 0})}),H(n,v)}),Z("btnDeclineCall")?.addEventListener("click",()=>{if(!N)return;let{spec:P,onFinished:v}=N;if(N=null,Z("callBanner")?.classList.remove("open"),V(P.charId||"clara","Пропущенный звонок: "+(P.lines||[]).join(" ")),W("Звонок сброшен — расшифровка сохранена в телефоне [P]"),v)v()});function V(P,v){if(J.sms.unshift({id:Date.now()+Math.random(),from:P,text:v,ch:J.chapterId,unread:!0}),J.sms.length>30)J.sms.pop();Q.audioSfx("sms"),k()}function k(){let P=J.sms.filter((s)=>s.unread).length,v=Z("phoneBadge");if(v)v.textContent=P>0?String(P):"",v.style.display=P>0?"inline-flex":"none";let n=0;for(let s of V9)if(!J.hypotheses[s.id]&&J.clues[s.pair[0]]&&J.clues[s.pair[1]])n++;let x=Z("boardBadge");if(x)x.textContent=n>0?String(n):"",x.style.display=n>0?"inline-flex":"none"}let G="map";function q(P=null){if(P)G=P;if(G==="sms")J.sms.forEach((v)=>{v.unread=!1}),k();I(),Z("phoneModal")?.classList.add("open")}function L(){Z("phoneModal")?.classList.remove("open")}function I(){document.querySelectorAll("[data-phone-tab]").forEach((v)=>{v.classList.toggle("active",v.getAttribute("data-phone-tab")===G)});let P=Z("phoneBody");if(!P)return;if(G==="sms"){if(!J.sms.length){P.innerHTML='<div class="ph-empty">Сообщений пока нет. Исследуйте Нью-Йорк.</div>';return}P.innerHTML=J.sms.map((v)=>{let n=r9[v.from]||r9.clara;return`<div class="ph-msg">
          <div class="ph-msg-head"><span style="color:${n.color};font-weight:900">${qJ(n.name)}</span><span>Глава ${v.ch}</span></div>
          <div class="ph-msg-txt">${qJ(v.text)}</div>
        </div>`}).join("")}else if(G==="trust"){let v=["clara","callahan","eddie","nora"];P.innerHTML='<div class="ph-sec-title">Отношения и доверие команды</div>'+v.map((n)=>{let x=r9[n],s=Math.max(-3,Math.min(5,J.trust[n]||0)),S=Math.round((s+3)/8*100),Q0=s>=3?"Полное доверие":s>=1?"Союзник":s<=-1?"Напряжение":"Осторожность";return`<div class="ph-trust-card">
            <div class="ph-trust-head"><b style="color:${x.color}">${qJ(x.name)}</b><span>${Q0} (${s>=0?"+"+s:s})</span></div>
            <div class="ph-trust-role">${qJ(x.role)}</div>
            <div class="ph-bar"><div class="ph-bar-fill" style="width:${S}%;background:${x.color}"></div></div>
          </div>`}).join("")+`<div class="ph-sec-title" style="margin-top:12px">Журнал диалогов (${J.dialogueLog.length})</div>
        <div class="ph-log-list">${J.dialogueLog.slice(-18).reverse().map((n)=>`<div class="ph-log-item"><b style="color:${n.color}">${qJ(n.who)}:</b> ${qJ(n.text)}</div>`).join("")||'<div class="ph-empty">Диалогов ещё не было.</div>'}</div>`}else if(G==="notes"){let v=t9.find((s)=>s.id===J.chapterId)||t9[0],n=Object.keys(J.clues).map((s)=>$9[s]).filter(Boolean),x=Object.keys(J.hypotheses).map((s)=>V9.find((S)=>S.id===s)).filter(Boolean);P.innerHTML=`
        <div class="ph-note-box">
          <div style="font-size:11px;color:#c084fc;font-weight:800">${qJ(v.act)}</div>
          <div style="font-size:15px;font-weight:900;color:#fde047;margin:2px 0 4px">${qJ(v.title)}</div>
          <div style="font-size:12.5px;color:#e2e8f0">${qJ(v.objective)}</div>
        </div>
        <div class="ph-sec-title">Раскрытые гипотезы (${x.length}/${V9.length})</div>
        ${x.map((s)=>`<div class="ph-msg"><b style="color:#4ade80">✔ ${qJ(s.title)}</b><div class="ph-msg-txt">${qJ(s.desc)}</div></div>`).join("")||'<div class="ph-empty">Связывайте улики на Доске улик [B].</div>'}
        <div class="ph-sec-title" style="margin-top:10px">Собранные улики (${n.length}/${Object.keys($9).length})</div>
        ${n.map((s)=>`<div class="ph-msg"><b>${s.icon} ${qJ(s.title)}</b> <span style="color:#94a3b8;font-size:10px">(${qJ(s.district)})</span><div class="ph-msg-txt">${qJ(s.summary)}</div></div>`).join("")||'<div class="ph-empty">Улик пока нет.</div>'}
      `}else P.innerHTML=`
        <div class="ph-map-wrap">
          <canvas id="nycBigMapCanvas" width="380" height="240"></canvas>
        </div>
        <div class="ph-sec-title">Быстрое перемещение — 5 боро Нью-Йорка</div>
        <div class="ph-travel-grid">
          ${S7.map((v)=>`
            <button type="button" class="ph-travel-btn" data-fast-travel="${v.id}">
              <span style="color:${v.color};font-weight:900">${qJ(v.name)}</span>
              <small>${qJ(v.borough)} • ${qJ(v.sub)}</small>
            </button>
          `).join("")}
        </div>
      `,A(P.querySelector("#nycBigMapCanvas")),P.querySelectorAll("[data-fast-travel]").forEach((v)=>{v.onclick=()=>{let n=v.getAttribute("data-fast-travel"),x=S7.find((s)=>s.id===n);if(x)Q.fastTravel(x.x,x.z,x.name),L()}})}function A(P){if(!P)return;let v=P.getContext("2d"),n=P.width,x=P.height;v.fillStyle="#07182b",v.fillRect(0,0,n,x);let s=(z)=>(z+560)/1340*n,S=(z)=>(z+830)/1770*x;v.fillStyle="#1f2937",v.strokeStyle="rgba(148,163,184,0.4)",v.lineWidth=1;let Q0=[[-175,135,-620,345,"МАНХЭТТЕН"],[245,640,15,560,"БРУКЛИН"],[245,740,-380,15,"КВИНС"],[-75,455,-810,-430,"БРОНКС"],[-535,-105,565,910,"СТАТЕН-АЙЛЕНД"]];for(let[z,c,f,i,K0]of Q0){let o=s(z),Y0=S(f),E0=s(c)-o,F0=S(i)-Y0;v.fillRect(o,Y0,E0,F0),v.strokeRect(o,Y0,E0,F0),v.fillStyle="rgba(226,232,240,0.72)",v.font="800 8px Inter, sans-serif";let D0=K0==="МАНХЭТТЕН"?Y0+F0-10:Y0+11;v.fillText(K0,o+4,D0),v.fillStyle="#1f2937"}v.fillStyle="#166534",v.fillRect(s(-115),S(-470),s(85)-s(-115),S(-220)-S(-470)),v.strokeStyle="#f59e0b",v.lineWidth=2;for(let z of c8)v.beginPath(),v.moveTo(s(z.x1),S(z.z1)),v.lineTo(s(z.x2),S(z.z2)),v.stroke();let Z0=Q.getActiveObjectivePos();if(Z0)v.fillStyle="#facc15",v.beginPath(),v.arc(s(Z0.x),S(Z0.z),5.5,0,Math.PI*2),v.fill(),v.strokeStyle="#ffffff",v.lineWidth=1.5,v.stroke();let C=Q.getPlayerPos();if(C)v.fillStyle="#38bdf8",v.beginPath(),v.arc(s(C.x),S(C.z),4.5,0,Math.PI*2),v.fill()}document.querySelectorAll("[data-phone-tab]").forEach((P)=>{P.addEventListener("click",()=>{if(G=P.getAttribute("data-phone-tab"),G==="sms")J.sms.forEach((v)=>{v.unread=!1}),k();I()})}),Z("btnOpenPhone")?.addEventListener("click",()=>q()),Z("btnClosePhone")?.addEventListener("click",L);let _=null;function y(){_=null,R(),Z("boardModal")?.classList.add("open")}function E(){Z("boardModal")?.classList.remove("open")}function R(){let P=Z("boardCluesGrid"),v=Z("boardHypsList"),n=Z("boardHint");if(!P||!v)return;let x=Object.keys(J.clues).filter((s)=>$9[s]);if(!x.length)P.innerHTML='<div class="ph-empty" style="grid-column:1/-1">Улик пока нет. Найдите первые зацепки у Бруклинского моста в Главе 1.</div>';else P.innerHTML=x.map((s)=>{let S=$9[s],Q0=_===s,Z0=V9.some((C)=>J.hypotheses[C.id]&&C.pair.includes(s));return`<button type="button" class="ev-card ${Q0?"selected":""} ${Z0?"linked":""}" data-ev-clue="${s}">
          <div class="ev-card-top"><span>${S.icon} ${qJ(S.kind)}</span>${Z0?'<span class="ev-tag">СВЯЗАНО</span>':""}</div>
          <div class="ev-card-title">${qJ(S.title)}</div>
          <div class="ev-card-desc">${qJ(S.summary)}</div>
        </button>`}).join("");n.textContent=_?`Выбрано: «${$9[_].title}» — выбери вторую улику, чтобы протянуть нить и проверить связь.`:"Нажми на две связанные улики, чтобы протянуть красную нить и открыть новую гипотезу для диалогов и концовки.",P.querySelectorAll("[data-ev-clue]").forEach((s)=>{s.onclick=()=>{let S=s.getAttribute("data-ev-clue");if(!_){_=S,Q.audioSfx("click"),R();return}if(_===S){_=null,R();return}let Q0=[_,S],Z0=V9.find((C)=>C.pair.includes(Q0[0])&&C.pair.includes(Q0[1]));if(_=null,Z0)if(J.hypotheses[Z0.id])W("Эта гипотеза уже раскрыта!");else J.hypotheses[Z0.id]=!0,Q.audioSfx("clue"),Q.saveGame(),k(),W("\uD83E\uDDF5 Новая гипотеза: "+Z0.title,4200);else W("Прямой связи между этими уликами нет — попробуй другую пару.");R()}}),v.innerHTML=V9.map((s)=>{let S=!!J.hypotheses[s.id],Q0=!S&&J.clues[s.pair[0]]&&J.clues[s.pair[1]];return`<div class="ev-hyp ${S?"done":Q0?"ready":""}">
        <div class="ev-hyp-title">${S?"\uD83E\uDDF5 "+qJ(s.title):Q0?"\uD83D\uDCA1 Можно связать две имеющиеся улики!":"\uD83D\uDD12 Нераскрытая гипотеза"}</div>
        <div class="ev-hyp-desc">${S?qJ(s.desc):Q0?"Подсказка: сопоставь "+qJ($9[s.pair[0]].kind)+" и "+qJ($9[s.pair[1]].kind):"Продолжай расследование, чтобы собрать нужные улики."}</div>
      </div>`}).join("")}Z("btnOpenBoard")?.addEventListener("click",y),Z("btnCloseBoard")?.addEventListener("click",E);function T(P,v,n){let x=Z("minigameModal"),s=Z("minigameBody");Z("minigameTitle").textContent="\uD83D\uDD10 Кодовый замок портового архива";let S="",Q0=()=>{s.innerHTML=`
        <p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px">${qJ(v)}</p>
        <div class="kp-screen">${qJ(S.padEnd(4,"•"))}</div>
        <div class="kp-grid">
          ${["1","2","3","4","5","6","7","8","9","C","0","OK"].map((Z0)=>`<button type="button" class="kp-btn" data-kp="${Z0}">${Z0}</button>`).join("")}
        </div>
      `,s.querySelectorAll("[data-kp]").forEach((Z0)=>{Z0.onclick=()=>{let C=Z0.getAttribute("data-kp");if(Q.audioSfx("click"),C==="C")S="";else if(C==="OK"){if(S===P){x.classList.remove("open"),Q.audioSfx("clue"),n();return}W("Неверный код! Подсказка из диктофона: узел 48-15"),S=""}else if(S.length<4)S+=C;Q0()}})};Q0(),x.classList.add("open")}function g(P){let v=Z("minigameModal"),n=Z("minigameBody");Z("minigameTitle").textContent="⚡ Схема энергосети Таймс-сквер";let x=[{name:"Узел A (42-я улица)",val:0,target:2},{name:"Узел B (Бродвей)",val:1,target:3},{name:"Узел C (Мидтаун-Юг)",val:3,target:1}],s=()=>{let S=x.every((Z0)=>Z0.val===Z0.target);n.innerHTML=`
        <p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px">Переключи фазы трёх узлов, чтобы стабилизировать перегрузку до запуска импульса Кросса:</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
          ${x.map((Z0,C)=>`
            <div class="pg-row ${Z0.val===Z0.target?"ok":""}">
              <div>
                <div style="font-weight:800;font-size:13px">${qJ(Z0.name)}</div>
                <div style="font-size:11px;color:${Z0.val===Z0.target?"#4ade80":"#fca5a5"}">Фаза: ${Z0.val+1} / Цель: ${Z0.target+1}</div>
              </div>
              <button type="button" class="nyc-btn" data-pg="${C}">Переключить ⚡</button>
            </div>
          `).join("")}
        </div>
        <button type="button" class="nyc-btn nyc-btn-accent" id="btnPgConfirm" style="width:100%" ${S?"":"disabled"}>${S?"Применить перенаправление":"Выровняй все 3 фазы"}</button>
      `,n.querySelectorAll("[data-pg]").forEach((Z0)=>{Z0.onclick=()=>{let C=Number(Z0.getAttribute("data-pg"));x[C].val=(x[C].val+1)%4,Q.audioSfx("click"),s()}});let Q0=n.querySelector("#btnPgConfirm");if(Q0)Q0.onclick=()=>{v.classList.remove("open"),Q.audioSfx("clue"),P()}};s(),v.classList.add("open")}Z("btnCloseMinigame")?.addEventListener("click",()=>Z("minigameModal")?.classList.remove("open"));function b(P){let v=a6[P]||a6.clean_light,n=Z("endingModal");if(!n)return;Z("endingTitle").textContent=v.title,Z("endingTitle").style.color=v.color,Z("endingSub").textContent=v.subtitle,Z("endingBody").innerHTML=v.epilogue.map((x)=>`<p>${qJ(x)}</p>`).join("")+`<div class="end-stats">
        <span>Собрано улик: <b>${Object.keys(J.clues).length}/${Object.keys($9).length}</b></span>
        <span>Гипотез: <b>${Object.keys(J.hypotheses).length}/${V9.length}</b></span>
        <span>Награда: <b>+600 XP Сезонного пропуска и +800 монет</b></span>
      </div>`,n.classList.add("open")}function h(){let P=Z("pauseChaptersList");if(P)P.innerHTML=t9.map((n)=>{let x=n.id<=J.maxUnlockedChapter||J.completed,s=n.id===J.chapterId&&!J.freeRoam;return`<button type="button" class="ch-pill ${s?"active":""}" data-jump-ch="${n.id}" ${x?"":"disabled"}>
          <span>${x?s?"▶ ":"":"\uD83D\uDD12 "}Гл.${n.id}: ${qJ(n.title.replace(/^Глава \d+\.\s*/,""))}</span>
          <small>${qJ(n.borough)}</small>
        </button>`}).join(""),P.querySelectorAll("[data-jump-ch]").forEach((n)=>{n.onclick=()=>{let x=Number(n.getAttribute("data-jump-ch"));Z("pauseModal")?.classList.remove("open"),Q.startChapter(x)}});let v=Z("pauseWeatherList");if(v)v.innerHTML=Object.entries(n8).map(([n,x])=>`<button type="button" class="w-pill" data-set-weather="${n}">${qJ(x.label)}</button>`).join(""),v.querySelectorAll("[data-set-weather]").forEach((n)=>{n.onclick=()=>{Q.setWeather(n.getAttribute("data-set-weather")),W("Погода: "+n8[n.getAttribute("data-set-weather")].label)}})}function X0(P,v,n,x="#38bdf8"){let s=Z("radarCanvas");if(!s)return;let S=s.getContext("2d"),Q0=s.width,Z0=s.height,C=Q0*0.5,z=Z0*0.5,c=Q0*0.46;S.clearRect(0,0,Q0,Z0),S.save(),S.beginPath(),S.arc(C,z,c,0,Math.PI*2),S.clip(),S.fillStyle="rgba(8, 16, 30, 0.88)",S.fillRect(0,0,Q0,Z0),S.strokeStyle="rgba(148, 163, 184, 0.16)",S.lineWidth=1;for(let m of[c*0.35,c*0.7])S.beginPath(),S.arc(C,z,m,0,Math.PI*2),S.stroke();let f=0.28,i=Math.sin(v),K0=Math.cos(v),o=(m,N0)=>{let u=m-P.x,j=N0-P.z,_0=-(u*K0-j*i)*f,O0=-(u*i+j*K0)*f;return{x:C+_0,y:z+O0}};S.strokeStyle="rgba(245, 158, 11, 0.55)",S.lineWidth=2.5;for(let m of c8){let N0=o(m.x1,m.z1),u=o(m.x2,m.z2);S.beginPath(),S.moveTo(N0.x,N0.y),S.lineTo(u.x,u.y),S.stroke()}if(n){let m=o(n.x,n.z),N0=m.x-C,u=m.y-z,j=Math.hypot(N0,u);if(j>c-7)N0=N0/j*(c-7),u=u/j*(c-7);S.fillStyle="#facc15",S.beginPath(),S.arc(C+N0,z+u,4.6,0,Math.PI*2),S.fill(),S.strokeStyle="#ffffff",S.lineWidth=1.4,S.stroke()}let Y0=o(P.x,P.z-220),E0=Math.hypot(Y0.x-C,Y0.y-z)||1,F0=C+(Y0.x-C)/E0*(c-9),D0=z+(Y0.y-z)/E0*(c-9);S.fillStyle="#fb7185",S.font="900 9.5px Inter, sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText("N",F0,D0),S.fillStyle=x,S.beginPath(),S.moveTo(C,z-6),S.lineTo(C+4.5,z+5),S.lineTo(C,z+2.5),S.lineTo(C-4.5,z+5),S.closePath(),S.fill(),S.restore(),S.strokeStyle="rgba(226, 232, 240, 0.35)",S.lineWidth=1.8,S.beginPath(),S.arc(C,z,c,0,Math.PI*2),S.stroke()}return{showToast:W,showDialogue:H,advanceDialogue:O,isDialogueOpen:()=>U,triggerIncomingCall:F,addSms:V,updateBadges:k,openPhone:q,closePhone:L,openEvidenceBoard:y,closeEvidenceBoard:E,openKeypadMinigame:T,openPowerGridMinigame:g,showEndingModal:b,renderPauseModal:h,drawRadar:X0}}var n$="schreba_nyc_save_v1",d$="schreba_progress_v1";function c$(J,Q){try{let Z=localStorage.getItem(d$),K=Z?JSON.parse(Z):{};if(K.coins=(Number(K.coins)||0)+J,!K.seasonPass||typeof K.seasonPass!=="object")K.seasonPass={season:1,xp:0,claimedFree:{},claimedPrem:{}};K.seasonPass.xp=(Number(K.seasonPass.xp)||0)+Q,localStorage.setItem(d$,JSON.stringify(K))}catch(Z){}}function j7(){return{chapterId:1,maxUnlockedChapter:1,completed:!1,freeRoam:!1,clues:{},hypotheses:{},trust:{clara:0,callahan:0,eddie:0,nora:0},flags:{},sms:[{id:1,from:"clara",text:"Мейсон, я жду сигнала у DUMBO. Осмотри набережную у Бруклинского моста — полиция пропустила главную зацепку.",ch:1,unread:!0}],dialogueLog:[]}}function LN(){try{let J=localStorage.getItem(n$);if(!J)return j7();let Q=JSON.parse(J),Z=j7();return{...Z,...Q,clues:Q.clues||{},hypotheses:Q.hypotheses||{},trust:{...Z.trust,...Q.trust||{}},flags:Q.flags||{},sms:Array.isArray(Q.sms)?Q.sms:Z.sms,dialogueLog:Array.isArray(Q.dialogueLog)?Q.dialogueLog:[]}}catch(J){return j7()}}function BN(){let J=document.getElementById("worldCanvasWrap");if(!J)return;let Q=(u)=>document.getElementById(u),Z=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||window.innerWidth<=860,K=new aZ({antialias:!0,powerPreference:"high-performance"});K.setPixelRatio(Math.min(window.devicePixelRatio||1,Z?1.75:2)),K.setSize(window.innerWidth,window.innerHeight),K.toneMapping=N7,K.toneMappingExposure=1.12,J.appendChild(K.domElement);let W=new I6,$=new iJ(62,window.innerWidth/window.innerHeight,0.25,1650),X=h$(),U=g$(W,X),Y=p$(W,X),H=m$(W,U),D=o6("mason",!1);W.add(D.root);let O=u$();W.add(O);let N={pos:new a(288,0,235),yaw:-1.55,pitch:-0.14,camMode:"3p",inCar:!1,onFerry:!1,moving:!1,sprint:!1},F=LN(),V=new URLSearchParams(window.location.search),k=V.get("mp")==="host"||V.get("mp")==="join",G=(V.get("code")||"").replace(/\D/g,"").slice(0,4),q=(V.get("nick")||"Игрок").slice(0,16);if(k){F.freeRoam=!0;let u=Q("mpBanner");if(u)u.classList.add("open"),Q("mpCodeTag").textContent="#"+(G||"0000"),Q("mpModeTag").textContent="3D NYC ОНЛАЙН",Q("mpStatusText").textContent="Свободный Нью-Йорк ("+q+")",Q("mpDot")?.classList.add("ok")}function L(){try{localStorage.setItem(n$,JSON.stringify(F))}catch(u){}}let I=new ZJ;W.add(I);let A=null,_={collected:{},interactables:[],npcs:[],courier:null,guardBeam:null,midCallTriggered:!1,chaseTimer:0,chaseCpIdx:0,stealthAlert:0,ferryDone:!1,gridDone:!1};function y(){while(I.children.length)I.remove(I.children[0]);_={collected:{},interactables:[],npcs:[],courier:null,guardBeam:null,midCallTriggered:!1,chaseTimer:0,chaseCpIdx:0,stealthAlert:0,ferryDone:!1,gridDone:!1},N.onFerry=!1,Y.ferryState.controlledByChapter=!1,Q("mechanicMeter").classList.remove("open")}function E(u,j,_0="#facc15",O0=18){let V0=new ZJ,b0=a9(u,j),u0=b0.onLand?b0.y:0;V0.position.set(u,u0,j);let o0=new t(new q8(1.1,1.55,24),new DJ({color:_0,side:TJ,transparent:!0,opacity:0.85}));o0.rotation.x=-Math.PI/2,o0.position.y=0.14,V0.add(o0);let l=new t(new WJ(0.18,0.7,O0,10,1,!0),new DJ({color:_0,transparent:!0,opacity:0.24,side:TJ,depthWrite:!1}));l.position.y=O0*0.5,V0.add(l);let FJ=new t(new k7(0.65,0),new DJ({color:_0}));return FJ.position.y=1.85,V0.add(FJ),I.add(V0),{g:V0,orb:FJ,ring:o0}}function R(u,j,_0,O0=0){let V0=o6(u,!0),b0=a9(j,_0);return V0.root.position.set(j,b0.onLand?b0.y:0,_0),V0.root.rotation.y=O0,I.add(V0.root),_.npcs.push({id:u,actor:V0,x:j,z:_0,yaw:O0}),V0}function T(u){if(!u||!$9[u])return;if(!F.clues[u])F.clues[u]=!0,H.audio.playSfx("clue"),h.showToast("\uD83D\uDD0E Улика добавлена на Доску [B]: "+$9[u].title,3800),h.updateBadges(),L()}function g(u){let j=[];for(let[_0,O0]of Object.entries(u)){F.trust[_0]=Math.max(-3,Math.min(5,(F.trust[_0]||0)+O0));let V0={clara:"Клара",callahan:"Каллахан",eddie:"Эдди",nora:"Нора"};j.push(`${V0[_0]||_0} ${O0>0?"+"+O0:O0}`)}if(j.length)h.showToast("Доверие: "+j.join(" • "),2600);L()}function b(){if(F.freeRoam)return null;if(_.courier&&!_.courier.done)return{x:_.courier.pos.x,z:_.courier.pos.z};for(let u of _.interactables)if(!u.done)return{x:u.x,z:u.z};return null}let h=l$(F,{audioSfx:(u)=>H.audio.playSfx(u),applyTrust:g,saveGame:L,getPlayerPos:()=>N.pos,getActiveObjectivePos:b,setWeather:(u)=>H.setPreset(u),fastTravel:(u,j,_0)=>{let O0=a9(u,j);N.pos.set(u,O0.onLand?O0.y:0,j),N.onFerry=!1,h.showToast("\uD83D\uDCCD Перемещение: "+_0)},startChapter:(u)=>s(u)});function X0(u,j){Q("hudChapterTitle").textContent=u,Q("hudObjectiveDesc").textContent=j}function P(u){if(N.onFerry){N.inCar=!1,O.visible=!1,D.root.visible=N.camMode==="3p";return}N.inCar=!!u,O.visible=N.inCar,D.root.visible=!N.inCar&&N.camMode==="3p";let j=Q("btnToggleCar");if(j)j.textContent=N.inCar?"\uD83D\uDEB6 Выйти [F]":"\uD83D\uDE95 Машина [F]"}function v(u){if(c$(250,180),h.showToast(`✅ ${u.title} пройдена! +250 монет • +180 XP Пропуска`,3800),u.smsAfter)h.addSms(u.smsAfter.from,u.smsAfter.text);let j=u.id+1;if(j<=t9.length)F.chapterId=j,F.maxUnlockedChapter=Math.max(F.maxUnlockedChapter,j),L(),setTimeout(()=>s(j),1100);else F.completed=!0,F.freeRoam=!0,L()}function n(){let u=F.trust.nora||0,j=F.trust.clara||0;if(F.flags.noraTone==="pressure"||u<=j)return F.flags.traitorId="nora","nora";return F.flags.traitorId="clara","clara"}function x(u){let j=Object.keys(F.hypotheses).length,_0=(F.trust.clara||0)+(F.trust.callahan||0)+(F.trust.eddie||0)+(F.trust.nora||0);if(u==="deal"||F.flags.crossDeal)return"quiet_deal";if(u==="expose"&&(_0>=2||j>=2||F.flags.savedAlly))return"clean_light";return"ash_in_bay"}function s(u){y();let j=t9.find((O0)=>O0.id===u)||t9[0];A=j,F.chapterId=j.id,F.freeRoam=!1,F.maxUnlockedChapter=Math.max(F.maxUnlockedChapter,j.id),L(),H.setPreset(j.weather);let _0=a9(j.spawn.x,j.spawn.z);if(N.pos.set(j.spawn.x,_0.onLand?_0.y:0,j.spawn.z),N.yaw=j.spawn.yaw||0,P(!!j.autoCar),X0(`${j.act} • ${j.title}`,j.objective),h.updateBadges(),j.mechanic==="inspect_clues"){let O0=0;if(j.targets.forEach((V0)=>{let b0=E(V0.x,V0.z,V0.color,14),u0={id:V0.id,label:"Осмотреть: "+V0.label,x:V0.x,z:V0.z,radius:7,mesh:b0.g,done:!1,onInteract(){if(this.done=!0,this.mesh.visible=!1,T(V0.clueId),O0++,X0(`${j.act} • ${j.title}`,`Найдено улик у Бруклинского моста: ${O0}/${j.targets.length}`),O0>=j.targets.length)h.showDialogue(j.outroDialogue,()=>v(j))}};_.interactables.push(u0)}),j.introCall)setTimeout(()=>h.triggerIncomingCall(j.introCall),900)}else if(j.mechanic==="stealth_keypad"){let O0=new t(new xJ(8,22,12,1,!0),new DJ({color:"#ef4444",transparent:!0,opacity:0.28,side:TJ,depthWrite:!1}));O0.position.set(j.guardPatrol.cx,2.2,j.guardPatrol.cz),O0.rotation.x=Math.PI/2,I.add(O0),_.guardBeam={mesh:O0,cx:j.guardPatrol.cx,cz:j.guardPatrol.cz,angle:0};let V0=E(j.target.x,j.target.z,j.target.color,15);_.interactables.push({id:"archive_door",label:"Взломать кодовый замок архива",x:j.target.x,z:j.target.z,radius:7,mesh:V0.g,done:!1,onInteract(){h.openKeypadMinigame(j.keypadCode,j.keypadHint,()=>{this.done=!0,this.mesh.visible=!1,T(j.rewardClue),h.showDialogue(j.outroDialogue,()=>v(j))})}})}else if(j.mechanic==="dialogue_vetting"){R("callahan",j.npcs[0].x,j.npcs[0].z,j.npcs[0].yaw),R("clara",j.npcs[1].x,j.npcs[1].z,j.npcs[1].yaw);let O0=E(j.npcs[0].x,j.npcs[0].z,"#c084fc",14),V0=E(j.npcs[1].x,j.npcs[1].z,"#fb7185",14);V0.g.visible=!1;let b0={id:"talk_clara",label:"Поговорить с Кларой Вэнс",x:j.npcs[1].x,z:j.npcs[1].z,radius:8,mesh:V0.g,done:!0,onInteract(){this.done=!0,this.mesh.visible=!1,h.showDialogue(j.dialogue2,()=>{T(j.rewardClue),v(j)})}},u0={id:"talk_callahan",label:"Поговорить с детективом Каллаханом",x:j.npcs[0].x,z:j.npcs[0].z,radius:8,mesh:O0.g,done:!1,onInteract(){this.done=!0,this.mesh.visible=!1,h.showDialogue(j.dialogue1,()=>{b0.done=!1,V0.g.visible=!0,X0(`${j.act} • ${j.title}`,"Встреться с журналисткой Кларой Вэнс в южной части Променада [E]")})}};_.interactables.push(u0,b0)}else if(j.mechanic==="tail_courier"){let O0=R("courier",j.courierPath[0].x,j.courierPath[0].z,Math.PI);_.courier={actor:O0,path:j.courierPath,idx:1,pos:new a(j.courierPath[0].x,0,j.courierPath[0].z),done:!1},R("nora",j.noraPos.x,j.noraPos.z,-Math.PI/2);let V0=E(j.noraPos.x,j.noraPos.z,"#22d3ee",14);V0.g.visible=!1,_.interactables.push({id:"talk_nora",label:"Переговоры с Норой Чэнь",x:j.noraPos.x,z:j.noraPos.z,radius:8,mesh:V0.g,done:!0,onInteract(){this.done=!0,this.mesh.visible=!1,T(j.rewardClue),h.showDialogue(j.outroDialogue,()=>v(j))}}),Q("mechanicMeter").classList.add("open")}else if(j.mechanic==="grid_blackout"){let O0=E(j.panelPos.x,j.panelPos.z,"#22d3ee",16),V0=E(j.crossPos.x,j.crossPos.z,"#f59e0b",18);V0.g.visible=!1;let b0=R("cross",j.crossPos.x,j.crossPos.z,0);b0.root.visible=!1;let u0={id:"meet_cross",label:"Подойти к Виктору Кроссу в темноте",x:j.crossPos.x,z:j.crossPos.z,radius:9,mesh:V0.g,done:!0,onInteract(){this.done=!0,this.mesh.visible=!1,T(j.rewardClue),h.showDialogue(j.outroDialogue,()=>v(j))}},o0={id:"grid_panel",label:"Вскрыть щиток энергосети Таймс-сквер",x:j.panelPos.x,z:j.panelPos.z,radius:8,mesh:O0.g,done:!1,onInteract(){h.openPowerGridMinigame(()=>{this.done=!0,this.mesh.visible=!1,H.setPreset("blackout_night"),H.audio.playSfx("thunder"),h.showToast("⚡ ВНЕЗАПНЫЙ БЛЭКАУТ НА ТАЙМС-СКВЕР! Прорвись к источнику сигнала!",4200),b0.root.visible=!0,V0.g.visible=!0,u0.done=!1,X0(`${j.act} • Блэкаут!`,"Проберись через погасшую Таймс-сквер к Виктору Кроссу [E]")})}};_.interactables.push(o0,u0)}else if(j.mechanic==="bridge_blackmail"){let O0=E(j.target.x,j.target.z,j.target.color,20);_.interactables.push({id:"lic_arrival",label:"Въехать в Лонг-Айленд-Сити",x:j.target.x,z:j.target.z,radius:16,mesh:O0.g,done:!1,onInteract(){this.done=!0,this.mesh.visible=!1,h.showDialogue(j.outroDialogue,()=>v(j))}})}else if(j.mechanic==="triangulate_board"){let O0=0;j.targets.forEach((V0)=>{let b0=E(V0.x,V0.z,V0.color,16);_.interactables.push({id:V0.id,label:"Снять координаты: "+V0.label,x:V0.x,z:V0.z,radius:8,mesh:b0.g,done:!1,onInteract(){if(this.done=!0,this.mesh.visible=!1,H.audio.playSfx("clue"),O0++,X0(`${j.act} • ${j.title}`,`Триангуляция вокруг Unisphere: ${O0}/${j.targets.length}`),O0>=j.targets.length)T(j.rewardClue),h.showDialogue(j.outroDialogue,()=>v(j))}})})}else if(j.mechanic==="bronx_chase"){_.chaseTimer=j.timeLimit,_.chaseCpIdx=0,R("eddie",j.eddiePos.x,j.eddiePos.z,-Math.PI/2);let O0=j.checkpoints.map((V0,b0)=>{let u0=E(V0.x,V0.z,b0===j.checkpoints.length-1?"#4ade80":"#c084fc",22);return u0.g.visible=b0===0,u0});j.checkpoints.forEach((V0,b0)=>{_.interactables.push({id:"bx_cp_"+b0,label:V0.label,x:V0.x,z:V0.z,radius:14,mesh:O0[b0].g,done:b0!==0,autoTrigger:b0<j.checkpoints.length-1,onInteract(){if(this.done=!0,this.mesh.visible=!1,b0<j.checkpoints.length-1){H.audio.playSfx("click");let u0=_.interactables[b0+1];u0.done=!1,u0.mesh.visible=!0,h.showToast("\uD83D\uDE87 Пройдено: "+V0.label+" — жми к депо Эдди!")}else Q("mechanicMeter").classList.remove("open"),P(!1),h.showDialogue(j.outroDialogue,()=>v(j))}})}),Q("mechanicMeter").classList.add("open")}else if(j.mechanic==="ferry_interrogation"){P(!1),N.onFerry=!0,Y.ferryState.controlledByChapter=!0,Y.ferryState.t=0.08;let O0=o6("witness",!0);I.add(O0.root),_.npcs.push({id:"witness",actor:O0,onFerryOffset:new a(0,7.1,7)}),_.interactables.push({id:"interrogate_ross",label:"Допросить диспетчера Росса на палубе",x:0,z:0,radius:12,onFerry:!0,done:!1,onInteract(){this.done=!0,h.showDialogue(j.dialogue,()=>{T(j.rewardClue),N.onFerry=!1,Y.ferryState.controlledByChapter=!1,v(j)})}}),h.showToast("⛴️ Паром отходит в грозу мимо Статуи Свободы! Подойди к Россу [E]",4000)}else if(j.mechanic==="lighthouse_ambush"){let O0=E(j.targets[0].x,j.targets[0].z,j.targets[0].color,18),V0=E(j.targets[1].x,j.targets[1].z,j.targets[1].color,20);V0.g.visible=!1;let b0=n(),u0=R(b0,j.targets[1].x,j.targets[1].z,Math.PI/2);u0.root.visible=!1;let o0={id:"lh_reveal",label:"Выйти к лучу маяка",x:j.targets[1].x,z:j.targets[1].z,radius:10,mesh:V0.g,done:!0,onInteract(){this.done=!0,this.mesh.visible=!1;let FJ=b0==="nora"?[{who:"Нора Чэнь",charId:"nora",text:"Не делай резких движений, Мейсон. Ты сам выбрал угрозы вместо доверия в Сохо. Виктор Кросс предложил чистый выход — и я передала ему твои координаты."},{who:"Мейсон Рид",charId:"mason",text:"Так это ты велела Россу утопить контейнер?! Кросс уничтожит весь город ради этих бумаг!"},{who:"Нора Чэнь",charId:"nora",text:"...Чёрт. В реестре действительно код полного блэкаута пяти боро — он мне соврал! Уходи к мосту Джорджа Вашингтона, я задержу его охрану!"}]:[{who:"Клара Вэнс",charId:"clara",text:"Прости, Мейсон... Ты не доверял мне, а Кросс пообещал отдать архив по пожару дома моего отца в обмен на время твоего парома."},{who:"Мейсон Рид",charId:"mason",text:"Клара?! Он использует твою боль, чтобы закрыть дело и запустить блэкаут — и в этом контейнере доказательство, что Дэвид пытался нас спасти!"},{who:"Клара Вэнс",charId:"clara",text:"Боже... Что я наделала. Забирай реестр и гони на мост Джорджа Вашингтона! Я исправлю это — я солью материалы в эфир!"}];h.showDialogue(FJ,()=>v(j))}},l={id:"sunk_container",label:"Поднять чёрный реестр из контейнера №409",x:j.targets[0].x,z:j.targets[0].z,radius:10,mesh:O0.g,done:!1,onInteract(){this.done=!0,this.mesh.visible=!1,T(j.targets[0].clueId),h.showToast("\uD83D\uDEA8 ЗАСАДА! Кто-то из команды стоит у маяка Статен-Айленда!",3800),u0.root.visible=!0,V0.g.visible=!0,o0.done=!1,X0(`${j.act} • Разоблачение`,"Прорвись к маяку Статен-Айленда и узнай, кто предал команду [E]")}};_.interactables.push(l,o0)}else if(j.mechanic==="gwb_pursuit"){let O0=E(j.target.x,j.target.z,j.target.color,24);_.interactables.push({id:"gwb_relay",label:"Отключить мобильный ретранслятор Кросса",x:j.target.x,z:j.target.z,radius:13,mesh:O0.g,done:!1,onInteract(){this.done=!0,this.mesh.visible=!1,H.audio.playSfx("clue"),P(!1),h.showDialogue(j.outroDialogue,()=>v(j))}})}else if(j.mechanic==="park_choice"){R("eddie",j.choiceA.x,j.choiceA.z,0),R("courier",j.choiceB.x,j.choiceB.z,-1.2);let O0=E(j.choiceA.x,j.choiceA.z,j.choiceA.color,18),V0=E(j.choiceB.x,j.choiceB.z,j.choiceB.color,18),b0=(u0)=>{if(_.interactables.forEach((o0)=>{if(o0.done=!0,o0.mesh)o0.mesh.visible=!1}),F.flags.savedAlly=u0,u0)g({eddie:2,callahan:1}),h.showDialogue(j.dialogueA,()=>v(j));else T("david_case"),g({eddie:-2}),h.showDialogue(j.dialogueB,()=>v(j))};_.interactables.push({id:"save_eddie",label:j.choiceA.label,x:j.choiceA.x,z:j.choiceA.z,radius:9,mesh:O0.g,done:!1,onInteract:()=>b0(!0)},{id:"get_case",label:j.choiceB.label,x:j.choiceB.x,z:j.choiceB.z,radius:9,mesh:V0.g,done:!1,onInteract:()=>b0(!1)})}else if(j.mechanic==="fidi_finale"){if(R("cross",j.crossPos.x,j.crossPos.z,0),(F.trust.callahan||0)>=0)R("callahan",j.crossPos.x-5,j.crossPos.z+3,0.4);if((F.trust.clara||0)>=0)R("clara",j.crossPos.x+5,j.crossPos.z+3,-0.4);let O0=E(j.crossPos.x,j.crossPos.z,"#fde047",26);_.interactables.push({id:"finale_cross",label:"Финальный разговор с Виктором Кроссом",x:j.crossPos.x,z:j.crossPos.z,radius:10,mesh:O0.g,done:!1,onInteract(){this.done=!0,this.mesh.visible=!1;let V0=Object.keys(F.hypotheses).length,b0=[{who:"Виктор Кросс",charId:"cross",text:"Вот и рассвет над Гудзоном, Мейсон. Ты прошёл все пять боро, но рука всё ещё на рубильнике у меня. Один шаг — и мы либо уходим из этой истории победителями, либо сгорим вместе."},{who:"Мейсон Рид",charId:"mason",text:`Финальное решение (раскрыто гипотез на Доске: ${V0}/${V9.length}):`,choices:[{label:"Обнародовать все улики и арестовать Кросса при поддержке команды (Путь «Чистого света»)",reply:{who:"Виктор Кросс",charId:"cross",text:"Ты собрал против меня весь этот город... Что ж, ученик превзошёл наставника."},flag:{finalPick:"expose"}},{label:"Заключить тихую сделку: отменить блэкаут и освободить Дэвида без суда (Путь «Тихой сделки»)",reply:{who:"Виктор Кросс",charId:"cross",text:"Разумный выбор. Дэвид выйдет через десять минут. А Нью-Йорк будет спать спокойно."},flag:{finalPick:"deal"}},{label:"Аварийно затопить технический тоннель, чтобы сорвать схему любой ценой (Путь «Пепла»)",reply:{who:"Виктор Кросс",charId:"cross",text:"Безумец! Ты только что похоронил и мои серверы, и следы собственного брата!"},flag:{finalPick:"flood"}}]}];h.showDialogue(b0,()=>{let u0=x(F.flags.finalPick);c$(800,600),F.completed=!0,F.freeRoam=!0,L(),h.showEndingModal(u0)})}})}}let S={},Q0={x:0,y:0};window.addEventListener("keydown",(u)=>{if(H.audio.init(),S[u.code]=!0,u.code==="KeyE"||u.code==="Space"){if(h.isDialogueOpen())u.preventDefault(),h.advanceDialogue();else if(u.code==="KeyE")F0()}else if(u.code==="KeyV")Y0();else if(u.code==="KeyF")P(!N.inCar);else if(u.code==="KeyP"||u.code==="KeyM")if(Q("phoneModal")?.classList.contains("open"))h.closePhone();else h.openPhone(u.code==="KeyM"?"map":null);else if(u.code==="KeyB")if(Q("boardModal")?.classList.contains("open"))h.closeEvidenceBoard();else h.openEvidenceBoard();else if(u.code==="KeyL")h.openPhone("trust");else if(u.code==="Escape"){let j=Q("pauseModal");if(j?.classList.contains("open"))j.classList.remove("open");else h.renderPauseModal(),j?.classList.add("open")}}),window.addEventListener("keyup",(u)=>{S[u.code]=!1});let Z0=!1,C=null,z=0,c=0;K.domElement.addEventListener("pointerdown",(u)=>{if(H.audio.init(),C!==null)return;Z0=!0,C=u.pointerId,z=u.clientX,c=u.clientY}),window.addEventListener("pointermove",(u)=>{if(!Z0||u.pointerId!==C)return;let j=u.clientX-z,_0=u.clientY-c;z=u.clientX,c=u.clientY,N.yaw-=j*0.0046,N.pitch=Math.max(-0.58,Math.min(0.45,N.pitch-_0*0.0038))});let f=(u)=>{if(u.pointerId===C)Z0=!1,C=null};window.addEventListener("pointerup",f),window.addEventListener("pointercancel",f);let i=Q("touchStick"),K0=Q("touchKnob"),o=null;if(i&&K0){let u=(_0,O0)=>{let V0=i.getBoundingClientRect(),b0=V0.left+V0.width*0.5,u0=V0.top+V0.height*0.5,o0=V0.width*0.38,l=_0-b0,FJ=O0-u0,KJ=Math.hypot(l,FJ);if(KJ>o0)l=l/KJ*o0,FJ=FJ/KJ*o0;K0.style.transform=`translate(${l}px, ${FJ}px)`,Q0.x=l/o0,Q0.y=FJ/o0};i.addEventListener("pointerdown",(_0)=>{H.audio.init(),_0.stopPropagation(),o=_0.pointerId,i.setPointerCapture?.(_0.pointerId),u(_0.clientX,_0.clientY)}),i.addEventListener("pointermove",(_0)=>{if(_0.pointerId!==o)return;_0.stopPropagation(),u(_0.clientX,_0.clientY)});let j=(_0)=>{if(_0.pointerId!==o)return;o=null,Q0.x=0,Q0.y=0,K0.style.transform="translate(0px, 0px)"};i.addEventListener("pointerup",j),i.addEventListener("pointercancel",j)}function Y0(){N.camMode=N.camMode==="3p"?"1p":"3p",D.root.visible=!N.inCar&&N.camMode==="3p";let u=Q("btnToggleCam");if(u)u.textContent=N.camMode==="1p"?"\uD83D\uDC41️ 1-е лицо [V]":"\uD83C\uDFA5 3-е лицо [V]";h.showToast(N.camMode==="1p"?"Камера от первого лица":"Камера от третьего лица",1600)}Q("btnToggleCam")?.addEventListener("click",Y0),Q("btnToggleCar")?.addEventListener("click",()=>P(!N.inCar)),Q("btnInteract")?.addEventListener("click",()=>{if(h.isDialogueOpen())h.advanceDialogue();else F0()}),Q("btnPause")?.addEventListener("click",()=>{h.renderPauseModal(),Q("pauseModal")?.classList.add("open")}),Q("btnPauseResume")?.addEventListener("click",()=>Q("pauseModal")?.classList.remove("open")),Q("btnPauseFreeRoam")?.addEventListener("click",()=>{y(),F.freeRoam=!0,Q("pauseModal")?.classList.remove("open"),X0("Свободный Нью-Йорк (5 боро)","Исследуй Манхэттен, Бруклин, Квинс, Бронкс, Статен-Айленд и 7 мостов!")}),Q("btnPauseMute")?.addEventListener("click",(u)=>{H.audio.setMuted(!H.audio.muted),u.currentTarget.textContent=H.audio.muted?"\uD83D\uDD07 Звук города: ВЫКЛ":"\uD83D\uDD0A Звук города: ВКЛ"}),Q("btnPauseReset")?.addEventListener("click",()=>{Object.assign(F,j7()),L(),Q("pauseModal")?.classList.remove("open"),s(1),h.showToast("Кампания «Тень над Гудзоном» начата заново")}),Q("btnPauseExit")?.addEventListener("click",()=>{window.location.href="./schreba-game.html"}),Q("btnBackModes")?.addEventListener("click",()=>{window.location.href="./schreba-game.html"}),Q("btnEndingFreeRoam")?.addEventListener("click",()=>{Q("endingModal")?.classList.remove("open"),y(),F.freeRoam=!0,X0("Свободный Нью-Йорк (5 боро)","Кампания пройдена! Исследуй город или переиграй главы через Паузу.")}),Q("btnEndingReplay")?.addEventListener("click",()=>{Q("endingModal")?.classList.remove("open"),Object.assign(F,j7()),L(),s(1)});let E0=null;function F0(){if(E0&&!E0.done)E0.onInteract()}if(window.addEventListener("resize",()=>{$.aspect=window.innerWidth/window.innerHeight,$.updateProjectionMatrix(),K.setSize(window.innerWidth,window.innerHeight)}),F.freeRoam)H.setPreset("evening_dusk"),N.pos.set(-18,0,-50),X0("Свободный 3D Нью-Йорк","Все 5 боро и 7 мостов открыты! Открой телефон [P] для карты и телепорта.");else s(F.chapterId||1);window.__NYC_DEBUG__={state:F,player:N,teleport(u,j,_0=0,O0=null){if(O0)H.setPreset(O0);let V0=a9(u,j);N.pos.set(u,V0.onLand?V0.y:0,j),N.yaw=_0,N.onFerry=!1},startChapter:s,toggleCamera:Y0,setCarMode:P,openPhone:(u)=>h.openPhone(u),openBoard:()=>h.openEvidenceBoard(),grantClue:T,showEnding:(u)=>h.showEndingModal(u)};let D0=new u6,m=0;function N0(){requestAnimationFrame(N0);let u=Math.min(0.05,D0.getDelta());m+=u;let j=Boolean(h.isDialogueOpen()||Q("phoneModal")?.classList.contains("open")||Q("boardModal")?.classList.contains("open")||Q("minigameModal")?.classList.contains("open")||Q("pauseModal")?.classList.contains("open")||Q("endingModal")?.classList.contains("open")),_0=0,O0=0;if(!j){if(S.KeyW||S.ArrowUp)_0+=1;if(S.KeyS||S.ArrowDown)_0-=1;if(S.KeyD||S.ArrowRight)O0+=1;if(S.KeyA||S.ArrowLeft)O0-=1;if(Math.abs(Q0.x)>0.08||Math.abs(Q0.y)>0.08)O0+=Q0.x,_0-=Q0.y}let V0=Math.hypot(_0,O0);if(N.moving=V0>0.08,N.sprint=Boolean(S.ShiftLeft||S.ShiftRight),N.onFerry){Y.ferryState.t=Math.min(0.88,Y.ferryState.t+u*0.014);let B0=Y.ferryState.pos,S0=Y.ferryState.yaw;N.pos.set(B0.x-Math.sin(S0)*4,B0.y+7.1,B0.z-Math.cos(S0)*4);for(let g0 of _.npcs)if(g0.onFerryOffset)g0.actor.root.position.set(B0.x+Math.sin(S0)*5,B0.y+7.1,B0.z+Math.cos(S0)*5),g0.actor.root.rotation.y=S0+Math.PI;for(let g0 of _.interactables)if(g0.onFerry)g0.x=B0.x+Math.sin(S0)*5,g0.z=B0.z+Math.cos(S0)*5}else if(N.moving){let B0=_0/Math.max(1,V0),S0=O0/Math.max(1,V0),g0=N.inCar?42:N.sprint?17.5:11.5,BJ=Math.sin(N.yaw),w=Math.cos(N.yaw),M=(-BJ*B0+w*S0)*g0*u,r=(-w*B0-BJ*S0)*g0*u,R0=Math.max(-525,Math.min(725,N.pos.x+M)),H0=Math.max(-795,Math.min(895,N.pos.z+r)),L0=N.inCar?1.8:0.7;for(let W0 of U.colliders)if(R0>W0.x1-L0&&R0<W0.x2+L0&&H0>W0.z1-L0&&H0<W0.z2+L0){let G0=Math.abs(R0-(W0.x1-L0)),I0=Math.abs(W0.x2+L0-R0),p=Math.abs(H0-(W0.z1-L0)),q0=Math.abs(W0.z2+L0-H0),U0=Math.min(G0,I0,p,q0);if(U0===G0)R0=W0.x1-L0;else if(U0===I0)R0=W0.x2+L0;else if(U0===p)H0=W0.z1-L0;else H0=W0.z2+L0}let P0=a9(R0,H0);if(P0.onLand)N.pos.x=R0,N.pos.z=H0,N.pos.y+=(P0.y-N.pos.y)*Math.min(1,u*16)}else{let B0=a9(N.pos.x,N.pos.z);if(B0.onLand)N.pos.y+=(B0.y-N.pos.y)*Math.min(1,u*14)}D.root.position.copy(N.pos),D.root.rotation.y=N.yaw+Math.PI,D.animate(m,N.moving&&!N.inCar,N.sprint?1.4:1),O.position.copy(N.pos),O.rotation.y=N.yaw+Math.PI;let b0=Math.sin(N.yaw),u0=Math.cos(N.yaw);if(N.camMode==="1p"){let B0=N.inCar?1.85:1.72;$.position.set(N.pos.x,N.pos.y+B0,N.pos.z),$.lookAt(N.pos.x-b0*20,N.pos.y+B0+Math.sin(N.pitch)*16,N.pos.z-u0*20)}else{let B0=N.inCar?11.5:6.4,S0=N.inCar?4.4:3.2,g0=N.pos.x+b0*B0,BJ=N.pos.z+u0*B0,w=N.pos.y+S0-Math.sin(N.pitch)*3.5;$.position.lerp(new a(g0,Math.max(N.pos.y+1.2,w),BJ),Math.min(1,u*11)),$.lookAt(N.pos.x-b0*6,N.pos.y+1.75+Math.sin(N.pitch)*4,N.pos.z-u0*6)}if(A&&!F.freeRoam){if(_.guardBeam){let B0=_.guardBeam;B0.angle+=u*1.1,B0.mesh.rotation.z=B0.angle;let S0=B0.cx+Math.sin(B0.angle)*10,g0=B0.cz+Math.cos(B0.angle)*10;if(Math.hypot(N.pos.x-S0,N.pos.z-g0)<5.2){if(_.stealthAlert+=u,_.stealthAlert>0.65)_.stealthAlert=0,N.pos.set(A.spawn.x,0,A.spawn.z),h.showToast("\uD83D\uDD26 Охранник заметил тебя! Попробуй обойти луч фонаря сбоку.",3200)}else _.stealthAlert=Math.max(0,_.stealthAlert-u)}if(_.courier&&!_.courier.done){let B0=_.courier,S0=B0.path[B0.idx],g0=S0.x-B0.pos.x,BJ=S0.z-B0.pos.z,w=Math.hypot(g0,BJ),M=Math.hypot(N.pos.x-B0.pos.x,N.pos.z-B0.pos.z),r=Q("mechanicMeterFill"),R0=Q("mechanicMeterLabel");if(M<7.5)R0.textContent=`⚠ Слишком близко к курьеру (${Math.round(M)} м)! Отступи!`,r.style.background="#ef4444",r.style.width="100%";else if(M>36)R0.textContent=`⚠ Теряешь курьера (${Math.round(M)} м)! Догоняй!`,r.style.background="#f59e0b",r.style.width="25%";else R0.textContent=`\uD83D\uDC41️ Оптимальная дистанция слежки: ${Math.round(M)} м`,r.style.background="#4ade80",r.style.width="72%";if(w<1.2){if(B0.idx++,B0.idx>=B0.path.length){B0.done=!0,B0.actor.root.visible=!1,Q("mechanicMeter").classList.remove("open");let H0=_.interactables[0];if(H0)H0.done=!1,H0.mesh.visible=!0;X0(`${A.act} • Сохо`,"Курьер скрылся у тайной точки. Поговори с Норой Чэнь [E]"),h.showToast("Курьер привёл тебя к Норе Чэнь в Сохо!")}}else{let H0=6.2*u;B0.pos.x+=g0/w*H0,B0.pos.z+=BJ/w*H0,B0.actor.root.position.set(B0.pos.x,0,B0.pos.z),B0.actor.root.rotation.y=Math.atan2(g0,BJ),B0.actor.animate(m,!0,0.9)}}if(A.mechanic==="bridge_blackmail"&&!_.midCallTriggered&&N.pos.x>165)_.midCallTriggered=!0,h.triggerIncomingCall(A.midBridgeCall);if(A.mechanic==="bronx_chase"&&_.chaseTimer>0&&!j){_.chaseTimer-=u;let B0=Math.max(0,_.chaseTimer/A.timeLimit*100);if(Q("mechanicMeterLabel").textContent=`\uD83D\uDEA8 Погоня под эстакадами Бронкса — успей к депо Эдди: ${Math.ceil(_.chaseTimer)} с`,Q("mechanicMeterFill").style.width=B0+"%",Q("mechanicMeterFill").style.background=B0<25?"#ef4444":"#c084fc",_.chaseTimer<=0)h.showToast("Люди Кросса перекрыли проспект! Попробуй ещё раз на машине [F].",3200),s(8)}}for(let B0 of _.npcs)if(B0.id!=="courier")B0.actor.animate(m,!1);E0=null;let o0=1/0;for(let B0 of _.interactables){if(B0.done)continue;if(B0.mesh&&B0.mesh.children[2])B0.mesh.children[2].rotation.y+=u*2.2;let S0=Math.hypot(N.pos.x-B0.x,N.pos.z-B0.z);if(B0.autoTrigger&&S0<B0.radius){B0.onInteract();continue}if(S0<B0.radius&&S0<o0)o0=S0,E0=B0}let l=Q("interactPrompt");if(l)if(E0&&!j)l.textContent=`[E] ${E0.label}`,l.classList.add("show");else l.classList.remove("show");U.update(u,m),Y.update(u,m,H.getPresetKey());let FJ=999;for(let B0 of Y.trains){let S0=B0.mesh.position.distanceTo(N.pos);if(S0<FJ)FJ=S0}let KJ=N.onFerry||N.pos.y>4||Math.abs(N.pos.x-190)<85||N.pos.z>315;H.update(u,m,N.pos,FJ,KJ);let kJ=x$(N.pos.x,N.pos.z),w0=Q("hudZone");if(w0)w0.innerHTML=`<span style="color:${kJ.color}">●</span> ${kJ.borough}: ${kJ.name} <span style="opacity:0.65">• ${H.getPresetLabel()}</span>`;h.drawRadar(N.pos,N.yaw,b(),kJ.color),K.render(W,$)}N0()}BN();
