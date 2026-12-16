(()=>{var PK="187";var wK=0,G$=1,TK=2;var s7=1,SK=2,k7=3,I7=0,M9=1,X9=2,l8=0,i7=1,E$=2,F$=3,O$=4,jK=5;var A7=100,vK=101,fK=102,yK=103,hK=104,bK=200,xK=201,gK=202,pK=203,mK=204,lK=205,dK=206,uK=207,cK=208,nK=209,sK=210,iK=211,oK=212,aK=213,rK=214,tK=0,eK=1,JZ=2,R$=3,QZ=4,$Z=5,WZ=6,KZ=7,ZZ=0,XZ=1,YZ=2,r9=0,D$=1,V$=2,M$=3,o7=4,L$=5,k$=6,I$=7;var a7=301,B7=302,a6=303,r6=304,r7=1000,t6=1001,HZ=1002,_8=1003,UZ=1004;var t7=1005;var f9=1006,e6=1007;var z8=1008;var d9=1009,NZ=1010,qZ=1011,e7=1012,A$=1013,C8=1014,N8=1015,t9=1016,B$=1017,_$=1018,d8=1020,GZ=35902,EZ=35899,FZ=1021,OZ=1022,q8=1023,_7=1026,P8=1027,RZ=1028,z$=1029,u8=1030,C$=1031;var P$=1033,JQ=33776,QQ=33777,$Q=33778,WQ=33779,w$=35840,T$=35841,S$=35842,j$=35843,v$=36196,f$=37492,y$=37496,h$=37488,b$=37489,KQ=37490,x$=37491,g$=37808,p$=37809,m$=37810,l$=37811,d$=37812,u$=37813,c$=37814,n$=37815,s$=37816,i$=37817,o$=37818,a$=37819,r$=37820,t$=37821,e$=36492,JW=36494,QW=36495,$W=36283,WW=36284,ZQ=36285,KW=36286;var ZW=0,DZ=1,c8="",n8="srgb",XW="srgb-linear",YW="linear",zJ="srgb";var VZ=512,MZ=513,LZ=514,HW=515,kZ=516,IZ=517,UW=518,NW=519;var qW="300 es",GW=2000;function hX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function bX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function u7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function AZ(){let J=u7("canvas");return J.style.display="block",J}var JK={},L7=null;function c7(...J){let Q="THREE."+J.shift();if(L7)L7("log",Q,...J);else console.log(Q,...J)}function BZ(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function n0(...J){J=BZ(J);let Q="THREE."+J.shift();if(L7)L7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function i0(...J){J=BZ(J);let Q="THREE."+J.shift();if(L7)L7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function d7(...J){let Q=J.join(" ");if(Q in JK)return;JK[Q]=!0,n0(...J)}function _Z(J,Q,$){return new Promise(function(W,K){function Z(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(Z,$);break;default:W()}}setTimeout(Z,$)})}var zZ={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class G8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let K=W.indexOf(Q);if(K!==-1)W.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let K=0,Z=W.length;K<Z;K++)W[K].call(this,J);J.target=null}}}var U9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lQ=Math.PI/180,o6=180/Math.PI;function s8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(U9[J&255]+U9[J>>8&255]+U9[J>>16&255]+U9[J>>24&255]+"-"+U9[Q&255]+U9[Q>>8&255]+"-"+U9[Q>>16&15|64]+U9[Q>>24&255]+"-"+U9[$&63|128]+U9[$>>8&255]+"-"+U9[$>>16&255]+U9[$>>24&255]+U9[W&255]+U9[W>>8&255]+U9[W>>16&255]+U9[W>>24&255]).toLowerCase()}function HJ(J,Q,$){return Math.max(Q,Math.min($,J))}function xX(J,Q){return(J%Q+Q)%Q}function dQ(J,Q,$){return(1-$)*J+$*Q}function CZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function XQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function PZ(J,Q){if(Q.constructor===Float32Array)return J;let $=XQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function wZ(J,Q){if(Q.constructor===Float32Array)return J;let $=XQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class x0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(HJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),K=this.x-J.x,Z=this.y-J.y;return this.x=K*$-Z*W+J.x,this.y=K*W+Z*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class E8{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,K,Z,X){let H=$[W+0],U=$[W+1],Y=$[W+2],E=$[W+3],F=K[Z+0],q=K[Z+1],R=K[Z+2],V=K[Z+3];if(E!==V||H!==F||U!==q||Y!==R){let A=H*F+U*q+Y*R+E*V;if(A<0)F=-F,q=-q,R=-R,V=-V,A=-A;let G=1-X;if(A<0.9995){let N=Math.acos(A),_=Math.sin(N);G=Math.sin(G*N)/_,X=Math.sin(X*N)/_,H=H*G+F*X,U=U*G+q*X,Y=Y*G+R*X,E=E*G+V*X}else{H=H*G+F*X,U=U*G+q*X,Y=Y*G+R*X,E=E*G+V*X;let N=1/Math.sqrt(H*H+U*U+Y*Y+E*E);H*=N,U*=N,Y*=N,E*=N}}J[Q]=H,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,W,K,Z){let X=$[W],H=$[W+1],U=$[W+2],Y=$[W+3],E=K[Z],F=K[Z+1],q=K[Z+2],R=K[Z+3];return J[Q]=X*R+Y*E+H*q-U*F,J[Q+1]=H*R+Y*F+U*E-X*q,J[Q+2]=U*R+Y*q+X*F-H*E,J[Q+3]=Y*R-X*E-H*F-U*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:K,_order:Z}=J,X=Math.cos,H=Math.sin,U=X($/2),Y=X(W/2),E=X(K/2),F=H($/2),q=H(W/2),R=H(K/2);switch(Z){case"XYZ":this._x=F*Y*E+U*q*R,this._y=U*q*E-F*Y*R,this._z=U*Y*R+F*q*E,this._w=U*Y*E-F*q*R;break;case"YXZ":this._x=F*Y*E+U*q*R,this._y=U*q*E-F*Y*R,this._z=U*Y*R-F*q*E,this._w=U*Y*E+F*q*R;break;case"ZXY":this._x=F*Y*E-U*q*R,this._y=U*q*E+F*Y*R,this._z=U*Y*R+F*q*E,this._w=U*Y*E-F*q*R;break;case"ZYX":this._x=F*Y*E-U*q*R,this._y=U*q*E+F*Y*R,this._z=U*Y*R-F*q*E,this._w=U*Y*E+F*q*R;break;case"YZX":this._x=F*Y*E+U*q*R,this._y=U*q*E+F*Y*R,this._z=U*Y*R-F*q*E,this._w=U*Y*E-F*q*R;break;case"XZY":this._x=F*Y*E-U*q*R,this._y=U*q*E-F*Y*R,this._z=U*Y*R+F*q*E,this._w=U*Y*E+F*q*R;break;default:n0("Quaternion: .setFromEuler() encountered an unknown order: "+Z)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],K=Q[8],Z=Q[1],X=Q[5],H=Q[9],U=Q[2],Y=Q[6],E=Q[10],F=$+X+E;if(F>0){let q=0.5/Math.sqrt(F+1);this._w=0.25/q,this._x=(Y-H)*q,this._y=(K-U)*q,this._z=(Z-W)*q}else if($>X&&$>E){let q=2*Math.sqrt(1+$-X-E);this._w=(Y-H)/q,this._x=0.25*q,this._y=(W+Z)/q,this._z=(K+U)/q}else if(X>E){let q=2*Math.sqrt(1+X-$-E);this._w=(K-U)/q,this._x=(W+Z)/q,this._y=0.25*q,this._z=(H+Y)/q}else{let q=2*Math.sqrt(1+E-$-X);this._w=(Z-W)/q,this._x=(K+U)/q,this._y=(H+Y)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(HJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:K,_w:Z}=J,X=Q._x,H=Q._y,U=Q._z,Y=Q._w;return this._x=$*Y+Z*X+W*U-K*H,this._y=W*Y+Z*H+K*X-$*U,this._z=K*Y+Z*U+$*H-W*X,this._w=Z*Y-$*X-W*H-K*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:K,_w:Z}=J,X=this.dot(J);if(X<0)$=-$,W=-W,K=-K,Z=-Z,X=-X;let H=1-Q;if(X<0.9995){let U=Math.acos(X),Y=Math.sin(U);H=Math.sin(H*U)/Y,Q=Math.sin(Q*U)/Y,this._x=this._x*H+$*Q,this._y=this._y*H+W*Q,this._z=this._z*H+K*Q,this._w=this._w*H+Z*Q,this._onChangeCallback()}else this._x=this._x*H+$*Q,this._y=this._y*H+W*Q,this._z=this._z*H+K*Q,this._w=this._w*H+Z*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),K=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(QK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(QK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*W,this.y=K[1]*Q+K[4]*$+K[7]*W,this.z=K[2]*Q+K[5]*$+K[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,K=J.elements,Z=1/(K[3]*Q+K[7]*$+K[11]*W+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*W+K[12])*Z,this.y=(K[1]*Q+K[5]*$+K[9]*W+K[13])*Z,this.z=(K[2]*Q+K[6]*$+K[10]*W+K[14])*Z,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,K=J.x,Z=J.y,X=J.z,H=J.w,U=2*(Z*W-X*$),Y=2*(X*Q-K*W),E=2*(K*$-Z*Q);return this.x=Q+H*U+Z*E-X*Y,this.y=$+H*Y+X*U-K*E,this.z=W+H*E+K*Y-Z*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W,this.y=K[1]*Q+K[5]*$+K[9]*W,this.z=K[2]*Q+K[6]*$+K[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this.z=HJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this.z=HJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:K}=J,Z=Q.x,X=Q.y,H=Q.z;return this.x=W*H-K*X,this.y=K*Z-$*H,this.z=$*X-W*Z,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return uQ.copy(this).projectOnVector(J),this.sub(uQ)}reflect(J){return this.sub(uQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(HJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var uQ=new b,QK=new E8;class r0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,K,Z,X,H,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,K,Z,X,H,U)}set(J,Q,$,W,K,Z,X,H,U){let Y=this.elements;return Y[0]=J,Y[1]=W,Y[2]=X,Y[3]=Q,Y[4]=K,Y[5]=H,Y[6]=$,Y[7]=Z,Y[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,K=this.elements,Z=$[0],X=$[3],H=$[6],U=$[1],Y=$[4],E=$[7],F=$[2],q=$[5],R=$[8],V=W[0],A=W[3],G=W[6],N=W[1],_=W[4],z=W[7],B=W[2],P=W[5],j=W[8];return K[0]=Z*V+X*N+H*B,K[3]=Z*A+X*_+H*P,K[6]=Z*G+X*z+H*j,K[1]=U*V+Y*N+E*B,K[4]=U*A+Y*_+E*P,K[7]=U*G+Y*z+E*j,K[2]=F*V+q*N+R*B,K[5]=F*A+q*_+R*P,K[8]=F*G+q*z+R*j,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],K=J[3],Z=J[4],X=J[5],H=J[6],U=J[7],Y=J[8];return Q*Z*Y-Q*X*U-$*K*Y+$*X*H+W*K*U-W*Z*H}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],K=J[3],Z=J[4],X=J[5],H=J[6],U=J[7],Y=J[8],E=Y*Z-X*U,F=X*H-Y*K,q=U*K-Z*H,R=Q*E+$*F+W*q;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/R;return J[0]=E*V,J[1]=(W*U-Y*$)*V,J[2]=(X*$-W*Z)*V,J[3]=F*V,J[4]=(Y*Q-W*H)*V,J[5]=(W*K-X*Q)*V,J[6]=q*V,J[7]=($*H-U*Q)*V,J[8]=(Z*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,K,Z,X){let H=Math.cos(K),U=Math.sin(K);return this.set($*H,$*U,-$*(H*Z+U*X)+Z+J,-W*U,W*H,-W*(-U*Z+H*X)+X+Q,0,0,1),this}scale(J,Q){return d7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cQ.makeScale(J,Q)),this}rotate(J){return d7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cQ.makeRotation(-J)),this}translate(J,Q){return d7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var cQ=new r0,$K=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),WK=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function gX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,Z,X){if(this.enabled===!1||Z===X||!Z||!X)return K;if(this.spaces[Z].transfer==="srgb")K.r=H8(K.r),K.g=H8(K.g),K.b=H8(K.b);if(this.spaces[Z].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[Z].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=M7(K.r),K.g=M7(K.g),K.b=M7(K.b);return K},workingToColorSpace:function(K,Z){return this.convert(K,this.workingColorSpace,Z)},colorSpaceToWorking:function(K,Z){return this.convert(K,Z,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,Z=this.workingColorSpace){return K.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,Z,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[Z].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:$K,fromXYZ:WK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:$K,fromXYZ:WK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var YJ=gX();function H8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function M7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var $7;class EW{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if($7===void 0)$7=u7("canvas");$7.width=J.width,$7.height=J.height;let W=$7.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=$7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=u7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),K=W.data;for(let Z=0;Z<K.length;Z++)K[Z]=H8(K[Z]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(H8(Q[$]/255)*255);else Q[$]=H8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return n0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var pX=0;class J6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pX++}),this.uuid=s8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let K;if(Array.isArray(W)){K=[];for(let Z=0,X=W.length;Z<X;Z++)if(W[Z].isDataTexture)K.push(nQ(W[Z].image));else K.push(nQ(W[Z]))}else K=nQ(W);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function nQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return EW.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return n0("Texture: Unable to serialize Texture."),{}}var mX=0,sQ=new b;class Z9 extends G8{constructor(J=Z9.DEFAULT_IMAGE,Q=Z9.DEFAULT_MAPPING,$=1001,W=1001,K=1006,Z=1008,X=1023,H=1009,U=Z9.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:mX++}),this.uuid=s8(),this.name="",this.source=new J6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=K,this.minFilter=Z,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=H,this.offset=new x0(0,0),this.repeat=new x0(1,1),this.center=new x0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sQ).x}get height(){return this.source.getSize(sQ).y}get depth(){return this.source.getSize(sQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){n0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){n0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Z9.DEFAULT_IMAGE=null;Z9.DEFAULT_MAPPING=300;Z9.DEFAULT_ANISOTROPY=1;class gJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,K=this.w,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W+Z[12]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*W+Z[13]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*W+Z[14]*K,this.w=Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,K,Z=0.01,X=0.1,H=J.elements,U=H[0],Y=H[4],E=H[8],F=H[1],q=H[5],R=H[9],V=H[2],A=H[6],G=H[10];if(Math.abs(Y-F)<0.01&&Math.abs(E-V)<0.01&&Math.abs(R-A)<0.01){if(Math.abs(Y+F)<0.1&&Math.abs(E+V)<0.1&&Math.abs(R+A)<0.1&&Math.abs(U+q+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(U+1)/2,z=(q+1)/2,B=(G+1)/2,P=(Y+F)/4,j=(E+V)/4,O=(R+A)/4;if(_>z&&_>B)if(_<0.01)$=0,W=0.707106781,K=0.707106781;else $=Math.sqrt(_),W=P/$,K=j/$;else if(z>B)if(z<0.01)$=0.707106781,W=0,K=0.707106781;else W=Math.sqrt(z),$=P/W,K=O/W;else if(B<0.01)$=0.707106781,W=0.707106781,K=0;else K=Math.sqrt(B),$=j/K,W=O/K;return this.set($,W,K,Q),this}let N=Math.sqrt((A-R)*(A-R)+(E-V)*(E-V)+(F-Y)*(F-Y));if(Math.abs(N)<0.001)N=1;return this.x=(A-R)/N,this.y=(E-V)/N,this.z=(F-Y)/N,this.w=Math.acos((U+q+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this.z=HJ(this.z,J.z,Q.z),this.w=HJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this.z=HJ(this.z,J,Q),this.w=HJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class FW extends G8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new gJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new gJ(0,0,J,Q),this.textures=[];let W=$.count;for(let K=0;K<W;K++)this.textures[K]=new Z9({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,K=this.textures.length;W<K;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new J6(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class y9 extends FW{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class YQ extends Z9{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class OW extends Z9{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class PJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,K,Z,X,H,U,Y,E,F,q,R,V,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,K,Z,X,H,U,Y,E,F,q,R,V,A)}set(J,Q,$,W,K,Z,X,H,U,Y,E,F,q,R,V,A){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=$,G[12]=W,G[1]=K,G[5]=Z,G[9]=X,G[13]=H,G[2]=U,G[6]=Y,G[10]=E,G[14]=F,G[3]=q,G[7]=R,G[11]=V,G[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new PJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/W7.setFromMatrixColumn(J,0).length(),K=1/W7.setFromMatrixColumn(J,1).length(),Z=1/W7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*Z,Q[9]=$[9]*Z,Q[10]=$[10]*Z,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,K=J.z,Z=Math.cos($),X=Math.sin($),H=Math.cos(W),U=Math.sin(W),Y=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let F=Z*Y,q=Z*E,R=X*Y,V=X*E;Q[0]=H*Y,Q[4]=-H*E,Q[8]=U,Q[1]=q+R*U,Q[5]=F-V*U,Q[9]=-X*H,Q[2]=V-F*U,Q[6]=R+q*U,Q[10]=Z*H}else if(J.order==="YXZ"){let F=H*Y,q=H*E,R=U*Y,V=U*E;Q[0]=F+V*X,Q[4]=R*X-q,Q[8]=Z*U,Q[1]=Z*E,Q[5]=Z*Y,Q[9]=-X,Q[2]=q*X-R,Q[6]=V+F*X,Q[10]=Z*H}else if(J.order==="ZXY"){let F=H*Y,q=H*E,R=U*Y,V=U*E;Q[0]=F-V*X,Q[4]=-Z*E,Q[8]=R+q*X,Q[1]=q+R*X,Q[5]=Z*Y,Q[9]=V-F*X,Q[2]=-Z*U,Q[6]=X,Q[10]=Z*H}else if(J.order==="ZYX"){let F=Z*Y,q=Z*E,R=X*Y,V=X*E;Q[0]=H*Y,Q[4]=R*U-q,Q[8]=F*U+V,Q[1]=H*E,Q[5]=V*U+F,Q[9]=q*U-R,Q[2]=-U,Q[6]=X*H,Q[10]=Z*H}else if(J.order==="YZX"){let F=Z*H,q=Z*U,R=X*H,V=X*U;Q[0]=H*Y,Q[4]=V-F*E,Q[8]=R*E+q,Q[1]=E,Q[5]=Z*Y,Q[9]=-X*Y,Q[2]=-U*Y,Q[6]=q*E+R,Q[10]=F-V*E}else if(J.order==="XZY"){let F=Z*H,q=Z*U,R=X*H,V=X*U;Q[0]=H*Y,Q[4]=-E,Q[8]=U*Y,Q[1]=F*E+V,Q[5]=Z*Y,Q[9]=q*E-R,Q[2]=R*E-q,Q[6]=X*Y,Q[10]=V*E+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(lX,J,dX)}lookAt(J,Q,$){let W=this.elements;if(z9.subVectors(J,Q),z9.lengthSq()===0)z9.z=1;if(z9.normalize(),L8.crossVectors($,z9),L8.lengthSq()===0){if(Math.abs($.z)===1)z9.x+=0.0001;else z9.z+=0.0001;z9.normalize(),L8.crossVectors($,z9)}return L8.normalize(),B6.crossVectors(z9,L8),W[0]=L8.x,W[4]=B6.x,W[8]=z9.x,W[1]=L8.y,W[5]=B6.y,W[9]=z9.y,W[2]=L8.z,W[6]=B6.z,W[10]=z9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,K=this.elements,Z=$[0],X=$[4],H=$[8],U=$[12],Y=$[1],E=$[5],F=$[9],q=$[13],R=$[2],V=$[6],A=$[10],G=$[14],N=$[3],_=$[7],z=$[11],B=$[15],P=W[0],j=W[4],O=W[8],k=W[12],S=W[1],c=W[5],f=W[9],d=W[13],t=W[2],w=W[6],a=W[10],K0=W[14],u=W[3],O0=W[7],r=W[11],Y0=W[15];return K[0]=Z*P+X*S+H*t+U*u,K[4]=Z*j+X*c+H*w+U*O0,K[8]=Z*O+X*f+H*a+U*r,K[12]=Z*k+X*d+H*K0+U*Y0,K[1]=Y*P+E*S+F*t+q*u,K[5]=Y*j+E*c+F*w+q*O0,K[9]=Y*O+E*f+F*a+q*r,K[13]=Y*k+E*d+F*K0+q*Y0,K[2]=R*P+V*S+A*t+G*u,K[6]=R*j+V*c+A*w+G*O0,K[10]=R*O+V*f+A*a+G*r,K[14]=R*k+V*d+A*K0+G*Y0,K[3]=N*P+_*S+z*t+B*u,K[7]=N*j+_*c+z*w+B*O0,K[11]=N*O+_*f+z*a+B*r,K[15]=N*k+_*d+z*K0+B*Y0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],K=J[12],Z=J[1],X=J[5],H=J[9],U=J[13],Y=J[2],E=J[6],F=J[10],q=J[14],R=J[3],V=J[7],A=J[11],G=J[15],N=H*q-U*F,_=X*q-U*E,z=X*F-H*E,B=Z*q-U*Y,P=Z*F-H*Y,j=Z*E-X*Y;return Q*(V*N-A*_+G*z)-$*(R*N-A*B+G*P)+W*(R*_-V*B+G*j)-K*(R*z-V*P+A*j)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],K=J[1],Z=J[5],X=J[9],H=J[2],U=J[6],Y=J[10];return Q*(Z*Y-X*U)-$*(K*Y-X*H)+W*(K*U-Z*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],K=J[3],Z=J[4],X=J[5],H=J[6],U=J[7],Y=J[8],E=J[9],F=J[10],q=J[11],R=J[12],V=J[13],A=J[14],G=J[15],N=Q*X-$*Z,_=Q*H-W*Z,z=Q*U-K*Z,B=$*H-W*X,P=$*U-K*X,j=W*U-K*H,O=Y*V-E*R,k=Y*A-F*R,S=Y*G-q*R,c=E*A-F*V,f=E*G-q*V,d=F*G-q*A,t=N*d-_*f+z*c+B*S-P*k+j*O;if(t===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/t;return J[0]=(X*d-H*f+U*c)*w,J[1]=(W*f-$*d-K*c)*w,J[2]=(V*j-A*P+G*B)*w,J[3]=(F*P-E*j-q*B)*w,J[4]=(H*S-Z*d-U*k)*w,J[5]=(Q*d-W*S+K*k)*w,J[6]=(A*z-R*j-G*_)*w,J[7]=(Y*j-F*z+q*_)*w,J[8]=(Z*f-X*S+U*O)*w,J[9]=($*S-Q*f-K*O)*w,J[10]=(R*P-V*z+G*N)*w,J[11]=(E*z-Y*P-q*N)*w,J[12]=(X*k-Z*c-H*O)*w,J[13]=(Q*c-$*k+W*O)*w,J[14]=(V*_-R*B-A*N)*w,J[15]=(Y*B-E*_+F*N)*w,this}scale(J){let Q=this.elements,$=J.x,W=J.y,K=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=K,Q[1]*=$,Q[5]*=W,Q[9]*=K,Q[2]*=$,Q[6]*=W,Q[10]*=K,Q[3]*=$,Q[7]*=W,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),K=1-$,Z=J.x,X=J.y,H=J.z,U=K*Z,Y=K*X;return this.set(U*Z+$,U*X-W*H,U*H+W*X,0,U*X+W*H,Y*X+$,Y*H-W*Z,0,U*H-W*X,Y*H+W*Z,K*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,K,Z){return this.set(1,$,K,0,J,1,Z,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,K=Q._x,Z=Q._y,X=Q._z,H=Q._w,U=K+K,Y=Z+Z,E=X+X,F=K*U,q=K*Y,R=K*E,V=Z*Y,A=Z*E,G=X*E,N=H*U,_=H*Y,z=H*E,B=$.x,P=$.y,j=$.z;return W[0]=(1-(V+G))*B,W[1]=(q+z)*B,W[2]=(R-_)*B,W[3]=0,W[4]=(q-z)*P,W[5]=(1-(F+G))*P,W[6]=(A+N)*P,W[7]=0,W[8]=(R+_)*j,W[9]=(A-N)*j,W[10]=(1-(F+V))*j,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let Z=W7.set(W[0],W[1],W[2]).length(),X=W7.set(W[4],W[5],W[6]).length(),H=W7.set(W[8],W[9],W[10]).length();if(K<0)Z=-Z;p9.copy(this);let U=1/Z,Y=1/X,E=1/H;return p9.elements[0]*=U,p9.elements[1]*=U,p9.elements[2]*=U,p9.elements[4]*=Y,p9.elements[5]*=Y,p9.elements[6]*=Y,p9.elements[8]*=E,p9.elements[9]*=E,p9.elements[10]*=E,Q.setFromRotationMatrix(p9),$.x=Z,$.y=X,$.z=H,this}makePerspective(J,Q,$,W,K,Z,X=2000,H=!1){let U=this.elements,Y=2*K/(Q-J),E=2*K/($-W),F=(Q+J)/(Q-J),q=($+W)/($-W),R,V;if(H)R=K/(Z-K),V=Z*K/(Z-K);else if(X===2000)R=-(Z+K)/(Z-K),V=-2*Z*K/(Z-K);else if(X===2001)R=-Z/(Z-K),V=-Z*K/(Z-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=Y,U[4]=0,U[8]=F,U[12]=0,U[1]=0,U[5]=E,U[9]=q,U[13]=0,U[2]=0,U[6]=0,U[10]=R,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,W,K,Z,X=2000,H=!1){let U=this.elements,Y=2/(Q-J),E=2/($-W),F=-(Q+J)/(Q-J),q=-($+W)/($-W),R,V;if(H)R=1/(Z-K),V=Z/(Z-K);else if(X===2000)R=-2/(Z-K),V=-(Z+K)/(Z-K);else if(X===2001)R=-1/(Z-K),V=-K/(Z-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=Y,U[4]=0,U[8]=0,U[12]=F,U[1]=0,U[5]=E,U[9]=0,U[13]=q,U[2]=0,U[6]=0,U[10]=R,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var W7=new b,p9=new PJ,lX=new b(0,0,0),dX=new b(1,1,1),L8=new b,B6=new b,z9=new b,KK=new PJ,ZK=new E8;class U8{constructor(J=0,Q=0,$=0,W=U8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,K=W[0],Z=W[4],X=W[8],H=W[1],U=W[5],Y=W[9],E=W[2],F=W[6],q=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(HJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-Y,q),this._z=Math.atan2(-Z,K);else this._x=Math.atan2(F,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-HJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(X,q),this._z=Math.atan2(H,U);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(HJ(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-E,q),this._z=Math.atan2(-Z,U);else this._y=0,this._z=Math.atan2(H,K);break;case"ZYX":if(this._y=Math.asin(-HJ(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(F,q),this._z=Math.atan2(H,K);else this._x=0,this._z=Math.atan2(-Z,U);break;case"YZX":if(this._z=Math.asin(HJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-Y,U),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(X,q);break;case"XZY":if(this._z=Math.asin(-HJ(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(F,U),this._y=Math.atan2(X,K);else this._x=Math.atan2(-Y,q),this._y=0;break;default:n0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return KK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(KK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return ZK.setFromEuler(this),this.setFromQuaternion(ZK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}U8.DEFAULT_ORDER="XYZ";class HQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var uX=0,XK=new b,K7=new E8,W8=new PJ,_6=new b,h7=new b,cX=new b,nX=new E8,YK=new b(1,0,0),HK=new b(0,1,0),UK=new b(0,0,1),NK={type:"added"},sX={type:"removed"},Z7={type:"childadded",child:null},iQ={type:"childremoved",child:null};class aJ extends G8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:uX++}),this.uuid=s8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=aJ.DEFAULT_UP.clone();let J=new b,Q=new U8,$=new E8,W=new b(1,1,1);function K(){$.setFromEuler(Q,!1)}function Z(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(Z),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new PJ},normalMatrix:{value:new r0}}),this.matrix=new PJ,this.matrixWorld=new PJ,this.matrixAutoUpdate=aJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=aJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new HQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return K7.setFromAxisAngle(J,Q),this.quaternion.multiply(K7),this}rotateOnWorldAxis(J,Q){return K7.setFromAxisAngle(J,Q),this.quaternion.premultiply(K7),this}rotateX(J){return this.rotateOnAxis(YK,J)}rotateY(J){return this.rotateOnAxis(HK,J)}rotateZ(J){return this.rotateOnAxis(UK,J)}translateOnAxis(J,Q){return XK.copy(J).applyQuaternion(this.quaternion),this.position.add(XK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(YK,J)}translateY(J){return this.translateOnAxis(HK,J)}translateZ(J){return this.translateOnAxis(UK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(W8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)_6.copy(J);else _6.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),h7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)W8.lookAt(h7,_6,this.up);else W8.lookAt(_6,h7,this.up);if(this.quaternion.setFromRotationMatrix(W8),W)W8.extractRotation(W.matrixWorld),K7.setFromRotationMatrix(W8),this.quaternion.premultiply(K7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return i0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(NK),Z7.child=J,this.dispatchEvent(Z7),Z7.child=null;else i0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(sX),iQ.child=J,this.dispatchEvent(iQ),iQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),W8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),W8.multiply(J.parent.matrixWorld);return J.applyMatrix4(W8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(NK),Z7.child=J,this.dispatchEvent(Z7),Z7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let Z=this.children[$].getObjectByProperty(J,Q);if(Z!==void 0)return Z}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let K=0,Z=W.length;K<Z;K++)W[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h7,J,cX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h7,nX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*W,K[13]+=$-K[1]*Q-K[5]*$-K[9]*W,K[14]+=W-K[2]*Q-K[6]*$-K[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let Z=0,X=K.length;Z<X;Z++)K[Z].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((X)=>({...X})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function K(X,H){if(X[H.uuid]===void 0)X[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let H=X.shapes;if(Array.isArray(H))for(let U=0,Y=H.length;U<Y;U++){let E=H[U];K(J.shapes,E)}else K(J.shapes,H)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let H=0,U=this.material.length;H<U;H++)X.push(K(J.materials,this.material[H]));W.material=X}else W.material=K(J.materials,this.material);if(this.children.length>0){W.children=[];for(let X=0;X<this.children.length;X++)W.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let X=0;X<this.animations.length;X++){let H=this.animations[X];W.animations.push(K(J.animations,H))}}if(Q){let X=Z(J.geometries),H=Z(J.materials),U=Z(J.textures),Y=Z(J.images),E=Z(J.shapes),F=Z(J.skeletons),q=Z(J.animations),R=Z(J.nodes);if(X.length>0)$.geometries=X;if(H.length>0)$.materials=H;if(U.length>0)$.textures=U;if(Y.length>0)$.images=Y;if(E.length>0)$.shapes=E;if(F.length>0)$.skeletons=F;if(q.length>0)$.animations=q;if(R.length>0)$.nodes=R}return $.object=W,$;function Z(X){let H=[];for(let U in X){let Y=X[U];delete Y.metadata,H.push(Y)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}aJ.DEFAULT_UP=new b(0,1,0);aJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;aJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _J extends aJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var iX={type:"move"};class Q6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,K=null,Z=null,X=this._targetRay,H=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){Z=!0;for(let V of J.hand.values()){let A=Q.getJointPose(V,$),G=this._getHandJoint(U,V);if(A!==null)G.matrix.fromArray(A.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=A.radius;G.visible=A!==null}let Y=U.joints["index-finger-tip"],E=U.joints["thumb-tip"],F=Y.position.distanceTo(E.position),q=0.02,R=0.005;if(U.inputState.pinching&&F>q+R)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&F<=q-R)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;if(H.eventsEnabled)H.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&K!==null)W=K;if(W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(iX)}}}if(X!==null)X.visible=W!==null;if(H!==null)H.visible=K!==null;if(U!==null)U.visible=Z!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new _J;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var TZ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},k8={h:0,s:0,l:0},z6={h:0,s:0,l:0};function oQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class t0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,YJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=YJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,YJ.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=YJ.workingColorSpace){if(J=xX(J,1),Q=HJ(Q,0,1),$=HJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,Z=2*$-K;this.r=oQ(Z,K,J+0.3333333333333333),this.g=oQ(Z,K,J),this.b=oQ(Z,K,J-0.3333333333333333)}return YJ.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)n0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,Z=W[1],X=W[2];switch(Z){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:n0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=W[1],Z=K.length;if(Z===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(Z===6)return this.setHex(parseInt(K,16),Q);else n0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=TZ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else n0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=H8(J.r),this.g=H8(J.g),this.b=H8(J.b),this}copyLinearToSRGB(J){return this.r=M7(J.r),this.g=M7(J.g),this.b=M7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return YJ.workingToColorSpace(N9.copy(this),J),Math.round(HJ(N9.r*255,0,255))*65536+Math.round(HJ(N9.g*255,0,255))*256+Math.round(HJ(N9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=YJ.workingColorSpace){YJ.workingToColorSpace(N9.copy(this),Q);let{r:$,g:W,b:K}=N9,Z=Math.max($,W,K),X=Math.min($,W,K),H,U,Y=(X+Z)/2;if(X===Z)H=0,U=0;else{let E=Z-X;switch(U=Y<=0.5?E/(Z+X):E/(2-Z-X),Z){case $:H=(W-K)/E+(W<K?6:0);break;case W:H=(K-$)/E+2;break;case K:H=($-W)/E+4;break}H/=6}return J.h=H,J.s=U,J.l=Y,J}getRGB(J,Q=YJ.workingColorSpace){return YJ.workingToColorSpace(N9.copy(this),Q),J.r=N9.r,J.g=N9.g,J.b=N9.b,J}getStyle(J="srgb"){YJ.workingToColorSpace(N9.copy(this),J);let{r:Q,g:$,b:W}=N9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(k8),this.setHSL(k8.h+J,k8.s+Q,k8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(k8),J.getHSL(z6);let $=dQ(k8.h,z6.h,Q),W=dQ(k8.s,z6.s,Q),K=dQ(k8.l,z6.l,Q);return this.setHSL($,W,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*W,this.g=K[1]*Q+K[4]*$+K[7]*W,this.b=K[2]*Q+K[5]*$+K[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var N9=new t0;t0.NAMES=TZ;class $6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new t0(J),this.density=Q}clone(){return new $6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class UQ extends aJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new U8,this.environmentIntensity=1,this.environmentRotation=new U8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var m9=new b,K8=new b,aQ=new b,Z8=new b,X7=new b,Y7=new b,qK=new b,rQ=new b,tQ=new b,eQ=new b,J$=new gJ,Q$=new gJ,$$=new gJ;class P9{constructor(J=new b,Q=new b,$=new b){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),m9.subVectors(J,Q),W.cross(m9);let K=W.lengthSq();if(K>0)return W.multiplyScalar(1/Math.sqrt(K));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,K){m9.subVectors(W,Q),K8.subVectors($,Q),aQ.subVectors(J,Q);let Z=m9.dot(m9),X=m9.dot(K8),H=m9.dot(aQ),U=K8.dot(K8),Y=K8.dot(aQ),E=Z*U-X*X;if(E===0)return K.set(0,0,0),null;let F=1/E,q=(U*H-X*Y)*F,R=(Z*Y-X*H)*F;return K.set(1-q-R,R,q)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,Z8)===null)return!1;return Z8.x>=0&&Z8.y>=0&&Z8.x+Z8.y<=1}static getInterpolation(J,Q,$,W,K,Z,X,H){if(this.getBarycoord(J,Q,$,W,Z8)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(K,Z8.x),H.addScaledVector(Z,Z8.y),H.addScaledVector(X,Z8.z),H}static getInterpolatedAttribute(J,Q,$,W,K,Z){return J$.setScalar(0),Q$.setScalar(0),$$.setScalar(0),J$.fromBufferAttribute(J,Q),Q$.fromBufferAttribute(J,$),$$.fromBufferAttribute(J,W),Z.setScalar(0),Z.addScaledVector(J$,K.x),Z.addScaledVector(Q$,K.y),Z.addScaledVector($$,K.z),Z}static isFrontFacing(J,Q,$,W){return m9.subVectors($,Q),K8.subVectors(J,Q),m9.cross(K8).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return m9.subVectors(this.c,this.b),K8.subVectors(this.a,this.b),m9.cross(K8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return P9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return P9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,K){return P9.getInterpolation(J,this.a,this.b,this.c,Q,$,W,K)}containsPoint(J){return P9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return P9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,K=this.c,Z,X;X7.subVectors(W,$),Y7.subVectors(K,$),rQ.subVectors(J,$);let H=X7.dot(rQ),U=Y7.dot(rQ);if(H<=0&&U<=0)return Q.copy($);tQ.subVectors(J,W);let Y=X7.dot(tQ),E=Y7.dot(tQ);if(Y>=0&&E<=Y)return Q.copy(W);let F=H*E-Y*U;if(F<=0&&H>=0&&Y<=0&&H-Y>0)return Z=H/(H-Y),Q.copy($).addScaledVector(X7,Z);eQ.subVectors(J,K);let q=X7.dot(eQ),R=Y7.dot(eQ);if(R>=0&&q<=R)return Q.copy(K);let V=q*U-H*R;if(V<=0&&U>=0&&R<=0)return X=U/(U-R),Q.copy($).addScaledVector(Y7,X);let A=Y*R-q*E;if(A<=0&&E-Y>=0&&q-R>=0)return qK.subVectors(K,W),X=(E-Y)/(E-Y+(q-R)),Q.copy(W).addScaledVector(qK,X);let G=1/(A+V+F);return Z=V*G,X=F*G,Q.copy($).addScaledVector(X7,Z).addScaledVector(Y7,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class i8{constructor(J=new b(1/0,1/0,1/0),Q=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(l9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(l9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=l9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let Z=0,X=K.count;Z<X;Z++){if(J.isMesh===!0)J.getVertexPosition(Z,l9);else l9.fromBufferAttribute(K,Z);l9.applyMatrix4(J.matrixWorld),this.expandByPoint(l9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();C6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();C6.copy($.boundingBox)}C6.applyMatrix4(J.matrixWorld),this.union(C6)}}let W=J.children;for(let K=0,Z=W.length;K<Z;K++)this.expandByObject(W[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,l9),l9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(b7),P6.subVectors(this.max,b7),H7.subVectors(J.a,b7),U7.subVectors(J.b,b7),N7.subVectors(J.c,b7),I8.subVectors(U7,H7),A8.subVectors(N7,U7),b8.subVectors(H7,N7);let Q=[0,-I8.z,I8.y,0,-A8.z,A8.y,0,-b8.z,b8.y,I8.z,0,-I8.x,A8.z,0,-A8.x,b8.z,0,-b8.x,-I8.y,I8.x,0,-A8.y,A8.x,0,-b8.y,b8.x,0];if(!W$(Q,H7,U7,N7,P6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!W$(Q,H7,U7,N7,P6))return!1;return w6.crossVectors(I8,A8),Q=[w6.x,w6.y,w6.z],W$(Q,H7,U7,N7,P6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,l9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(l9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return X8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),X8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),X8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),X8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),X8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),X8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),X8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),X8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(X8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var X8=[new b,new b,new b,new b,new b,new b,new b,new b],l9=new b,C6=new i8,H7=new b,U7=new b,N7=new b,I8=new b,A8=new b,b8=new b,b7=new b,P6=new b,w6=new b,x8=new b;function W$(J,Q,$,W,K){for(let Z=0,X=J.length-3;Z<=X;Z+=3){x8.fromArray(J,Z);let H=K.x*Math.abs(x8.x)+K.y*Math.abs(x8.y)+K.z*Math.abs(x8.z),U=Q.dot(x8),Y=$.dot(x8),E=W.dot(x8);if(Math.max(-Math.max(U,Y,E),Math.min(U,Y,E))>H)return!1}return!0}var oJ=new b,T6=new x0,oX=0;class w9 extends G8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?XQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,K=this.itemSize;W<K;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)T6.fromBufferAttribute(this,Q),T6.applyMatrix3(J),this.setXY(Q,T6.x,T6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyMatrix3(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyMatrix4(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyNormalMatrix(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)oJ.fromBufferAttribute(this,Q),oJ.transformDirection(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):PZ(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):wZ(J,this.array)}}class NQ extends w9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class qQ extends w9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class qJ extends w9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var aX=new i8,x7=new b,K$=new b;class z7{constructor(J=new b,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else aX.setFromPoints(J).getCenter($);let W=0;for(let K=0,Z=J.length;K<Z;K++)W=Math.max(W,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;x7.subVectors(J,this.center);let Q=x7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(x7,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else K$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(x7.copy(J.center).add(K$)),this.expandByPoint(x7.copy(J.center).sub(K$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var rX=0,v9=new PJ,Z$=new aJ,q7=new b,C9=new i8,g7=new i8,K9=new b;class rJ extends G8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rX++}),this.uuid=s8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((hX(J))?qQ:NQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new r0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return v9.makeRotationFromQuaternion(J),this.applyMatrix4(v9),this}rotateX(J){return v9.makeRotationX(J),this.applyMatrix4(v9),this}rotateY(J){return v9.makeRotationY(J),this.applyMatrix4(v9),this}rotateZ(J){return v9.makeRotationZ(J),this.applyMatrix4(v9),this}translate(J,Q,$){return v9.makeTranslation(J,Q,$),this.applyMatrix4(v9),this}scale(J,Q,$){return v9.makeScale(J,Q,$),this.applyMatrix4(v9),this}lookAt(J){return Z$.lookAt(J),Z$.updateMatrix(),this.applyMatrix4(Z$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q7).negate(),this.translate(q7.x,q7.y,q7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,K=J.length;W<K;W++){let Z=J[W];$.push(Z.x,Z.y,Z.z||0)}this.setAttribute("position",new qJ($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let K=J[W];Q.setXYZ(W,K.x,K.y,K.z||0)}if(J.length>Q.count)n0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new i8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let K=Q[$];if(C9.setFromBufferAttribute(K),this.morphTargetsRelative)K9.addVectors(this.boundingBox.min,C9.min),this.boundingBox.expandByPoint(K9),K9.addVectors(this.boundingBox.max,C9.max),this.boundingBox.expandByPoint(K9);else this.boundingBox.expandByPoint(C9.min),this.boundingBox.expandByPoint(C9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))i0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new z7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(J){let $=this.boundingSphere.center;if(C9.setFromBufferAttribute(J),Q)for(let K=0,Z=Q.length;K<Z;K++){let X=Q[K];if(g7.setFromBufferAttribute(X),this.morphTargetsRelative)K9.addVectors(C9.min,g7.min),C9.expandByPoint(K9),K9.addVectors(C9.max,g7.max),C9.expandByPoint(K9);else C9.expandByPoint(g7.min),C9.expandByPoint(g7.max)}C9.getCenter($);let W=0;for(let K=0,Z=J.count;K<Z;K++)K9.fromBufferAttribute(J,K),W=Math.max(W,$.distanceToSquared(K9));if(Q)for(let K=0,Z=Q.length;K<Z;K++){let X=Q[K],H=this.morphTargetsRelative;for(let U=0,Y=X.count;U<Y;U++){if(K9.fromBufferAttribute(X,U),H)q7.fromBufferAttribute(J,U),K9.add(q7);W=Math.max(W,$.distanceToSquared(K9))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))i0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){i0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:K}=Q,Z=this.getAttribute("tangent");if(Z===void 0||Z.count!==$.count)Z=new w9(new Float32Array(4*$.count),4),this.setAttribute("tangent",Z);let X=[],H=[],U=new Uint8Array($.count);for(let k=0;k<$.count;k++)X[k]=new b,H[k]=new b;let Y=new b,E=new b,F=new b,q=new x0,R=new x0,V=new x0,A=new b,G=new b;function N(k,S,c){U[k]=U[S]=U[c]=1,Y.fromBufferAttribute($,k),E.fromBufferAttribute($,S),F.fromBufferAttribute($,c),q.fromBufferAttribute(K,k),R.fromBufferAttribute(K,S),V.fromBufferAttribute(K,c),E.sub(Y),F.sub(Y),R.sub(q),V.sub(q);let f=1/(R.x*V.y-V.x*R.y);if(!isFinite(f))return;A.copy(E).multiplyScalar(V.y).addScaledVector(F,-R.y).multiplyScalar(f),G.copy(F).multiplyScalar(R.x).addScaledVector(E,-V.x).multiplyScalar(f),X[k].add(A),X[S].add(A),X[c].add(A),H[k].add(G),H[S].add(G),H[c].add(G)}let _=this.groups;if(_.length===0)_=[{start:0,count:J.count}];for(let k=0,S=_.length;k<S;++k){let c=_[k],f=c.start,d=c.count;for(let t=f,w=f+d;t<w;t+=3)N(J.getX(t+0),J.getX(t+1),J.getX(t+2))}let z=new b,B=new b,P=new b,j=new b;function O(k){P.fromBufferAttribute(W,k),j.copy(P);let S=X[k];z.copy(S),z.sub(P.multiplyScalar(P.dot(S))).normalize(),B.crossVectors(j,S);let f=B.dot(H[k])<0?-1:1;Z.setXYZW(k,z.x,z.y,z.z,f)}for(let k=0,S=$.count;k<S;++k)if(U[k])O(k);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new w9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,q=$.count;F<q;F++)$.setXYZ(F,0,0,0);let W=new b,K=new b,Z=new b,X=new b,H=new b,U=new b,Y=new b,E=new b;if(J)for(let F=0,q=J.count;F<q;F+=3){let R=J.getX(F+0),V=J.getX(F+1),A=J.getX(F+2);W.fromBufferAttribute(Q,R),K.fromBufferAttribute(Q,V),Z.fromBufferAttribute(Q,A),Y.subVectors(Z,K),E.subVectors(W,K),Y.cross(E),X.fromBufferAttribute($,R),H.fromBufferAttribute($,V),U.fromBufferAttribute($,A),X.add(Y),H.add(Y),U.add(Y),$.setXYZ(R,X.x,X.y,X.z),$.setXYZ(V,H.x,H.y,H.z),$.setXYZ(A,U.x,U.y,U.z)}else for(let F=0,q=Q.count;F<q;F+=3)W.fromBufferAttribute(Q,F+0),K.fromBufferAttribute(Q,F+1),Z.fromBufferAttribute(Q,F+2),Y.subVectors(Z,K),E.subVectors(W,K),Y.cross(E),$.setXYZ(F+0,Y.x,Y.y,Y.z),$.setXYZ(F+1,Y.x,Y.y,Y.z),$.setXYZ(F+2,Y.x,Y.y,Y.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)K9.fromBufferAttribute(J,Q),K9.normalize(),J.setXYZ(Q,K9.x,K9.y,K9.z)}toNonIndexed(){function J(X,H){let{array:U,itemSize:Y,normalized:E}=X,F=new U.constructor(H.length*Y),q=0,R=0;for(let V=0,A=H.length;V<A;V++){if(X.isInterleavedBufferAttribute)q=H[V]*X.data.stride+X.offset;else q=H[V]*Y;for(let G=0;G<Y;G++)F[R++]=U[q++]}return new w9(F,Y,E)}if(this.index===null)return n0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new rJ,$=this.index.array,W=this.attributes;for(let X in W){let H=W[X],U=J(H,$);Q.setAttribute(X,U)}let K=this.morphAttributes;for(let X in K){let H=[],U=K[X];for(let Y=0,E=U.length;Y<E;Y++){let F=U[Y],q=J(F,$);H.push(q)}Q.morphAttributes[X]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;for(let X=0,H=Z.length;X<H;X++){let U=Z[X];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let H=this.parameters;for(let U in H)if(H[U]!==void 0)J[U]=H[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let U=$[H];J.data.attributes[H]=U.toJSON(J.data)}let W={},K=!1;for(let H in this.morphAttributes){let U=this.morphAttributes[H],Y=[];for(let E=0,F=U.length;E<F;E++){let q=U[E];Y.push(q.toJSON(J.data))}if(Y.length>0)W[H]=Y,K=!0}if(K)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;if(Z.length>0)J.data.groups=JSON.parse(JSON.stringify(Z));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let U in W){let Y=W[U];this.setAttribute(U,Y.clone(Q))}let K=J.morphAttributes;for(let U in K){let Y=[],E=K[U];for(let F=0,q=E.length;F<q;F++)Y.push(E[F].clone(Q));this.morphAttributes[U]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let Z=J.groups;for(let U=0,Y=Z.length;U<Y;U++){let E=Z[U];this.addGroup(E.start,E.count,E.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class RW{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=s8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,K=this.stride;W<K;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function GK(J){if(J.buffer._uuid===void 0)J.buffer._uuid=s8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var D9=new b;class n7{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?XQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.applyMatrix4(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.applyNormalMatrix(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.transformDirection(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=K,this}clone(J){if(J===void 0){c7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[W+K])}return new w9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new n7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){c7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[W+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):PZ(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):wZ(J,this.data.array)}}var X$=new b,tX=new b,eX=new r0;class a9{constructor(J=new b(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=X$.subVectors($,Q).cross(tX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(X$),K=this.normal.dot(W);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(Z<0||Z>1))return null;return Q.copy(J.start).addScaledVector(W,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||eX.getNormalMatrix(J),W=this.coplanarPoint(X$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var JY=0;class F8 extends G8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:JY++}),this.uuid=s8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new t0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){n0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){n0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(K){let Z=[];for(let X in K){let H=K[X];delete H.metadata,Z.push(H)}return Z}if(Q){let K=W(J.textures),Z=W(J.images);if(K.length>0)$.textures=K;if(Z.length>0)$.images=Z}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new t0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new a9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new x0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new x0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=new Array(W);for(let K=0;K!==W;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class W6 extends F8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new t0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var G7,p7=new b,E7=new b,F7=new b,O7=new x0,m7=new x0,SZ=new PJ,S6=new b,l7=new b,j6=new b,EK=new x0,Y$=new x0,FK=new x0;class GQ extends aJ{constructor(J=new W6){super();if(this.isSprite=!0,this.type="Sprite",G7===void 0){G7=new rJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new RW(Q,5);G7.setIndex([0,1,2,0,2,3]),G7.setAttribute("position",new n7($,3,0,!1)),G7.setAttribute("uv",new n7($,2,3,!1))}this.geometry=G7,this.material=J,this.center=new x0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)i0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(E7.setFromMatrixScale(this.matrixWorld),SZ.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),F7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)E7.multiplyScalar(-F7.z);let $=this.material.rotation,W,K;if($!==0)K=Math.cos($),W=Math.sin($);let Z=this.center;v6(S6.set(-0.5,-0.5,0),F7,Z,E7,W,K),v6(l7.set(0.5,-0.5,0),F7,Z,E7,W,K),v6(j6.set(0.5,0.5,0),F7,Z,E7,W,K),EK.set(0,0),Y$.set(1,0),FK.set(1,1);let X=J.ray.intersectTriangle(S6,l7,j6,!1,p7);if(X===null){if(v6(l7.set(-0.5,0.5,0),F7,Z,E7,W,K),Y$.set(0,1),X=J.ray.intersectTriangle(S6,j6,l7,!1,p7),X===null)return}let H=J.ray.origin.distanceTo(p7);if(H<J.near||H>J.far)return;Q.push({distance:H,point:p7.clone(),uv:P9.getInterpolation(p7,S6,l7,j6,EK,Y$,FK,new x0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function v6(J,Q,$,W,K,Z){if(O7.subVectors(J,$).addScalar(0.5).multiply(W),K!==void 0)m7.x=Z*O7.x-K*O7.y,m7.y=K*O7.x+Z*O7.y;else m7.copy(O7);J.copy(Q),J.x+=m7.x,J.y+=m7.y,J.applyMatrix4(SZ)}var Y8=new b,H$=new b,f6=new b,y6=new b;class EQ{constructor(J=new b,Q=new b(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,Y8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=Y8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return Y8.copy(this.origin).addScaledVector(this.direction,Q),Y8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){H$.copy(J).add(Q).multiplyScalar(0.5),f6.copy(Q).sub(J).normalize(),y6.copy(this.origin).sub(H$);let K=J.distanceTo(Q)*0.5,Z=-this.direction.dot(f6),X=y6.dot(this.direction),H=-y6.dot(f6),U=y6.lengthSq(),Y=Math.abs(1-Z*Z),E,F,q,R;if(Y>0)if(E=Z*H-X,F=Z*X-H,R=K*Y,E>=0)if(F>=-R)if(F<=R){let V=1/Y;E*=V,F*=V,q=E*(E+Z*F+2*X)+F*(Z*E+F+2*H)+U}else F=K,E=Math.max(0,-(Z*F+X)),q=-E*E+F*(F+2*H)+U;else F=-K,E=Math.max(0,-(Z*F+X)),q=-E*E+F*(F+2*H)+U;else if(F<=-R)E=Math.max(0,-(-Z*K+X)),F=E>0?-K:Math.min(Math.max(-K,-H),K),q=-E*E+F*(F+2*H)+U;else if(F<=R)E=0,F=Math.min(Math.max(-K,-H),K),q=F*(F+2*H)+U;else E=Math.max(0,-(Z*K+X)),F=E>0?K:Math.min(Math.max(-K,-H),K),q=-E*E+F*(F+2*H)+U;else F=Z>0?-K:K,E=Math.max(0,-(Z*F+X)),q=-E*E+F*(F+2*H)+U;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(W)W.copy(H$).addScaledVector(f6,F);return q}intersectSphere(J,Q){if(J.radius<0)return null;Y8.subVectors(J.center,this.origin);let $=Y8.dot(this.direction),W=Y8.dot(Y8)-$*$,K=J.radius*J.radius;if(W>K)return null;let Z=Math.sqrt(K-W),X=$-Z,H=$+Z;if(H<0)return null;if(X<0)return this.at(H,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,K,Z,X,H,U=1/this.direction.x,Y=1/this.direction.y,E=1/this.direction.z,F=this.origin;if(U>=0)$=(J.min.x-F.x)*U,W=(J.max.x-F.x)*U;else $=(J.max.x-F.x)*U,W=(J.min.x-F.x)*U;if(Y>=0)K=(J.min.y-F.y)*Y,Z=(J.max.y-F.y)*Y;else K=(J.max.y-F.y)*Y,Z=(J.min.y-F.y)*Y;if($>Z||K>W)return null;if(K>$||isNaN($))$=K;if(Z<W||isNaN(W))W=Z;if(E>=0)X=(J.min.z-F.z)*E,H=(J.max.z-F.z)*E;else X=(J.max.z-F.z)*E,H=(J.min.z-F.z)*E;if($>H||X>W)return null;if(X>$||$!==$)$=X;if(H<W||W!==W)W=H;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,Y8)!==null}intersectTriangle(J,Q,$,W,K){let Z=this.origin,X=this.direction,H=X.x,U=X.y,Y=X.z,E=J.x-Z.x,F=J.y-Z.y,q=J.z-Z.z,R=Q.x-Z.x,V=Q.y-Z.y,A=Q.z-Z.z,G=$.x-Z.x,N=$.y-Z.y,_=$.z-Z.z,z=Math.abs(H),B=Math.abs(U),P=Math.abs(Y),j,O,k,S,c,f,d,t,w,a,K0,u;if(z>=B&&z>=P)if(k=H,f=E,w=R,u=G,H>=0)j=U,O=Y,S=F,c=q,d=V,t=A,a=N,K0=_;else j=Y,O=U,S=q,c=F,d=A,t=V,a=_,K0=N;else if(B>=P)if(k=U,f=F,w=V,u=N,U>=0)j=Y,O=H,S=q,c=E,d=A,t=R,a=_,K0=G;else j=H,O=Y,S=E,c=q,d=R,t=A,a=G,K0=_;else if(k=Y,f=q,w=A,u=_,Y>=0)j=H,O=U,S=E,c=F,d=R,t=V,a=G,K0=N;else j=U,O=H,S=F,c=E,d=V,t=R,a=N,K0=G;if(k===0)return null;let O0=j/k,r=O/k,Y0=1/k,F0=S-O0*f,v0=c-r*f,$0=d-O0*w,G0=t-r*w,C0=a-O0*u,g0=K0-r*u,m0=C0*G0-g0*$0,S0=F0*g0-v0*C0,EJ=$0*v0-G0*F0;if(W){if(m0<0||S0<0||EJ<0)return null}else if((m0<0||S0<0||EJ<0)&&(m0>0||S0>0||EJ>0))return null;let JJ=m0+S0+EJ;if(JJ===0)return null;let o0=Y0*(m0*f+S0*w+EJ*u);if(JJ>0?o0<0:o0>0)return null;return this.at(o0/JJ,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yJ extends F8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new t0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new U8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var OK=new PJ,g8=new EQ,h6=new z7,RK=new b,b6=new b,x6=new b,g6=new b,U$=new b,p6=new b,DK=new b,m6=new b;class H0 extends aJ{constructor(J=new rJ,Q=new yJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Z=W.length;K<Z;K++){let X=W[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,K=$.morphAttributes.position,Z=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let X=this.morphTargetInfluences;if(K&&X){p6.set(0,0,0);for(let H=0,U=K.length;H<U;H++){let Y=X[H],E=K[H];if(Y===0)continue;if(U$.fromBufferAttribute(E,J),Z)p6.addScaledVector(U$,Y);else p6.addScaledVector(U$.sub(Q),Y)}Q.add(p6)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,K=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(h6.copy($.boundingSphere),h6.applyMatrix4(K),g8.copy(J.ray).recast(J.near),h6.containsPoint(g8.origin)===!1){if(g8.intersectSphere(h6,RK)===null)return;if(g8.origin.distanceToSquared(RK)>(J.far-J.near)**2)return}if(OK.copy(K).invert(),g8.copy(J.ray).applyMatrix4(OK),$.boundingBox!==null){if(g8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,g8)}_computeIntersections(J,Q,$){let W,K=this.geometry,Z=this.material,X=K.index,H=K.attributes.position,U=K.attributes.uv,Y=K.attributes.uv1,E=K.attributes.normal,F=K.groups,q=K.drawRange;if(X!==null)if(Array.isArray(Z))for(let R=0,V=F.length;R<V;R++){let A=F[R],G=Z[A.materialIndex],N=Math.max(A.start,q.start),_=Math.min(X.count,Math.min(A.start+A.count,q.start+q.count));for(let z=N,B=_;z<B;z+=3){let P=X.getX(z),j=X.getX(z+1),O=X.getX(z+2);if(W=l6(this,G,J,$,U,Y,E,P,j,O),W)W.faceIndex=Math.floor(z/3),W.face.materialIndex=A.materialIndex,Q.push(W)}}else{let R=Math.max(0,q.start),V=Math.min(X.count,q.start+q.count);for(let A=R,G=V;A<G;A+=3){let N=X.getX(A),_=X.getX(A+1),z=X.getX(A+2);if(W=l6(this,Z,J,$,U,Y,E,N,_,z),W)W.faceIndex=Math.floor(A/3),Q.push(W)}}else if(H!==void 0)if(Array.isArray(Z))for(let R=0,V=F.length;R<V;R++){let A=F[R],G=Z[A.materialIndex],N=Math.max(A.start,q.start),_=Math.min(H.count,Math.min(A.start+A.count,q.start+q.count));for(let z=N,B=_;z<B;z+=3){let P=z,j=z+1,O=z+2;if(W=l6(this,G,J,$,U,Y,E,P,j,O),W)W.faceIndex=Math.floor(z/3),W.face.materialIndex=A.materialIndex,Q.push(W)}}else{let R=Math.max(0,q.start),V=Math.min(H.count,q.start+q.count);for(let A=R,G=V;A<G;A+=3){let N=A,_=A+1,z=A+2;if(W=l6(this,Z,J,$,U,Y,E,N,_,z),W)W.faceIndex=Math.floor(A/3),Q.push(W)}}}}function QY(J,Q,$,W,K,Z,X,H){let U;if(Q.side===1)U=W.intersectTriangle(X,Z,K,!0,H);else U=W.intersectTriangle(K,Z,X,Q.side===0,H);if(U===null)return null;m6.copy(H),m6.applyMatrix4(J.matrixWorld);let Y=$.ray.origin.distanceTo(m6);if(Y<$.near||Y>$.far)return null;return{distance:Y,point:m6.clone(),object:J}}function l6(J,Q,$,W,K,Z,X,H,U,Y){J.getVertexPosition(H,b6),J.getVertexPosition(U,x6),J.getVertexPosition(Y,g6);let E=QY(J,Q,$,W,b6,x6,g6,DK);if(E){let F=new b;if(P9.getBarycoord(DK,b6,x6,g6,F),K)E.uv=P9.getInterpolatedAttribute(K,H,U,Y,F,new x0);if(Z)E.uv1=P9.getInterpolatedAttribute(Z,H,U,Y,F,new x0);if(X){if(E.normal=P9.getInterpolatedAttribute(X,H,U,Y,F,new b),E.normal.dot(W.direction)>0)E.normal.multiplyScalar(-1)}let q={a:H,b:U,c:Y,normal:new b,materialIndex:0};P9.getNormal(b6,x6,g6,q.normal),E.face=q,E.barycoord=F}return E}class DW extends Z9{constructor(J=null,Q=1,$=1,W,K,Z,X,H,U=1003,Y=1003,E,F){super(null,Z,X,H,U,Y,W,K,E,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var p8=new z7,$Y=new x0(0.5,0.5),d6=new b;class m8{constructor(J=new a9,Q=new a9,$=new a9,W=new a9,K=new a9,Z=new a9){this.planes=[J,Q,$,W,K,Z]}set(J,Q,$,W,K,Z){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(W),X[4].copy(K),X[5].copy(Z),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,K=J.elements,Z=K[0],X=K[1],H=K[2],U=K[3],Y=K[4],E=K[5],F=K[6],q=K[7],R=K[8],V=K[9],A=K[10],G=K[11],N=K[12],_=K[13],z=K[14],B=K[15];if(W[0].setComponents(U-Z,q-Y,G-R,B-N).normalize(),W[1].setComponents(U+Z,q+Y,G+R,B+N).normalize(),W[2].setComponents(U+X,q+E,G+V,B+_).normalize(),W[3].setComponents(U-X,q-E,G-V,B-_).normalize(),$)W[4].setComponents(H,F,A,z).normalize(),W[5].setComponents(U-H,q-F,G-A,B-z).normalize();else if(W[4].setComponents(U-H,q-F,G-A,B-z).normalize(),Q===2000)W[5].setComponents(U+H,q+F,G+A,B+z).normalize();else if(Q===2001)W[5].setComponents(H,F,A,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();p8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();p8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(p8)}intersectsSprite(J){p8.center.set(0,0,0);let Q=$Y.distanceTo(J.center);return p8.radius=0.7071067811865476+Q,p8.applyMatrix4(J.matrixWorld),this.intersectsSphere(p8)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(d6.x=W.normal.x>0?J.max.x:J.min.x,d6.y=W.normal.y>0?J.max.y:J.min.y,d6.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(d6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var VK=new PJ;class FQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let K=Q[W];if(VK.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[W]===void 0)$[W]=new m8;$[W].setFromProjectionMatrix(VK,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new m8;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new FQ().copy(this)}}class K6 extends F8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new t0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var MK=new PJ,q$=new EQ,u6=new z7,c6=new b;class OQ extends aJ{constructor(J=new rJ,Q=new K6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,K=J.params.Points.threshold,Z=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(u6.copy($.boundingSphere),u6.applyMatrix4(W),u6.radius+=K,J.ray.intersectsSphere(u6)===!1)return;MK.copy(W).invert(),q$.copy(J.ray).applyMatrix4(MK);let X=K/((this.scale.x+this.scale.y+this.scale.z)/3),H=X*X,U=$.index,E=$.attributes.position;if(U!==null){let F=Math.max(0,Z.start),q=Math.min(U.count,Z.start+Z.count);for(let R=F,V=q;R<V;R++){let A=U.getX(R);c6.fromBufferAttribute(E,A),LK(c6,A,H,W,J,Q,this)}}else{let F=Math.max(0,Z.start),q=Math.min(E.count,Z.start+Z.count);for(let R=F,V=q;R<V;R++)c6.fromBufferAttribute(E,R),LK(c6,R,H,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Z=W.length;K<Z;K++){let X=W[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}}function LK(J,Q,$,W,K,Z,X){let H=q$.distanceSqToPoint(J);if(H<$){let U=new b;q$.closestPointToPoint(J,U),U.applyMatrix4(W);let Y=K.ray.origin.distanceTo(U);if(Y<K.near||Y>K.far)return;Z.push({distance:Y,distanceToRay:Math.sqrt(H),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class RQ extends Z9{constructor(J=[],Q=301,$,W,K,Z,X,H,U,Y){super(J,Q,$,W,K,Z,X,H,U,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class o8 extends Z9{constructor(J,Q,$,W,K,Z,X,H,U){super(J,Q,$,W,K,Z,X,H,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class w8 extends Z9{constructor(J,Q,$=1014,W,K,Z,X=1003,H=1003,U,Y=1026,E=1){if(Y!==1026&&Y!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:J,height:Q,depth:E};super(F,W,K,Z,X,H,Y,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new J6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class DQ extends w8{constructor(J,Q=1014,$=301,W,K,Z=1003,X=1003,H,U=1026){let Y={width:J,height:J,depth:1},E=[Y,Y,Y,Y,Y,Y];super(J,J,Q,$,W,K,Z,X,H,U);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class VQ extends Z9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class nJ extends rJ{constructor(J=1,Q=1,$=1,W=1,K=1,Z=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:K,depthSegments:Z};let X=this;W=Math.floor(W),K=Math.floor(K),Z=Math.floor(Z);let H=[],U=[],Y=[],E=[],F=0,q=0;R("z","y","x",-1,-1,$,Q,J,Z,K,0),R("z","y","x",1,-1,$,Q,-J,Z,K,1),R("x","z","y",1,1,J,$,Q,W,Z,2),R("x","z","y",1,-1,J,$,-Q,W,Z,3),R("x","y","z",1,-1,J,Q,$,W,K,4),R("x","y","z",-1,-1,J,Q,-$,W,K,5),this.setIndex(H),this.setAttribute("position",new qJ(U,3)),this.setAttribute("normal",new qJ(Y,3)),this.setAttribute("uv",new qJ(E,2));function R(V,A,G,N,_,z,B,P,j,O,k){let S=z/j,c=B/O,f=z/2,d=B/2,t=P/2,w=j+1,a=O+1,K0=0,u=0,O0=new b;for(let r=0;r<a;r++){let Y0=r*c-d;for(let F0=0;F0<w;F0++){let v0=F0*S-f;O0[V]=v0*N,O0[A]=Y0*_,O0[G]=t,U.push(O0.x,O0.y,O0.z),O0[V]=0,O0[A]=0,O0[G]=P>0?1:-1,Y.push(O0.x,O0.y,O0.z),E.push(F0/j),E.push(1-r/O),K0+=1}}for(let r=0;r<O;r++)for(let Y0=0;Y0<j;Y0++){let F0=F+Y0+w*r,v0=F+Y0+w*(r+1),$0=F+(Y0+1)+w*(r+1),G0=F+(Y0+1)+w*r;H.push(F0,v0,G0),H.push(v0,$0,G0),u+=6}X.addGroup(q,u,k),q+=u,F+=K0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new nJ(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class O8 extends rJ{constructor(J=1,Q=1,$=4,W=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:W,heightSegments:K},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),W=Math.max(3,Math.floor(W)),K=Math.max(1,Math.floor(K));let Z=[],X=[],H=[],U=[],Y=Q/2,E=Math.PI/2*J,F=Q,q=2*E+F,R=$*2+K,V=W+1,A=new b,G=new b;for(let N=0;N<=R;N++){let _=0,z=0,B=0,P=0;if(N<=$){let k=N/$,S=k*Math.PI/2;z=-Y-J*Math.cos(S),B=J*Math.sin(S),P=-J*Math.cos(S),_=k*E}else if(N<=$+K){let k=(N-$)/K;z=-Y+k*Q,B=J,P=0,_=E+k*F}else{let k=(N-$-K)/$,S=k*Math.PI/2;z=Y+J*Math.sin(S),B=J*Math.cos(S),P=J*Math.sin(S),_=E+F+k*E}let j=Math.max(0,Math.min(1,_/q)),O=0;if(N===0)O=0.5/W;else if(N===R)O=-0.5/W;for(let k=0;k<=W;k++){let S=k/W,c=S*Math.PI*2,f=Math.sin(c),d=Math.cos(c);G.x=-B*d,G.y=z,G.z=B*f,X.push(G.x,G.y,G.z),A.set(-B*d,P,B*f),A.normalize(),H.push(A.x,A.y,A.z),U.push(S+O,j)}if(N>0){let k=(N-1)*V;for(let S=0;S<W;S++){let c=k+S,f=k+S+1,d=N*V+S,t=N*V+S+1;Z.push(c,f,d),Z.push(f,t,d)}}}this.setIndex(Z),this.setAttribute("position",new qJ(X,3)),this.setAttribute("normal",new qJ(H,3)),this.setAttribute("uv",new qJ(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O8(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class C7 extends rJ{constructor(J=1,Q=32,$=0,W=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:W},Q=Math.max(3,Q);let K=[],Z=[],X=[],H=[],U=new b,Y=new x0;Z.push(0,0,0),X.push(0,0,1),H.push(0.5,0.5);for(let E=0,F=3;E<=Q;E++,F+=3){let q=$+E/Q*W;U.x=J*Math.cos(q),U.y=J*Math.sin(q),Z.push(U.x,U.y,U.z),X.push(0,0,1),Y.x=(Z[F]/J+1)/2,Y.y=(Z[F+1]/J+1)/2,H.push(Y.x,Y.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new qJ(Z,3)),this.setAttribute("normal",new qJ(X,3)),this.setAttribute("uv",new qJ(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C7(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class wJ extends rJ{constructor(J=1,Q=1,$=1,W=32,K=1,Z=!1,X=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:K,openEnded:Z,thetaStart:X,thetaLength:H};let U=this;W=Math.floor(W),K=Math.floor(K);let Y=[],E=[],F=[],q=[],R=0,V=[],A=$/2,G=0;if(N(),Z===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(Y),this.setAttribute("position",new qJ(E,3)),this.setAttribute("normal",new qJ(F,3)),this.setAttribute("uv",new qJ(q,2));function N(){let z=new b,B=new b,P=0,j=(Q-J)/$;for(let O=0;O<=K;O++){let k=[],S=O/K,c=S*(Q-J)+J;for(let f=0;f<=W;f++){let d=f/W,t=d*H+X,w=Math.sin(t),a=Math.cos(t);B.x=c*w,B.y=-S*$+A,B.z=c*a,E.push(B.x,B.y,B.z),z.set(w,j,a).normalize(),F.push(z.x,z.y,z.z),q.push(d,1-S),k.push(R++)}V.push(k)}for(let O=0;O<W;O++)for(let k=0;k<K;k++){let S=V[k][O],c=V[k+1][O],f=V[k+1][O+1],d=V[k][O+1];if(J>0||k!==0)Y.push(S,c,d),P+=3;if(Q>0||k!==K-1)Y.push(c,f,d),P+=3}U.addGroup(G,P,0),G+=P}function _(z){let B=R,P=new x0,j=new b,O=0,k=z===!0?J:Q,S=z===!0?1:-1;for(let f=1;f<=W;f++)E.push(0,A*S,0),F.push(0,S,0),q.push(0.5,0.5),R++;let c=R;for(let f=0;f<=W;f++){let t=f/W*H+X,w=Math.cos(t),a=Math.sin(t);j.x=k*a,j.y=A*S,j.z=k*w,E.push(j.x,j.y,j.z),F.push(0,S,0),P.x=w*0.5+0.5,P.y=a*0.5*S+0.5,q.push(P.x,P.y),R++}for(let f=0;f<W;f++){let d=B+f,t=c+f;if(z===!0)Y.push(t,t+1,d);else Y.push(t+1,t,d);O+=3}U.addGroup(G,O,z===!0?1:2),G+=O}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new wJ(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class T9 extends wJ{constructor(J=1,Q=1,$=32,W=1,K=!1,Z=0,X=Math.PI*2){super(0,J,Q,$,W,K,Z,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:W,openEnded:K,thetaStart:Z,thetaLength:X}}static fromJSON(J){return new T9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class MQ extends rJ{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let K=[],Z=[];if(X(W),U($),Y(),this.setAttribute("position",new qJ(K,3)),this.setAttribute("normal",new qJ(K.slice(),3)),this.setAttribute("uv",new qJ(Z,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function X(N){let _=new b,z=new b,B=new b;for(let P=0;P<Q.length;P+=3)q(Q[P+0],_),q(Q[P+1],z),q(Q[P+2],B),H(_,z,B,N)}function H(N,_,z,B){let P=B+1,j=[];for(let O=0;O<=P;O++){j[O]=[];let k=N.clone().lerp(z,O/P),S=_.clone().lerp(z,O/P),c=P-O;for(let f=0;f<=c;f++)if(f===0&&O===P)j[O][f]=k;else j[O][f]=k.clone().lerp(S,f/c)}for(let O=0;O<P;O++)for(let k=0;k<2*(P-O)-1;k++){let S=Math.floor(k/2);if(k%2===0)F(j[O][S+1]),F(j[O+1][S]),F(j[O][S]);else F(j[O][S+1]),F(j[O+1][S+1]),F(j[O+1][S])}}function U(N){let _=new b;for(let z=0;z<K.length;z+=3)_.x=K[z+0],_.y=K[z+1],_.z=K[z+2],_.normalize().multiplyScalar(N),K[z+0]=_.x,K[z+1]=_.y,K[z+2]=_.z}function Y(){let N=new b;for(let _=0;_<K.length;_+=3){N.x=K[_+0],N.y=K[_+1],N.z=K[_+2];let z=A(N)/2/Math.PI+0.5,B=G(N)/Math.PI+0.5;Z.push(z,1-B)}R(),E()}function E(){for(let N=0;N<Z.length;N+=6){let _=Z[N+0],z=Z[N+2],B=Z[N+4],P=Math.max(_,z,B),j=Math.min(_,z,B);if(P>0.9&&j<0.1){if(_<0.2)Z[N+0]+=1;if(z<0.2)Z[N+2]+=1;if(B<0.2)Z[N+4]+=1}}}function F(N){K.push(N.x,N.y,N.z)}function q(N,_){let z=N*3;_.x=J[z+0],_.y=J[z+1],_.z=J[z+2]}function R(){let N=new b,_=new b,z=new b,B=new b,P=new x0,j=new x0,O=new x0;for(let k=0,S=0;k<K.length;k+=9,S+=6){N.set(K[k+0],K[k+1],K[k+2]),_.set(K[k+3],K[k+4],K[k+5]),z.set(K[k+6],K[k+7],K[k+8]),P.set(Z[S+0],Z[S+1]),j.set(Z[S+2],Z[S+3]),O.set(Z[S+4],Z[S+5]),B.copy(N).add(_).add(z).divideScalar(3);let c=A(B);V(P,S+0,N,c),V(j,S+2,_,c),V(O,S+4,z,c)}}function V(N,_,z,B){if(B<0&&N.x===1)Z[_]=N.x-1;if(z.x===0&&z.z===0)Z[_]=B/2/Math.PI+0.5}function A(N){return Math.atan2(N.z,-N.x)}function G(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new MQ(J.vertices,J.indices,J.radius,J.detail)}}class Z6 extends rJ{constructor(J=[new x0(0,-0.5),new x0(0.5,0),new x0(0,0.5)],Q=12,$=0,W=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:W},Q=Math.floor(Q),W=HJ(W,0,Math.PI*2);let K=[],Z=[],X=[],H=[],U=[],Y=1/Q,E=new b,F=new x0,q=new b,R=new b,V=new b,A=0,G=0;for(let N=0;N<=J.length-1;N++)switch(N){case 0:A=J[N+1].x-J[N].x,G=J[N+1].y-J[N].y,q.x=G*1,q.y=-A,q.z=G*0,V.copy(q),q.normalize(),H.push(q.x,q.y,q.z);break;case J.length-1:V.normalize(),H.push(V.x,V.y,V.z);break;default:A=J[N+1].x-J[N].x,G=J[N+1].y-J[N].y,q.x=G*1,q.y=-A,q.z=G*0,R.copy(q),q.x+=V.x,q.y+=V.y,q.z+=V.z,q.normalize(),H.push(q.x,q.y,q.z),V.copy(R)}for(let N=0;N<=Q;N++){let _=$+N*Y*W,z=Math.sin(_),B=Math.cos(_);for(let P=0;P<=J.length-1;P++){E.x=J[P].x*z,E.y=J[P].y,E.z=J[P].x*B,Z.push(E.x,E.y,E.z),F.x=N/Q,F.y=P/(J.length-1),X.push(F.x,F.y);let j=H[3*P+0]*z,O=H[3*P+1],k=H[3*P+0]*B;U.push(j,O,k)}}for(let N=0;N<Q;N++)for(let _=0;_<J.length-1;_++){let z=_+N*J.length,B=z,P=z+J.length,j=z+J.length+1,O=z+1;K.push(B,P,O),K.push(j,O,P)}this.setIndex(K),this.setAttribute("position",new qJ(Z,3)),this.setAttribute("uv",new qJ(X,2)),this.setAttribute("normal",new qJ(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z6(J.points,J.segments,J.phiStart,J.phiLength)}}class P7 extends MQ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],W=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,W,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new P7(J.radius,J.detail)}}class R8 extends rJ{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let K=J/2,Z=Q/2,X=Math.floor($),H=Math.floor(W),U=X+1,Y=H+1,E=J/X,F=Q/H,q=[],R=[],V=[],A=[];for(let G=0;G<Y;G++){let N=G*F-Z;for(let _=0;_<U;_++){let z=_*E-K;R.push(z,-N,0),V.push(0,0,1),A.push(_/X),A.push(1-G/H)}}for(let G=0;G<H;G++)for(let N=0;N<X;N++){let _=N+U*G,z=N+U*(G+1),B=N+1+U*(G+1),P=N+1+U*G;q.push(_,z,P),q.push(z,B,P)}this.setIndex(q),this.setAttribute("position",new qJ(R,3)),this.setAttribute("normal",new qJ(V,3)),this.setAttribute("uv",new qJ(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.width,J.height,J.widthSegments,J.heightSegments)}}class T8 extends rJ{constructor(J=0.5,Q=1,$=32,W=1,K=0,Z=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:W,thetaStart:K,thetaLength:Z},$=Math.max(3,$),W=Math.max(1,W);let X=[],H=[],U=[],Y=[],E=J,F=(Q-J)/W,q=new b,R=new x0;for(let V=0;V<=W;V++){for(let A=0;A<=$;A++){let G=K+A/$*Z;q.x=E*Math.cos(G),q.y=E*Math.sin(G),H.push(q.x,q.y,q.z),U.push(0,0,1),R.x=(q.x/Q+1)/2,R.y=(q.y/Q+1)/2,Y.push(R.x,R.y)}E+=F}for(let V=0;V<W;V++){let A=V*($+1);for(let G=0;G<$;G++){let N=G+A,_=N,z=N+$+1,B=N+$+2,P=N+1;X.push(_,z,P),X.push(z,B,P)}}this.setIndex(X),this.setAttribute("position",new qJ(H,3)),this.setAttribute("normal",new qJ(U,3)),this.setAttribute("uv",new qJ(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T8(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class CJ extends rJ{constructor(J=1,Q=32,$=16,W=0,K=Math.PI*2,Z=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:K,thetaStart:Z,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let H=Math.min(Z+X,Math.PI),U=0,Y=[],E=new b,F=new b,q=[],R=[],V=[],A=[];for(let G=0;G<=$;G++){let N=[],_=G/$,z=Z+_*X,B=J*Math.cos(z),P=Math.sqrt(J*J-B*B),j=0;if(G===0&&Z===0)j=0.5/Q;else if(G===$&&H===Math.PI)j=-0.5/Q;for(let O=0;O<=Q;O++){let k=O/Q,S=W+k*K;E.x=-P*Math.cos(S),E.y=B,E.z=P*Math.sin(S),R.push(E.x,E.y,E.z),F.copy(E).normalize(),V.push(F.x,F.y,F.z),A.push(k+j,1-_),N.push(U++)}Y.push(N)}for(let G=0;G<$;G++)for(let N=0;N<Q;N++){let _=Y[G][N+1],z=Y[G][N],B=Y[G+1][N],P=Y[G+1][N+1];if(G!==0||Z>0)q.push(_,z,P);if(G!==$-1||H<Math.PI)q.push(z,B,P)}this.setIndex(q),this.setAttribute("position",new qJ(R,3)),this.setAttribute("normal",new qJ(V,3)),this.setAttribute("uv",new qJ(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new CJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class q9 extends rJ{constructor(J=1,Q=0.4,$=12,W=48,K=Math.PI*2,Z=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:K,thetaStart:Z,thetaLength:X},$=Math.floor($),W=Math.floor(W);let H=[],U=[],Y=[],E=[],F=new b,q=new b,R=new b;for(let V=0;V<=$;V++){let A=Z+V/$*X;for(let G=0;G<=W;G++){let N=G/W*K;q.x=(J+Q*Math.cos(A))*Math.cos(N),q.y=(J+Q*Math.cos(A))*Math.sin(N),q.z=Q*Math.sin(A),U.push(q.x,q.y,q.z),F.x=J*Math.cos(N),F.y=J*Math.sin(N),R.subVectors(q,F).normalize(),Y.push(R.x,R.y,R.z),E.push(G/W),E.push(V/$)}}for(let V=1;V<=$;V++)for(let A=1;A<=W;A++){let G=(W+1)*V+A-1,N=(W+1)*(V-1)+A-1,_=(W+1)*(V-1)+A,z=(W+1)*V+A;H.push(G,N,z),H.push(N,_,z)}this.setIndex(H),this.setAttribute("position",new qJ(U,3)),this.setAttribute("normal",new qJ(Y,3)),this.setAttribute("uv",new qJ(E,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function a8(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let K=J[$][W];if(kK(K))if(K.isRenderTargetTexture)n0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=K.clone();else if(Array.isArray(K))if(kK(K[0])){let Z=[];for(let X=0,H=K.length;X<H;X++)Z[X]=K[X].clone();Q[$][W]=Z}else Q[$][W]=K.slice();else Q[$][W]=K}}return Q}function G9(J){let Q={};for(let $=0;$<J.length;$++){let W=a8(J[$]);for(let K in W)Q[K]=W[K]}return Q}function kK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function WY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function VW(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return YJ.workingColorSpace}var jZ={clone:a8,merge:G9},KY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class D8 extends F8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KY,this.fragmentShader=ZY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=a8(J.uniforms),this.uniformsGroups=WY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let Z=this.uniforms[W].value;if(Z&&Z.isTexture)Q.uniforms[W]={type:"t",value:Z.toJSON(J).uuid};else if(Z&&Z.isColor)Q.uniforms[W]={type:"c",value:Z.getHex()};else if(Z&&Z.isVector2)Q.uniforms[W]={type:"v2",value:Z.toArray()};else if(Z&&Z.isVector3)Q.uniforms[W]={type:"v3",value:Z.toArray()};else if(Z&&Z.isVector4)Q.uniforms[W]={type:"v4",value:Z.toArray()};else if(Z&&Z.isMatrix3)Q.uniforms[W]={type:"m3",value:Z.toArray()};else if(Z&&Z.isMatrix4)Q.uniforms[W]={type:"m4",value:Z.toArray()};else Q.uniforms[W]={value:Z}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new t0().setHex(W.value);break;case"v2":this.uniforms[$].value=new x0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new b().fromArray(W.value);break;case"v4":this.uniforms[$].value=new gJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new r0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new PJ().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class MW extends D8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class e0 extends F8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new t0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new x0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new U8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class LW extends F8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class kW extends F8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function R7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function n6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class r8{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],K=Q[$-1];$:{J:{let Z;Q:{W:if(!(J<W)){for(let X=$+2;;){if(W===void 0){if(J<K)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=W,W=Q[++$],J<W)break J}Z=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let H=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(W=K,K=Q[--$-1],J>=K)break J}Z=$,$=0;break Q}break $}while($<Z){let X=$+Z>>>1;if(J<Q[X])Z=X;else $=X+1}if(W=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,W)}return this.interpolate_($,K,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,K=J*W;for(let Z=0;Z!==W;++Z)Q[Z]=$[K+Z];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class IW extends r8{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,K=J-2,Z=J+1,X=W[K],H=W[Z];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=W.length-2,X=Q+W[K]-W[K+1];break;default:K=J,X=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:Z=J,H=2*$-Q;break;case 2402:Z=1,H=$+W[1]-W[0];break;default:Z=J-1,H=Q}let U=($-Q)*0.5,Y=this.valueSize;this._weightPrev=U/(Q-X),this._weightNext=U/(H-$),this._offsetPrev=K*Y,this._offsetNext=Z*Y}interpolate_(J,Q,$,W){let K=this.resultBuffer,Z=this.sampleValues,X=this.valueSize,H=J*X,U=H-X,Y=this._offsetPrev,E=this._offsetNext,F=this._weightPrev,q=this._weightNext,R=($-Q)/(W-Q),V=R*R,A=V*R,G=-F*A+2*F*V-F*R,N=(1+F)*A+(-1.5-2*F)*V+(-0.5+F)*R+1,_=(-1-q)*A+(1.5+q)*V+0.5*R,z=q*A-q*V;for(let B=0;B!==X;++B)K[B]=G*Z[Y+B]+N*Z[U+B]+_*Z[H+B]+z*Z[E+B];return K}}class AW extends r8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let K=this.resultBuffer,Z=this.sampleValues,X=this.valueSize,H=J*X,U=H-X,Y=($-Q)/(W-Q),E=1-Y;for(let F=0;F!==X;++F)K[F]=Z[U+F]*E+Z[H+F]*Y;return K}}class BW extends r8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class _W extends r8{interpolate_(J,Q,$,W){let K=this.resultBuffer,Z=this.sampleValues,X=this.valueSize,H=J*X,U=H-X,Y=this.inTangents,E=this.outTangents;if(!Y||!E){let R=($-Q)/(W-Q),V=1-R;for(let A=0;A!==X;++A)K[A]=Z[U+A]*V+Z[H+A]*R;return K}let F=X*2,q=J-1;for(let R=0;R!==X;++R){let V=Z[U+R],A=Z[H+R],G=q*F+R*2,N=E[G],_=E[G+1],z=J*F+R*2,B=Y[z],P=Y[z+1],j=YY($,Q,N,B,W);K[R]=vZ(j,V,_,P,A)}return K}}function vZ(J,Q,$,W,K){let Z=1-J;return Z*Z*Z*Q+3*Z*Z*J*$+3*Z*J*J*W+J*J*J*K}function XY(J,Q,$,W,K){let Z=1-J;return 3*Z*Z*($-Q)+6*Z*J*(W-$)+3*J*J*(K-W)}function YY(J,Q,$,W,K){let Z=(J-Q)/(K-Q);for(let X=0;X<8;X++){let H=vZ(Z,Q,$,W,K)-J;if(Math.abs(H)<0.0000000001)break;let U=XY(Z,Q,$,W,K);if(Math.abs(U)<0.0000000001)break;Z=Math.max(0,Math.min(1,Z-H/U))}return Z}class h9{constructor(J,Q,$,W){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=R7(Q,this.TimeBufferType),this.values=R7($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:R7(J.times,Array),values:R7(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(n6(J.settings))$.settings={inTangents:R7(J.settings.inTangents,Array),outTangents:R7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new BW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new AW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new IW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new _W(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return n0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(n6(this.settings))IK(this.settings.inTangents,J),IK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(n6(this.settings))AK(this.settings.inTangents,J),AK(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,K=0,Z=W-1;while(K!==W&&$[K]<J)++K;while(Z!==-1&&$[Z]>Q)--Z;if(++Z,K!==0||Z!==W){if(K>=Z)Z=Math.max(Z,1),K=Z-1;let X=this.getValueSize();this.times=$.slice(K,Z),this.values=this.values.slice(K*X,Z*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)i0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,K=$.length;if(K===0)i0("KeyframeTrack: Track is empty.",this),J=!1;let Z=null;for(let X=0;X!==K;X++){let H=$[X];if(typeof H==="number"&&isNaN(H)){i0("KeyframeTrack: Time is not a valid number.",this,X,H),J=!1;break}if(Z!==null&&Z>H){i0("KeyframeTrack: Out of order keys.",this,X,H,Z),J=!1;break}Z=H}if(W!==void 0){if(bX(W))for(let X=0,H=W.length;X!==H;++X){let U=W[X];if(isNaN(U)){i0("KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,K=J.length-1,Z=1;for(let X=1;X<K;++X){let H=!1,U=J[X],Y=J[X+1];if(U!==Y&&(X!==1||U!==J[0]))if(!W){let E=X*$,F=E-$,q=E+$;for(let R=0;R!==$;++R){let V=Q[E+R];if(V!==Q[F+R]||V!==Q[q+R]){H=!0;break}}}else H=!0;if(H){if(X!==Z){J[Z]=J[X];let E=X*$,F=Z*$;for(let q=0;q!==$;++q)Q[F+q]=Q[E+q]}++Z}}if(K>0){J[Z]=J[K];for(let X=K*$,H=Z*$,U=0;U!==$;++U)Q[H+U]=Q[X+U];++Z}if(Z!==J.length)this.times=J.slice(0,Z),this.values=Q.slice(0,Z*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,n6(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function IK(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function AK(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}h9.prototype.ValueTypeName="";h9.prototype.TimeBufferType=Float32Array;h9.prototype.ValueBufferType=Float32Array;h9.prototype.DefaultInterpolation=2301;class t8 extends h9{constructor(J,Q,$){super(J,Q,$)}}t8.prototype.ValueTypeName="bool";t8.prototype.ValueBufferType=Array;t8.prototype.DefaultInterpolation=2300;t8.prototype.InterpolantFactoryMethodLinear=void 0;t8.prototype.InterpolantFactoryMethodSmooth=void 0;class zW extends h9{constructor(J,Q,$,W){super(J,Q,$,W)}}zW.prototype.ValueTypeName="color";class CW extends h9{constructor(J,Q,$,W){super(J,Q,$,W)}}CW.prototype.ValueTypeName="number";class PW extends r8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let K=this.resultBuffer,Z=this.sampleValues,X=this.valueSize,H=($-Q)/(W-Q),U=J*X;for(let Y=U+X;U!==Y;U+=4)E8.slerpFlat(K,0,Z,U-X,Z,U,H);return K}}class LQ extends h9{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new PW(this.times,this.values,this.getValueSize(),J)}}LQ.prototype.ValueTypeName="quaternion";LQ.prototype.InterpolantFactoryMethodSmooth=void 0;class e8 extends h9{constructor(J,Q,$){super(J,Q,$)}}e8.prototype.ValueTypeName="string";e8.prototype.ValueBufferType=Array;e8.prototype.DefaultInterpolation=2300;e8.prototype.InterpolantFactoryMethodLinear=void 0;e8.prototype.InterpolantFactoryMethodSmooth=void 0;class wW extends h9{constructor(J,Q,$,W){super(J,Q,$,W)}}wW.prototype.ValueTypeName="vector";class TW{constructor(J,Q,$){let W=this,K=!1,Z=0,X=0,H=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(Y){if(X++,K===!1){if(W.onStart!==void 0)W.onStart(Y,Z,X)}K=!0},this.itemEnd=function(Y){if(Z++,W.onProgress!==void 0)W.onProgress(Y,Z,X);if(Z===X){if(K=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(Y){if(W.onError!==void 0)W.onError(Y)},this.resolveURL=function(Y){if(Y=Y.normalize("NFC"),H)return H(Y);return Y},this.setURLModifier=function(Y){return H=Y,this},this.addHandler=function(Y,E){return U.push(Y,E),this},this.removeHandler=function(Y){let E=U.indexOf(Y);if(E!==-1)U.splice(E,2);return this},this.getHandler=function(Y){for(let E=0,F=U.length;E<F;E+=2){let q=U[E],R=U[E+1];if(q.global)q.lastIndex=0;if(q.test(Y))return R}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var fZ=new TW;class SW{constructor(J){if(this.manager=J!==void 0?J:fZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,K){$.load(J,W,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}SW.DEFAULT_MATERIAL_NAME="__DEFAULT";class X6 extends aJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new t0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class kQ extends X6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(aJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new t0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var N$=new PJ,BK=new b,_K=new b;class IQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new x0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new PJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new m8,this._frameExtents=new x0(1,1),this._viewportCount=1,this._viewports=[new gJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;BK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(BK),_K.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(_K),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){N$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(N$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,Z=W?W.z/K.x:1,X=W?W.w/K.y:1,H=W?W.x/K.x:0,U=W?W.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*Z,0,0,0.5*Z+H,0,0.5*X,0,0.5*X+U,0,0,1,0,0,0,0,1);else Q.set(0.5*Z,0,0,0.5*Z+H,0,0.5*X,0,0.5*X+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(N$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var s6=new b,i6=new E8,o9=new b;class AQ extends aJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new PJ,this.projectionMatrix=new PJ,this.projectionMatrixInverse=new PJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(s6,i6,o9),o9.x===1&&o9.y===1&&o9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(s6,i6,o9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(s6,i6,o9),o9.x===1&&o9.y===1&&o9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(s6,i6,o9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var B8=new b,zK=new x0,CK=new x0;class V9 extends AQ{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=o6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(lQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return o6*2*Math.atan(Math.tan(lQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){B8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(B8.x,B8.y).multiplyScalar(-J/B8.z),B8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(B8.x,B8.y).multiplyScalar(-J/B8.z)}getViewSize(J,Q){return this.getViewBounds(J,zK,CK),Q.subVectors(CK,zK)}setViewOffset(J,Q,$,W,K,Z){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=K,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(lQ*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,K=-0.5*W,Z=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:U}=Z;K+=Z.offsetX*W/H,Q-=Z.offsetY*$/U,W*=Z.width/H,$*=Z.height/U}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class yZ extends IQ{constructor(){super(new V9(90,1,0.5,500));this.isPointLightShadow=!0}}class V8 extends X6{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new yZ}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class BQ extends AQ{constructor(J=-1,Q=1,$=1,W=-1,K=0.1,Z=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=K,this.far=Z,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,K,Z){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=K,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,K=$-J,Z=$+J,X=W+Q,H=W-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,Z=K+U*this.view.width,X-=Y*this.view.offsetY,H=X-Y*this.view.height}this.projectionMatrix.makeOrthographic(K,Z,X,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class hZ extends IQ{constructor(){super(new BQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class _Q extends X6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(aJ.DEFAULT_UP),this.updateMatrix(),this.target=new aJ,this.shadow=new hZ}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var D7=-90,V7=1;class Y6 extends aJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new V9(D7,V7,J,Q);W.layers=this.layers,this.add(W);let K=new V9(D7,V7,J,Q);K.layers=this.layers,this.add(K);let Z=new V9(D7,V7,J,Q);Z.layers=this.layers,this.add(Z);let X=new V9(D7,V7,J,Q);X.layers=this.layers,this.add(X);let H=new V9(D7,V7,J,Q);H.layers=this.layers,this.add(H);let U=new V9(D7,V7,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,K,Z,X,H]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),Z.up.set(0,0,1),Z.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),Z.up.set(0,0,-1),Z.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,Z,X,H,U,Y]=this.children,E=J.getRenderTarget(),F=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),R=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let A=!1;if(J.isWebGLRenderer===!0)A=J.state.buffers.depth.getReversed();else A=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,W),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,2,W),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,W),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,4,W),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,W),A&&J.autoClear===!1)J.clearDepth();J.render(Q,Y),J.setRenderTarget(E,F,q),J.xr.enabled=R,$.texture.needsPMREMUpdate=!0}}class jW extends V9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var vW="\\[\\]\\.:\\/",HY=new RegExp("["+vW+"]","g"),fW="[^"+vW+"]",UY="[^"+vW.replace("\\.","")+"]",NY=/((?:WC+[\/:])*)/.source.replace("WC",fW),qY=/(WCOD+)?/.source.replace("WCOD",UY),GY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fW),EY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fW),FY=new RegExp("^"+NY+qY+GY+EY+"$"),OY=["material","materials","bones","map"];class bZ{constructor(J,Q,$){let W=$||LJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,K=$.length;W!==K;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class LJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||LJ.parseTrackName(Q),this.node=LJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new LJ(J,Q,$);else return new LJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(HY,"")}static parseTrackName(J){let Q=FY.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let K=$.nodeName.substring(W+1);if(OY.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let Z=0;Z<K.length;Z++){let X=K[Z];if(X.name===Q||X.uuid===Q)return X;let H=$(X.children);if(H)return H}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,K=$.length;W!==K;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,K=$.length;W!==K;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,K=$.length;W!==K;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,K=$.length;W!==K;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,K=Q.propertyIndex;if(!J)J=LJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){n0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){i0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){i0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===U){U=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){i0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){i0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){i0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let Z=J[W];if(Z===void 0){let U=Q.nodeName;i0("PropertyBinding: Trying to update property for track: "+U+"."+W+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(K!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}H=this.BindingType.ArrayElement,this.resolvedProperty=Z,this.propertyIndex=K}else if(Z.fromArray!==void 0&&Z.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=Z;else if(Array.isArray(Z))H=this.BindingType.EntireArray,this.resolvedProperty=Z;else this.propertyName=W;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}LJ.Composite=bZ;LJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};LJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};LJ.prototype.GetterByBindingType=[LJ.prototype._getValue_direct,LJ.prototype._getValue_array,LJ.prototype._getValue_arrayElement,LJ.prototype._getValue_toArray];LJ.prototype.SetterByBindingTypeAndVersioning=[[LJ.prototype._setValue_direct,LJ.prototype._setValue_direct_setNeedsUpdate,LJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_array,LJ.prototype._setValue_array_setNeedsUpdate,LJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_arrayElement,LJ.prototype._setValue_arrayElement_setNeedsUpdate,LJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_fromArray,LJ.prototype._setValue_fromArray_setNeedsUpdate,LJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wq=new Float32Array(1);class xZ{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=W,this}}function yW(J,Q,$,W){let K=RY(W);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function RY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window!=="undefined")if(window.__THREE__)n0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function XX(){let J=null,Q=!1,$=null,W=null;function K(Z,X){W=J.requestAnimationFrame(K),$(Z,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(Z){$=Z},setContext:function(Z){J=Z}}}function DY(J){let Q=new WeakMap;function $(H,U){let{array:Y,usage:E}=H,F=Y.byteLength,q=J.createBuffer();J.bindBuffer(U,q),J.bufferData(U,Y,E),H.onUploadCallback();let R;if(Y instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array!=="undefined"&&Y instanceof Float16Array)R=J.HALF_FLOAT;else if(Y instanceof Uint16Array)if(H.isFloat16BufferAttribute)R=J.HALF_FLOAT;else R=J.UNSIGNED_SHORT;else if(Y instanceof Int16Array)R=J.SHORT;else if(Y instanceof Uint32Array)R=J.UNSIGNED_INT;else if(Y instanceof Int32Array)R=J.INT;else if(Y instanceof Int8Array)R=J.BYTE;else if(Y instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(Y instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Y);return{buffer:q,type:R,bytesPerElement:Y.BYTES_PER_ELEMENT,version:H.version,size:F}}function W(H,U,Y){let{array:E,updateRanges:F}=U;if(J.bindBuffer(Y,H),F.length===0)J.bufferSubData(Y,0,E);else{F.sort((R,V)=>R.start-V.start);let q=0;for(let R=1;R<F.length;R++){let V=F[q],A=F[R];if(A.start<=V.start+V.count+1)V.count=Math.max(V.count,A.start+A.count-V.start);else++q,F[q]=A}F.length=q+1;for(let R=0,V=F.length;R<V;R++){let A=F[R];J.bufferSubData(Y,A.start*E.BYTES_PER_ELEMENT,E,A.start,A.count)}U.clearUpdateRanges()}U.onUploadCallback()}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function Z(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function X(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let E=Q.get(H);if(!E||E.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let Y=Q.get(H);if(Y===void 0)Q.set(H,$(H,U));else if(Y.version<H.version){if(Y.size!==H.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(Y.buffer,H,U),Y.version=H.version}}return{get:K,remove:Z,update:X}}var VY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MY=`#ifdef USE_ALPHAHASH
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
#endif`,LY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BY=`#ifdef USE_AOMAP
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
#endif`,_Y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zY=`#ifdef USE_BATCHING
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
#endif`,CY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SY=`#ifdef USE_IRIDESCENCE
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
#endif`,jY=`#ifdef USE_BUMPMAP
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
#endif`,vY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mY=`#define PI 3.141592653589793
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
} // validated`,lY=`vec3 transformedNormal = objectNormal;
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
#endif`,dY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sY="gl_FragColor = linearToOutputTexel( gl_FragColor );",iY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oY=`#ifdef USE_ENVMAP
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
#endif`,aY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rY=`#ifdef USE_ENVMAP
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
#endif`,tY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eY=`#ifdef USE_ENVMAP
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
#endif`,JH=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QH=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$H=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WH=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KH=`#ifdef USE_GRADIENTMAP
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
}`,ZH=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XH=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HH=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,UH=`#ifdef USE_ENVMAP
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
#endif`,NH=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FH=`PhysicalMaterial material;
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
#endif`,OH=`uniform sampler2D dfgLUT;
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
}`,RH=`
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
#endif`,DH=`#if defined( RE_IndirectDiffuse )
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
#endif`,VH=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,LH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_H=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CH=`#if defined( USE_POINTS_UV )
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
#endif`,PH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SH=`#if defined( USE_MORPHCOLORS )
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
#endif`,jH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vH=`#ifdef USE_MORPHTARGETS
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
#endif`,fH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pH=`#ifdef USE_NORMALMAP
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
#endif`,mH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$U=`float getShadowMask() {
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
}`,WU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KU=`#ifdef USE_SKINNING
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
#endif`,ZU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XU=`#ifdef USE_SKINNING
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
#endif`,YU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qU=`#ifdef USE_TRANSMISSION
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
#endif`,GU=`#ifdef USE_TRANSMISSION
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
#endif`,EU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VU=`uniform sampler2D t2D;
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
}`,MU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LU=`uniform float backgroundBlurriness;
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
}`,kU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AU=`#include <common>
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
}`,BU=`#if DEPTH_PACKING == 3200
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
}`,_U=`#define DISTANCE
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
}`,zU=`#define DISTANCE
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
}`,CU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wU=`uniform float scale;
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
}`,TU=`uniform vec3 diffuse;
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
}`,SU=`#include <common>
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
}`,jU=`uniform vec3 diffuse;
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
}`,vU=`#define LAMBERT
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
}`,fU=`#define LAMBERT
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
}`,yU=`#define MATCAP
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
}`,hU=`#define MATCAP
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
}`,bU=`#define NORMAL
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
}`,xU=`#define NORMAL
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
}`,gU=`#define PHONG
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
}`,pU=`#define PHONG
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
}`,mU=`#define STANDARD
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
}`,lU=`#define STANDARD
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
}`,dU=`#define TOON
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
}`,uU=`#define TOON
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
}`,cU=`uniform float size;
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
}`,nU=`uniform vec3 diffuse;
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
}`,sU=`#include <common>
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
}`,iU=`uniform vec3 color;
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
}`,oU=`uniform float rotation;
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
}`,aU=`uniform vec3 diffuse;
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
}`,QJ={alphahash_fragment:VY,alphahash_pars_fragment:MY,alphamap_fragment:LY,alphamap_pars_fragment:kY,alphatest_fragment:IY,alphatest_pars_fragment:AY,aomap_fragment:BY,aomap_pars_fragment:_Y,batching_pars_vertex:zY,batching_vertex:CY,begin_vertex:PY,beginnormal_vertex:wY,bsdfs:TY,iridescence_fragment:SY,bumpmap_pars_fragment:jY,clipping_planes_fragment:vY,clipping_planes_pars_fragment:fY,clipping_planes_pars_vertex:yY,clipping_planes_vertex:hY,color_fragment:bY,color_pars_fragment:xY,color_pars_vertex:gY,color_vertex:pY,common:mY,defaultnormal_vertex:lY,displacementmap_pars_vertex:dY,displacementmap_vertex:uY,emissivemap_fragment:cY,emissivemap_pars_fragment:nY,colorspace_fragment:sY,colorspace_pars_fragment:iY,envmap_fragment:oY,envmap_common_pars_fragment:aY,envmap_pars_fragment:rY,envmap_pars_vertex:tY,envmap_physical_pars_fragment:UH,envmap_vertex:eY,fog_vertex:JH,fog_pars_vertex:QH,fog_fragment:$H,fog_pars_fragment:WH,gradientmap_pars_fragment:KH,lightmap_pars_fragment:ZH,lights_lambert_fragment:XH,lights_lambert_pars_fragment:YH,lights_pars_begin:HH,lights_toon_fragment:NH,lights_toon_pars_fragment:qH,lights_phong_fragment:GH,lights_phong_pars_fragment:EH,lights_physical_fragment:FH,lights_physical_pars_fragment:OH,lights_fragment_begin:RH,lights_fragment_maps:DH,lights_fragment_end:VH,lightprobes_pars_fragment:MH,logdepthbuf_fragment:LH,logdepthbuf_pars_fragment:kH,logdepthbuf_pars_vertex:IH,logdepthbuf_vertex:AH,map_fragment:BH,map_pars_fragment:_H,map_particle_fragment:zH,map_particle_pars_fragment:CH,metalnessmap_fragment:PH,metalnessmap_pars_fragment:wH,morphinstance_vertex:TH,morphcolor_vertex:SH,morphnormal_vertex:jH,morphtarget_pars_vertex:vH,morphtarget_vertex:fH,normal_fragment_begin:yH,normal_fragment_maps:hH,normal_pars_fragment:bH,normal_pars_vertex:xH,normal_vertex:gH,normalmap_pars_fragment:pH,clearcoat_normal_fragment_begin:mH,clearcoat_normal_fragment_maps:lH,clearcoat_pars_fragment:dH,iridescence_pars_fragment:uH,opaque_fragment:cH,packing:nH,premultiplied_alpha_fragment:sH,project_vertex:iH,dithering_fragment:oH,dithering_pars_fragment:aH,roughnessmap_fragment:rH,roughnessmap_pars_fragment:tH,shadowmap_pars_fragment:eH,shadowmap_pars_vertex:JU,shadowmap_vertex:QU,shadowmask_pars_fragment:$U,skinbase_vertex:WU,skinning_pars_vertex:KU,skinning_vertex:ZU,skinnormal_vertex:XU,specularmap_fragment:YU,specularmap_pars_fragment:HU,tonemapping_fragment:UU,tonemapping_pars_fragment:NU,transmission_fragment:qU,transmission_pars_fragment:GU,uv_pars_fragment:EU,uv_pars_vertex:FU,uv_vertex:OU,worldpos_vertex:RU,background_vert:DU,background_frag:VU,backgroundCube_vert:MU,backgroundCube_frag:LU,cube_vert:kU,cube_frag:IU,depth_vert:AU,depth_frag:BU,distance_vert:_U,distance_frag:zU,equirect_vert:CU,equirect_frag:PU,linedashed_vert:wU,linedashed_frag:TU,meshbasic_vert:SU,meshbasic_frag:jU,meshlambert_vert:vU,meshlambert_frag:fU,meshmatcap_vert:yU,meshmatcap_frag:hU,meshnormal_vert:bU,meshnormal_frag:xU,meshphong_vert:gU,meshphong_frag:pU,meshphysical_vert:mU,meshphysical_frag:lU,meshtoon_vert:dU,meshtoon_frag:uU,points_vert:cU,points_frag:nU,shadow_vert:sU,shadow_frag:iU,sprite_vert:oU,sprite_frag:aU},z0={common:{diffuse:{value:new t0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new x0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new t0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new t0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new t0(16777215)},opacity:{value:1},center:{value:new x0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},J8={basic:{uniforms:G9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.fog]),vertexShader:QJ.meshbasic_vert,fragmentShader:QJ.meshbasic_frag},lambert:{uniforms:G9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new t0(0)},envMapIntensity:{value:1}}]),vertexShader:QJ.meshlambert_vert,fragmentShader:QJ.meshlambert_frag},phong:{uniforms:G9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new t0(0)},specular:{value:new t0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphong_vert,fragmentShader:QJ.meshphong_frag},standard:{uniforms:G9([z0.common,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.roughnessmap,z0.metalnessmap,z0.fog,z0.lights,{emissive:{value:new t0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag},toon:{uniforms:G9([z0.common,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.gradientmap,z0.fog,z0.lights,{emissive:{value:new t0(0)}}]),vertexShader:QJ.meshtoon_vert,fragmentShader:QJ.meshtoon_frag},matcap:{uniforms:G9([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,{matcap:{value:null}}]),vertexShader:QJ.meshmatcap_vert,fragmentShader:QJ.meshmatcap_frag},points:{uniforms:G9([z0.points,z0.fog]),vertexShader:QJ.points_vert,fragmentShader:QJ.points_frag},dashed:{uniforms:G9([z0.common,z0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:QJ.linedashed_vert,fragmentShader:QJ.linedashed_frag},depth:{uniforms:G9([z0.common,z0.displacementmap]),vertexShader:QJ.depth_vert,fragmentShader:QJ.depth_frag},normal:{uniforms:G9([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,{opacity:{value:1}}]),vertexShader:QJ.meshnormal_vert,fragmentShader:QJ.meshnormal_frag},sprite:{uniforms:G9([z0.sprite,z0.fog]),vertexShader:QJ.sprite_vert,fragmentShader:QJ.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:QJ.background_vert,fragmentShader:QJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:QJ.backgroundCube_vert,fragmentShader:QJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:QJ.cube_vert,fragmentShader:QJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:QJ.equirect_vert,fragmentShader:QJ.equirect_frag},distance:{uniforms:G9([z0.common,z0.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:QJ.distance_vert,fragmentShader:QJ.distance_frag},shadow:{uniforms:G9([z0.lights,z0.fog,{color:{value:new t0(0)},opacity:{value:1}}]),vertexShader:QJ.shadow_vert,fragmentShader:QJ.shadow_frag}};J8.physical={uniforms:G9([J8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new x0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new r0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new t0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new x0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new t0(0)},specularColor:{value:new t0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new x0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag};var zQ={r:0,b:0,g:0},rU=new PJ,YX=new r0;YX.set(-1,0,0,0,1,0,0,0,1);function tU(J,Q,$,W,K,Z){let X=new t0(0),H=K===!0?0:1,U,Y,E=null,F=0,q=null;function R(_){let z=_.isScene===!0?_.background:null;if(z&&z.isTexture){let B=_.backgroundBlurriness>0;z=Q.get(z,B)}return z}function V(_){let z=!1,B=R(_);if(B===null)G(X,H);else if(B&&B.isColor)G(B,1),z=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,Z);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,Z);if(J.autoClear||z)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function A(_,z){let B=R(z);if(B&&B.isCubeTexture){if(Y===void 0)Y=new H0(new nJ(1,1,1),new D8({name:"BackgroundCubeMaterial",uniforms:a8(J8.backgroundCube.uniforms),vertexShader:J8.backgroundCube.vertexShader,fragmentShader:J8.backgroundCube.fragmentShader,side:M9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(P,j,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(Y);if(Y.material.uniforms.envMap.value=B,Y.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(rU.makeRotationFromEuler(z.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)Y.material.uniforms.backgroundRotation.value.premultiply(YX);if(Y.material.toneMapped=YJ.getTransfer(B.colorSpace)!==zJ,E!==B||F!==B.version||q!==J.toneMapping)Y.material.needsUpdate=!0,E=B,F=B.version,q=J.toneMapping;Y.layers.enableAll(),_.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(B&&B.isTexture){if(U===void 0)U=new H0(new R8(2,2),new D8({name:"BackgroundMaterial",uniforms:a8(J8.background.uniforms),vertexShader:J8.background.vertexShader,fragmentShader:J8.background.fragmentShader,side:I7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=B,U.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,U.material.toneMapped=YJ.getTransfer(B.colorSpace)!==zJ,B.matrixAutoUpdate===!0)B.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(B.matrix),E!==B||F!==B.version||q!==J.toneMapping)U.material.needsUpdate=!0,E=B,F=B.version,q=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}}function G(_,z){_.getRGB(zQ,VW(J)),$.buffers.color.setClear(zQ.r,zQ.g,zQ.b,z,Z)}function N(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return X},setClearColor:function(_,z=1){X.set(_),H=z,G(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(_){H=_,G(X,H)},render:V,addToRenderList:A,dispose:N}}function eU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},K=q(null),Z=K,X=!1;function H(f,d,t,w,a){let K0=!1,u=F(f,w,t,d);if(Z!==u)Z=u,Y(Z.object);if(K0=R(f,w,t,a),K0)V(f,w,t,a);if(a!==null)Q.update(a,J.ELEMENT_ARRAY_BUFFER);if(K0||X){if(X=!1,B(f,d,t,w),a!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(a).buffer)}}function U(){return J.createVertexArray()}function Y(f){return J.bindVertexArray(f)}function E(f){return J.deleteVertexArray(f)}function F(f,d,t,w){let a=w.wireframe===!0,K0=W[d.id];if(K0===void 0)K0={},W[d.id]=K0;let u=f.isInstancedMesh===!0?f.id:0,O0=K0[u];if(O0===void 0)O0={},K0[u]=O0;let r=O0[t.id];if(r===void 0)r={},O0[t.id]=r;let Y0=r[a];if(Y0===void 0)Y0=q(U()),r[a]=Y0;return Y0}function q(f){let d=[],t=[],w=[];for(let a=0;a<$;a++)d[a]=0,t[a]=0,w[a]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:d,enabledAttributes:t,attributeDivisors:w,object:f,attributes:{},index:null}}function R(f,d,t,w){let a=Z.attributes,K0=d.attributes,u=0,O0=t.getAttributes();for(let r in O0)if(O0[r].location>=0){let F0=a[r],v0=K0[r];if(v0===void 0){if(r==="instanceMatrix"&&f.instanceMatrix)v0=f.instanceMatrix;if(r==="instanceColor"&&f.instanceColor)v0=f.instanceColor}if(F0===void 0)return!0;if(F0.attribute!==v0)return!0;if(v0&&F0.data!==v0.data)return!0;u++}if(Z.attributesNum!==u)return!0;if(Z.index!==w)return!0;return!1}function V(f,d,t,w){let a={},K0=d.attributes,u=0,O0=t.getAttributes();for(let r in O0)if(O0[r].location>=0){let F0=K0[r];if(F0===void 0){if(r==="instanceMatrix"&&f.instanceMatrix)F0=f.instanceMatrix;if(r==="instanceColor"&&f.instanceColor)F0=f.instanceColor}let v0={};if(v0.attribute=F0,F0&&F0.data)v0.data=F0.data;a[r]=v0,u++}Z.attributes=a,Z.attributesNum=u,Z.index=w}function A(){let f=Z.newAttributes;for(let d=0,t=f.length;d<t;d++)f[d]=0}function G(f){N(f,0)}function N(f,d){let{newAttributes:t,enabledAttributes:w,attributeDivisors:a}=Z;if(t[f]=1,w[f]===0)J.enableVertexAttribArray(f),w[f]=1;if(a[f]!==d)J.vertexAttribDivisor(f,d),a[f]=d}function _(){let{newAttributes:f,enabledAttributes:d}=Z;for(let t=0,w=d.length;t<w;t++)if(d[t]!==f[t])J.disableVertexAttribArray(t),d[t]=0}function z(f,d,t,w,a,K0,u){if(u===!0)J.vertexAttribIPointer(f,d,t,a,K0);else J.vertexAttribPointer(f,d,t,w,a,K0)}function B(f,d,t,w){A();let a=w.attributes,K0=t.getAttributes(),u=d.defaultAttributeValues;for(let O0 in K0){let r=K0[O0];if(r.location>=0){let Y0=a[O0];if(Y0===void 0){if(O0==="instanceMatrix"&&f.instanceMatrix)Y0=f.instanceMatrix;if(O0==="instanceColor"&&f.instanceColor)Y0=f.instanceColor}if(Y0!==void 0){let{normalized:F0,itemSize:v0}=Y0,$0=Q.get(Y0);if($0===void 0)continue;let{buffer:G0,type:C0,bytesPerElement:g0}=$0,m0=C0===J.INT||C0===J.UNSIGNED_INT||Y0.gpuType===A$;if(Y0.isInterleavedBufferAttribute){let S0=Y0.data,EJ=S0.isInterleavedBuffer===!0?S0.stride:S0.itemSize,JJ=Y0.offset;if(S0.isInstancedInterleavedBuffer||S0.isInstancedBufferAttribute){for(let o0=0;o0<r.locationSize;o0++)N(r.location+o0,S0.meshPerAttribute);if(f.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=S0.meshPerAttribute*S0.count}else for(let o0=0;o0<r.locationSize;o0++)G(r.location+o0);J.bindBuffer(J.ARRAY_BUFFER,G0);for(let o0=0;o0<r.locationSize;o0++)z(r.location+o0,v0/r.locationSize,C0,F0,EJ*g0,(JJ+v0/r.locationSize*o0)*g0,m0)}else{if(Y0.isInstancedBufferAttribute){for(let S0=0;S0<r.locationSize;S0++)N(r.location+S0,Y0.meshPerAttribute);if(f.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let S0=0;S0<r.locationSize;S0++)G(r.location+S0);J.bindBuffer(J.ARRAY_BUFFER,G0);for(let S0=0;S0<r.locationSize;S0++)z(r.location+S0,v0/r.locationSize,C0,F0,v0*g0,v0/r.locationSize*S0*g0,m0)}}else if(u!==void 0){let F0=u[O0];if(F0!==void 0)switch(F0.length){case 2:J.vertexAttrib2fv(r.location,F0);break;case 3:J.vertexAttrib3fv(r.location,F0);break;case 4:J.vertexAttrib4fv(r.location,F0);break;default:J.vertexAttrib1fv(r.location,F0)}}}}_()}function P(){S();for(let f in W){let d=W[f];for(let t in d){let w=d[t];for(let a in w){let K0=w[a];for(let u in K0)E(K0[u].object),delete K0[u];delete w[a]}}delete W[f]}}function j(f){if(W[f.id]===void 0)return;let d=W[f.id];for(let t in d){let w=d[t];for(let a in w){let K0=w[a];for(let u in K0)E(K0[u].object),delete K0[u];delete w[a]}}delete W[f.id]}function O(f){for(let d in W){let t=W[d];for(let w in t){let a=t[w];if(a[f.id]===void 0)continue;let K0=a[f.id];for(let u in K0)E(K0[u].object),delete K0[u];delete a[f.id]}}}function k(f){for(let d in W){let t=W[d],w=f.isInstancedMesh===!0?f.id:0,a=t[w];if(a===void 0)continue;for(let K0 in a){let u=a[K0];for(let O0 in u)E(u[O0].object),delete u[O0];delete a[K0]}if(delete t[w],Object.keys(t).length===0)delete W[d]}}function S(){if(c(),X=!0,Z===K)return;Z=K,Y(Z.object)}function c(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:H,reset:S,resetDefaultState:c,dispose:P,releaseStatesOfGeometry:j,releaseStatesOfObject:k,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:G,disableUnusedAttributes:_}}function J5(J,Q,$){let W;function K(U){W=U}function Z(U,Y){J.drawArrays(W,U,Y),$.update(Y,W,1)}function X(U,Y,E){if(E===0)return;J.drawArraysInstanced(W,U,Y,E),$.update(Y,W,E)}function H(U,Y,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,U,0,Y,0,E);let q=0;for(let R=0;R<E;R++)q+=Y[R];$.update(q,W,1)}this.setMode=K,this.render=Z,this.renderInstances=X,this.renderMultiDraw=H}function Q5(J,Q,$,W){let K;function Z(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let O=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(O){if(O!==q8&&W.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(O){let k=O===t9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(O!==d9&&O!==N8&&!k&&W.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(O){if(O==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";O="mediump"}if(O==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=$.precision!==void 0?$.precision:"highp",E=U(Y);if(E!==Y)n0("WebGLRenderer:",Y,"not supported, using",E,"instead."),Y=E;let F=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=$.logarithmicDepthBuffer===!0&&F===!1;if($.reversedDepthBuffer===!0&&F===!1)n0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&F===!0)n0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let R=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),N=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),z=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),j=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Z,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:H,precision:Y,logarithmicDepthBuffer:q,reversedDepthBuffer:F,maxTextures:R,maxVertexTextures:V,maxTextureSize:A,maxCubemapSize:G,maxAttributes:N,maxVertexUniforms:_,maxVaryings:z,maxFragmentUniforms:B,maxSamples:P,samples:j}}function $5(J){let Q=this,$=null,W=0,K=!1,Z=!1,X=new a9,H=new r0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(F,q){let R=F.length!==0||q||W!==0||K;return K=q,W=F.length,R},this.beginShadows=function(){Z=!0,E(null)},this.endShadows=function(){Z=!1},this.setGlobalState=function(F,q){$=E(F,q,0)},this.setState=function(F,q,R){let{clippingPlanes:V,clipIntersection:A,clipShadows:G}=F,N=J.get(F);if(!K||V===null||V.length===0||Z&&!G)if(Z)E(null);else Y();else{let _=Z?0:W,z=_*4,B=N.clippingState||null;U.value=B,B=E(V,q,z,R);for(let P=0;P!==z;++P)B[P]=$[P];N.clippingState=B,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function Y(){if(U.value!==$)U.value=$,U.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function E(F,q,R,V){let A=F!==null?F.length:0,G=null;if(A!==0){if(G=U.value,V!==!0||G===null){let N=R+A*4,_=q.matrixWorldInverse;if(H.getNormalMatrix(_),G===null||G.length<N)G=new Float32Array(N);for(let z=0,B=R;z!==A;++z,B+=4)X.copy(F[z]).applyMatrix4(_,H),X.normal.toArray(G,B),G[B+3]=X.constant}U.value=G,U.needsUpdate=!0}return Q.numPlanes=A,Q.numIntersection=0,G}}class wQ extends y9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new RQ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new nJ(5,5,5),K=new D8({name:"CubemapFromEquirect",uniforms:a8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:M9,blending:l8});K.uniforms.tEquirect.value=Q;let Z=new H0(W,K),X=Q.minFilter;if(Q.minFilter===z8)Q.minFilter=f9;return new Y6(1,10,this).update(J,Z),Q.minFilter=X,Z.geometry.dispose(),Z.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let K=J.getRenderTarget();for(let Z=0;Z<6;Z++)J.setRenderTarget(this,Z),J.clear(Q,$,W);J.setRenderTarget(K)}}var gZ=256,W5=3,K5=20,HX=256,UX=16,Z5=3,X5=new b,Y5=new t0;class PQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Y6(1,10,null),this._boxMesh=new H0(new nJ(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,K={}){let{size:Z=256,position:X=X5}=K,H=this._renderer;this._setSize(Z);let U=this._allocateTarget(),Y=this._getSourceTarget(!0);if(Q>0)Y.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:F,autoClearDepth:q,autoClearStencil:R}=H,V=J.background;if(H.autoClear=!0,H.autoClearColor=!0,H.autoClearDepth=!0,H.autoClearStencil=!0,V===null)J.background=H.getClearColor(Y5);let A=new Y6($,W,Y);if(A.position.copy(X),A.update(H,J),H.autoClear=E,H.autoClearColor=F,H.autoClearDepth=q,H.autoClearStencil=R,J.background=V,Q>0)Y.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=lZ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mZ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(gZ,CZ(J))}_fromTexture(J,Q){if(J.mapping===a7||J.mapping===B7)this._setSize(J.image.length===0?gZ:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=pZ(J,!1,!1),$=Math.log2(J)-W5;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=pZ(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,K=this._cubeCamera;W.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let Z=J.width>>Q;J.viewport.set(0,0,Z,Z),K.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===a7||J.mapping===B7){if(this._cubemapMaterial===null)this._cubemapMaterial=lZ();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=mZ();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=H5(),this._integrationMaterial=U5();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/UX);for(let Z=0;Z<=$;Z++){let X=PQ.lodToRoughness(Z,$);if(Z>$-Z5)K.roughness.value=X,this._renderCube(J,Z,this._integrationMaterial);else{let H=X>0?Math.log2(Q)+0.5*Math.log2(6/(HX*Math.pow(X,4)))+0.5:0;W.roughness.value=X,W.lodBias.value=H,this._renderCube(J,Z,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=N5();let $=this._blurMaterial,W=$.uniforms,K=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=K.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(K,0,$)}}function pZ(J,Q,$){return new wQ(J,{minFilter:z8,generateMipmaps:Q,type:t9,colorSpace:XW,depthBuffer:$})}function q6(J,Q,$){return new D8({name:J,uniforms:Q,vertexShader:QJ.cube_vert,fragmentShader:$,side:M9,blending:l8,depthTest:!1,depthWrite:!1})}function H5(){return q6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${HX}u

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
	`)}function U5(){return q6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:UX}},`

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
	`)}function N5(){return q6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K5}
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
	`)}function mZ(){return q6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lZ(){return q6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q5(J){let Q=new WeakMap,$=new WeakMap,W=null;function K(q,R=!1){if(q===null||q===void 0)return null;if(R)return X(q);return Z(q)}function Z(q){if(q&&q.isTexture){let R=q.mapping;if(R===a6||R===r6)if(Q.has(q)){let V=Q.get(q).texture;return H(V,q.mapping)}else{let V=q.image;if(V&&V.height>0){let A=new wQ(V.height);return A.fromEquirectangularTexture(J,q),Q.set(q,A),q.addEventListener("dispose",Y),H(A.texture,q.mapping)}else return null}}return q}function X(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let R=q.mapping,V=R===a6||R===r6,A=R===a7||R===B7;if(V||A){let G=$.get(q),N=G!==void 0?G.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==N){if(W===null)W=new PQ(J);return G=V?W.fromEquirectangular(q,G):W.fromCubemap(q,G),G.texture.pmremVersion=q.pmremVersion,$.set(q,G),G.texture}else if(G!==void 0)return G.texture;else{let _=q.image;if(V&&_&&_.height>0||A&&_&&U(_)){if(W===null)W=new PQ(J);return G=V?W.fromEquirectangular(q):W.fromCubemap(q),G.texture.pmremVersion=q.pmremVersion,$.set(q,G),q.addEventListener("dispose",E),G.texture}else return null}}}return q}function H(q,R){if(R===a6)q.mapping=a7;else if(R===r6)q.mapping=B7;return q}function U(q){let R=0,V=6;for(let A=0;A<V;A++)if(q[A]!==void 0)R++;return R===V}function Y(q){let R=q.target;R.removeEventListener("dispose",Y);let V=Q.get(R);if(V!==void 0)Q.delete(R),V.dispose()}function E(q){let R=q.target;R.removeEventListener("dispose",E);let V=$.get(R);if(V!==void 0)$.delete(R),V.dispose()}function F(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:K,dispose:F}}function G5(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let K=J.getExtension(W);return Q[W]=K,K}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let K=$(W);if(K===null)d7("WebGLRenderer: "+W+" extension not supported.");return K}}}function E5(J,Q,$,W){let K={},Z=new WeakMap,X=new FinalizationRegistry((V)=>delete K[V]);function H(V){U(V.target)}function U(V){if(V.index!==null)Q.remove(V.index);for(let G in V.attributes)Q.remove(V.attributes[G]);V.removeEventListener("dispose",H),delete K[V.id],X.unregister(V);let A=Z.get(V);if(A)Q.remove(A),Z.delete(V);if(W.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function Y(V,A){if(K[A.id]!==void 0)return A;return A.addEventListener("dispose",H),K[A.id]=new WeakRef(A),X.register(A,A.id,A),$.memory.geometries++,A}function E(V){let A=V.attributes;for(let G in A)Q.update(A[G],J.ARRAY_BUFFER)}function F(V){let A=V.index,G=V.attributes.position,N=0;if(G===void 0)return;let _=A!==null?A.array.length:G.array.length/3-1,B=new(G.count>=65535?qQ:NQ)(Math.ceil(_/3)*6,1),P=B.array;if(A!==null){let O=A.array;N=A.version;for(let k=0,S=0;k<_;k+=3){let c=O[k+0],f=O[k+1],d=O[k+2];P[S++]=c,P[S++]=f,P[S++]=f,P[S++]=d,P[S++]=d,P[S++]=c}}else{N=G.version;for(let O=0,k=0;O<_;O+=3){let S=O+0,c=O+1,f=O+2;P[k++]=S,P[k++]=c,P[k++]=c,P[k++]=f,P[k++]=f,P[k++]=S}}B.version=N;let j=Z.get(V);if(j)Q.remove(j);Z.set(V,B)}function q(V){let A=Z.get(V);if(A){let G=V.index;if(G!==null){if(A.version<G.version)F(V)}}else F(V);return Z.get(V)}function R(){for(let V in K){let A=K[V].deref();if(A!==void 0)U(A)}}return{get:Y,update:E,getWireframeAttribute:q,dispose:R}}function F5(J,Q,$){let W;function K(F){W=F}let Z,X;function H(F){Z=F.type,X=F.bytesPerElement}function U(F,q){J.drawElements(W,q,Z,F*X),$.update(q,W,1)}function Y(F,q,R){if(R===0)return;J.drawElementsInstanced(W,q,Z,F*X,R),$.update(q,W,R)}function E(F,q,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,q,0,Z,F,0,R);let A=0;for(let G=0;G<R;G++)A+=q[G];$.update(A,W,1)}this.setMode=K,this.setIndex=H,this.render=U,this.renderInstances=Y,this.renderMultiDraw=E}function O5(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(Z,X,H){switch($.calls++,X){case J.TRIANGLES:$.triangles+=H*(Z/3);break;case J.LINES:$.lines+=H*(Z/2);break;case J.LINE_STRIP:$.lines+=H*(Z-1);break;case J.LINE_LOOP:$.lines+=H*Z;break;case J.POINTS:$.points+=H*Z;break;default:i0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:W}}function R5(J,Q,$){let W=new WeakMap,K=new gJ;function Z(X,H,U){let Y=X.morphTargetInfluences,E=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,F=E!==void 0?E.length:0,q=W.get(H);if(q===void 0||q.count!==F){let S=function(){O.dispose(),W.delete(H),H.removeEventListener("dispose",S)};if(q!==void 0)q.texture.dispose();let R=H.morphAttributes.position!==void 0,V=H.morphAttributes.normal!==void 0,A=H.morphAttributes.color!==void 0,G=H.morphAttributes.position||[],N=H.morphAttributes.normal||[],_=H.morphAttributes.color||[],z=0;if(R===!0)z=1;if(V===!0)z=2;if(A===!0)z=3;let B=H.attributes.position.count*z,P=1;if(B>Q.maxTextureSize)P=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let j=new Float32Array(B*P*4*F),O=new YQ(j,B,P,F);O.type=N8,O.needsUpdate=!0;let k=z*4;for(let c=0;c<F;c++){let f=G[c],d=N[c],t=_[c],w=B*P*4*c;for(let a=0;a<f.count;a++){let K0=a*k;if(R===!0)K.fromBufferAttribute(f,a),j[w+K0+0]=K.x,j[w+K0+1]=K.y,j[w+K0+2]=K.z,j[w+K0+3]=0;if(V===!0)K.fromBufferAttribute(d,a),j[w+K0+4]=K.x,j[w+K0+5]=K.y,j[w+K0+6]=K.z,j[w+K0+7]=0;if(A===!0)K.fromBufferAttribute(t,a),j[w+K0+8]=K.x,j[w+K0+9]=K.y,j[w+K0+10]=K.z,j[w+K0+11]=t.itemSize===4?K.w:1}}q={count:F,texture:O,size:new x0(B,P)},W.set(H,q),H.addEventListener("dispose",S)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let R=0;for(let A=0;A<Y.length;A++)R+=Y[A];let V=H.morphTargetsRelative?1:1-R;U.getUniforms().setValue(J,"morphTargetBaseInfluence",V),U.getUniforms().setValue(J,"morphTargetInfluences",Y)}U.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:Z}}function D5(J,Q,$,W,K){let Z=new WeakMap;function X(Y){let E=K.render.frame,F=Y.geometry,q=Q.get(Y,F);if(Z.get(q)!==E)Q.update(q),Z.set(q,E);if(Y.isInstancedMesh){if(Y.hasEventListener("dispose",U)===!1)Y.addEventListener("dispose",U);if(Z.get(Y)!==E){if($.update(Y.instanceMatrix,J.ARRAY_BUFFER),Y.instanceColor!==null)$.update(Y.instanceColor,J.ARRAY_BUFFER);Z.set(Y,E)}}if(Y.isSkinnedMesh){let R=Y.skeleton;if(Z.get(R)!==E)R.update(),Z.set(R,E)}return q}function H(){Z=new WeakMap}function U(Y){let E=Y.target;if(E.removeEventListener("dispose",U),W.releaseStatesOfObject(E),$.remove(E.instanceMatrix),E.instanceColor!==null)$.remove(E.instanceColor)}return{update:X,dispose:H}}var V5={[D$]:"LINEAR_TONE_MAPPING",[V$]:"REINHARD_TONE_MAPPING",[M$]:"CINEON_TONE_MAPPING",[o7]:"ACES_FILMIC_TONE_MAPPING",[k$]:"AGX_TONE_MAPPING",[I$]:"NEUTRAL_TONE_MAPPING",[L$]:"CUSTOM_TONE_MAPPING"};function M5(J,Q,$,W,K,Z){let X=new y9(Q,$,{type:J,depthBuffer:K,stencilBuffer:Z,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),H=null,U=null,Y=null,E=new rJ;E.setAttribute("position",new qJ([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new qJ([0,2,0,0,2,0],2));let F=new MW({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new H0(E,F),R=new BQ(-1,1,1,-1,0,1),V=null,A=null,G=!1,N,_=null,z=[],B=!1;this.setSize=function(P,j){if(X.setSize(P,j),H!==null)H.setSize(P,j);if(U!==null)U.setSize(P,j);for(let O=0;O<z.length;O++){let k=z[O];if(k.setSize)k.setSize(P,j)}},this.setEffects=function(P){z=P,B=z.length>0&&z[0].isRenderPass===!0;let{width:j,height:O}=X;if(z.length>0&&H===null)H=new y9(j,O,{type:t9,depthBuffer:!1,stencilBuffer:!1}),U=new y9(j,O,{type:t9,depthBuffer:!1,stencilBuffer:!1});let k=K===!0&&z.some((S)=>S.needsDepthTexture===!0);if(k!==(X.depthTexture!==null)){if(k===!0&&Y===null){if(Y=new w8(j,O),Z===!0)Y.format=P8,Y.type=d8}X.dispose(),X.depthTexture=k?Y:null,X.resolveDepthBuffer=k,X.storeMultisampledDepthBuffer=k}for(let S=0;S<z.length;S++){let c=z[S];if(c.setSize)c.setSize(j,O);if(k&&c.needsDepthTexture===!0&&c.setDepthTexture)c.setDepthTexture(Y)}},this.begin=function(P,j){if(G)return!1;if(P.toneMapping===r9&&z.length===0)return!1;if(_=j,j!==null){let{width:O,height:k}=j;if(X.width!==O||X.height!==k)this.setSize(O,k)}if(B===!1)P.setRenderTarget(X);return N=P.toneMapping,P.toneMapping=r9,!0},this.hasRenderPass=function(){return B},this.end=function(P,j){P.toneMapping=N,G=!0;let O=X,k=H;for(let S=0;S<z.length;S++){let c=z[S];if(c.enabled===!1)continue;if(c.render(P,k,O,j),c.needsSwap!==!1)O=k,k=k===H?U:H}if(V!==P.outputColorSpace||A!==P.toneMapping){if(V=P.outputColorSpace,A=P.toneMapping,F.defines={},YJ.getTransfer(V)===zJ)F.defines.SRGB_TRANSFER="";let S=V5[A];if(S)F.defines[S]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=O.texture,P.setRenderTarget(_),P.render(q,R),_=null,G=!1},this.isCompositing=function(){return G},this.dispose=function(){if(X.dispose(),H!==null)H.dispose();if(U!==null)U.dispose();E.dispose(),F.dispose()}}var NX=new Z9,qX=new w8(1,1),GX=new DQ(1),EX=new YQ,FX=new OW,OX=new RQ,dZ=[],uZ=[],cZ=new Float32Array(16),nZ=new Float32Array(9),sZ=new Float32Array(4);function w7(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let K=Q*$,Z=dZ[K];if(Z===void 0)Z=new Float32Array(K),dZ[K]=Z;if(Q!==0){W.toArray(Z,0);for(let X=1,H=0;X!==Q;++X)H+=$,J[X].toArray(Z,H)}return Z}function Q9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function $9(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function TQ(J,Q){let $=uZ[Q];if($===void 0)$=new Int32Array(Q),uZ[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function L5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function k5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Q9($,Q))return;J.uniform2fv(this.addr,Q),$9($,Q)}}function I5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(Q9($,Q))return;J.uniform3fv(this.addr,Q),$9($,Q)}}function A5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Q9($,Q))return;J.uniform4fv(this.addr,Q),$9($,Q)}}function B5(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(Q9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),$9($,Q)}else{if(Q9($,W))return;sZ.set(W),J.uniformMatrix2fv(this.addr,!1,sZ),$9($,W)}}function _5(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(Q9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),$9($,Q)}else{if(Q9($,W))return;nZ.set(W),J.uniformMatrix3fv(this.addr,!1,nZ),$9($,W)}}function z5(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(Q9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),$9($,Q)}else{if(Q9($,W))return;cZ.set(W),J.uniformMatrix4fv(this.addr,!1,cZ),$9($,W)}}function C5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function P5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Q9($,Q))return;J.uniform2iv(this.addr,Q),$9($,Q)}}function w5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Q9($,Q))return;J.uniform3iv(this.addr,Q),$9($,Q)}}function T5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Q9($,Q))return;J.uniform4iv(this.addr,Q),$9($,Q)}}function S5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function j5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Q9($,Q))return;J.uniform2uiv(this.addr,Q),$9($,Q)}}function v5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Q9($,Q))return;J.uniform3uiv(this.addr,Q),$9($,Q)}}function f5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Q9($,Q))return;J.uniform4uiv(this.addr,Q),$9($,Q)}}function SQ(J){if(J.version===0)J.compareFunction=NW,J.needsUpdate=!0;return J}function y5(J,Q,$){let W=this.cache,K=$.allocateTextureUnit();if(W[0]!==K)J.uniform1i(this.addr,K),W[0]=K;let Z;if(this.type===J.SAMPLER_2D_SHADOW)Z=SQ(qX);else Z=NX;$.setTexture2D(Q||Z,K)}function h5(J,Q,$){let W=this.cache,K=$.allocateTextureUnit();if(W[0]!==K)J.uniform1i(this.addr,K),W[0]=K;$.setTexture3D(Q||FX,K)}function b5(J,Q,$){let W=this.cache,K=$.allocateTextureUnit();if(W[0]!==K)J.uniform1i(this.addr,K),W[0]=K;let Z;if(this.type===J.SAMPLER_CUBE_SHADOW)Z=SQ(GX);else Z=OX;$.setTextureCube(Q||Z,K)}function x5(J,Q,$){let W=this.cache,K=$.allocateTextureUnit();if(W[0]!==K)J.uniform1i(this.addr,K),W[0]=K;$.setTexture2DArray(Q||EX,K)}function g5(J){switch(J){case 5126:return L5;case 35664:return k5;case 35665:return I5;case 35666:return A5;case 35674:return B5;case 35675:return _5;case 35676:return z5;case 5124:case 35670:return C5;case 35667:case 35671:return P5;case 35668:case 35672:return w5;case 35669:case 35673:return T5;case 5125:return S5;case 36294:return j5;case 36295:return v5;case 36296:return f5;case 35678:case 36198:case 36298:case 36306:case 35682:return y5;case 35679:case 36299:case 36307:return h5;case 35680:case 36300:case 36308:case 36293:return b5;case 36289:case 36303:case 36311:case 36292:return x5}}function p5(J,Q){J.uniform1fv(this.addr,Q)}function m5(J,Q){let $=w7(Q,this.size,2);J.uniform2fv(this.addr,$)}function l5(J,Q){let $=w7(Q,this.size,3);J.uniform3fv(this.addr,$)}function d5(J,Q){let $=w7(Q,this.size,4);J.uniform4fv(this.addr,$)}function u5(J,Q){let $=w7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function c5(J,Q){let $=w7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function n5(J,Q){let $=w7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function s5(J,Q){J.uniform1iv(this.addr,Q)}function i5(J,Q){J.uniform2iv(this.addr,Q)}function o5(J,Q){J.uniform3iv(this.addr,Q)}function a5(J,Q){J.uniform4iv(this.addr,Q)}function r5(J,Q){J.uniform1uiv(this.addr,Q)}function t5(J,Q){J.uniform2uiv(this.addr,Q)}function e5(J,Q){J.uniform3uiv(this.addr,Q)}function JN(J,Q){J.uniform4uiv(this.addr,Q)}function QN(J,Q,$){let W=this.cache,K=Q.length,Z=TQ($,K);if(!Q9(W,Z))J.uniform1iv(this.addr,Z),$9(W,Z);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=SQ(qX);else X=NX;for(let H=0;H!==K;++H)$.setTexture2D(Q[H]||X,Z[H])}function $N(J,Q,$){let W=this.cache,K=Q.length,Z=TQ($,K);if(!Q9(W,Z))J.uniform1iv(this.addr,Z),$9(W,Z);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||FX,Z[X])}function WN(J,Q,$){let W=this.cache,K=Q.length,Z=TQ($,K);if(!Q9(W,Z))J.uniform1iv(this.addr,Z),$9(W,Z);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=SQ(GX);else X=OX;for(let H=0;H!==K;++H)$.setTextureCube(Q[H]||X,Z[H])}function KN(J,Q,$){let W=this.cache,K=Q.length,Z=TQ($,K);if(!Q9(W,Z))J.uniform1iv(this.addr,Z),$9(W,Z);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||EX,Z[X])}function ZN(J){switch(J){case 5126:return p5;case 35664:return m5;case 35665:return l5;case 35666:return d5;case 35674:return u5;case 35675:return c5;case 35676:return n5;case 5124:case 35670:return s5;case 35667:case 35671:return i5;case 35668:case 35672:return o5;case 35669:case 35673:return a5;case 5125:return r5;case 36294:return t5;case 36295:return e5;case 36296:return JN;case 35678:case 36198:case 36298:case 36306:case 35682:return QN;case 35679:case 36299:case 36307:return $N;case 35680:case 36300:case 36308:case 36293:return WN;case 36289:case 36303:case 36311:case 36292:return KN}}class RX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=g5(Q.type)}}class DX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=ZN(Q.type)}}class VX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let K=0,Z=W.length;K!==Z;++K){let X=W[K];X.setValue(J,Q[X.id],$)}}}var hW=/(\w+)(\])?(\[|\.)?/g;function iZ(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function XN(J,Q,$){let W=J.name,K=W.length;hW.lastIndex=0;while(!0){let Z=hW.exec(W),X=hW.lastIndex,H=Z[1],U=Z[2]==="]",Y=Z[3];if(U)H=H|0;if(Y===void 0||Y==="["&&X+2===K){iZ($,Y===void 0?new RX(H,J,Q):new DX(H,J,Q));break}else{let F=$.map[H];if(F===void 0)F=new VX(H),iZ($,F);$=F}}}class N6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let X=J.getActiveUniform(Q,Z),H=J.getUniformLocation(Q,X.name);XN(X,H,this)}let W=[],K=[];for(let Z of this.seq)if(Z.type===J.SAMPLER_2D_SHADOW||Z.type===J.SAMPLER_CUBE_SHADOW||Z.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(Z);else K.push(Z);if(W.length>0)this.seq=W.concat(K)}setValue(J,Q,$,W){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let K=0,Z=Q.length;K!==Z;++K){let X=Q[K],H=$[X.id];if(H.needsUpdate!==!1)X.setValue(J,H.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,K=J.length;W!==K;++W){let Z=J[W];if(Z.id in Q)$.push(Z)}return $}}function oZ(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var YN=37297,HN=0;function UN(J,Q){let $=J.split(`
`),W=[],K=Math.max(Q-6,0),Z=Math.min(Q+6,$.length);for(let X=K;X<Z;X++){let H=X+1;W.push(`${H===Q?">":" "} ${H}: ${$[X]}`)}return W.join(`
`)}var aZ=new r0;function NN(J){YJ._getMatrix(aZ,YJ.workingColorSpace,J);let Q=`mat3( ${aZ.elements.map(($)=>$.toFixed(4))} )`;switch(YJ.getTransfer(J)){case YW:return[Q,"LinearTransferOETF"];case zJ:return[Q,"sRGBTransferOETF"];default:return n0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function rZ(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),Z=(J.getShaderInfoLog(Q)||"").trim();if(W&&Z==="")return"";let X=/ERROR: 0:(\d+)/.exec(Z);if(X){let H=parseInt(X[1]);return $.toUpperCase()+`

`+Z+`

`+UN(J.getShaderSource(Q),H)}else return Z}function qN(J,Q){let $=NN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GN={[D$]:"Linear",[V$]:"Reinhard",[M$]:"Cineon",[o7]:"ACESFilmic",[k$]:"AgX",[I$]:"Neutral",[L$]:"Custom"};function EN(J,Q){let $=GN[Q];if($===void 0)return n0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var CQ=new b;function FN(){YJ.getLuminanceCoefficients(CQ);let J=CQ.x.toFixed(4),Q=CQ.y.toFixed(4),$=CQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ON(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(U6).join(`
`)}function RN(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function DN(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<W;K++){let Z=J.getActiveAttrib(Q,K),X=Z.name,H=1;if(Z.type===J.FLOAT_MAT2)H=2;if(Z.type===J.FLOAT_MAT3)H=3;if(Z.type===J.FLOAT_MAT4)H=4;$[X]={type:Z.type,location:J.getAttribLocation(Q,X),locationSize:H}}return $}function U6(J){return J!==""}function tZ(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function eZ(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var VN=/^[ \t]*#include +<([\w\d./]+)>/gm;function xW(J){return J.replace(VN,MN)}function MN(J,Q){let $=QJ[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return xW($)}var LN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function JX(J){return J.replace(LN,kN)}function kN(J,Q,$,W){let K="";for(let Z=parseInt(Q);Z<parseInt($);Z++)K+=W.replace(/\[\s*i\s*\]/g,"[ "+Z+" ]").replace(/UNROLLED_LOOP_INDEX/g,Z);return K}function QX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var IN={[s7]:"SHADOWMAP_TYPE_PCF",[k7]:"SHADOWMAP_TYPE_VSM"};function AN(J){return IN[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BN={[B7]:"ENVMAP_MODE_REFRACTION"};function _N(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return BN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zN={[ZZ]:"ENVMAP_BLENDING_MULTIPLY",[XZ]:"ENVMAP_BLENDING_MIX",[YZ]:"ENVMAP_BLENDING_ADD"};function CN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return zN[J.combine]||"ENVMAP_BLENDING_NONE"}function PN(J,Q,$,W){let K=J.getContext(),Z=$.defines,X=$.vertexShader,H=$.fragmentShader,U=AN($),Y=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=_N($),F=CN($),q=ON($),R=RN(Z),V=K.createProgram(),A,G,N=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(U6).join(`
`),A.length>0)A+=`
`;if(G=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(U6).join(`
`),G.length>0)G+=`
`}else A=[QX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(U6).join(`
`),G=[QX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+Y:"",$.envMap?"#define "+E:"",$.envMap?"#define "+F:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==r9?"#define TONE_MAPPING":"",$.toneMapping!==r9?QJ.tonemapping_pars_fragment:"",$.toneMapping!==r9?EN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",QJ.colorspace_pars_fragment,qN("linearToOutputTexel",$.outputColorSpace),FN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(U6).join(`
`);if(X=xW(X),X=tZ(X,$),X=eZ(X,$),H=xW(H),H=tZ(H,$),H=eZ(H,$),X=JX(X),H=JX(H),$.isRawShaderMaterial!==!0)N=`#version 300 es
`,A=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,G=["#define varying in",$.glslVersion===qW?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===qW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+G;let _=N+A+X,z=N+G+H,B=oZ(K,K.VERTEX_SHADER,_),P=oZ(K,K.FRAGMENT_SHADER,z);if(K.attachShader(V,B),K.attachShader(V,P),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function j(c){if(J.debug.checkShaderErrors){let f=K.getProgramInfoLog(V)||"",d=K.getShaderInfoLog(B)||"",t=K.getShaderInfoLog(P)||"",w=f.trim(),a=d.trim(),K0=t.trim(),u=!0,O0=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(u=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,B,P);else{let r=rZ(K,B,"vertex"),Y0=rZ(K,P,"fragment");i0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+c.name+`
Material Type: `+c.type+`

Program Info Log: `+w+`
`+r+`
`+Y0)}else if(w!=="")n0("WebGLProgram: Program Info Log:",w);else if(a===""||K0==="")O0=!1;if(O0)c.diagnostics={runnable:u,programLog:w,vertexShader:{log:a,prefix:A},fragmentShader:{log:K0,prefix:G}}}K.deleteShader(B),K.deleteShader(P),O=new N6(K,V),k=DN(K,V)}let O;this.getUniforms=function(){if(O===void 0)j(this);return O};let k;this.getAttributes=function(){if(k===void 0)j(this);return k};let S=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=K.getProgramParameter(V,YN);return S},this.destroy=function(){W.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=HN++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=B,this.fragmentShader=P,this}var wN=0;class MX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new LX(J),Q.set(J,$);return $}}class LX{constructor(J){this.id=wN++,this.code=J,this.usedTimes=0}}function TN(J){return J===u8||J===KQ||J===ZQ}function SN(J,Q,$,W,K,Z){let X=new HQ,H=new MX,U=new Set,Y=[],E=new Map,F=W.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(O){if(U.add(O),O===0)return"uv";return`uv${O}`}function V(O,k,S,c,f,d){let t=c.fog,w=f.geometry,a=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?c.environment:null,K0=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,u=Q.get(O.envMap||a,K0),O0=q[O.type],r=W.precision;if(O.precision!==null){if(r=W.getMaxPrecision(O.precision),r!==O.precision)n0("WebGLProgram.getParameters:",O.precision,"not supported, using",r,"instead.")}let Y0=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,F0=Y0!==void 0?Y0.length:0,v0=0;if(w.morphAttributes.position!==void 0)v0=1;if(w.morphAttributes.normal!==void 0)v0=2;if(w.morphAttributes.color!==void 0)v0=3;let $0,G0,C0,g0;if(O0){let s=J8[O0];$0=s.vertexShader,G0=s.fragmentShader}else{$0=O.vertexShader,G0=O.fragmentShader;let s=H.getVertexShaderStage(O),FJ=H.getFragmentShaderStage(O);H.update(O,s,FJ),C0=s.id,g0=FJ.id}let m0=J.getRenderTarget(),S0=J.state.buffers.depth.getReversed(),EJ=f.isInstancedMesh===!0,JJ=f.isBatchedMesh===!0,o0=!!O.map,BJ=!!O.matcap,XJ=!!u,pJ=XJ&&u.isPMREMTexture===!0,TJ=!!O.aoMap,E9=!!O.lightMap,Y9=!!O.bumpMap&&O.wireframe===!1,uJ=!!O.normalMap,sJ=!!O.displacementMap,iJ=!!O.emissiveMap,F9=!!O.metalnessMap,L9=!!O.roughnessMap,x=O.anisotropy>0,k9=O.clearcoat>0,RJ=O.diffuseRoughness>0,hJ=O.dispersion>0,A0=O.retroreflectivity>0,kJ=O.iridescence>0,l0=O.sheen>0,s0=O.transmission>0,cJ=x&&!!O.anisotropyMap,C=k9&&!!O.clearcoatMap,D=k9&&!!O.clearcoatNormalMap,p=k9&&!!O.clearcoatRoughnessMap,Z0=RJ&&!!O.diffuseRoughnessMap,W0=kJ&&!!O.iridescenceMap,R0=kJ&&!!O.iridescenceThicknessMap,M0=l0&&!!O.sheenColorMap,i=l0&&!!O.sheenRoughnessMap,e=!!O.specularMap,E0=!!O.specularColorMap,v=!!O.specularIntensityMap,Q0=s0&&!!O.transmissionMap,o=s0&&!!O.thicknessMap,q0=!!O.gradientMap,T=!!O.alphaMap,U0=O.alphaTest>0,P0=!!O.alphaHash,B0=!!O.extensions,L0=r9;if(O.toneMapped){if(m0===null||m0.isXRRenderTarget===!0)L0=J.toneMapping}let h0=pJ?u.isCompressedCubeTexture?u.image[0].mipmaps:u.mipmaps:null,u0={shaderID:O0,shaderType:O.type,shaderName:O.name,vertexShader:$0,fragmentShader:G0,defines:O.defines,customVertexShaderID:C0,customFragmentShaderID:g0,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:r,batching:JJ,batchingColor:JJ&&f._colorsTexture!==null,instancing:EJ,instancingColor:EJ&&f.instanceColor!==null,instancingMorph:EJ&&f.morphTexture!==null,outputColorSpace:m0===null?J.outputColorSpace:m0.isXRRenderTarget===!0?m0.texture.colorSpace:YJ.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:o0,matcap:BJ,envMap:XJ,envMapMode:XJ&&u.mapping,envMapPMREM:pJ,envMapMaxLod:pJ?h0.length-1:null,envMapSize:pJ?h0[0].width:null,aoMap:TJ,lightMap:E9,bumpMap:Y9,normalMap:uJ,displacementMap:sJ,emissiveMap:iJ,normalMapObjectSpace:uJ&&O.normalMapType===DZ,normalMapTangentSpace:uJ&&O.normalMapType===ZW,packedNormalMap:uJ&&O.normalMapType===ZW&&TN(O.normalMap.format),metalnessMap:F9,roughnessMap:L9,anisotropy:x,anisotropyMap:cJ,clearcoat:k9,clearcoatMap:C,clearcoatNormalMap:D,clearcoatRoughnessMap:p,diffuseRoughness:RJ,diffuseRoughnessMap:Z0,dispersion:hJ,retroreflection:A0,iridescence:kJ,iridescenceMap:W0,iridescenceThicknessMap:R0,sheen:l0,sheenColorMap:M0,sheenRoughnessMap:i,specularMap:e,specularColorMap:E0,specularIntensityMap:v,transmission:s0,transmissionMap:Q0,thicknessMap:o,gradientMap:q0,opaque:O.transparent===!1&&O.blending===i7&&O.alphaToCoverage===!1,alphaMap:T,alphaTest:U0,alphaHash:P0,combine:O.combine,mapUv:o0&&R(O.map.channel),aoMapUv:TJ&&R(O.aoMap.channel),lightMapUv:E9&&R(O.lightMap.channel),bumpMapUv:Y9&&R(O.bumpMap.channel),normalMapUv:uJ&&R(O.normalMap.channel),displacementMapUv:sJ&&R(O.displacementMap.channel),emissiveMapUv:iJ&&R(O.emissiveMap.channel),metalnessMapUv:F9&&R(O.metalnessMap.channel),roughnessMapUv:L9&&R(O.roughnessMap.channel),anisotropyMapUv:cJ&&R(O.anisotropyMap.channel),clearcoatMapUv:C&&R(O.clearcoatMap.channel),clearcoatNormalMapUv:D&&R(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&R(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&R(O.diffuseRoughnessMap.channel),iridescenceMapUv:W0&&R(O.iridescenceMap.channel),iridescenceThicknessMapUv:R0&&R(O.iridescenceThicknessMap.channel),sheenColorMapUv:M0&&R(O.sheenColorMap.channel),sheenRoughnessMapUv:i&&R(O.sheenRoughnessMap.channel),specularMapUv:e&&R(O.specularMap.channel),specularColorMapUv:E0&&R(O.specularColorMap.channel),specularIntensityMapUv:v&&R(O.specularIntensityMap.channel),transmissionMapUv:Q0&&R(O.transmissionMap.channel),thicknessMapUv:o&&R(O.thicknessMap.channel),alphaMapUv:T&&R(O.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(uJ||x),vertexNormals:!!w.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!w.attributes.uv&&(o0||T),fog:!!t,useFog:O.fog===!0,fogExp2:!!t&&t.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||w.attributes.normal===void 0&&uJ===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:S0,skinning:f.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:F0,morphTextureStride:v0,numSunLights:k.sun.length,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numSunLightShadows:k.sunShadowMap.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numLightProbeGrids:d.filter((s)=>s.texture!==null).length,numClippingPlanes:Z.numPlanes,numClipIntersection:Z.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:L0,decodeVideoTexture:o0&&O.map.isVideoTexture===!0&&YJ.getTransfer(O.map.colorSpace)===zJ,decodeVideoTextureEmissive:iJ&&O.emissiveMap.isVideoTexture===!0&&YJ.getTransfer(O.emissiveMap.colorSpace)===zJ,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===X9,flipSided:O.side===M9,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:B0&&O.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B0&&O.extensions.multiDraw===!0||JJ)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return u0.vertexUv1s=U.has(1),u0.vertexUv2s=U.has(2),u0.vertexUv3s=U.has(3),U.clear(),u0}function A(O){let k=[];if(O.shaderID)k.push(O.shaderID);else k.push(O.customVertexShaderID),k.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let S in O.defines)k.push(S),k.push(O.defines[S]);if(O.isRawShaderMaterial===!1)G(k,O),N(k,O),k.push(J.outputColorSpace);return k.push(O.customProgramCacheKey),k.join()}function G(O,k){O.push(k.precision),O.push(k.outputColorSpace),O.push(k.envMapMode),O.push(k.envMapPMREM),O.push(k.envMapMaxLod),O.push(k.envMapSize),O.push(k.mapUv),O.push(k.alphaMapUv),O.push(k.lightMapUv),O.push(k.aoMapUv),O.push(k.bumpMapUv),O.push(k.normalMapUv),O.push(k.displacementMapUv),O.push(k.emissiveMapUv),O.push(k.metalnessMapUv),O.push(k.roughnessMapUv),O.push(k.anisotropyMapUv),O.push(k.clearcoatMapUv),O.push(k.clearcoatNormalMapUv),O.push(k.clearcoatRoughnessMapUv),O.push(k.diffuseRoughnessMapUv),O.push(k.iridescenceMapUv),O.push(k.iridescenceThicknessMapUv),O.push(k.sheenColorMapUv),O.push(k.sheenRoughnessMapUv),O.push(k.specularMapUv),O.push(k.specularColorMapUv),O.push(k.specularIntensityMapUv),O.push(k.transmissionMapUv),O.push(k.thicknessMapUv),O.push(k.combine),O.push(k.fogExp2),O.push(k.sizeAttenuation),O.push(k.morphTargetsCount),O.push(k.numSunLights),O.push(k.numDirLights),O.push(k.numPointLights),O.push(k.numSpotLights),O.push(k.numSpotLightMaps),O.push(k.numHemiLights),O.push(k.numRectAreaLights),O.push(k.numSunLightShadows),O.push(k.numDirLightShadows),O.push(k.numPointLightShadows),O.push(k.numSpotLightShadows),O.push(k.numSpotLightShadowsWithMaps),O.push(k.numLightProbes),O.push(k.numLightProbeGrids),O.push(k.shadowMapType),O.push(k.toneMapping),O.push(k.numClippingPlanes),O.push(k.numClipIntersection),O.push(k.depthPacking)}function N(O,k){if(X.disableAll(),k.instancing)X.enable(0);if(k.instancingColor)X.enable(1);if(k.instancingMorph)X.enable(2);if(k.matcap)X.enable(3);if(k.envMap)X.enable(4);if(k.normalMapObjectSpace)X.enable(5);if(k.normalMapTangentSpace)X.enable(6);if(k.clearcoat)X.enable(7);if(k.iridescence)X.enable(8);if(k.alphaTest)X.enable(9);if(k.vertexColors)X.enable(10);if(k.vertexAlphas)X.enable(11);if(k.vertexUv1s)X.enable(12);if(k.vertexUv2s)X.enable(13);if(k.vertexUv3s)X.enable(14);if(k.vertexTangents)X.enable(15);if(k.anisotropy)X.enable(16);if(k.alphaHash)X.enable(17);if(k.batching)X.enable(18);if(k.dispersion)X.enable(19);if(k.retroreflection)X.enable(24);if(k.diffuseRoughness)X.enable(25);if(k.batchingColor)X.enable(20);if(k.gradientMap)X.enable(21);if(k.packedNormalMap)X.enable(22);if(k.vertexNormals)X.enable(23);if(O.push(X.mask),X.disableAll(),k.fog)X.enable(0);if(k.useFog)X.enable(1);if(k.flatShading)X.enable(2);if(k.logarithmicDepthBuffer)X.enable(3);if(k.reversedDepthBuffer)X.enable(4);if(k.skinning)X.enable(5);if(k.morphTargets)X.enable(6);if(k.morphNormals)X.enable(7);if(k.morphColors)X.enable(8);if(k.premultipliedAlpha)X.enable(9);if(k.shadowMapEnabled)X.enable(10);if(k.doubleSided)X.enable(11);if(k.flipSided)X.enable(12);if(k.useDepthPacking)X.enable(13);if(k.dithering)X.enable(14);if(k.transmission)X.enable(15);if(k.sheen)X.enable(16);if(k.opaque)X.enable(17);if(k.pointsUvs)X.enable(18);if(k.decodeVideoTexture)X.enable(19);if(k.decodeVideoTextureEmissive)X.enable(20);if(k.alphaToCoverage)X.enable(21);if(k.numLightProbeGrids>0)X.enable(22);if(k.hasPositionAttribute)X.enable(23);O.push(X.mask)}function _(O){let k=q[O.type],S;if(k){let c=J8[k];S=jZ.clone(c.uniforms)}else S=O.uniforms;return S}function z(O,k){let S=E.get(k);if(S!==void 0)++S.usedTimes;else S=new PN(J,k,O,K),Y.push(S),E.set(k,S);return S}function B(O){if(--O.usedTimes===0){let k=Y.indexOf(O);Y[k]=Y[Y.length-1],Y.pop(),E.delete(O.cacheKey),O.destroy()}}function P(O){H.remove(O)}function j(){H.dispose()}return{getParameters:V,getProgramCacheKey:A,getUniforms:_,acquireProgram:z,releaseProgram:B,releaseShaderCache:P,programs:Y,dispose:j}}function jN(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let H=J.get(X);if(H===void 0)H={},J.set(X,H);return H}function W(X){J.delete(X)}function K(X,H,U){J.get(X)[H]=U}function Z(){J=new WeakMap}return{has:Q,get:$,remove:W,update:K,dispose:Z}}function vN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function $X(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function WX(){let J=[],Q=0,$=[],W=[],K=[];function Z(){Q=0,$.length=0,W.length=0,K.length=0}function X(q){let R=0;if(q.isInstancedMesh)R+=2;if(q.isSkinnedMesh)R+=1;return R}function H(q,R,V,A,G,N){let _=J[Q];if(_===void 0)_={id:q.id,object:q,geometry:R,material:V,materialVariant:X(q),groupOrder:A,renderOrder:q.renderOrder,z:G,group:N},J[Q]=_;else _.id=q.id,_.object=q,_.geometry=R,_.material=V,_.materialVariant=X(q),_.groupOrder=A,_.renderOrder=q.renderOrder,_.z=G,_.group=N;return Q++,_}function U(q,R,V,A,G,N,_){if(_.reversedDepth===!0)G=-G;let z=H(q,R,V,A,G,N);if(V.transmission>0)W.push(z);else if(V.transparent===!0)K.push(z);else $.push(z)}function Y(q,R,V,A,G,N){let _=H(q,R,V,A,G,N);if(V.transmission>0)W.unshift(_);else if(V.transparent===!0)K.unshift(_);else $.unshift(_)}function E(q,R){if($.length>1)$.sort(q||vN);if(W.length>1)W.sort(R||$X);if(K.length>1)K.sort(R||$X)}function F(){for(let q=Q,R=J.length;q<R;q++){let V=J[q];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:W,transparent:K,init:Z,push:U,unshift:Y,finish:F,sort:E}}function fN(){let J=new WeakMap;function Q(W,K){let Z=J.get(W),X;if(Z===void 0)X=new WX,J.set(W,[X]);else if(K>=Z.length)X=new WX,Z.push(X);else X=Z[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function yN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new b,color:new t0};break;case"SpotLight":$={position:new b,direction:new b,color:new t0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new b,color:new t0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new b,skyColor:new t0,groundColor:new t0};break;case"RectAreaLight":$={color:new t0,position:new b,halfWidth:new b,halfHeight:new b};break}return J[Q.id]=$,$}}}function hN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var bN=0;function xN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function gN(J){let Q=new yN,$=hN(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Y=0;Y<9;Y++)W.probe.push(new b);let K=new b,Z=new PJ,X=new PJ;function H(Y){let E=0,F=0,q=0;for(let d=0;d<9;d++)W.probe[d].set(0,0,0);let R=0,V=0,A=0,G=0,N=0,_=0,z=0,B=0,P=0,j=0,O=0,k=0,S=0,c=0;Y.sort(xN);for(let d=0,t=Y.length;d<t;d++){let w=Y[d],a=w.color,K0=w.intensity,u=w.distance,O0=null;if(w.shadow&&w.shadow.map)if(w.shadow.map.texture.format===u8)O0=w.shadow.map.texture;else O0=w.shadow.map.depthTexture||w.shadow.map.texture;if(w.isAmbientLight)E+=a.r*K0,F+=a.g*K0,q+=a.b*K0;else if(w.isLightProbe){for(let r=0;r<9;r++)W.probe[r].addScaledVector(w.sh.coefficients[r],K0);c++}else if(w.isSunLight){let r=Q.get(w);if(r.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y0=w.shadow,F0=$.get(w);F0.shadowIntensity=Y0.intensity,F0.shadowBias=Y0.bias,F0.shadowNormalBias=Y0.normalBias,F0.shadowRadius=Y0.radius,F0.shadowMapSize.copy(Y0.mapSize).multiply(Y0.getFrameExtents()),W.sunShadow[V]=F0,W.sunShadowMap[V]=O0;let v0=Y0.getViewportCount();for(let $0=0;$0<v0;$0++)W.sunShadowMatrix[A+$0]=Y0.getMatrix($0),W.sunShadowCascade[A+$0]=Y0._cascadeData[$0];A+=v0,V++}W.sun[R]=r,R++}else if(w.isDirectionalLight){let r=Q.get(w);if(r.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y0=w.shadow,F0=$.get(w);F0.shadowIntensity=Y0.intensity,F0.shadowBias=Y0.bias,F0.shadowNormalBias=Y0.normalBias,F0.shadowRadius=Y0.radius,F0.shadowMapSize=Y0.mapSize,W.directionalShadow[G]=F0,W.directionalShadowMap[G]=O0,W.directionalShadowMatrix[G]=w.shadow.matrix,P++}W.directional[G]=r,G++}else if(w.isSpotLight){let r=Q.get(w);r.position.setFromMatrixPosition(w.matrixWorld),r.color.copy(a).multiplyScalar(K0),r.distance=u,r.coneCos=Math.cos(w.angle),r.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),r.decay=w.decay,W.spot[_]=r;let Y0=w.shadow;if(w.map){if(W.spotLightMap[k]=w.map,k++,Y0.updateMatrices(w),w.castShadow)S++}if(W.spotLightMatrix[_]=Y0.matrix,w.castShadow){let F0=$.get(w);F0.shadowIntensity=Y0.intensity,F0.shadowBias=Y0.bias,F0.shadowNormalBias=Y0.normalBias,F0.shadowRadius=Y0.radius,F0.shadowMapSize=Y0.mapSize,W.spotShadow[_]=F0,W.spotShadowMap[_]=O0,O++}_++}else if(w.isRectAreaLight){let r=Q.get(w);r.color.copy(a).multiplyScalar(K0),r.halfWidth.set(w.width*0.5,0,0),r.halfHeight.set(0,w.height*0.5,0),W.rectArea[z]=r,z++}else if(w.isPointLight){let r=Q.get(w);if(r.color.copy(w.color).multiplyScalar(w.intensity),r.distance=w.distance,r.decay=w.decay,w.castShadow){let Y0=w.shadow,F0=$.get(w);F0.shadowIntensity=Y0.intensity,F0.shadowBias=Y0.bias,F0.shadowNormalBias=Y0.normalBias,F0.shadowRadius=Y0.radius,F0.shadowMapSize=Y0.mapSize,F0.shadowCameraNear=Y0.camera.near,F0.shadowCameraFar=Y0.camera.far,W.pointShadow[N]=F0,W.pointShadowMap[N]=O0,W.pointShadowMatrix[N]=w.shadow.matrix,j++}W.point[N]=r,N++}else if(w.isHemisphereLight){let r=Q.get(w);r.skyColor.copy(w.color).multiplyScalar(K0),r.groundColor.copy(w.groundColor).multiplyScalar(K0),W.hemi[B]=r,B++}}if(z>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=z0.LTC_FLOAT_1,W.rectAreaLTC2=z0.LTC_FLOAT_2;else W.rectAreaLTC1=z0.LTC_HALF_1,W.rectAreaLTC2=z0.LTC_HALF_2;W.ambient[0]=E,W.ambient[1]=F,W.ambient[2]=q;let f=W.hash;if(f.sunLength!==R||f.directionalLength!==G||f.pointLength!==N||f.spotLength!==_||f.rectAreaLength!==z||f.hemiLength!==B||f.numSunShadows!==V||f.numDirectionalShadows!==P||f.numPointShadows!==j||f.numSpotShadows!==O||f.numSpotMaps!==k||f.numLightProbes!==c)W.sun.length=R,W.directional.length=G,W.spot.length=_,W.rectArea.length=z,W.point.length=N,W.hemi.length=B,W.sunShadow.length=V,W.sunShadowMap.length=V,W.sunShadowMatrix.length=A,W.sunShadowCascade.length=A,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=j,W.pointShadowMap.length=j,W.pointShadowMatrix.length=j,W.spotShadow.length=O,W.spotShadowMap.length=O,W.spotLightMatrix.length=O+k-S,W.spotLightMap.length=k,W.numSpotLightShadowsWithMaps=S,W.numLightProbes=c,f.sunLength=R,f.directionalLength=G,f.pointLength=N,f.spotLength=_,f.rectAreaLength=z,f.hemiLength=B,f.numSunShadows=V,f.numDirectionalShadows=P,f.numPointShadows=j,f.numSpotShadows=O,f.numSpotMaps=k,f.numLightProbes=c,W.version=bN++}function U(Y,E){let F=0,q=0,R=0,V=0,A=0,G=0,N=E.matrixWorldInverse;for(let _=0,z=Y.length;_<z;_++){let B=Y[_];if(B.isSunLight){let P=W.sun[F];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(N),F++}else if(B.isDirectionalLight){let P=W.directional[q];P.direction.setFromMatrixPosition(B.matrixWorld),K.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(N),q++}else if(B.isSpotLight){let P=W.spot[V];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(N),P.direction.setFromMatrixPosition(B.matrixWorld),K.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(N),V++}else if(B.isRectAreaLight){let P=W.rectArea[A];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(N),X.identity(),Z.copy(B.matrixWorld),Z.premultiply(N),X.extractRotation(Z),P.halfWidth.set(B.width*0.5,0,0),P.halfHeight.set(0,B.height*0.5,0),P.halfWidth.applyMatrix4(X),P.halfHeight.applyMatrix4(X),A++}else if(B.isPointLight){let P=W.point[R];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(N),R++}else if(B.isHemisphereLight){let P=W.hemi[G];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(N),G++}}}return{setup:H,setupView:U,state:W}}function KX(J){let Q=new gN(J),$=[],W=[],K=[];function Z(F){E.camera=F,$.length=0,W.length=0,K.length=0}function X(F){if(F.isLightProbeGrid)K.push(F);else $.push(F)}function H(F){W.push(F)}function U(){Q.setup($),K.sort((F,q)=>F.priority-q.priority||F.id-q.id)}function Y(F){Q.setupView($,F)}let E={lightsArray:$,shadowsArray:W,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:Z,state:E,setupLights:U,setupLightsView:Y,pushLight:X,pushShadow:H}}function pN(J){let Q=new WeakMap;function $(K,Z=0){let X=Q.get(K),H;if(X===void 0)H=new KX(J),Q.set(K,[H]);else if(Z>=X.length)H=new KX(J),X.push(H);else H=X[Z];return H}function W(){Q=new WeakMap}return{get:$,dispose:W}}var mN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lN=`uniform sampler2D shadow_pass;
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
}`,dN=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],uN=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],ZX=new PJ,H6=new b,bW=new b;function cN(J,Q,$){let W=new m8,K=new x0,Z=new x0,X=new gJ,H=new LW,U=new kW,Y={},E=$.maxTextureSize,F={[I7]:M9,[M9]:I7,[X9]:X9},q=new D8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new x0},radius:{value:4}},vertexShader:mN,fragmentShader:lN}),R=q.clone();R.defines.HORIZONTAL_PASS=1;let V=new rJ;V.setAttribute("position",new w9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new H0(V,q),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=s7;let N=this.type;this.render=function(j,O,k){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(j.length===0)return;if(this.type===SK)n0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=s7;let S=J.getRenderTarget(),c=J.getActiveCubeFace(),f=J.getActiveMipmapLevel(),d=J.state;if(d.setBlending(l8),d.buffers.depth.getReversed()===!0)d.buffers.color.setClear(0,0,0,0);else d.buffers.color.setClear(1,1,1,1);d.buffers.depth.setTest(!0),d.setScissorTest(!1);let t=N!==this.type;if(t)O.traverse(function(w){if(w.material)if(Array.isArray(w.material))w.material.forEach((a)=>a.needsUpdate=!0);else w.material.needsUpdate=!0});for(let w=0,a=j.length;w<a;w++){let K0=j[w],u=K0.shadow;if(u===void 0){n0("WebGLShadowMap:",K0,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;K.copy(u.mapSize);let O0=u.getFrameExtents();if(K.multiply(O0),Z.copy(u.mapSize),K.x>E||K.y>E){if(K.x>E)Z.x=Math.floor(E/O0.x),K.x=Z.x*O0.x,u.mapSize.x=Z.x;if(K.y>E)Z.y=Math.floor(E/O0.y),K.y=Z.y*O0.y,u.mapSize.y=Z.y}let r=J.state.buffers.depth.getReversed();if(u.camera._reversedDepth=r,u.map===null||t===!0){if(u.map!==null){if(u.map.depthTexture!==null)u.map.depthTexture.dispose(),u.map.depthTexture=null;u.map.dispose()}if(this.type===k7){if(K0.isPointLight){n0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new y9(K.x,K.y,{format:u8,type:t9,minFilter:f9,magFilter:f9,generateMipmaps:!1}),u.map.texture.name=K0.name+".shadowMap",u.map.depthTexture=new w8(K.x,K.y,N8),u.map.depthTexture.name=K0.name+".shadowMapDepth",u.map.depthTexture.format=_7,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_8,u.map.depthTexture.magFilter=_8}else{if(K0.isPointLight)u.map=new wQ(K.x),u.map.depthTexture=new DQ(K.x,C8);else u.map=new y9(K.x,K.y),u.map.depthTexture=new w8(K.x,K.y,C8);if(u.map.depthTexture.name=K0.name+".shadowMap",u.map.depthTexture.format=_7,this.type===s7)u.map.depthTexture.compareFunction=r?UW:HW,u.map.depthTexture.minFilter=f9,u.map.depthTexture.magFilter=f9;else u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_8,u.map.depthTexture.magFilter=_8}u.camera.updateProjectionMatrix()}if(u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==K.x||u.map.height!==K.y))u.map.setSize(K.x,K.y);let Y0=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();if(K0.isPointLight!==!0)u.updateMatrices(K0,k);let F0=(u.camera.layers.mask&4294967294)!==0?u.camera.layers:k.layers;for(let v0=0;v0<Y0;v0++){let $0=u.getCamera(v0);if(K0.isPointLight){let{camera:G0,matrix:C0}=u,g0=K0.distance||G0.far;if(g0!==G0.far)G0.far=g0,G0.updateProjectionMatrix();H6.setFromMatrixPosition(K0.matrixWorld),G0.position.copy(H6),bW.copy(G0.position),bW.add(dN[v0]),G0.up.copy(uN[v0]),G0.lookAt(bW),G0.updateMatrixWorld(),C0.makeTranslation(-H6.x,-H6.y,-H6.z),ZX.multiplyMatrices(G0.projectionMatrix,G0.matrixWorldInverse),u._frustum.setFromProjectionMatrix(ZX,G0.coordinateSystem,G0.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)J.setRenderTarget(u.map,v0),J.clear();else{if(v0===0)J.setRenderTarget(u.map),J.clear();let G0=u.getViewport(v0);X.set(Z.x*G0.x,Z.y*G0.y,Z.x*G0.z,Z.y*G0.w),d.viewport(X)}W=u.getFrustum(v0),B(O,k,$0,K0,F0,this.type)}if(u.isPointLightShadow!==!0&&this.type===k7)_(u,k);u.needsUpdate=!1}N=this.type,G.needsUpdate=!1,J.setRenderTarget(S,c,f)};function _(j,O){let k=Q.update(A);if(q.defines.VSM_SAMPLES!==j.blurSamples)q.defines.VSM_SAMPLES=j.blurSamples,R.defines.VSM_SAMPLES=j.blurSamples,q.needsUpdate=!0,R.needsUpdate=!0;if(j.mapPass===null)j.mapPass=new y9(K.x,K.y,{format:u8,type:t9});else if(j.mapPass.width!==j.map.width||j.mapPass.height!==j.map.height)j.mapPass.setSize(j.map.width,j.map.height);q.uniforms.shadow_pass.value=j.map.depthTexture,q.uniforms.resolution.value.set(j.map.width,j.map.height),q.uniforms.radius.value=j.radius,J.setRenderTarget(j.mapPass),J.clear(),J.renderBufferDirect(O,null,k,q,A,null),R.uniforms.shadow_pass.value=j.mapPass.texture,R.uniforms.resolution.value.set(j.map.width,j.map.height),R.uniforms.radius.value=j.radius,J.setRenderTarget(j.map),J.clear(),J.renderBufferDirect(O,null,k,R,A,null)}function z(j,O,k,S){let c=null,f=k.isPointLight===!0?j.customDistanceMaterial:j.customDepthMaterial;if(f!==void 0)c=f;else if(c=k.isPointLight===!0?U:H,J.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let d=c.uuid,t=O.uuid,w=Y[d];if(w===void 0)w={},Y[d]=w;let a=w[t];if(a===void 0)a=c.clone(),w[t]=a,O.addEventListener("dispose",P);c=a}if(c.visible=O.visible,c.wireframe=O.wireframe,S===k7)c.side=O.shadowSide!==null?O.shadowSide:O.side;else c.side=O.shadowSide!==null?O.shadowSide:F[O.side];if(c.alphaMap=O.alphaMap,c.alphaTest=O.alphaToCoverage===!0?0.5:O.alphaTest,c.map=O.map,c.clipShadows=O.clipShadows,c.clippingPlanes=O.clippingPlanes,c.clipIntersection=O.clipIntersection,c.displacementMap=O.displacementMap,c.displacementScale=O.displacementScale,c.displacementBias=O.displacementBias,c.wireframeLinewidth=O.wireframeLinewidth,c.linewidth=O.linewidth,k.isPointLight===!0&&c.isMeshDistanceMaterial===!0){let d=J.properties.get(c);d.light=k}return c}function B(j,O,k,S,c,f){if(j.visible===!1)return;if(j.layers.test(c)&&(j.isMesh||j.isLine||j.isPoints)){if((j.castShadow||j.receiveShadow&&f===k7)&&(!j.frustumCulled||j.intersectsFrustum(W))){j.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,j.matrixWorld);let w=Q.update(j),a=j.material;if(Array.isArray(a)){let K0=w.groups;for(let u=0,O0=K0.length;u<O0;u++){let r=K0[u],Y0=a[r.materialIndex];if(Y0&&Y0.visible){let F0=z(j,Y0,S,f);j.onBeforeShadow(J,j,O,k,w,F0,r),J.renderBufferDirect(k,null,w,F0,j,r),j.onAfterShadow(J,j,O,k,w,F0,r)}}}else if(a.visible){let K0=z(j,a,S,f);j.onBeforeShadow(J,j,O,k,w,K0,null),J.renderBufferDirect(k,null,w,K0,j,null),j.onAfterShadow(J,j,O,k,w,K0,null)}}}let t=j.children;for(let w=0,a=t.length;w<a;w++)B(t[w],O,k,S,c,f)}function P(j){j.target.removeEventListener("dispose",P);for(let k in Y){let S=Y[k],c=j.target.uuid;if(c in S)S[c].dispose(),delete S[c]}}}function nN(J,Q){function $(){let v=!1,Q0=new gJ,o=null,q0=new gJ(0,0,0,0);return{setMask:function(T){if(o!==T&&!v)J.colorMask(T,T,T,T),o=T},setLocked:function(T){v=T},setClear:function(T,U0,P0,B0,L0){if(L0===!0)T*=B0,U0*=B0,P0*=B0;if(Q0.set(T,U0,P0,B0),q0.equals(Q0)===!1)J.clearColor(T,U0,P0,B0),q0.copy(Q0)},reset:function(){v=!1,o=null,q0.set(-1,0,0,0)}}}function W(){let v=!1,Q0=!1,o=null,q0=null,T=null;return{setReversed:function(U0){if(Q0!==U0){let P0=Q.get("EXT_clip_control");if(U0)P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.ZERO_TO_ONE_EXT);else P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.NEGATIVE_ONE_TO_ONE_EXT);Q0=U0;let B0=T;T=null,this.setClear(B0)}},getReversed:function(){return Q0},setTest:function(U0){if(U0)S0(J.DEPTH_TEST);else EJ(J.DEPTH_TEST)},setMask:function(U0){if(o!==U0&&!v)J.depthMask(U0),o=U0},setFunc:function(U0){if(Q0)U0=zZ[U0];if(q0!==U0){switch(U0){case tK:J.depthFunc(J.NEVER);break;case eK:J.depthFunc(J.ALWAYS);break;case JZ:J.depthFunc(J.LESS);break;case R$:J.depthFunc(J.LEQUAL);break;case QZ:J.depthFunc(J.EQUAL);break;case $Z:J.depthFunc(J.GEQUAL);break;case WZ:J.depthFunc(J.GREATER);break;case KZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}q0=U0}},setLocked:function(U0){v=U0},setClear:function(U0){if(T!==U0){if(T=U0,Q0)U0=1-U0;J.clearDepth(U0)}},reset:function(){v=!1,o=null,q0=null,T=null,Q0=!1}}}function K(){let v=!1,Q0=null,o=null,q0=null,T=null,U0=null,P0=null,B0=null,L0=null;return{setTest:function(h0){if(!v)if(h0)S0(J.STENCIL_TEST);else EJ(J.STENCIL_TEST)},setMask:function(h0){if(Q0!==h0&&!v)J.stencilMask(h0),Q0=h0},setFunc:function(h0,u0,s){if(o!==h0||q0!==u0||T!==s)J.stencilFunc(h0,u0,s),o=h0,q0=u0,T=s},setOp:function(h0,u0,s){if(U0!==h0||P0!==u0||B0!==s)J.stencilOp(h0,u0,s),U0=h0,P0=u0,B0=s},setLocked:function(h0){v=h0},setClear:function(h0){if(L0!==h0)J.clearStencil(h0),L0=h0},reset:function(){v=!1,Q0=null,o=null,q0=null,T=null,U0=null,P0=null,B0=null,L0=null}}}let Z=new $,X=new W,H=new K,U={},Y=new WeakMap,E={},F={},q={},R=new WeakMap,V=[],A=null,G=!1,N=null,_=null,z=null,B=null,P=null,j=null,O=null,k=new t0(0,0,0),S=0,c=!1,f=null,d=null,t=null,w=null,a=null,K0=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,O0=0,r=J.getParameter(J.VERSION);if(r.indexOf("WebGL")!==-1)O0=parseFloat(/^WebGL (\d)/.exec(r)[1]),u=O0>=1;else if(r.indexOf("OpenGL ES")!==-1)O0=parseFloat(/^OpenGL ES (\d)/.exec(r)[1]),u=O0>=2;let Y0=null,F0={},v0=J.getParameter(J.SCISSOR_BOX),$0=J.getParameter(J.VIEWPORT),G0=new gJ().fromArray(v0),C0=new gJ().fromArray($0);function g0(v,Q0,o,q0){let T=new Uint8Array(4),U0=J.createTexture();J.bindTexture(v,U0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let P0=0;P0<o;P0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(Q0,0,J.RGBA,1,1,q0,0,J.RGBA,J.UNSIGNED_BYTE,T);else J.texImage2D(Q0+P0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,T);return U0}let m0={};m0[J.TEXTURE_2D]=g0(J.TEXTURE_2D,J.TEXTURE_2D,1),m0[J.TEXTURE_CUBE_MAP]=g0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),m0[J.TEXTURE_2D_ARRAY]=g0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),m0[J.TEXTURE_3D]=g0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Z.setClear(0,0,0,1),X.setClear(1),H.setClear(0),S0(J.DEPTH_TEST),X.setFunc(R$),Y9(!1),uJ(G$),S0(J.CULL_FACE),TJ(l8);function S0(v){if(E[v]!==!0)J.enable(v),E[v]=!0}function EJ(v){if(E[v]!==!1)J.disable(v),E[v]=!1}function JJ(v,Q0){if(q[v]!==Q0){if(J.bindFramebuffer(v,Q0),q[v]=Q0,v===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=Q0;if(v===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=Q0;return!0}return!1}function o0(v,Q0){let o=V,q0=!1;if(v){if(o=R.get(Q0),o===void 0)o=[],R.set(Q0,o);let T=v.textures;if(o.length!==T.length||o[0]!==J.COLOR_ATTACHMENT0){for(let U0=0,P0=T.length;U0<P0;U0++)o[U0]=J.COLOR_ATTACHMENT0+U0;o.length=T.length,q0=!0}}else if(o[0]!==J.BACK)o[0]=J.BACK,q0=!0;if(q0)J.drawBuffers(o)}function BJ(v){if(A!==v)return J.useProgram(v),A=v,!0;return!1}let XJ={[A7]:J.FUNC_ADD,[vK]:J.FUNC_SUBTRACT,[fK]:J.FUNC_REVERSE_SUBTRACT};XJ[yK]=J.MIN,XJ[hK]=J.MAX;let pJ={[bK]:J.ZERO,[xK]:J.ONE,[gK]:J.SRC_COLOR,[mK]:J.SRC_ALPHA,[sK]:J.SRC_ALPHA_SATURATE,[cK]:J.DST_COLOR,[dK]:J.DST_ALPHA,[pK]:J.ONE_MINUS_SRC_COLOR,[lK]:J.ONE_MINUS_SRC_ALPHA,[nK]:J.ONE_MINUS_DST_COLOR,[uK]:J.ONE_MINUS_DST_ALPHA,[iK]:J.CONSTANT_COLOR,[oK]:J.ONE_MINUS_CONSTANT_COLOR,[aK]:J.CONSTANT_ALPHA,[rK]:J.ONE_MINUS_CONSTANT_ALPHA};function TJ(v,Q0,o,q0,T,U0,P0,B0,L0,h0){if(v===l8){if(G===!0)EJ(J.BLEND),G=!1;return}if(G===!1)S0(J.BLEND),G=!0;if(v!==jK){if(v!==N||h0!==c){if(_!==A7||P!==A7)J.blendEquation(J.FUNC_ADD),_=A7,P=A7;if(h0)switch(v){case i7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case E$:J.blendFunc(J.ONE,J.ONE);break;case F$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case O$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:i0("WebGLState: Invalid blending: ",v);break}else switch(v){case i7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case E$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case F$:i0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O$:i0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:i0("WebGLState: Invalid blending: ",v);break}z=null,B=null,j=null,O=null,k.set(0,0,0),S=0,N=v,c=h0}return}if(T=T||Q0,U0=U0||o,P0=P0||q0,Q0!==_||T!==P)J.blendEquationSeparate(XJ[Q0],XJ[T]),_=Q0,P=T;if(o!==z||q0!==B||U0!==j||P0!==O)J.blendFuncSeparate(pJ[o],pJ[q0],pJ[U0],pJ[P0]),z=o,B=q0,j=U0,O=P0;if(B0.equals(k)===!1||L0!==S)J.blendColor(B0.r,B0.g,B0.b,L0),k.copy(B0),S=L0;N=v,c=!1}function E9(v,Q0){v.side===X9?EJ(J.CULL_FACE):S0(J.CULL_FACE);let o=v.side===M9;if(Q0)o=!o;Y9(o),v.blending===i7&&v.transparent===!1?TJ(l8):TJ(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),X.setFunc(v.depthFunc),X.setTest(v.depthTest),X.setMask(v.depthWrite),Z.setMask(v.colorWrite);let q0=v.stencilWrite;if(H.setTest(q0),q0)H.setMask(v.stencilWriteMask),H.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),H.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);iJ(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?S0(J.SAMPLE_ALPHA_TO_COVERAGE):EJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function Y9(v){if(f!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);f=v}}function uJ(v){if(v!==wK){if(S0(J.CULL_FACE),v!==d)if(v===G$)J.cullFace(J.BACK);else if(v===TK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else EJ(J.CULL_FACE);d=v}function sJ(v){if(v!==t){if(u)J.lineWidth(v);t=v}}function iJ(v,Q0,o){if(v){if(S0(J.POLYGON_OFFSET_FILL),w!==Q0||a!==o){if(w=Q0,a=o,X.getReversed())Q0=-Q0,o=-o;J.polygonOffset(Q0,o)}}else EJ(J.POLYGON_OFFSET_FILL)}function F9(v){if(v)S0(J.SCISSOR_TEST);else EJ(J.SCISSOR_TEST)}function L9(v){if(v===void 0)v=J.TEXTURE0+K0-1;if(Y0!==v)J.activeTexture(v),Y0=v}function x(v,Q0,o){if(o===void 0)if(Y0===null)o=J.TEXTURE0+K0-1;else o=Y0;let q0=F0[o];if(q0===void 0)q0={type:void 0,texture:void 0},F0[o]=q0;if(q0.type!==v||q0.texture!==Q0){if(Y0!==o)J.activeTexture(o),Y0=o;J.bindTexture(v,Q0||m0[v]),q0.type=v,q0.texture=Q0}}function k9(){let v=F0[Y0];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function RJ(){try{J.compressedTexImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function hJ(){try{J.compressedTexImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function A0(){try{J.texSubImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function kJ(){try{J.texSubImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function l0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function s0(){try{J.compressedTexSubImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function cJ(){try{J.texStorage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function C(){try{J.texStorage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function D(){try{J.texImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function p(){try{J.texImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function Z0(v){if(F[v]!==void 0)return F[v];else return J.getParameter(v)}function W0(v,Q0){if(F[v]!==Q0)J.pixelStorei(v,Q0),F[v]=Q0}function R0(v){if(G0.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),G0.copy(v)}function M0(v){if(C0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),C0.copy(v)}function i(v,Q0){let o=Y.get(Q0);if(o===void 0)o=new WeakMap,Y.set(Q0,o);let q0=o.get(v);if(q0===void 0)q0=J.getUniformBlockIndex(Q0,v.name),J.uniformBlockBinding(Q0,q0,q0),o.set(v,q0)}function e(v,Q0,o){let T=Y.get(Q0).get(v);if(U[T]!==o)J.bindBufferBase(J.UNIFORM_BUFFER,T,o),U[T]=o}function E0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},F={},Y0=null,F0={},q={},U={},R=new WeakMap,V=[],A=null,G=!1,N=null,_=null,z=null,B=null,P=null,j=null,O=null,k=new t0(0,0,0),S=0,c=!1,f=null,d=null,t=null,w=null,a=null,G0.set(0,0,J.canvas.width,J.canvas.height),C0.set(0,0,J.canvas.width,J.canvas.height),Z.reset(),X.reset(),H.reset()}return{buffers:{color:Z,depth:X,stencil:H},enable:S0,disable:EJ,bindFramebuffer:JJ,drawBuffers:o0,useProgram:BJ,setBlending:TJ,setMaterial:E9,setFlipSided:Y9,setCullFace:uJ,setLineWidth:sJ,setPolygonOffset:iJ,setScissorTest:F9,activeTexture:L9,bindTexture:x,unbindTexture:k9,compressedTexImage2D:RJ,compressedTexImage3D:hJ,texImage2D:D,texImage3D:p,pixelStorei:W0,getParameter:Z0,updateUBOMapping:i,uniformBlockBinding:e,texStorage2D:cJ,texStorage3D:C,texSubImage2D:A0,texSubImage3D:kJ,compressedTexSubImage2D:l0,compressedTexSubImage3D:s0,scissor:R0,viewport:M0,reset:E0}}function sN(J,Q,$,W,K,Z,X){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new x0,E=new WeakMap,F=new Set,q,R=new WeakMap,V=new Set,A=new FinalizationRegistry((C)=>V.delete(C)),G=!1;try{G=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function N(C,D){return G?new OffscreenCanvas(C,D):u7("canvas")}function _(C,D,p){let Z0=1,W0=cJ(C);if(W0.width>p||W0.height>p)Z0=p/Math.max(W0.width,W0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let R0=Math.floor(Z0*W0.width),M0=Math.floor(Z0*W0.height);if(q===void 0)q=N(R0,M0);let i=D?N(R0,M0):q;return i.width=R0,i.height=M0,i.getContext("2d").drawImage(C,0,0,R0,M0),n0("WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+R0+"x"+M0+")."),i}else{if("data"in C)n0("WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return C}return C}function z(C){return C.generateMipmaps}function B(C){J.generateMipmap(C)}function P(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function j(C,D,p,Z0,W0,R0=!1){if(C!==null){if(J[C]!==void 0)return J[C];n0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let M0;if(Z0){if(M0=Q.get("EXT_texture_norm16"),!M0)n0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=D;if(D===J.RED){if(p===J.FLOAT)i=J.R32F;if(p===J.HALF_FLOAT)i=J.R16F;if(p===J.UNSIGNED_BYTE)i=J.R8;if(p===J.UNSIGNED_SHORT&&M0)i=M0.R16_EXT;if(p===J.SHORT&&M0)i=M0.R16_SNORM_EXT}if(D===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.R8UI;if(p===J.UNSIGNED_SHORT)i=J.R16UI;if(p===J.UNSIGNED_INT)i=J.R32UI;if(p===J.BYTE)i=J.R8I;if(p===J.SHORT)i=J.R16I;if(p===J.INT)i=J.R32I}if(D===J.RG){if(p===J.FLOAT)i=J.RG32F;if(p===J.HALF_FLOAT)i=J.RG16F;if(p===J.UNSIGNED_BYTE)i=J.RG8;if(p===J.UNSIGNED_SHORT&&M0)i=M0.RG16_EXT;if(p===J.SHORT&&M0)i=M0.RG16_SNORM_EXT}if(D===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RG8UI;if(p===J.UNSIGNED_SHORT)i=J.RG16UI;if(p===J.UNSIGNED_INT)i=J.RG32UI;if(p===J.BYTE)i=J.RG8I;if(p===J.SHORT)i=J.RG16I;if(p===J.INT)i=J.RG32I}if(D===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RGB8UI;if(p===J.UNSIGNED_SHORT)i=J.RGB16UI;if(p===J.UNSIGNED_INT)i=J.RGB32UI;if(p===J.BYTE)i=J.RGB8I;if(p===J.SHORT)i=J.RGB16I;if(p===J.INT)i=J.RGB32I}if(D===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(p===J.UNSIGNED_INT)i=J.RGBA32UI;if(p===J.BYTE)i=J.RGBA8I;if(p===J.SHORT)i=J.RGBA16I;if(p===J.INT)i=J.RGBA32I}if(D===J.RGB){if(p===J.UNSIGNED_SHORT&&M0)i=M0.RGB16_EXT;if(p===J.SHORT&&M0)i=M0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(D===J.RGBA){let e=R0?YW:YJ.getTransfer(W0);if(p===J.FLOAT)i=J.RGBA32F;if(p===J.HALF_FLOAT)i=J.RGBA16F;if(p===J.UNSIGNED_BYTE)i=e===zJ?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&M0)i=M0.RGBA16_EXT;if(p===J.SHORT&&M0)i=M0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function O(C,D){let p;if(C){if(D===null||D===C8||D===d8)p=J.DEPTH24_STENCIL8;else if(D===N8)p=J.DEPTH32F_STENCIL8;else if(D===e7)p=J.DEPTH24_STENCIL8,n0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(D===null||D===C8||D===d8)p=J.DEPTH_COMPONENT24;else if(D===N8)p=J.DEPTH_COMPONENT32F;else if(D===e7)p=J.DEPTH_COMPONENT16;return p}function k(C,D){if(z(C)===!0||C.isFramebufferTexture&&C.minFilter!==_8&&C.minFilter!==f9)return Math.log2(Math.max(D.width,D.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return D.mipmaps.length;else return 1}function S(C){let D=new WeakRef(C);W.get(C).__ref=D,V.add(D),A.register(C,D,D)}function c(C){let D=W.get(C).__ref;if(D===void 0)return;V.delete(D),A.unregister(D)}function f(C){t(C.target)}function d(C){w(C.target)}function t(C){if(C.removeEventListener("dispose",f),c(C),K0(C),C.isVideoTexture)E.delete(C);if(C.isHTMLTexture)F.delete(C)}function w(C){C.removeEventListener("dispose",d),c(C),O0(C)}function a(){for(let C of V){let D=C.deref();if(D===void 0)continue;if(D.isRenderTarget===!0)w(D);else t(D)}V.clear(),F.clear()}function K0(C){let D=W.get(C);if(D.__webglInit===void 0)return;let p=C.source,Z0=R.get(p);if(Z0){let W0=Z0[D.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)u(C);if(Object.keys(Z0).length===0)R.delete(p)}W.remove(C)}function u(C){let D=W.get(C);J.deleteTexture(D.__webglTexture);let p=C.source,Z0=R.get(p);delete Z0[D.__cacheKey],X.memory.textures--}function O0(C){let D=W.get(C);if(D.__depthDisposeCallback)D.__depthDisposeCallback();let p=C.depthTexture;if(p&&p.renderTarget===C)t(p);if(C.isWebGLCubeRenderTarget)for(let W0=0;W0<6;W0++){if(Array.isArray(D.__webglFramebuffer[W0]))for(let R0=0;R0<D.__webglFramebuffer[W0].length;R0++)J.deleteFramebuffer(D.__webglFramebuffer[W0][R0]);else J.deleteFramebuffer(D.__webglFramebuffer[W0]);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer[W0])}else{if(Array.isArray(D.__webglFramebuffer))for(let W0=0;W0<D.__webglFramebuffer.length;W0++)J.deleteFramebuffer(D.__webglFramebuffer[W0]);else J.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer);if(D.__webglMultisampledFramebuffer)J.deleteFramebuffer(D.__webglMultisampledFramebuffer);if(D.__webglColorRenderbuffer){for(let W0=0;W0<D.__webglColorRenderbuffer.length;W0++)if(D.__webglColorRenderbuffer[W0])J.deleteRenderbuffer(D.__webglColorRenderbuffer[W0])}if(D.__webglDepthRenderbuffer)J.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Z0=C.textures;for(let W0=0,R0=Z0.length;W0<R0;W0++){let M0=W.get(Z0[W0]);if(M0.__webglTexture)J.deleteTexture(M0.__webglTexture),X.memory.textures--;W.remove(Z0[W0])}W.remove(C)}let r=0;function Y0(){r=0}function F0(){return r}function v0(C){r=C}function $0(){let C=r;if(C>=K.maxTextures)n0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+K.maxTextures);return r+=1,C}function G0(C){let D=[];return D.push(C.wrapS),D.push(C.wrapT),D.push(C.wrapR||0),D.push(C.magFilter),D.push(C.minFilter),D.push(C.anisotropy),D.push(C.internalFormat),D.push(C.format),D.push(C.type),D.push(C.generateMipmaps),D.push(C.mipmapsAutoUpdate),D.push(C.premultiplyAlpha),D.push(C.flipY),D.push(C.unpackAlignment),D.push(C.colorSpace),D.join()}function C0(C,D){let p=W.get(C);if(C.isVideoTexture)l0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&p.__version!==C.version){let Z0=C.image;if(Z0===null)n0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)n0("WebGLRenderer: Texture marked for update but image is incomplete");else{E9(p,C,D);return}}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+D)}function g0(C,D){let p=W.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){E9(p,C,D);return}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+D)}function m0(C,D){let p=W.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){E9(p,C,D);return}$.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+D)}function S0(C,D){let p=W.get(C);if(C.version>0&&p.__version!==C.version){Y9(p,C,D);return}$.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+D)}let EJ={[r7]:J.REPEAT,[t6]:J.CLAMP_TO_EDGE,[HZ]:J.MIRRORED_REPEAT},JJ={[_8]:J.NEAREST,[UZ]:J.NEAREST_MIPMAP_NEAREST,[t7]:J.NEAREST_MIPMAP_LINEAR,[f9]:J.LINEAR,[e6]:J.LINEAR_MIPMAP_NEAREST,[z8]:J.LINEAR_MIPMAP_LINEAR},o0={[VZ]:J.NEVER,[NW]:J.ALWAYS,[MZ]:J.LESS,[HW]:J.LEQUAL,[LZ]:J.EQUAL,[UW]:J.GEQUAL,[kZ]:J.GREATER,[IZ]:J.NOTEQUAL};function BJ(C,D){if(D.type===N8&&Q.has("OES_texture_float_linear")===!1&&(D.magFilter===f9||D.magFilter===e6||D.magFilter===t7||D.magFilter===z8||D.minFilter===f9||D.minFilter===e6||D.minFilter===t7||D.minFilter===z8))n0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,EJ[D.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,EJ[D.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,EJ[D.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,JJ[D.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,JJ[D.minFilter]),D.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,o0[D.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===_8)return;if(D.minFilter!==t7&&D.minFilter!==z8)return;if(D.type===N8&&Q.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||W.get(D).__currentAnisotropy){let p=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,K.getMaxAnisotropy())),W.get(D).__currentAnisotropy=D.anisotropy}}}function XJ(C,D){let p=!1;if(C.__webglInit===void 0)C.__webglInit=!0,D.addEventListener("dispose",f),S(D);let Z0=D.source,W0=R.get(Z0);if(W0===void 0)W0={},R.set(Z0,W0);let R0=G0(D);if(R0!==C.__cacheKey){if(W0[R0]===void 0)W0[R0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,p=!0;W0[R0].usedTimes++;let M0=W0[C.__cacheKey];if(M0!==void 0){if(W0[C.__cacheKey].usedTimes--,M0.usedTimes===0)u(D)}C.__cacheKey=R0,C.__webglTexture=W0[R0].texture}return p}function pJ(C,D,p){return Math.floor(Math.floor(C/p)/D)}function TJ(C,D,p,Z0){let R0=C.updateRanges;if(R0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D.width,D.height,p,Z0,D.data);else{R0.sort((v,Q0)=>v.start-Q0.start);let M0=0;for(let v=1;v<R0.length;v++){let Q0=R0[M0],o=R0[v],q0=Q0.start+Q0.count,T=pJ(o.start,D.width,4),U0=pJ(Q0.start,D.width,4);if(o.start<=q0+1&&T===U0&&pJ(o.start+o.count-1,D.width,4)===T)Q0.count=Math.max(Q0.count,o.start+o.count-Q0.start);else++M0,R0[M0]=o}R0.length=M0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),E0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,D.width);for(let v=0,Q0=R0.length;v<Q0;v++){let o=R0[v],q0=Math.floor(o.start/4),T=Math.ceil(o.count/4),U0=q0%D.width,P0=Math.floor(q0/D.width),B0=T,L0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,U0),$.pixelStorei(J.UNPACK_SKIP_ROWS,P0),$.texSubImage2D(J.TEXTURE_2D,0,U0,P0,B0,1,p,Z0,D.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0)}}function E9(C,D,p){let Z0=J.TEXTURE_2D;if(D.isDataArrayTexture||D.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(D.isData3DTexture)Z0=J.TEXTURE_3D;let W0=XJ(C,D),R0=D.source;$.bindTexture(Z0,C.__webglTexture,J.TEXTURE0+p);let M0=W.get(R0);if(R0.version!==M0.__version||W0===!0){if($.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap!=="undefined"&&D.image instanceof ImageBitmap)===!1){let L0=YJ.getPrimaries(YJ.workingColorSpace),h0=D.colorSpace===c8?null:YJ.getPrimaries(D.colorSpace),u0=D.colorSpace===c8||L0===h0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0)}$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment);let e=_(D.image,!1,K.maxTextureSize);e=s0(D,e);let E0=Z.convert(D.format,D.colorSpace),v=Z.convert(D.type),Q0=j(D.internalFormat,E0,v,D.normalized,D.colorSpace,D.isVideoTexture);BJ(Z0,D);let o,q0=D.mipmaps,T=D.isVideoTexture!==!0,U0=M0.__version===void 0||W0===!0,P0=R0.dataReady,B0=k(D,e);if(D.isDepthTexture){if(Q0=O(D.format===P8,D.type),U0)if(T)$.texStorage2D(J.TEXTURE_2D,1,Q0,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,Q0,e.width,e.height,0,E0,v,null)}else if(D.isDataTexture)if(q0.length>0){if(T&&U0)$.texStorage2D(J.TEXTURE_2D,B0,Q0,q0[0].width,q0[0].height);for(let L0=0,h0=q0.length;L0<h0;L0++)if(o=q0[L0],T){if(P0)$.texSubImage2D(J.TEXTURE_2D,L0,0,0,o.width,o.height,E0,v,o.data)}else $.texImage2D(J.TEXTURE_2D,L0,Q0,o.width,o.height,0,E0,v,o.data);D.generateMipmaps=!1}else if(T){if(U0)$.texStorage2D(J.TEXTURE_2D,B0,Q0,e.width,e.height);if(P0)TJ(D,e,E0,v)}else $.texImage2D(J.TEXTURE_2D,0,Q0,e.width,e.height,0,E0,v,e.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){if(T&&U0)$.texStorage3D(J.TEXTURE_2D_ARRAY,B0,Q0,q0[0].width,q0[0].height,e.depth);for(let L0=0,h0=q0.length;L0<h0;L0++)if(o=q0[L0],D.format!==q8)if(E0!==null)if(T){if(P0)if(D.layerUpdates.size>0){let u0=yW(o.width,o.height,D.format,D.type);for(let s of D.layerUpdates){let FJ=o.data.subarray(s*u0/o.data.BYTES_PER_ELEMENT,(s+1)*u0/o.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,L0,0,0,s,o.width,o.height,1,E0,FJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,L0,0,0,0,o.width,o.height,e.depth,E0,o.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,L0,Q0,o.width,o.height,e.depth,0,o.data,0,0);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(T){if(P0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,L0,0,0,0,o.width,o.height,e.depth,E0,v,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,L0,Q0,o.width,o.height,e.depth,0,E0,v,o.data);if(D.layerUpdates.size>0)D.clearLayerUpdates()}else{if(T&&U0)$.texStorage2D(J.TEXTURE_2D,B0,Q0,q0[0].width,q0[0].height);for(let L0=0,h0=q0.length;L0<h0;L0++)if(o=q0[L0],D.format!==q8)if(E0!==null)if(T){if(P0)$.compressedTexSubImage2D(J.TEXTURE_2D,L0,0,0,o.width,o.height,E0,o.data)}else $.compressedTexImage2D(J.TEXTURE_2D,L0,Q0,o.width,o.height,0,o.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(T){if(P0)$.texSubImage2D(J.TEXTURE_2D,L0,0,0,o.width,o.height,E0,v,o.data)}else $.texImage2D(J.TEXTURE_2D,L0,Q0,o.width,o.height,0,E0,v,o.data)}else if(D.isDataArrayTexture)if(T){if(U0)$.texStorage3D(J.TEXTURE_2D_ARRAY,B0,Q0,e.width,e.height,e.depth);if(P0)if(D.layerUpdates.size>0){let L0=yW(e.width,e.height,D.format,D.type);for(let h0 of D.layerUpdates){let u0=e.data.subarray(h0*L0/e.data.BYTES_PER_ELEMENT,(h0+1)*L0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,h0,e.width,e.height,1,E0,v,u0)}D.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,E0,v,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,Q0,e.width,e.height,e.depth,0,E0,v,e.data);else if(D.isData3DTexture)if(T){if(U0)$.texStorage3D(J.TEXTURE_3D,B0,Q0,e.width,e.height,e.depth);if(P0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,E0,v,e.data)}else $.texImage3D(J.TEXTURE_3D,0,Q0,e.width,e.height,e.depth,0,E0,v,e.data);else if(D.isFramebufferTexture){if(U0)if(T)$.texStorage2D(J.TEXTURE_2D,B0,Q0,e.width,e.height);else{let{width:L0,height:h0}=e;for(let u0=0;u0<B0;u0++)$.texImage2D(J.TEXTURE_2D,u0,Q0,L0,h0,0,E0,v,null),L0>>=1,h0>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in J){let L0=J.canvas;if(!L0.hasAttribute("layoutsubtree"))L0.setAttribute("layoutsubtree","true");if(e.parentNode!==L0){L0.appendChild(e),F.add(D),L0.onpaint=(h0)=>{let u0=h0.changedElements;for(let s of F)if(u0.includes(s.image))s.needsUpdate=!0},L0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,e);else{let{RGBA:u0,RGBA:s,UNSIGNED_BYTE:FJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,u0,s,FJ,e)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(q0.length>0){if(T&&U0){let L0=cJ(q0[0]);$.texStorage2D(J.TEXTURE_2D,B0,Q0,L0.width,L0.height)}for(let L0=0,h0=q0.length;L0<h0;L0++)if(o=q0[L0],T){if(P0)$.texSubImage2D(J.TEXTURE_2D,L0,0,0,E0,v,o)}else $.texImage2D(J.TEXTURE_2D,L0,Q0,E0,v,o);D.generateMipmaps=!1}else if(T){if(U0){let L0=cJ(e);$.texStorage2D(J.TEXTURE_2D,B0,Q0,L0.width,L0.height)}if(P0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,E0,v,e)}else $.texImage2D(J.TEXTURE_2D,0,Q0,E0,v,e);if(z(D)&&D.mipmapsAutoUpdate===!0)B(Z0);if(M0.__version=R0.version,D.onUpdate)D.onUpdate(D)}C.__version=D.version}function Y9(C,D,p){if(D.image.length!==6)return;let Z0=XJ(C,D),W0=D.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+p);let R0=W.get(W0);if(W0.version!==R0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+p);let M0=YJ.getPrimaries(YJ.workingColorSpace),i=D.colorSpace===c8?null:YJ.getPrimaries(D.colorSpace),e=D.colorSpace===c8||M0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let E0=D.isCompressedTexture||D.image[0].isCompressedTexture,v=D.image[0]&&D.image[0].isDataTexture,Q0=[];for(let s=0;s<6;s++){if(!E0&&!v)Q0[s]=_(D.image[s],!0,K.maxCubemapSize);else Q0[s]=v?D.image[s].image:D.image[s];Q0[s]=s0(D,Q0[s])}let o=Q0[0],q0=Z.convert(D.format,D.colorSpace),T=Z.convert(D.type),U0=j(D.internalFormat,q0,T,D.normalized,D.colorSpace),P0=D.isVideoTexture!==!0,B0=R0.__version===void 0||Z0===!0,L0=W0.dataReady,h0=k(D,o);BJ(J.TEXTURE_CUBE_MAP,D);let u0;if(D.isDepthTexture){if(U0=O(D.format===P8,D.type),B0)if(P0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,U0,o.width,o.height);else for(let s=0;s<6;s++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,U0,o.width,o.height,0,q0,T,null)}else if(E0){if(P0&&B0)$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,U0,o.width,o.height);for(let s=0;s<6;s++){u0=Q0[s].mipmaps;for(let FJ=0;FJ<u0.length;FJ++){let mJ=u0[FJ];if(D.format!==q8)if(q0!==null)if(P0){if(L0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,0,0,mJ.width,mJ.height,q0,mJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,U0,mJ.width,mJ.height,0,mJ.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(P0){if(L0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,0,0,mJ.width,mJ.height,q0,T,mJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,U0,mJ.width,mJ.height,0,q0,T,mJ.data)}}}else{if(u0=D.mipmaps,P0&&B0){if(u0.length>0)h0++;let s=cJ(Q0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,U0,s.width,s.height)}for(let s=0;s<6;s++)if(v){if(P0){if(L0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,Q0[s].width,Q0[s].height,q0,T,Q0[s].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,U0,Q0[s].width,Q0[s].height,0,q0,T,Q0[s].data);for(let FJ=0;FJ<u0.length;FJ++){let fJ=u0[FJ].image[s].image;if(P0){if(L0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,0,0,fJ.width,fJ.height,q0,T,fJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,U0,fJ.width,fJ.height,0,q0,T,fJ.data)}}else{if(P0){if(L0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,q0,T,Q0[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,U0,q0,T,Q0[s]);for(let FJ=0;FJ<u0.length;FJ++){let mJ=u0[FJ];if(P0){if(L0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,0,0,q0,T,mJ.image[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,U0,q0,T,mJ.image[s])}}}if(z(D)&&D.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(R0.__version=W0.version,D.onUpdate)D.onUpdate(D)}C.__version=D.version}function uJ(C,D,p,Z0,W0,R0){let M0=Z.convert(p.format,p.colorSpace),i=Z.convert(p.type),e=j(p.internalFormat,M0,i,p.normalized,p.colorSpace),E0=W.get(D),v=W.get(p);if(v.__renderTarget=D,!E0.__hasExternalTextures){let Q0=Math.max(1,D.width>>R0),o=Math.max(1,D.height>>R0);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)$.texImage3D(W0,R0,e,Q0,o,D.depth,0,M0,i,null);else $.texImage2D(W0,R0,e,Q0,o,0,M0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),kJ(D))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,W0,v.__webglTexture,0,A0(D));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,W0,v.__webglTexture,R0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function sJ(C,D,p){if(J.bindRenderbuffer(J.RENDERBUFFER,C),D.depthBuffer){let Z0=D.depthTexture,W0=Z0&&Z0.isDepthTexture?Z0.type:null,R0=O(D.stencilBuffer,W0),M0=D.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(kJ(D))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,A0(D),R0,D.width,D.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,A0(D),R0,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,R0,D.width,D.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,M0,J.RENDERBUFFER,C)}else{let Z0=D.textures;for(let W0=0;W0<Z0.length;W0++){let R0=Z0[W0],M0=Z.convert(R0.format,R0.colorSpace),i=Z.convert(R0.type),e=j(R0.internalFormat,M0,i,R0.normalized,R0.colorSpace);if(kJ(D))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,A0(D),e,D.width,D.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,A0(D),e,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,e,D.width,D.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function iJ(C,D,p){let Z0=D.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W0=W.get(D.depthTexture);W0.__renderTarget=D;let R0=Z0?D.depthTexture.image[0]:D.depthTexture.image;if(!W0.__webglTexture||R0.width!==D.width||R0.height!==D.height)R0.width=D.width,R0.height=D.height,D.depthTexture.needsUpdate=!0;if(Z0)S0(D.depthTexture,0);else C0(D.depthTexture,0);let M0=W0.__webglTexture,i=A0(D),e=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,E0=D.depthTexture.format===P8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(D.depthTexture.format===_7)if(kJ(D))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,e,M0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,e,M0,0);else if(D.depthTexture.format===P8)if(kJ(D))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,e,M0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,e,M0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F9(C){let D=W.get(C),p=C.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==C.depthTexture){let Z0=C.depthTexture;if(D.__depthDisposeCallback)D.__depthDisposeCallback();if(Z0){let W0=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Z0.removeEventListener("dispose",W0)};Z0.addEventListener("dispose",W0),D.__depthDisposeCallback=W0}D.__boundDepthTexture=Z0}if(C.depthTexture&&!D.__autoAllocateDepthBuffer)if(p)for(let Z0=0;Z0<6;Z0++)iJ(D.__webglFramebuffer[Z0],C,Z0);else if(C.texture.mipmaps.length>0)iJ(D.__webglFramebuffer[0],C,0);else iJ(D.__webglFramebuffer,C,0);else if(p){D.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[Z0]),D.__webglDepthbuffer[Z0]===void 0)D.__webglDepthbuffer[Z0]=J.createRenderbuffer(),sJ(D.__webglDepthbuffer[Z0],C,!1);else{let W0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=D.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,R0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,R0)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer);if(D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=J.createRenderbuffer(),sJ(D.__webglDepthbuffer,C,!1);else{let W0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=D.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,R0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,R0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function L9(C,D,p){let Z0=W.get(C);if(D!==void 0)uJ(Z0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)F9(C)}function x(C){let D=C.texture,p=W.get(C),Z0=W.get(D);C.addEventListener("dispose",d),S(C);let W0=C.textures,R0=C.isWebGLCubeRenderTarget===!0,M0=W0.length>1;if(!M0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=D.version,X.memory.textures++}if(R0){p.__webglFramebuffer=[];for(let i=0;i<6;i++)if(D.mipmaps.length>0){p.__webglFramebuffer[i]=[];for(let e=0;e<D.mipmaps.length;e++)p.__webglFramebuffer[i][e]=J.createFramebuffer()}else p.__webglFramebuffer[i]=J.createFramebuffer()}else{if(D.mipmaps.length>0){p.__webglFramebuffer=[];for(let i=0;i<D.mipmaps.length;i++)p.__webglFramebuffer[i]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(M0)for(let i=0,e=W0.length;i<e;i++){let E0=W.get(W0[i]);if(E0.__webglTexture===void 0)E0.__webglTexture=J.createTexture(),X.memory.textures++}if(C.samples>0&&kJ(C)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let i=0;i<W0.length;i++){let e=W0[i];p.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[i]);let E0=Z.convert(e.format,e.colorSpace),v=Z.convert(e.type),Q0=j(e.internalFormat,E0,v,e.normalized,e.colorSpace,C.isXRRenderTarget===!0),o=A0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,Q0,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,p.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),sJ(p.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(R0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),BJ(J.TEXTURE_CUBE_MAP,D);for(let i=0;i<6;i++)if(D.mipmaps.length>0)for(let e=0;e<D.mipmaps.length;e++)uJ(p.__webglFramebuffer[i][e],C,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,e);else uJ(p.__webglFramebuffer[i],C,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(z(D))B(J.TEXTURE_CUBE_MAP);else if(D.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);$.unbindTexture()}else if(M0){for(let i=0,e=W0.length;i<e;i++){let E0=W0[i],v=W.get(E0),Q0=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Q0=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(Q0,v.__webglTexture),BJ(Q0,E0),uJ(p.__webglFramebuffer,C,E0,J.COLOR_ATTACHMENT0+i,Q0,0),z(E0))B(Q0)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)i=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,Z0.__webglTexture),BJ(i,D),D.mipmaps.length>0)for(let e=0;e<D.mipmaps.length;e++)uJ(p.__webglFramebuffer[e],C,D,J.COLOR_ATTACHMENT0,i,e);else uJ(p.__webglFramebuffer,C,D,J.COLOR_ATTACHMENT0,i,0);if(z(D))B(i);else if(D.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)F9(C)}function k9(C){let D=C.textures;for(let p=0,Z0=D.length;p<Z0;p++){let W0=D[p];if(z(W0)&&W0.mipmapsAutoUpdate===!0){let R0=P(C),M0=W.get(W0).__webglTexture;$.bindTexture(R0,M0),B(R0),$.unbindTexture()}}}let RJ=[];function hJ(C){if(C.samples>0){if(kJ(C)===!1){let{textures:D,width:p,height:Z0}=C,W0=J.COLOR_BUFFER_BIT,R0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M0=W.get(C),i=D.length>1;if(i)for(let E0=0;E0<D.length;E0++)$.bindFramebuffer(J.FRAMEBUFFER,M0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,M0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,M0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,M0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,M0.__webglFramebuffer);for(let E0=0;E0<D.length;E0++){if(C.resolveDepthBuffer){if(C.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,M0.__webglColorRenderbuffer[E0]);let v=W.get(D[E0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v,0)}if(J.blitFramebuffer(0,0,p,Z0,0,0,p,Z0,W0,J.NEAREST),U===!0){if(RJ.length=0,RJ.push(J.COLOR_ATTACHMENT0+E0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)RJ.push(R0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,RJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let E0=0;E0<D.length;E0++){$.bindFramebuffer(J.FRAMEBUFFER,M0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,M0.__webglColorRenderbuffer[E0]);let v=W.get(D[E0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,M0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,v,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,M0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&U){let D=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[D])}}}function A0(C){return Math.min(K.maxSamples,C.samples)}function kJ(C){let D=W.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function l0(C){let D=X.render.frame;if(E.get(C)!==D)E.set(C,D),C.update()}function s0(C,D){let{colorSpace:p,format:Z0,type:W0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return D;if(p!==XW&&p!==c8)if(YJ.getTransfer(p)===zJ){if(Z0!==q8||W0!==d9)n0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else i0("WebGLTextures: Unsupported texture color space:",p);return D}function cJ(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)Y.width=C.naturalWidth||C.width,Y.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)Y.width=C.displayWidth,Y.height=C.displayHeight;else Y.width=C.width,Y.height=C.height;return Y}this.allocateTextureUnit=$0,this.resetTextureUnits=Y0,this.getTextureUnits=F0,this.setTextureUnits=v0,this.setTexture2D=C0,this.setTexture2DArray=g0,this.setTexture3D=m0,this.setTextureCube=S0,this.rebindTextures=L9,this.setupRenderTarget=x,this.updateRenderTargetMipmap=k9,this.updateMultisampleRenderTarget=hJ,this.setupDepthRenderbuffer=F9,this.setupFrameBufferTexture=uJ,this.useMultisampledRTT=kJ,this.dispose=a}function iN(J,Q){function $(W,K=c8){let Z,X=YJ.getTransfer(K);if(W===d9)return J.UNSIGNED_BYTE;if(W===B$)return J.UNSIGNED_SHORT_4_4_4_4;if(W===_$)return J.UNSIGNED_SHORT_5_5_5_1;if(W===GZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===EZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===NZ)return J.BYTE;if(W===qZ)return J.SHORT;if(W===e7)return J.UNSIGNED_SHORT;if(W===A$)return J.INT;if(W===C8)return J.UNSIGNED_INT;if(W===N8)return J.FLOAT;if(W===t9)return J.HALF_FLOAT;if(W===FZ)return J.ALPHA;if(W===OZ)return J.RGB;if(W===q8)return J.RGBA;if(W===_7)return J.DEPTH_COMPONENT;if(W===P8)return J.DEPTH_STENCIL;if(W===RZ)return J.RED;if(W===z$)return J.RED_INTEGER;if(W===u8)return J.RG;if(W===C$)return J.RG_INTEGER;if(W===P$)return J.RGBA_INTEGER;if(W===JQ||W===QQ||W===$Q||W===WQ)if(X===zJ)if(Z=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Z!==null){if(W===JQ)return Z.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===QQ)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===$Q)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===WQ)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Z=Q.get("WEBGL_compressed_texture_s3tc"),Z!==null){if(W===JQ)return Z.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===QQ)return Z.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===$Q)return Z.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===WQ)return Z.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===w$||W===T$||W===S$||W===j$)if(Z=Q.get("WEBGL_compressed_texture_pvrtc"),Z!==null){if(W===w$)return Z.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===T$)return Z.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===S$)return Z.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===j$)return Z.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===v$||W===f$||W===y$||W===h$||W===b$||W===KQ||W===x$)if(Z=Q.get("WEBGL_compressed_texture_etc"),Z!==null){if(W===v$||W===f$)return X===zJ?Z.COMPRESSED_SRGB8_ETC2:Z.COMPRESSED_RGB8_ETC2;if(W===y$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Z.COMPRESSED_RGBA8_ETC2_EAC;if(W===h$)return Z.COMPRESSED_R11_EAC;if(W===b$)return Z.COMPRESSED_SIGNED_R11_EAC;if(W===KQ)return Z.COMPRESSED_RG11_EAC;if(W===x$)return Z.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===g$||W===p$||W===m$||W===l$||W===d$||W===u$||W===c$||W===n$||W===s$||W===i$||W===o$||W===a$||W===r$||W===t$)if(Z=Q.get("WEBGL_compressed_texture_astc"),Z!==null){if(W===g$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Z.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===p$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Z.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===m$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Z.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===l$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Z.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===d$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Z.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===u$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Z.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===c$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Z.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===n$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Z.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===s$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Z.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===i$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Z.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===o$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Z.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===a$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Z.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===r$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Z.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===t$)return X===zJ?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Z.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===e$||W===JW||W===QW)if(Z=Q.get("EXT_texture_compression_bptc"),Z!==null){if(W===e$)return X===zJ?Z.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Z.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===JW)return Z.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===QW)return Z.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===$W||W===WW||W===ZQ||W===KW)if(Z=Q.get("EXT_texture_compression_rgtc"),Z!==null){if(W===$W)return Z.COMPRESSED_RED_RGTC1_EXT;if(W===WW)return Z.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===ZQ)return Z.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===KW)return Z.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===d8)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var oN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aN=`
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

}`;class kX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new VQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new D8({vertexShader:oN,fragmentShader:aN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new H0(new R8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IX extends G8{constructor(J,Q){super();let $=this,W=null,K=1,Z=null,X="local-floor",H=1,U=null,Y=null,E=null,F=null,q=null,R=null,V=typeof XRWebGLBinding!=="undefined",A=new kX,G={},N=Q.getContextAttributes(),_=null,z=null,B=[],P=[],j=new x0,O=null,k=null,S=new V9;S.viewport=new gJ;let c=new V9;c.viewport=new gJ;let f=[S,c],d=new jW,t=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($0){let G0=B[$0];if(G0===void 0)G0=new Q6,B[$0]=G0;return G0.getTargetRaySpace()},this.getControllerGrip=function($0){let G0=B[$0];if(G0===void 0)G0=new Q6,B[$0]=G0;return G0.getGripSpace()},this.getHand=function($0){let G0=B[$0];if(G0===void 0)G0=new Q6,B[$0]=G0;return G0.getHandSpace()};function a($0){let G0=P.indexOf($0.inputSource);if(G0===-1)return;let C0=B[G0];if(C0!==void 0)C0.update($0.inputSource,$0.frame,U||Z),C0.dispatchEvent({type:$0.type,data:$0.inputSource})}function K0(){W.removeEventListener("select",a),W.removeEventListener("selectstart",a),W.removeEventListener("selectend",a),W.removeEventListener("squeeze",a),W.removeEventListener("squeezestart",a),W.removeEventListener("squeezeend",a),W.removeEventListener("end",K0),W.removeEventListener("inputsourceschange",u);for(let $0=0;$0<B.length;$0++){let G0=P[$0];if(G0===null)continue;P[$0]=null,B[$0].disconnect(G0)}t=null,w=null,A.reset();for(let $0 in G)delete G[$0];if(J.setRenderTarget(_),q=null,F=null,E=null,W=null,z=null,v0.stop(),$.isPresenting=!1,J.setPixelRatio(O),J.setSize(j.width,j.height,!1),k!==null){let $0=k.camera;$0.fov=k.fov,$0.zoom=k.zoom,$0.updateProjectionMatrix(),k=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($0){if(K=$0,$.isPresenting===!0)n0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($0){if(X=$0,$.isPresenting===!0)n0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||Z},this.setReferenceSpace=function($0){U=$0},this.getBaseLayer=function(){return F!==null?F:q},this.getBinding=function(){if(E===null&&V)E=new XRWebGLBinding(W,Q);return E},this.getFrame=function(){return R},this.getSession=function(){return W},this.setSession=async function($0){if(W=$0,W!==null){if(_=J.getRenderTarget(),W.addEventListener("select",a),W.addEventListener("selectstart",a),W.addEventListener("selectend",a),W.addEventListener("squeeze",a),W.addEventListener("squeezestart",a),W.addEventListener("squeezeend",a),W.addEventListener("end",K0),W.addEventListener("inputsourceschange",u),N.xrCompatible!==!0)await Q.makeXRCompatible();if(O=J.getPixelRatio(),J.getSize(j),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let C0={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:K};q=new XRWebGLLayer(W,Q,C0),W.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),z=new y9(q.framebufferWidth,q.framebufferHeight,{format:q8,type:d9,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let C0=null,g0=null,m0=null;if(N.depth)m0=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=N.stencil?P8:_7,g0=N.stencil?d8:C8;let S0={colorFormat:Q.RGBA8,depthFormat:m0,scaleFactor:K};E=this.getBinding(),F=E.createProjectionLayer(S0),W.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),z=new y9(F.textureWidth,F.textureHeight,{format:q8,type:d9,depthTexture:new w8(F.textureWidth,F.textureHeight,g0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(H),U=null,Z=await W.requestReferenceSpace(X),v0.setContext(W),v0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function u($0){for(let G0=0;G0<$0.removed.length;G0++){let C0=$0.removed[G0],g0=P.indexOf(C0);if(g0>=0)P[g0]=null,B[g0].disconnect(C0)}for(let G0=0;G0<$0.added.length;G0++){let C0=$0.added[G0],g0=P.indexOf(C0);if(g0===-1){for(let S0=0;S0<B.length;S0++)if(S0>=P.length){P.push(C0),g0=S0;break}else if(P[S0]===null){P[S0]=C0,g0=S0;break}if(g0===-1)break}let m0=B[g0];if(m0)m0.connect(C0)}}function O0($0,G0){if(G0===null)$0.matrixWorld.copy($0.matrix);else $0.matrixWorld.multiplyMatrices(G0.matrixWorld,$0.matrix);$0.matrixWorldInverse.copy($0.matrixWorld).invert()}this.updateCamera=function($0){if(W===null)return;let{near:G0,far:C0}=$0;if(A.texture!==null){if(A.depthNear>0)G0=A.depthNear;if(A.depthFar>0)C0=A.depthFar}if(d.near=c.near=S.near=G0,d.far=c.far=S.far=C0,t!==d.near||w!==d.far)W.updateRenderState({depthNear:d.near,depthFar:d.far}),t=d.near,w=d.far;d.layers.mask=$0.layers.mask|6,S.layers.mask=d.layers.mask&-5,c.layers.mask=d.layers.mask&-3;let g0=$0.parent,m0=d.cameras;O0(d,g0);for(let S0=0;S0<m0.length;S0++)O0(m0[S0],g0);if(d.projectionMatrix.copy(S.projectionMatrix),d.projectionMatrixInverse.copy(S.projectionMatrixInverse),k===null&&$0.isPerspectiveCamera)k={camera:$0,fov:$0.fov,zoom:$0.zoom};r($0,d,g0)};function r($0,G0,C0){if(C0===null)$0.matrix.copy(G0.matrixWorld);else $0.matrix.copy(C0.matrixWorld),$0.matrix.invert(),$0.matrix.multiply(G0.matrixWorld);if($0.matrix.decompose($0.position,$0.quaternion,$0.scale),$0.updateMatrixWorld(!0),$0.projectionMatrix.copy(G0.projectionMatrix),$0.projectionMatrixInverse.copy(G0.projectionMatrixInverse),$0.isPerspectiveCamera)$0.fov=o6*2*Math.atan(1/$0.projectionMatrix.elements[5]),$0.zoom=1}this.getCamera=function(){return d},this.getFoveation=function(){if(F===null&&q===null)return;return H},this.setFoveation=function($0){if(H=$0,F!==null)F.fixedFoveation=$0;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=$0},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(d)},this.getCameraTexture=function($0){return G[$0]};let Y0=null;function F0($0,G0){if(Y=G0.getViewerPose(U||Z),R=G0,Y!==null){let C0=Y.views;if(q!==null)J.setRenderTargetFramebuffer(z,q.framebuffer),J.setRenderTarget(z);let g0=!1;if(C0.length!==d.cameras.length)d.cameras.length=0,g0=!0;for(let JJ=0;JJ<C0.length;JJ++){let o0=C0[JJ],BJ=null;if(q!==null)BJ=q.getViewport(o0);else{let pJ=E.getViewSubImage(F,o0);if(BJ=pJ.viewport,JJ===0)J.setRenderTargetTextures(z,pJ.colorTexture,pJ.depthStencilTexture),J.setRenderTarget(z)}let XJ=f[JJ];if(XJ===void 0)XJ=new V9,XJ.layers.enable(JJ),XJ.viewport=new gJ,f[JJ]=XJ;if(XJ.matrix.fromArray(o0.transform.matrix),XJ.matrix.decompose(XJ.position,XJ.quaternion,XJ.scale),XJ.projectionMatrix.fromArray(o0.projectionMatrix),XJ.projectionMatrixInverse.copy(XJ.projectionMatrix).invert(),XJ.viewport.set(BJ.x,BJ.y,BJ.width,BJ.height),JJ===0)d.matrix.copy(XJ.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale);if(g0===!0)d.cameras.push(XJ)}let m0=W.enabledFeatures;if(m0&&m0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&V){E=$.getBinding();let JJ=E.getDepthInformation(C0[0]);if(JJ&&JJ.isValid&&JJ.texture)A.init(JJ,W.renderState)}if(m0&&m0.includes("camera-access")&&V){J.state.unbindTexture(),E=$.getBinding();for(let JJ=0;JJ<C0.length;JJ++){let o0=C0[JJ].camera;if(o0){let BJ=G[o0];if(!BJ)BJ=new VQ,G[o0]=BJ;let XJ=E.getCameraImage(o0);BJ.sourceTexture=XJ}}}}for(let C0=0;C0<B.length;C0++){let g0=P[C0],m0=B[C0];if(g0!==null&&m0!==void 0)m0.update(g0,G0,U||Z)}if(Y0)Y0($0,G0);if(G0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:G0});R=null}let v0=new XX;v0.setAnimationLoop(F0),this.setAnimationLoop=function($0){Y0=$0},this.dispose=function(){}}}var rN=new PJ,AX=new r0;AX.set(-1,0,0,0,1,0,0,0,1);function tN(J,Q){function $(G,N){if(G.matrixAutoUpdate===!0)G.updateMatrix();N.value.copy(G.matrix)}function W(G,N){if(N.color.getRGB(G.fogColor.value,VW(J)),N.isFog)G.fogNear.value=N.near,G.fogFar.value=N.far;else if(N.isFogExp2)G.fogDensity.value=N.density}function K(G,N,_,z,B){if(N.isNodeMaterial)N.uniformsNeedUpdate=!1;else if(N.isMeshBasicMaterial)Z(G,N);else if(N.isMeshLambertMaterial){if(Z(G,N),N.envMap)G.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshToonMaterial)Z(G,N),F(G,N);else if(N.isMeshPhongMaterial){if(Z(G,N),E(G,N),N.envMap)G.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshStandardMaterial){if(Z(G,N),q(G,N),N.isMeshPhysicalMaterial)R(G,N,B)}else if(N.isMeshMatcapMaterial)Z(G,N),V(G,N);else if(N.isMeshDepthMaterial)Z(G,N);else if(N.isMeshDistanceMaterial)Z(G,N),A(G,N);else if(N.isMeshNormalMaterial)Z(G,N);else if(N.isLineBasicMaterial){if(X(G,N),N.isLineDashedMaterial)H(G,N)}else if(N.isPointsMaterial)U(G,N,_,z);else if(N.isSpriteMaterial)Y(G,N);else if(N.isShadowMaterial)G.color.value.copy(N.color),G.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function Z(G,N){if(G.opacity.value=N.opacity,N.color)G.diffuse.value.copy(N.color);if(N.emissive)G.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)G.map.value=N.map,$(N.map,G.mapTransform);if(N.alphaMap)G.alphaMap.value=N.alphaMap,$(N.alphaMap,G.alphaMapTransform);if(N.bumpMap){if(G.bumpMap.value=N.bumpMap,$(N.bumpMap,G.bumpMapTransform),G.bumpScale.value=N.bumpScale,N.side===M9)G.bumpScale.value*=-1}if(N.normalMap){if(G.normalMap.value=N.normalMap,$(N.normalMap,G.normalMapTransform),G.normalScale.value.copy(N.normalScale),N.side===M9)G.normalScale.value.negate()}if(N.displacementMap)G.displacementMap.value=N.displacementMap,$(N.displacementMap,G.displacementMapTransform),G.displacementScale.value=N.displacementScale,G.displacementBias.value=N.displacementBias;if(N.emissiveMap)G.emissiveMap.value=N.emissiveMap,$(N.emissiveMap,G.emissiveMapTransform);if(N.specularMap)G.specularMap.value=N.specularMap,$(N.specularMap,G.specularMapTransform);if(N.alphaTest>0)G.alphaTest.value=N.alphaTest;let _=Q.get(N),z=_.envMap,B=_.envMapRotation;if(z){if(G.envMap.value=z,G.envMapRotation.value.setFromMatrix4(rN.makeRotationFromEuler(B)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)G.envMapRotation.value.premultiply(AX);G.reflectivity.value=N.reflectivity,G.ior.value=N.ior,G.refractionRatio.value=N.refractionRatio}if(N.lightMap)G.lightMap.value=N.lightMap,G.lightMapIntensity.value=N.lightMapIntensity,$(N.lightMap,G.lightMapTransform);if(N.aoMap)G.aoMap.value=N.aoMap,G.aoMapIntensity.value=N.aoMapIntensity,$(N.aoMap,G.aoMapTransform)}function X(G,N){if(G.diffuse.value.copy(N.color),G.opacity.value=N.opacity,N.map)G.map.value=N.map,$(N.map,G.mapTransform)}function H(G,N){G.dashSize.value=N.dashSize,G.totalSize.value=N.dashSize+N.gapSize,G.scale.value=N.scale}function U(G,N,_,z){if(G.diffuse.value.copy(N.color),G.opacity.value=N.opacity,G.size.value=N.size*_,G.scale.value=z*0.5,N.map)G.map.value=N.map,$(N.map,G.uvTransform);if(N.alphaMap)G.alphaMap.value=N.alphaMap,$(N.alphaMap,G.alphaMapTransform);if(N.alphaTest>0)G.alphaTest.value=N.alphaTest}function Y(G,N){if(G.diffuse.value.copy(N.color),G.opacity.value=N.opacity,G.rotation.value=N.rotation,N.map)G.map.value=N.map,$(N.map,G.mapTransform);if(N.alphaMap)G.alphaMap.value=N.alphaMap,$(N.alphaMap,G.alphaMapTransform);if(N.alphaTest>0)G.alphaTest.value=N.alphaTest}function E(G,N){G.specular.value.copy(N.specular),G.shininess.value=Math.max(N.shininess,0.0001)}function F(G,N){if(N.gradientMap)G.gradientMap.value=N.gradientMap}function q(G,N){if(G.metalness.value=N.metalness,N.metalnessMap)G.metalnessMap.value=N.metalnessMap,$(N.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=N.roughness,N.roughnessMap)G.roughnessMap.value=N.roughnessMap,$(N.roughnessMap,G.roughnessMapTransform);if(N.envMap)G.envMapIntensity.value=N.envMapIntensity}function R(G,N,_){if(G.ior.value=N.ior,N.diffuseRoughness>0){if(G.diffuseRoughness.value=N.diffuseRoughness,N.diffuseRoughnessMap)G.diffuseRoughnessMap.value=N.diffuseRoughnessMap,$(N.diffuseRoughnessMap,G.diffuseRoughnessMapTransform)}if(N.sheen>0){if(G.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),G.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)G.sheenColorMap.value=N.sheenColorMap,$(N.sheenColorMap,G.sheenColorMapTransform);if(N.sheenRoughnessMap)G.sheenRoughnessMap.value=N.sheenRoughnessMap,$(N.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(G.clearcoat.value=N.clearcoat,G.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)G.clearcoatMap.value=N.clearcoatMap,$(N.clearcoatMap,G.clearcoatMapTransform);if(N.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,$(N.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(G.clearcoatNormalMap.value=N.clearcoatNormalMap,$(N.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===M9)G.clearcoatNormalScale.value.negate()}}if(N.dispersion>0)G.dispersion.value=N.dispersion;if(N.retroreflectivity>0)G.retroreflectivity.value=N.retroreflectivity;if(N.iridescence>0){if(G.iridescence.value=N.iridescence,G.iridescenceIOR.value=N.iridescenceIOR,G.iridescenceThicknessMinimum.value=N.iridescenceThicknessMinimum,G.iridescenceThicknessMaximum.value=N.iridescenceThicknessMaximum,N.iridescenceMap)G.iridescenceMap.value=N.iridescenceMap,$(N.iridescenceMap,G.iridescenceMapTransform);if(N.iridescenceThicknessMap)G.iridescenceThicknessMap.value=N.iridescenceThicknessMap,$(N.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(N.transmission>0){if(G.transmission.value=N.transmission,G.transmissionSamplerMap.value=_.texture,G.transmissionSamplerSize.value.set(_.width,_.height),N.transmissionMap)G.transmissionMap.value=N.transmissionMap,$(N.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=N.thickness,N.thicknessMap)G.thicknessMap.value=N.thicknessMap,$(N.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=N.attenuationDistance,G.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(G.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)G.anisotropyMap.value=N.anisotropyMap,$(N.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=N.specularIntensity,G.specularColor.value.copy(N.specularColor),N.specularColorMap)G.specularColorMap.value=N.specularColorMap,$(N.specularColorMap,G.specularColorMapTransform);if(N.specularIntensityMap)G.specularIntensityMap.value=N.specularIntensityMap,$(N.specularIntensityMap,G.specularIntensityMapTransform)}function V(G,N){if(N.matcap)G.matcap.value=N.matcap}function A(G,N){let _=Q.get(N).light;G.referencePosition.value.setFromMatrixPosition(_.matrixWorld),G.nearDistance.value=_.shadow.camera.near,G.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:K}}function eN(J,Q,$,W){let K={},Z={};function X(_,z){let B=z.program;W.uniformBlockBinding(_,B,K[_.id])}function H(_,z){let B=K[_.id];if(B===void 0)V(_),B=U(_),K[_.id]=B,_.addEventListener("dispose",G);let P=z.program;W.updateUBOMapping(_,P);let j=Q.render.frame;if(Z[_.id]!==j)Y(_),Z[_.id]=j}function U(_){let z=J.createBuffer(),B=_.__size,P=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,B,P),J.bindBuffer(J.UNIFORM_BUFFER,null),z}function Y(_){let z=K[_.id],B=_.uniforms,P=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,z);for(let j=0,O=B.length;j<O;j++){let k=B[j];if(Array.isArray(k))for(let S=0,c=k.length;S<c;S++)E(k[S],j,S,P);else E(k,j,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(_,z,B,P){if(q(_,z,B,P)===!0){let{__offset:j,value:O}=_;if(Array.isArray(O)){let k=0;for(let S=0;S<O.length;S++){let c=O[S],f=A(c,!0);F(c,_.__data,k),k+=f.storage/Float32Array.BYTES_PER_ELEMENT}}else F(O,_.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,j,_.__data)}}function F(_,z,B){if(typeof _==="number"||typeof _==="boolean")z[B]=_;else if(_.isMatrix3)z[B]=_.elements[0],z[B+1]=_.elements[1],z[B+2]=_.elements[2],z[B+3]=0,z[B+4]=_.elements[3],z[B+5]=_.elements[4],z[B+6]=_.elements[5],z[B+7]=0,z[B+8]=_.elements[6],z[B+9]=_.elements[7],z[B+10]=_.elements[8],z[B+11]=0;else if(ArrayBuffer.isView(_))z.set(_.subarray(0,z.length-B),B);else _.toArray(z,B)}function q(_,z,B,P){let j=_.value,O=z+"_"+B;if(Array.isArray(j)){if(P[O]===void 0)P[O]=[];let k=P[O],S=!1;for(let c=0;c<j.length;c++)if(R(j[c],k,c)===!0)S=!0;return S}return R(j,P,O)}function R(_,z,B){if(z[B]===void 0){if(typeof _==="number"||typeof _==="boolean")z[B]=_;else if(ArrayBuffer.isView(_))z[B]=_.slice();else z[B]=_.clone();return!0}else{let P=z[B];if(typeof _==="number"||typeof _==="boolean"){if(P!==_)return z[B]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function V(_){let z=_.uniforms,B=0,P=16;for(let O=0,k=z.length;O<k;O++){let S=Array.isArray(z[O])?z[O]:[z[O]];for(let c=0,f=S.length;c<f;c++){let d=S[c],t=Array.isArray(d.value)?d.value:[d.value],w=Array.isArray(z[O])||Array.isArray(d.value),a=B;for(let u=0,O0=t.length;u<O0;u++){let r=t[u],Y0=A(r,w),F0=B%P,v0=F0%Y0.boundary,$0=F0+v0;if(B+=v0,$0!==0&&P-$0<Y0.storage)B+=P-$0;if(u===0)a=B;B+=Y0.storage}let K0=d.type==="int"?Int32Array:d.type==="uint"?Uint32Array:Float32Array;d.__data=new K0((B-a)/Float32Array.BYTES_PER_ELEMENT),d.__offset=a}}let j=B%P;if(j>0)B+=P-j;return _.__size=B,_.__cache={},this}function A(_,z){let B={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")B.boundary=4,B.storage=4;else if(_.isVector2)B.boundary=8,B.storage=8;else if(_.isVector3||_.isColor)B.boundary=16,B.storage=12;else if(_.isVector4)B.boundary=16,B.storage=16;else if(_.isMatrix3)B.boundary=16,B.storage=48;else if(_.isMatrix4)B.boundary=16,B.storage=64;else if(_.isTexture)n0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))B.boundary=16,B.storage=_.byteLength;else n0("WebGLRenderer: Unsupported uniform value type.",_);if(z===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function G(_){let z=_.target;z.removeEventListener("dispose",G),J.deleteBuffer(K[z.id]),delete K[z.id],delete Z[z.id]}function N(){for(let _ in K)J.deleteBuffer(K[_]);K={},Z={}}return{bind:X,update:H,dispose:N}}var Jq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e9=null;function Qq(){if(e9===null)e9=new DW(Jq,16,16,u8,t9),e9.name="DFG_LUT",e9.minFilter=f9,e9.magFilter=f9,e9.wrapS=t6,e9.wrapT=t6,e9.generateMipmaps=!1,e9.needsUpdate=!0;return e9}class gW{constructor(J={}){let{canvas:Q=AZ(),context:$=null,depth:W=!0,stencil:K=!1,alpha:Z=!1,antialias:X=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:U=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:F=!1,outputBufferType:q=d9}=J;this.isWebGLRenderer=!0;let R;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=$.getContextAttributes().alpha}else R=Z;let V=q,A=new Set([P$,C$,z$]),G=new Set([d9,C8,e7,d8,B$,_$]),N=new Uint32Array(4),_=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[]},B=null,P=null,j=[],O=[],k=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=r9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,c=!1,f=null,d=null,t=null,w=null;this._outputColorSpace=n8;let a=0,K0=0,u=null,O0=-1,r=null,Y0=new gJ,F0=new gJ,v0=null,$0=new t0(0),G0=0,C0=Q.width,g0=Q.height,m0=1,S0=null,EJ=null,JJ=new gJ(0,0,C0,g0),o0=new gJ(0,0,C0,g0),BJ=!1,XJ=new m8,pJ=new FQ,TJ=!1,E9=!1,Y9=new PJ,uJ=new b,sJ=new gJ,iJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F9=!1;function L9(){return u===null?m0:1}let x=$;function k9(M,y){return Q.getContext(M,y)}let RJ,hJ,A0,kJ,l0,s0,cJ,C,D,p,Z0,W0,R0,M0,i,e,E0,v,Q0,o,q0,T,U0;try{let M={alpha:!0,depth:W,stencil:K,antialias:X,premultipliedAlpha:H,preserveDrawingBuffer:U,powerPreference:Y,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${PK}`);if(Q.addEventListener("webglcontextlost",L0,!1),Q.addEventListener("webglcontextrestored",h0,!1),Q.addEventListener("webglcontextcreationerror",u0,!1),x===null){if(x=k9("webgl2",M),x===null)if(k9("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P0()}catch(M){throw Q.removeEventListener("webglcontextlost",L0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),i0("WebGLRenderer: "+M.message),M}function P0(){if(RJ=new G5(x),RJ.init(),q0=new iN(x,RJ),hJ=new Q5(x,RJ,J,q0),A0=new nN(x,RJ),hJ.reversedDepthBuffer&&F)A0.buffers.depth.setReversed(!0);d=x.createFramebuffer(),t=x.createFramebuffer(),w=x.createFramebuffer(),kJ=new O5(x),l0=new jN,s0=new sN(x,RJ,A0,l0,hJ,q0,kJ),cJ=new q5(S),C=new DY(x),T=new eU(x,C),D=new E5(x,C,kJ,T),p=new D5(x,D,C,T,kJ),v=new R5(x,hJ,s0),i=new $5(l0),Z0=new SN(S,cJ,RJ,hJ,T,i),W0=new tN(S,l0),R0=new fN,M0=new pN(RJ),E0=new tU(S,cJ,A0,p,R,H),e=new cN(S,p,hJ),U0=new eN(x,kJ,hJ,A0),Q0=new J5(x,RJ,kJ),o=new F5(x,RJ,kJ),kJ.programs=Z0.programs,S.capabilities=hJ,S.extensions=RJ,S.properties=l0,S.renderLists=R0,S.shadowMap=e,S.state=A0,S.info=kJ}if(V!==d9)k=new M5(V,Q.width,Q.height,X,W,K);let B0=new IX(S,x);this.xr=B0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let M=RJ.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=RJ.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return m0},this.setPixelRatio=function(M){if(M===void 0)return;m0=M,this.setSize(C0,g0,!1)},this.getSize=function(M){return M.set(C0,g0)},this.setSize=function(M,y,n=!0){if(B0.isPresenting){n0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(C0=M,g0=y,Q.width=Math.floor(M*m0),Q.height=Math.floor(y*m0),n===!0)Q.style.width=M+"px",Q.style.height=y+"px";if(k!==null)k.setSize(Q.width,Q.height);this.setViewport(0,0,M,y)},this.getDrawingBufferSize=function(M){return M.set(C0*m0,g0*m0).floor()},this.setDrawingBufferSize=function(M,y,n){C0=M,g0=y,m0=n,Q.width=Math.floor(M*n),Q.height=Math.floor(y*n),this.setViewport(0,0,M,y)},this.setEffects=function(M){if(V===d9){i0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let y=0;y<M.length;y++)if(M[y].isOutputPass===!0){n0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Y0)},this.getViewport=function(M){return M.copy(JJ)},this.setViewport=function(M,y,n,m){if(M.isVector4)JJ.set(M.x,M.y,M.z,M.w);else JJ.set(M,y,n,m);A0.viewport(Y0.copy(JJ).multiplyScalar(L9()).round())},this.getScissor=function(M){return M.copy(o0)},this.setScissor=function(M,y,n,m){if(M.isVector4)o0.set(M.x,M.y,M.z,M.w);else o0.set(M,y,n,m);A0.scissor(F0.copy(o0).multiplyScalar(L9()).round())},this.getScissorTest=function(){return BJ},this.setScissorTest=function(M){A0.setScissorTest(BJ=M)},this.setOpaqueSort=function(M){S0=M},this.setTransparentSort=function(M){EJ=M},this.getClearColor=function(M){return M.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor(...arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha(...arguments)},this.clear=function(M=!0,y=!0,n=!0){let m=0;if(M){let h=!1;if(u!==null){let k0=u.texture.format;h=A.has(k0)}if(h){let k0=u.texture.type,f0=G.has(k0),D0=E0.getClearColor(),_0=E0.getClearAlpha(),y0=D0.r,a0=D0.g,$J=D0.b;if(f0)N[0]=y0,N[1]=a0,N[2]=$J,N[3]=_0,x.clearBufferuiv(x.COLOR,0,N);else _[0]=y0,_[1]=a0,_[2]=$J,_[3]=_0,x.clearBufferiv(x.COLOR,0,_)}else m|=x.COLOR_BUFFER_BIT}if(y)m|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(n)m|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)x.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),f=M},this.dispose=function(){Q.removeEventListener("webglcontextlost",L0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),E0.dispose(),R0.dispose(),M0.dispose(),s0.dispose(),l0.dispose(),cJ.dispose(),p.dispose(),D.dispose(),T.dispose(),U0.dispose(),Z0.dispose(),B0.dispose(),B0.removeEventListener("sessionstart",E6),B0.removeEventListener("sessionend",F6),Q8.stop()};function L0(M){M.preventDefault(),c7("WebGLRenderer: Context Lost."),c=!0}function h0(){c7("WebGLRenderer: Context Restored."),c=!1;let M=kJ.autoReset,y=e.enabled,n=e.autoUpdate,m=e.needsUpdate,h=e.type;P0(),kJ.autoReset=M,e.enabled=y,e.autoUpdate=n,e.needsUpdate=m,e.type=h}function u0(M){i0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function s(M){let y=M.target;y.removeEventListener("dispose",s),FJ(y)}function FJ(M){mJ(M),l0.remove(M)}function mJ(M){let y=l0.get(M).programs;if(y!==void 0){if(y.forEach(function(n){Z0.releaseProgram(n)}),M.isShaderMaterial)Z0.releaseShaderCache(M)}}this.renderBufferDirect=function(M,y,n,m,h,k0){if(y===null)y=iJ;let f0=h.isMesh&&h.matrixWorld.determinantAffine()<0,D0=vQ(M,y,n,m,h);A0.setMaterial(m,f0);let _0=n.index,y0=1;if(m.wireframe===!0){if(_0=D.getWireframeAttribute(n),_0===void 0)return;y0=2}let a0=n.drawRange,$J=n.attributes.position,T0=a0.start*y0,WJ=(a0.start+a0.count)*y0;if(k0!==null)T0=Math.max(T0,k0.start*y0),WJ=Math.min(WJ,(k0.start+k0.count)*y0);if(_0!==null)T0=Math.max(T0,0),WJ=Math.min(WJ,_0.count);else if($J!==void 0&&$J!==null)T0=Math.max(T0,0),WJ=Math.min(WJ,$J.count);let bJ=WJ-T0;if(bJ<0||bJ===1/0)return;T.setup(h,m,D0,n,_0);let MJ,DJ=Q0;if(_0!==null)MJ=C.get(_0),DJ=o,DJ.setIndex(MJ);if(h.isMesh)if(m.wireframe===!0)A0.setLineWidth(m.wireframeLinewidth*L9()),DJ.setMode(x.LINES);else DJ.setMode(x.TRIANGLES);else if(h.isLine){let xJ=m.linewidth;if(xJ===void 0)xJ=1;if(A0.setLineWidth(xJ*L9()),h.isLineSegments)DJ.setMode(x.LINES);else if(h.isLineLoop)DJ.setMode(x.LINE_LOOP);else DJ.setMode(x.LINE_STRIP)}else if(h.isPoints)DJ.setMode(x.POINTS);else if(h.isSprite)DJ.setMode(x.TRIANGLES);if(h.isBatchedMesh)if(!RJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:xJ,_multiDrawCounts:w0,_multiDrawCount:W9}=h,GJ=_0?C.get(_0).bytesPerElement:1,tJ=l0.get(m).currentProgram.getUniforms();for(let eJ=0;eJ<W9;eJ++)tJ.setValue(x,"_gl_DrawID",eJ),DJ.render(xJ[eJ]/GJ,w0[eJ])}else DJ.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)DJ.renderInstances(T0,bJ,h.count);else if(n.isInstancedBufferGeometry){let xJ=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,w0=Math.min(n.instanceCount,xJ);DJ.renderInstances(T0,bJ,w0)}else DJ.render(T0,bJ)};function fJ(M,y,n,m){if(f!==null&&M.isNodeMaterial)f.setObject(m,M);if(TJ===!0)i.setState(M,n,!1);if(M.transparent===!0&&M.side===X9&&M.forceSinglePass===!1)M.side=M9,M.needsUpdate=!0,S8(M,y,m),M.side=I7,M.needsUpdate=!0,S8(M,y,m),M.side=X9;else S8(M,y,m)}this.compile=function(M,y,n=null){if(n===null)n=M;if(f!==null)f.renderStart(M,y,n);if(P=M0.get(n),P.init(y),O.push(P),n.traverseVisible(function(h){if(h.isLight&&h.layers.test(y.layers)){if(P.pushLight(h),h.castShadow)P.pushShadow(h)}}),M!==n)M.traverseVisible(function(h){if(h.isLight&&h.layers.test(y.layers)){if(P.pushLight(h),h.castShadow)P.pushShadow(h)}});if(P.setupLights(),f!==null)f.updateLights(P.state.lightsArray);if(E9=this.localClippingEnabled,TJ=i.init(this.clippingPlanes,E9),TJ===!0)i.setGlobalState(this.clippingPlanes,y);if(f!==null)e.render(P.state.shadowsArray,n,y);let m=new Set;if(M.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let k0=h.material;if(k0)if(Array.isArray(k0))for(let f0=0;f0<k0.length;f0++){let D0=k0[f0];fJ(D0,n,y,h),m.add(D0)}else fJ(k0,n,y,h),m.add(k0)}),P=O.pop(),f!==null)f.renderEnd();return m},this.compileAsync=function(M,y,n=null){let m=this.compile(M,y,n);return new Promise((h)=>{function k0(){if(m.forEach(function(f0){let _0=l0.get(f0).currentProgram;if(_0===void 0||_0.isReady())m.delete(f0)}),m.size===0){h(M);return}setTimeout(k0,10)}if(RJ.get("KHR_parallel_shader_compile")!==null)k0();else setTimeout(k0,10)})};let b9=null;function G6(M){if(b9)b9(M)}function E6(){Q8.stop()}function F6(){Q8.start()}let Q8=new XX;if(Q8.setAnimationLoop(G6),typeof self!=="undefined")Q8.setContext(self);this.setAnimationLoop=function(M){b9=M,B0.setAnimationLoop(M),M===null?Q8.stop():Q8.start()},B0.addEventListener("sessionstart",E6),B0.addEventListener("sessionend",F6),this.render=function(M,y){if(y!==void 0&&y.isCamera!==!0){i0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(c===!0)return;if(f!==null)f.renderStart(M,y);let n=B0.enabled===!0&&B0.isPresenting===!0,m=k!==null&&(u===null||n)&&k.begin(S,u);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(B0.enabled===!0&&B0.isPresenting===!0&&(k===null||k.isCompositing()===!1)){if(B0.cameraAutoUpdate===!0)B0.updateCamera(y);y=B0.getCamera()}if(M.isScene===!0)M.onBeforeRender(S,M,y,u);if(P=M0.get(M,O.length),P.init(y),P.state.textureUnits=s0.getTextureUnits(),O.push(P),Y9.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera)pJ.setFromArrayCamera(y);else XJ.setFromProjectionMatrix(Y9,GW,y.reversedDepth);if(E9=this.localClippingEnabled,TJ=i.init(this.clippingPlanes,E9),B=R0.get(M,j.length),B.init(),j.push(B),this.info.render.frame++,B0.enabled===!0&&B0.isPresenting===!0){let f0=S.xr.getDepthSensingMesh();if(f0!==null)T7(f0,y,-1/0,S.sortObjects)}if(T7(M,y,0,S.sortObjects),B.finish(),f!==null)f.updateLights(P.state.lightsArray);if(S.sortObjects===!0)B.sort(S0,EJ);if(F9=B0.enabled===!1||B0.isPresenting===!1||B0.hasDepthSensing()===!1,F9)E0.addToRenderList(B,M);if(this.info.autoReset===!0)this.info.reset();if(TJ===!0)i.beginShadows();let h=P.state.shadowsArray;if(e.render(h,M,y),TJ===!0)i.endShadows();if((m&&k.hasRenderPass())===!1){let{opaque:f0,transmissive:D0}=B;if(P.setupLights(),y.isArrayCamera){let _0=y.cameras;if(D0.length>0)for(let y0=0,a0=_0.length;y0<a0;y0++){let $J=_0[y0];R6(f0,D0,M,$J)}if(F9)E0.render(M);for(let y0=0,a0=_0.length;y0<a0;y0++){let $J=_0[y0];O6(B,M,$J,$J.viewport)}}else{if(D0.length>0)R6(f0,D0,M,y);if(F9)E0.render(M);O6(B,M,y)}}if(u!==null&&K0===0)s0.updateMultisampleRenderTarget(u),s0.updateRenderTargetMipmap(u);if(m)k.end(S);if(M.isScene===!0)M.onAfterRender(S,M,y);if(T.resetDefaultState(),O0=-1,r=null,O.pop(),O.length>0){if(P=O[O.length-1],s0.setTextureUnits(P.state.textureUnits),TJ===!0)i.setGlobalState(S.clippingPlanes,P.state.camera)}else P=null;if(j.pop(),j.length>0)B=j[j.length-1];else B=null;if(f!==null)f.renderEnd()};function T7(M,y,n,m){if(M.visible===!1)return;if(M.layers.test(y.layers)){if(M.isGroup)n=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(y)}else if(M.isLight){if(P.pushLight(M),M.castShadow)P.pushShadow(M)}else if(M.isSprite){let f0=y.isArrayCamera?pJ:XJ;if(!M.frustumCulled||M.intersectsFrustum(f0)){if(m)sJ.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Y9);let D0=p.update(M),_0=M.material;if(_0.visible)B.push(M,D0,_0,n,sJ.z,null,y)}}else if(M.isMesh||M.isLine||M.isPoints){let f0=y.isArrayCamera?pJ:XJ;if(!M.frustumCulled||M.intersectsFrustum(f0)){let D0=p.update(M),_0=M.material;if(m){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();sJ.copy(M.boundingSphere.center)}else{if(D0.boundingSphere===null)D0.computeBoundingSphere();sJ.copy(D0.boundingSphere.center)}sJ.applyMatrix4(M.matrixWorld).applyMatrix4(Y9)}if(Array.isArray(_0)){let y0=D0.groups;for(let a0=0,$J=y0.length;a0<$J;a0++){let T0=y0[a0],WJ=_0[T0.materialIndex];if(WJ&&WJ.visible)B.push(M,D0,WJ,n,sJ.z,T0,y)}}else if(_0.visible)B.push(M,D0,_0,n,sJ.z,null,y)}}}let k0=M.children;for(let f0=0,D0=k0.length;f0<D0;f0++)T7(k0[f0],y,n,m)}function O6(M,y,n,m){let{opaque:h,transmissive:k0,transparent:f0}=M;if(P.setupLightsView(n),TJ===!0)i.setGlobalState(S.clippingPlanes,n);if(m)A0.viewport(Y0.copy(m));if(h.length>0)J7(h,y,n);if(k0.length>0)J7(k0,y,n);if(f0.length>0)J7(f0,y,n);A0.buffers.depth.setTest(!0),A0.buffers.depth.setMask(!0),A0.buffers.color.setMask(!0),A0.setPolygonOffset(!1)}function R6(M,y,n,m){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[m.id]===void 0){let T0=RJ.has("EXT_color_buffer_half_float")||RJ.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[m.id]=new y9(1,1,{generateMipmaps:!0,type:T0?t9:d9,minFilter:z8,samples:Math.max(4,hJ.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:YJ.workingColorSpace})}let k0=P.state.transmissionRenderTarget[m.id],f0=m.viewport||Y0;k0.setSize(f0.z*S.transmissionResolutionScale,f0.w*S.transmissionResolutionScale);let D0=S.getRenderTarget(),_0=S.getActiveCubeFace(),y0=S.getActiveMipmapLevel();if(S.setRenderTarget(k0),S.getClearColor($0),G0=S.getClearAlpha(),G0<1)S.setClearColor(16777215,0.5);if(S.clear(),F9)E0.render(n);let a0=S.toneMapping;S.toneMapping=r9;let $J=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(P.setupLightsView(m),TJ===!0)i.setGlobalState(S.clippingPlanes,m);if(J7(M,n,m),s0.updateMultisampleRenderTarget(k0),s0.updateRenderTargetMipmap(k0),RJ.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let WJ=0,bJ=y.length;WJ<bJ;WJ++){let MJ=y[WJ],{object:DJ,geometry:xJ,material:w0,group:W9}=MJ;if(w0.side===X9&&DJ.layers.test(m.layers)){let GJ=w0.side;w0.side=M9,w0.needsUpdate=!0,S7(DJ,n,m,xJ,w0,W9),w0.side=GJ,w0.needsUpdate=!0,T0=!0}}if(T0===!0)s0.updateMultisampleRenderTarget(k0),s0.updateRenderTargetMipmap(k0)}if(S.setRenderTarget(D0,_0,y0),S.setClearColor($0,G0),$J!==void 0)m.viewport=$J;S.toneMapping=a0}function J7(M,y,n){let m=y.isScene===!0?y.overrideMaterial:null;for(let h=0,k0=M.length;h<k0;h++){let f0=M[h],{object:D0,geometry:_0,group:y0}=f0,a0=f0.material;if(a0.allowOverride===!0&&m!==null)a0=m;if(D0.layers.test(n.layers))S7(D0,y,n,_0,a0,y0)}}function S7(M,y,n,m,h,k0){if(f!==null&&h.isNodeMaterial)f.setObject(M,h);if(M.onBeforeRender(S,y,n,m,h,k0),M.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),h.onBeforeRender(S,y,n,m,M,k0),h.transparent===!0&&h.side===X9&&h.forceSinglePass===!1)h.side=M9,h.needsUpdate=!0,S.renderBufferDirect(n,y,m,h,M,k0),h.side=I7,h.needsUpdate=!0,S.renderBufferDirect(n,y,m,h,M,k0),h.side=X9;else S.renderBufferDirect(n,y,m,h,M,k0);M.onAfterRender(S,y,n,m,h,k0)}function x9(M){let y=0;for(let n of M)if(n.texture!==null)y++;return y}function S8(M,y,n){if(y.isScene!==!0)y=iJ;let m=l0.get(M),h=P.state.lights,k0=P.state.shadowsArray,f0=h.state.version,D0=Z0.getParameters(M,h.state,k0,y,n,P.state.lightProbeGridArray),_0=Z0.getProgramCacheKey(D0),y0=m.programs;m.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?y.environment:null,m.fog=y.fog;let a0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(m.envMap=cJ.get(M.envMap||m.environment,a0),m.envMapRotation=m.environment!==null&&M.envMap===null?y.environmentRotation:M.envMapRotation,y0===void 0)M.addEventListener("dispose",s),y0=new Map,m.programs=y0,m.programVariants=new Map;let $J=y0.get(_0);if($J!==void 0){if(m.currentProgram===$J&&m.lightsStateVersion===f0)return g9(M,D0),$J}else{if(D0.uniforms=Z0.getUniforms(M),f!==null&&M.isNodeMaterial)f.build(M,n,D0);M.onBeforeCompile(D0,S),$J=Z0.acquireProgram(D0,_0),y0.set(_0,$J),m.uniforms=D0.uniforms}let T0=m.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)T0.clippingPlanes=i.uniform;if(g9(M,D0),m.needsLights=j8(M),m.lightsStateVersion=f0,m.needsLights)T0.ambientLightColor.value=h.state.ambient,T0.lightProbe.value=h.state.probe,T0.sunLights.value=h.state.sun,T0.sunLightShadows.value=h.state.sunShadow,T0.directionalLights.value=h.state.directional,T0.directionalLightShadows.value=h.state.directionalShadow,T0.spotLights.value=h.state.spot,T0.spotLightShadows.value=h.state.spotShadow,T0.rectAreaLights.value=h.state.rectArea,T0.ltc_1.value=h.state.rectAreaLTC1,T0.ltc_2.value=h.state.rectAreaLTC2,T0.pointLights.value=h.state.point,T0.pointLightShadows.value=h.state.pointShadow,T0.hemisphereLights.value=h.state.hemi,T0.sunShadowMatrix.value=h.state.sunShadowMatrix,T0.sunShadowCascade.value=h.state.sunShadowCascade,T0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,T0.spotLightMatrix.value=h.state.spotLightMatrix,T0.spotLightMap.value=h.state.spotLightMap,T0.pointShadowMatrix.value=h.state.pointShadowMatrix;return m.numLightProbeGrids=x9(P.state.lightProbeGridArray),m.currentProgram=$J,m.uniformsList=null,$J}function jQ(M,y,n,m,h){let k0=l0.get(M),f0=k0.currentProgram.id+","+m+","+h,D0=k0.programVariants.get(f0);if(D0===void 0)D0=S8(M,y,n),k0.programVariants.set(f0,D0);else k0.currentProgram=D0,k0.uniformsList=null,k0.outputColorSpace=m,k0.toneMapping=h;return D0}function D6(M){if(M.uniformsList===null){let y=M.currentProgram.getUniforms();M.uniformsList=N6.seqWithValue(y.seq,M.uniforms)}return M.uniformsList}function g9(M,y){let n=l0.get(M);n.outputColorSpace=y.outputColorSpace,n.batching=y.batching,n.batchingColor=y.batchingColor,n.instancing=y.instancing,n.instancingColor=y.instancingColor,n.instancingMorph=y.instancingMorph,n.skinning=y.skinning,n.morphTargets=y.morphTargets,n.morphNormals=y.morphNormals,n.morphColors=y.morphColors,n.morphTargetsCount=y.morphTargetsCount,n.numClippingPlanes=y.numClippingPlanes,n.numIntersection=y.numClipIntersection,n.vertexAlphas=y.vertexAlphas,n.vertexTangents=y.vertexTangents,n.toneMapping=y.toneMapping}function vQ(M,y,n,m,h){if(y.isScene!==!0)y=iJ;s0.resetTextureUnits();let k0=y.fog,f0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?y.environment:null,D0=u===null?S.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:YJ.workingColorSpace,_0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,y0=cJ.get(m.envMap||f0,_0),a0=m.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,$J=!!n.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),T0=!!n.morphAttributes.position,WJ=!!n.morphAttributes.normal,bJ=!!n.morphAttributes.color,MJ=r9;if(m.toneMapped){if(u===null||u.isXRRenderTarget===!0)MJ=S.toneMapping}let DJ=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,xJ=DJ!==void 0?DJ.length:0,w0=l0.get(m),W9=P.state.lights;if(TJ===!0){if(E9===!0||M!==r){let SJ=M===r&&m.id===O0;i.setState(m,M,SJ)}}let GJ=!1,tJ=!1;if(m.version===w0.__version){if(w0.needsLights&&w0.lightsStateVersion!==W9.state.version)GJ=!0;else if(h.isBatchedMesh&&w0.batching===!1)GJ=!0;else if(!h.isBatchedMesh&&w0.batching===!0)GJ=!0;else if(h.isBatchedMesh&&w0.batchingColor===!0&&h._colorsTexture===null)GJ=!0;else if(h.isBatchedMesh&&w0.batchingColor===!1&&h._colorsTexture!==null)GJ=!0;else if(h.isInstancedMesh&&w0.instancing===!1)GJ=!0;else if(!h.isInstancedMesh&&w0.instancing===!0)GJ=!0;else if(h.isSkinnedMesh&&w0.skinning===!1)GJ=!0;else if(!h.isSkinnedMesh&&w0.skinning===!0)GJ=!0;else if(h.isInstancedMesh&&w0.instancingColor===!0&&h.instanceColor===null)GJ=!0;else if(h.isInstancedMesh&&w0.instancingColor===!1&&h.instanceColor!==null)GJ=!0;else if(h.isInstancedMesh&&w0.instancingMorph===!0&&h.morphTexture===null)GJ=!0;else if(h.isInstancedMesh&&w0.instancingMorph===!1&&h.morphTexture!==null)GJ=!0;else if(w0.envMap!==y0)GJ=!0;else if(m.fog===!0&&w0.fog!==k0)GJ=!0;else if(w0.numClippingPlanes!==void 0&&(w0.numClippingPlanes!==i.numPlanes||w0.numIntersection!==i.numIntersection))GJ=!0;else if(w0.vertexAlphas!==a0)GJ=!0;else if(w0.vertexTangents!==$J)GJ=!0;else if(w0.morphTargets!==T0)GJ=!0;else if(w0.morphNormals!==WJ)GJ=!0;else if(w0.morphColors!==bJ)GJ=!0;else if(w0.morphTargetsCount!==xJ)GJ=!0;else if(w0.numLightProbeGrids!==x9(P.state.lightProbeGridArray))GJ=!0;else if(w0.outputColorSpace!==D0||w0.toneMapping!==MJ)tJ=!0}else GJ=!0,w0.__version=m.version;let eJ=w0.currentProgram;if(GJ===!0||tJ===!0){if(eJ=tJ===!0?jQ(m,y,h,D0,MJ):S8(m,y,h),f&&m.isNodeMaterial)f.onUpdateProgram(m,eJ,w0)}let v8=!1,lJ=!1,u9=!1,UJ=eJ.getUniforms(),KJ=w0.uniforms;if(A0.useProgram(eJ.program))v8=!0,lJ=!0,u9=!0;if(m.id!==O0)O0=m.id,lJ=!0;if(v8||r!==M){if(A0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();UJ.setValue(x,"projectionMatrix",M.projectionMatrix),UJ.setValue(x,"viewMatrix",M.matrixWorldInverse);let VJ=UJ.map.cameraPosition;if(VJ!==void 0)VJ.setValue(x,uJ.setFromMatrixPosition(M.matrixWorld));if(hJ.logarithmicDepthBuffer)UJ.setValue(x,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)UJ.setValue(x,"isOrthographic",M.isOrthographicCamera===!0);if(r!==M)r=M,lJ=!0,u9=!0}if(w0.needsLights){if(W9.state.sunShadowMap.length>0)UJ.setValue(x,"sunShadowMap",W9.state.sunShadowMap,s0);if(W9.state.directionalShadowMap.length>0)UJ.setValue(x,"directionalShadowMap",W9.state.directionalShadowMap,s0);if(W9.state.spotShadowMap.length>0)UJ.setValue(x,"spotShadowMap",W9.state.spotShadowMap,s0);if(W9.state.pointShadowMap.length>0)UJ.setValue(x,"pointShadowMap",W9.state.pointShadowMap,s0)}if(h.isSkinnedMesh){UJ.setOptional(x,h,"bindMatrix"),UJ.setOptional(x,h,"bindMatrixInverse");let SJ=h.skeleton;if(SJ){if(SJ.boneTexture===null)SJ.computeBoneTexture();UJ.setValue(x,"boneTexture",SJ.boneTexture,s0)}}if(h.isBatchedMesh){if(UJ.setOptional(x,h,"batchingTexture"),UJ.setValue(x,"batchingTexture",h._matricesTexture,s0),UJ.setOptional(x,h,"batchingIdTexture"),UJ.setValue(x,"batchingIdTexture",h._indirectTexture,s0),UJ.setOptional(x,h,"batchingColorTexture"),h._colorsTexture!==null)UJ.setValue(x,"batchingColorTexture",h._colorsTexture,s0)}let I9=n.morphAttributes;if(I9.position!==void 0||I9.normal!==void 0||I9.color!==void 0)v.update(h,n,eJ);if(lJ||w0.receiveShadow!==h.receiveShadow)w0.receiveShadow=h.receiveShadow,UJ.setValue(x,"receiveShadow",h.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&y.environment!==null)KJ.envMapIntensity.value=y.environmentIntensity;if(KJ.dfgLUT!==void 0)KJ.dfgLUT.value=Qq();if(lJ){if(UJ.setValue(x,"toneMappingExposure",S.toneMappingExposure),w0.needsLights)fQ(KJ,u9);if(k0&&m.fog===!0)W0.refreshFogUniforms(KJ,k0);if(W0.refreshMaterialUniforms(KJ,m,m0,g0,P.state.transmissionRenderTarget[M.id]),w0.needsLights&&w0.numLightProbeGrids>0){let SJ=z,VJ=0;for(let S9 of P.state.lightProbeGridArray){if(S9.texture===null)continue;SJ.textures[VJ]=S9.texture,SJ.min[VJ]=S9.boundingBox.min,SJ.max[VJ]=S9.boundingBox.max,SJ.resolution[VJ]=S9.resolution,VJ++}for(let S9 in SJ)SJ[S9].length=VJ;KJ.probesSH.value=SJ.textures,KJ.probesMin.value=SJ.min,KJ.probesMax.value=SJ.max,KJ.probesResolution.value=SJ.resolution}N6.upload(x,D6(w0),KJ,s0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)N6.upload(x,D6(w0),KJ,s0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)UJ.setValue(x,"center",h.center);if(UJ.setValue(x,"modelViewMatrix",h.modelViewMatrix),UJ.setValue(x,"normalMatrix",h.normalMatrix),UJ.setValue(x,"modelMatrix",h.matrixWorld),m.uniformsGroups!==void 0){let SJ=m.uniformsGroups;for(let VJ=0,S9=SJ.length;VJ<S9;VJ++){let v7=SJ[VJ];U0.update(v7,eJ),U0.bind(v7,eJ)}}return eJ}function fQ(M,y){M.ambientLightColor.needsUpdate=y,M.lightProbe.needsUpdate=y,M.sunLights.needsUpdate=y,M.sunLightShadows.needsUpdate=y,M.directionalLights.needsUpdate=y,M.directionalLightShadows.needsUpdate=y,M.pointLights.needsUpdate=y,M.pointLightShadows.needsUpdate=y,M.spotLights.needsUpdate=y,M.spotLightShadows.needsUpdate=y,M.rectAreaLights.needsUpdate=y,M.hemisphereLights.needsUpdate=y}function j8(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return a},this.getActiveMipmapLevel=function(){return K0},this.getRenderTarget=function(){return u},this.setRenderTargetTextures=function(M,y,n){let m=l0.get(M);if(m.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;l0.get(M.texture).__webglTexture=y,l0.get(M.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:n,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,y){let n=l0.get(M);n.__webglFramebuffer=y,n.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(M,y=0,n=0){u=M,a=y,K0=n;let m=null,h=!1,k0=!1;if(M){let D0=l0.get(M);if(D0.__useDefaultFramebuffer!==void 0){A0.bindFramebuffer(x.FRAMEBUFFER,D0.__webglFramebuffer),Y0.copy(M.viewport),F0.copy(M.scissor),v0=M.scissorTest,A0.viewport(Y0),A0.scissor(F0),A0.setScissorTest(v0),O0=-1;return}else if(D0.__webglFramebuffer===void 0)s0.setupRenderTarget(M);else if(D0.__hasExternalTextures)s0.rebindTextures(M,l0.get(M.texture).__webglTexture,l0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let a0=M.depthTexture;if(D0.__boundDepthTexture!==a0){if(a0!==null&&l0.has(a0)&&(M.width!==a0.image.width||M.height!==a0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(M)}}let _0=M.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)k0=!0;let y0=l0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(y0[y]))m=y0[y][n];else m=y0[y];h=!0}else if(M.samples>0&&s0.useMultisampledRTT(M)===!1)m=l0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(y0))m=y0[n];else m=y0;Y0.copy(M.viewport),F0.copy(M.scissor),v0=M.scissorTest}else Y0.copy(JJ).multiplyScalar(m0).floor(),F0.copy(o0).multiplyScalar(m0).floor(),v0=BJ;if(n!==0)m=d;if(A0.bindFramebuffer(x.FRAMEBUFFER,m))A0.drawBuffers(M,m);if(A0.viewport(Y0),A0.scissor(F0),A0.setScissorTest(v0),h){let D0=l0.get(M.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+y,D0.__webglTexture,n)}else if(k0){let D0=y;for(let _0=0;_0<M.textures.length;_0++){let y0=l0.get(M.textures[_0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+_0,y0.__webglTexture,n,D0)}}else if(M!==null&&n!==0){let D0=l0.get(M.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,D0.__webglTexture,n)}O0=-1};function j7(M){let y=l0.get(M);if(y.__readFormat!==M.format||y.__readType!==M.type)y.__readFormat=M.format,y.__readType=M.type,y.__formatReadable=hJ.textureFormatReadable(M.format),y.__typeReadable=hJ.textureTypeReadable(M.type);return y}if(this.readRenderTargetPixels=function(M,y,n,m,h,k0,f0,D0=0){if(!(M&&M.isWebGLRenderTarget)){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=l0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&f0!==void 0){if(_0=_0[f0],Array.isArray(_0))_0=_0[0]}if(_0){A0.bindFramebuffer(x.FRAMEBUFFER,_0);try{let y0=M.textures[D0],a0=y0.format,$J=y0.type;if(M.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+D0);let T0=j7(y0);if(T0.__formatReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(T0.__typeReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=M.width-m&&(n>=0&&n<=M.height-h))x.readPixels(y,n,m,h,q0.convert(a0),q0.convert($J),k0)}finally{let y0=u!==null?l0.get(u).__webglFramebuffer:null;A0.bindFramebuffer(x.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(M,y,n,m,h,k0,f0,D0=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=l0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&f0!==void 0){if(_0=_0[f0],Array.isArray(_0))_0=_0[0]}if(_0)if(y>=0&&y<=M.width-m&&(n>=0&&n<=M.height-h)){A0.bindFramebuffer(x.FRAMEBUFFER,_0);let y0=M.textures[D0],a0=y0.format,$J=y0.type;if(M.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+D0);let T0=j7(y0);if(T0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(T0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let WJ=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,WJ),x.bufferData(x.PIXEL_PACK_BUFFER,k0.byteLength,x.STREAM_READ),x.readPixels(y,n,m,h,q0.convert(a0),q0.convert($J),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);let bJ=u!==null?l0.get(u).__webglFramebuffer:null;A0.bindFramebuffer(x.FRAMEBUFFER,bJ);let MJ=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await _Z(x,MJ,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,WJ),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,k0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(WJ),x.deleteSync(MJ),k0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,y=null,n=0){let m=Math.pow(2,-n),h=Math.floor(M.image.width*m),k0=Math.floor(M.image.height*m),f0=y!==null?y.x:0,D0=y!==null?y.y:0;s0.setTexture2D(M,0),x.copyTexSubImage2D(x.TEXTURE_2D,n,0,0,f0,D0,h,k0),A0.unbindTexture()},this.copyTextureToTexture=function(M,y,n=null,m=null,h=0,k0=0){let f0,D0,_0,y0,a0,$J,T0,WJ,bJ,MJ=M.isCompressedTexture?M.mipmaps[k0]:M.image;if(n!==null)f0=n.max.x-n.min.x,D0=n.max.y-n.min.y,_0=n.isBox3?n.max.z-n.min.z:1,y0=n.min.x,a0=n.min.y,$J=n.isBox3?n.min.z:0;else{let UJ=Math.pow(2,-h);if(f0=Math.floor(MJ.width*UJ),D0=Math.floor(MJ.height*UJ),M.isDataArrayTexture)_0=MJ.depth;else if(M.isData3DTexture)_0=Math.floor(MJ.depth*UJ);else _0=1;y0=0,a0=0,$J=0}if(m!==null)T0=m.x,WJ=m.y,bJ=m.z;else T0=0,WJ=0,bJ=0;let DJ=q0.convert(y.format),xJ=q0.convert(y.type),w0;if(y.isData3DTexture)s0.setTexture3D(y,0),w0=x.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)s0.setTexture2DArray(y,0),w0=x.TEXTURE_2D_ARRAY;else s0.setTexture2D(y,0),w0=x.TEXTURE_2D;A0.activeTexture(x.TEXTURE0),A0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,y.flipY),A0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),A0.pixelStorei(x.UNPACK_ALIGNMENT,y.unpackAlignment);let W9=A0.getParameter(x.UNPACK_ROW_LENGTH),GJ=A0.getParameter(x.UNPACK_IMAGE_HEIGHT),tJ=A0.getParameter(x.UNPACK_SKIP_PIXELS),eJ=A0.getParameter(x.UNPACK_SKIP_ROWS),v8=A0.getParameter(x.UNPACK_SKIP_IMAGES);A0.pixelStorei(x.UNPACK_ROW_LENGTH,MJ.width),A0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,MJ.height),A0.pixelStorei(x.UNPACK_SKIP_PIXELS,y0),A0.pixelStorei(x.UNPACK_SKIP_ROWS,a0),A0.pixelStorei(x.UNPACK_SKIP_IMAGES,$J);let lJ=M.isDataArrayTexture||M.isData3DTexture,u9=y.isDataArrayTexture||y.isData3DTexture;if(M.isDepthTexture){let UJ=l0.get(M),KJ=l0.get(y),I9=l0.get(UJ.__renderTarget),SJ=l0.get(KJ.__renderTarget);A0.bindFramebuffer(x.READ_FRAMEBUFFER,I9.__webglFramebuffer),A0.bindFramebuffer(x.DRAW_FRAMEBUFFER,SJ.__webglFramebuffer);for(let VJ=0;VJ<_0;VJ++){if(lJ)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,l0.get(M).__webglTexture,h,$J+VJ),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,l0.get(y).__webglTexture,k0,bJ+VJ);x.blitFramebuffer(y0,a0,y0+f0,a0+D0,T0,WJ,T0+f0,WJ+D0,x.DEPTH_BUFFER_BIT,x.NEAREST)}A0.bindFramebuffer(x.READ_FRAMEBUFFER,null),A0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(h!==0||M.isRenderTargetTexture||l0.has(M)){let UJ=l0.get(M),KJ=l0.get(y);A0.bindFramebuffer(x.READ_FRAMEBUFFER,t),A0.bindFramebuffer(x.DRAW_FRAMEBUFFER,w);for(let I9=0;I9<_0;I9++){if(lJ)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,UJ.__webglTexture,h,$J+I9);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,UJ.__webglTexture,h);if(u9)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,KJ.__webglTexture,k0,bJ+I9);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,KJ.__webglTexture,k0);if(h!==0)x.blitFramebuffer(y0,a0,y0+f0,a0+D0,T0,WJ,T0+f0,WJ+D0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(u9)x.copyTexSubImage3D(w0,k0,T0,WJ,bJ+I9,y0,a0,f0,D0);else x.copyTexSubImage2D(w0,k0,T0,WJ,y0,a0,f0,D0)}A0.bindFramebuffer(x.READ_FRAMEBUFFER,null),A0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(u9)if(M.isDataTexture||M.isData3DTexture)x.texSubImage3D(w0,k0,T0,WJ,bJ,f0,D0,_0,DJ,xJ,MJ.data);else if(y.isCompressedArrayTexture)x.compressedTexSubImage3D(w0,k0,T0,WJ,bJ,f0,D0,_0,DJ,MJ.data);else x.texSubImage3D(w0,k0,T0,WJ,bJ,f0,D0,_0,DJ,xJ,MJ);else if(M.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,k0,T0,WJ,f0,D0,DJ,xJ,MJ.data);else if(M.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,k0,T0,WJ,MJ.width,MJ.height,DJ,MJ.data);else x.texSubImage2D(x.TEXTURE_2D,k0,T0,WJ,f0,D0,DJ,xJ,MJ);if(A0.pixelStorei(x.UNPACK_ROW_LENGTH,W9),A0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,GJ),A0.pixelStorei(x.UNPACK_SKIP_PIXELS,tJ),A0.pixelStorei(x.UNPACK_SKIP_ROWS,eJ),A0.pixelStorei(x.UNPACK_SKIP_IMAGES,v8),k0===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0)x.generateMipmap(w0);A0.unbindTexture()},this.initRenderTarget=function(M){if(l0.get(M).__webglFramebuffer===void 0)s0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)s0.setTextureCube(M,0);else if(M.isData3DTexture)s0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)s0.setTexture2DArray(M,0);else s0.setTexture2D(M,0);A0.unbindTexture()},this.resetState=function(){a=0,K0=0,u=null,A0.reset(),T.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return GW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=YJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=YJ._getUnpackColorSpace()}}(function(){let $=[{id:"plaza",name:"Площадь Капучино",x:0,z:0,color:"#e2a447",fog:1708070,radius:75},{id:"neon",name:"Ночной Неон-Сити",x:0,z:-135,color:"#22d3ee",fog:725036,radius:75},{id:"ice",name:"Ледяной Хребет",x:-135,z:0,color:"#7dd3fc",fog:859960,radius:75},{id:"volcano",name:"Долина Обжарки",x:135,z:0,color:"#fb923c",fog:2494216,radius:75},{id:"citadel",name:"Лапшичная Цитадель",x:0,z:145,color:"#ef4444",fog:2164242,radius:78}],W={plaza_intro:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Жреба! Наконец-то ты прилетел на своём Samsung Galaxy Toilet! У нас беда мирового масштаба."},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Злодей Зворочив захватил Южную Цитадель и выкрал три Кофейных Ядра, чтобы залить весь мир гигантской лапшой!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Лети на Север в Ночной Неон-Сити и найди нашего хакера Кибер-Бина. Он поможет вернуть Ядро Скорости! (Открой карту клавишей M для быстрого перелёта.)"}],neon_intro:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Бип-боп! Привет, Жреба! Мои сканеры засекли Ядро Скорости прямо над небоскрёбами Неон-Сити."},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Пролети сквозь 3 светящихся энергокольца в небе (Space — взлёт, Shift — турбо), чтобы зарядить стабилизатор!"}],neon_done:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Идеально! Ядро Скорости твоё — теперь твой Турбо-ускоритель работает на полную мощность!"},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Держи курс на Запад, к Ледяному Хребту. Леди Фрост ждёт тебя у хрустального озера!"}],ice_intro:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Добро пожаловать в морозные пики, Жреба. Приспешники Зворочива расставили здесь 3 ледяных Лапше-Тотема."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Разбей все 3 тотема выстрелами горячего кофе (клавиша F или клик мышью) и получишь Ядро Льда с Кофейным Щитом!"}],ice_done:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Тотемы разрушены! Ядро Льда активировало твой 3D Кофейный Щит (клавиша 3 или Q)."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Теперь лети на Восток, в Долину Обжарки. Мастер Эспрессо выкует для тебя последнее оружие!"}],volcano_intro:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Ха! Славный реактивный агрегат, Жреба! Но против Зворочива одних стаканчиков мало."},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Подлети и зажги 3 вулканические жаровни в долине (клавиша E рядом с жаровней или пролети сквозь них), чтобы пробудить Ядро Пламени!"}],volcano_done:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Мощь вулкана в твоих очках! Ты открыл Двойной Красный Лазер из глаз (клавиша 2 или R)!"},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Все 3 Ядра собраны! Лети на Юг в Лапшичную Цитадель и останови Босса Зворочива раз и навсегда!"}],boss_intro:[{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"ААААА! ТЫ ВСЁ-ТАКИ ДОБРАЛСЯ ДО МОЕЙ ЦИТАДЕЛИ, ЖРЕБА?!"},{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"НЕ БЫВАТЬ КОФЕ В ЭТОМ МИРЕ! ПОПРОБУЙ МОИ ГИГАНТСКИЕ СПАГЕТТИ И БОЛОНЬЕЗЕ-МЕТЕОРЫ!"}],boss_victory:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"НЕВЕРОЯТНО! Босс Зворочив повержен, а Кофейные Ядра вернули гармонию во все пять земель!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Ты получил +1 500 монет в основной профиль! Теперь открыт свободный режим: исследуй 3D-мир, собирай золотые чашки или сразись со Зворочивым снова!"}]},K={chapter:1,talkedPlaza:!1,talkedNeon:!1,talkedIce:!1,talkedVolcano:!1,ringsCleared:[!1,!1,!1],totemsCleared:[!1,!1,!1],braziersCleared:[!1,!1,!1],cores:{speed:!1,ice:!1,flame:!1},goldenCups:[],bossDefeated:!1,bossWins:0};for(let L=0;L<15;L++)K.goldenCups.push(!1);function Z(){try{let L=localStorage.getItem("schreba_openworld_v1");if(!L)return;let I=JSON.parse(L);if(!I||typeof I!=="object")return;if(typeof I.chapter==="number")K.chapter=Math.max(1,Math.min(6,I.chapter));if(K.talkedPlaza=!!I.talkedPlaza,K.talkedNeon=!!I.talkedNeon,K.talkedIce=!!I.talkedIce,K.talkedVolcano=!!I.talkedVolcano,Array.isArray(I.ringsCleared)&&I.ringsCleared.length===3)K.ringsCleared=I.ringsCleared.map(Boolean);if(Array.isArray(I.totemsCleared)&&I.totemsCleared.length===3)K.totemsCleared=I.totemsCleared.map(Boolean);if(Array.isArray(I.braziersCleared)&&I.braziersCleared.length===3)K.braziersCleared=I.braziersCleared.map(Boolean);if(I.cores)K.cores.speed=!!I.cores.speed,K.cores.ice=!!I.cores.ice,K.cores.flame=!!I.cores.flame;if(Array.isArray(I.goldenCups)&&I.goldenCups.length===15)K.goldenCups=I.goldenCups.map(Boolean);if(K.bossDefeated=!!I.bossDefeated,typeof I.bossWins==="number")K.bossWins=I.bossWins}catch(L){}}function X(){try{localStorage.setItem("schreba_openworld_v1",JSON.stringify(K))}catch(L){}}function H(L){try{let I=localStorage.getItem("schreba_progress_v1"),g=I?JSON.parse(I):{coins:1000};g.coins=Math.floor((Number(g.coins)||1000)+L),localStorage.setItem("schreba_progress_v1",JSON.stringify(g))}catch(I){}}Z();let U=new URLSearchParams(window.location.search),Y={enabled:U.get("mp")==="host"||U.get("mp")==="join",isHost:U.get("mp")==="host",pid:"p_"+Math.random().toString(36).slice(2,10),isPublic:U.get("pub")!=="0",slot:U.get("mp")==="host"?0:1,roomPlayers:[],code:(U.get("code")||"").replace(/\D/g,"").slice(0,4),mode:U.get("mode")==="coop"||U.get("mode")==="free"?U.get("mode"):"pvp",nick:(U.get("nick")||"Игрок").trim().slice(0,16)||"Игрок",peer:null,moveConn:null,evConn:null,connected:!1,matchStarted:!1,helloAck:!1,pingMs:0,pingAcc:0,helloAcc:0,myKills:0,remoteKills:0,respawnT:0,sendAcc:0,remote:{nick:"Друг",hp:100,maxHp:100,hasPos:!1,targetPos:new b(2.5,2.5,10),targetYaw:Math.PI/2,yaw:Math.PI/2,fwd:0,right:0,turbo:!1,laser:!1,shield:!1,alive:!0}};if(Y.enabled)K.cores.speed=!0,K.cores.ice=!0,K.cores.flame=!0;function E(L,I,g){let l=document.createElement("canvas");l.width=256,l.height=72;let J0=new o8(l);J0.colorSpace=n8;let X0=new W6({map:J0,transparent:!0,depthTest:!1}),N0=new GQ(X0);return N0.scale.set(4.6,1.3,1),N0.userData={canvas:l,tex:J0,lastNick:"",lastHp:-1},F(N0,L,I,g),N0}function F(L,I,g,l){let J0=L.userData,X0=Math.max(0,Math.ceil(g));if(J0.lastNick===I&&J0.lastHp===X0)return;J0.lastNick=I,J0.lastHp=X0;let N0=J0.canvas.getContext("2d");N0.clearRect(0,0,256,72),N0.fillStyle="rgba(14, 6, 28, 0.82)",N0.fillRect(16,6,224,58),N0.strokeStyle="#38bdf8",N0.lineWidth=3,N0.strokeRect(16,6,224,58),N0.fillStyle="#ffffff",N0.font="800 22px Inter, Arial, sans-serif",N0.textAlign="center",N0.textBaseline="middle",N0.fillText(I,128,26),N0.fillStyle="rgba(255,255,255,0.18)",N0.fillRect(34,44,188,12);let b0=Math.max(0,Math.min(1,g/Math.max(1,l)));N0.fillStyle=b0>0.35?"#4ade80":"#fb7185",N0.fillRect(34,44,188*b0,12),J0.tex.needsUpdate=!0}let q=null;function R(){try{let L=localStorage.getItem("schreba_progress_v1");if(L){let I=JSON.parse(L);if(I&&I.profile&&I.profile.music&&I.profile.music.sfx===!1)return!1}}catch(L){}return!0}function V(L){if(!R())return;try{let I=window.AudioContext||window.webkitAudioContext;if(!I)return;if(!q)q=new I;if(q.state==="suspended")q.resume();let g=q.currentTime,l=(J0,X0,N0,b0,j0,p0)=>{let c0=q.createOscillator(),d0=q.createGain(),ZJ=g+(p0||0);if(c0.type=b0||"triangle",c0.frequency.setValueAtTime(J0,ZJ),X0)c0.frequency.exponentialRampToValueAtTime(X0,ZJ+N0);d0.gain.setValueAtTime(0.0001,ZJ),d0.gain.linearRampToValueAtTime(j0||0.08,ZJ+0.01),d0.gain.exponentialRampToValueAtTime(0.0001,ZJ+N0),c0.connect(d0),d0.connect(q.destination),c0.start(ZJ),c0.stop(ZJ+N0+0.02)};if(L==="shoot")l(420,720,0.1,"triangle",0.06);else if(L==="laser")l(820,240,0.25,"sawtooth",0.07);else if(L==="shield")l(440,960,0.2,"sine",0.08);else if(L==="ring")l(587,880,0.12,"triangle",0.08,0),l(880,1174,0.18,"triangle",0.08,0.07);else if(L==="cup")l(660,990,0.1,"sine",0.08,0),l(990,1320,0.14,"triangle",0.07,0.06);else if(L==="hit")l(260,150,0.08,"square",0.06);else if(L==="hurt")l(180,62,0.22,"sawtooth",0.1);else if(L==="talk")l(480,560,0.05,"sine",0.045);else if(L==="win")l(523,523,0.12,"triangle",0.09,0),l(659,659,0.12,"triangle",0.09,0.11),l(784,1046,0.3,"triangle",0.1,0.22)}catch(I){}}function A(L,I){let g=Math.hypot(L,I),l=Math.hypot(L,I+135),J0=Math.hypot(L+135,I),X0=Math.hypot(L-135,I),N0=Math.hypot(L,I-145),b0=Math.abs(L)<11&&I>-145&&I<155,j0=Math.abs(I)<11&&L>-145&&L<145,p0=Math.sin(L*0.032)*Math.cos(I*0.032)*3.8+Math.sin((L+I)*0.018)*2.2;if(L<-70)p0+=Math.max(0,(-L-70)*0.045);if(L>70)p0+=Math.max(0,(L-70)*0.035);let c0=(ZJ,J9)=>Math.max(0,Math.min(1,(ZJ-J9)/26)),d0=1;if(d0=Math.min(d0,c0(g,32)),d0=Math.min(d0,c0(l,36)),d0=Math.min(d0,c0(J0,34)),d0=Math.min(d0,c0(X0,34)),d0=Math.min(d0,c0(N0,38)),b0)d0=Math.min(d0,Math.max(0,(Math.abs(L)-6)/5));if(j0)d0=Math.min(d0,Math.max(0,(Math.abs(I)-6)/5));return p0*d0}function G(){let L=document.createElement("canvas");L.width=256,L.height=96;let I=L.getContext("2d");I.clearRect(0,0,256,96),I.fillStyle="#ffffff",I.font='900 34px "Montserrat", Arial, sans-serif',I.textAlign="center",I.textBaseline="middle",I.fillText("SAMSUNG",128,34),I.fillStyle="#e9d5ff",I.font='600 22px "Inter", Arial, sans-serif',I.fillText("Galaxy Toilet",128,68);let g=new o8(L);return g.colorSpace=n8,g}function N(L){let I=document.createElement("canvas");I.width=128,I.height=256;let g=I.getContext("2d");g.fillStyle="#0e0a1f",g.fillRect(0,0,128,256);for(let J0=10;J0<246;J0+=16)for(let X0=10;X0<118;X0+=18){let N0=(X0*13+J0*7)%11>3;g.fillStyle=N0?L||"#38bdf8":"#1c1538",g.globalAlpha=N0?0.45+(X0+J0)%5*0.11:0.7,g.fillRect(X0,J0,10,9)}g.globalAlpha=1;let l=new o8(I);return l.wrapS=r7,l.wrapT=r7,l.colorSpace=n8,l}function _(){let L=document.createElement("canvas");L.width=128,L.height=128;let I=L.getContext("2d");I.fillStyle="#8f1d14",I.fillRect(0,0,128,128);for(let l=0;l<90;l++){let J0=l*37%128,X0=l*53%128,N0=3+l%6;I.fillStyle=l%3===0?"#c8321e":l%3===1?"#5c120c":"#e0a952",I.beginPath(),I.arc(J0,X0,N0,0,Math.PI*2),I.fill()}let g=new o8(L);return g.colorSpace=n8,g}function z(){let L=new _J,I=new e0({color:1117720,roughness:0.16,metalness:0.72}),g=new e0({color:2366771,roughness:0.3,metalness:0.8}),l=new e0({color:12616956,emissive:11032055,emissiveIntensity:2.2,roughness:0.2}),J0=new e0({color:9062182,roughness:0.78}),X0=new e0({color:16047816,roughness:0.75}),N0=new e0({color:15185560,roughness:0.82}),b0=new e0({color:14238495,roughness:0.65}),j0=new e0({color:2497820,roughness:0.6}),p0=new e0({color:460553,roughness:0.08,metalness:0.9,emissive:0,emissiveIntensity:0}),c0=[new x0(0,-0.75),new x0(0.55,-0.68),new x0(0.92,-0.35),new x0(1.06,0.18),new x0(1.02,0.56),new x0(0.84,0.58),new x0(0.75,0.15)],d0=new H0(new Z6(c0,28),I);d0.scale.set(1,1,1.18),d0.position.y=0.25,L.add(d0);let ZJ=new H0(new q9(0.95,0.036,12,32),l);ZJ.rotation.x=Math.PI/2,ZJ.scale.set(1,1.16,1),ZJ.position.y=0.05,L.add(ZJ);let J9=new H0(new q9(0.76,0.03,12,32),l);J9.rotation.x=Math.PI/2,J9.scale.set(1,1.15,1),J9.position.y=-0.22,L.add(J9);let NJ=new _J;NJ.position.set(0,1.45,0.88),NJ.rotation.x=-0.14;let jJ=new H0(new wJ(0.88,0.92,1.65,24,1,!1,-Math.PI*0.35,Math.PI*0.7),I);jJ.scale.set(1,1,0.42),jJ.rotation.y=Math.PI,NJ.add(jJ);let dJ=new H0(new q9(0.86,0.032,10,28,Math.PI),l);dJ.position.set(0,0.18,-0.05),dJ.scale.set(1,1.25,1),NJ.add(dJ),L.add(NJ);let A9=new H0(new nJ(0.78,0.14,0.42),g);A9.position.set(0,0.82,-0.82),A9.rotation.x=0.32,L.add(A9);let n9=new H0(new nJ(0.68,0.04,0.3),l);n9.position.set(0,0.88,-0.82),n9.rotation.x=0.32,L.add(n9);let B9=new yJ({map:G(),transparent:!0}),s9=new H0(new R8(1.12,0.42),B9);s9.position.set(0,0.36,-1.25),s9.rotation.y=Math.PI,L.add(s9);let i9=[];for(let H9 of[-1,1]){let AJ=new _J;AJ.position.set(H9*1.12,0.12,0.25),AJ.rotation.z=H9*-0.25,AJ.rotation.x=0.25;let R9=new H0(new wJ(0.24,0.32,0.88,16),g);R9.rotation.x=Math.PI/2,AJ.add(R9);let $8=new H0(new q9(0.28,0.035,10,20),l);$8.position.z=0.42,AJ.add($8);let fX=new yJ({color:15235577,transparent:!0,opacity:0.88}),A6=new H0(new T9(0.25,1.15,12),fX);A6.rotation.x=Math.PI/2,A6.position.z=0.96,AJ.add(A6);let yX=new yJ({color:16777215,transparent:!0,opacity:0.95}),mQ=new H0(new T9(0.13,0.72,10),yX);mQ.rotation.x=Math.PI/2,mQ.position.z=0.78,AJ.add(mQ),i9.push(A6),L.add(AJ)}let j9=new _J;j9.position.set(0,1.05,-0.58),j9.rotation.x=0.55;let gQ=new H0(new q9(0.28,0.045,10,22),I);j9.add(gQ);let y8=new H0(new wJ(0.08,0.08,0.06,12),g);y8.rotation.x=Math.PI/2,j9.add(y8),L.add(j9);let _9=new _J;_9.position.set(0,0.92,0.06);let k6=new H0(new O8(0.34,0.34,8,16),b0);_9.add(k6);for(let H9 of[-1,1]){let AJ=new H0(new nJ(0.08,0.44,0.36),j0);AJ.position.set(H9*0.16,0.06,-0.02),_9.add(AJ);let R9=new H0(new O8(0.09,0.36,6,10),b0);R9.position.set(H9*0.28,0.06,-0.28),R9.rotation.x=1.15,R9.rotation.z=H9*0.25,_9.add(R9);let $8=new H0(new CJ(0.1,10,10),J0);$8.position.set(H9*0.24,0.13,-0.52),_9.add($8)}let I0=new _J;I0.position.set(0,0.62,-0.02);let V0=new H0(new CJ(0.46,20,18),J0);V0.scale.set(1.06,0.95,1),I0.add(V0);let vJ=new H0(new CJ(0.34,16,14),X0);vJ.position.set(0,-0.1,-0.22),vJ.scale.set(1.18,0.72,0.88),I0.add(vJ);let IJ=new H0(new CJ(0.068,12,10),p0);IJ.position.set(0,-0.06,-0.5),I0.add(IJ);let h8=[];for(let H9 of[-1,1]){let AJ=new _J;AJ.position.set(H9*0.34,0.28,0.02),AJ.rotation.z=H9*-0.42,AJ.rotation.y=H9*-0.18;let R9=new H0(new T9(0.28,0.78,14),J0);R9.scale.set(1,1,0.38),R9.position.y=0.34,AJ.add(R9);let $8=new H0(new T9(0.18,0.58,12),N0);$8.scale.set(1,1,0.28),$8.position.set(0,0.32,-0.06),AJ.add($8),h8.push(AJ),I0.add(AJ)}let pQ=[];for(let H9 of[-1,1]){let AJ=new H0(new CJ(0.175,14,12),p0);AJ.scale.set(1.12,0.9,0.34),AJ.position.set(H9*0.2,0.06,-0.42),pQ.push(AJ),I0.add(AJ)}let tW=new H0(new nJ(0.16,0.035,0.04),g);tW.position.set(0,0.1,-0.46),I0.add(tW),_9.add(I0),L.add(_9);let SX=new yJ({color:3718648,transparent:!0,opacity:0.22,wireframe:!1}),I6=new H0(new CJ(2.15,22,18),SX);I6.position.y=0.9,I6.visible=!1,L.add(I6);let Q7=new _J;Q7.position.set(0,1.58,-0.45);let jX=new yJ({color:16720452,transparent:!0,opacity:0.9}),vX=new yJ({color:16777215});for(let H9 of[-1,1]){let AJ=new H0(new wJ(0.11,0.16,48,10),jX);AJ.rotation.x=Math.PI/2,AJ.position.set(H9*0.19,0,-24),Q7.add(AJ);let R9=new H0(new wJ(0.045,0.06,48,8),vX);R9.rotation.x=Math.PI/2,R9.position.set(H9*0.19,0,-24),Q7.add(R9)}Q7.visible=!1,L.add(Q7);let eW=new V8(11032055,2.8,14);return eW.position.set(0,-0.6,0),L.add(eW),L.userData={flames:i9,wheelGroup:j9,headGroup:I0,ears:h8,glassesMat:p0,shieldDome:I6,laserGroup:Q7},L}function B(){let L=new _J,I=new e0({color:15114076,roughness:0.62}),g=new e0({color:16041835,roughness:0.48}),l=new e0({map:_(),roughness:0.25,metalness:0.1}),J0=new e0({color:16777215,roughness:0.2}),X0=new e0({color:1707272,roughness:0.15}),N0=new e0({color:3868428,roughness:0.7}),b0=new _J;L.add(b0);let j0=new H0(new CJ(1.55,22,18),l);j0.scale.set(1.05,1.22,0.92),b0.add(j0);for(let NJ=0;NJ<6;NJ++){let jJ=new H0(new q9(1.48-Math.abs(NJ-2.5)*0.1,0.11,8,24),g);jJ.rotation.x=Math.PI/2+(NJ%2===0?0.18:-0.18),jJ.position.y=-0.9+NJ*0.36,b0.add(jJ)}let p0=new _J;p0.position.set(0,2.35,0.18);let c0=new H0(new CJ(1.38,24,20),I);c0.scale.set(1.04,0.98,1),p0.add(c0);for(let NJ=0;NJ<12;NJ++){let jJ=NJ/12*Math.PI*2,dJ=new H0(new q9(0.45,0.11,8,16),g);dJ.position.set(Math.cos(jJ)*0.65,1.05+NJ%2*0.14,Math.sin(jJ)*0.55),dJ.rotation.set(jJ*0.5,jJ,0.4),p0.add(dJ)}for(let NJ of[-1,1]){let jJ=new H0(new CJ(0.32,16,14),J0);jJ.position.set(NJ*0.48,0.12,1.15),p0.add(jJ);let dJ=new H0(new CJ(0.16,12,10),X0);dJ.position.set(NJ*0.45,0.1,1.38),p0.add(dJ);let A9=new H0(new O8(0.08,0.46,6,8),g);A9.position.set(NJ*0.48,0.52,1.24),A9.rotation.z=NJ*-0.35+Math.PI/2,p0.add(A9)}let d0=new H0(new CJ(0.17,12,10),I);d0.position.set(0,-0.1,1.38),p0.add(d0);let ZJ=new H0(new CJ(0.42,16,12),N0);ZJ.scale.set(1.05,1.15,0.55),ZJ.position.set(0,-0.58,1.18),p0.add(ZJ),b0.add(p0);for(let NJ of[-1,1]){let jJ=new H0(new O8(0.42,1.15,8,12),I);jJ.position.set(NJ*1.95,1.25,0.2),jJ.rotation.z=NJ*-0.75,b0.add(jJ);let dJ=new H0(new CJ(0.46,12,10),I);dJ.position.set(NJ*2.55,1.85,0.25),b0.add(dJ);let A9=new H0(new wJ(0.18,0.2,18,10),g);A9.position.set(NJ*4.4,10.2,0.25),A9.rotation.z=NJ*-0.22,b0.add(A9);for(let B9=0;B9<3;B9++){let s9=new H0(new wJ(0.05,0.04,1.5+B9*0.35,6),g);s9.position.set(NJ*(2.35+B9*0.18),0.95-B9*0.15,0.25),s9.rotation.z=NJ*0.15,b0.add(s9)}let n9=new H0(new O8(0.48,1.1,8,12),I);n9.position.set(NJ*0.85,-2.05,0.35),n9.rotation.x=-0.35,n9.rotation.z=NJ*0.22,b0.add(n9)}let J9=new V8(16729122,3.5,32);return J9.position.set(0,1,2),b0.add(J9),L.userData={bodyPivot:b0,sauceMat:l,pastaSkin:I},L}function P(){let L=new _J,I=new e0({color:16446959,roughness:0.22}),g=new e0({color:16043936,roughness:0.7}),l=new e0({color:3875606,roughness:0.75}),J0=new e0({color:14853191,metalness:0.82,roughness:0.25}),X0=new yJ({color:16758531}),N0=new H0(new wJ(0.52,0.72,1.35,18),l);N0.position.y=0.85,L.add(N0);let b0=new H0(new nJ(0.36,0.14,0.14),J0);b0.position.set(0,1.4,0.52),L.add(b0);let j0=new H0(new wJ(0.76,0.56,1.05,22),I);j0.position.y=2.05,L.add(j0);let p0=new H0(new q9(0.32,0.08,10,18),I);p0.position.set(0.76,2.05,0),L.add(p0);let c0=new H0(new CJ(0.68,18,12),g);c0.scale.set(1,0.45,1),c0.position.y=2.6,L.add(c0);for(let NJ of[-1,1]){let jJ=new H0(new CJ(0.11,10,10),X0);jJ.position.set(NJ*0.25,2.08,0.65),L.add(jJ)}let d0=new H0(new wJ(0.055,0.055,2.6,10),J0);d0.position.set(-0.88,1.45,0.2),L.add(d0);let ZJ=new H0(new CJ(0.22,14,12),X0);ZJ.position.set(-0.88,2.82,0.2),L.add(ZJ);let J9=new V8(14853191,2.5,14);return J9.position.set(0,2.6,1),L.add(J9),L}function j(){let L=new _J,I=new e0({color:1446436,metalness:0.85,roughness:0.18}),g=new yJ({color:2282478}),l=new yJ({color:6809849,transparent:!0,opacity:0.55,side:X9}),J0=new H0(new CJ(0.85,20,18),I);J0.scale.set(0.88,1.18,0.78),J0.position.y=2,L.add(J0);let X0=new H0(new nJ(0.95,0.42,0.24),new e0({color:400169,emissive:959977,emissiveIntensity:0.6}));X0.position.set(0,2.1,0.58),L.add(X0);for(let j0 of[-1,1]){let p0=new H0(new nJ(0.2,0.16,0.06),g);p0.position.set(j0*0.22,2.12,0.71),L.add(p0);let c0=new H0(new R8(1.1,0.55),l);c0.position.set(j0*1.15,2.25,-0.15),c0.rotation.y=j0*-0.4,c0.rotation.z=j0*0.35,L.add(c0)}let N0=new H0(new q9(1.35,0.04,10,32),g);N0.rotation.x=Math.PI/2.4,N0.position.y=1.95,L.add(N0),L.userData.ring=N0;let b0=new V8(2282478,2.8,16);return b0.position.set(0,2.2,1),L.add(b0),L}function O(){let L=new _J,I=new e0({color:14412542,roughness:0.55}),g=new e0({color:3718648,emissive:165063,emissiveIntensity:0.45,roughness:0.18,transparent:!0,opacity:0.88}),l=new e0({color:12248829,emissive:8246268,emissiveIntensity:1.2,roughness:0.1}),J0=new H0(new T9(0.88,1.95,8),g);J0.position.y=1.05,L.add(J0);let X0=new H0(new CJ(0.52,18,16),I);X0.position.y=2.28,L.add(X0);for(let p0 of[-1,1]){let c0=new H0(new T9(0.22,0.65,8),I);c0.position.set(p0*0.36,2.75,0),c0.rotation.z=p0*-0.35,L.add(c0);let d0=new H0(new CJ(0.08,10,10),l);d0.position.set(p0*0.19,2.32,0.46),L.add(d0)}let N0=new H0(new P7(0.28,0),l);N0.position.y=3.05,L.add(N0),L.userData.crown=N0;let b0=new H0(new wJ(0.05,0.05,2.7,8),l);b0.position.set(0.85,1.45,0.25),L.add(b0);let j0=new V8(8246268,2.8,16);return j0.position.set(0,2.4,1),L.add(j0),L}function k(){let L=new _J,I=new e0({color:2694168,roughness:0.82,metalness:0.35}),g=new e0({color:13202498,roughness:0.32,metalness:0.85}),l=new yJ({color:16739072}),J0=new H0(new nJ(1.55,1.65,1.15),I);J0.position.y=1.65,L.add(J0);let X0=new H0(new CJ(0.48,14,12),l);X0.position.set(0,1.72,0.45),L.add(X0),L.userData.core=X0;for(let p0 of[-1,1]){let c0=new H0(new CJ(0.5,12,10),g);c0.position.set(p0*1.02,2.2,0),L.add(c0);let d0=new H0(new nJ(0.48,1.25,0.48),I);d0.position.set(p0*1.12,1.42,0.15),L.add(d0);let ZJ=new H0(new nJ(0.52,0.95,0.56),I);ZJ.position.set(p0*0.45,0.48,0),L.add(ZJ);let J9=new H0(new wJ(0.14,0.18,0.95,10),g);J9.position.set(p0*0.55,2.85,-0.32),L.add(J9)}let N0=new H0(new nJ(0.86,0.72,0.8),g);N0.position.y=2.82,L.add(N0);let b0=new H0(new nJ(0.64,0.18,0.1),l);b0.position.set(0,2.84,0.39),L.add(b0);let j0=new V8(16347926,3,18);return j0.position.set(0,2,1.2),L.add(j0),L}function S(L){let I=new _J,g=new e0({color:L?16436245:9647082,emissive:L?14251782:8266446,emissiveIntensity:L?0.65:0.45,roughness:0.25,metalness:L?0.6:0.2}),l=new e0({color:16777215,roughness:0.3}),J0=new H0(new wJ(0.45,0.32,0.92,14),g);I.add(J0);let X0=new H0(new wJ(0.5,0.48,0.18,14),l);return X0.position.y=0.52,I.add(X0),I}function c(L){let I=new _J,g=new e0({color:16638023,emissive:14251782,emissiveIntensity:0.4,roughness:0.4}),l=new e0({color:14427686,emissive:10033947,emissiveIntensity:0.5,roughness:0.25});if(L){let J0=new H0(new CJ(1.15,14,12),l);I.add(J0);for(let X0=0;X0<3;X0++){let N0=new H0(new q9(1.05,0.16,8,18),g);N0.rotation.set(X0*1.1,X0*0.7,0),I.add(N0)}}else{for(let X0=-1;X0<=1;X0++){let N0=new H0(new wJ(0.14,0.14,1.85,8),g);N0.position.set(X0*0.26,0,0),N0.rotation.z=X0*0.18,I.add(N0)}let J0=new H0(new CJ(0.28,10,8),l);I.add(J0)}return I}let f=document.getElementById("worldCanvasWrap"),d=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>0&&window.innerWidth<1100,t=new gW({antialias:!d,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,d?1.15:1.75)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=o7,t.toneMappingExposure=1.15,f.appendChild(t.domElement);let w=new UQ;w.background=new t0(1248036),w.fog=new $6(1248036,0.0042);let a=new V9(58,Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),0.4,520);function K0(){let L=Math.max(1,f.clientWidth||window.innerWidth||800),I=Math.max(1,f.clientHeight||window.innerHeight||450);t.setSize(L,I,!1),a.aspect=L/I,a.updateProjectionMatrix()}if(K0(),typeof ResizeObserver!=="undefined")new ResizeObserver(K0).observe(f);window.addEventListener("orientationchange",()=>setTimeout(K0,120)),setTimeout(K0,180);let u=new kQ(14202110,2496533,1.15);w.add(u);let O0=new _Q(16773590,1.45);O0.position.set(80,140,60),w.add(O0);let r=new rJ,Y0=new Float32Array(2700);for(let L=0;L<900;L++){let I=L*73.1%360*Math.PI/180,g=Math.acos(0.15+L*29.7%85/100),l=290+L%50;Y0[L*3]=l*Math.sin(g)*Math.cos(I),Y0[L*3+1]=l*Math.cos(g),Y0[L*3+2]=l*Math.sin(g)*Math.sin(I)}r.setAttribute("position",new w9(Y0,3));let F0=new OQ(r,new K6({color:16116735,size:1.8,transparent:!0,opacity:0.85}));w.add(F0);let v0=new R8(440,440,96,96);v0.rotateX(-Math.PI/2);let $0=v0.attributes.position,G0=new Float32Array($0.count*3),C0=new t0;for(let L=0;L<$0.count;L++){let I=$0.getX(L),g=$0.getZ(L),l=A(I,g);if($0.setY(L,l),Math.abs(I)<7&&g>-145&&g<155||Math.abs(g)<7&&I>-145&&I<145)C0.setHex(3811876);else if(Math.hypot(I,g)<34)C0.setHex(3811390);else if(g<-68)C0.setHex(1446960);else if(I<-68)C0.setHex(8176872);else if(I>68)C0.setHex(3545105);else if(g>75)C0.setHex(3018520);else C0.setHex(2169134);G0[L*3]=C0.r,G0[L*3+1]=C0.g,G0[L*3+2]=C0.b}v0.setAttribute("color",new w9(G0,3)),v0.computeVertexNormals();let g0=new H0(v0,new e0({vertexColors:!0,roughness:0.88,metalness:0.08}));w.add(g0);let m0=new yJ({color:14853191,transparent:!0,opacity:0.65});for(let[L,I,g,l]of[[0,-68,0.5,130],[0,72,0.5,135],[-68,0,130,0.5],[68,0,130,0.5]]){let J0=new H0(new nJ(g,0.14,l),m0);J0.position.set(L,0.12,I),w.add(J0)}let S0=new _J,EJ=new H0(new T8(24,27,48),new yJ({color:14853191,side:X9}));EJ.rotation.x=-Math.PI/2,EJ.position.y=0.12,S0.add(EJ);let JJ=new H0(new wJ(5.5,7.2,12,16),new e0({color:2758715,roughness:0.4}));JJ.position.set(0,6,-24),S0.add(JJ);let o0=S(!0);o0.scale.setScalar(8.5),o0.position.set(0,16.5,-24),S0.add(o0),w.add(S0);let BJ=N("#38bdf8"),XJ=N("#e879f9");[[-28,-118,12,34,12],[28,-118,13,40,12],[-36,-145,14,48,14],[36,-145,14,44,14],[-22,-172,15,54,14],[22,-172,15,50,14],[0,-182,16,62,16]].forEach(([L,I,g,l,J0],X0)=>{let N0=new e0({map:X0%2===0?BJ:XJ,roughness:0.35}),b0=new H0(new nJ(g,l,J0),N0);b0.position.set(L,A(L,I)+l*0.5-1,I),w.add(b0)});let TJ=[];[[0,11,-112],[-18,16,-136],[18,14,-156]].forEach(([L,I,g],l)=>{let J0=new yJ({color:2282478}),X0=new H0(new q9(5.2,0.35,12,32),J0);X0.position.set(L,I,g),X0.rotation.y=l===0?0:l===1?0.5:-0.5,w.add(X0),TJ.push({mesh:X0,idx:l,pos:new b(L,I,g)})});let Y9=new e0({color:8246268,emissive:165063,emissiveIntensity:0.35,roughness:0.12,transparent:!0,opacity:0.85});[[-115,-24,16],[-155,-28,22],[-162,12,26],[-125,32,18],[-150,34,20]].forEach(([L,I,g])=>{let l=new H0(new T9(4.8,g,6),Y9);l.position.set(L,A(L,I)+g*0.5-1,I),w.add(l)});let sJ=new H0(new C7(24,32),new e0({color:12248829,roughness:0.08,metalness:0.55}));sJ.rotation.x=-Math.PI/2,sJ.position.set(-135,0.14,0),w.add(sJ);let iJ=[];[[-122,-16],[-150,-8],[-132,20]].forEach(([L,I],g)=>{let l=new _J,J0=A(L,I),X0=new H0(new wJ(1.4,1.8,5.2,8),new e0({color:16096779,emissive:11817737,emissiveIntensity:0.4}));X0.position.y=2.6,l.add(X0);let N0=new H0(new P7(2.6,0),Y9);N0.position.y=3.2,l.add(N0),l.position.set(L,J0,I),w.add(l),iJ.push({group:l,idx:g,hp:3,pos:new b(L,J0+3,I)})});let L9=new yJ({color:16733440}),x=new H0(new C7(22,28),L9);x.rotation.x=-Math.PI/2,x.position.set(135,0.15,0),w.add(x);let k9=[[118,-28,18],[156,-24,24],[164,18,22],[122,30,16]],RJ=new e0({color:2495762,roughness:0.9});k9.forEach(([L,I,g])=>{let l=new H0(new T9(7.5,g,7),RJ);l.position.set(L,A(L,I)+g*0.5-1,I),w.add(l)});let hJ=[];[[120,-14],[148,-12],[144,18]].forEach(([L,I],g)=>{let l=new _J,J0=A(L,I),X0=new H0(new wJ(2.2,1.3,2.4,12),RJ);X0.position.y=1.2,l.add(X0);let N0=new H0(new T9(1.5,3.8,10),new yJ({color:16739072}));N0.position.y=3.6,N0.visible=!1,l.add(N0);let b0=new H0(new q9(2.6,0.16,8,20),new yJ({color:16486972}));b0.rotation.x=Math.PI/2,b0.position.y=2.4,l.add(b0),l.position.set(L,J0,I),w.add(l),hJ.push({group:l,flame:N0,ring:b0,idx:g,pos:new b(L,J0+2.5,I)})});let kJ=new e0({color:2297113,roughness:0.7}),l0=new e0({color:16041835,roughness:0.45});for(let L=0;L<8;L++){let I=L/8*Math.PI*2,g=Math.cos(I)*34,l=145+Math.sin(I)*34,J0=new H0(new wJ(2.1,2.6,26,10),kJ);J0.position.set(g,12.5,l),w.add(J0);let X0=new H0(new wJ(0.28,0.28,34,8),l0);X0.position.set(g*0.5,22,145+Math.sin(I)*17),X0.rotation.z=Math.cos(I)*1.1,X0.rotation.x=Math.sin(I)*1.1,w.add(X0)}let s0=new H0(new T8(28,31,48),new yJ({color:15680580,side:X9}));s0.rotation.x=-Math.PI/2,s0.position.set(0,0.16,145),w.add(s0);let cJ=P();cJ.position.set(8,A(8,-10),-10),cJ.rotation.y=-0.6,w.add(cJ);let C=j();C.position.set(0,A(0,-135),-135),w.add(C);let D=O();D.position.set(-135,A(-135,4),4),D.rotation.y=Math.PI*0.5,w.add(D);let p=k();p.position.set(135,A(135,4),4),p.rotation.y=-Math.PI*0.5,w.add(p);let Z0=B();Z0.position.set(0,11.5,160),Z0.rotation.y=Math.PI,w.add(Z0);let W0=[{id:"barista",name:"Бариста Капуч",mesh:cJ,pos:new b(8,2,-10)},{id:"cyber",name:"Кибер-Бин",mesh:C,pos:new b(0,2,-135)},{id:"frost",name:"Леди Фрост",mesh:D,pos:new b(-135,2,4)},{id:"master",name:"Мастер Эспрессо",mesh:p,pos:new b(135,2,4)}],M0=[[-16,2.5,-14],[18,2.5,12],[0,5.5,24],[-14,3.5,-100],[16,4.5,-128],[0,8.5,-162],[-95,3.5,-8],[-145,3.5,-20],[-125,3.5,16],[95,3.5,8],[148,4.5,14],[130,5.5,-24],[-18,3.5,128],[18,3.5,128],[0,6.5,168]].map(([L,I,g],l)=>{let J0=S(!0);J0.scale.setScalar(1.35);let X0=A(L,g)+I;return J0.position.set(L,X0,g),J0.visible=!K.goldenCups[l],w.add(J0),{mesh:J0,idx:l,baseY:X0,pos:new b(L,X0,g)}}),i=new yJ({color:16436245,transparent:!0,opacity:0.32,side:X9}),e=new H0(new wJ(1.1,2.2,65,12,1,!0),i);e.position.y=32,w.add(e);let E0=z();E0.position.set(0,2.5,12),w.add(E0);let v=z(),Q0=E("Друг",100,100);Q0.position.set(0,3.45,0),v.add(Q0);let o=new H0(new T8(1.5,2,28),new yJ({color:3718648,side:X9,transparent:!0,opacity:0.85}));o.rotation.x=-Math.PI/2,o.position.y=-0.65,v.add(o),v.visible=!1,w.add(v);let q0=[],T={pos:new b(0,2.5,12),vel:new b,yaw:0,hp:100,maxHp:100,shield:0,shieldT:0,laserT:0,laserTick:0,fireCd:0,laserCd:0,shieldCd:0,turboEnergy:100},U0={yaw:0,pitch:0.28,dist:13.5,dragging:!1,lastX:0,lastY:0},P0={},B0={active:!1,dx:0,dy:0,id:null,cx:0,cy:0},L0={up:!1,turbo:!1},h0=[],u0=[],s={active:!1,hp:800,maxHp:800,atkCd:1,bombCd:3.8,phase:1,hitFlash:0,swingT:0},FJ=[],mJ=null,fJ=!1,b9=!1,G6=document.getElementById("hudZone"),E6=document.getElementById("hudQuestTitle"),F6=document.getElementById("hudQuestDesc"),Q8=document.getElementById("hudHpFill"),T7=document.getElementById("hudHpText"),O6=document.getElementById("hudTurboFill"),R6=document.getElementById("hudCups"),J7=document.getElementById("hudCores"),S7=document.getElementById("interactPrompt"),x9=document.getElementById("dialogueBox"),S8=document.getElementById("dlgWho"),jQ=document.getElementById("dlgRole"),D6=document.getElementById("dlgText"),g9=document.getElementById("bossHud"),vQ=document.getElementById("bossHpFill"),fQ=document.getElementById("bossHpText"),j8=document.getElementById("mapModal"),j7=document.getElementById("pauseModal"),M=document.getElementById("owToast"),y=document.getElementById("btnSkillLaser"),n=document.getElementById("btnSkillShield"),m=document.getElementById("radarCanvas"),h=m.getContext("2d"),k0=document.getElementById("mpBanner"),f0=document.getElementById("mpDot"),D0=document.getElementById("mpModeTag"),_0=document.getElementById("mpCodeTag"),y0=document.getElementById("mpStatusText"),a0=document.getElementById("questCard"),$J=document.getElementById("btnMpCopy"),T0="https://schreba-game-m27u.onrender.com",WJ=document.getElementById("mpLobbyOverlay"),bJ=document.getElementById("mpLobbyModeLabel"),MJ=document.getElementById("mpLobbyCode"),DJ=document.getElementById("mpLobbyDot"),xJ=document.getElementById("mpLobbyStatus"),w0=document.getElementById("btnLobbyVis"),W9=Array.from(document.querySelectorAll("[data-lobby-mode]")),GJ=document.getElementById("btnLobbyCopy"),tJ=document.getElementById("btnLobbyStart"),eJ=document.getElementById("btnLobbyLeave"),v8=[{hex:16638023,css:"#fde047"},{hex:3718648,css:"#38bdf8"},{hex:16020150,css:"#f472b6"},{hex:4906624,css:"#4ade80"}],lJ=new Map;function u9(L,I,g){if(!L)return null;let l=lJ.get(L);if(l){if(I&&I!==l.nick)l.nick=String(I).slice(0,16),F(l.tag,l.nick,l.hp,l.maxHp);if(typeof g==="number")l.slot=g;return l}let J0=v8[(typeof g==="number"?g:lJ.size+1)%v8.length],X0=z(),N0=E(I||"Игрок",100,100);N0.position.set(0,3.45,0),X0.add(N0);let b0=new H0(new T8(1.5,2,28),new yJ({color:J0.hex,side:X9,transparent:!0,opacity:0.85}));b0.rotation.x=-Math.PI/2,b0.position.y=-0.65,X0.add(b0);let j0=v7(typeof g==="number"?g:1,Y.mode);return X0.position.set(j0.x,j0.y,j0.z),X0.rotation.y=j0.yaw,X0.visible=!0,w.add(X0),l={pid:L,nick:String(I||"Игрок").slice(0,16),slot:typeof g==="number"?g:1,colorCss:J0.css,mesh:X0,tag:N0,halo:b0,targetPos:new b(j0.x,j0.y,j0.z),targetYaw:j0.yaw,yaw:j0.yaw,fwd:0,right:0,turbo:!1,laser:!1,shield:!1,hp:100,maxHp:100,alive:!0,hasPos:!1},lJ.set(L,l),l}function UJ(L){for(let[I,g]of lJ.entries())if(!L.has(I))w.remove(g.mesh),lJ.delete(I)}let KJ={active:!1,connected:!1,outEvents:[],lastSyncMs:0,inFlight:!1,latestMyState:null,timer:null};function I9(){return Boolean(Y.roomPlayers.length>=2||lJ.size>0)}function SJ(L){KJ.latestMyState=L}function VJ(L){if(!Y.enabled)return;if(KJ.outEvents.push(L),KJ.outEvents.length>32)KJ.outEvents.shift()}function S9(L){if(L==="coop")return"Босс 3D (Кооп до 4)";if(L==="free")return"Свободный полёт (до 4)";return"PvP (до 4 игроков)"}function v7(L,I){let g=Math.max(0,Math.min(3,Number(L)||0)),l,J0,X0;if(I==="coop")l=[-4.5,-1.5,1.5,4.5][g],J0=122,X0=Math.PI;else{let N0=[{x:-4.2,z:10,yaw:-Math.PI*0.5},{x:4.2,z:10,yaw:Math.PI*0.5},{x:0,z:5.8,yaw:Math.PI},{x:0,z:14.2,yaw:0}];l=N0[g].x,J0=N0[g].z,X0=N0[g].yaw}return{x:l,y:A(l,J0)+2.2,z:J0,yaw:X0}}function M8(){if(!Y.enabled)return;let L=Math.max(1,Y.roomPlayers.length),I=L>=2;if(Y.connected=I,k0.classList.add("open"),a0.style.display="none",_0.textContent="#"+Y.code,f0.classList.toggle("ok",I),DJ)DJ.classList.toggle("ok",I);let g=S9(Y.mode);if(bJ)bJ.textContent=g.toUpperCase();if(MJ)MJ.textContent=Y.code;if(w0)w0.textContent=Y.isPublic?"\uD83C\uDF10 Публичное":"\uD83D\uDD12 Частное",w0.disabled=!Y.isHost,w0.style.opacity=Y.isHost?"1":"0.78";W9.forEach((N0)=>{let b0=N0.getAttribute("data-lobby-mode");N0.classList.toggle("active",b0===Y.mode),N0.disabled=!Y.isHost});for(let N0=0;N0<4;N0++){let b0=document.getElementById("lobbySlot"+N0),j0=document.getElementById("lobbyRole"+N0),p0=document.getElementById("lobbyNick"+N0),c0=document.getElementById("lobbyState"+N0),d0=Y.roomPlayers.find((ZJ)=>ZJ.slot===N0)||(N0===Y.slot&&Y.roomPlayers.length===0?{pid:Y.pid,nick:Y.nick,isHost:Y.isHost}:null);if(b0)b0.classList.toggle("ready",Boolean(d0));if(j0)j0.textContent=d0&&d0.isHost?"\uD83D\uDC51 Хост":"⚡ Игрок "+(N0+1);if(p0)p0.textContent=d0?d0.nick+(d0.pid===Y.pid?" (Вы)":""):"Свободно";if(c0)c0.textContent=d0?"Готов ✓":"Ожидание…",c0.classList.toggle("wait",!d0)}if(Y.mode==="pvp")D0.textContent="PvP ("+L+"/4) • Киллы: "+Y.myKills;else if(Y.mode==="coop")D0.textContent="Босс 3D ("+L+"/4)";else D0.textContent="Свободный ("+L+"/4)";let l=Y.pingMs>0?" • "+Y.pingMs+" мс":"",J0=Y.isPublic?"Публичное":"Частное",X0;if(!I)X0=Y.isHost?`${J0} лобби #${Y.code} (1/4) — ждём игроков…`:`Подключение к комнате #${Y.code}…`;else X0=`${J0} • Игроков: ${L}/4${l}`;if(y0.textContent=X0,xJ)xJ.textContent=X0;if(tJ)if(Y.isHost)tJ.style.display="",tJ.disabled=!I,tJ.classList.toggle("locked",!I),tJ.textContent=I?`Начать матч (${L}/4) ▶`:"Ждём игроков (1/4)…";else tJ.style.display="",tJ.disabled=!0,tJ.classList.add("locked"),tJ.textContent=I?`Ждём старт хоста (${L}/4)…`:"Подключение…";if(WJ)WJ.classList.toggle("open",!Y.matchStarted)}function f7(){if(!Y.enabled)return;let L=v7(Y.slot,Y.mode);if(Y.mode==="coop")s.maxHp=1400,s.hp=1400,s.active=Y.matchStarted,g9.classList.toggle("open",Y.matchStarted);else s.active=!1,g9.classList.remove("open");T.pos.set(L.x,L.y,L.z),T.yaw=L.yaw,U0.yaw=L.yaw,T.vel.set(0,0,0),T.hp=T.maxHp,T.shield=0}function pW(){let L={t:"mv",x:+T.pos.x.toFixed(2),y:+T.pos.y.toFixed(2),z:+T.pos.z.toFixed(2),yaw:+T.yaw.toFixed(3),f:0,r:0,tb:!1,ls:T.laserT>0,sh:T.shield>0,hp:Math.ceil(T.hp),maxHp:T.maxHp};if(Y.isHost&&Y.mode==="coop")L.bx=+Z0.position.x.toFixed(2),L.by=+Z0.position.y.toFixed(2),L.bz=+Z0.position.z.toFixed(2),L.bhp=Math.ceil(s.hp),L.bmax=s.maxHp,L.bph=s.phase;return L}function mW(){KJ.latestMyState=pW()}function yQ(L){if(Y.matchStarted=!0,f7(),Y.mode==="coop")s.active=!0,g9.classList.add("open");for(let I of lJ.values())I.hasPos=!1,I.mesh.visible=!0;if(M8(),mW(),!L&&Y.isHost)fetch(T0+"/api/room/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Y.code,pid:Y.pid,mode:Y.mode})}).catch(()=>{});V("ring"),OJ(Y.mode==="coop"?"Кооперативный бой против 3D Босса Зворочива начался!":Y.mode==="free"?"Свободный 3D-полёт начался!":"Матч PvP начался!")}function BX(L,I){if(!L||!I)return;let g=u9(L,I.nick,I.slot);if(!g)return;let l=Math.max(A(I.x||0,I.z||0)+1.65,Number(I.y)||2.2);if(g.targetPos.set(Number(I.x)||0,l,Number(I.z)||0),g.targetYaw=Number(I.yaw)||0,!g.hasPos)g.hasPos=!0,g.mesh.position.copy(g.targetPos),g.yaw=g.targetYaw,g.mesh.rotation.y=g.yaw;if(g.fwd=I.f||0,g.right=I.r||0,g.turbo=!!I.tb,g.laser=!!I.ls,g.shield=!!I.sh,typeof I.hp==="number")g.hp=I.hp;if(typeof I.maxHp==="number")g.maxHp=I.maxHp;if(g.mesh.visible=g.alive,!Y.isHost&&Y.mode==="coop"&&I.isHost&&typeof I.bhp==="number")Z0.position.set(I.bx,I.by,I.bz),s.hp=I.bhp,s.maxHp=I.bmax||1400,s.phase=I.bph||1,s.active=Y.matchStarted&&s.hp>0,g9.classList.toggle("open",s.active)}function _X(L){if(!L||typeof L!=="object")return;if(L.t==="shot"){let I=S(!1);I.position.set(L.x,L.y,L.z),w.add(I),q0.push({mesh:I,vel:new b(L.vx,L.vy,L.vz),life:1.9});return}if(L.t==="hitPlayer"&&Y.mode==="pvp"&&Y.matchStarted&&Y.respawnT<=0){if(L.targetPid&&L.targetPid!==Y.pid)return;let I=Math.max(1,Number(L.dmg)||15);if(T.shield>0){let g=Math.min(T.shield,I);T.shield-=g,I-=g}if(I>0)T.hp=Math.max(0,T.hp-I),V("hurt");if(T.hp<=0)Y.remoteKills+=1,Y.respawnT=3,M8(),VJ({t:"killed",killerPid:L.fromPid||""}),OJ("Вас победил "+(L.fromNick||"соперник")+"! Возрождение через 3 сек…");return}if(L.t==="killed"){if(!L.killerPid||L.killerPid===Y.pid)Y.myKills+=1,V("win"),OJ("Победа над "+(L.fromNick||"игроком")+"! Киллы: "+Y.myKills);let I=L.fromPid?lJ.get(L.fromPid):null;if(I)I.alive=!1,I.mesh.visible=!1;M8();return}if(L.t==="respawn"){let I=L.fromPid?lJ.get(L.fromPid):null;if(I)I.alive=!0,I.hp=100,I.targetPos.set(L.x,L.y,L.z),I.mesh.position.set(L.x,L.y,L.z),I.mesh.visible=!0;return}if(L.t==="bossDmg"&&Y.isHost&&Y.mode==="coop"&&s.active){xQ(Number(L.dmg)||24);return}if(L.t==="bossNoodle"&&!Y.isHost&&Y.mode==="coop"){let I=c(!!L.bomb);I.position.set(L.x,L.y,L.z),w.add(I),u0.push({mesh:I,vel:new b(L.vx,L.vy,L.vz),bomb:!!L.bomb,life:3.4});return}if(L.t==="bossWin"&&!Y.isHost)s.active=!1,s.hp=0,g9.classList.remove("open"),u0.forEach((I)=>w.remove(I.mesh)),u0.length=0,H(1500),V("win"),OJ("Кооперативная победа! +1 500 монет!")}function lW(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(Y.code).then(()=>OJ("Код "+Y.code+" скопирован!"),()=>OJ("Код комнаты: "+Y.code));else OJ("Код комнаты: "+Y.code)}async function zX(){KJ.active=!0;let L=async()=>{let g=Y.isHost?"/api/room/create":"/api/room/join";try{let l=await fetch(T0+g,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Y.code,pid:Y.pid,nick:Y.nick,mode:Y.mode,isPublic:Y.isPublic})}),J0=await l.json();if(!l.ok){let X0=J0&&J0.error||"Комната #"+Y.code+" недоступна";if(xJ)xJ.textContent=X0;return OJ(X0),!1}if(typeof J0.slot==="number")Y.slot=J0.slot;if(J0.room){if(Array.isArray(J0.room.players))Y.roomPlayers=J0.room.players;if(J0.room.hostPid)Y.isHost=J0.room.hostPid===Y.pid;if(typeof J0.room.isPublic==="boolean")Y.isPublic=J0.room.isPublic;if(J0.room.mode)Y.mode=J0.room.mode;if(f7(),J0.room.started&&!Y.matchStarted)yQ(!0);M8()}return!0}catch(l){if(xJ)xJ.textContent="Сервер просыпается… Повторяем подключение…";return!1}};await L();let I=async()=>{if(!KJ.active||KJ.inFlight)return;let g=Y.matchStarted?100:500,l=performance.now();if(l-KJ.lastSyncMs<g)return;KJ.lastSyncMs=l,KJ.inFlight=!0;let J0=performance.now();try{let X0=KJ.outEvents.splice(0,KJ.outEvents.length),N0=KJ.latestMyState||pW(),b0=await fetch(T0+"/api/room/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Y.code,pid:Y.pid,nick:Y.nick,state:N0,events:X0})});if(b0.status===404){await L();return}if(b0.ok){let j0=await b0.json();if(Y.pingMs=Math.max(1,Math.min(999,Math.round(performance.now()-J0))),j0.room){let p0=Y.roomPlayers.length;if(Array.isArray(j0.room.players))Y.roomPlayers=j0.room.players;if(j0.room.hostPid)Y.isHost=j0.room.hostPid===Y.pid;if(typeof j0.room.isPublic==="boolean")Y.isPublic=j0.room.isPublic;let c0=Y.roomPlayers.find((ZJ)=>ZJ.pid===Y.pid);if(c0)Y.slot=c0.slot;if(!Y.isHost&&j0.room.mode&&j0.room.mode!==Y.mode)Y.mode=j0.room.mode,f7(),OJ("Хост выбрал режим: "+S9(Y.mode));if(Y.roomPlayers.length>p0&&p0>0)V("ring"),OJ("Новый игрок вошёл в лобби ("+Y.roomPlayers.length+"/4)!");let d0=new Set;for(let ZJ of Y.roomPlayers)if(ZJ.pid!==Y.pid)d0.add(ZJ.pid),u9(ZJ.pid,ZJ.nick,ZJ.slot);if(UJ(d0),!Y.isHost&&j0.room.started&&!Y.matchStarted)yQ(!0)}if(j0.peerStates&&typeof j0.peerStates==="object"){for(let[p0,c0]of Object.entries(j0.peerStates))if(p0!==Y.pid)BX(p0,c0)}if(Array.isArray(j0.peerEvents))for(let p0 of j0.peerEvents)_X(p0);M8()}}catch(X0){}finally{KJ.inFlight=!1}};KJ.timer=setInterval(I,95),I()}function CX(){if(!Y.enabled||Y.code.length!==4)return;if(f7(),M8(),$J)$J.addEventListener("click",lW);if(GJ)GJ.addEventListener("click",lW);if(w0)w0.addEventListener("click",()=>{if(!Y.isHost)return;Y.isPublic=!Y.isPublic,M8(),fetch(T0+"/api/room/visibility",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Y.code,pid:Y.pid,isPublic:Y.isPublic})}).catch(()=>{}),OJ(Y.isPublic?"Лобби теперь публичное (видно всем)":"Лобби теперь частное (только по коду)")});if(W9.forEach((L)=>{L.addEventListener("click",()=>{if(!Y.isHost)return;let I=L.getAttribute("data-lobby-mode");if(I!=="pvp"&&I!=="coop"&&I!=="free")return;Y.mode=I,f7(),M8(),fetch(T0+"/api/room/mode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Y.code,pid:Y.pid,mode:I})}).catch(()=>{})})}),tJ)tJ.addEventListener("click",()=>{if(Y.isHost&&I9())yQ(!1)});if(eJ)eJ.addEventListener("click",()=>{if(KJ.active=!1,KJ.timer)clearInterval(KJ.timer);window.location.href="./schreba-game.html#rooms"});zX()}let hQ=null;function OJ(L){if(M.textContent=L,M.classList.add("show"),hQ)clearTimeout(hQ);hQ=setTimeout(()=>M.classList.remove("show"),2600)}function c9(L,I){FJ=L.slice(),mJ=I||null,V6()}function V6(){if(FJ.length===0){x9.classList.remove("open");let I=mJ;if(mJ=null,I)I();return}let L=FJ.shift();S8.textContent=L.who,jQ.textContent=L.role,D6.textContent=L.text,x9.classList.add("open"),V("talk")}function PX(){if(K.chapter===1)return{title:"Глава 1: Площадь Капучино",desc:"Поговори с Баристой Капучем на площади [E]",target:W0[0].pos,color:14853191};if(K.chapter===2){if(!K.talkedNeon)return{title:"Глава 2: Неоновый след",desc:"Лети на Север в Неон-Сити и найди Кибер-Бина [E]",target:W0[1].pos,color:2282478};let L=K.ringsCleared.filter((g)=>!g).length,I=TJ.find((g)=>!K.ringsCleared[g.idx]);return{title:"Глава 2: Энергокольца ("+(3-L)+"/3)",desc:"Пролети сквозь 3 светящихся кольца в небе Неон-Сити",target:I?I.pos:W0[1].pos,color:2282478}}if(K.chapter===3){if(!K.talkedIce)return{title:"Глава 3: Холодная обжарка",desc:"Лети на Запад на Ледяной Хребет к Леди Фрост [E]",target:W0[2].pos,color:8246268};let L=K.totemsCleared.filter((g)=>!g).length,I=iJ.find((g)=>!K.totemsCleared[g.idx]);return{title:"Глава 3: Лапше-Тотемы ("+(3-L)+"/3)",desc:"Разбей 3 тотема выстрелами кофе [F / Клик]",target:I?I.pos:W0[2].pos,color:8246268}}if(K.chapter===4){if(!K.talkedVolcano)return{title:"Глава 4: Кузница Эспрессо",desc:"Лети на Восток в Долину Обжарки к Мастеру Эспрессо [E]",target:W0[3].pos,color:16486972};let L=K.braziersCleared.filter((g)=>!g).length,I=hJ.find((g)=>!K.braziersCleared[g.idx]);return{title:"Глава 4: Жаровни ("+(3-L)+"/3)",desc:"Зажги 3 вулканические жаровни (подлети ближе)",target:I?I.pos:W0[3].pos,color:16486972}}if(K.chapter===5)return{title:"Глава 5: Цитадель Спагетти",desc:s.active?"Победи 3D Босса Зворочива! Кофе [F], Лазер [2], Щит [3]":"Лети на Юг в Цитадель и сразись со Зворочивым!",target:new b(0,8,152),color:15680580};return{title:"Свободный режим 3D",desc:"Исследуй мир, собери 15 золотых чашек или сразись со Зворочивым на Юге!",target:null,color:16436245}}function y7(){TJ.forEach((L)=>{L.mesh.visible=K.chapter>=2&&!K.ringsCleared[L.idx]}),iJ.forEach((L)=>{L.group.visible=!K.totemsCleared[L.idx]}),hJ.forEach((L)=>{L.flame.visible=!!K.braziersCleared[L.idx]}),M0.forEach((L)=>{L.mesh.visible=!K.goldenCups[L.idx]})}y7();function bQ(){if(T.fireCd>0||x9.classList.contains("open")||fJ||b9)return;T.fireCd=0.28;let L=new b(-Math.sin(T.yaw),0,-Math.cos(T.yaw)).normalize();if(s.active){let l=Z0.position.clone().sub(T.pos);if(l.length()<75)L.copy(l.normalize())}let I=S(!1);I.position.copy(T.pos).add(new b(0,1,0)).addScaledVector(L,1.5),w.add(I);let g=L.multiplyScalar(58);if(h0.push({mesh:I,vel:g,life:1.9}),Y.enabled&&Y.connected)VJ({t:"shot",x:I.position.x,y:I.position.y,z:I.position.z,vx:g.x,vy:g.y,vz:g.z});V("shoot")}function dW(){if(!K.cores.flame){OJ("Лазер откроется в Главе 4 (Долина Обжарки)");return}if(T.laserCd>0){OJ("Лазер перезаряжается ("+T.laserCd.toFixed(1)+"с)");return}T.laserT=2.6,T.laserCd=7.5,T.laserTick=0,V("laser"),OJ("Двойной Лазер из глаз!")}function uW(){if(!K.cores.ice){OJ("Щит откроется в Главе 3 (Ледяной Хребет)");return}if(T.shieldCd>0){OJ("Щит перезаряжается ("+T.shieldCd.toFixed(1)+"с)");return}T.shield=60,T.shieldT=5.5,T.shieldCd=9,T.hp=Math.min(T.maxHp,T.hp+20),V("shield"),OJ("Кофейный Щит +60 / +20 HP!")}function cW(){s.active=!0,s.hp=s.maxHp,s.atkCd=1.1,s.bombCd=3.5,s.phase=1,T.hp=T.maxHp,g9.classList.add("open")}function nW(){if(x9.classList.contains("open")){V6();return}if(fJ||b9)return;for(let L of W0)if(T.pos.distanceTo(L.pos)<13){if(L.id==="barista"){if(K.chapter===1)c9(W.plaza_intro,()=>{K.talkedPlaza=!0,K.chapter=2,y7(),X(),OJ("Глава 2 открыта: лети в Ночной Неон-Сити!")});else if(K.chapter>=6)OJ("Бариста Капуч: «Славная победа, Жреба! Исследуй мир!»");else OJ("Бариста Капуч: «Следуй за золотым лучом-маяком!»");return}if(L.id==="cyber"){if(K.chapter===2&&!K.talkedNeon)c9(W.neon_intro,()=>{K.talkedNeon=!0,y7(),X()});else OJ("Кибер-Бин: «Пролетай сквозь голубые кольца в небе!»");return}if(L.id==="frost"){if(K.chapter===3&&!K.talkedIce)c9(W.ice_intro,()=>{K.talkedIce=!0,y7(),X()});else OJ("Леди Фрост: «Разбей 3 Лапше-Тотема горячим кофе (F)!»");return}if(L.id==="master"){if(K.chapter===4&&!K.talkedVolcano)c9(W.volcano_intro,()=>{K.talkedVolcano=!0,y7(),X()});else OJ("Мастер Эспрессо: «Зажги все 3 вулканические жаровни!»");return}}if(K.chapter===6&&!s.active&&T.pos.distanceTo(new b(0,4,145))<28)c9(W.boss_intro,cW)}function wX(L){let I=$.find((X0)=>X0.id===L);if(!I)return;let g=I.x,l=I.id==="citadel"?I.z-22:I.z+12;T.pos.set(g,A(g,l)+2.8,l),T.vel.set(0,0,0);let J0=I.id==="citadel"?Math.PI:I.id==="ice"?Math.PI*0.5:I.id==="volcano"?-Math.PI*0.5:0;T.yaw=J0,U0.yaw=J0,fJ=!1,j8.classList.remove("open"),OJ("Перелёт: "+I.name),V("ring")}window.addEventListener("keydown",(L)=>{let I=L.code;if(P0[I]=!0,I==="KeyE")L.preventDefault(),nW();else if(I==="KeyF")L.preventDefault(),bQ();else if(I==="Digit2"||I==="KeyR")L.preventDefault(),dW();else if(I==="Digit3"||I==="KeyQ")L.preventDefault(),uW();else if(I==="KeyM")L.preventDefault(),fJ=!fJ,j8.classList.toggle("open",fJ);else if(I==="Escape")if(fJ)fJ=!1,j8.classList.remove("open");else if(x9.classList.contains("open"))V6();else b9=!b9,j7.classList.toggle("open",b9)}),window.addEventListener("keyup",(L)=>{P0[L.code]=!1}),t.domElement.addEventListener("pointerdown",(L)=>{if(L.button===0)U0.dragging=!0,U0.lastX=L.clientX,U0.lastY=L.clientY}),window.addEventListener("pointermove",(L)=>{if(!U0.dragging)return;let I=L.clientX-U0.lastX,g=L.clientY-U0.lastY;U0.lastX=L.clientX,U0.lastY=L.clientY,U0.yaw-=I*0.0055,U0.pitch=Math.max(0.08,Math.min(0.82,U0.pitch+g*0.0045))}),window.addEventListener("pointerup",()=>{U0.dragging=!1}),t.domElement.addEventListener("dblclick",()=>bQ()),document.getElementById("btnBackModes").addEventListener("click",()=>{if(X(),Y.peer)try{Y.peer.destroy()}catch(L){}window.location.href=Y.enabled?"./schreba-game.html#rooms":"./schreba-game.html#modes"}),document.getElementById("btnOpenMap").addEventListener("click",()=>{fJ=!fJ,j8.classList.toggle("open",fJ)}),document.getElementById("btnCloseMap").addEventListener("click",()=>{fJ=!1,j8.classList.remove("open")}),document.querySelectorAll("[data-travel]").forEach((L)=>{L.addEventListener("click",()=>wX(L.getAttribute("data-travel")))}),document.getElementById("btnDlgNext").addEventListener("click",V6),document.getElementById("btnSkillCoffee").addEventListener("click",bQ),y.addEventListener("click",dW),n.addEventListener("click",uW),document.getElementById("btnInteract").addEventListener("click",nW),document.getElementById("btnPauseResume").addEventListener("click",()=>{b9=!1,j7.classList.remove("open")}),document.getElementById("btnPauseReset").addEventListener("click",()=>{localStorage.removeItem("schreba_openworld_v1"),window.location.reload()}),document.getElementById("btnPauseExit").addEventListener("click",()=>{X(),window.location.href="./schreba-game.html#modes"});let f8=document.getElementById("touchStick"),sW=document.getElementById("touchKnob");if(f8){f8.addEventListener("pointerdown",(I)=>{I.stopPropagation();let g=f8.getBoundingClientRect();B0.active=!0,B0.id=I.pointerId,B0.cx=g.left+g.width*0.5,B0.cy=g.top+g.height*0.5,f8.setPointerCapture(I.pointerId)}),f8.addEventListener("pointermove",(I)=>{if(!B0.active||I.pointerId!==B0.id)return;let g=38,l=I.clientX-B0.cx,J0=I.clientY-B0.cy,X0=Math.hypot(l,J0);if(X0>g)l=l/X0*g,J0=J0/X0*g;B0.dx=l/g,B0.dy=J0/g,sW.style.transform="translate("+l+"px, "+J0+"px)"});let L=()=>{B0.active=!1,B0.dx=0,B0.dy=0,sW.style.transform="translate(0px, 0px)"};f8.addEventListener("pointerup",L),f8.addEventListener("pointercancel",L)}let M6=document.getElementById("btnTouchUp");if(M6)M6.addEventListener("pointerdown",(L)=>{L.stopPropagation(),L0.up=!0}),M6.addEventListener("pointerup",()=>{L0.up=!1}),M6.addEventListener("pointercancel",()=>{L0.up=!1});let L6=document.getElementById("btnTouchTurbo");if(L6)L6.addEventListener("pointerdown",(L)=>{L.stopPropagation(),L0.turbo=!0}),L6.addEventListener("pointerup",()=>{L0.turbo=!1}),L6.addEventListener("pointercancel",()=>{L0.turbo=!1});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)});function TX(L){let{width:I,height:g}=m,l=I*0.5,J0=g*0.5;h.clearRect(0,0,I,g),h.save(),h.beginPath(),h.arc(l,J0,l-2,0,Math.PI*2),h.fillStyle="rgba(12, 6, 24, 0.84)",h.fill(),h.strokeStyle="rgba(226, 164, 71, 0.55)",h.lineWidth=2,h.stroke(),h.clip();let X0=0.29;h.strokeStyle="rgba(255, 255, 255, 0.16)",h.lineWidth=2,h.beginPath(),h.moveTo(l,J0-150*X0),h.lineTo(l,J0+150*X0),h.moveTo(l-150*X0,J0),h.lineTo(l+150*X0,J0),h.stroke();for(let j0 of $){let p0=l+j0.x*X0,c0=J0+j0.z*X0;h.fillStyle=j0.color,h.beginPath(),h.arc(p0,c0,5,0,Math.PI*2),h.fill()}if(L&&L.target){let j0=l+L.target.x*X0,p0=J0+L.target.z*X0;h.strokeStyle="#fde047",h.lineWidth=2,h.beginPath(),h.arc(j0,p0,7+Math.sin(performance.now()*0.008)*2.5,0,Math.PI*2),h.stroke()}if(Y.enabled&&Y.connected)for(let j0 of lJ.values()){if(!j0.alive||!j0.mesh.visible)continue;let p0=l+j0.mesh.position.x*X0,c0=J0+j0.mesh.position.z*X0;h.fillStyle=j0.colorCss||"#38bdf8",h.beginPath(),h.arc(p0,c0,5.2,0,Math.PI*2),h.fill(),h.strokeStyle="#ffffff",h.lineWidth=1.5,h.stroke()}let N0=l+T.pos.x*X0,b0=J0+T.pos.z*X0;h.save(),h.translate(N0,b0),h.rotate(-T.yaw),h.fillStyle="#ffffff",h.beginPath(),h.moveTo(0,-6),h.lineTo(4.5,5),h.lineTo(-4.5,5),h.closePath(),h.fill(),h.restore(),h.restore()}let iW=performance.now(),O9=0;function oW(L){requestAnimationFrame(oW);let I=Math.min(0.05,Math.max(0.001,(L-iW)/1000));if(iW=L,b9){t.render(w,a);return}if(O9+=I,T.fireCd>0)T.fireCd=Math.max(0,T.fireCd-I);if(T.laserCd>0)T.laserCd=Math.max(0,T.laserCd-I);if(T.shieldCd>0)T.shieldCd=Math.max(0,T.shieldCd-I);if(T.shieldT>0){if(T.shieldT=Math.max(0,T.shieldT-I),T.shieldT<=0)T.shield=0}let g=!x9.classList.contains("open")&&!fJ&&(!Y.enabled||Y.matchStarted),l=0,J0=0,X0=0,N0=!1;if(g){if(P0.KeyW||P0.ArrowUp)l+=1;if(P0.KeyS||P0.ArrowDown)l-=1;if(P0.KeyD||P0.ArrowRight)J0+=1;if(P0.KeyA||P0.ArrowLeft)J0-=1;if(B0.active)J0+=B0.dx,l-=B0.dy;if(P0.Space||L0.up)X0+=1;if(P0.KeyC)X0-=1;N0=(P0.ShiftLeft||P0.ShiftRight||L0.turbo)&&T.turboEnergy>4}let b0=N0?K.cores.speed?1.95:1.55:1;if(N0&&(Math.abs(l)>0.1||Math.abs(J0)>0.1))T.turboEnergy=Math.max(0,T.turboEnergy-28*I);else T.turboEnergy=Math.min(100,T.turboEnergy+22*I);let j0=24*b0,p0=Math.sin(U0.yaw),c0=Math.cos(U0.yaw),d0=-p0*l+c0*J0,ZJ=-c0*l-p0*J0,J9=Math.hypot(d0,ZJ);if(J9>0.05){let I0=d0/Math.max(1,J9),V0=ZJ/Math.max(1,J9);T.vel.x+=(I0*j0-T.vel.x)*Math.min(1,I*7),T.vel.z+=(V0*j0-T.vel.z)*Math.min(1,I*7);let IJ=Math.atan2(-I0,-V0)-T.yaw;while(IJ>Math.PI)IJ-=Math.PI*2;while(IJ<-Math.PI)IJ+=Math.PI*2;T.yaw+=IJ*Math.min(1,I*9)}else T.vel.x*=Math.pow(0.06,I),T.vel.z*=Math.pow(0.06,I);let NJ=A(T.pos.x,T.pos.z)+1.85;if(X0>0)T.vel.y+=(18-T.vel.y)*Math.min(1,I*6);else if(X0<0)T.vel.y+=(-18-T.vel.y)*Math.min(1,I*6);else{let I0=Math.max(NJ,T.pos.y-3.2*I);T.vel.y+=((I0-T.pos.y)*5-T.vel.y)*Math.min(1,I*5)}T.pos.addScaledVector(T.vel,I),T.pos.x=Math.max(-205,Math.min(205,T.pos.x)),T.pos.z=Math.max(-205,Math.min(205,T.pos.z));let jJ=A(T.pos.x,T.pos.z)+1.65;if(T.pos.y<jJ){if(T.pos.y=jJ,T.vel.y<0)T.vel.y=0}if(T.pos.y>42)T.pos.y=42;E0.position.copy(T.pos),E0.position.y+=Math.sin(O9*3.8)*0.18,E0.rotation.y=T.yaw,E0.rotation.z=-J0*0.16,E0.rotation.x=l*0.1;let dJ=E0.userData,A9=(N0?1.7:0.95)+Math.sin(O9*36)*0.18;if(dJ.flames.forEach((I0)=>I0.scale.set(1,A9,1)),dJ.wheelGroup.rotation.z=-J0*0.5,dJ.ears[0].rotation.z=0.42+Math.sin(O9*6)*0.05,dJ.ears[1].rotation.z=-0.42-Math.sin(O9*6)*0.05,dJ.shieldDome.visible=T.shield>0||T.shieldT>0,dJ.laserGroup.visible=T.laserT>0,dJ.glassesMat.emissive.setHex(T.laserT>0?16716083:0),dJ.glassesMat.emissiveIntensity=T.laserT>0?2.5:0,T.laserT>0){if(T.laserT=Math.max(0,T.laserT-I),T.laserTick-=I,T.laserTick<=0){if(T.laserTick=0.14,s.active){let I0=Z0.position.clone().sub(T.pos),V0=new b(-Math.sin(T.yaw),0,-Math.cos(T.yaw));if(I0.length()<62&&I0.clone().setY(0).normalize().dot(V0)>0.65)if(Y.enabled&&!Y.isHost)VJ({t:"bossDmg",dmg:24});else xQ(24)}if(Y.enabled&&Y.connected&&Y.mode==="pvp"){let I0=new b(-Math.sin(T.yaw),0,-Math.cos(T.yaw));for(let V0 of lJ.values()){if(!V0.alive||!V0.mesh.visible)continue;let vJ=V0.mesh.position.clone().sub(T.pos);if(vJ.length()<52&&vJ.clone().setY(0).normalize().dot(I0)>0.72)VJ({t:"hitPlayer",targetPid:V0.pid,dmg:14}),V("hit")}}iJ.forEach((I0)=>{if(K.totemsCleared[I0.idx])return;if(T.pos.distanceTo(I0.pos)<38)aW(I0,2)})}}if(o0.rotation.y=O9*0.45,C.userData.ring)C.userData.ring.rotation.z=O9*1.4;if(C.position.y=A(0,-135)+Math.sin(O9*2.8)*0.35,D.userData.crown)D.userData.crown.rotation.y=O9*1.6;if(p.userData.core){let I0=1+Math.sin(O9*5)*0.08;p.userData.core.scale.setScalar(I0)}if(M0.forEach((I0)=>{if(K.goldenCups[I0.idx])return;if(I0.mesh.rotation.y=O9*2.2+I0.idx,I0.mesh.position.y=I0.baseY+Math.sin(O9*3+I0.idx)*0.45,T.pos.distanceTo(I0.mesh.position)<4.2)K.goldenCups[I0.idx]=!0,I0.mesh.visible=!1,H(100),X(),V("cup"),OJ("Золотой капучино! +100 монет ("+K.goldenCups.filter(Boolean).length+"/15)")}),K.chapter===2&&K.talkedNeon)TJ.forEach((I0)=>{if(K.ringsCleared[I0.idx])return;if(I0.mesh.rotation.z=O9*1.5,T.pos.distanceTo(I0.pos)<6.4){K.ringsCleared[I0.idx]=!0,I0.mesh.visible=!1,V("ring");let V0=K.ringsCleared.filter(Boolean).length;if(OJ("Энергокольцо пройдено ("+V0+"/3)!"),V0===3)K.cores.speed=!0,K.chapter=3,X(),c9(W.neon_done);else X()}});if(K.chapter===4&&K.talkedVolcano)hJ.forEach((I0)=>{if(K.braziersCleared[I0.idx])return;if(I0.ring.rotation.z=O9*2,T.pos.distanceTo(I0.pos)<6.5){K.braziersCleared[I0.idx]=!0,I0.flame.visible=!0,V("ring");let V0=K.braziersCleared.filter(Boolean).length;if(OJ("Жаровня зажжена ("+V0+"/3)!"),V0===3)K.cores.flame=!0,K.chapter=5,X(),c9(W.volcano_done);else X()}});if(K.chapter===5&&!s.active&&!x9.classList.contains("open")){if(T.pos.distanceTo(new b(0,4,145))<36)c9(W.boss_intro,cW)}for(let I0=h0.length-1;I0>=0;I0--){let V0=h0[I0];V0.mesh.position.addScaledVector(V0.vel,I),V0.mesh.rotation.x+=6*I,V0.life-=I;let vJ=V0.life<=0;if(!vJ&&K.chapter===3&&K.talkedIce)for(let IJ of iJ){if(K.totemsCleared[IJ.idx])continue;if(V0.mesh.position.distanceTo(IJ.pos)<4.2){aW(IJ,1),vJ=!0;break}}if(!vJ&&s.active){if(V0.mesh.position.distanceTo(Z0.position)<4.8){if(Y.enabled&&!Y.isHost)VJ({t:"bossDmg",dmg:26});else xQ(26);vJ=!0}}if(!vJ&&Y.enabled&&Y.connected&&Y.mode==="pvp")for(let IJ of lJ.values()){if(!IJ.alive||!IJ.mesh.visible)continue;if(V0.mesh.position.distanceTo(IJ.mesh.position)<3){VJ({t:"hitPlayer",targetPid:IJ.pid,dmg:18}),V("hit"),vJ=!0;break}}if(vJ)w.remove(V0.mesh),h0.splice(I0,1)}s.swingT+=I;let n9=s.active?18:8;if(Z0.position.x=Math.sin(s.swingT*(s.phase>=2?1.45:0.95))*n9,Z0.position.y=11.5+Math.cos(s.swingT*2.1)*1.4,Z0.userData.bodyPivot.rotation.z=Math.cos(s.swingT*0.95)*0.14,s.hitFlash>0)s.hitFlash=Math.max(0,s.hitFlash-I),Z0.userData.pastaSkin.emissive.setHex(s.hitFlash>0?6693376:0);if(s.active&&(!Y.enabled||Y.isHost)){if(s.phase=s.hp<s.maxHp*0.45?2:1,s.atkCd-=I,s.atkCd<=0)s.atkCd=s.phase===2?0.85:1.25,rW(!1);if(s.bombCd-=I,s.bombCd<=0)s.bombCd=s.phase===2?2.8:4,rW(!0)}for(let I0=u0.length-1;I0>=0;I0--){let V0=u0[I0];V0.mesh.position.addScaledVector(V0.vel,I),V0.mesh.rotation.x+=4.5*I,V0.mesh.rotation.y+=3.2*I,V0.life-=I;let vJ=V0.life<=0||V0.mesh.position.y<0;if(!vJ&&V0.mesh.position.distanceTo(T.pos)<(V0.bomb?3.2:2.3)){let IJ=V0.bomb?22:12;if(T.shield>0){let h8=Math.min(T.shield,IJ);T.shield-=h8,IJ-=h8}if(IJ>0)T.hp=Math.max(0,T.hp-IJ),V("hurt");if(T.hp<=0)s.active=!1,g9.classList.remove("open"),T.hp=T.maxHp,T.pos.set(0,3,108),OJ("Жреба отступил! Подлечись и попробуй снова!");vJ=!0}if(vJ)w.remove(V0.mesh),u0.splice(I0,1)}let B9=$[0],s9=1/0;for(let I0 of $){let V0=Math.hypot(T.pos.x-I0.x,T.pos.z-I0.z);if(V0<s9)s9=V0,B9=I0}w.fog.color.lerp(new t0(B9.fog),I*2.5),w.background.lerp(new t0(B9.fog),I*2.5);let i9=PX();if(i9.target)e.visible=!0,e.position.set(i9.target.x,32,i9.target.z),i.color.setHex(i9.color);else e.visible=!1;let j9="";for(let I0 of W0)if(T.pos.distanceTo(I0.pos)<13){j9="Нажми [E] — поговорить с "+I0.name;break}if(!j9&&K.chapter===6&&!s.active&&T.pos.distanceTo(new b(0,4,145))<28)j9="Нажми [E] — реванш с 3D Боссом Зворочивым";S7.textContent=j9,S7.classList.toggle("show",!!j9&&!x9.classList.contains("open")&&!fJ),G6.textContent=B9.name,G6.style.borderColor=B9.color,E6.textContent=i9.title,F6.textContent=i9.desc,Q8.style.width=Math.round(T.hp/T.maxHp*100)+"%",T7.textContent=Math.ceil(T.hp)+" HP"+(T.shield>0?" (+"+Math.ceil(T.shield)+" щит)":""),O6.style.width=Math.round(T.turboEnergy)+"%",R6.textContent=K.goldenCups.filter(Boolean).length+" / 15";let gQ=(K.cores.speed?1:0)+(K.cores.ice?1:0)+(K.cores.flame?1:0);if(J7.textContent=gQ+" / 3",y.classList.toggle("locked",!K.cores.flame),n.classList.toggle("locked",!K.cores.ice),y.textContent=!K.cores.flame?"Лазер \uD83D\uDD12":T.laserCd>0?"Лазер "+T.laserCd.toFixed(1)+"с":"Лазер [2]",n.textContent=!K.cores.ice?"Щит \uD83D\uDD12":T.shieldCd>0?"Щит "+T.shieldCd.toFixed(1)+"с":"Щит [3]",s.active)vQ.style.width=Math.round(s.hp/s.maxHp*100)+"%",fQ.textContent=Math.ceil(s.hp)+" / "+s.maxHp+" HP";if(Y.enabled){if(Y.respawnT>0){if(Y.respawnT=Math.max(0,Y.respawnT-I),E0.visible=!1,Y.respawnT<=0){E0.visible=!0,T.hp=T.maxHp,T.shield=0;let I0=(Math.random()-0.5)*26,V0=Y.mode==="coop"?120:(Math.random()-0.5)*26;T.pos.set(I0,A(I0,V0)+2.8,V0),VJ({t:"respawn",x:T.pos.x,y:T.pos.y,z:T.pos.z}),OJ("Вы возродились!")}}if(Y.connected){if(Y.pingAcc+=I,Y.pingAcc>=1.5)Y.pingAcc=0,VJ({t:"ping",ts:performance.now()});if(!Y.helloAck){if(Y.helloAcc+=I,Y.helloAcc>=1.2)Y.helloAcc=0,VJ({t:"hello",nick:Y.nick,mode:Y.mode}),mW()}if(Y.sendAcc+=I,Y.sendAcc>=0.04){Y.sendAcc=0;let V0={t:"mv",x:+T.pos.x.toFixed(2),y:+T.pos.y.toFixed(2),z:+T.pos.z.toFixed(2),yaw:+T.yaw.toFixed(3),f:+l.toFixed(2),r:+J0.toFixed(2),tb:N0,ls:T.laserT>0,sh:T.shield>0||T.shieldT>0,hp:Math.ceil(T.hp),maxHp:T.maxHp};if(Y.isHost&&Y.mode==="coop")V0.bx=+Z0.position.x.toFixed(2),V0.by=+Z0.position.y.toFixed(2),V0.bz=+Z0.position.z.toFixed(2),V0.bhp=Math.ceil(s.hp),V0.bmax=s.maxHp,V0.bph=s.phase;SJ(V0)}let I0=1-Math.exp(-16*I);for(let V0 of lJ.values()){if(!V0.alive||!V0.mesh.visible)continue;V0.mesh.position.lerp(V0.targetPos,I0);let vJ=V0.targetYaw-V0.yaw;while(vJ>Math.PI)vJ-=Math.PI*2;while(vJ<-Math.PI)vJ+=Math.PI*2;V0.yaw+=vJ*I0,V0.mesh.rotation.y=V0.yaw,V0.mesh.rotation.z=-V0.right*0.16,V0.mesh.rotation.x=V0.fwd*0.1;let IJ=V0.mesh.userData;IJ.shieldDome.visible=V0.shield,IJ.laserGroup.visible=V0.laser,IJ.glassesMat.emissive.setHex(V0.laser?16716083:0),IJ.glassesMat.emissiveIntensity=V0.laser?2.5:0;let h8=(V0.turbo?1.7:0.95)+Math.sin(O9*36)*0.15;IJ.flames.forEach((pQ)=>pQ.scale.set(1,h8,1)),F(V0.tag,V0.nick,V0.hp,V0.maxHp)}}for(let I0=q0.length-1;I0>=0;I0--){let V0=q0[I0];if(V0.mesh.position.addScaledVector(V0.vel,I),V0.mesh.rotation.x+=6*I,V0.life-=I,V0.life<=0)w.remove(V0.mesh),q0.splice(I0,1)}}let y8=new b(T.pos.x,T.pos.y+2.2,T.pos.z),_9=new b(y8.x+Math.sin(U0.yaw)*Math.cos(U0.pitch)*U0.dist,y8.y+Math.sin(U0.pitch)*U0.dist,y8.z+Math.cos(U0.yaw)*Math.cos(U0.pitch)*U0.dist),k6=A(_9.x,_9.z)+1.5;if(_9.y<k6)_9.y=k6;a.position.lerp(_9,Math.min(1,I*8)),a.lookAt(y8),TX(i9),t.render(w,a)}function aW(L,I){if(L.hp-=I,V("hit"),L.hp<=0&&!K.totemsCleared[L.idx]){K.totemsCleared[L.idx]=!0,L.group.visible=!1,V("ring");let g=K.totemsCleared.filter(Boolean).length;if(OJ("Лапше-Тотем разрушен ("+g+"/3)!"),g===3)K.cores.ice=!0,K.chapter=4,X(),c9(W.ice_done);else X()}}function rW(L){let I=T.pos.clone().add(new b(0,1.2,0)).sub(Z0.position).normalize(),g=c(L);g.position.copy(Z0.position),w.add(g);let l=I.multiplyScalar(L?28:36);if(u0.push({mesh:g,vel:l,bomb:L,life:3.4}),Y.enabled&&Y.isHost&&Y.connected&&Y.mode==="coop")VJ({t:"bossNoodle",x:g.position.x,y:g.position.y,z:g.position.z,vx:l.x,vy:l.y,vz:l.z,bomb:L})}function xQ(L){if(!s.active)return;if(s.hp=Math.max(0,s.hp-L),s.hitFlash=0.14,V("hit"),s.hp<=0)if(s.active=!1,g9.classList.remove("open"),u0.forEach((I)=>w.remove(I.mesh)),u0.length=0,K.bossDefeated=!0,K.bossWins+=1,K.chapter=6,H(1500),X(),V("win"),Y.enabled&&Y.isHost&&Y.mode==="coop")VJ({t:"bossWin"}),OJ("Кооперативная победа! +1 500 монет!");else c9(W.boss_victory)}if(K.chapter===1&&!K.talkedPlaza)setTimeout(()=>OJ("Добро пожаловать в Schreba: open world! Подойди к Баристе Капучу [E]"),500);CX(),requestAnimationFrame(oW)})();})();
