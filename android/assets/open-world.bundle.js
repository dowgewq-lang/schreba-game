(()=>{var hH=Object.create;var{getPrototypeOf:xH,defineProperty:S$,getOwnPropertyNames:bH}=Object;var gH=Object.prototype.hasOwnProperty;var TW=(J,Q,$)=>{$=J!=null?hH(xH(J)):{};let Z=Q||!J||!J.__esModule?S$($,"default",{value:J,enumerable:!0}):$;for(let K of bH(J))if(!gH.call(Z,K))S$(Z,K,{get:()=>J[K],enumerable:!0});return Z};var pH=(J,Q)=>()=>(Q||J((Q={exports:{}}).exports,Q),Q.exports);var a7=(J,Q)=>{for(var $ in Q)S$(J,$,{get:Q[$],enumerable:!0,configurable:!0,set:(Z)=>Q[$]=()=>Z})};var WW=pH((ZR,KW)=>{var GJ={};GJ.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};GJ.localCName=GJ.generateIdentifier();GJ.splitLines=function(J){return J.trim().split(`
`).map((Q)=>Q.trim())};GJ.splitSections=function(J){return J.split(`
m=`).map(($,Z)=>(Z>0?"m="+$:$).trim()+`\r
`)};GJ.getDescription=function(J){let Q=GJ.splitSections(J);return Q&&Q[0]};GJ.getMediaSections=function(J){let Q=GJ.splitSections(J);return Q.shift(),Q};GJ.matchPrefix=function(J,Q){return GJ.splitLines(J).filter(($)=>$.indexOf(Q)===0)};GJ.parseCandidate=function(J){let Q;if(J.indexOf("a=candidate:")===0)Q=J.substring(12).split(" ");else Q=J.substring(10).split(" ");let $={foundation:Q[0],component:{1:"rtp",2:"rtcp"}[Q[1]]||Q[1],protocol:Q[2].toLowerCase(),priority:parseInt(Q[3],10),ip:Q[4],address:Q[4],port:parseInt(Q[5],10),type:Q[7]};for(let Z=8;Z<Q.length;Z+=2)switch(Q[Z]){case"raddr":$.relatedAddress=Q[Z+1];break;case"rport":$.relatedPort=parseInt(Q[Z+1],10);break;case"tcptype":$.tcpType=Q[Z+1];break;case"ufrag":$.ufrag=Q[Z+1],$.usernameFragment=Q[Z+1];break;default:if($[Q[Z]]===void 0)$[Q[Z]]=Q[Z+1];break}return $};GJ.writeCandidate=function(J){let Q=[];Q.push(J.foundation);let $=J.component;if($==="rtp")Q.push(1);else if($==="rtcp")Q.push(2);else Q.push($);Q.push(J.protocol.toUpperCase()),Q.push(J.priority),Q.push(J.address||J.ip),Q.push(J.port);let Z=J.type;if(Q.push("typ"),Q.push(Z),Z!=="host"&&J.relatedAddress&&J.relatedPort!==void 0)Q.push("raddr"),Q.push(J.relatedAddress),Q.push("rport"),Q.push(J.relatedPort);if(J.tcpType&&J.protocol.toLowerCase()==="tcp")Q.push("tcptype"),Q.push(J.tcpType);if(J.usernameFragment||J.ufrag)Q.push("ufrag"),Q.push(J.usernameFragment||J.ufrag);return"candidate:"+Q.join(" ")};GJ.parseIceOptions=function(J){return J.substring(14).split(" ")};GJ.parseRtpMap=function(J){let Q=J.substring(9).split(" "),$={payloadType:parseInt(Q.shift(),10)};return Q=Q[0].split("/"),$.name=Q[0],$.clockRate=parseInt(Q[1],10),$.channels=Q.length===3?parseInt(Q[2],10):1,$.numChannels=$.channels,$};GJ.writeRtpMap=function(J){let Q=J.payloadType;if(J.preferredPayloadType!==void 0)Q=J.preferredPayloadType;let $=J.channels||J.numChannels||1;return"a=rtpmap:"+Q+" "+J.name+"/"+J.clockRate+($!==1?"/"+$:"")+`\r
`};GJ.parseExtmap=function(J){let Q=J.substring(9).split(" ");return{id:parseInt(Q[0],10),direction:Q[0].indexOf("/")>0?Q[0].split("/")[1]:"sendrecv",uri:Q[1],attributes:Q.slice(2).join(" ")}};GJ.writeExtmap=function(J){return"a=extmap:"+(J.id||J.preferredId)+(J.direction&&J.direction!=="sendrecv"?"/"+J.direction:"")+" "+J.uri+(J.attributes?" "+J.attributes:"")+`\r
`};GJ.parseFmtp=function(J){let Q={},$=J.substring(J.indexOf(" ")+1).split(";");for(let Z=0;Z<$.length;Z++){let[K,...W]=$[Z].trim().split("=");Q[K.trim()]=W.length?W.join("="):void 0}return Q};GJ.writeFmtp=function(J){let Q="",$=J.payloadType;if(J.preferredPayloadType!==void 0)$=J.preferredPayloadType;if(J.parameters&&Object.keys(J.parameters).length){let Z=[];Object.keys(J.parameters).forEach((K)=>{if(J.parameters[K]!==void 0)Z.push(K+"="+J.parameters[K]);else Z.push(K)}),Q+="a=fmtp:"+$+" "+Z.join(";")+`\r
`}return Q};GJ.parseRtcpFb=function(J){let Q=J.substring(J.indexOf(" ")+1).split(" ");return{type:Q.shift(),parameter:Q.join(" ")}};GJ.writeRtcpFb=function(J){let Q="",$=J.payloadType;if(J.preferredPayloadType!==void 0)$=J.preferredPayloadType;if(J.rtcpFeedback&&J.rtcpFeedback.length)J.rtcpFeedback.forEach((Z)=>{Q+="a=rtcp-fb:"+$+" "+Z.type+(Z.parameter&&Z.parameter.length?" "+Z.parameter:"")+`\r
`});return Q};GJ.parseSsrcMedia=function(J){let Q=J.indexOf(" "),$={ssrc:parseInt(J.substring(7,Q),10)},Z=J.indexOf(":",Q);if(Z>-1)$.attribute=J.substring(Q+1,Z),$.value=J.substring(Z+1);else $.attribute=J.substring(Q+1);return $};GJ.parseSsrcGroup=function(J){let Q=J.substring(13).split(" ");return{semantics:Q.shift(),ssrcs:Q.map(($)=>parseInt($,10))}};GJ.getMid=function(J){let Q=GJ.matchPrefix(J,"a=mid:")[0];if(Q)return Q.substring(6)};GJ.parseFingerprint=function(J){let Q=J.substring(14).split(" ");return{algorithm:Q[0].toLowerCase(),value:Q[1].toUpperCase()}};GJ.getDtlsParameters=function(J,Q){return{role:"auto",fingerprints:GJ.matchPrefix(J+Q,"a=fingerprint:").map(GJ.parseFingerprint)}};GJ.writeDtlsParameters=function(J,Q){let $="a=setup:"+Q+`\r
`;return J.fingerprints.forEach((Z)=>{$+="a=fingerprint:"+Z.algorithm+" "+Z.value+`\r
`}),$};GJ.parseCryptoLine=function(J){let Q=J.substring(9).split(" ");return{tag:parseInt(Q[0],10),cryptoSuite:Q[1],keyParams:Q[2],sessionParams:Q.slice(3)}};GJ.writeCryptoLine=function(J){return"a=crypto:"+J.tag+" "+J.cryptoSuite+" "+(typeof J.keyParams==="object"?GJ.writeCryptoKeyParams(J.keyParams):J.keyParams)+(J.sessionParams?" "+J.sessionParams.join(" "):"")+`\r
`};GJ.parseCryptoKeyParams=function(J){if(J.indexOf("inline:")!==0)return null;let Q=J.substring(7).split("|");return{keyMethod:"inline",keySalt:Q[0],lifeTime:Q[1],mkiValue:Q[2]?Q[2].split(":")[0]:void 0,mkiLength:Q[2]?Q[2].split(":")[1]:void 0}};GJ.writeCryptoKeyParams=function(J){return J.keyMethod+":"+J.keySalt+(J.lifeTime?"|"+J.lifeTime:"")+(J.mkiValue&&J.mkiLength?"|"+J.mkiValue+":"+J.mkiLength:"")};GJ.getCryptoParameters=function(J,Q){return GJ.matchPrefix(J+Q,"a=crypto:").map(GJ.parseCryptoLine)};GJ.getIceParameters=function(J,Q){let $=GJ.matchPrefix(J+Q,"a=ice-ufrag:")[0],Z=GJ.matchPrefix(J+Q,"a=ice-pwd:")[0];if(!($&&Z))return null;return{usernameFragment:$.substring(12),password:Z.substring(10)}};GJ.writeIceParameters=function(J){let Q="a=ice-ufrag:"+J.usernameFragment+`\r
a=ice-pwd:`+J.password+`\r
`;if(J.iceLite)Q+=`a=ice-lite\r
`;return Q};GJ.parseRtpParameters=function(J){let Q={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},Z=GJ.splitLines(J)[0].split(" ");Q.profile=Z[2];for(let W=3;W<Z.length;W++){let Y=Z[W],H=GJ.matchPrefix(J,"a=rtpmap:"+Y+" ")[0];if(H){let U=GJ.parseRtpMap(H),X=GJ.matchPrefix(J,"a=fmtp:"+Y+" ");switch(U.parameters=X.length?GJ.parseFmtp(X[0]):{},U.rtcpFeedback=GJ.matchPrefix(J,"a=rtcp-fb:"+Y+" ").map(GJ.parseRtcpFb),Q.codecs.push(U),U.name.toUpperCase()){case"RED":case"ULPFEC":Q.fecMechanisms.push(U.name.toUpperCase());break;default:break}}}GJ.matchPrefix(J,"a=extmap:").forEach((W)=>{Q.headerExtensions.push(GJ.parseExtmap(W))});let K=GJ.matchPrefix(J,"a=rtcp-fb:* ").map(GJ.parseRtcpFb);return Q.codecs.forEach((W)=>{K.forEach((Y)=>{if(!W.rtcpFeedback.find((U)=>{return U.type===Y.type&&U.parameter===Y.parameter}))W.rtcpFeedback.push(Y)})}),Q};GJ.writeRtpDescription=function(J,Q){let $="";$+="m="+J+" ",$+=Q.codecs.length>0?"9":"0",$+=" "+(Q.profile||"UDP/TLS/RTP/SAVPF")+" ",$+=Q.codecs.map((K)=>{if(K.preferredPayloadType!==void 0)return K.preferredPayloadType;return K.payloadType}).join(" ")+`\r
`,$+=`c=IN IP4 0.0.0.0\r
`,$+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,Q.codecs.forEach((K)=>{$+=GJ.writeRtpMap(K),$+=GJ.writeFmtp(K),$+=GJ.writeRtcpFb(K)});let Z=0;if(Q.codecs.forEach((K)=>{if(K.maxptime>Z)Z=K.maxptime}),Z>0)$+="a=maxptime:"+Z+`\r
`;if(Q.headerExtensions)Q.headerExtensions.forEach((K)=>{$+=GJ.writeExtmap(K)});return $};GJ.parseRtpEncodingParameters=function(J){let Q=[],$=GJ.parseRtpParameters(J),Z=$.fecMechanisms.indexOf("RED")!==-1,K=$.fecMechanisms.indexOf("ULPFEC")!==-1,W=GJ.matchPrefix(J,"a=ssrc:").map((q)=>GJ.parseSsrcMedia(q)).filter((q)=>q.attribute==="cname"),Y=W.length>0&&W[0].ssrc,H,U=GJ.matchPrefix(J,"a=ssrc-group:FID").map((q)=>{return q.substring(17).split(" ").map((E)=>parseInt(E,10))});if(U.length>0&&U[0].length>1&&U[0][0]===Y)H=U[0][1];if($.codecs.forEach((q)=>{if(q.name.toUpperCase()==="RTX"&&q.parameters.apt){let G={ssrc:Y,codecPayloadType:parseInt(q.parameters.apt,10)};if(Y&&H)G.rtx={ssrc:H};if(Q.push(G),Z)G=JSON.parse(JSON.stringify(G)),G.fec={ssrc:Y,mechanism:K?"red+ulpfec":"red"},Q.push(G)}}),Q.length===0&&Y)Q.push({ssrc:Y});let X=GJ.matchPrefix(J,"b=");if(X.length){if(X[0].indexOf("b=TIAS:")===0)X=parseInt(X[0].substring(7),10);else if(X[0].indexOf("b=AS:")===0)X=parseInt(X[0].substring(5),10)*1000*0.95-16000;else X=void 0;Q.forEach((q)=>{q.maxBitrate=X})}return Q};GJ.parseRtcpParameters=function(J){let Q={},$=GJ.matchPrefix(J,"a=ssrc:").map((W)=>GJ.parseSsrcMedia(W)).filter((W)=>W.attribute==="cname")[0];if($)Q.cname=$.value,Q.ssrc=$.ssrc;let Z=GJ.matchPrefix(J,"a=rtcp-rsize");Q.reducedSize=Z.length>0,Q.compound=Z.length===0;let K=GJ.matchPrefix(J,"a=rtcp-mux");return Q.mux=K.length>0,Q};GJ.writeRtcpParameters=function(J){let Q="";if(J.reducedSize)Q+=`a=rtcp-rsize\r
`;if(J.mux)Q+=`a=rtcp-mux\r
`;if(J.ssrc!==void 0&&J.cname)Q+="a=ssrc:"+J.ssrc+" cname:"+J.cname+`\r
`;return Q};GJ.parseMsid=function(J){let Q,$=GJ.matchPrefix(J,"a=msid:");if($.length===1)return Q=$[0].substring(7).split(" "),{stream:Q[0],track:Q[1]};let Z=GJ.matchPrefix(J,"a=ssrc:").map((K)=>GJ.parseSsrcMedia(K)).filter((K)=>K.attribute==="msid");if(Z.length>0)return Q=Z[0].value.split(" "),{stream:Q[0],track:Q[1]}};GJ.parseSctpDescription=function(J){let Q=GJ.parseMLine(J),$=GJ.matchPrefix(J,"a=max-message-size:"),Z;if($.length>0)Z=parseInt($[0].substring(19),10);if(isNaN(Z))Z=65536;let K=GJ.matchPrefix(J,"a=sctp-port:");if(K.length>0)return{port:parseInt(K[0].substring(12),10),protocol:Q.fmt,maxMessageSize:Z};let W=GJ.matchPrefix(J,"a=sctpmap:");if(W.length>0){let Y=W[0].substring(10).split(" ");return{port:parseInt(Y[0],10),protocol:Y[1],maxMessageSize:Z}}};GJ.writeSctpDescription=function(J,Q){let $=[];if(J.protocol!=="DTLS/SCTP")$=["m="+J.kind+" 9 "+J.protocol+" "+Q.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+Q.port+`\r
`];else $=["m="+J.kind+" 9 "+J.protocol+" "+Q.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+Q.port+" "+Q.protocol+` 65535\r
`];if(Q.maxMessageSize!==void 0)$.push("a=max-message-size:"+Q.maxMessageSize+`\r
`);return $.join("")};GJ.generateSessionId=function(){return Math.random().toString().substr(2,22)};GJ.writeSessionBoilerplate=function(J,Q,$){let Z,K=Q!==void 0?Q:2;if(J)Z=J;else Z=GJ.generateSessionId();return`v=0\r
o=`+($||"thisisadapterortc")+" "+Z+" "+K+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};GJ.getDirection=function(J,Q){let $=GJ.splitLines(J);for(let Z=0;Z<$.length;Z++)switch($[Z]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return $[Z].substring(2);default:}if(Q)return GJ.getDirection(Q);return"sendrecv"};GJ.getKind=function(J){return GJ.splitLines(J)[0].split(" ")[0].substring(2)};GJ.isRejected=function(J){return J.split(" ",2)[1]==="0"};GJ.parseMLine=function(J){let $=GJ.splitLines(J)[0].substring(2).split(" ");return{kind:$[0],port:parseInt($[1],10),protocol:$[2],fmt:$.slice(3).join(" ")}};GJ.parseOLine=function(J){let $=GJ.matchPrefix(J,"o=")[0].substring(2).split(" ");return{username:$[0],sessionId:$[1],sessionVersion:parseInt($[2],10),netType:$[3],addressType:$[4],address:$[5]}};GJ.isValidSDP=function(J){if(typeof J!=="string"||J.length===0)return!1;let Q=GJ.splitLines(J);for(let $=0;$<Q.length;$++)if(Q[$].length<2||Q[$].charAt(1)!=="=")return!1;return!0};if(typeof KW==="object")KW.exports=GJ});var KY="187";var WY=0,QZ=1,YY=2;var U7=1,XY=2,y6=3,h6=0,C9=1,F9=2,t8=0,q7=1,$Z=2,ZZ=3,KZ=4,HY=5;var x6=100,UY=101,qY=102,GY=103,EY=104,NY=200,FY=201,OY=202,RY=203,VY=204,LY=205,MY=206,DY=207,BY=208,AY=209,IY=210,_Y=211,zY=212,kY=213,CY=214,PY=0,TY=1,SY=2,WZ=3,jY=4,wY=5,fY=6,vY=7,yY=0,hY=1,xY=2,Y8=0,YZ=1,XZ=2,HZ=3,G7=4,UZ=5,qZ=6,GZ=7;var E7=301,b6=302,IQ=303,_Q=304,N7=1000,zQ=1001,bY=1002,y8=1003,gY=1004;var F7=1005;var u9=1006,kQ=1007;var h8=1008;var r9=1009,pY=1010,mY=1011,O7=1012,EZ=1013,x8=1014,D8=1015,X8=1016,NZ=1017,FZ=1018,e8=1020,uY=35902,lY=35899,dY=1021,cY=1022,B8=1023,g6=1026,b8=1027,nY=1028,OZ=1029,J6=1030,RZ=1031;var VZ=1033,CQ=33776,PQ=33777,TQ=33778,SQ=33779,LZ=35840,MZ=35841,DZ=35842,BZ=35843,AZ=36196,IZ=37492,_Z=37496,zZ=37488,kZ=37489,jQ=37490,CZ=37491,PZ=37808,TZ=37809,SZ=37810,jZ=37811,wZ=37812,fZ=37813,vZ=37814,yZ=37815,hZ=37816,xZ=37817,bZ=37818,gZ=37819,pZ=37820,mZ=37821,uZ=36492,lZ=36494,dZ=36495,cZ=36283,nZ=36284,wQ=36285,sZ=36286;var iZ=0,sY=1,Q6="",$6="srgb",oZ="srgb-linear",aZ="linear",k0="srgb";var iY=512,oY=513,aY=514,rZ=515,rY=516,tY=517,tZ=518,eZ=519;var JK="300 es",QK=2000;function mH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function uH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function Y7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function eY(){let J=Y7("canvas");return J.style.display="block",J}var SW={},v6=null;function X7(...J){let Q="THREE."+J.shift();if(v6)v6("log",Q,...J);else console.log(Q,...J)}function JX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function nJ(...J){J=JX(J);let Q="THREE."+J.shift();if(v6)v6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function iJ(...J){J=JX(J);let Q="THREE."+J.shift();if(v6)v6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function W7(...J){let Q=J.join(" ");if(Q in SW)return;SW[Q]=!0,nJ(...J)}function QX(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var $X={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class A8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var E9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var j$=Math.PI/180,AQ=180/Math.PI;function Z6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(E9[J&255]+E9[J>>8&255]+E9[J>>16&255]+E9[J>>24&255]+"-"+E9[Q&255]+E9[Q>>8&255]+"-"+E9[Q>>16&15|64]+E9[Q>>24&255]+"-"+E9[$&63|128]+E9[$>>8&255]+"-"+E9[$>>16&255]+E9[$>>24&255]+E9[Z&255]+E9[Z>>8&255]+E9[Z>>16&255]+E9[Z>>24&255]).toLowerCase()}function G0(J,Q,$){return Math.max(Q,Math.min($,J))}function lH(J,Q){return(J%Q+Q)%Q}function w$(J,Q,$){return(1-$)*J+$*Q}function ZX(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function fQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function KX(J,Q){if(Q.constructor===Float32Array)return J;let $=fQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function WX(J,Q){if(Q.constructor===Float32Array)return J;let $=fQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class bJ{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=G0(this.x,J.x,Q.x),this.y=G0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=G0(this.x,J,Q),this.y=G0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(G0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(G0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class I8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,Y){let H=$[Z+0],U=$[Z+1],X=$[Z+2],q=$[Z+3],G=K[W+0],E=K[W+1],O=K[W+2],L=K[W+3];if(q!==L||H!==G||U!==E||X!==O){let A=H*G+U*E+X*O+q*L;if(A<0)G=-G,E=-E,O=-O,L=-L,A=-A;let F=1-Y;if(A<0.9995){let N=Math.acos(A),_=Math.sin(N);F=Math.sin(F*N)/_,Y=Math.sin(Y*N)/_,H=H*F+G*Y,U=U*F+E*Y,X=X*F+O*Y,q=q*F+L*Y}else{H=H*F+G*Y,U=U*F+E*Y,X=X*F+O*Y,q=q*F+L*Y;let N=1/Math.sqrt(H*H+U*U+X*X+q*q);H*=N,U*=N,X*=N,q*=N}}J[Q]=H,J[Q+1]=U,J[Q+2]=X,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let Y=$[Z],H=$[Z+1],U=$[Z+2],X=$[Z+3],q=K[W],G=K[W+1],E=K[W+2],O=K[W+3];return J[Q]=Y*O+X*q+H*E-U*G,J[Q+1]=H*O+X*G+U*q-Y*E,J[Q+2]=U*O+X*E+Y*G-H*q,J[Q+3]=X*O-Y*q-H*G-U*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,Y=Math.cos,H=Math.sin,U=Y($/2),X=Y(Z/2),q=Y(K/2),G=H($/2),E=H(Z/2),O=H(K/2);switch(W){case"XYZ":this._x=G*X*q+U*E*O,this._y=U*E*q-G*X*O,this._z=U*X*O+G*E*q,this._w=U*X*q-G*E*O;break;case"YXZ":this._x=G*X*q+U*E*O,this._y=U*E*q-G*X*O,this._z=U*X*O-G*E*q,this._w=U*X*q+G*E*O;break;case"ZXY":this._x=G*X*q-U*E*O,this._y=U*E*q+G*X*O,this._z=U*X*O+G*E*q,this._w=U*X*q-G*E*O;break;case"ZYX":this._x=G*X*q-U*E*O,this._y=U*E*q+G*X*O,this._z=U*X*O-G*E*q,this._w=U*X*q+G*E*O;break;case"YZX":this._x=G*X*q+U*E*O,this._y=U*E*q+G*X*O,this._z=U*X*O-G*E*q,this._w=U*X*q-G*E*O;break;case"XZY":this._x=G*X*q-U*E*O,this._y=U*E*q-G*X*O,this._z=U*X*O+G*E*q,this._w=U*X*q+G*E*O;break;default:nJ("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],Y=Q[5],H=Q[9],U=Q[2],X=Q[6],q=Q[10],G=$+Y+q;if(G>0){let E=0.5/Math.sqrt(G+1);this._w=0.25/E,this._x=(X-H)*E,this._y=(K-U)*E,this._z=(W-Z)*E}else if($>Y&&$>q){let E=2*Math.sqrt(1+$-Y-q);this._w=(X-H)/E,this._x=0.25*E,this._y=(Z+W)/E,this._z=(K+U)/E}else if(Y>q){let E=2*Math.sqrt(1+Y-$-q);this._w=(K-U)/E,this._x=(Z+W)/E,this._y=0.25*E,this._z=(H+X)/E}else{let E=2*Math.sqrt(1+q-$-Y);this._w=(W-Z)/E,this._x=(K+U)/E,this._y=(H+X)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(G0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,Y=Q._x,H=Q._y,U=Q._z,X=Q._w;return this._x=$*X+W*Y+Z*U-K*H,this._y=Z*X+W*H+K*Y-$*U,this._z=K*X+W*U+$*H-Z*Y,this._w=W*X-$*Y-Z*H-K*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,Y=this.dot(J);if(Y<0)$=-$,Z=-Z,K=-K,W=-W,Y=-Y;let H=1-Q;if(Y<0.9995){let U=Math.acos(Y),X=Math.sin(U);H=Math.sin(H*U)/X,Q=Math.sin(Q*U)/X,this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+K*Q,this._w=this._w*H+W*Q,this._onChangeCallback()}else this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+K*Q,this._w=this._w*H+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(jW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(jW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,Y=J.z,H=J.w,U=2*(W*Z-Y*$),X=2*(Y*Q-K*Z),q=2*(K*$-W*Q);return this.x=Q+H*U+W*q-Y*X,this.y=$+H*X+Y*U-K*q,this.z=Z+H*q+K*X-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=G0(this.x,J.x,Q.x),this.y=G0(this.y,J.y,Q.y),this.z=G0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=G0(this.x,J,Q),this.y=G0(this.y,J,Q),this.z=G0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(G0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,Y=Q.y,H=Q.z;return this.x=Z*H-K*Y,this.y=K*W-$*H,this.z=$*Y-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return f$.copy(this).projectOnVector(J),this.sub(f$)}reflect(J){return this.sub(f$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(G0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var f$=new x,jW=new I8;class rJ{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,Y,H,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,Y,H,U)}set(J,Q,$,Z,K,W,Y,H,U){let X=this.elements;return X[0]=J,X[1]=Z,X[2]=Y,X[3]=Q,X[4]=K,X[5]=H,X[6]=$,X[7]=W,X[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],Y=$[3],H=$[6],U=$[1],X=$[4],q=$[7],G=$[2],E=$[5],O=$[8],L=Z[0],A=Z[3],F=Z[6],N=Z[1],_=Z[4],k=Z[7],I=Z[2],P=Z[5],f=Z[8];return K[0]=W*L+Y*N+H*I,K[3]=W*A+Y*_+H*P,K[6]=W*F+Y*k+H*f,K[1]=U*L+X*N+q*I,K[4]=U*A+X*_+q*P,K[7]=U*F+X*k+q*f,K[2]=G*L+E*N+O*I,K[5]=G*A+E*_+O*P,K[8]=G*F+E*k+O*f,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8];return Q*W*X-Q*Y*U-$*K*X+$*Y*H+Z*K*U-Z*W*H}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8],q=X*W-Y*U,G=Y*H-X*K,E=U*K-W*H,O=Q*q+$*G+Z*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/O;return J[0]=q*L,J[1]=(Z*U-X*$)*L,J[2]=(Y*$-Z*W)*L,J[3]=G*L,J[4]=(X*Q-Z*H)*L,J[5]=(Z*K-Y*Q)*L,J[6]=E*L,J[7]=($*H-U*Q)*L,J[8]=(W*Q-$*K)*L,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,Y){let H=Math.cos(K),U=Math.sin(K);return this.set($*H,$*U,-$*(H*W+U*Y)+W+J,-Z*U,Z*H,-Z*(-U*W+H*Y)+Y+Q,0,0,1),this}scale(J,Q){return W7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(v$.makeScale(J,Q)),this}rotate(J){return W7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(v$.makeRotation(-J)),this}translate(J,Q){return W7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(v$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var v$=new rJ,wW=new rJ().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),fW=new rJ().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function dH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,Y){if(this.enabled===!1||W===Y||!W||!Y)return K;if(this.spaces[W].transfer==="srgb")K.r=L8(K.r),K.g=L8(K.g),K.b=L8(K.b);if(this.spaces[W].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=f6(K.r),K.g=f6(K.g),K.b=f6(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,Y){return K.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:wW,fromXYZ:fW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:wW,fromXYZ:fW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var q0=dH();function L8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function f6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var R6;class $K{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(R6===void 0)R6=Y7("canvas");R6.width=J.width,R6.height=J.height;let Z=R6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=R6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=Y7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=L8(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(L8(Q[$]/255)*255);else Q[$]=L8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return nJ("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var cH=0;class R7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cH++}),this.uuid=Z6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,Y=Z.length;W<Y;W++)if(Z[W].isDataTexture)K.push(y$(Z[W].image));else K.push(y$(Z[W]))}else K=y$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function y$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return $K.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return nJ("Texture: Unable to serialize Texture."),{}}var nH=0,h$=new x;class H9 extends A8{constructor(J=H9.DEFAULT_IMAGE,Q=H9.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,Y=1023,H=1009,U=H9.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:nH++}),this.uuid=Z6(),this.name="",this.source=new R7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=U,this.format=Y,this.internalFormat=null,this.type=H,this.offset=new bJ(0,0),this.repeat=new bJ(1,1),this.center=new bJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rJ,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(h$).x}get height(){return this.source.getSize(h$).y}get depth(){return this.source.getSize(h$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){nJ(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){nJ(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}H9.DEFAULT_IMAGE=null;H9.DEFAULT_MAPPING=300;H9.DEFAULT_ANISOTROPY=1;class x0{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,Y=0.1,H=J.elements,U=H[0],X=H[4],q=H[8],G=H[1],E=H[5],O=H[9],L=H[2],A=H[6],F=H[10];if(Math.abs(X-G)<0.01&&Math.abs(q-L)<0.01&&Math.abs(O-A)<0.01){if(Math.abs(X+G)<0.1&&Math.abs(q+L)<0.1&&Math.abs(O+A)<0.1&&Math.abs(U+E+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(U+1)/2,k=(E+1)/2,I=(F+1)/2,P=(X+G)/4,f=(q+L)/4,R=(O+A)/4;if(_>k&&_>I)if(_<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(_),Z=P/$,K=f/$;else if(k>I)if(k<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(k),$=P/Z,K=R/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(I),$=f/K,Z=R/K;return this.set($,Z,K,Q),this}let N=Math.sqrt((A-O)*(A-O)+(q-L)*(q-L)+(G-X)*(G-X));if(Math.abs(N)<0.001)N=1;return this.x=(A-O)/N,this.y=(q-L)/N,this.z=(G-X)/N,this.w=Math.acos((U+E+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=G0(this.x,J.x,Q.x),this.y=G0(this.y,J.y,Q.y),this.z=G0(this.z,J.z,Q.z),this.w=G0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=G0(this.x,J,Q),this.y=G0(this.y,J,Q),this.z=G0(this.z,J,Q),this.w=G0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(G0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ZK extends A8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new x0(0,0,J,Q),this.scissorTest=!1,this.viewport=new x0(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new H9({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)if(this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isData3DTexture!==!0)this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new R7(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class l9 extends ZK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class vQ extends H9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class KK extends H9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class P0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,Y,H,U,X,q,G,E,O,L,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,Y,H,U,X,q,G,E,O,L,A)}set(J,Q,$,Z,K,W,Y,H,U,X,q,G,E,O,L,A){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=Z,F[1]=K,F[5]=W,F[9]=Y,F[13]=H,F[2]=U,F[6]=X,F[10]=q,F[14]=G,F[3]=E,F[7]=O,F[11]=L,F[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new P0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/V6.setFromMatrixColumn(J,0).length(),K=1/V6.setFromMatrixColumn(J,1).length(),W=1/V6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),Y=Math.sin($),H=Math.cos(Z),U=Math.sin(Z),X=Math.cos(K),q=Math.sin(K);if(J.order==="XYZ"){let G=W*X,E=W*q,O=Y*X,L=Y*q;Q[0]=H*X,Q[4]=-H*q,Q[8]=U,Q[1]=E+O*U,Q[5]=G-L*U,Q[9]=-Y*H,Q[2]=L-G*U,Q[6]=O+E*U,Q[10]=W*H}else if(J.order==="YXZ"){let G=H*X,E=H*q,O=U*X,L=U*q;Q[0]=G+L*Y,Q[4]=O*Y-E,Q[8]=W*U,Q[1]=W*q,Q[5]=W*X,Q[9]=-Y,Q[2]=E*Y-O,Q[6]=L+G*Y,Q[10]=W*H}else if(J.order==="ZXY"){let G=H*X,E=H*q,O=U*X,L=U*q;Q[0]=G-L*Y,Q[4]=-W*q,Q[8]=O+E*Y,Q[1]=E+O*Y,Q[5]=W*X,Q[9]=L-G*Y,Q[2]=-W*U,Q[6]=Y,Q[10]=W*H}else if(J.order==="ZYX"){let G=W*X,E=W*q,O=Y*X,L=Y*q;Q[0]=H*X,Q[4]=O*U-E,Q[8]=G*U+L,Q[1]=H*q,Q[5]=L*U+G,Q[9]=E*U-O,Q[2]=-U,Q[6]=Y*H,Q[10]=W*H}else if(J.order==="YZX"){let G=W*H,E=W*U,O=Y*H,L=Y*U;Q[0]=H*X,Q[4]=L-G*q,Q[8]=O*q+E,Q[1]=q,Q[5]=W*X,Q[9]=-Y*X,Q[2]=-U*X,Q[6]=E*q+O,Q[10]=G-L*q}else if(J.order==="XZY"){let G=W*H,E=W*U,O=Y*H,L=Y*U;Q[0]=H*X,Q[4]=-q,Q[8]=U*X,Q[1]=G*q+L,Q[5]=W*X,Q[9]=E*q-O,Q[2]=O*q-E,Q[6]=Y*X,Q[10]=L*q+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(sH,J,iH)}lookAt(J,Q,$){let Z=this.elements;if(v9.subVectors(J,Q),v9.lengthSq()===0)v9.z=1;if(v9.normalize(),S8.crossVectors($,v9),S8.lengthSq()===0){if(Math.abs($.z)===1)v9.x+=0.0001;else v9.z+=0.0001;v9.normalize(),S8.crossVectors($,v9)}return S8.normalize(),r7.crossVectors(v9,S8),Z[0]=S8.x,Z[4]=r7.x,Z[8]=v9.x,Z[1]=S8.y,Z[5]=r7.y,Z[9]=v9.y,Z[2]=S8.z,Z[6]=r7.z,Z[10]=v9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],Y=$[4],H=$[8],U=$[12],X=$[1],q=$[5],G=$[9],E=$[13],O=$[2],L=$[6],A=$[10],F=$[14],N=$[3],_=$[7],k=$[11],I=$[15],P=Z[0],f=Z[4],R=Z[8],B=Z[12],w=Z[1],d=Z[5],v=Z[9],u=Z[13],e=Z[2],T=Z[6],a=Z[10],WJ=Z[14],l=Z[3],RJ=Z[7],r=Z[11],XJ=Z[15];return K[0]=W*P+Y*w+H*e+U*l,K[4]=W*f+Y*d+H*T+U*RJ,K[8]=W*R+Y*v+H*a+U*r,K[12]=W*B+Y*u+H*WJ+U*XJ,K[1]=X*P+q*w+G*e+E*l,K[5]=X*f+q*d+G*T+E*RJ,K[9]=X*R+q*v+G*a+E*r,K[13]=X*B+q*u+G*WJ+E*XJ,K[2]=O*P+L*w+A*e+F*l,K[6]=O*f+L*d+A*T+F*RJ,K[10]=O*R+L*v+A*a+F*r,K[14]=O*B+L*u+A*WJ+F*XJ,K[3]=N*P+_*w+k*e+I*l,K[7]=N*f+_*d+k*T+I*RJ,K[11]=N*R+_*v+k*a+I*r,K[15]=N*B+_*u+k*WJ+I*XJ,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],Y=J[5],H=J[9],U=J[13],X=J[2],q=J[6],G=J[10],E=J[14],O=J[3],L=J[7],A=J[11],F=J[15],N=H*E-U*G,_=Y*E-U*q,k=Y*G-H*q,I=W*E-U*X,P=W*G-H*X,f=W*q-Y*X;return Q*(L*N-A*_+F*k)-$*(O*N-A*I+F*P)+Z*(O*_-L*I+F*f)-K*(O*k-L*P+A*f)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],Y=J[9],H=J[2],U=J[6],X=J[10];return Q*(W*X-Y*U)-$*(K*X-Y*H)+Z*(K*U-W*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8],q=J[9],G=J[10],E=J[11],O=J[12],L=J[13],A=J[14],F=J[15],N=Q*Y-$*W,_=Q*H-Z*W,k=Q*U-K*W,I=$*H-Z*Y,P=$*U-K*Y,f=Z*U-K*H,R=X*L-q*O,B=X*A-G*O,w=X*F-E*O,d=q*A-G*L,v=q*F-E*L,u=G*F-E*A,e=N*u-_*v+k*d+I*w-P*B+f*R;if(e===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/e;return J[0]=(Y*u-H*v+U*d)*T,J[1]=(Z*v-$*u-K*d)*T,J[2]=(L*f-A*P+F*I)*T,J[3]=(G*P-q*f-E*I)*T,J[4]=(H*w-W*u-U*B)*T,J[5]=(Q*u-Z*w+K*B)*T,J[6]=(A*k-O*f-F*_)*T,J[7]=(X*f-G*k+E*_)*T,J[8]=(W*v-Y*w+U*R)*T,J[9]=($*w-Q*v-K*R)*T,J[10]=(O*P-L*k+F*N)*T,J[11]=(q*k-X*P-E*N)*T,J[12]=(Y*B-W*d-H*R)*T,J[13]=(Q*d-$*B+Z*R)*T,J[14]=(L*_-O*I-A*N)*T,J[15]=(X*I-q*_+G*N)*T,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,Y=J.y,H=J.z,U=K*W,X=K*Y;return this.set(U*W+$,U*Y-Z*H,U*H+Z*Y,0,U*Y+Z*H,X*Y+$,X*H-Z*W,0,U*H-Z*Y,X*H+Z*W,K*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,Y=Q._z,H=Q._w,U=K+K,X=W+W,q=Y+Y,G=K*U,E=K*X,O=K*q,L=W*X,A=W*q,F=Y*q,N=H*U,_=H*X,k=H*q,I=$.x,P=$.y,f=$.z;return Z[0]=(1-(L+F))*I,Z[1]=(E+k)*I,Z[2]=(O-_)*I,Z[3]=0,Z[4]=(E-k)*P,Z[5]=(1-(G+F))*P,Z[6]=(A+N)*P,Z[7]=0,Z[8]=(O+_)*f,Z[9]=(A-N)*f,Z[10]=(1-(G+L))*f,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=V6.set(Z[0],Z[1],Z[2]).length(),Y=V6.set(Z[4],Z[5],Z[6]).length(),H=V6.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;i9.copy(this);let U=1/W,X=1/Y,q=1/H;return i9.elements[0]*=U,i9.elements[1]*=U,i9.elements[2]*=U,i9.elements[4]*=X,i9.elements[5]*=X,i9.elements[6]*=X,i9.elements[8]*=q,i9.elements[9]*=q,i9.elements[10]*=q,Q.setFromRotationMatrix(i9),$.x=W,$.y=Y,$.z=H,this}makePerspective(J,Q,$,Z,K,W,Y=2000,H=!1){let U=this.elements,X=2*K/(Q-J),q=2*K/($-Z),G=(Q+J)/(Q-J),E=($+Z)/($-Z),O,L;if(H)O=K/(W-K),L=W*K/(W-K);else if(Y===2000)O=-(W+K)/(W-K),L=-2*W*K/(W-K);else if(Y===2001)O=-W/(W-K),L=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=X,U[4]=0,U[8]=G,U[12]=0,U[1]=0,U[5]=q,U[9]=E,U[13]=0,U[2]=0,U[6]=0,U[10]=O,U[14]=L,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,Y=2000,H=!1){let U=this.elements,X=2/(Q-J),q=2/($-Z),G=-(Q+J)/(Q-J),E=-($+Z)/($-Z),O,L;if(H)O=1/(W-K),L=W/(W-K);else if(Y===2000)O=-2/(W-K),L=-(W+K)/(W-K);else if(Y===2001)O=-1/(W-K),L=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=X,U[4]=0,U[8]=0,U[12]=G,U[1]=0,U[5]=q,U[9]=0,U[13]=E,U[2]=0,U[6]=0,U[10]=O,U[14]=L,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var V6=new x,i9=new P0,sH=new x(0,0,0),iH=new x(1,1,1),S8=new x,r7=new x,v9=new x,vW=new P0,yW=new I8;class M8{constructor(J=0,Q=0,$=0,Z=M8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],Y=Z[8],H=Z[1],U=Z[5],X=Z[9],q=Z[2],G=Z[6],E=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(G0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,E),this._z=Math.atan2(-W,K);else this._x=Math.atan2(G,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-G0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(Y,E),this._z=Math.atan2(H,U);else this._y=Math.atan2(-q,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(G0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-q,E),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(H,K);break;case"ZYX":if(this._y=Math.asin(-G0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(G,E),this._z=Math.atan2(H,K);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(G0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,U),this._y=Math.atan2(-q,K);else this._x=0,this._y=Math.atan2(Y,E);break;case"XZY":if(this._z=Math.asin(-G0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(G,U),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-X,E),this._y=0;break;default:nJ("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return vW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(vW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return yW.setFromEuler(this),this.setFromQuaternion(yW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}M8.DEFAULT_ORDER="XYZ";class yQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var oH=0,hW=new x,L6=new I8,N8=new P0,t7=new x,t6=new x,aH=new x,rH=new I8,xW=new x(1,0,0),bW=new x(0,1,0),gW=new x(0,0,1),pW={type:"added"},tH={type:"removed"},M6={type:"childadded",child:null},x$={type:"childremoved",child:null};class a0 extends A8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:oH++}),this.uuid=Z6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a0.DEFAULT_UP.clone();let J=new x,Q=new M8,$=new I8,Z=new x(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new P0},normalMatrix:{value:new rJ}}),this.matrix=new P0,this.matrixWorld=new P0,this.matrixAutoUpdate=a0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return L6.setFromAxisAngle(J,Q),this.quaternion.multiply(L6),this}rotateOnWorldAxis(J,Q){return L6.setFromAxisAngle(J,Q),this.quaternion.premultiply(L6),this}rotateX(J){return this.rotateOnAxis(xW,J)}rotateY(J){return this.rotateOnAxis(bW,J)}rotateZ(J){return this.rotateOnAxis(gW,J)}translateOnAxis(J,Q){return hW.copy(J).applyQuaternion(this.quaternion),this.position.add(hW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(xW,J)}translateY(J){return this.translateOnAxis(bW,J)}translateZ(J){return this.translateOnAxis(gW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)t7.copy(J);else t7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),t6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N8.lookAt(t6,t7,this.up);else N8.lookAt(t7,t6,this.up);if(this.quaternion.setFromRotationMatrix(N8),Z)N8.extractRotation(Z.matrixWorld),L6.setFromRotationMatrix(N8),this.quaternion.premultiply(L6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return iJ("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(pW),M6.child=J,this.dispatchEvent(M6),M6.child=null;else iJ("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(tH),x$.child=J,this.dispatchEvent(x$),x$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N8.multiply(J.parent.matrixWorld);return J.applyMatrix4(N8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(pW),M6.child=J,this.dispatchEvent(M6),M6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(t6,J,aH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(t6,rH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,Y=K.length;W<Y;W++)K[W].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(Y,H){if(Y[H.uuid]===void 0)Y[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let H=Y.shapes;if(Array.isArray(H))for(let U=0,X=H.length;U<X;U++){let q=H[U];K(J.shapes,q)}else K(J.shapes,H)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let H=0,U=this.material.length;H<U;H++)Y.push(K(J.materials,this.material[H]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let H=this.animations[Y];Z.animations.push(K(J.animations,H))}}if(Q){let Y=W(J.geometries),H=W(J.materials),U=W(J.textures),X=W(J.images),q=W(J.shapes),G=W(J.skeletons),E=W(J.animations),O=W(J.nodes);if(Y.length>0)$.geometries=Y;if(H.length>0)$.materials=H;if(U.length>0)$.textures=U;if(X.length>0)$.images=X;if(q.length>0)$.shapes=q;if(G.length>0)$.skeletons=G;if(E.length>0)$.animations=E;if(O.length>0)$.nodes=O}return $.object=Z,$;function W(Y){let H=[];for(let U in Y){let X=Y[U];delete X.metadata,H.push(X)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}a0.DEFAULT_UP=new x(0,1,0);a0.DEFAULT_MATRIX_AUTO_UPDATE=!0;a0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class z0 extends a0{constructor(){super();this.isGroup=!0,this.type="Group"}}var eH={type:"move"};class V7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new z0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new z0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new z0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,Y=this._targetRay,H=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let L of J.hand.values()){let A=Q.getJointPose(L,$),F=this._getHandJoint(U,L);if(A!==null)F.matrix.fromArray(A.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=A.radius;F.visible=A!==null}let X=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],G=X.position.distanceTo(q.position),E=0.02,O=0.005;if(U.inputState.pinching&&G>E+O)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&G<=E-O)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;if(H.eventsEnabled)H.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(eH)}}}if(Y!==null)Y.visible=Z!==null;if(H!==null)H.visible=K!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new z0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var YX={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},j8={h:0,s:0,l:0},e7={h:0,s:0,l:0};function b$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class tJ{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,q0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=q0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,q0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=q0.workingColorSpace){if(J=lH(J,1),Q=G0(Q,0,1),$=G0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=b$(W,K,J+0.3333333333333333),this.g=b$(W,K,J),this.b=b$(W,K,J-0.3333333333333333)}return q0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)nJ("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],Y=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:nJ("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else nJ("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=YX[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else nJ("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=L8(J.r),this.g=L8(J.g),this.b=L8(J.b),this}copyLinearToSRGB(J){return this.r=f6(J.r),this.g=f6(J.g),this.b=f6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return q0.workingToColorSpace(N9.copy(this),J),Math.round(G0(N9.r*255,0,255))*65536+Math.round(G0(N9.g*255,0,255))*256+Math.round(G0(N9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=q0.workingColorSpace){q0.workingToColorSpace(N9.copy(this),Q);let{r:$,g:Z,b:K}=N9,W=Math.max($,Z,K),Y=Math.min($,Z,K),H,U,X=(Y+W)/2;if(Y===W)H=0,U=0;else{let q=W-Y;switch(U=X<=0.5?q/(W+Y):q/(2-W-Y),W){case $:H=(Z-K)/q+(Z<K?6:0);break;case Z:H=(K-$)/q+2;break;case K:H=($-Z)/q+4;break}H/=6}return J.h=H,J.s=U,J.l=X,J}getRGB(J,Q=q0.workingColorSpace){return q0.workingToColorSpace(N9.copy(this),Q),J.r=N9.r,J.g=N9.g,J.b=N9.b,J}getStyle(J="srgb"){q0.workingToColorSpace(N9.copy(this),J);let{r:Q,g:$,b:Z}=N9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(j8),this.setHSL(j8.h+J,j8.s+Q,j8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(j8),J.getHSL(e7);let $=w$(j8.h,e7.h,Q),Z=w$(j8.s,e7.s,Q),K=w$(j8.l,e7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var N9=new tJ;tJ.NAMES=YX;class L7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new tJ(J),this.density=Q}clone(){return new L7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hQ extends a0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new M8,this.environmentIntensity=1,this.environmentRotation=new M8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var o9=new x,F8=new x,g$=new x,O8=new x,D6=new x,B6=new x,mW=new x,p$=new x,m$=new x,u$=new x,l$=new x0,d$=new x0,c$=new x0;class h9{constructor(J=new x,Q=new x,$=new x){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),o9.subVectors(J,Q),Z.cross(o9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){o9.subVectors(Z,Q),F8.subVectors($,Q),g$.subVectors(J,Q);let W=o9.dot(o9),Y=o9.dot(F8),H=o9.dot(g$),U=F8.dot(F8),X=F8.dot(g$),q=W*U-Y*Y;if(q===0)return K.set(0,0,0),null;let G=1/q,E=(U*H-Y*X)*G,O=(W*X-Y*H)*G;return K.set(1-E-O,O,E)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,O8)===null)return!1;return O8.x>=0&&O8.y>=0&&O8.x+O8.y<=1}static getInterpolation(J,Q,$,Z,K,W,Y,H){if(this.getBarycoord(J,Q,$,Z,O8)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(K,O8.x),H.addScaledVector(W,O8.y),H.addScaledVector(Y,O8.z),H}static getInterpolatedAttribute(J,Q,$,Z,K,W){return l$.setScalar(0),d$.setScalar(0),c$.setScalar(0),l$.fromBufferAttribute(J,Q),d$.fromBufferAttribute(J,$),c$.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(l$,K.x),W.addScaledVector(d$,K.y),W.addScaledVector(c$,K.z),W}static isFrontFacing(J,Q,$,Z){return o9.subVectors($,Q),F8.subVectors(J,Q),o9.cross(F8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return o9.subVectors(this.c,this.b),F8.subVectors(this.a,this.b),o9.cross(F8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return h9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return h9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return h9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return h9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return h9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,Y;D6.subVectors(Z,$),B6.subVectors(K,$),p$.subVectors(J,$);let H=D6.dot(p$),U=B6.dot(p$);if(H<=0&&U<=0)return Q.copy($);m$.subVectors(J,Z);let X=D6.dot(m$),q=B6.dot(m$);if(X>=0&&q<=X)return Q.copy(Z);let G=H*q-X*U;if(G<=0&&H>=0&&X<=0&&H-X>0)return W=H/(H-X),Q.copy($).addScaledVector(D6,W);u$.subVectors(J,K);let E=D6.dot(u$),O=B6.dot(u$);if(O>=0&&E<=O)return Q.copy(K);let L=E*U-H*O;if(L<=0&&U>=0&&O<=0)return Y=U/(U-O),Q.copy($).addScaledVector(B6,Y);let A=X*O-E*q;if(A<=0&&q-X>=0&&E-O>=0)return mW.subVectors(K,Z),Y=(q-X)/(q-X+(E-O)),Q.copy(Z).addScaledVector(mW,Y);let F=1/(A+L+G);return W=L*F,Y=G*F,Q.copy($).addScaledVector(D6,W).addScaledVector(B6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class K6{constructor(J=new x(1/0,1/0,1/0),Q=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(a9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(a9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=a9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,Y=K.count;W<Y;W++){if(J.isMesh===!0)J.getVertexPosition(W,a9);else a9.fromBufferAttribute(K,W);a9.applyMatrix4(J.matrixWorld),this.expandByPoint(a9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();JQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();JQ.copy($.boundingBox)}JQ.applyMatrix4(J.matrixWorld),this.union(JQ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,a9),a9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(e6),QQ.subVectors(this.max,e6),A6.subVectors(J.a,e6),I6.subVectors(J.b,e6),_6.subVectors(J.c,e6),w8.subVectors(I6,A6),f8.subVectors(_6,I6),s8.subVectors(A6,_6);let Q=[0,-w8.z,w8.y,0,-f8.z,f8.y,0,-s8.z,s8.y,w8.z,0,-w8.x,f8.z,0,-f8.x,s8.z,0,-s8.x,-w8.y,w8.x,0,-f8.y,f8.x,0,-s8.y,s8.x,0];if(!n$(Q,A6,I6,_6,QQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!n$(Q,A6,I6,_6,QQ))return!1;return $Q.crossVectors(w8,f8),Q=[$Q.x,$Q.y,$Q.z],n$(Q,A6,I6,_6,QQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,a9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(a9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return R8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),R8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),R8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),R8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),R8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),R8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),R8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),R8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(R8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var R8=[new x,new x,new x,new x,new x,new x,new x,new x],a9=new x,JQ=new K6,A6=new x,I6=new x,_6=new x,w8=new x,f8=new x,s8=new x,e6=new x,QQ=new x,$Q=new x,i8=new x;function n$(J,Q,$,Z,K){for(let W=0,Y=J.length-3;W<=Y;W+=3){i8.fromArray(J,W);let H=K.x*Math.abs(i8.x)+K.y*Math.abs(i8.y)+K.z*Math.abs(i8.z),U=Q.dot(i8),X=$.dot(i8),q=Z.dot(i8);if(Math.max(-Math.max(U,X,q),Math.min(U,X,q))>H)return!1}return!0}var o0=new x,ZQ=new bJ,J5=0;class x9 extends A8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?fQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)ZQ.fromBufferAttribute(this,Q),ZQ.applyMatrix3(J),this.setXY(Q,ZQ.x,ZQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)o0.fromBufferAttribute(this,Q),o0.applyMatrix3(J),this.setXYZ(Q,o0.x,o0.y,o0.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)o0.fromBufferAttribute(this,Q),o0.applyMatrix4(J),this.setXYZ(Q,o0.x,o0.y,o0.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)o0.fromBufferAttribute(this,Q),o0.applyNormalMatrix(J),this.setXYZ(Q,o0.x,o0.y,o0.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)o0.fromBufferAttribute(this,Q),o0.transformDirection(J),this.setXYZ(Q,o0.x,o0.y,o0.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):KX(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):WX(J,this.array)}}class xQ extends x9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class bQ extends x9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class N0 extends x9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var Q5=new K6,J7=new x,s$=new x;class p6{constructor(J=new x,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else Q5.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;J7.subVectors(J,this.center);let Q=J7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(J7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else s$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(J7.copy(J.center).add(s$)),this.expandByPoint(J7.copy(J.center).sub(s$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var $5=0,m9=new P0,i$=new a0,z6=new x,y9=new K6,Q7=new K6,X9=new x;class r0 extends A8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$5++}),this.uuid=Z6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((mH(J))?bQ:xQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new rJ().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return m9.makeRotationFromQuaternion(J),this.applyMatrix4(m9),this}rotateX(J){return m9.makeRotationX(J),this.applyMatrix4(m9),this}rotateY(J){return m9.makeRotationY(J),this.applyMatrix4(m9),this}rotateZ(J){return m9.makeRotationZ(J),this.applyMatrix4(m9),this}translate(J,Q,$){return m9.makeTranslation(J,Q,$),this.applyMatrix4(m9),this}scale(J,Q,$){return m9.makeScale(J,Q,$),this.applyMatrix4(m9),this}lookAt(J){return i$.lookAt(J),i$.updateMatrix(),this.applyMatrix4(i$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(z6).negate(),this.translate(z6.x,z6.y,z6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new N0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)nJ("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new K6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){iJ("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(y9.setFromBufferAttribute(K),this.morphTargetsRelative)X9.addVectors(this.boundingBox.min,y9.min),this.boundingBox.expandByPoint(X9),X9.addVectors(this.boundingBox.max,y9.max),this.boundingBox.expandByPoint(X9);else this.boundingBox.expandByPoint(y9.min),this.boundingBox.expandByPoint(y9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))iJ('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new p6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){iJ("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(J){let $=this.boundingSphere.center;if(y9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let Y=Q[K];if(Q7.setFromBufferAttribute(Y),this.morphTargetsRelative)X9.addVectors(y9.min,Q7.min),y9.expandByPoint(X9),X9.addVectors(y9.max,Q7.max),y9.expandByPoint(X9);else y9.expandByPoint(Q7.min),y9.expandByPoint(Q7.max)}y9.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)X9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(X9));if(Q)for(let K=0,W=Q.length;K<W;K++){let Y=Q[K],H=this.morphTargetsRelative;for(let U=0,X=Y.count;U<X;U++){if(X9.fromBufferAttribute(Y,U),H)z6.fromBufferAttribute(J,U),X9.add(z6);Z=Math.max(Z,$.distanceToSquared(X9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))iJ('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){iJ("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new x9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let Y=[],H=[],U=new Uint8Array($.count);for(let B=0;B<$.count;B++)Y[B]=new x,H[B]=new x;let X=new x,q=new x,G=new x,E=new bJ,O=new bJ,L=new bJ,A=new x,F=new x;function N(B,w,d){U[B]=U[w]=U[d]=1,X.fromBufferAttribute($,B),q.fromBufferAttribute($,w),G.fromBufferAttribute($,d),E.fromBufferAttribute(K,B),O.fromBufferAttribute(K,w),L.fromBufferAttribute(K,d),q.sub(X),G.sub(X),O.sub(E),L.sub(E);let v=1/(O.x*L.y-L.x*O.y);if(!isFinite(v))return;A.copy(q).multiplyScalar(L.y).addScaledVector(G,-O.y).multiplyScalar(v),F.copy(G).multiplyScalar(O.x).addScaledVector(q,-L.x).multiplyScalar(v),Y[B].add(A),Y[w].add(A),Y[d].add(A),H[B].add(F),H[w].add(F),H[d].add(F)}let _=this.groups;if(_.length===0)_=[{start:0,count:J.count}];for(let B=0,w=_.length;B<w;++B){let d=_[B],v=d.start,u=d.count;for(let e=v,T=v+u;e<T;e+=3)N(J.getX(e+0),J.getX(e+1),J.getX(e+2))}let k=new x,I=new x,P=new x,f=new x;function R(B){P.fromBufferAttribute(Z,B),f.copy(P);let w=Y[B];k.copy(w),k.sub(P.multiplyScalar(P.dot(w))).normalize(),I.crossVectors(f,w);let v=I.dot(H[B])<0?-1:1;W.setXYZW(B,k.x,k.y,k.z,v)}for(let B=0,w=$.count;B<w;++B)if(U[B])R(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new x9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let G=0,E=$.count;G<E;G++)$.setXYZ(G,0,0,0);let Z=new x,K=new x,W=new x,Y=new x,H=new x,U=new x,X=new x,q=new x;if(J)for(let G=0,E=J.count;G<E;G+=3){let O=J.getX(G+0),L=J.getX(G+1),A=J.getX(G+2);Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,L),W.fromBufferAttribute(Q,A),X.subVectors(W,K),q.subVectors(Z,K),X.cross(q),Y.fromBufferAttribute($,O),H.fromBufferAttribute($,L),U.fromBufferAttribute($,A),Y.add(X),H.add(X),U.add(X),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(L,H.x,H.y,H.z),$.setXYZ(A,U.x,U.y,U.z)}else for(let G=0,E=Q.count;G<E;G+=3)Z.fromBufferAttribute(Q,G+0),K.fromBufferAttribute(Q,G+1),W.fromBufferAttribute(Q,G+2),X.subVectors(W,K),q.subVectors(Z,K),X.cross(q),$.setXYZ(G+0,X.x,X.y,X.z),$.setXYZ(G+1,X.x,X.y,X.z),$.setXYZ(G+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)X9.fromBufferAttribute(J,Q),X9.normalize(),J.setXYZ(Q,X9.x,X9.y,X9.z)}toNonIndexed(){function J(Y,H){let{array:U,itemSize:X,normalized:q}=Y,G=new U.constructor(H.length*X),E=0,O=0;for(let L=0,A=H.length;L<A;L++){if(Y.isInterleavedBufferAttribute)E=H[L]*Y.data.stride+Y.offset;else E=H[L]*X;for(let F=0;F<X;F++)G[O++]=U[E++]}return new x9(G,X,q)}if(this.index===null)return nJ("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new r0,$=this.index.array,Z=this.attributes;for(let Y in Z){let H=Z[Y],U=J(H,$);Q.setAttribute(Y,U)}let K=this.morphAttributes;for(let Y in K){let H=[],U=K[Y];for(let X=0,q=U.length;X<q;X++){let G=U[X],E=J(G,$);H.push(E)}Q.morphAttributes[Y]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let Y=0,H=W.length;Y<H;Y++){let U=W[Y];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let H=this.parameters;for(let U in H)if(H[U]!==void 0)J[U]=H[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let U=$[H];J.data.attributes[H]=U.toJSON(J.data)}let Z={},K=!1;for(let H in this.morphAttributes){let U=this.morphAttributes[H],X=[];for(let q=0,G=U.length;q<G;q++){let E=U[q];X.push(E.toJSON(J.data))}if(X.length>0)Z[H]=X,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let U in Z){let X=Z[U];this.setAttribute(U,X.clone(Q))}let K=J.morphAttributes;for(let U in K){let X=[],q=K[U];for(let G=0,E=q.length;G<E;G++)X.push(q[G].clone(Q));this.morphAttributes[U]=X}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,X=W.length;U<X;U++){let q=W[U];this.addGroup(q.start,q.count,q.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class WK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Z6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=uW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=uW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function uW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=Z6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var _9=new x;class H7{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?fQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)_9.fromBufferAttribute(this,Q),_9.applyMatrix4(J),this.setXYZ(Q,_9.x,_9.y,_9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)_9.fromBufferAttribute(this,Q),_9.applyNormalMatrix(J),this.setXYZ(Q,_9.x,_9.y,_9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)_9.fromBufferAttribute(this,Q),_9.transformDirection(J),this.setXYZ(Q,_9.x,_9.y,_9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){X7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new x9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new H7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){X7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):KX(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):WX(J,this.data.array)}}var o$=new x,Z5=new x,K5=new rJ;class W8{constructor(J=new x(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=o$.subVectors($,Q).cross(Z5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(o$),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||K5.getNormalMatrix(J),Z=this.coplanarPoint(o$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var W5=0;class _8 extends A8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:W5++}),this.uuid=Z6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){nJ(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){nJ(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let Y in K){let H=K[Y];delete H.metadata,W.push(H)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new tJ().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new W8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new bJ().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new bJ().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class M7 extends _8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tJ(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var k6,$7=new x,C6=new x,P6=new x,T6=new bJ,Z7=new bJ,XX=new P0,KQ=new x,K7=new x,WQ=new x,lW=new bJ,a$=new bJ,dW=new bJ;class gQ extends a0{constructor(J=new M7){super();if(this.isSprite=!0,this.type="Sprite",k6===void 0){k6=new r0;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new WK(Q,5);k6.setIndex([0,1,2,0,2,3]),k6.setAttribute("position",new H7($,3,0,!1)),k6.setAttribute("uv",new H7($,2,3,!1))}this.geometry=k6,this.material=J,this.center=new bJ(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)iJ('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(C6.setFromMatrixScale(this.matrixWorld),XX.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),P6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)C6.multiplyScalar(-P6.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let W=this.center;YQ(KQ.set(-0.5,-0.5,0),P6,W,C6,Z,K),YQ(K7.set(0.5,-0.5,0),P6,W,C6,Z,K),YQ(WQ.set(0.5,0.5,0),P6,W,C6,Z,K),lW.set(0,0),a$.set(1,0),dW.set(1,1);let Y=J.ray.intersectTriangle(KQ,K7,WQ,!1,$7);if(Y===null){if(YQ(K7.set(-0.5,0.5,0),P6,W,C6,Z,K),a$.set(0,1),Y=J.ray.intersectTriangle(KQ,WQ,K7,!1,$7),Y===null)return}let H=J.ray.origin.distanceTo($7);if(H<J.near||H>J.far)return;Q.push({distance:H,point:$7.clone(),uv:h9.getInterpolation($7,KQ,K7,WQ,lW,a$,dW,new bJ),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function YQ(J,Q,$,Z,K,W){if(T6.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)Z7.x=W*T6.x-K*T6.y,Z7.y=K*T6.x+W*T6.y;else Z7.copy(T6);J.copy(Q),J.x+=Z7.x,J.y+=Z7.y,J.applyMatrix4(XX)}var V8=new x,r$=new x,XQ=new x,HQ=new x;class pQ{constructor(J=new x,Q=new x(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,V8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=V8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return V8.copy(this.origin).addScaledVector(this.direction,Q),V8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){r$.copy(J).add(Q).multiplyScalar(0.5),XQ.copy(Q).sub(J).normalize(),HQ.copy(this.origin).sub(r$);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(XQ),Y=HQ.dot(this.direction),H=-HQ.dot(XQ),U=HQ.lengthSq(),X=Math.abs(1-W*W),q,G,E,O;if(X>0)if(q=W*H-Y,G=W*Y-H,O=K*X,q>=0)if(G>=-O)if(G<=O){let L=1/X;q*=L,G*=L,E=q*(q+W*G+2*Y)+G*(W*q+G+2*H)+U}else G=K,q=Math.max(0,-(W*G+Y)),E=-q*q+G*(G+2*H)+U;else G=-K,q=Math.max(0,-(W*G+Y)),E=-q*q+G*(G+2*H)+U;else if(G<=-O)q=Math.max(0,-(-W*K+Y)),G=q>0?-K:Math.min(Math.max(-K,-H),K),E=-q*q+G*(G+2*H)+U;else if(G<=O)q=0,G=Math.min(Math.max(-K,-H),K),E=G*(G+2*H)+U;else q=Math.max(0,-(W*K+Y)),G=q>0?K:Math.min(Math.max(-K,-H),K),E=-q*q+G*(G+2*H)+U;else G=W>0?-K:K,q=Math.max(0,-(W*G+Y)),E=-q*q+G*(G+2*H)+U;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(r$).addScaledVector(XQ,G);return E}intersectSphere(J,Q){if(J.radius<0)return null;V8.subVectors(J.center,this.origin);let $=V8.dot(this.direction),Z=V8.dot(V8)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),Y=$-W,H=$+W;if(H<0)return null;if(Y<0)return this.at(H,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,Y,H,U=1/this.direction.x,X=1/this.direction.y,q=1/this.direction.z,G=this.origin;if(U>=0)$=(J.min.x-G.x)*U,Z=(J.max.x-G.x)*U;else $=(J.max.x-G.x)*U,Z=(J.min.x-G.x)*U;if(X>=0)K=(J.min.y-G.y)*X,W=(J.max.y-G.y)*X;else K=(J.max.y-G.y)*X,W=(J.min.y-G.y)*X;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(q>=0)Y=(J.min.z-G.z)*q,H=(J.max.z-G.z)*q;else Y=(J.max.z-G.z)*q,H=(J.min.z-G.z)*q;if($>H||Y>Z)return null;if(Y>$||$!==$)$=Y;if(H<Z||Z!==Z)Z=H;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,V8)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,Y=this.direction,H=Y.x,U=Y.y,X=Y.z,q=J.x-W.x,G=J.y-W.y,E=J.z-W.z,O=Q.x-W.x,L=Q.y-W.y,A=Q.z-W.z,F=$.x-W.x,N=$.y-W.y,_=$.z-W.z,k=Math.abs(H),I=Math.abs(U),P=Math.abs(X),f,R,B,w,d,v,u,e,T,a,WJ,l;if(k>=I&&k>=P)if(B=H,v=q,T=O,l=F,H>=0)f=U,R=X,w=G,d=E,u=L,e=A,a=N,WJ=_;else f=X,R=U,w=E,d=G,u=A,e=L,a=_,WJ=N;else if(I>=P)if(B=U,v=G,T=L,l=N,U>=0)f=X,R=H,w=E,d=q,u=A,e=O,a=_,WJ=F;else f=H,R=X,w=q,d=E,u=O,e=A,a=F,WJ=_;else if(B=X,v=E,T=A,l=_,X>=0)f=H,R=U,w=q,d=G,u=O,e=L,a=F,WJ=N;else f=U,R=H,w=G,d=q,u=L,e=O,a=N,WJ=F;if(B===0)return null;let RJ=f/B,r=R/B,XJ=1/B,OJ=w-RJ*v,jJ=d-r*v,$J=u-RJ*T,NJ=e-r*T,CJ=a-RJ*l,uJ=WJ-r*l,lJ=CJ*NJ-uJ*$J,SJ=OJ*uJ-jJ*CJ,F0=$J*jJ-NJ*OJ;if(Z){if(lJ<0||SJ<0||F0<0)return null}else if((lJ<0||SJ<0||F0<0)&&(lJ>0||SJ>0||F0>0))return null;let Q0=lJ+SJ+F0;if(Q0===0)return null;let oJ=XJ*(lJ*v+SJ*T+F0*l);if(Q0>0?oJ<0:oJ>0)return null;return this.at(oJ/Q0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class b0 extends _8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var cW=new P0,o8=new pQ,UQ=new p6,nW=new x,qQ=new x,GQ=new x,EQ=new x,t$=new x,NQ=new x,sW=new x,FQ=new x;class UJ extends a0{constructor(J=new r0,Q=new b0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,W=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){NQ.set(0,0,0);for(let H=0,U=K.length;H<U;H++){let X=Y[H],q=K[H];if(X===0)continue;if(t$.fromBufferAttribute(q,J),W)NQ.addScaledVector(t$,X);else NQ.addScaledVector(t$.sub(Q),X)}Q.add(NQ)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(UQ.copy($.boundingSphere),UQ.applyMatrix4(K),o8.copy(J.ray).recast(J.near),UQ.containsPoint(o8.origin)===!1){if(o8.intersectSphere(UQ,nW)===null)return;if(o8.origin.distanceToSquared(nW)>(J.far-J.near)**2)return}if(cW.copy(K).invert(),o8.copy(J.ray).applyMatrix4(cW),$.boundingBox!==null){if(o8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,o8)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,Y=K.index,H=K.attributes.position,U=K.attributes.uv,X=K.attributes.uv1,q=K.attributes.normal,G=K.groups,E=K.drawRange;if(Y!==null)if(Array.isArray(W))for(let O=0,L=G.length;O<L;O++){let A=G[O],F=W[A.materialIndex],N=Math.max(A.start,E.start),_=Math.min(Y.count,Math.min(A.start+A.count,E.start+E.count));for(let k=N,I=_;k<I;k+=3){let P=Y.getX(k),f=Y.getX(k+1),R=Y.getX(k+2);if(Z=OQ(this,F,J,$,U,X,q,P,f,R),Z)Z.faceIndex=Math.floor(k/3),Z.face.materialIndex=A.materialIndex,Q.push(Z)}}else{let O=Math.max(0,E.start),L=Math.min(Y.count,E.start+E.count);for(let A=O,F=L;A<F;A+=3){let N=Y.getX(A),_=Y.getX(A+1),k=Y.getX(A+2);if(Z=OQ(this,W,J,$,U,X,q,N,_,k),Z)Z.faceIndex=Math.floor(A/3),Q.push(Z)}}else if(H!==void 0)if(Array.isArray(W))for(let O=0,L=G.length;O<L;O++){let A=G[O],F=W[A.materialIndex],N=Math.max(A.start,E.start),_=Math.min(H.count,Math.min(A.start+A.count,E.start+E.count));for(let k=N,I=_;k<I;k+=3){let P=k,f=k+1,R=k+2;if(Z=OQ(this,F,J,$,U,X,q,P,f,R),Z)Z.faceIndex=Math.floor(k/3),Z.face.materialIndex=A.materialIndex,Q.push(Z)}}else{let O=Math.max(0,E.start),L=Math.min(H.count,E.start+E.count);for(let A=O,F=L;A<F;A+=3){let N=A,_=A+1,k=A+2;if(Z=OQ(this,W,J,$,U,X,q,N,_,k),Z)Z.faceIndex=Math.floor(A/3),Q.push(Z)}}}}function Y5(J,Q,$,Z,K,W,Y,H){let U;if(Q.side===1)U=Z.intersectTriangle(Y,W,K,!0,H);else U=Z.intersectTriangle(K,W,Y,Q.side===0,H);if(U===null)return null;FQ.copy(H),FQ.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(FQ);if(X<$.near||X>$.far)return null;return{distance:X,point:FQ.clone(),object:J}}function OQ(J,Q,$,Z,K,W,Y,H,U,X){J.getVertexPosition(H,qQ),J.getVertexPosition(U,GQ),J.getVertexPosition(X,EQ);let q=Y5(J,Q,$,Z,qQ,GQ,EQ,sW);if(q){let G=new x;if(h9.getBarycoord(sW,qQ,GQ,EQ,G),K)q.uv=h9.getInterpolatedAttribute(K,H,U,X,G,new bJ);if(W)q.uv1=h9.getInterpolatedAttribute(W,H,U,X,G,new bJ);if(Y){if(q.normal=h9.getInterpolatedAttribute(Y,H,U,X,G,new x),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let E={a:H,b:U,c:X,normal:new x,materialIndex:0};h9.getNormal(qQ,GQ,EQ,E.normal),q.face=E,q.barycoord=G}return q}class YK extends H9{constructor(J=null,Q=1,$=1,Z,K,W,Y,H,U=1003,X=1003,q,G){super(null,W,Y,H,U,X,Z,K,q,G);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var a8=new p6,X5=new bJ(0.5,0.5),RQ=new x;class r8{constructor(J=new W8,Q=new W8,$=new W8,Z=new W8,K=new W8,W=new W8){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],Y=K[1],H=K[2],U=K[3],X=K[4],q=K[5],G=K[6],E=K[7],O=K[8],L=K[9],A=K[10],F=K[11],N=K[12],_=K[13],k=K[14],I=K[15];if(Z[0].setComponents(U-W,E-X,F-O,I-N).normalize(),Z[1].setComponents(U+W,E+X,F+O,I+N).normalize(),Z[2].setComponents(U+Y,E+q,F+L,I+_).normalize(),Z[3].setComponents(U-Y,E-q,F-L,I-_).normalize(),$)Z[4].setComponents(H,G,A,k).normalize(),Z[5].setComponents(U-H,E-G,F-A,I-k).normalize();else if(Z[4].setComponents(U-H,E-G,F-A,I-k).normalize(),Q===2000)Z[5].setComponents(U+H,E+G,F+A,I+k).normalize();else if(Q===2001)Z[5].setComponents(H,G,A,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();a8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();a8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(a8)}intersectsSprite(J){a8.center.set(0,0,0);let Q=X5.distanceTo(J.center);return a8.radius=0.7071067811865476+Q,a8.applyMatrix4(J.matrixWorld),this.intersectsSphere(a8)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(RQ.x=Z.normal.x>0?J.max.x:J.min.x,RQ.y=Z.normal.y>0?J.max.y:J.min.y,RQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(RQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var iW=new P0;class mQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(iW.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new r8;$[Z].setFromProjectionMatrix(iW,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new r8;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new mQ().copy(this)}}class D7 extends _8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tJ(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var oW=new P0,JZ=new pQ,VQ=new p6,LQ=new x;class uQ extends a0{constructor(J=new r0,Q=new D7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(VQ.copy($.boundingSphere),VQ.applyMatrix4(Z),VQ.radius+=K,J.ray.intersectsSphere(VQ)===!1)return;oW.copy(Z).invert(),JZ.copy(J.ray).applyMatrix4(oW);let Y=K/((this.scale.x+this.scale.y+this.scale.z)/3),H=Y*Y,U=$.index,q=$.attributes.position;if(U!==null){let G=Math.max(0,W.start),E=Math.min(U.count,W.start+W.count);for(let O=G,L=E;O<L;O++){let A=U.getX(O);LQ.fromBufferAttribute(q,A),aW(LQ,A,H,Z,J,Q,this)}}else{let G=Math.max(0,W.start),E=Math.min(q.count,W.start+W.count);for(let O=G,L=E;O<L;O++)LQ.fromBufferAttribute(q,O),aW(LQ,O,H,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}}function aW(J,Q,$,Z,K,W,Y){let H=JZ.distanceSqToPoint(J);if(H<$){let U=new x;JZ.closestPointToPoint(J,U),U.applyMatrix4(Z);let X=K.ray.origin.distanceTo(U);if(X<K.near||X>K.far)return;W.push({distance:X,distanceToRay:Math.sqrt(H),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class lQ extends H9{constructor(J=[],Q=301,$,Z,K,W,Y,H,U,X){super(J,Q,$,Z,K,W,Y,H,U,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class W6 extends H9{constructor(J,Q,$,Z,K,W,Y,H,U){super(J,Q,$,Z,K,W,Y,H,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class g8 extends H9{constructor(J,Q,$=1014,Z,K,W,Y=1003,H=1003,U,X=1026,q=1){if(X!==1026&&X!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:J,height:Q,depth:q};super(G,Z,K,W,Y,H,X,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new R7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class dQ extends g8{constructor(J,Q=1014,$=301,Z,K,W=1003,Y=1003,H,U=1026){let X={width:J,height:J,depth:1},q=[X,X,X,X,X,X];super(J,J,Q,$,Z,K,W,Y,H,U);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class cQ extends H9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class c0 extends r0{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let Y=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let H=[],U=[],X=[],q=[],G=0,E=0;O("z","y","x",-1,-1,$,Q,J,W,K,0),O("z","y","x",1,-1,$,Q,-J,W,K,1),O("x","z","y",1,1,J,$,Q,Z,W,2),O("x","z","y",1,-1,J,$,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,$,Z,K,4),O("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(H),this.setAttribute("position",new N0(U,3)),this.setAttribute("normal",new N0(X,3)),this.setAttribute("uv",new N0(q,2));function O(L,A,F,N,_,k,I,P,f,R,B){let w=k/f,d=I/R,v=k/2,u=I/2,e=P/2,T=f+1,a=R+1,WJ=0,l=0,RJ=new x;for(let r=0;r<a;r++){let XJ=r*d-u;for(let OJ=0;OJ<T;OJ++){let jJ=OJ*w-v;RJ[L]=jJ*N,RJ[A]=XJ*_,RJ[F]=e,U.push(RJ.x,RJ.y,RJ.z),RJ[L]=0,RJ[A]=0,RJ[F]=P>0?1:-1,X.push(RJ.x,RJ.y,RJ.z),q.push(OJ/f),q.push(1-r/R),WJ+=1}}for(let r=0;r<R;r++)for(let XJ=0;XJ<f;XJ++){let OJ=G+XJ+T*r,jJ=G+XJ+T*(r+1),$J=G+(XJ+1)+T*(r+1),NJ=G+(XJ+1)+T*r;H.push(OJ,jJ,NJ),H.push(jJ,$J,NJ),l+=6}Y.addGroup(E,l,B),E+=l,G+=WJ}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class z8 extends r0{constructor(J=1,Q=1,$=4,Z=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:K},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),K=Math.max(1,Math.floor(K));let W=[],Y=[],H=[],U=[],X=Q/2,q=Math.PI/2*J,G=Q,E=2*q+G,O=$*2+K,L=Z+1,A=new x,F=new x;for(let N=0;N<=O;N++){let _=0,k=0,I=0,P=0;if(N<=$){let B=N/$,w=B*Math.PI/2;k=-X-J*Math.cos(w),I=J*Math.sin(w),P=-J*Math.cos(w),_=B*q}else if(N<=$+K){let B=(N-$)/K;k=-X+B*Q,I=J,P=0,_=q+B*G}else{let B=(N-$-K)/$,w=B*Math.PI/2;k=X+J*Math.sin(w),I=J*Math.cos(w),P=J*Math.sin(w),_=q+G+B*q}let f=Math.max(0,Math.min(1,_/E)),R=0;if(N===0)R=0.5/Z;else if(N===O)R=-0.5/Z;for(let B=0;B<=Z;B++){let w=B/Z,d=w*Math.PI*2,v=Math.sin(d),u=Math.cos(d);F.x=-I*u,F.y=k,F.z=I*v,Y.push(F.x,F.y,F.z),A.set(-I*u,P,I*v),A.normalize(),H.push(A.x,A.y,A.z),U.push(w+R,f)}if(N>0){let B=(N-1)*L;for(let w=0;w<Z;w++){let d=B+w,v=B+w+1,u=N*L+w,e=N*L+w+1;W.push(d,v,u),W.push(v,e,u)}}}this.setIndex(W),this.setAttribute("position",new N0(Y,3)),this.setAttribute("normal",new N0(H,3)),this.setAttribute("uv",new N0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z8(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class m6 extends r0{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],Y=[],H=[],U=new x,X=new bJ;W.push(0,0,0),Y.push(0,0,1),H.push(0.5,0.5);for(let q=0,G=3;q<=Q;q++,G+=3){let E=$+q/Q*Z;U.x=J*Math.cos(E),U.y=J*Math.sin(E),W.push(U.x,U.y,U.z),Y.push(0,0,1),X.x=(W[G]/J+1)/2,X.y=(W[G+1]/J+1)/2,H.push(X.x,X.y)}for(let q=1;q<=Q;q++)K.push(q,q+1,0);this.setIndex(K),this.setAttribute("position",new N0(W,3)),this.setAttribute("normal",new N0(Y,3)),this.setAttribute("uv",new N0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class T0 extends r0{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,Y=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:Y,thetaLength:H};let U=this;Z=Math.floor(Z),K=Math.floor(K);let X=[],q=[],G=[],E=[],O=0,L=[],A=$/2,F=0;if(N(),W===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(X),this.setAttribute("position",new N0(q,3)),this.setAttribute("normal",new N0(G,3)),this.setAttribute("uv",new N0(E,2));function N(){let k=new x,I=new x,P=0,f=(Q-J)/$;for(let R=0;R<=K;R++){let B=[],w=R/K,d=w*(Q-J)+J;for(let v=0;v<=Z;v++){let u=v/Z,e=u*H+Y,T=Math.sin(e),a=Math.cos(e);I.x=d*T,I.y=-w*$+A,I.z=d*a,q.push(I.x,I.y,I.z),k.set(T,f,a).normalize(),G.push(k.x,k.y,k.z),E.push(u,1-w),B.push(O++)}L.push(B)}for(let R=0;R<Z;R++)for(let B=0;B<K;B++){let w=L[B][R],d=L[B+1][R],v=L[B+1][R+1],u=L[B][R+1];if(J>0||B!==0)X.push(w,d,u),P+=3;if(Q>0||B!==K-1)X.push(d,v,u),P+=3}U.addGroup(F,P,0),F+=P}function _(k){let I=O,P=new bJ,f=new x,R=0,B=k===!0?J:Q,w=k===!0?1:-1;for(let v=1;v<=Z;v++)q.push(0,A*w,0),G.push(0,w,0),E.push(0.5,0.5),O++;let d=O;for(let v=0;v<=Z;v++){let e=v/Z*H+Y,T=Math.cos(e),a=Math.sin(e);f.x=B*a,f.y=A*w,f.z=B*T,q.push(f.x,f.y,f.z),G.push(0,w,0),P.x=T*0.5+0.5,P.y=a*0.5*w+0.5,E.push(P.x,P.y),O++}for(let v=0;v<Z;v++){let u=I+v,e=d+v;if(k===!0)X.push(e,e+1,u);else X.push(e+1,e,u);R+=3}U.addGroup(F,R,k===!0?1:2),F+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class b9 extends T0{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,Y=Math.PI*2){super(0,J,Q,$,Z,K,W,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:Y}}static fromJSON(J){return new b9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class nQ extends r0{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(Y(Z),U($),X(),this.setAttribute("position",new N0(K,3)),this.setAttribute("normal",new N0(K.slice(),3)),this.setAttribute("uv",new N0(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function Y(N){let _=new x,k=new x,I=new x;for(let P=0;P<Q.length;P+=3)E(Q[P+0],_),E(Q[P+1],k),E(Q[P+2],I),H(_,k,I,N)}function H(N,_,k,I){let P=I+1,f=[];for(let R=0;R<=P;R++){f[R]=[];let B=N.clone().lerp(k,R/P),w=_.clone().lerp(k,R/P),d=P-R;for(let v=0;v<=d;v++)if(v===0&&R===P)f[R][v]=B;else f[R][v]=B.clone().lerp(w,v/d)}for(let R=0;R<P;R++)for(let B=0;B<2*(P-R)-1;B++){let w=Math.floor(B/2);if(B%2===0)G(f[R][w+1]),G(f[R+1][w]),G(f[R][w]);else G(f[R][w+1]),G(f[R+1][w+1]),G(f[R+1][w])}}function U(N){let _=new x;for(let k=0;k<K.length;k+=3)_.x=K[k+0],_.y=K[k+1],_.z=K[k+2],_.normalize().multiplyScalar(N),K[k+0]=_.x,K[k+1]=_.y,K[k+2]=_.z}function X(){let N=new x;for(let _=0;_<K.length;_+=3){N.x=K[_+0],N.y=K[_+1],N.z=K[_+2];let k=A(N)/2/Math.PI+0.5,I=F(N)/Math.PI+0.5;W.push(k,1-I)}O(),q()}function q(){for(let N=0;N<W.length;N+=6){let _=W[N+0],k=W[N+2],I=W[N+4],P=Math.max(_,k,I),f=Math.min(_,k,I);if(P>0.9&&f<0.1){if(_<0.2)W[N+0]+=1;if(k<0.2)W[N+2]+=1;if(I<0.2)W[N+4]+=1}}}function G(N){K.push(N.x,N.y,N.z)}function E(N,_){let k=N*3;_.x=J[k+0],_.y=J[k+1],_.z=J[k+2]}function O(){let N=new x,_=new x,k=new x,I=new x,P=new bJ,f=new bJ,R=new bJ;for(let B=0,w=0;B<K.length;B+=9,w+=6){N.set(K[B+0],K[B+1],K[B+2]),_.set(K[B+3],K[B+4],K[B+5]),k.set(K[B+6],K[B+7],K[B+8]),P.set(W[w+0],W[w+1]),f.set(W[w+2],W[w+3]),R.set(W[w+4],W[w+5]),I.copy(N).add(_).add(k).divideScalar(3);let d=A(I);L(P,w+0,N,d),L(f,w+2,_,d),L(R,w+4,k,d)}}function L(N,_,k,I){if(I<0&&N.x===1)W[_]=N.x-1;if(k.x===0&&k.z===0)W[_]=I/2/Math.PI+0.5}function A(N){return Math.atan2(N.z,-N.x)}function F(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new nQ(J.vertices,J.indices,J.radius,J.detail)}}class B7 extends r0{constructor(J=[new bJ(0,-0.5),new bJ(0.5,0),new bJ(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=G0(Z,0,Math.PI*2);let K=[],W=[],Y=[],H=[],U=[],X=1/Q,q=new x,G=new bJ,E=new x,O=new x,L=new x,A=0,F=0;for(let N=0;N<=J.length-1;N++)switch(N){case 0:A=J[N+1].x-J[N].x,F=J[N+1].y-J[N].y,E.x=F*1,E.y=-A,E.z=F*0,L.copy(E),E.normalize(),H.push(E.x,E.y,E.z);break;case J.length-1:L.normalize(),H.push(L.x,L.y,L.z);break;default:A=J[N+1].x-J[N].x,F=J[N+1].y-J[N].y,E.x=F*1,E.y=-A,E.z=F*0,O.copy(E),E.x+=L.x,E.y+=L.y,E.z+=L.z,E.normalize(),H.push(E.x,E.y,E.z),L.copy(O)}for(let N=0;N<=Q;N++){let _=$+N*X*Z,k=Math.sin(_),I=Math.cos(_);for(let P=0;P<=J.length-1;P++){q.x=J[P].x*k,q.y=J[P].y,q.z=J[P].x*I,W.push(q.x,q.y,q.z),G.x=N/Q,G.y=P/(J.length-1),Y.push(G.x,G.y);let f=H[3*P+0]*k,R=H[3*P+1],B=H[3*P+0]*I;U.push(f,R,B)}}for(let N=0;N<Q;N++)for(let _=0;_<J.length-1;_++){let k=_+N*J.length,I=k,P=k+J.length,f=k+J.length+1,R=k+1;K.push(I,P,R),K.push(f,R,P)}this.setIndex(K),this.setAttribute("position",new N0(W,3)),this.setAttribute("uv",new N0(Y,2)),this.setAttribute("normal",new N0(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B7(J.points,J.segments,J.phiStart,J.phiLength)}}class u6 extends nQ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new u6(J.radius,J.detail)}}class k8 extends r0{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,Y=Math.floor($),H=Math.floor(Z),U=Y+1,X=H+1,q=J/Y,G=Q/H,E=[],O=[],L=[],A=[];for(let F=0;F<X;F++){let N=F*G-W;for(let _=0;_<U;_++){let k=_*q-K;O.push(k,-N,0),L.push(0,0,1),A.push(_/Y),A.push(1-F/H)}}for(let F=0;F<H;F++)for(let N=0;N<Y;N++){let _=N+U*F,k=N+U*(F+1),I=N+1+U*(F+1),P=N+1+U*F;E.push(_,k,P),E.push(k,I,P)}this.setIndex(E),this.setAttribute("position",new N0(O,3)),this.setAttribute("normal",new N0(L,3)),this.setAttribute("uv",new N0(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k8(J.width,J.height,J.widthSegments,J.heightSegments)}}class Y6 extends r0{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let Y=[],H=[],U=[],X=[],q=J,G=(Q-J)/Z,E=new x,O=new bJ;for(let L=0;L<=Z;L++){for(let A=0;A<=$;A++){let F=K+A/$*W;E.x=q*Math.cos(F),E.y=q*Math.sin(F),H.push(E.x,E.y,E.z),U.push(0,0,1),O.x=(E.x/Q+1)/2,O.y=(E.y/Q+1)/2,X.push(O.x,O.y)}q+=G}for(let L=0;L<Z;L++){let A=L*($+1);for(let F=0;F<$;F++){let N=F+A,_=N,k=N+$+1,I=N+$+2,P=N+1;Y.push(_,k,P),Y.push(k,I,P)}}this.setIndex(Y),this.setAttribute("position",new N0(H,3)),this.setAttribute("normal",new N0(U,3)),this.setAttribute("uv",new N0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Y6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class C0 extends r0{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let H=Math.min(W+Y,Math.PI),U=0,X=[],q=new x,G=new x,E=[],O=[],L=[],A=[];for(let F=0;F<=$;F++){let N=[],_=F/$,k=W+_*Y,I=J*Math.cos(k),P=Math.sqrt(J*J-I*I),f=0;if(F===0&&W===0)f=0.5/Q;else if(F===$&&H===Math.PI)f=-0.5/Q;for(let R=0;R<=Q;R++){let B=R/Q,w=Z+B*K;q.x=-P*Math.cos(w),q.y=I,q.z=P*Math.sin(w),O.push(q.x,q.y,q.z),G.copy(q).normalize(),L.push(G.x,G.y,G.z),A.push(B+f,1-_),N.push(U++)}X.push(N)}for(let F=0;F<$;F++)for(let N=0;N<Q;N++){let _=X[F][N+1],k=X[F][N],I=X[F+1][N],P=X[F+1][N+1];if(F!==0||W>0)E.push(_,k,P);if(F!==$-1||H<Math.PI)E.push(k,I,P)}this.setIndex(E),this.setAttribute("position",new N0(O,3)),this.setAttribute("normal",new N0(L,3)),this.setAttribute("uv",new N0(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class O9 extends r0{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:Y},$=Math.floor($),Z=Math.floor(Z);let H=[],U=[],X=[],q=[],G=new x,E=new x,O=new x;for(let L=0;L<=$;L++){let A=W+L/$*Y;for(let F=0;F<=Z;F++){let N=F/Z*K;E.x=(J+Q*Math.cos(A))*Math.cos(N),E.y=(J+Q*Math.cos(A))*Math.sin(N),E.z=Q*Math.sin(A),U.push(E.x,E.y,E.z),G.x=J*Math.cos(N),G.y=J*Math.sin(N),O.subVectors(E,G).normalize(),X.push(O.x,O.y,O.z),q.push(F/Z),q.push(L/$)}}for(let L=1;L<=$;L++)for(let A=1;A<=Z;A++){let F=(Z+1)*L+A-1,N=(Z+1)*(L-1)+A-1,_=(Z+1)*(L-1)+A,k=(Z+1)*L+A;H.push(F,N,k),H.push(N,_,k)}this.setIndex(H),this.setAttribute("position",new N0(U,3)),this.setAttribute("normal",new N0(X,3)),this.setAttribute("uv",new N0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function X6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(rW(K))if(K.isRenderTargetTexture)nJ("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(rW(K[0])){let W=[];for(let Y=0,H=K.length;Y<H;Y++)W[Y]=K[Y].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function R9(J){let Q={};for(let $=0;$<J.length;$++){let Z=X6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function rW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function H5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function XK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return q0.workingColorSpace}var HX={clone:X6,merge:R9},U5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class C8 extends _8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U5,this.fragmentShader=q5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=X6(J.uniforms),this.uniformsGroups=H5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new tJ().setHex(Z.value);break;case"v2":this.uniforms[$].value=new bJ().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new x().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new x0().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new rJ().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new P0().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class HK extends C8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class J0 extends _8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tJ(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bJ(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class UK extends _8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class qK extends _8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function S6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function MQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class H6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let H=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let Y=$+W>>>1;if(J<Q[Y])W=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class GK extends H6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,Y=Z[K],H=Z[W];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,H=2*$-Q;break;case 2402:W=1,H=$+Z[1]-Z[0];break;default:W=J-1,H=Q}let U=($-Q)*0.5,X=this.valueSize;this._weightPrev=U/(Q-Y),this._weightNext=U/(H-$),this._offsetPrev=K*X,this._offsetNext=W*X}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=this._offsetPrev,q=this._offsetNext,G=this._weightPrev,E=this._weightNext,O=($-Q)/(Z-Q),L=O*O,A=L*O,F=-G*A+2*G*L-G*O,N=(1+G)*A+(-1.5-2*G)*L+(-0.5+G)*O+1,_=(-1-E)*A+(1.5+E)*L+0.5*O,k=E*A-E*L;for(let I=0;I!==Y;++I)K[I]=F*W[X+I]+N*W[U+I]+_*W[H+I]+k*W[q+I];return K}}class EK extends H6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=($-Q)/(Z-Q),q=1-X;for(let G=0;G!==Y;++G)K[G]=W[U+G]*q+W[H+G]*X;return K}}class NK extends H6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class FK extends H6{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=this.inTangents,q=this.outTangents;if(!X||!q){let O=($-Q)/(Z-Q),L=1-O;for(let A=0;A!==Y;++A)K[A]=W[U+A]*L+W[H+A]*O;return K}let G=Y*2,E=J-1;for(let O=0;O!==Y;++O){let L=W[U+O],A=W[H+O],F=E*G+O*2,N=q[F],_=q[F+1],k=J*G+O*2,I=X[k],P=X[k+1],f=E5($,Q,N,I,Z);K[O]=UX(f,L,_,P,A)}return K}}function UX(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function G5(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function E5(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let Y=0;Y<8;Y++){let H=UX(W,Q,$,Z,K)-J;if(Math.abs(H)<0.0000000001)break;let U=G5(W,Q,$,Z,K);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-H/U))}return W}class d9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=S6(Q,this.TimeBufferType),this.values=S6($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:S6(J.times,Array),values:S6(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(MQ(J.settings))$.settings={inTangents:S6(J.settings.inTangents,Array),outTangents:S6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new NK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new EK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new GK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new FK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return nJ("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(MQ(this.settings))tW(this.settings.inTangents,J),tW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(MQ(this.settings))eW(this.settings.inTangents,J),eW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let Y=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*Y,W*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)iJ("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)iJ("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let Y=0;Y!==K;Y++){let H=$[Y];if(typeof H==="number"&&isNaN(H)){iJ("KeyframeTrack: Time is not a valid number.",this,Y,H),J=!1;break}if(W!==null&&W>H){iJ("KeyframeTrack: Out of order keys.",this,Y,H,W),J=!1;break}W=H}if(Z!==void 0){if(uH(Z))for(let Y=0,H=Z.length;Y!==H;++Y){let U=Z[Y];if(isNaN(U)){iJ("KeyframeTrack: Value is not a valid number.",this,Y,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let Y=1;Y<K;++Y){let H=!1,U=J[Y],X=J[Y+1];if(U!==X&&(Y!==1||U!==J[0]))if(!Z){let q=Y*$,G=q-$,E=q+$;for(let O=0;O!==$;++O){let L=Q[q+O];if(L!==Q[G+O]||L!==Q[E+O]){H=!0;break}}}else H=!0;if(H){if(Y!==W){J[W]=J[Y];let q=Y*$,G=W*$;for(let E=0;E!==$;++E)Q[G+E]=Q[q+E]}++W}}if(K>0){J[W]=J[K];for(let Y=K*$,H=W*$,U=0;U!==$;++U)Q[H+U]=Q[Y+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,MQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function tW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function eW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}d9.prototype.ValueTypeName="";d9.prototype.TimeBufferType=Float32Array;d9.prototype.ValueBufferType=Float32Array;d9.prototype.DefaultInterpolation=2301;class U6 extends d9{constructor(J,Q,$){super(J,Q,$)}}U6.prototype.ValueTypeName="bool";U6.prototype.ValueBufferType=Array;U6.prototype.DefaultInterpolation=2300;U6.prototype.InterpolantFactoryMethodLinear=void 0;U6.prototype.InterpolantFactoryMethodSmooth=void 0;class OK extends d9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}OK.prototype.ValueTypeName="color";class RK extends d9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}RK.prototype.ValueTypeName="number";class VK extends H6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=($-Q)/(Z-Q),U=J*Y;for(let X=U+Y;U!==X;U+=4)I8.slerpFlat(K,0,W,U-Y,W,U,H);return K}}class sQ extends d9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new VK(this.times,this.values,this.getValueSize(),J)}}sQ.prototype.ValueTypeName="quaternion";sQ.prototype.InterpolantFactoryMethodSmooth=void 0;class q6 extends d9{constructor(J,Q,$){super(J,Q,$)}}q6.prototype.ValueTypeName="string";q6.prototype.ValueBufferType=Array;q6.prototype.DefaultInterpolation=2300;q6.prototype.InterpolantFactoryMethodLinear=void 0;q6.prototype.InterpolantFactoryMethodSmooth=void 0;class LK extends d9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}LK.prototype.ValueTypeName="vector";class MK{constructor(J,Q,$){let Z=this,K=!1,W=0,Y=0,H=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(X){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(X,W,Y)}K=!0},this.itemEnd=function(X){if(W++,Z.onProgress!==void 0)Z.onProgress(X,W,Y);if(W===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(X){if(Z.onError!==void 0)Z.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),H)return H(X);return X},this.setURLModifier=function(X){return H=X,this},this.addHandler=function(X,q){return U.push(X,q),this},this.removeHandler=function(X){let q=U.indexOf(X);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(X){for(let q=0,G=U.length;q<G;q+=2){let E=U[q],O=U[q+1];if(E.global)E.lastIndex=0;if(E.test(X))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var qX=new MK;class DK{constructor(J){if(this.manager=J!==void 0?J:qX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}DK.DEFAULT_MATERIAL_NAME="__DEFAULT";class A7 extends a0{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new tJ(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class iQ extends A7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(a0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tJ(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var e$=new P0,JY=new x,QY=new x;class oQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bJ(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new P0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new r8,this._frameExtents=new bJ(1,1),this._viewportCount=1,this._viewports=[new x0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;JY.setFromMatrixPosition(J.matrixWorld),Q.position.copy(JY),QY.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(QY),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){e$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(e$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,Y=Z?Z.w/K.y:1,H=Z?Z.x/K.x:0,U=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(e$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var DQ=new x,BQ=new I8,K8=new x;class aQ extends a0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new P0,this.projectionMatrix=new P0,this.projectionMatrixInverse=new P0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(DQ,BQ,K8),K8.x===1&&K8.y===1&&K8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(DQ,BQ,K8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(DQ,BQ,K8),K8.x===1&&K8.y===1&&K8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(DQ,BQ,K8.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var v8=new x,$Y=new bJ,ZY=new bJ;class z9 extends aQ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=AQ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(j$*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return AQ*2*Math.atan(Math.tan(j$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){v8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(v8.x,v8.y).multiplyScalar(-J/v8.z),v8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(v8.x,v8.y).multiplyScalar(-J/v8.z)}getViewSize(J,Q){return this.getViewBounds(J,$Y,ZY),Q.subVectors(ZY,$Y)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(j$*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:U}=W;K+=W.offsetX*Z/H,Q-=W.offsetY*$/U,Z*=W.width/H,$*=W.height/U}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class GX extends oQ{constructor(){super(new z9(90,1,0.5,500));this.isPointLightShadow=!0}}class P8 extends A7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new GX}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class rQ extends aQ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,Y=Z+Q,H=Z-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,W=K+U*this.view.width,Y-=X*this.view.offsetY,H=Y-X*this.view.height}this.projectionMatrix.makeOrthographic(K,W,Y,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class EX extends oQ{constructor(){super(new rQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class tQ extends A7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(a0.DEFAULT_UP),this.updateMatrix(),this.target=new a0,this.shadow=new EX}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var j6=-90,w6=1;class I7 extends a0{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new z9(j6,w6,J,Q);Z.layers=this.layers,this.add(Z);let K=new z9(j6,w6,J,Q);K.layers=this.layers,this.add(K);let W=new z9(j6,w6,J,Q);W.layers=this.layers,this.add(W);let Y=new z9(j6,w6,J,Q);Y.layers=this.layers,this.add(Y);let H=new z9(j6,w6,J,Q);H.layers=this.layers,this.add(H);let U=new z9(j6,w6,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,Y,H]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,Y,H,U,X]=this.children,q=J.getRenderTarget(),G=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let L=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let A=!1;if(J.isWebGLRenderer===!0)A=J.state.buffers.depth.getReversed();else A=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,3,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,4,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=L,J.setRenderTarget($,5,Z),A&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(q,G,E),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class BK extends z9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var AK="\\[\\]\\.:\\/",N5=new RegExp("["+AK+"]","g"),IK="[^"+AK+"]",F5="[^"+AK.replace("\\.","")+"]",O5=/((?:WC+[\/:])*)/.source.replace("WC",IK),R5=/(WCOD+)?/.source.replace("WCOD",F5),V5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",IK),L5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",IK),M5=new RegExp("^"+O5+R5+V5+L5+"$"),D5=["material","materials","bones","map"];class NX{constructor(J,Q,$){let Z=$||B0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class B0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||B0.parseTrackName(Q),this.node=B0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new B0(J,Q,$);else return new B0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(N5,"")}static parseTrackName(J){let Q=M5.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(D5.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let Y=K[W];if(Y.name===Q||Y.uuid===Q)return Y;let H=$(Y.children);if(H)return H}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=B0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){nJ("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){iJ("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){iJ("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){iJ("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===U){U=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){iJ("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){iJ("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){iJ("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){iJ("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[Z];if(W===void 0){let U=Q.nodeName;iJ("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){iJ("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){iJ("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}H=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))H=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}B0.Composite=NX;B0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};B0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};B0.prototype.GetterByBindingType=[B0.prototype._getValue_direct,B0.prototype._getValue_array,B0.prototype._getValue_arrayElement,B0.prototype._getValue_toArray];B0.prototype.SetterByBindingTypeAndVersioning=[[B0.prototype._setValue_direct,B0.prototype._setValue_direct_setNeedsUpdate,B0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_array,B0.prototype._setValue_array_setNeedsUpdate,B0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_arrayElement,B0.prototype._setValue_arrayElement_setNeedsUpdate,B0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_fromArray,B0.prototype._setValue_fromArray_setNeedsUpdate,B0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VN=new Float32Array(1);class FX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function _K(J,Q,$,Z){let K=B5(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function B5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window!=="undefined")if(window.__THREE__)nJ("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function hX(){let J=null,Q=!1,$=null,Z=null;function K(W,Y){Z=J.requestAnimationFrame(K),$(W,Y)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function A5(J){let Q=new WeakMap;function $(H,U){let{array:X,usage:q}=H,G=X.byteLength,E=J.createBuffer();J.bindBuffer(U,E),J.bufferData(U,X,q),H.onUploadCallback();let O;if(X instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array!=="undefined"&&X instanceof Float16Array)O=J.HALF_FLOAT;else if(X instanceof Uint16Array)if(H.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)O=J.SHORT;else if(X instanceof Uint32Array)O=J.UNSIGNED_INT;else if(X instanceof Int32Array)O=J.INT;else if(X instanceof Int8Array)O=J.BYTE;else if(X instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:E,type:O,bytesPerElement:X.BYTES_PER_ELEMENT,version:H.version,size:G}}function Z(H,U,X){let{array:q,updateRanges:G}=U;if(J.bindBuffer(X,H),G.length===0)J.bufferSubData(X,0,q);else{G.sort((O,L)=>O.start-L.start);let E=0;for(let O=1;O<G.length;O++){let L=G[E],A=G[O];if(A.start<=L.start+L.count+1)L.count=Math.max(L.count,A.start+A.count-L.start);else++E,G[E]=A}G.length=E+1;for(let O=0,L=G.length;O<L;O++){let A=G[O];J.bufferSubData(X,A.start*q.BYTES_PER_ELEMENT,q,A.start,A.count)}U.clearUpdateRanges()}U.onUploadCallback()}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function Y(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let q=Q.get(H);if(!q||q.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let X=Q.get(H);if(X===void 0)Q.set(H,$(H,U));else if(X.version<H.version){if(X.size!==H.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(X.buffer,H,U),X.version=H.version}}return{get:K,remove:W,update:Y}}var I5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_5=`#ifdef USE_ALPHAHASH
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
#endif`,z5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T5=`#ifdef USE_AOMAP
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
#endif`,S5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j5=`#ifdef USE_BATCHING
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
#endif`,w5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h5=`#ifdef USE_IRIDESCENCE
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
#endif`,x5=`#ifdef USE_BUMPMAP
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
#endif`,b5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n5=`#define PI 3.141592653589793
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
} // validated`,s5=`vec3 transformedNormal = objectNormal;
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
#endif`,i5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t5="gl_FragColor = linearToOutputTexel( gl_FragColor );",e5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JU=`#ifdef USE_ENVMAP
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
#endif`,QU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$U=`#ifdef USE_ENVMAP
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
#endif`,ZU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KU=`#ifdef USE_ENVMAP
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
#endif`,WU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UU=`#ifdef USE_GRADIENTMAP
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
}`,qU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,FU=`#ifdef USE_ENVMAP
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
#endif`,OU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MU=`PhysicalMaterial material;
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
#endif`,DU=`uniform sampler2D dfgLUT;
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
}`,BU=`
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
#endif`,AU=`#if defined( RE_IndirectDiffuse )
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
#endif`,IU=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_U=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wU=`#if defined( USE_POINTS_UV )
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
#endif`,fU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hU=`#if defined( USE_MORPHCOLORS )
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
#endif`,xU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bU=`#ifdef USE_MORPHTARGETS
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
#endif`,gU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cU=`#ifdef USE_NORMALMAP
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
#endif`,nU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jq=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qq=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$q=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zq=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kq=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wq=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yq=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xq=`float getShadowMask() {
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
}`,Hq=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uq=`#ifdef USE_SKINNING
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
#endif`,qq=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gq=`#ifdef USE_SKINNING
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
#endif`,Eq=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nq=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fq=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oq=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rq=`#ifdef USE_TRANSMISSION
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
#endif`,Vq=`#ifdef USE_TRANSMISSION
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
#endif`,Lq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Aq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iq=`uniform sampler2D t2D;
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
}`,_q=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zq=`uniform float backgroundBlurriness;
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
}`,kq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pq=`#include <common>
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
}`,Tq=`#if DEPTH_PACKING == 3200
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
}`,Sq=`#define DISTANCE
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
}`,jq=`#define DISTANCE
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
}`,wq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vq=`uniform float scale;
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
}`,yq=`uniform vec3 diffuse;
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
}`,hq=`#include <common>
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
}`,xq=`uniform vec3 diffuse;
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
}`,bq=`#define LAMBERT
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
}`,gq=`#define LAMBERT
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
}`,pq=`#define MATCAP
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
}`,mq=`#define MATCAP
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
}`,uq=`#define NORMAL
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
}`,lq=`#define NORMAL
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
}`,dq=`#define PHONG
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
}`,cq=`#define PHONG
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
}`,nq=`#define STANDARD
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
}`,sq=`#define STANDARD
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
}`,iq=`#define TOON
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
}`,oq=`#define TOON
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
}`,aq=`uniform float size;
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
}`,rq=`uniform vec3 diffuse;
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
}`,tq=`#include <common>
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
}`,eq=`uniform vec3 color;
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
}`,JG=`uniform float rotation;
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
}`,QG=`uniform vec3 diffuse;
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
}`,Z0={alphahash_fragment:I5,alphahash_pars_fragment:_5,alphamap_fragment:z5,alphamap_pars_fragment:k5,alphatest_fragment:C5,alphatest_pars_fragment:P5,aomap_fragment:T5,aomap_pars_fragment:S5,batching_pars_vertex:j5,batching_vertex:w5,begin_vertex:f5,beginnormal_vertex:v5,bsdfs:y5,iridescence_fragment:h5,bumpmap_pars_fragment:x5,clipping_planes_fragment:b5,clipping_planes_pars_fragment:g5,clipping_planes_pars_vertex:p5,clipping_planes_vertex:m5,color_fragment:u5,color_pars_fragment:l5,color_pars_vertex:d5,color_vertex:c5,common:n5,defaultnormal_vertex:s5,displacementmap_pars_vertex:i5,displacementmap_vertex:o5,emissivemap_fragment:a5,emissivemap_pars_fragment:r5,colorspace_fragment:t5,colorspace_pars_fragment:e5,envmap_fragment:JU,envmap_common_pars_fragment:QU,envmap_pars_fragment:$U,envmap_pars_vertex:ZU,envmap_physical_pars_fragment:FU,envmap_vertex:KU,fog_vertex:WU,fog_pars_vertex:YU,fog_fragment:XU,fog_pars_fragment:HU,gradientmap_pars_fragment:UU,lightmap_pars_fragment:qU,lights_lambert_fragment:GU,lights_lambert_pars_fragment:EU,lights_pars_begin:NU,lights_toon_fragment:OU,lights_toon_pars_fragment:RU,lights_phong_fragment:VU,lights_phong_pars_fragment:LU,lights_physical_fragment:MU,lights_physical_pars_fragment:DU,lights_fragment_begin:BU,lights_fragment_maps:AU,lights_fragment_end:IU,lightprobes_pars_fragment:_U,logdepthbuf_fragment:zU,logdepthbuf_pars_fragment:kU,logdepthbuf_pars_vertex:CU,logdepthbuf_vertex:PU,map_fragment:TU,map_pars_fragment:SU,map_particle_fragment:jU,map_particle_pars_fragment:wU,metalnessmap_fragment:fU,metalnessmap_pars_fragment:vU,morphinstance_vertex:yU,morphcolor_vertex:hU,morphnormal_vertex:xU,morphtarget_pars_vertex:bU,morphtarget_vertex:gU,normal_fragment_begin:pU,normal_fragment_maps:mU,normal_pars_fragment:uU,normal_pars_vertex:lU,normal_vertex:dU,normalmap_pars_fragment:cU,clearcoat_normal_fragment_begin:nU,clearcoat_normal_fragment_maps:sU,clearcoat_pars_fragment:iU,iridescence_pars_fragment:oU,opaque_fragment:aU,packing:rU,premultiplied_alpha_fragment:tU,project_vertex:eU,dithering_fragment:Jq,dithering_pars_fragment:Qq,roughnessmap_fragment:$q,roughnessmap_pars_fragment:Zq,shadowmap_pars_fragment:Kq,shadowmap_pars_vertex:Wq,shadowmap_vertex:Yq,shadowmask_pars_fragment:Xq,skinbase_vertex:Hq,skinning_pars_vertex:Uq,skinning_vertex:qq,skinnormal_vertex:Gq,specularmap_fragment:Eq,specularmap_pars_fragment:Nq,tonemapping_fragment:Fq,tonemapping_pars_fragment:Oq,transmission_fragment:Rq,transmission_pars_fragment:Vq,uv_pars_fragment:Lq,uv_pars_vertex:Mq,uv_vertex:Dq,worldpos_vertex:Bq,background_vert:Aq,background_frag:Iq,backgroundCube_vert:_q,backgroundCube_frag:zq,cube_vert:kq,cube_frag:Cq,depth_vert:Pq,depth_frag:Tq,distance_vert:Sq,distance_frag:jq,equirect_vert:wq,equirect_frag:fq,linedashed_vert:vq,linedashed_frag:yq,meshbasic_vert:hq,meshbasic_frag:xq,meshlambert_vert:bq,meshlambert_frag:gq,meshmatcap_vert:pq,meshmatcap_frag:mq,meshnormal_vert:uq,meshnormal_frag:lq,meshphong_vert:dq,meshphong_frag:cq,meshphysical_vert:nq,meshphysical_frag:sq,meshtoon_vert:iq,meshtoon_frag:oq,points_vert:aq,points_frag:rq,shadow_vert:tq,shadow_frag:eq,sprite_vert:JG,sprite_frag:QG},kJ={common:{diffuse:{value:new tJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rJ},alphaMap:{value:null},alphaMapTransform:{value:new rJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rJ}},envmap:{envMap:{value:null},envMapRotation:{value:new rJ},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rJ},normalScale:{value:new bJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new tJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rJ},alphaTest:{value:0},uvTransform:{value:new rJ}},sprite:{diffuse:{value:new tJ(16777215)},opacity:{value:1},center:{value:new bJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rJ},alphaMap:{value:null},alphaMapTransform:{value:new rJ},alphaTest:{value:0}}},U8={basic:{uniforms:R9([kJ.common,kJ.specularmap,kJ.envmap,kJ.aomap,kJ.lightmap,kJ.fog]),vertexShader:Z0.meshbasic_vert,fragmentShader:Z0.meshbasic_frag},lambert:{uniforms:R9([kJ.common,kJ.specularmap,kJ.envmap,kJ.aomap,kJ.lightmap,kJ.emissivemap,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,kJ.fog,kJ.lights,{emissive:{value:new tJ(0)},envMapIntensity:{value:1}}]),vertexShader:Z0.meshlambert_vert,fragmentShader:Z0.meshlambert_frag},phong:{uniforms:R9([kJ.common,kJ.specularmap,kJ.envmap,kJ.aomap,kJ.lightmap,kJ.emissivemap,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,kJ.fog,kJ.lights,{emissive:{value:new tJ(0)},specular:{value:new tJ(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z0.meshphong_vert,fragmentShader:Z0.meshphong_frag},standard:{uniforms:R9([kJ.common,kJ.envmap,kJ.aomap,kJ.lightmap,kJ.emissivemap,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,kJ.roughnessmap,kJ.metalnessmap,kJ.fog,kJ.lights,{emissive:{value:new tJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag},toon:{uniforms:R9([kJ.common,kJ.aomap,kJ.lightmap,kJ.emissivemap,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,kJ.gradientmap,kJ.fog,kJ.lights,{emissive:{value:new tJ(0)}}]),vertexShader:Z0.meshtoon_vert,fragmentShader:Z0.meshtoon_frag},matcap:{uniforms:R9([kJ.common,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,kJ.fog,{matcap:{value:null}}]),vertexShader:Z0.meshmatcap_vert,fragmentShader:Z0.meshmatcap_frag},points:{uniforms:R9([kJ.points,kJ.fog]),vertexShader:Z0.points_vert,fragmentShader:Z0.points_frag},dashed:{uniforms:R9([kJ.common,kJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z0.linedashed_vert,fragmentShader:Z0.linedashed_frag},depth:{uniforms:R9([kJ.common,kJ.displacementmap]),vertexShader:Z0.depth_vert,fragmentShader:Z0.depth_frag},normal:{uniforms:R9([kJ.common,kJ.bumpmap,kJ.normalmap,kJ.displacementmap,{opacity:{value:1}}]),vertexShader:Z0.meshnormal_vert,fragmentShader:Z0.meshnormal_frag},sprite:{uniforms:R9([kJ.sprite,kJ.fog]),vertexShader:Z0.sprite_vert,fragmentShader:Z0.sprite_frag},background:{uniforms:{uvTransform:{value:new rJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z0.background_vert,fragmentShader:Z0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rJ}},vertexShader:Z0.backgroundCube_vert,fragmentShader:Z0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z0.cube_vert,fragmentShader:Z0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z0.equirect_vert,fragmentShader:Z0.equirect_frag},distance:{uniforms:R9([kJ.common,kJ.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Z0.distance_vert,fragmentShader:Z0.distance_frag},shadow:{uniforms:R9([kJ.lights,kJ.fog,{color:{value:new tJ(0)},opacity:{value:1}}]),vertexShader:Z0.shadow_vert,fragmentShader:Z0.shadow_frag}};U8.physical={uniforms:R9([U8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rJ},clearcoatNormalScale:{value:new bJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rJ},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rJ},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rJ},sheen:{value:0},sheenColor:{value:new tJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rJ},transmissionSamplerSize:{value:new bJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rJ},attenuationDistance:{value:0},attenuationColor:{value:new tJ(0)},specularColor:{value:new tJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rJ},anisotropyVector:{value:new bJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rJ}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag};var eQ={r:0,b:0,g:0},$G=new P0,xX=new rJ;xX.set(-1,0,0,0,1,0,0,0,1);function ZG(J,Q,$,Z,K,W){let Y=new tJ(0),H=K===!0?0:1,U,X,q=null,G=0,E=null;function O(_){let k=_.isScene===!0?_.background:null;if(k&&k.isTexture){let I=_.backgroundBlurriness>0;k=Q.get(k,I)}return k}function L(_){let k=!1,I=O(_);if(I===null)F(Y,H);else if(I&&I.isColor)F(I,1),k=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function A(_,k){let I=O(k);if(I&&I.isCubeTexture){if(X===void 0)X=new UJ(new c0(1,1,1),new C8({name:"BackgroundCubeMaterial",uniforms:X6(U8.backgroundCube.uniforms),vertexShader:U8.backgroundCube.vertexShader,fragmentShader:U8.backgroundCube.fragmentShader,side:C9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(P,f,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(X.material.uniforms.envMap.value=I,X.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4($G.makeRotationFromEuler(k.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(xX);if(X.material.toneMapped=q0.getTransfer(I.colorSpace)!==k0,q!==I||G!==I.version||E!==J.toneMapping)X.material.needsUpdate=!0,q=I,G=I.version,E=J.toneMapping;X.layers.enableAll(),_.unshift(X,X.geometry,X.material,0,0,null)}else if(I&&I.isTexture){if(U===void 0)U=new UJ(new k8(2,2),new C8({name:"BackgroundMaterial",uniforms:X6(U8.background.uniforms),vertexShader:U8.background.vertexShader,fragmentShader:U8.background.fragmentShader,side:h6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=I,U.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,U.material.toneMapped=q0.getTransfer(I.colorSpace)!==k0,I.matrixAutoUpdate===!0)I.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(I.matrix),q!==I||G!==I.version||E!==J.toneMapping)U.material.needsUpdate=!0,q=I,G=I.version,E=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}}function F(_,k){_.getRGB(eQ,XK(J)),$.buffers.color.setClear(eQ.r,eQ.g,eQ.b,k,W)}function N(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return Y},setClearColor:function(_,k=1){Y.set(_),H=k,F(Y,H)},getClearAlpha:function(){return H},setClearAlpha:function(_){H=_,F(Y,H)},render:L,addToRenderList:A,dispose:N}}function KG(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=E(null),W=K,Y=!1;function H(v,u,e,T,a){let WJ=!1,l=G(v,T,e,u);if(W!==l)W=l,X(W.object);if(WJ=O(v,T,e,a),WJ)L(v,T,e,a);if(a!==null)Q.update(a,J.ELEMENT_ARRAY_BUFFER);if(WJ||Y){if(Y=!1,I(v,u,e,T),a!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(a).buffer)}}function U(){return J.createVertexArray()}function X(v){return J.bindVertexArray(v)}function q(v){return J.deleteVertexArray(v)}function G(v,u,e,T){let a=T.wireframe===!0,WJ=Z[u.id];if(WJ===void 0)WJ={},Z[u.id]=WJ;let l=v.isInstancedMesh===!0?v.id:0,RJ=WJ[l];if(RJ===void 0)RJ={},WJ[l]=RJ;let r=RJ[e.id];if(r===void 0)r={},RJ[e.id]=r;let XJ=r[a];if(XJ===void 0)XJ=E(U()),r[a]=XJ;return XJ}function E(v){let u=[],e=[],T=[];for(let a=0;a<$;a++)u[a]=0,e[a]=0,T[a]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:e,attributeDivisors:T,object:v,attributes:{},index:null}}function O(v,u,e,T){let a=W.attributes,WJ=u.attributes,l=0,RJ=e.getAttributes();for(let r in RJ)if(RJ[r].location>=0){let OJ=a[r],jJ=WJ[r];if(jJ===void 0){if(r==="instanceMatrix"&&v.instanceMatrix)jJ=v.instanceMatrix;if(r==="instanceColor"&&v.instanceColor)jJ=v.instanceColor}if(OJ===void 0)return!0;if(OJ.attribute!==jJ)return!0;if(jJ&&OJ.data!==jJ.data)return!0;l++}if(W.attributesNum!==l)return!0;if(W.index!==T)return!0;return!1}function L(v,u,e,T){let a={},WJ=u.attributes,l=0,RJ=e.getAttributes();for(let r in RJ)if(RJ[r].location>=0){let OJ=WJ[r];if(OJ===void 0){if(r==="instanceMatrix"&&v.instanceMatrix)OJ=v.instanceMatrix;if(r==="instanceColor"&&v.instanceColor)OJ=v.instanceColor}let jJ={};if(jJ.attribute=OJ,OJ&&OJ.data)jJ.data=OJ.data;a[r]=jJ,l++}W.attributes=a,W.attributesNum=l,W.index=T}function A(){let v=W.newAttributes;for(let u=0,e=v.length;u<e;u++)v[u]=0}function F(v){N(v,0)}function N(v,u){let{newAttributes:e,enabledAttributes:T,attributeDivisors:a}=W;if(e[v]=1,T[v]===0)J.enableVertexAttribArray(v),T[v]=1;if(a[v]!==u)J.vertexAttribDivisor(v,u),a[v]=u}function _(){let{newAttributes:v,enabledAttributes:u}=W;for(let e=0,T=u.length;e<T;e++)if(u[e]!==v[e])J.disableVertexAttribArray(e),u[e]=0}function k(v,u,e,T,a,WJ,l){if(l===!0)J.vertexAttribIPointer(v,u,e,a,WJ);else J.vertexAttribPointer(v,u,e,T,a,WJ)}function I(v,u,e,T){A();let a=T.attributes,WJ=e.getAttributes(),l=u.defaultAttributeValues;for(let RJ in WJ){let r=WJ[RJ];if(r.location>=0){let XJ=a[RJ];if(XJ===void 0){if(RJ==="instanceMatrix"&&v.instanceMatrix)XJ=v.instanceMatrix;if(RJ==="instanceColor"&&v.instanceColor)XJ=v.instanceColor}if(XJ!==void 0){let{normalized:OJ,itemSize:jJ}=XJ,$J=Q.get(XJ);if($J===void 0)continue;let{buffer:NJ,type:CJ,bytesPerElement:uJ}=$J,lJ=CJ===J.INT||CJ===J.UNSIGNED_INT||XJ.gpuType===EZ;if(XJ.isInterleavedBufferAttribute){let SJ=XJ.data,F0=SJ.isInterleavedBuffer===!0?SJ.stride:SJ.itemSize,Q0=XJ.offset;if(SJ.isInstancedInterleavedBuffer||SJ.isInstancedBufferAttribute){for(let oJ=0;oJ<r.locationSize;oJ++)N(r.location+oJ,SJ.meshPerAttribute);if(v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=SJ.meshPerAttribute*SJ.count}else for(let oJ=0;oJ<r.locationSize;oJ++)F(r.location+oJ);J.bindBuffer(J.ARRAY_BUFFER,NJ);for(let oJ=0;oJ<r.locationSize;oJ++)k(r.location+oJ,jJ/r.locationSize,CJ,OJ,F0*uJ,(Q0+jJ/r.locationSize*oJ)*uJ,lJ)}else{if(XJ.isInstancedBufferAttribute){for(let SJ=0;SJ<r.locationSize;SJ++)N(r.location+SJ,XJ.meshPerAttribute);if(v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=XJ.meshPerAttribute*XJ.count}else for(let SJ=0;SJ<r.locationSize;SJ++)F(r.location+SJ);J.bindBuffer(J.ARRAY_BUFFER,NJ);for(let SJ=0;SJ<r.locationSize;SJ++)k(r.location+SJ,jJ/r.locationSize,CJ,OJ,jJ*uJ,jJ/r.locationSize*SJ*uJ,lJ)}}else if(l!==void 0){let OJ=l[RJ];if(OJ!==void 0)switch(OJ.length){case 2:J.vertexAttrib2fv(r.location,OJ);break;case 3:J.vertexAttrib3fv(r.location,OJ);break;case 4:J.vertexAttrib4fv(r.location,OJ);break;default:J.vertexAttrib1fv(r.location,OJ)}}}}_()}function P(){w();for(let v in Z){let u=Z[v];for(let e in u){let T=u[e];for(let a in T){let WJ=T[a];for(let l in WJ)q(WJ[l].object),delete WJ[l];delete T[a]}}delete Z[v]}}function f(v){if(Z[v.id]===void 0)return;let u=Z[v.id];for(let e in u){let T=u[e];for(let a in T){let WJ=T[a];for(let l in WJ)q(WJ[l].object),delete WJ[l];delete T[a]}}delete Z[v.id]}function R(v){for(let u in Z){let e=Z[u];for(let T in e){let a=e[T];if(a[v.id]===void 0)continue;let WJ=a[v.id];for(let l in WJ)q(WJ[l].object),delete WJ[l];delete a[v.id]}}}function B(v){for(let u in Z){let e=Z[u],T=v.isInstancedMesh===!0?v.id:0,a=e[T];if(a===void 0)continue;for(let WJ in a){let l=a[WJ];for(let RJ in l)q(l[RJ].object),delete l[RJ];delete a[WJ]}if(delete e[T],Object.keys(e).length===0)delete Z[u]}}function w(){if(d(),Y=!0,W===K)return;W=K,X(W.object)}function d(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:H,reset:w,resetDefaultState:d,dispose:P,releaseStatesOfGeometry:f,releaseStatesOfObject:B,releaseStatesOfProgram:R,initAttributes:A,enableAttribute:F,disableUnusedAttributes:_}}function WG(J,Q,$){let Z;function K(U){Z=U}function W(U,X){J.drawArrays(Z,U,X),$.update(X,Z,1)}function Y(U,X,q){if(q===0)return;J.drawArraysInstanced(Z,U,X,q),$.update(X,Z,q)}function H(U,X,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,X,0,q);let E=0;for(let O=0;O<q;O++)E+=X[O];$.update(E,Z,1)}this.setMode=K,this.render=W,this.renderInstances=Y,this.renderMultiDraw=H}function YG(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(R){if(R!==B8&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(R){let B=R===X8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==r9&&R!==D8&&!B&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",q=U(X);if(q!==X)nJ("WebGLRenderer:",X,"not supported, using",q,"instead."),X=q;let G=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&G===!1;if($.reversedDepthBuffer===!0&&G===!1)nJ("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&G===!0)nJ("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),N=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),f=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:Y,textureTypeReadable:H,precision:X,logarithmicDepthBuffer:E,reversedDepthBuffer:G,maxTextures:O,maxVertexTextures:L,maxTextureSize:A,maxCubemapSize:F,maxAttributes:N,maxVertexUniforms:_,maxVaryings:k,maxFragmentUniforms:I,maxSamples:P,samples:f}}function XG(J){let Q=this,$=null,Z=0,K=!1,W=!1,Y=new W8,H=new rJ,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(G,E){let O=G.length!==0||E||Z!==0||K;return K=E,Z=G.length,O},this.beginShadows=function(){W=!0,q(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(G,E){$=q(G,E,0)},this.setState=function(G,E,O){let{clippingPlanes:L,clipIntersection:A,clipShadows:F}=G,N=J.get(G);if(!K||L===null||L.length===0||W&&!F)if(W)q(null);else X();else{let _=W?0:Z,k=_*4,I=N.clippingState||null;U.value=I,I=q(L,E,k,O);for(let P=0;P!==k;++P)I[P]=$[P];N.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function X(){if(U.value!==$)U.value=$,U.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function q(G,E,O,L){let A=G!==null?G.length:0,F=null;if(A!==0){if(F=U.value,L!==!0||F===null){let N=O+A*4,_=E.matrixWorldInverse;if(H.getNormalMatrix(_),F===null||F.length<N)F=new Float32Array(N);for(let k=0,I=O;k!==A;++k,I+=4)Y.copy(G[k]).applyMatrix4(_,H),Y.normal.toArray(F,I),F[I+3]=Y.constant}U.value=F,U.needsUpdate=!0}return Q.numPlanes=A,Q.numIntersection=0,F}}class $$ extends l9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new lQ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new c0(5,5,5),K=new C8({name:"CubemapFromEquirect",uniforms:X6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:C9,blending:t8});K.uniforms.tEquirect.value=Q;let W=new UJ(Z,K),Y=Q.minFilter;if(Q.minFilter===h8)Q.minFilter=u9;return new I7(1,10,this).update(J,W),Q.minFilter=Y,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}var OX=256,HG=3,UG=20,bX=256,gX=16,qG=3,GG=new x,EG=new tJ;class Q${constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new I7(1,10,null),this._boxMesh=new UJ(new c0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:Y=GG}=K,H=this._renderer;this._setSize(W);let U=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:G,autoClearDepth:E,autoClearStencil:O}=H,L=J.background;if(H.autoClear=!0,H.autoClearColor=!0,H.autoClearDepth=!0,H.autoClearStencil=!0,L===null)J.background=H.getClearColor(EG);let A=new I7($,Z,X);if(A.position.copy(Y),A.update(H,J),H.autoClear=q,H.autoClearColor=G,H.autoClearDepth=E,H.autoClearStencil=O,J.background=L,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LX(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=VX(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(OX,ZX(J))}_fromTexture(J,Q){if(J.mapping===E7||J.mapping===b6)this._setSize(J.image.length===0?OX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=RX(J,!1,!1),$=Math.log2(J)-HG;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=RX(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===E7||J.mapping===b6){if(this._cubemapMaterial===null)this._cubemapMaterial=LX();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=VX();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=NG(),this._integrationMaterial=FG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/gX);for(let W=0;W<=$;W++){let Y=Q$.lodToRoughness(W,$);if(W>$-qG)K.roughness.value=Y,this._renderCube(J,W,this._integrationMaterial);else{let H=Y>0?Math.log2(Q)+0.5*Math.log2(6/(bX*Math.pow(Y,4)))+0.5:0;Z.roughness.value=Y,Z.lodBias.value=H,this._renderCube(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=OG();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._renderCube(J,0,$),Z.envMap.value=J.texture,this._renderCube(K,0,$)}}function RX(J,Q,$){return new $$(J,{minFilter:h8,generateMipmaps:Q,type:X8,colorSpace:oZ,depthBuffer:$})}function C7(J,Q,$){return new C8({name:J,uniforms:Q,vertexShader:Z0.cube_vert,fragmentShader:$,side:C9,blending:t8,depthTest:!1,depthWrite:!1})}function NG(){return C7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bX}u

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
	`)}function FG(){return C7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gX}},`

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
	`)}function OG(){return C7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UG}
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
	`)}function VX(){return C7("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LX(){return C7("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function RG(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(E,O=!1){if(E===null||E===void 0)return null;if(O)return Y(E);return W(E)}function W(E){if(E&&E.isTexture){let O=E.mapping;if(O===IQ||O===_Q)if(Q.has(E)){let L=Q.get(E).texture;return H(L,E.mapping)}else{let L=E.image;if(L&&L.height>0){let A=new $$(L.height);return A.fromEquirectangularTexture(J,E),Q.set(E,A),E.addEventListener("dispose",X),H(A.texture,E.mapping)}else return null}}return E}function Y(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let O=E.mapping,L=O===IQ||O===_Q,A=O===E7||O===b6;if(L||A){let F=$.get(E),N=F!==void 0?F.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==N){if(Z===null)Z=new Q$(J);return F=L?Z.fromEquirectangular(E,F):Z.fromCubemap(E,F),F.texture.pmremVersion=E.pmremVersion,$.set(E,F),F.texture}else if(F!==void 0)return F.texture;else{let _=E.image;if(L&&_&&_.height>0||A&&_&&U(_)){if(Z===null)Z=new Q$(J);return F=L?Z.fromEquirectangular(E):Z.fromCubemap(E),F.texture.pmremVersion=E.pmremVersion,$.set(E,F),E.addEventListener("dispose",q),F.texture}else return null}}}return E}function H(E,O){if(O===IQ)E.mapping=E7;else if(O===_Q)E.mapping=b6;return E}function U(E){let O=0,L=6;for(let A=0;A<L;A++)if(E[A]!==void 0)O++;return O===L}function X(E){let O=E.target;O.removeEventListener("dispose",X);let L=Q.get(O);if(L!==void 0)Q.delete(O),L.dispose()}function q(E){let O=E.target;O.removeEventListener("dispose",q);let L=$.get(O);if(L!==void 0)$.delete(O),L.dispose()}function G(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:G}}function VG(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)W7("WebGLRenderer: "+Z+" extension not supported.");return K}}}function LG(J,Q,$,Z){let K={},W=new WeakMap,Y=new FinalizationRegistry((L)=>delete K[L]);function H(L){U(L.target)}function U(L){if(L.index!==null)Q.remove(L.index);for(let F in L.attributes)Q.remove(L.attributes[F]);L.removeEventListener("dispose",H),delete K[L.id],Y.unregister(L);let A=W.get(L);if(A)Q.remove(A),W.delete(L);if(Z.releaseStatesOfGeometry(L),L.isInstancedBufferGeometry===!0)delete L._maxInstanceCount;$.memory.geometries--}function X(L,A){if(K[A.id]!==void 0)return A;return A.addEventListener("dispose",H),K[A.id]=new WeakRef(A),Y.register(A,A.id,A),$.memory.geometries++,A}function q(L){let A=L.attributes;for(let F in A)Q.update(A[F],J.ARRAY_BUFFER)}function G(L){let A=L.index,F=L.attributes.position,N=0;if(F===void 0)return;let _=A!==null?A.array.length:F.array.length/3-1,I=new(F.count>=65535?bQ:xQ)(Math.ceil(_/3)*6,1),P=I.array;if(A!==null){let R=A.array;N=A.version;for(let B=0,w=0;B<_;B+=3){let d=R[B+0],v=R[B+1],u=R[B+2];P[w++]=d,P[w++]=v,P[w++]=v,P[w++]=u,P[w++]=u,P[w++]=d}}else{N=F.version;for(let R=0,B=0;R<_;R+=3){let w=R+0,d=R+1,v=R+2;P[B++]=w,P[B++]=d,P[B++]=d,P[B++]=v,P[B++]=v,P[B++]=w}}I.version=N;let f=W.get(L);if(f)Q.remove(f);W.set(L,I)}function E(L){let A=W.get(L);if(A){let F=L.index;if(F!==null){if(A.version<F.version)G(L)}}else G(L);return W.get(L)}function O(){for(let L in K){let A=K[L].deref();if(A!==void 0)U(A)}}return{get:X,update:q,getWireframeAttribute:E,dispose:O}}function MG(J,Q,$){let Z;function K(G){Z=G}let W,Y;function H(G){W=G.type,Y=G.bytesPerElement}function U(G,E){J.drawElements(Z,E,W,G*Y),$.update(E,Z,1)}function X(G,E,O){if(O===0)return;J.drawElementsInstanced(Z,E,W,G*Y,O),$.update(E,Z,O)}function q(G,E,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,E,0,W,G,0,O);let A=0;for(let F=0;F<O;F++)A+=E[F];$.update(A,Z,1)}this.setMode=K,this.setIndex=H,this.render=U,this.renderInstances=X,this.renderMultiDraw=q}function DG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,Y,H){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=H*(W/3);break;case J.LINES:$.lines+=H*(W/2);break;case J.LINE_STRIP:$.lines+=H*(W-1);break;case J.LINE_LOOP:$.lines+=H*W;break;case J.POINTS:$.points+=H*W;break;default:iJ("WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function BG(J,Q,$){let Z=new WeakMap,K=new x0;function W(Y,H,U){let X=Y.morphTargetInfluences,q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=q!==void 0?q.length:0,E=Z.get(H);if(E===void 0||E.count!==G){let w=function(){R.dispose(),Z.delete(H),H.removeEventListener("dispose",w)};if(E!==void 0)E.texture.dispose();let O=H.morphAttributes.position!==void 0,L=H.morphAttributes.normal!==void 0,A=H.morphAttributes.color!==void 0,F=H.morphAttributes.position||[],N=H.morphAttributes.normal||[],_=H.morphAttributes.color||[],k=0;if(O===!0)k=1;if(L===!0)k=2;if(A===!0)k=3;let I=H.attributes.position.count*k,P=1;if(I>Q.maxTextureSize)P=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let f=new Float32Array(I*P*4*G),R=new vQ(f,I,P,G);R.type=D8,R.needsUpdate=!0;let B=k*4;for(let d=0;d<G;d++){let v=F[d],u=N[d],e=_[d],T=I*P*4*d;for(let a=0;a<v.count;a++){let WJ=a*B;if(O===!0)K.fromBufferAttribute(v,a),f[T+WJ+0]=K.x,f[T+WJ+1]=K.y,f[T+WJ+2]=K.z,f[T+WJ+3]=0;if(L===!0)K.fromBufferAttribute(u,a),f[T+WJ+4]=K.x,f[T+WJ+5]=K.y,f[T+WJ+6]=K.z,f[T+WJ+7]=0;if(A===!0)K.fromBufferAttribute(e,a),f[T+WJ+8]=K.x,f[T+WJ+9]=K.y,f[T+WJ+10]=K.z,f[T+WJ+11]=e.itemSize===4?K.w:1}}E={count:G,texture:R,size:new bJ(I,P)},Z.set(H,E),H.addEventListener("dispose",w)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let O=0;for(let A=0;A<X.length;A++)O+=X[A];let L=H.morphTargetsRelative?1:1-O;U.getUniforms().setValue(J,"morphTargetBaseInfluence",L),U.getUniforms().setValue(J,"morphTargetInfluences",X)}U.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:W}}function AG(J,Q,$,Z,K){let W=new WeakMap;function Y(X){let q=K.render.frame,G=X.geometry,E=Q.get(X,G);if(W.get(E)!==q)Q.update(E),W.set(E,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",U)===!1)X.addEventListener("dispose",U);if(W.get(X)!==q){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,q)}}if(X.isSkinnedMesh){let O=X.skeleton;if(W.get(O)!==q)O.update(),W.set(O,q)}return E}function H(){W=new WeakMap}function U(X){let q=X.target;if(q.removeEventListener("dispose",U),Z.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:Y,dispose:H}}var IG={[YZ]:"LINEAR_TONE_MAPPING",[XZ]:"REINHARD_TONE_MAPPING",[HZ]:"CINEON_TONE_MAPPING",[G7]:"ACES_FILMIC_TONE_MAPPING",[qZ]:"AGX_TONE_MAPPING",[GZ]:"NEUTRAL_TONE_MAPPING",[UZ]:"CUSTOM_TONE_MAPPING"};function _G(J,Q,$,Z,K,W){let Y=new l9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),H=null,U=null,X=null,q=new r0;q.setAttribute("position",new N0([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new N0([0,2,0,0,2,0],2));let G=new HK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new UJ(q,G),O=new rQ(-1,1,1,-1,0,1),L=null,A=null,F=!1,N,_=null,k=[],I=!1;this.setSize=function(P,f){if(Y.setSize(P,f),H!==null)H.setSize(P,f);if(U!==null)U.setSize(P,f);for(let R=0;R<k.length;R++){let B=k[R];if(B.setSize)B.setSize(P,f)}},this.setEffects=function(P){k=P,I=k.length>0&&k[0].isRenderPass===!0;let{width:f,height:R}=Y;if(k.length>0&&H===null)H=new l9(f,R,{type:X8,depthBuffer:!1,stencilBuffer:!1}),U=new l9(f,R,{type:X8,depthBuffer:!1,stencilBuffer:!1});let B=K===!0&&k.some((w)=>w.needsDepthTexture===!0);if(B!==(Y.depthTexture!==null)){if(B===!0&&X===null){if(X=new g8(f,R),W===!0)X.format=b8,X.type=e8}Y.dispose(),Y.depthTexture=B?X:null,Y.resolveDepthBuffer=B,Y.storeMultisampledDepthBuffer=B}for(let w=0;w<k.length;w++){let d=k[w];if(d.setSize)d.setSize(f,R);if(B&&d.needsDepthTexture===!0&&d.setDepthTexture)d.setDepthTexture(X)}},this.begin=function(P,f){if(F)return!1;if(P.toneMapping===Y8&&k.length===0)return!1;if(_=f,f!==null){let{width:R,height:B}=f;if(Y.width!==R||Y.height!==B)this.setSize(R,B)}if(I===!1)P.setRenderTarget(Y);return N=P.toneMapping,P.toneMapping=Y8,!0},this.hasRenderPass=function(){return I},this.end=function(P,f){P.toneMapping=N,F=!0;let R=Y,B=H;for(let w=0;w<k.length;w++){let d=k[w];if(d.enabled===!1)continue;if(d.render(P,B,R,f),d.needsSwap!==!1)R=B,B=B===H?U:H}if(L!==P.outputColorSpace||A!==P.toneMapping){if(L=P.outputColorSpace,A=P.toneMapping,G.defines={},q0.getTransfer(L)===k0)G.defines.SRGB_TRANSFER="";let w=IG[A];if(w)G.defines[w]="";G.needsUpdate=!0}G.uniforms.tDiffuse.value=R.texture,P.setRenderTarget(_),P.render(E,O),_=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(Y.dispose(),H!==null)H.dispose();if(U!==null)U.dispose();q.dispose(),G.dispose()}}var pX=new H9,mX=new g8(1,1),uX=new dQ(1),lX=new vQ,dX=new KK,cX=new lQ,MX=[],DX=[],BX=new Float32Array(16),AX=new Float32Array(9),IX=new Float32Array(4);function l6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=MX[K];if(W===void 0)W=new Float32Array(K),MX[K]=W;if(Q!==0){Z.toArray(W,0);for(let Y=1,H=0;Y!==Q;++Y)H+=$,J[Y].toArray(W,H)}return W}function Z9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function K9(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function Z$(J,Q){let $=DX[Q];if($===void 0)$=new Int32Array(Q),DX[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function zG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function kG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2fv(this.addr,Q),K9($,Q)}}function CG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(Z9($,Q))return;J.uniform3fv(this.addr,Q),K9($,Q)}}function PG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4fv(this.addr,Q),K9($,Q)}}function TG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(Z9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),K9($,Q)}else{if(Z9($,Z))return;IX.set(Z),J.uniformMatrix2fv(this.addr,!1,IX),K9($,Z)}}function SG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(Z9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),K9($,Q)}else{if(Z9($,Z))return;AX.set(Z),J.uniformMatrix3fv(this.addr,!1,AX),K9($,Z)}}function jG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(Z9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),K9($,Q)}else{if(Z9($,Z))return;BX.set(Z),J.uniformMatrix4fv(this.addr,!1,BX),K9($,Z)}}function wG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function fG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2iv(this.addr,Q),K9($,Q)}}function vG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Z9($,Q))return;J.uniform3iv(this.addr,Q),K9($,Q)}}function yG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4iv(this.addr,Q),K9($,Q)}}function hG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function xG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2uiv(this.addr,Q),K9($,Q)}}function bG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Z9($,Q))return;J.uniform3uiv(this.addr,Q),K9($,Q)}}function gG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4uiv(this.addr,Q),K9($,Q)}}function K$(J){if(J.version===0)J.compareFunction=eZ,J.needsUpdate=!0;return J}function pG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=K$(mX);else W=pX;$.setTexture2D(Q||W,K)}function mG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||dX,K)}function uG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=K$(uX);else W=cX;$.setTextureCube(Q||W,K)}function lG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||lX,K)}function dG(J){switch(J){case 5126:return zG;case 35664:return kG;case 35665:return CG;case 35666:return PG;case 35674:return TG;case 35675:return SG;case 35676:return jG;case 5124:case 35670:return wG;case 35667:case 35671:return fG;case 35668:case 35672:return vG;case 35669:case 35673:return yG;case 5125:return hG;case 36294:return xG;case 36295:return bG;case 36296:return gG;case 35678:case 36198:case 36298:case 36306:case 35682:return pG;case 35679:case 36299:case 36307:return mG;case 35680:case 36300:case 36308:case 36293:return uG;case 36289:case 36303:case 36311:case 36292:return lG}}function cG(J,Q){J.uniform1fv(this.addr,Q)}function nG(J,Q){let $=l6(Q,this.size,2);J.uniform2fv(this.addr,$)}function sG(J,Q){let $=l6(Q,this.size,3);J.uniform3fv(this.addr,$)}function iG(J,Q){let $=l6(Q,this.size,4);J.uniform4fv(this.addr,$)}function oG(J,Q){let $=l6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function aG(J,Q){let $=l6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function rG(J,Q){let $=l6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function tG(J,Q){J.uniform1iv(this.addr,Q)}function eG(J,Q){J.uniform2iv(this.addr,Q)}function JE(J,Q){J.uniform3iv(this.addr,Q)}function QE(J,Q){J.uniform4iv(this.addr,Q)}function $E(J,Q){J.uniform1uiv(this.addr,Q)}function ZE(J,Q){J.uniform2uiv(this.addr,Q)}function KE(J,Q){J.uniform3uiv(this.addr,Q)}function WE(J,Q){J.uniform4uiv(this.addr,Q)}function YE(J,Q,$){let Z=this.cache,K=Q.length,W=Z$($,K);if(!Z9(Z,W))J.uniform1iv(this.addr,W),K9(Z,W);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=K$(mX);else Y=pX;for(let H=0;H!==K;++H)$.setTexture2D(Q[H]||Y,W[H])}function XE(J,Q,$){let Z=this.cache,K=Q.length,W=Z$($,K);if(!Z9(Z,W))J.uniform1iv(this.addr,W),K9(Z,W);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||dX,W[Y])}function HE(J,Q,$){let Z=this.cache,K=Q.length,W=Z$($,K);if(!Z9(Z,W))J.uniform1iv(this.addr,W),K9(Z,W);let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=K$(uX);else Y=cX;for(let H=0;H!==K;++H)$.setTextureCube(Q[H]||Y,W[H])}function UE(J,Q,$){let Z=this.cache,K=Q.length,W=Z$($,K);if(!Z9(Z,W))J.uniform1iv(this.addr,W),K9(Z,W);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||lX,W[Y])}function qE(J){switch(J){case 5126:return cG;case 35664:return nG;case 35665:return sG;case 35666:return iG;case 35674:return oG;case 35675:return aG;case 35676:return rG;case 5124:case 35670:return tG;case 35667:case 35671:return eG;case 35668:case 35672:return JE;case 35669:case 35673:return QE;case 5125:return $E;case 36294:return ZE;case 36295:return KE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return XE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return UE}}class nX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=dG(Q.type)}}class sX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=qE(Q.type)}}class iX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var zK=/(\w+)(\])?(\[|\.)?/g;function _X(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function GE(J,Q,$){let Z=J.name,K=Z.length;zK.lastIndex=0;while(!0){let W=zK.exec(Z),Y=zK.lastIndex,H=W[1],U=W[2]==="]",X=W[3];if(U)H=H|0;if(X===void 0||X==="["&&Y+2===K){_X($,X===void 0?new nX(H,J,Q):new sX(H,J,Q));break}else{let G=$.map[H];if(G===void 0)G=new iX(H),_X($,G);$=G}}}class k7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let Y=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,Y.name);GE(Y,H,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let Y=Q[K],H=$[Y.id];if(H.needsUpdate!==!1)Y.setValue(J,H.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function zX(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var EE=37297,NE=0;function FE(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let Y=K;Y<W;Y++){let H=Y+1;Z.push(`${H===Q?">":" "} ${H}: ${$[Y]}`)}return Z.join(`
`)}var kX=new rJ;function OE(J){q0._getMatrix(kX,q0.workingColorSpace,J);let Q=`mat3( ${kX.elements.map(($)=>$.toFixed(4))} )`;switch(q0.getTransfer(J)){case aZ:return[Q,"LinearTransferOETF"];case k0:return[Q,"sRGBTransferOETF"];default:return nJ("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function CX(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let H=parseInt(Y[1]);return $.toUpperCase()+`

`+W+`

`+FE(J.getShaderSource(Q),H)}else return W}function RE(J,Q){let $=OE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VE={[YZ]:"Linear",[XZ]:"Reinhard",[HZ]:"Cineon",[G7]:"ACESFilmic",[qZ]:"AgX",[GZ]:"Neutral",[UZ]:"Custom"};function LE(J,Q){let $=VE[Q];if($===void 0)return nJ("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var J$=new x;function ME(){q0.getLuminanceCoefficients(J$);let J=J$.x.toFixed(4),Q=J$.y.toFixed(4),$=J$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function DE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(z7).join(`
`)}function BE(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function AE(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),Y=W.name,H=1;if(W.type===J.FLOAT_MAT2)H=2;if(W.type===J.FLOAT_MAT3)H=3;if(W.type===J.FLOAT_MAT4)H=4;$[Y]={type:W.type,location:J.getAttribLocation(Q,Y),locationSize:H}}return $}function z7(J){return J!==""}function PX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function TX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var IE=/^[ \t]*#include +<([\w\d./]+)>/gm;function CK(J){return J.replace(IE,_E)}function _E(J,Q){let $=Z0[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return CK($)}var zE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function SX(J){return J.replace(zE,kE)}function kE(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function jX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var CE={[U7]:"SHADOWMAP_TYPE_PCF",[y6]:"SHADOWMAP_TYPE_VSM"};function PE(J){return CE[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TE={[b6]:"ENVMAP_MODE_REFRACTION"};function SE(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return TE[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jE={[yY]:"ENVMAP_BLENDING_MULTIPLY",[hY]:"ENVMAP_BLENDING_MIX",[xY]:"ENVMAP_BLENDING_ADD"};function wE(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return jE[J.combine]||"ENVMAP_BLENDING_NONE"}function fE(J,Q,$,Z){let K=J.getContext(),W=$.defines,Y=$.vertexShader,H=$.fragmentShader,U=PE($),X=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=SE($),G=wE($),E=DE($),O=BE(W),L=K.createProgram(),A,F,N=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(z7).join(`
`),A.length>0)A+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(z7).join(`
`),F.length>0)F+=`
`}else A=[jX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(z7).join(`
`),F=[jX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+q:"",$.envMap?"#define "+G:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==Y8?"#define TONE_MAPPING":"",$.toneMapping!==Y8?Z0.tonemapping_pars_fragment:"",$.toneMapping!==Y8?LE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Z0.colorspace_pars_fragment,RE("linearToOutputTexel",$.outputColorSpace),ME(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(z7).join(`
`);if(Y=CK(Y),Y=PX(Y,$),Y=TX(Y,$),H=CK(H),H=PX(H,$),H=TX(H,$),Y=SX(Y),H=SX(H),$.isRawShaderMaterial!==!0)N=`#version 300 es
`,A=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,F=["#define varying in",$.glslVersion===JK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===JK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let _=N+A+Y,k=N+F+H,I=zX(K,K.VERTEX_SHADER,_),P=zX(K,K.FRAGMENT_SHADER,k);if(K.attachShader(L,I),K.attachShader(L,P),$.index0AttributeName!==void 0)K.bindAttribLocation(L,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(L,0,"position");K.linkProgram(L);function f(d){if(J.debug.checkShaderErrors){let v=K.getProgramInfoLog(L)||"",u=K.getShaderInfoLog(I)||"",e=K.getShaderInfoLog(P)||"",T=v.trim(),a=u.trim(),WJ=e.trim(),l=!0,RJ=!0;if(K.getProgramParameter(L,K.LINK_STATUS)===!1)if(l=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,L,I,P);else{let r=CX(K,I,"vertex"),XJ=CX(K,P,"fragment");iJ("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(L,K.VALIDATE_STATUS)+`

Material Name: `+d.name+`
Material Type: `+d.type+`

Program Info Log: `+T+`
`+r+`
`+XJ)}else if(T!=="")nJ("WebGLProgram: Program Info Log:",T);else if(a===""||WJ==="")RJ=!1;if(RJ)d.diagnostics={runnable:l,programLog:T,vertexShader:{log:a,prefix:A},fragmentShader:{log:WJ,prefix:F}}}K.deleteShader(I),K.deleteShader(P),R=new k7(K,L),B=AE(K,L)}let R;this.getUniforms=function(){if(R===void 0)f(this);return R};let B;this.getAttributes=function(){if(B===void 0)f(this);return B};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=K.getProgramParameter(L,EE);return w},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(L),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=NE++,this.cacheKey=Q,this.usedTimes=1,this.program=L,this.vertexShader=I,this.fragmentShader=P,this}var vE=0;class oX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new aX(J),Q.set(J,$);return $}}class aX{constructor(J){this.id=vE++,this.code=J,this.usedTimes=0}}function yE(J){return J===J6||J===jQ||J===wQ}function hE(J,Q,$,Z,K,W){let Y=new yQ,H=new oX,U=new Set,X=[],q=new Map,G=Z.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(R){if(U.add(R),R===0)return"uv";return`uv${R}`}function L(R,B,w,d,v,u){let e=d.fog,T=v.geometry,a=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?d.environment:null,WJ=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,l=Q.get(R.envMap||a,WJ),RJ=E[R.type],r=Z.precision;if(R.precision!==null){if(r=Z.getMaxPrecision(R.precision),r!==R.precision)nJ("WebGLProgram.getParameters:",R.precision,"not supported, using",r,"instead.")}let XJ=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,OJ=XJ!==void 0?XJ.length:0,jJ=0;if(T.morphAttributes.position!==void 0)jJ=1;if(T.morphAttributes.normal!==void 0)jJ=2;if(T.morphAttributes.color!==void 0)jJ=3;let $J,NJ,CJ,uJ;if(RJ){let s=U8[RJ];$J=s.vertexShader,NJ=s.fragmentShader}else{$J=R.vertexShader,NJ=R.fragmentShader;let s=H.getVertexShaderStage(R),R0=H.getFragmentShaderStage(R);H.update(R,s,R0),CJ=s.id,uJ=R0.id}let lJ=J.getRenderTarget(),SJ=J.state.buffers.depth.getReversed(),F0=v.isInstancedMesh===!0,Q0=v.isBatchedMesh===!0,oJ=!!R.map,_0=!!R.matcap,H0=!!l,g0=H0&&l.isPMREMTexture===!0,S0=!!R.aoMap,M9=!!R.lightMap,U9=!!R.bumpMap&&R.wireframe===!1,l0=!!R.normalMap,n0=!!R.displacementMap,s0=!!R.emissiveMap,D9=!!R.metalnessMap,T9=!!R.roughnessMap,b=R.anisotropy>0,S9=R.clearcoat>0,L0=R.diffuseRoughness>0,v0=R.dispersion>0,IJ=R.retroreflectivity>0,A0=R.iridescence>0,dJ=R.sheen>0,sJ=R.transmission>0,d0=b&&!!R.anisotropyMap,C=S9&&!!R.clearcoatMap,M=S9&&!!R.clearcoatNormalMap,g=S9&&!!R.clearcoatRoughnessMap,YJ=L0&&!!R.diffuseRoughnessMap,ZJ=A0&&!!R.iridescenceMap,VJ=A0&&!!R.iridescenceThicknessMap,MJ=dJ&&!!R.sheenColorMap,i=dJ&&!!R.sheenRoughnessMap,JJ=!!R.specularMap,FJ=!!R.specularColorMap,j=!!R.specularIntensityMap,t=sJ&&!!R.transmissionMap,o=sJ&&!!R.thicknessMap,EJ=!!R.gradientMap,S=!!R.alphaMap,HJ=R.alphaTest>0,PJ=!!R.alphaHash,_J=!!R.extensions,DJ=Y8;if(R.toneMapped){if(lJ===null||lJ.isXRRenderTarget===!0)DJ=J.toneMapping}let hJ=g0?l.isCompressedCubeTexture?l.image[0].mipmaps:l.mipmaps:null,cJ={shaderID:RJ,shaderType:R.type,shaderName:R.name,vertexShader:$J,fragmentShader:NJ,defines:R.defines,customVertexShaderID:CJ,customFragmentShaderID:uJ,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:r,batching:Q0,batchingColor:Q0&&v._colorsTexture!==null,instancing:F0,instancingColor:F0&&v.instanceColor!==null,instancingMorph:F0&&v.morphTexture!==null,outputColorSpace:lJ===null?J.outputColorSpace:lJ.isXRRenderTarget===!0?lJ.texture.colorSpace:q0.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:oJ,matcap:_0,envMap:H0,envMapMode:H0&&l.mapping,envMapPMREM:g0,envMapMaxLod:g0?hJ.length-1:null,envMapSize:g0?hJ[0].width:null,aoMap:S0,lightMap:M9,bumpMap:U9,normalMap:l0,displacementMap:n0,emissiveMap:s0,normalMapObjectSpace:l0&&R.normalMapType===sY,normalMapTangentSpace:l0&&R.normalMapType===iZ,packedNormalMap:l0&&R.normalMapType===iZ&&yE(R.normalMap.format),metalnessMap:D9,roughnessMap:T9,anisotropy:b,anisotropyMap:d0,clearcoat:S9,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:g,diffuseRoughness:L0,diffuseRoughnessMap:YJ,dispersion:v0,retroreflection:IJ,iridescence:A0,iridescenceMap:ZJ,iridescenceThicknessMap:VJ,sheen:dJ,sheenColorMap:MJ,sheenRoughnessMap:i,specularMap:JJ,specularColorMap:FJ,specularIntensityMap:j,transmission:sJ,transmissionMap:t,thicknessMap:o,gradientMap:EJ,opaque:R.transparent===!1&&R.blending===q7&&R.alphaToCoverage===!1,alphaMap:S,alphaTest:HJ,alphaHash:PJ,combine:R.combine,mapUv:oJ&&O(R.map.channel),aoMapUv:S0&&O(R.aoMap.channel),lightMapUv:M9&&O(R.lightMap.channel),bumpMapUv:U9&&O(R.bumpMap.channel),normalMapUv:l0&&O(R.normalMap.channel),displacementMapUv:n0&&O(R.displacementMap.channel),emissiveMapUv:s0&&O(R.emissiveMap.channel),metalnessMapUv:D9&&O(R.metalnessMap.channel),roughnessMapUv:T9&&O(R.roughnessMap.channel),anisotropyMapUv:d0&&O(R.anisotropyMap.channel),clearcoatMapUv:C&&O(R.clearcoatMap.channel),clearcoatNormalMapUv:M&&O(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&O(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:YJ&&O(R.diffuseRoughnessMap.channel),iridescenceMapUv:ZJ&&O(R.iridescenceMap.channel),iridescenceThicknessMapUv:VJ&&O(R.iridescenceThicknessMap.channel),sheenColorMapUv:MJ&&O(R.sheenColorMap.channel),sheenRoughnessMapUv:i&&O(R.sheenRoughnessMap.channel),specularMapUv:JJ&&O(R.specularMap.channel),specularColorMapUv:FJ&&O(R.specularColorMap.channel),specularIntensityMapUv:j&&O(R.specularIntensityMap.channel),transmissionMapUv:t&&O(R.transmissionMap.channel),thicknessMapUv:o&&O(R.thicknessMap.channel),alphaMapUv:S&&O(R.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(l0||b),vertexNormals:!!T.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!T.attributes.uv&&(oJ||S),fog:!!e,useFog:R.fog===!0,fogExp2:!!e&&e.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||T.attributes.normal===void 0&&l0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:SJ,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:OJ,morphTextureStride:jJ,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numLightProbeGrids:u.filter((s)=>s.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:DJ,decodeVideoTexture:oJ&&R.map.isVideoTexture===!0&&q0.getTransfer(R.map.colorSpace)===k0,decodeVideoTextureEmissive:s0&&R.emissiveMap.isVideoTexture===!0&&q0.getTransfer(R.emissiveMap.colorSpace)===k0,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===F9,flipSided:R.side===C9,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:_J&&R.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_J&&R.extensions.multiDraw===!0||Q0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return cJ.vertexUv1s=U.has(1),cJ.vertexUv2s=U.has(2),cJ.vertexUv3s=U.has(3),U.clear(),cJ}function A(R){let B=[];if(R.shaderID)B.push(R.shaderID);else B.push(R.customVertexShaderID),B.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let w in R.defines)B.push(w),B.push(R.defines[w]);if(R.isRawShaderMaterial===!1)F(B,R),N(B,R),B.push(J.outputColorSpace);return B.push(R.customProgramCacheKey),B.join()}function F(R,B){R.push(B.precision),R.push(B.outputColorSpace),R.push(B.envMapMode),R.push(B.envMapPMREM),R.push(B.envMapMaxLod),R.push(B.envMapSize),R.push(B.mapUv),R.push(B.alphaMapUv),R.push(B.lightMapUv),R.push(B.aoMapUv),R.push(B.bumpMapUv),R.push(B.normalMapUv),R.push(B.displacementMapUv),R.push(B.emissiveMapUv),R.push(B.metalnessMapUv),R.push(B.roughnessMapUv),R.push(B.anisotropyMapUv),R.push(B.clearcoatMapUv),R.push(B.clearcoatNormalMapUv),R.push(B.clearcoatRoughnessMapUv),R.push(B.diffuseRoughnessMapUv),R.push(B.iridescenceMapUv),R.push(B.iridescenceThicknessMapUv),R.push(B.sheenColorMapUv),R.push(B.sheenRoughnessMapUv),R.push(B.specularMapUv),R.push(B.specularColorMapUv),R.push(B.specularIntensityMapUv),R.push(B.transmissionMapUv),R.push(B.thicknessMapUv),R.push(B.combine),R.push(B.fogExp2),R.push(B.sizeAttenuation),R.push(B.morphTargetsCount),R.push(B.numSunLights),R.push(B.numDirLights),R.push(B.numPointLights),R.push(B.numSpotLights),R.push(B.numSpotLightMaps),R.push(B.numHemiLights),R.push(B.numRectAreaLights),R.push(B.numSunLightShadows),R.push(B.numDirLightShadows),R.push(B.numPointLightShadows),R.push(B.numSpotLightShadows),R.push(B.numSpotLightShadowsWithMaps),R.push(B.numLightProbes),R.push(B.numLightProbeGrids),R.push(B.shadowMapType),R.push(B.toneMapping),R.push(B.numClippingPlanes),R.push(B.numClipIntersection),R.push(B.depthPacking)}function N(R,B){if(Y.disableAll(),B.instancing)Y.enable(0);if(B.instancingColor)Y.enable(1);if(B.instancingMorph)Y.enable(2);if(B.matcap)Y.enable(3);if(B.envMap)Y.enable(4);if(B.normalMapObjectSpace)Y.enable(5);if(B.normalMapTangentSpace)Y.enable(6);if(B.clearcoat)Y.enable(7);if(B.iridescence)Y.enable(8);if(B.alphaTest)Y.enable(9);if(B.vertexColors)Y.enable(10);if(B.vertexAlphas)Y.enable(11);if(B.vertexUv1s)Y.enable(12);if(B.vertexUv2s)Y.enable(13);if(B.vertexUv3s)Y.enable(14);if(B.vertexTangents)Y.enable(15);if(B.anisotropy)Y.enable(16);if(B.alphaHash)Y.enable(17);if(B.batching)Y.enable(18);if(B.dispersion)Y.enable(19);if(B.retroreflection)Y.enable(24);if(B.diffuseRoughness)Y.enable(25);if(B.batchingColor)Y.enable(20);if(B.gradientMap)Y.enable(21);if(B.packedNormalMap)Y.enable(22);if(B.vertexNormals)Y.enable(23);if(R.push(Y.mask),Y.disableAll(),B.fog)Y.enable(0);if(B.useFog)Y.enable(1);if(B.flatShading)Y.enable(2);if(B.logarithmicDepthBuffer)Y.enable(3);if(B.reversedDepthBuffer)Y.enable(4);if(B.skinning)Y.enable(5);if(B.morphTargets)Y.enable(6);if(B.morphNormals)Y.enable(7);if(B.morphColors)Y.enable(8);if(B.premultipliedAlpha)Y.enable(9);if(B.shadowMapEnabled)Y.enable(10);if(B.doubleSided)Y.enable(11);if(B.flipSided)Y.enable(12);if(B.useDepthPacking)Y.enable(13);if(B.dithering)Y.enable(14);if(B.transmission)Y.enable(15);if(B.sheen)Y.enable(16);if(B.opaque)Y.enable(17);if(B.pointsUvs)Y.enable(18);if(B.decodeVideoTexture)Y.enable(19);if(B.decodeVideoTextureEmissive)Y.enable(20);if(B.alphaToCoverage)Y.enable(21);if(B.numLightProbeGrids>0)Y.enable(22);if(B.hasPositionAttribute)Y.enable(23);R.push(Y.mask)}function _(R){let B=E[R.type],w;if(B){let d=U8[B];w=HX.clone(d.uniforms)}else w=R.uniforms;return w}function k(R,B){let w=q.get(B);if(w!==void 0)++w.usedTimes;else w=new fE(J,B,R,K),X.push(w),q.set(B,w);return w}function I(R){if(--R.usedTimes===0){let B=X.indexOf(R);X[B]=X[X.length-1],X.pop(),q.delete(R.cacheKey),R.destroy()}}function P(R){H.remove(R)}function f(){H.dispose()}return{getParameters:L,getProgramCacheKey:A,getUniforms:_,acquireProgram:k,releaseProgram:I,releaseShaderCache:P,programs:X,dispose:f}}function xE(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let H=J.get(Y);if(H===void 0)H={},J.set(Y,H);return H}function Z(Y){J.delete(Y)}function K(Y,H,U){J.get(Y)[H]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function bE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function wX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function fX(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(E){let O=0;if(E.isInstancedMesh)O+=2;if(E.isSkinnedMesh)O+=1;return O}function H(E,O,L,A,F,N){let _=J[Q];if(_===void 0)_={id:E.id,object:E,geometry:O,material:L,materialVariant:Y(E),groupOrder:A,renderOrder:E.renderOrder,z:F,group:N},J[Q]=_;else _.id=E.id,_.object=E,_.geometry=O,_.material=L,_.materialVariant=Y(E),_.groupOrder=A,_.renderOrder=E.renderOrder,_.z=F,_.group=N;return Q++,_}function U(E,O,L,A,F,N,_){if(_.reversedDepth===!0)F=-F;let k=H(E,O,L,A,F,N);if(L.transmission>0)Z.push(k);else if(L.transparent===!0)K.push(k);else $.push(k)}function X(E,O,L,A,F,N){let _=H(E,O,L,A,F,N);if(L.transmission>0)Z.unshift(_);else if(L.transparent===!0)K.unshift(_);else $.unshift(_)}function q(E,O){if($.length>1)$.sort(E||bE);if(Z.length>1)Z.sort(O||wX);if(K.length>1)K.sort(O||wX)}function G(){for(let E=Q,O=J.length;E<O;E++){let L=J[E];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:U,unshift:X,finish:G,sort:q}}function gE(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),Y;if(W===void 0)Y=new fX,J.set(Z,[Y]);else if(K>=W.length)Y=new fX,W.push(Y);else Y=W[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function pE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new x,color:new tJ};break;case"SpotLight":$={position:new x,direction:new x,color:new tJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new x,color:new tJ,distance:0,decay:0};break;case"HemisphereLight":$={direction:new x,skyColor:new tJ,groundColor:new tJ};break;case"RectAreaLight":$={color:new tJ,position:new x,halfWidth:new x,halfHeight:new x};break}return J[Q.id]=$,$}}}function mE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var uE=0;function lE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function dE(J){let Q=new pE,$=mE(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)Z.probe.push(new x);let K=new x,W=new P0,Y=new P0;function H(X){let q=0,G=0,E=0;for(let u=0;u<9;u++)Z.probe[u].set(0,0,0);let O=0,L=0,A=0,F=0,N=0,_=0,k=0,I=0,P=0,f=0,R=0,B=0,w=0,d=0;X.sort(lE);for(let u=0,e=X.length;u<e;u++){let T=X[u],a=T.color,WJ=T.intensity,l=T.distance,RJ=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===J6)RJ=T.shadow.map.texture;else RJ=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)q+=a.r*WJ,G+=a.g*WJ,E+=a.b*WJ;else if(T.isLightProbe){for(let r=0;r<9;r++)Z.probe[r].addScaledVector(T.sh.coefficients[r],WJ);d++}else if(T.isSunLight){let r=Q.get(T);if(r.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let XJ=T.shadow,OJ=$.get(T);OJ.shadowIntensity=XJ.intensity,OJ.shadowBias=XJ.bias,OJ.shadowNormalBias=XJ.normalBias,OJ.shadowRadius=XJ.radius,OJ.shadowMapSize.copy(XJ.mapSize).multiply(XJ.getFrameExtents()),Z.sunShadow[L]=OJ,Z.sunShadowMap[L]=RJ;let jJ=XJ.getViewportCount();for(let $J=0;$J<jJ;$J++)Z.sunShadowMatrix[A+$J]=XJ.getMatrix($J),Z.sunShadowCascade[A+$J]=XJ._cascadeData[$J];A+=jJ,L++}Z.sun[O]=r,O++}else if(T.isDirectionalLight){let r=Q.get(T);if(r.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let XJ=T.shadow,OJ=$.get(T);OJ.shadowIntensity=XJ.intensity,OJ.shadowBias=XJ.bias,OJ.shadowNormalBias=XJ.normalBias,OJ.shadowRadius=XJ.radius,OJ.shadowMapSize=XJ.mapSize,Z.directionalShadow[F]=OJ,Z.directionalShadowMap[F]=RJ,Z.directionalShadowMatrix[F]=T.shadow.matrix,P++}Z.directional[F]=r,F++}else if(T.isSpotLight){let r=Q.get(T);r.position.setFromMatrixPosition(T.matrixWorld),r.color.copy(a).multiplyScalar(WJ),r.distance=l,r.coneCos=Math.cos(T.angle),r.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),r.decay=T.decay,Z.spot[_]=r;let XJ=T.shadow;if(T.map){if(Z.spotLightMap[B]=T.map,B++,XJ.updateMatrices(T),T.castShadow)w++}if(Z.spotLightMatrix[_]=XJ.matrix,T.castShadow){let OJ=$.get(T);OJ.shadowIntensity=XJ.intensity,OJ.shadowBias=XJ.bias,OJ.shadowNormalBias=XJ.normalBias,OJ.shadowRadius=XJ.radius,OJ.shadowMapSize=XJ.mapSize,Z.spotShadow[_]=OJ,Z.spotShadowMap[_]=RJ,R++}_++}else if(T.isRectAreaLight){let r=Q.get(T);r.color.copy(a).multiplyScalar(WJ),r.halfWidth.set(T.width*0.5,0,0),r.halfHeight.set(0,T.height*0.5,0),Z.rectArea[k]=r,k++}else if(T.isPointLight){let r=Q.get(T);if(r.color.copy(T.color).multiplyScalar(T.intensity),r.distance=T.distance,r.decay=T.decay,T.castShadow){let XJ=T.shadow,OJ=$.get(T);OJ.shadowIntensity=XJ.intensity,OJ.shadowBias=XJ.bias,OJ.shadowNormalBias=XJ.normalBias,OJ.shadowRadius=XJ.radius,OJ.shadowMapSize=XJ.mapSize,OJ.shadowCameraNear=XJ.camera.near,OJ.shadowCameraFar=XJ.camera.far,Z.pointShadow[N]=OJ,Z.pointShadowMap[N]=RJ,Z.pointShadowMatrix[N]=T.shadow.matrix,f++}Z.point[N]=r,N++}else if(T.isHemisphereLight){let r=Q.get(T);r.skyColor.copy(T.color).multiplyScalar(WJ),r.groundColor.copy(T.groundColor).multiplyScalar(WJ),Z.hemi[I]=r,I++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=kJ.LTC_FLOAT_1,Z.rectAreaLTC2=kJ.LTC_FLOAT_2;else Z.rectAreaLTC1=kJ.LTC_HALF_1,Z.rectAreaLTC2=kJ.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=G,Z.ambient[2]=E;let v=Z.hash;if(v.sunLength!==O||v.directionalLength!==F||v.pointLength!==N||v.spotLength!==_||v.rectAreaLength!==k||v.hemiLength!==I||v.numSunShadows!==L||v.numDirectionalShadows!==P||v.numPointShadows!==f||v.numSpotShadows!==R||v.numSpotMaps!==B||v.numLightProbes!==d)Z.sun.length=O,Z.directional.length=F,Z.spot.length=_,Z.rectArea.length=k,Z.point.length=N,Z.hemi.length=I,Z.sunShadow.length=L,Z.sunShadowMap.length=L,Z.sunShadowMatrix.length=A,Z.sunShadowCascade.length=A,Z.directionalShadow.length=P,Z.directionalShadowMap.length=P,Z.directionalShadowMatrix.length=P,Z.pointShadow.length=f,Z.pointShadowMap.length=f,Z.pointShadowMatrix.length=f,Z.spotShadow.length=R,Z.spotShadowMap.length=R,Z.spotLightMatrix.length=R+B-w,Z.spotLightMap.length=B,Z.numSpotLightShadowsWithMaps=w,Z.numLightProbes=d,v.sunLength=O,v.directionalLength=F,v.pointLength=N,v.spotLength=_,v.rectAreaLength=k,v.hemiLength=I,v.numSunShadows=L,v.numDirectionalShadows=P,v.numPointShadows=f,v.numSpotShadows=R,v.numSpotMaps=B,v.numLightProbes=d,Z.version=uE++}function U(X,q){let G=0,E=0,O=0,L=0,A=0,F=0,N=q.matrixWorldInverse;for(let _=0,k=X.length;_<k;_++){let I=X[_];if(I.isSunLight){let P=Z.sun[G];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(N),G++}else if(I.isDirectionalLight){let P=Z.directional[E];P.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(N),E++}else if(I.isSpotLight){let P=Z.spot[L];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(N),P.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(N),L++}else if(I.isRectAreaLight){let P=Z.rectArea[A];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(N),Y.identity(),W.copy(I.matrixWorld),W.premultiply(N),Y.extractRotation(W),P.halfWidth.set(I.width*0.5,0,0),P.halfHeight.set(0,I.height*0.5,0),P.halfWidth.applyMatrix4(Y),P.halfHeight.applyMatrix4(Y),A++}else if(I.isPointLight){let P=Z.point[O];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(N),O++}else if(I.isHemisphereLight){let P=Z.hemi[F];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(N),F++}}}return{setup:H,setupView:U,state:Z}}function vX(J){let Q=new dE(J),$=[],Z=[],K=[];function W(G){q.camera=G,$.length=0,Z.length=0,K.length=0}function Y(G){if(G.isLightProbeGrid)K.push(G);else $.push(G)}function H(G){Z.push(G)}function U(){Q.setup($),K.sort((G,E)=>G.priority-E.priority||G.id-E.id)}function X(G){Q.setupView($,G)}let q={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:q,setupLights:U,setupLightsView:X,pushLight:Y,pushShadow:H}}function cE(J){let Q=new WeakMap;function $(K,W=0){let Y=Q.get(K),H;if(Y===void 0)H=new vX(J),Q.set(K,[H]);else if(W>=Y.length)H=new vX(J),Y.push(H);else H=Y[W];return H}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sE=`uniform sampler2D shadow_pass;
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
}`,iE=[new x(1,0,0),new x(-1,0,0),new x(0,1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1)],oE=[new x(0,-1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1),new x(0,-1,0),new x(0,-1,0)],yX=new P0,_7=new x,kK=new x;function aE(J,Q,$){let Z=new r8,K=new bJ,W=new bJ,Y=new x0,H=new UK,U=new qK,X={},q=$.maxTextureSize,G={[h6]:C9,[C9]:h6,[F9]:F9},E=new C8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bJ},radius:{value:4}},vertexShader:nE,fragmentShader:sE}),O=E.clone();O.defines.HORIZONTAL_PASS=1;let L=new r0;L.setAttribute("position",new x9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new UJ(L,E),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=U7;let N=this.type;this.render=function(f,R,B){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(f.length===0)return;if(this.type===XY)nJ("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=U7;let w=J.getRenderTarget(),d=J.getActiveCubeFace(),v=J.getActiveMipmapLevel(),u=J.state;if(u.setBlending(t8),u.buffers.depth.getReversed()===!0)u.buffers.color.setClear(0,0,0,0);else u.buffers.color.setClear(1,1,1,1);u.buffers.depth.setTest(!0),u.setScissorTest(!1);let e=N!==this.type;if(e)R.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((a)=>a.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,a=f.length;T<a;T++){let WJ=f[T],l=WJ.shadow;if(l===void 0){nJ("WebGLShadowMap:",WJ,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;K.copy(l.mapSize);let RJ=l.getFrameExtents();if(K.multiply(RJ),W.copy(l.mapSize),K.x>q||K.y>q){if(K.x>q)W.x=Math.floor(q/RJ.x),K.x=W.x*RJ.x,l.mapSize.x=W.x;if(K.y>q)W.y=Math.floor(q/RJ.y),K.y=W.y*RJ.y,l.mapSize.y=W.y}let r=J.state.buffers.depth.getReversed();if(l.camera._reversedDepth=r,l.map===null||e===!0){if(l.map!==null){if(l.map.depthTexture!==null)l.map.depthTexture.dispose(),l.map.depthTexture=null;l.map.dispose()}if(this.type===y6){if(WJ.isPointLight){nJ("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}l.map=new l9(K.x,K.y,{format:J6,type:X8,minFilter:u9,magFilter:u9,generateMipmaps:!1}),l.map.texture.name=WJ.name+".shadowMap",l.map.depthTexture=new g8(K.x,K.y,D8),l.map.depthTexture.name=WJ.name+".shadowMapDepth",l.map.depthTexture.format=g6,l.map.depthTexture.compareFunction=null,l.map.depthTexture.minFilter=y8,l.map.depthTexture.magFilter=y8}else{if(WJ.isPointLight)l.map=new $$(K.x),l.map.depthTexture=new dQ(K.x,x8);else l.map=new l9(K.x,K.y),l.map.depthTexture=new g8(K.x,K.y,x8);if(l.map.depthTexture.name=WJ.name+".shadowMap",l.map.depthTexture.format=g6,this.type===U7)l.map.depthTexture.compareFunction=r?tZ:rZ,l.map.depthTexture.minFilter=u9,l.map.depthTexture.magFilter=u9;else l.map.depthTexture.compareFunction=null,l.map.depthTexture.minFilter=y8,l.map.depthTexture.magFilter=y8}l.camera.updateProjectionMatrix()}if(l.map.isWebGLCubeRenderTarget!==!0&&(l.map.width!==K.x||l.map.height!==K.y))l.map.setSize(K.x,K.y);let XJ=l.map.isWebGLCubeRenderTarget?6:l.getViewportCount();if(WJ.isPointLight!==!0)l.updateMatrices(WJ,B);let OJ=(l.camera.layers.mask&4294967294)!==0?l.camera.layers:B.layers;for(let jJ=0;jJ<XJ;jJ++){let $J=l.getCamera(jJ);if(WJ.isPointLight){let{camera:NJ,matrix:CJ}=l,uJ=WJ.distance||NJ.far;if(uJ!==NJ.far)NJ.far=uJ,NJ.updateProjectionMatrix();_7.setFromMatrixPosition(WJ.matrixWorld),NJ.position.copy(_7),kK.copy(NJ.position),kK.add(iE[jJ]),NJ.up.copy(oE[jJ]),NJ.lookAt(kK),NJ.updateMatrixWorld(),CJ.makeTranslation(-_7.x,-_7.y,-_7.z),yX.multiplyMatrices(NJ.projectionMatrix,NJ.matrixWorldInverse),l._frustum.setFromProjectionMatrix(yX,NJ.coordinateSystem,NJ.reversedDepth)}if(l.map.isWebGLCubeRenderTarget)J.setRenderTarget(l.map,jJ),J.clear();else{if(jJ===0)J.setRenderTarget(l.map),J.clear();let NJ=l.getViewport(jJ);Y.set(W.x*NJ.x,W.y*NJ.y,W.x*NJ.z,W.y*NJ.w),u.viewport(Y)}Z=l.getFrustum(jJ),I(R,B,$J,WJ,OJ,this.type)}if(l.isPointLightShadow!==!0&&this.type===y6)_(l,B);l.needsUpdate=!1}N=this.type,F.needsUpdate=!1,J.setRenderTarget(w,d,v)};function _(f,R){let B=Q.update(A);if(E.defines.VSM_SAMPLES!==f.blurSamples)E.defines.VSM_SAMPLES=f.blurSamples,O.defines.VSM_SAMPLES=f.blurSamples,E.needsUpdate=!0,O.needsUpdate=!0;if(f.mapPass===null)f.mapPass=new l9(K.x,K.y,{format:J6,type:X8});else if(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)f.mapPass.setSize(f.map.width,f.map.height);E.uniforms.shadow_pass.value=f.map.depthTexture,E.uniforms.resolution.value.set(f.map.width,f.map.height),E.uniforms.radius.value=f.radius,J.setRenderTarget(f.mapPass),J.clear(),J.renderBufferDirect(R,null,B,E,A,null),O.uniforms.shadow_pass.value=f.mapPass.texture,O.uniforms.resolution.value.set(f.map.width,f.map.height),O.uniforms.radius.value=f.radius,J.setRenderTarget(f.map),J.clear(),J.renderBufferDirect(R,null,B,O,A,null)}function k(f,R,B,w){let d=null,v=B.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(v!==void 0)d=v;else if(d=B.isPointLight===!0?U:H,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let u=d.uuid,e=R.uuid,T=X[u];if(T===void 0)T={},X[u]=T;let a=T[e];if(a===void 0)a=d.clone(),T[e]=a,R.addEventListener("dispose",P);d=a}if(d.visible=R.visible,d.wireframe=R.wireframe,w===y6)d.side=R.shadowSide!==null?R.shadowSide:R.side;else d.side=R.shadowSide!==null?R.shadowSide:G[R.side];if(d.alphaMap=R.alphaMap,d.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,d.map=R.map,d.clipShadows=R.clipShadows,d.clippingPlanes=R.clippingPlanes,d.clipIntersection=R.clipIntersection,d.displacementMap=R.displacementMap,d.displacementScale=R.displacementScale,d.displacementBias=R.displacementBias,d.wireframeLinewidth=R.wireframeLinewidth,d.linewidth=R.linewidth,B.isPointLight===!0&&d.isMeshDistanceMaterial===!0){let u=J.properties.get(d);u.light=B}return d}function I(f,R,B,w,d,v){if(f.visible===!1)return;if(f.layers.test(d)&&(f.isMesh||f.isLine||f.isPoints)){if((f.castShadow||f.receiveShadow&&v===y6)&&(!f.frustumCulled||f.intersectsFrustum(Z))){f.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,f.matrixWorld);let T=Q.update(f),a=f.material;if(Array.isArray(a)){let WJ=T.groups;for(let l=0,RJ=WJ.length;l<RJ;l++){let r=WJ[l],XJ=a[r.materialIndex];if(XJ&&XJ.visible){let OJ=k(f,XJ,w,v);f.onBeforeShadow(J,f,R,B,T,OJ,r),J.renderBufferDirect(B,null,T,OJ,f,r),f.onAfterShadow(J,f,R,B,T,OJ,r)}}}else if(a.visible){let WJ=k(f,a,w,v);f.onBeforeShadow(J,f,R,B,T,WJ,null),J.renderBufferDirect(B,null,T,WJ,f,null),f.onAfterShadow(J,f,R,B,T,WJ,null)}}}let e=f.children;for(let T=0,a=e.length;T<a;T++)I(e[T],R,B,w,d,v)}function P(f){f.target.removeEventListener("dispose",P);for(let B in X){let w=X[B],d=f.target.uuid;if(d in w)w[d].dispose(),delete w[d]}}}function rE(J,Q){function $(){let j=!1,t=new x0,o=null,EJ=new x0(0,0,0,0);return{setMask:function(S){if(o!==S&&!j)J.colorMask(S,S,S,S),o=S},setLocked:function(S){j=S},setClear:function(S,HJ,PJ,_J,DJ){if(DJ===!0)S*=_J,HJ*=_J,PJ*=_J;if(t.set(S,HJ,PJ,_J),EJ.equals(t)===!1)J.clearColor(S,HJ,PJ,_J),EJ.copy(t)},reset:function(){j=!1,o=null,EJ.set(-1,0,0,0)}}}function Z(){let j=!1,t=!1,o=null,EJ=null,S=null;return{setReversed:function(HJ){if(t!==HJ){let PJ=Q.get("EXT_clip_control");if(HJ)PJ.clipControlEXT(PJ.LOWER_LEFT_EXT,PJ.ZERO_TO_ONE_EXT);else PJ.clipControlEXT(PJ.LOWER_LEFT_EXT,PJ.NEGATIVE_ONE_TO_ONE_EXT);t=HJ;let _J=S;S=null,this.setClear(_J)}},getReversed:function(){return t},setTest:function(HJ){if(HJ)SJ(J.DEPTH_TEST);else F0(J.DEPTH_TEST)},setMask:function(HJ){if(o!==HJ&&!j)J.depthMask(HJ),o=HJ},setFunc:function(HJ){if(t)HJ=$X[HJ];if(EJ!==HJ){switch(HJ){case PY:J.depthFunc(J.NEVER);break;case TY:J.depthFunc(J.ALWAYS);break;case SY:J.depthFunc(J.LESS);break;case WZ:J.depthFunc(J.LEQUAL);break;case jY:J.depthFunc(J.EQUAL);break;case wY:J.depthFunc(J.GEQUAL);break;case fY:J.depthFunc(J.GREATER);break;case vY:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}EJ=HJ}},setLocked:function(HJ){j=HJ},setClear:function(HJ){if(S!==HJ){if(S=HJ,t)HJ=1-HJ;J.clearDepth(HJ)}},reset:function(){j=!1,o=null,EJ=null,S=null,t=!1}}}function K(){let j=!1,t=null,o=null,EJ=null,S=null,HJ=null,PJ=null,_J=null,DJ=null;return{setTest:function(hJ){if(!j)if(hJ)SJ(J.STENCIL_TEST);else F0(J.STENCIL_TEST)},setMask:function(hJ){if(t!==hJ&&!j)J.stencilMask(hJ),t=hJ},setFunc:function(hJ,cJ,s){if(o!==hJ||EJ!==cJ||S!==s)J.stencilFunc(hJ,cJ,s),o=hJ,EJ=cJ,S=s},setOp:function(hJ,cJ,s){if(HJ!==hJ||PJ!==cJ||_J!==s)J.stencilOp(hJ,cJ,s),HJ=hJ,PJ=cJ,_J=s},setLocked:function(hJ){j=hJ},setClear:function(hJ){if(DJ!==hJ)J.clearStencil(hJ),DJ=hJ},reset:function(){j=!1,t=null,o=null,EJ=null,S=null,HJ=null,PJ=null,_J=null,DJ=null}}}let W=new $,Y=new Z,H=new K,U={},X=new WeakMap,q={},G={},E={},O=new WeakMap,L=[],A=null,F=!1,N=null,_=null,k=null,I=null,P=null,f=null,R=null,B=new tJ(0,0,0),w=0,d=!1,v=null,u=null,e=null,T=null,a=null,WJ=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,RJ=0,r=J.getParameter(J.VERSION);if(r.indexOf("WebGL")!==-1)RJ=parseFloat(/^WebGL (\d)/.exec(r)[1]),l=RJ>=1;else if(r.indexOf("OpenGL ES")!==-1)RJ=parseFloat(/^OpenGL ES (\d)/.exec(r)[1]),l=RJ>=2;let XJ=null,OJ={},jJ=J.getParameter(J.SCISSOR_BOX),$J=J.getParameter(J.VIEWPORT),NJ=new x0().fromArray(jJ),CJ=new x0().fromArray($J);function uJ(j,t,o,EJ){let S=new Uint8Array(4),HJ=J.createTexture();J.bindTexture(j,HJ),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let PJ=0;PJ<o;PJ++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(t,0,J.RGBA,1,1,EJ,0,J.RGBA,J.UNSIGNED_BYTE,S);else J.texImage2D(t+PJ,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,S);return HJ}let lJ={};lJ[J.TEXTURE_2D]=uJ(J.TEXTURE_2D,J.TEXTURE_2D,1),lJ[J.TEXTURE_CUBE_MAP]=uJ(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),lJ[J.TEXTURE_2D_ARRAY]=uJ(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),lJ[J.TEXTURE_3D]=uJ(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),H.setClear(0),SJ(J.DEPTH_TEST),Y.setFunc(WZ),U9(!1),l0(QZ),SJ(J.CULL_FACE),S0(t8);function SJ(j){if(q[j]!==!0)J.enable(j),q[j]=!0}function F0(j){if(q[j]!==!1)J.disable(j),q[j]=!1}function Q0(j,t){if(E[j]!==t){if(J.bindFramebuffer(j,t),E[j]=t,j===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=t;if(j===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=t;return!0}return!1}function oJ(j,t){let o=L,EJ=!1;if(j){if(o=O.get(t),o===void 0)o=[],O.set(t,o);let S=j.textures;if(o.length!==S.length||o[0]!==J.COLOR_ATTACHMENT0){for(let HJ=0,PJ=S.length;HJ<PJ;HJ++)o[HJ]=J.COLOR_ATTACHMENT0+HJ;o.length=S.length,EJ=!0}}else if(o[0]!==J.BACK)o[0]=J.BACK,EJ=!0;if(EJ)J.drawBuffers(o)}function _0(j){if(A!==j)return J.useProgram(j),A=j,!0;return!1}let H0={[x6]:J.FUNC_ADD,[UY]:J.FUNC_SUBTRACT,[qY]:J.FUNC_REVERSE_SUBTRACT};H0[GY]=J.MIN,H0[EY]=J.MAX;let g0={[NY]:J.ZERO,[FY]:J.ONE,[OY]:J.SRC_COLOR,[VY]:J.SRC_ALPHA,[IY]:J.SRC_ALPHA_SATURATE,[BY]:J.DST_COLOR,[MY]:J.DST_ALPHA,[RY]:J.ONE_MINUS_SRC_COLOR,[LY]:J.ONE_MINUS_SRC_ALPHA,[AY]:J.ONE_MINUS_DST_COLOR,[DY]:J.ONE_MINUS_DST_ALPHA,[_Y]:J.CONSTANT_COLOR,[zY]:J.ONE_MINUS_CONSTANT_COLOR,[kY]:J.CONSTANT_ALPHA,[CY]:J.ONE_MINUS_CONSTANT_ALPHA};function S0(j,t,o,EJ,S,HJ,PJ,_J,DJ,hJ){if(j===t8){if(F===!0)F0(J.BLEND),F=!1;return}if(F===!1)SJ(J.BLEND),F=!0;if(j!==HY){if(j!==N||hJ!==d){if(_!==x6||P!==x6)J.blendEquation(J.FUNC_ADD),_=x6,P=x6;if(hJ)switch(j){case q7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $Z:J.blendFunc(J.ONE,J.ONE);break;case ZZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:iJ("WebGLState: Invalid blending: ",j);break}else switch(j){case q7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $Z:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case ZZ:iJ("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case KZ:iJ("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:iJ("WebGLState: Invalid blending: ",j);break}k=null,I=null,f=null,R=null,B.set(0,0,0),w=0,N=j,d=hJ}return}if(S=S||t,HJ=HJ||o,PJ=PJ||EJ,t!==_||S!==P)J.blendEquationSeparate(H0[t],H0[S]),_=t,P=S;if(o!==k||EJ!==I||HJ!==f||PJ!==R)J.blendFuncSeparate(g0[o],g0[EJ],g0[HJ],g0[PJ]),k=o,I=EJ,f=HJ,R=PJ;if(_J.equals(B)===!1||DJ!==w)J.blendColor(_J.r,_J.g,_J.b,DJ),B.copy(_J),w=DJ;N=j,d=!1}function M9(j,t){j.side===F9?F0(J.CULL_FACE):SJ(J.CULL_FACE);let o=j.side===C9;if(t)o=!o;U9(o),j.blending===q7&&j.transparent===!1?S0(t8):S0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),W.setMask(j.colorWrite);let EJ=j.stencilWrite;if(H.setTest(EJ),EJ)H.setMask(j.stencilWriteMask),H.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),H.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);s0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?SJ(J.SAMPLE_ALPHA_TO_COVERAGE):F0(J.SAMPLE_ALPHA_TO_COVERAGE)}function U9(j){if(v!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);v=j}}function l0(j){if(j!==WY){if(SJ(J.CULL_FACE),j!==u)if(j===QZ)J.cullFace(J.BACK);else if(j===YY)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else F0(J.CULL_FACE);u=j}function n0(j){if(j!==e){if(l)J.lineWidth(j);e=j}}function s0(j,t,o){if(j){if(SJ(J.POLYGON_OFFSET_FILL),T!==t||a!==o){if(T=t,a=o,Y.getReversed())t=-t,o=-o;J.polygonOffset(t,o)}}else F0(J.POLYGON_OFFSET_FILL)}function D9(j){if(j)SJ(J.SCISSOR_TEST);else F0(J.SCISSOR_TEST)}function T9(j){if(j===void 0)j=J.TEXTURE0+WJ-1;if(XJ!==j)J.activeTexture(j),XJ=j}function b(j,t,o){if(o===void 0)if(XJ===null)o=J.TEXTURE0+WJ-1;else o=XJ;let EJ=OJ[o];if(EJ===void 0)EJ={type:void 0,texture:void 0},OJ[o]=EJ;if(EJ.type!==j||EJ.texture!==t){if(XJ!==o)J.activeTexture(o),XJ=o;J.bindTexture(j,t||lJ[j]),EJ.type=j,EJ.texture=t}}function S9(){let j=OJ[XJ];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function L0(){try{J.compressedTexImage2D(...arguments)}catch(j){iJ("WebGLState:",j)}}function v0(){try{J.compressedTexImage3D(...arguments)}catch(j){iJ("WebGLState:",j)}}function IJ(){try{J.texSubImage2D(...arguments)}catch(j){iJ("WebGLState:",j)}}function A0(){try{J.texSubImage3D(...arguments)}catch(j){iJ("WebGLState:",j)}}function dJ(){try{J.compressedTexSubImage2D(...arguments)}catch(j){iJ("WebGLState:",j)}}function sJ(){try{J.compressedTexSubImage3D(...arguments)}catch(j){iJ("WebGLState:",j)}}function d0(){try{J.texStorage2D(...arguments)}catch(j){iJ("WebGLState:",j)}}function C(){try{J.texStorage3D(...arguments)}catch(j){iJ("WebGLState:",j)}}function M(){try{J.texImage2D(...arguments)}catch(j){iJ("WebGLState:",j)}}function g(){try{J.texImage3D(...arguments)}catch(j){iJ("WebGLState:",j)}}function YJ(j){if(G[j]!==void 0)return G[j];else return J.getParameter(j)}function ZJ(j,t){if(G[j]!==t)J.pixelStorei(j,t),G[j]=t}function VJ(j){if(NJ.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),NJ.copy(j)}function MJ(j){if(CJ.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),CJ.copy(j)}function i(j,t){let o=X.get(t);if(o===void 0)o=new WeakMap,X.set(t,o);let EJ=o.get(j);if(EJ===void 0)EJ=J.getUniformBlockIndex(t,j.name),J.uniformBlockBinding(t,EJ,EJ),o.set(j,EJ)}function JJ(j,t,o){let S=X.get(t).get(j);if(U[S]!==o)J.bindBufferBase(J.UNIFORM_BUFFER,S,o),U[S]=o}function FJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},G={},XJ=null,OJ={},E={},U={},O=new WeakMap,L=[],A=null,F=!1,N=null,_=null,k=null,I=null,P=null,f=null,R=null,B=new tJ(0,0,0),w=0,d=!1,v=null,u=null,e=null,T=null,a=null,NJ.set(0,0,J.canvas.width,J.canvas.height),CJ.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),H.reset()}return{buffers:{color:W,depth:Y,stencil:H},enable:SJ,disable:F0,bindFramebuffer:Q0,drawBuffers:oJ,useProgram:_0,setBlending:S0,setMaterial:M9,setFlipSided:U9,setCullFace:l0,setLineWidth:n0,setPolygonOffset:s0,setScissorTest:D9,activeTexture:T9,bindTexture:b,unbindTexture:S9,compressedTexImage2D:L0,compressedTexImage3D:v0,texImage2D:M,texImage3D:g,pixelStorei:ZJ,getParameter:YJ,updateUBOMapping:i,uniformBlockBinding:JJ,texStorage2D:d0,texStorage3D:C,texSubImage2D:IJ,texSubImage3D:A0,compressedTexSubImage2D:dJ,compressedTexSubImage3D:sJ,scissor:VJ,viewport:MJ,reset:FJ}}function tE(J,Q,$,Z,K,W,Y){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new bJ,q=new WeakMap,G=new Set,E,O=new WeakMap,L=new Set,A=new FinalizationRegistry((C)=>L.delete(C)),F=!1;try{F=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function N(C,M){return F?new OffscreenCanvas(C,M):Y7("canvas")}function _(C,M,g){let YJ=1,ZJ=d0(C);if(ZJ.width>g||ZJ.height>g)YJ=g/Math.max(ZJ.width,ZJ.height);if(YJ<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let VJ=Math.floor(YJ*ZJ.width),MJ=Math.floor(YJ*ZJ.height);if(E===void 0)E=N(VJ,MJ);let i=M?N(VJ,MJ):E;return i.width=VJ,i.height=MJ,i.getContext("2d").drawImage(C,0,0,VJ,MJ),nJ("WebGLRenderer: Texture has been resized from ("+ZJ.width+"x"+ZJ.height+") to ("+VJ+"x"+MJ+")."),i}else{if("data"in C)nJ("WebGLRenderer: Image in DataTexture is too big ("+ZJ.width+"x"+ZJ.height+").");return C}return C}function k(C){return C.generateMipmaps}function I(C){J.generateMipmap(C)}function P(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function f(C,M,g,YJ,ZJ,VJ=!1){if(C!==null){if(J[C]!==void 0)return J[C];nJ("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let MJ;if(YJ){if(MJ=Q.get("EXT_texture_norm16"),!MJ)nJ("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=M;if(M===J.RED){if(g===J.FLOAT)i=J.R32F;if(g===J.HALF_FLOAT)i=J.R16F;if(g===J.UNSIGNED_BYTE)i=J.R8;if(g===J.UNSIGNED_SHORT&&MJ)i=MJ.R16_EXT;if(g===J.SHORT&&MJ)i=MJ.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.R8UI;if(g===J.UNSIGNED_SHORT)i=J.R16UI;if(g===J.UNSIGNED_INT)i=J.R32UI;if(g===J.BYTE)i=J.R8I;if(g===J.SHORT)i=J.R16I;if(g===J.INT)i=J.R32I}if(M===J.RG){if(g===J.FLOAT)i=J.RG32F;if(g===J.HALF_FLOAT)i=J.RG16F;if(g===J.UNSIGNED_BYTE)i=J.RG8;if(g===J.UNSIGNED_SHORT&&MJ)i=MJ.RG16_EXT;if(g===J.SHORT&&MJ)i=MJ.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RG8UI;if(g===J.UNSIGNED_SHORT)i=J.RG16UI;if(g===J.UNSIGNED_INT)i=J.RG32UI;if(g===J.BYTE)i=J.RG8I;if(g===J.SHORT)i=J.RG16I;if(g===J.INT)i=J.RG32I}if(M===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RGB8UI;if(g===J.UNSIGNED_SHORT)i=J.RGB16UI;if(g===J.UNSIGNED_INT)i=J.RGB32UI;if(g===J.BYTE)i=J.RGB8I;if(g===J.SHORT)i=J.RGB16I;if(g===J.INT)i=J.RGB32I}if(M===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(g===J.UNSIGNED_INT)i=J.RGBA32UI;if(g===J.BYTE)i=J.RGBA8I;if(g===J.SHORT)i=J.RGBA16I;if(g===J.INT)i=J.RGBA32I}if(M===J.RGB){if(g===J.UNSIGNED_SHORT&&MJ)i=MJ.RGB16_EXT;if(g===J.SHORT&&MJ)i=MJ.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(M===J.RGBA){let JJ=VJ?aZ:q0.getTransfer(ZJ);if(g===J.FLOAT)i=J.RGBA32F;if(g===J.HALF_FLOAT)i=J.RGBA16F;if(g===J.UNSIGNED_BYTE)i=JJ===k0?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&MJ)i=MJ.RGBA16_EXT;if(g===J.SHORT&&MJ)i=MJ.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function R(C,M){let g;if(C){if(M===null||M===x8||M===e8)g=J.DEPTH24_STENCIL8;else if(M===D8)g=J.DEPTH32F_STENCIL8;else if(M===O7)g=J.DEPTH24_STENCIL8,nJ("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===x8||M===e8)g=J.DEPTH_COMPONENT24;else if(M===D8)g=J.DEPTH_COMPONENT32F;else if(M===O7)g=J.DEPTH_COMPONENT16;return g}function B(C,M){if(k(C)===!0||C.isFramebufferTexture&&C.minFilter!==y8&&C.minFilter!==u9)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function w(C){let M=new WeakRef(C);Z.get(C).__ref=M,L.add(M),A.register(C,M,M)}function d(C){let M=Z.get(C).__ref;if(M===void 0)return;L.delete(M),A.unregister(M)}function v(C){e(C.target)}function u(C){T(C.target)}function e(C){if(C.removeEventListener("dispose",v),d(C),WJ(C),C.isVideoTexture)q.delete(C);if(C.isHTMLTexture)G.delete(C)}function T(C){C.removeEventListener("dispose",u),d(C),RJ(C)}function a(){for(let C of L){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)T(M);else e(M)}L.clear(),G.clear()}function WJ(C){let M=Z.get(C);if(M.__webglInit===void 0)return;let g=C.source,YJ=O.get(g);if(YJ){let ZJ=YJ[M.__cacheKey];if(ZJ.usedTimes--,ZJ.usedTimes===0)l(C);if(Object.keys(YJ).length===0)O.delete(g)}Z.remove(C)}function l(C){let M=Z.get(C);J.deleteTexture(M.__webglTexture);let g=C.source,YJ=O.get(g);delete YJ[M.__cacheKey],Y.memory.textures--}function RJ(C){let M=Z.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let g=C.depthTexture;if(g&&g.renderTarget===C)e(g);if(C.isWebGLCubeRenderTarget)for(let ZJ=0;ZJ<6;ZJ++){if(Array.isArray(M.__webglFramebuffer[ZJ]))for(let VJ=0;VJ<M.__webglFramebuffer[ZJ].length;VJ++)J.deleteFramebuffer(M.__webglFramebuffer[ZJ][VJ]);else J.deleteFramebuffer(M.__webglFramebuffer[ZJ]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[ZJ])}else{if(Array.isArray(M.__webglFramebuffer))for(let ZJ=0;ZJ<M.__webglFramebuffer.length;ZJ++)J.deleteFramebuffer(M.__webglFramebuffer[ZJ]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ZJ=0;ZJ<M.__webglColorRenderbuffer.length;ZJ++)if(M.__webglColorRenderbuffer[ZJ])J.deleteRenderbuffer(M.__webglColorRenderbuffer[ZJ])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let YJ=C.textures;for(let ZJ=0,VJ=YJ.length;ZJ<VJ;ZJ++){let MJ=Z.get(YJ[ZJ]);if(MJ.__webglTexture)J.deleteTexture(MJ.__webglTexture),Y.memory.textures--;Z.remove(YJ[ZJ])}Z.remove(C)}let r=0;function XJ(){r=0}function OJ(){return r}function jJ(C){r=C}function $J(){let C=r;if(C>=K.maxTextures)nJ("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+K.maxTextures);return r+=1,C}function NJ(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function CJ(C,M){let g=Z.get(C);if(C.isVideoTexture)dJ(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&g.__version!==C.version){let YJ=C.image;if(YJ===null)nJ("WebGLRenderer: Texture marked for update but no image data found.");else if(YJ.complete===!1)nJ("WebGLRenderer: Texture marked for update but image is incomplete");else{M9(g,C,M);return}}else if(C.isExternalTexture)g.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+M)}function uJ(C,M){let g=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&g.__version!==C.version){M9(g,C,M);return}else if(C.isExternalTexture)g.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+M)}function lJ(C,M){let g=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&g.__version!==C.version){M9(g,C,M);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+M)}function SJ(C,M){let g=Z.get(C);if(C.version>0&&g.__version!==C.version){U9(g,C,M);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+M)}let F0={[N7]:J.REPEAT,[zQ]:J.CLAMP_TO_EDGE,[bY]:J.MIRRORED_REPEAT},Q0={[y8]:J.NEAREST,[gY]:J.NEAREST_MIPMAP_NEAREST,[F7]:J.NEAREST_MIPMAP_LINEAR,[u9]:J.LINEAR,[kQ]:J.LINEAR_MIPMAP_NEAREST,[h8]:J.LINEAR_MIPMAP_LINEAR},oJ={[iY]:J.NEVER,[eZ]:J.ALWAYS,[oY]:J.LESS,[rZ]:J.LEQUAL,[aY]:J.EQUAL,[tZ]:J.GEQUAL,[rY]:J.GREATER,[tY]:J.NOTEQUAL};function _0(C,M){if(M.type===D8&&Q.has("OES_texture_float_linear")===!1&&(M.magFilter===u9||M.magFilter===kQ||M.magFilter===F7||M.magFilter===h8||M.minFilter===u9||M.minFilter===kQ||M.minFilter===F7||M.minFilter===h8))nJ("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,F0[M.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,F0[M.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,F0[M.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,Q0[M.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,Q0[M.minFilter]),M.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,oJ[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===y8)return;if(M.minFilter!==F7&&M.minFilter!==h8)return;if(M.type===D8&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||Z.get(M).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,K.getMaxAnisotropy())),Z.get(M).__currentAnisotropy=M.anisotropy}}}function H0(C,M){let g=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",v),w(M);let YJ=M.source,ZJ=O.get(YJ);if(ZJ===void 0)ZJ={},O.set(YJ,ZJ);let VJ=NJ(M);if(VJ!==C.__cacheKey){if(ZJ[VJ]===void 0)ZJ[VJ]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;ZJ[VJ].usedTimes++;let MJ=ZJ[C.__cacheKey];if(MJ!==void 0){if(ZJ[C.__cacheKey].usedTimes--,MJ.usedTimes===0)l(M)}C.__cacheKey=VJ,C.__webglTexture=ZJ[VJ].texture}return g}function g0(C,M,g){return Math.floor(Math.floor(C/g)/M)}function S0(C,M,g,YJ){let VJ=C.updateRanges;if(VJ.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,g,YJ,M.data);else{VJ.sort((j,t)=>j.start-t.start);let MJ=0;for(let j=1;j<VJ.length;j++){let t=VJ[MJ],o=VJ[j],EJ=t.start+t.count,S=g0(o.start,M.width,4),HJ=g0(t.start,M.width,4);if(o.start<=EJ+1&&S===HJ&&g0(o.start+o.count-1,M.width,4)===S)t.count=Math.max(t.count,o.start+o.count-t.start);else++MJ,VJ[MJ]=o}VJ.length=MJ+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),JJ=$.getParameter(J.UNPACK_SKIP_PIXELS),FJ=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let j=0,t=VJ.length;j<t;j++){let o=VJ[j],EJ=Math.floor(o.start/4),S=Math.ceil(o.count/4),HJ=EJ%M.width,PJ=Math.floor(EJ/M.width),_J=S,DJ=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,HJ),$.pixelStorei(J.UNPACK_SKIP_ROWS,PJ),$.texSubImage2D(J.TEXTURE_2D,0,HJ,PJ,_J,1,g,YJ,M.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,JJ),$.pixelStorei(J.UNPACK_SKIP_ROWS,FJ)}}function M9(C,M,g){let YJ=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)YJ=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)YJ=J.TEXTURE_3D;let ZJ=H0(C,M),VJ=M.source;$.bindTexture(YJ,C.__webglTexture,J.TEXTURE0+g);let MJ=Z.get(VJ);if(VJ.version!==MJ.__version||ZJ===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap!=="undefined"&&M.image instanceof ImageBitmap)===!1){let DJ=q0.getPrimaries(q0.workingColorSpace),hJ=M.colorSpace===Q6?null:q0.getPrimaries(M.colorSpace),cJ=M.colorSpace===Q6||DJ===hJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,cJ)}$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let JJ=_(M.image,!1,K.maxTextureSize);JJ=sJ(M,JJ);let FJ=W.convert(M.format,M.colorSpace),j=W.convert(M.type),t=f(M.internalFormat,FJ,j,M.normalized,M.colorSpace,M.isVideoTexture);_0(YJ,M);let o,EJ=M.mipmaps,S=M.isVideoTexture!==!0,HJ=MJ.__version===void 0||ZJ===!0,PJ=VJ.dataReady,_J=B(M,JJ);if(M.isDepthTexture){if(t=R(M.format===b8,M.type),HJ)if(S)$.texStorage2D(J.TEXTURE_2D,1,t,JJ.width,JJ.height);else $.texImage2D(J.TEXTURE_2D,0,t,JJ.width,JJ.height,0,FJ,j,null)}else if(M.isDataTexture)if(EJ.length>0){if(S&&HJ)$.texStorage2D(J.TEXTURE_2D,_J,t,EJ[0].width,EJ[0].height);for(let DJ=0,hJ=EJ.length;DJ<hJ;DJ++)if(o=EJ[DJ],S){if(PJ)$.texSubImage2D(J.TEXTURE_2D,DJ,0,0,o.width,o.height,FJ,j,o.data)}else $.texImage2D(J.TEXTURE_2D,DJ,t,o.width,o.height,0,FJ,j,o.data);M.generateMipmaps=!1}else if(S){if(HJ)$.texStorage2D(J.TEXTURE_2D,_J,t,JJ.width,JJ.height);if(PJ)S0(M,JJ,FJ,j)}else $.texImage2D(J.TEXTURE_2D,0,t,JJ.width,JJ.height,0,FJ,j,JJ.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(S&&HJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,_J,t,EJ[0].width,EJ[0].height,JJ.depth);for(let DJ=0,hJ=EJ.length;DJ<hJ;DJ++)if(o=EJ[DJ],M.format!==B8)if(FJ!==null)if(S){if(PJ)if(M.layerUpdates.size>0){let cJ=_K(o.width,o.height,M.format,M.type);for(let s of M.layerUpdates){let R0=o.data.subarray(s*cJ/o.data.BYTES_PER_ELEMENT,(s+1)*cJ/o.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,DJ,0,0,s,o.width,o.height,1,FJ,R0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,DJ,0,0,0,o.width,o.height,JJ.depth,FJ,o.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,DJ,t,o.width,o.height,JJ.depth,0,o.data,0,0);else nJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(S){if(PJ)$.texSubImage3D(J.TEXTURE_2D_ARRAY,DJ,0,0,0,o.width,o.height,JJ.depth,FJ,j,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,DJ,t,o.width,o.height,JJ.depth,0,FJ,j,o.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(S&&HJ)$.texStorage2D(J.TEXTURE_2D,_J,t,EJ[0].width,EJ[0].height);for(let DJ=0,hJ=EJ.length;DJ<hJ;DJ++)if(o=EJ[DJ],M.format!==B8)if(FJ!==null)if(S){if(PJ)$.compressedTexSubImage2D(J.TEXTURE_2D,DJ,0,0,o.width,o.height,FJ,o.data)}else $.compressedTexImage2D(J.TEXTURE_2D,DJ,t,o.width,o.height,0,o.data);else nJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(S){if(PJ)$.texSubImage2D(J.TEXTURE_2D,DJ,0,0,o.width,o.height,FJ,j,o.data)}else $.texImage2D(J.TEXTURE_2D,DJ,t,o.width,o.height,0,FJ,j,o.data)}else if(M.isDataArrayTexture)if(S){if(HJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,_J,t,JJ.width,JJ.height,JJ.depth);if(PJ)if(M.layerUpdates.size>0){let DJ=_K(JJ.width,JJ.height,M.format,M.type);for(let hJ of M.layerUpdates){let cJ=JJ.data.subarray(hJ*DJ/JJ.data.BYTES_PER_ELEMENT,(hJ+1)*DJ/JJ.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,hJ,JJ.width,JJ.height,1,FJ,j,cJ)}M.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,JJ.width,JJ.height,JJ.depth,FJ,j,JJ.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,t,JJ.width,JJ.height,JJ.depth,0,FJ,j,JJ.data);else if(M.isData3DTexture)if(S){if(HJ)$.texStorage3D(J.TEXTURE_3D,_J,t,JJ.width,JJ.height,JJ.depth);if(PJ)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,JJ.width,JJ.height,JJ.depth,FJ,j,JJ.data)}else $.texImage3D(J.TEXTURE_3D,0,t,JJ.width,JJ.height,JJ.depth,0,FJ,j,JJ.data);else if(M.isFramebufferTexture){if(HJ)if(S)$.texStorage2D(J.TEXTURE_2D,_J,t,JJ.width,JJ.height);else{let{width:DJ,height:hJ}=JJ;for(let cJ=0;cJ<_J;cJ++)$.texImage2D(J.TEXTURE_2D,cJ,t,DJ,hJ,0,FJ,j,null),DJ>>=1,hJ>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in J){let DJ=J.canvas;if(!DJ.hasAttribute("layoutsubtree"))DJ.setAttribute("layoutsubtree","true");if(JJ.parentNode!==DJ){DJ.appendChild(JJ),G.add(M),DJ.onpaint=(hJ)=>{let cJ=hJ.changedElements;for(let s of G)if(cJ.includes(s.image))s.needsUpdate=!0},DJ.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,JJ);else{let{RGBA:cJ,RGBA:s,UNSIGNED_BYTE:R0}=J;J.texElementImage2D(J.TEXTURE_2D,0,cJ,s,R0,JJ)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(EJ.length>0){if(S&&HJ){let DJ=d0(EJ[0]);$.texStorage2D(J.TEXTURE_2D,_J,t,DJ.width,DJ.height)}for(let DJ=0,hJ=EJ.length;DJ<hJ;DJ++)if(o=EJ[DJ],S){if(PJ)$.texSubImage2D(J.TEXTURE_2D,DJ,0,0,FJ,j,o)}else $.texImage2D(J.TEXTURE_2D,DJ,t,FJ,j,o);M.generateMipmaps=!1}else if(S){if(HJ){let DJ=d0(JJ);$.texStorage2D(J.TEXTURE_2D,_J,t,DJ.width,DJ.height)}if(PJ)$.texSubImage2D(J.TEXTURE_2D,0,0,0,FJ,j,JJ)}else $.texImage2D(J.TEXTURE_2D,0,t,FJ,j,JJ);if(k(M)&&M.mipmapsAutoUpdate===!0)I(YJ);if(MJ.__version=VJ.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function U9(C,M,g){if(M.image.length!==6)return;let YJ=H0(C,M),ZJ=M.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+g);let VJ=Z.get(ZJ);if(ZJ.version!==VJ.__version||YJ===!0){$.activeTexture(J.TEXTURE0+g);let MJ=q0.getPrimaries(q0.workingColorSpace),i=M.colorSpace===Q6?null:q0.getPrimaries(M.colorSpace),JJ=M.colorSpace===Q6||MJ===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,JJ);let FJ=M.isCompressedTexture||M.image[0].isCompressedTexture,j=M.image[0]&&M.image[0].isDataTexture,t=[];for(let s=0;s<6;s++){if(!FJ&&!j)t[s]=_(M.image[s],!0,K.maxCubemapSize);else t[s]=j?M.image[s].image:M.image[s];t[s]=sJ(M,t[s])}let o=t[0],EJ=W.convert(M.format,M.colorSpace),S=W.convert(M.type),HJ=f(M.internalFormat,EJ,S,M.normalized,M.colorSpace),PJ=M.isVideoTexture!==!0,_J=VJ.__version===void 0||YJ===!0,DJ=ZJ.dataReady,hJ=B(M,o);_0(J.TEXTURE_CUBE_MAP,M);let cJ;if(M.isDepthTexture){if(HJ=R(M.format===b8,M.type),_J)if(PJ)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,HJ,o.width,o.height);else for(let s=0;s<6;s++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,HJ,o.width,o.height,0,EJ,S,null)}else if(FJ){if(PJ&&_J)$.texStorage2D(J.TEXTURE_CUBE_MAP,hJ,HJ,o.width,o.height);for(let s=0;s<6;s++){cJ=t[s].mipmaps;for(let R0=0;R0<cJ.length;R0++){let p0=cJ[R0];if(M.format!==B8)if(EJ!==null)if(PJ){if(DJ)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0,0,0,p0.width,p0.height,EJ,p0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0,HJ,p0.width,p0.height,0,p0.data);else nJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(PJ){if(DJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0,0,0,p0.width,p0.height,EJ,S,p0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0,HJ,p0.width,p0.height,0,EJ,S,p0.data)}}}else{if(cJ=M.mipmaps,PJ&&_J){if(cJ.length>0)hJ++;let s=d0(t[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,hJ,HJ,s.width,s.height)}for(let s=0;s<6;s++)if(j){if(PJ){if(DJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,t[s].width,t[s].height,EJ,S,t[s].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,HJ,t[s].width,t[s].height,0,EJ,S,t[s].data);for(let R0=0;R0<cJ.length;R0++){let f0=cJ[R0].image[s].image;if(PJ){if(DJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0+1,0,0,f0.width,f0.height,EJ,S,f0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0+1,HJ,f0.width,f0.height,0,EJ,S,f0.data)}}else{if(PJ){if(DJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,EJ,S,t[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,HJ,EJ,S,t[s]);for(let R0=0;R0<cJ.length;R0++){let p0=cJ[R0];if(PJ){if(DJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0+1,0,0,EJ,S,p0.image[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,R0+1,HJ,EJ,S,p0.image[s])}}}if(k(M)&&M.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(VJ.__version=ZJ.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function l0(C,M,g,YJ,ZJ,VJ){let MJ=W.convert(g.format,g.colorSpace),i=W.convert(g.type),JJ=f(g.internalFormat,MJ,i,g.normalized,g.colorSpace),FJ=Z.get(M),j=Z.get(g);if(j.__renderTarget=M,!FJ.__hasExternalTextures){let t=Math.max(1,M.width>>VJ),o=Math.max(1,M.height>>VJ);if(ZJ===J.TEXTURE_3D||ZJ===J.TEXTURE_2D_ARRAY)$.texImage3D(ZJ,VJ,JJ,t,o,M.depth,0,MJ,i,null);else $.texImage2D(ZJ,VJ,JJ,t,o,0,MJ,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),A0(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,YJ,ZJ,j.__webglTexture,0,IJ(M));else if(ZJ===J.TEXTURE_2D||ZJ>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&ZJ<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,YJ,ZJ,j.__webglTexture,VJ);$.bindFramebuffer(J.FRAMEBUFFER,null)}function n0(C,M,g){if(J.bindRenderbuffer(J.RENDERBUFFER,C),M.depthBuffer){let YJ=M.depthTexture,ZJ=YJ&&YJ.isDepthTexture?YJ.type:null,VJ=R(M.stencilBuffer,ZJ),MJ=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(A0(M))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,IJ(M),VJ,M.width,M.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,IJ(M),VJ,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,VJ,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,MJ,J.RENDERBUFFER,C)}else{let YJ=M.textures;for(let ZJ=0;ZJ<YJ.length;ZJ++){let VJ=YJ[ZJ],MJ=W.convert(VJ.format,VJ.colorSpace),i=W.convert(VJ.type),JJ=f(VJ.internalFormat,MJ,i,VJ.normalized,VJ.colorSpace);if(A0(M))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,IJ(M),JJ,M.width,M.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,IJ(M),JJ,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,JJ,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function s0(C,M,g){let YJ=M.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ZJ=Z.get(M.depthTexture);ZJ.__renderTarget=M;let VJ=YJ?M.depthTexture.image[0]:M.depthTexture.image;if(!ZJ.__webglTexture||VJ.width!==M.width||VJ.height!==M.height)VJ.width=M.width,VJ.height=M.height,M.depthTexture.needsUpdate=!0;if(YJ)SJ(M.depthTexture,0);else CJ(M.depthTexture,0);let MJ=ZJ.__webglTexture,i=IJ(M),JJ=YJ?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,FJ=M.depthTexture.format===b8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===g6)if(A0(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,FJ,JJ,MJ,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,FJ,JJ,MJ,0);else if(M.depthTexture.format===b8)if(A0(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,FJ,JJ,MJ,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,FJ,JJ,MJ,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function D9(C){let M=Z.get(C),g=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let YJ=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(YJ){let ZJ=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,YJ.removeEventListener("dispose",ZJ)};YJ.addEventListener("dispose",ZJ),M.__depthDisposeCallback=ZJ}M.__boundDepthTexture=YJ}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(g)for(let YJ=0;YJ<6;YJ++)s0(M.__webglFramebuffer[YJ],C,YJ);else if(C.texture.mipmaps.length>0)s0(M.__webglFramebuffer[0],C,0);else s0(M.__webglFramebuffer,C,0);else if(g){M.__webglDepthbuffer=[];for(let YJ=0;YJ<6;YJ++)if($.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[YJ]),M.__webglDepthbuffer[YJ]===void 0)M.__webglDepthbuffer[YJ]=J.createRenderbuffer(),n0(M.__webglDepthbuffer[YJ],C,!1);else{let ZJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,VJ=M.__webglDepthbuffer[YJ];J.bindRenderbuffer(J.RENDERBUFFER,VJ),J.framebufferRenderbuffer(J.FRAMEBUFFER,ZJ,J.RENDERBUFFER,VJ)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),n0(M.__webglDepthbuffer,C,!1);else{let ZJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,VJ=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,VJ),J.framebufferRenderbuffer(J.FRAMEBUFFER,ZJ,J.RENDERBUFFER,VJ)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function T9(C,M,g){let YJ=Z.get(C);if(M!==void 0)l0(YJ.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)D9(C)}function b(C){let M=C.texture,g=Z.get(C),YJ=Z.get(M);C.addEventListener("dispose",u),w(C);let ZJ=C.textures,VJ=C.isWebGLCubeRenderTarget===!0,MJ=ZJ.length>1;if(!MJ){if(YJ.__webglTexture===void 0)YJ.__webglTexture=J.createTexture();YJ.__version=M.version,Y.memory.textures++}if(VJ){g.__webglFramebuffer=[];for(let i=0;i<6;i++)if(M.mipmaps.length>0){g.__webglFramebuffer[i]=[];for(let JJ=0;JJ<M.mipmaps.length;JJ++)g.__webglFramebuffer[i][JJ]=J.createFramebuffer()}else g.__webglFramebuffer[i]=J.createFramebuffer()}else{if(M.mipmaps.length>0){g.__webglFramebuffer=[];for(let i=0;i<M.mipmaps.length;i++)g.__webglFramebuffer[i]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(MJ)for(let i=0,JJ=ZJ.length;i<JJ;i++){let FJ=Z.get(ZJ[i]);if(FJ.__webglTexture===void 0)FJ.__webglTexture=J.createTexture(),Y.memory.textures++}if(C.samples>0&&A0(C)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let i=0;i<ZJ.length;i++){let JJ=ZJ[i];g.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[i]);let FJ=W.convert(JJ.format,JJ.colorSpace),j=W.convert(JJ.type),t=f(JJ.internalFormat,FJ,j,JJ.normalized,JJ.colorSpace,C.isXRRenderTarget===!0),o=IJ(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,t,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,g.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),n0(g.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(VJ){$.bindTexture(J.TEXTURE_CUBE_MAP,YJ.__webglTexture),_0(J.TEXTURE_CUBE_MAP,M);for(let i=0;i<6;i++)if(M.mipmaps.length>0)for(let JJ=0;JJ<M.mipmaps.length;JJ++)l0(g.__webglFramebuffer[i][JJ],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,JJ);else l0(g.__webglFramebuffer[i],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(k(M))I(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}else if(MJ){for(let i=0,JJ=ZJ.length;i<JJ;i++){let FJ=ZJ[i],j=Z.get(FJ),t=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)t=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(t,j.__webglTexture),_0(t,FJ),l0(g.__webglFramebuffer,C,FJ,J.COLOR_ATTACHMENT0+i,t,0),k(FJ))I(t)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)i=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,YJ.__webglTexture),_0(i,M),M.mipmaps.length>0)for(let JJ=0;JJ<M.mipmaps.length;JJ++)l0(g.__webglFramebuffer[JJ],C,M,J.COLOR_ATTACHMENT0,i,JJ);else l0(g.__webglFramebuffer,C,M,J.COLOR_ATTACHMENT0,i,0);if(k(M))I(i);else if(M.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)D9(C)}function S9(C){let M=C.textures;for(let g=0,YJ=M.length;g<YJ;g++){let ZJ=M[g];if(k(ZJ)&&ZJ.mipmapsAutoUpdate===!0){let VJ=P(C),MJ=Z.get(ZJ).__webglTexture;$.bindTexture(VJ,MJ),I(VJ),$.unbindTexture()}}}let L0=[];function v0(C){if(C.samples>0){if(A0(C)===!1){let{textures:M,width:g,height:YJ}=C,ZJ=J.COLOR_BUFFER_BIT,VJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,MJ=Z.get(C),i=M.length>1;if(i)for(let FJ=0;FJ<M.length;FJ++)$.bindFramebuffer(J.FRAMEBUFFER,MJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+FJ,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,MJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+FJ,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,MJ.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,MJ.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,MJ.__webglFramebuffer);for(let FJ=0;FJ<M.length;FJ++){if(C.resolveDepthBuffer){if(C.depthBuffer)ZJ|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ZJ|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,MJ.__webglColorRenderbuffer[FJ]);let j=Z.get(M[FJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j,0)}if(J.blitFramebuffer(0,0,g,YJ,0,0,g,YJ,ZJ,J.NEAREST),U===!0){if(L0.length=0,L0.push(J.COLOR_ATTACHMENT0+FJ),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)L0.push(VJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,L0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let FJ=0;FJ<M.length;FJ++){$.bindFramebuffer(J.FRAMEBUFFER,MJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+FJ,J.RENDERBUFFER,MJ.__webglColorRenderbuffer[FJ]);let j=Z.get(M[FJ]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,MJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+FJ,J.TEXTURE_2D,j,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,MJ.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&U){let M=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function IJ(C){return Math.min(K.maxSamples,C.samples)}function A0(C){let M=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dJ(C){let M=Y.render.frame;if(q.get(C)!==M)q.set(C,M),C.update()}function sJ(C,M){let{colorSpace:g,format:YJ,type:ZJ}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(g!==oZ&&g!==Q6)if(q0.getTransfer(g)===k0){if(YJ!==B8||ZJ!==r9)nJ("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else iJ("WebGLTextures: Unsupported texture color space:",g);return M}function d0(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)X.width=C.naturalWidth||C.width,X.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)X.width=C.displayWidth,X.height=C.displayHeight;else X.width=C.width,X.height=C.height;return X}this.allocateTextureUnit=$J,this.resetTextureUnits=XJ,this.getTextureUnits=OJ,this.setTextureUnits=jJ,this.setTexture2D=CJ,this.setTexture2DArray=uJ,this.setTexture3D=lJ,this.setTextureCube=SJ,this.rebindTextures=T9,this.setupRenderTarget=b,this.updateRenderTargetMipmap=S9,this.updateMultisampleRenderTarget=v0,this.setupDepthRenderbuffer=D9,this.setupFrameBufferTexture=l0,this.useMultisampledRTT=A0,this.dispose=a}function eE(J,Q){function $(Z,K=Q6){let W,Y=q0.getTransfer(K);if(Z===r9)return J.UNSIGNED_BYTE;if(Z===NZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===FZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===uY)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===lY)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===pY)return J.BYTE;if(Z===mY)return J.SHORT;if(Z===O7)return J.UNSIGNED_SHORT;if(Z===EZ)return J.INT;if(Z===x8)return J.UNSIGNED_INT;if(Z===D8)return J.FLOAT;if(Z===X8)return J.HALF_FLOAT;if(Z===dY)return J.ALPHA;if(Z===cY)return J.RGB;if(Z===B8)return J.RGBA;if(Z===g6)return J.DEPTH_COMPONENT;if(Z===b8)return J.DEPTH_STENCIL;if(Z===nY)return J.RED;if(Z===OZ)return J.RED_INTEGER;if(Z===J6)return J.RG;if(Z===RZ)return J.RG_INTEGER;if(Z===VZ)return J.RGBA_INTEGER;if(Z===CQ||Z===PQ||Z===TQ||Z===SQ)if(Y===k0)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===CQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===PQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===TQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===SQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===CQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===PQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===TQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===SQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===LZ||Z===MZ||Z===DZ||Z===BZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===LZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===MZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===DZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===BZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===AZ||Z===IZ||Z===_Z||Z===zZ||Z===kZ||Z===jQ||Z===CZ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===AZ||Z===IZ)return Y===k0?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===_Z)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===zZ)return W.COMPRESSED_R11_EAC;if(Z===kZ)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===jQ)return W.COMPRESSED_RG11_EAC;if(Z===CZ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===PZ||Z===TZ||Z===SZ||Z===jZ||Z===wZ||Z===fZ||Z===vZ||Z===yZ||Z===hZ||Z===xZ||Z===bZ||Z===gZ||Z===pZ||Z===mZ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===PZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===TZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===SZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===jZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===wZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===fZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===vZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===yZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===hZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===xZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===bZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===gZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===pZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===mZ)return Y===k0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===uZ||Z===lZ||Z===dZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===uZ)return Y===k0?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===lZ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===dZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===cZ||Z===nZ||Z===wQ||Z===sZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===cZ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===nZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===wQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===sZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===e8)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var JN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QN=`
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

}`;class rX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new cQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new C8({vertexShader:JN,fragmentShader:QN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new UJ(new k8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tX extends A8{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,Y="local-floor",H=1,U=null,X=null,q=null,G=null,E=null,O=null,L=typeof XRWebGLBinding!=="undefined",A=new rX,F={},N=Q.getContextAttributes(),_=null,k=null,I=[],P=[],f=new bJ,R=null,B=null,w=new z9;w.viewport=new x0;let d=new z9;d.viewport=new x0;let v=[w,d],u=new BK,e=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($J){let NJ=I[$J];if(NJ===void 0)NJ=new V7,I[$J]=NJ;return NJ.getTargetRaySpace()},this.getControllerGrip=function($J){let NJ=I[$J];if(NJ===void 0)NJ=new V7,I[$J]=NJ;return NJ.getGripSpace()},this.getHand=function($J){let NJ=I[$J];if(NJ===void 0)NJ=new V7,I[$J]=NJ;return NJ.getHandSpace()};function a($J){let NJ=P.indexOf($J.inputSource);if(NJ===-1)return;let CJ=I[NJ];if(CJ!==void 0)CJ.update($J.inputSource,$J.frame,U||W),CJ.dispatchEvent({type:$J.type,data:$J.inputSource})}function WJ(){Z.removeEventListener("select",a),Z.removeEventListener("selectstart",a),Z.removeEventListener("selectend",a),Z.removeEventListener("squeeze",a),Z.removeEventListener("squeezestart",a),Z.removeEventListener("squeezeend",a),Z.removeEventListener("end",WJ),Z.removeEventListener("inputsourceschange",l);for(let $J=0;$J<I.length;$J++){let NJ=P[$J];if(NJ===null)continue;P[$J]=null,I[$J].disconnect(NJ)}e=null,T=null,A.reset();for(let $J in F)delete F[$J];if(J.setRenderTarget(_),E=null,G=null,q=null,Z=null,k=null,jJ.stop(),$.isPresenting=!1,J.setPixelRatio(R),J.setSize(f.width,f.height,!1),B!==null){let $J=B.camera;$J.fov=B.fov,$J.zoom=B.zoom,$J.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($J){if(K=$J,$.isPresenting===!0)nJ("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($J){if(Y=$J,$.isPresenting===!0)nJ("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function($J){U=$J},this.getBaseLayer=function(){return G!==null?G:E},this.getBinding=function(){if(q===null&&L)q=new XRWebGLBinding(Z,Q);return q},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function($J){if(Z=$J,Z!==null){if(_=J.getRenderTarget(),Z.addEventListener("select",a),Z.addEventListener("selectstart",a),Z.addEventListener("selectend",a),Z.addEventListener("squeeze",a),Z.addEventListener("squeezestart",a),Z.addEventListener("squeezeend",a),Z.addEventListener("end",WJ),Z.addEventListener("inputsourceschange",l),N.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(f),!(L&&("createProjectionLayer"in XRWebGLBinding.prototype))){let CJ={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:K};E=new XRWebGLLayer(Z,Q,CJ),Z.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),k=new l9(E.framebufferWidth,E.framebufferHeight,{format:B8,type:r9,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let CJ=null,uJ=null,lJ=null;if(N.depth)lJ=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,CJ=N.stencil?b8:g6,uJ=N.stencil?e8:x8;let SJ={colorFormat:Q.RGBA8,depthFormat:lJ,scaleFactor:K};q=this.getBinding(),G=q.createProjectionLayer(SJ),Z.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),k=new l9(G.textureWidth,G.textureHeight,{format:B8,type:r9,depthTexture:new g8(G.textureWidth,G.textureHeight,uJ,void 0,void 0,void 0,void 0,void 0,void 0,CJ),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(H),U=null,W=await Z.requestReferenceSpace(Y),jJ.setContext(Z),jJ.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function l($J){for(let NJ=0;NJ<$J.removed.length;NJ++){let CJ=$J.removed[NJ],uJ=P.indexOf(CJ);if(uJ>=0)P[uJ]=null,I[uJ].disconnect(CJ)}for(let NJ=0;NJ<$J.added.length;NJ++){let CJ=$J.added[NJ],uJ=P.indexOf(CJ);if(uJ===-1){for(let SJ=0;SJ<I.length;SJ++)if(SJ>=P.length){P.push(CJ),uJ=SJ;break}else if(P[SJ]===null){P[SJ]=CJ,uJ=SJ;break}if(uJ===-1)break}let lJ=I[uJ];if(lJ)lJ.connect(CJ)}}function RJ($J,NJ){if(NJ===null)$J.matrixWorld.copy($J.matrix);else $J.matrixWorld.multiplyMatrices(NJ.matrixWorld,$J.matrix);$J.matrixWorldInverse.copy($J.matrixWorld).invert()}this.updateCamera=function($J){if(Z===null)return;let{near:NJ,far:CJ}=$J;if(A.texture!==null){if(A.depthNear>0)NJ=A.depthNear;if(A.depthFar>0)CJ=A.depthFar}if(u.near=d.near=w.near=NJ,u.far=d.far=w.far=CJ,e!==u.near||T!==u.far)Z.updateRenderState({depthNear:u.near,depthFar:u.far}),e=u.near,T=u.far;u.layers.mask=$J.layers.mask|6,w.layers.mask=u.layers.mask&-5,d.layers.mask=u.layers.mask&-3;let uJ=$J.parent,lJ=u.cameras;RJ(u,uJ);for(let SJ=0;SJ<lJ.length;SJ++)RJ(lJ[SJ],uJ);if(u.projectionMatrix.copy(w.projectionMatrix),u.projectionMatrixInverse.copy(w.projectionMatrixInverse),B===null&&$J.isPerspectiveCamera)B={camera:$J,fov:$J.fov,zoom:$J.zoom};r($J,u,uJ)};function r($J,NJ,CJ){if(CJ===null)$J.matrix.copy(NJ.matrixWorld);else $J.matrix.copy(CJ.matrixWorld),$J.matrix.invert(),$J.matrix.multiply(NJ.matrixWorld);if($J.matrix.decompose($J.position,$J.quaternion,$J.scale),$J.updateMatrixWorld(!0),$J.projectionMatrix.copy(NJ.projectionMatrix),$J.projectionMatrixInverse.copy(NJ.projectionMatrixInverse),$J.isPerspectiveCamera)$J.fov=AQ*2*Math.atan(1/$J.projectionMatrix.elements[5]),$J.zoom=1}this.getCamera=function(){return u},this.getFoveation=function(){if(G===null&&E===null)return;return H},this.setFoveation=function($J){if(H=$J,G!==null)G.fixedFoveation=$J;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=$J},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(u)},this.getCameraTexture=function($J){return F[$J]};let XJ=null;function OJ($J,NJ){if(X=NJ.getViewerPose(U||W),O=NJ,X!==null){let CJ=X.views;if(E!==null)J.setRenderTargetFramebuffer(k,E.framebuffer),J.setRenderTarget(k);let uJ=!1;if(CJ.length!==u.cameras.length)u.cameras.length=0,uJ=!0;for(let Q0=0;Q0<CJ.length;Q0++){let oJ=CJ[Q0],_0=null;if(E!==null)_0=E.getViewport(oJ);else{let g0=q.getViewSubImage(G,oJ);if(_0=g0.viewport,Q0===0)J.setRenderTargetTextures(k,g0.colorTexture,g0.depthStencilTexture),J.setRenderTarget(k)}let H0=v[Q0];if(H0===void 0)H0=new z9,H0.layers.enable(Q0),H0.viewport=new x0,v[Q0]=H0;if(H0.matrix.fromArray(oJ.transform.matrix),H0.matrix.decompose(H0.position,H0.quaternion,H0.scale),H0.projectionMatrix.fromArray(oJ.projectionMatrix),H0.projectionMatrixInverse.copy(H0.projectionMatrix).invert(),H0.viewport.set(_0.x,_0.y,_0.width,_0.height),Q0===0)u.matrix.copy(H0.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale);if(uJ===!0)u.cameras.push(H0)}let lJ=Z.enabledFeatures;if(lJ&&lJ.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&L){q=$.getBinding();let Q0=q.getDepthInformation(CJ[0]);if(Q0&&Q0.isValid&&Q0.texture)A.init(Q0,Z.renderState)}if(lJ&&lJ.includes("camera-access")&&L){J.state.unbindTexture(),q=$.getBinding();for(let Q0=0;Q0<CJ.length;Q0++){let oJ=CJ[Q0].camera;if(oJ){let _0=F[oJ];if(!_0)_0=new cQ,F[oJ]=_0;let H0=q.getCameraImage(oJ);_0.sourceTexture=H0}}}}for(let CJ=0;CJ<I.length;CJ++){let uJ=P[CJ],lJ=I[CJ];if(uJ!==null&&lJ!==void 0)lJ.update(uJ,NJ,U||W)}if(XJ)XJ($J,NJ);if(NJ.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:NJ});O=null}let jJ=new hX;jJ.setAnimationLoop(OJ),this.setAnimationLoop=function($J){XJ=$J},this.dispose=function(){}}}var $N=new P0,eX=new rJ;eX.set(-1,0,0,0,1,0,0,0,1);function ZN(J,Q){function $(F,N){if(F.matrixAutoUpdate===!0)F.updateMatrix();N.value.copy(F.matrix)}function Z(F,N){if(N.color.getRGB(F.fogColor.value,XK(J)),N.isFog)F.fogNear.value=N.near,F.fogFar.value=N.far;else if(N.isFogExp2)F.fogDensity.value=N.density}function K(F,N,_,k,I){if(N.isNodeMaterial)N.uniformsNeedUpdate=!1;else if(N.isMeshBasicMaterial)W(F,N);else if(N.isMeshLambertMaterial){if(W(F,N),N.envMap)F.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshToonMaterial)W(F,N),G(F,N);else if(N.isMeshPhongMaterial){if(W(F,N),q(F,N),N.envMap)F.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshStandardMaterial){if(W(F,N),E(F,N),N.isMeshPhysicalMaterial)O(F,N,I)}else if(N.isMeshMatcapMaterial)W(F,N),L(F,N);else if(N.isMeshDepthMaterial)W(F,N);else if(N.isMeshDistanceMaterial)W(F,N),A(F,N);else if(N.isMeshNormalMaterial)W(F,N);else if(N.isLineBasicMaterial){if(Y(F,N),N.isLineDashedMaterial)H(F,N)}else if(N.isPointsMaterial)U(F,N,_,k);else if(N.isSpriteMaterial)X(F,N);else if(N.isShadowMaterial)F.color.value.copy(N.color),F.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function W(F,N){if(F.opacity.value=N.opacity,N.color)F.diffuse.value.copy(N.color);if(N.emissive)F.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)F.map.value=N.map,$(N.map,F.mapTransform);if(N.alphaMap)F.alphaMap.value=N.alphaMap,$(N.alphaMap,F.alphaMapTransform);if(N.bumpMap){if(F.bumpMap.value=N.bumpMap,$(N.bumpMap,F.bumpMapTransform),F.bumpScale.value=N.bumpScale,N.side===C9)F.bumpScale.value*=-1}if(N.normalMap){if(F.normalMap.value=N.normalMap,$(N.normalMap,F.normalMapTransform),F.normalScale.value.copy(N.normalScale),N.side===C9)F.normalScale.value.negate()}if(N.displacementMap)F.displacementMap.value=N.displacementMap,$(N.displacementMap,F.displacementMapTransform),F.displacementScale.value=N.displacementScale,F.displacementBias.value=N.displacementBias;if(N.emissiveMap)F.emissiveMap.value=N.emissiveMap,$(N.emissiveMap,F.emissiveMapTransform);if(N.specularMap)F.specularMap.value=N.specularMap,$(N.specularMap,F.specularMapTransform);if(N.alphaTest>0)F.alphaTest.value=N.alphaTest;let _=Q.get(N),k=_.envMap,I=_.envMapRotation;if(k){if(F.envMap.value=k,F.envMapRotation.value.setFromMatrix4($N.makeRotationFromEuler(I)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(eX);F.reflectivity.value=N.reflectivity,F.ior.value=N.ior,F.refractionRatio.value=N.refractionRatio}if(N.lightMap)F.lightMap.value=N.lightMap,F.lightMapIntensity.value=N.lightMapIntensity,$(N.lightMap,F.lightMapTransform);if(N.aoMap)F.aoMap.value=N.aoMap,F.aoMapIntensity.value=N.aoMapIntensity,$(N.aoMap,F.aoMapTransform)}function Y(F,N){if(F.diffuse.value.copy(N.color),F.opacity.value=N.opacity,N.map)F.map.value=N.map,$(N.map,F.mapTransform)}function H(F,N){F.dashSize.value=N.dashSize,F.totalSize.value=N.dashSize+N.gapSize,F.scale.value=N.scale}function U(F,N,_,k){if(F.diffuse.value.copy(N.color),F.opacity.value=N.opacity,F.size.value=N.size*_,F.scale.value=k*0.5,N.map)F.map.value=N.map,$(N.map,F.uvTransform);if(N.alphaMap)F.alphaMap.value=N.alphaMap,$(N.alphaMap,F.alphaMapTransform);if(N.alphaTest>0)F.alphaTest.value=N.alphaTest}function X(F,N){if(F.diffuse.value.copy(N.color),F.opacity.value=N.opacity,F.rotation.value=N.rotation,N.map)F.map.value=N.map,$(N.map,F.mapTransform);if(N.alphaMap)F.alphaMap.value=N.alphaMap,$(N.alphaMap,F.alphaMapTransform);if(N.alphaTest>0)F.alphaTest.value=N.alphaTest}function q(F,N){F.specular.value.copy(N.specular),F.shininess.value=Math.max(N.shininess,0.0001)}function G(F,N){if(N.gradientMap)F.gradientMap.value=N.gradientMap}function E(F,N){if(F.metalness.value=N.metalness,N.metalnessMap)F.metalnessMap.value=N.metalnessMap,$(N.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=N.roughness,N.roughnessMap)F.roughnessMap.value=N.roughnessMap,$(N.roughnessMap,F.roughnessMapTransform);if(N.envMap)F.envMapIntensity.value=N.envMapIntensity}function O(F,N,_){if(F.ior.value=N.ior,N.diffuseRoughness>0){if(F.diffuseRoughness.value=N.diffuseRoughness,N.diffuseRoughnessMap)F.diffuseRoughnessMap.value=N.diffuseRoughnessMap,$(N.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(N.sheen>0){if(F.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),F.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)F.sheenColorMap.value=N.sheenColorMap,$(N.sheenColorMap,F.sheenColorMapTransform);if(N.sheenRoughnessMap)F.sheenRoughnessMap.value=N.sheenRoughnessMap,$(N.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(F.clearcoat.value=N.clearcoat,F.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)F.clearcoatMap.value=N.clearcoatMap,$(N.clearcoatMap,F.clearcoatMapTransform);if(N.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,$(N.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(F.clearcoatNormalMap.value=N.clearcoatNormalMap,$(N.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===C9)F.clearcoatNormalScale.value.negate()}}if(N.dispersion>0)F.dispersion.value=N.dispersion;if(N.retroreflectivity>0)F.retroreflectivity.value=N.retroreflectivity;if(N.iridescence>0){if(F.iridescence.value=N.iridescence,F.iridescenceIOR.value=N.iridescenceIOR,F.iridescenceThicknessMinimum.value=N.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=N.iridescenceThicknessMaximum,N.iridescenceMap)F.iridescenceMap.value=N.iridescenceMap,$(N.iridescenceMap,F.iridescenceMapTransform);if(N.iridescenceThicknessMap)F.iridescenceThicknessMap.value=N.iridescenceThicknessMap,$(N.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(N.transmission>0){if(F.transmission.value=N.transmission,F.transmissionSamplerMap.value=_.texture,F.transmissionSamplerSize.value.set(_.width,_.height),N.transmissionMap)F.transmissionMap.value=N.transmissionMap,$(N.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=N.thickness,N.thicknessMap)F.thicknessMap.value=N.thicknessMap,$(N.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=N.attenuationDistance,F.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(F.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)F.anisotropyMap.value=N.anisotropyMap,$(N.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=N.specularIntensity,F.specularColor.value.copy(N.specularColor),N.specularColorMap)F.specularColorMap.value=N.specularColorMap,$(N.specularColorMap,F.specularColorMapTransform);if(N.specularIntensityMap)F.specularIntensityMap.value=N.specularIntensityMap,$(N.specularIntensityMap,F.specularIntensityMapTransform)}function L(F,N){if(N.matcap)F.matcap.value=N.matcap}function A(F,N){let _=Q.get(N).light;F.referencePosition.value.setFromMatrixPosition(_.matrixWorld),F.nearDistance.value=_.shadow.camera.near,F.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function KN(J,Q,$,Z){let K={},W={};function Y(_,k){let I=k.program;Z.uniformBlockBinding(_,I,K[_.id])}function H(_,k){let I=K[_.id];if(I===void 0)L(_),I=U(_),K[_.id]=I,_.addEventListener("dispose",F);let P=k.program;Z.updateUBOMapping(_,P);let f=Q.render.frame;if(W[_.id]!==f)X(_),W[_.id]=f}function U(_){let k=J.createBuffer(),I=_.__size,P=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,I,P),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function X(_){let k=K[_.id],I=_.uniforms,P=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let f=0,R=I.length;f<R;f++){let B=I[f];if(Array.isArray(B))for(let w=0,d=B.length;w<d;w++)q(B[w],f,w,P);else q(B,f,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(_,k,I,P){if(E(_,k,I,P)===!0){let{__offset:f,value:R}=_;if(Array.isArray(R)){let B=0;for(let w=0;w<R.length;w++){let d=R[w],v=A(d,!0);G(d,_.__data,B),B+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else G(R,_.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,f,_.__data)}}function G(_,k,I){if(typeof _==="number"||typeof _==="boolean")k[I]=_;else if(_.isMatrix3)k[I]=_.elements[0],k[I+1]=_.elements[1],k[I+2]=_.elements[2],k[I+3]=0,k[I+4]=_.elements[3],k[I+5]=_.elements[4],k[I+6]=_.elements[5],k[I+7]=0,k[I+8]=_.elements[6],k[I+9]=_.elements[7],k[I+10]=_.elements[8],k[I+11]=0;else if(ArrayBuffer.isView(_))k.set(_.subarray(0,k.length-I),I);else _.toArray(k,I)}function E(_,k,I,P){let f=_.value,R=k+"_"+I;if(Array.isArray(f)){if(P[R]===void 0)P[R]=[];let B=P[R],w=!1;for(let d=0;d<f.length;d++)if(O(f[d],B,d)===!0)w=!0;return w}return O(f,P,R)}function O(_,k,I){if(k[I]===void 0){if(typeof _==="number"||typeof _==="boolean")k[I]=_;else if(ArrayBuffer.isView(_))k[I]=_.slice();else k[I]=_.clone();return!0}else{let P=k[I];if(typeof _==="number"||typeof _==="boolean"){if(P!==_)return k[I]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function L(_){let k=_.uniforms,I=0,P=16;for(let R=0,B=k.length;R<B;R++){let w=Array.isArray(k[R])?k[R]:[k[R]];for(let d=0,v=w.length;d<v;d++){let u=w[d],e=Array.isArray(u.value)?u.value:[u.value],T=Array.isArray(k[R])||Array.isArray(u.value),a=I;for(let l=0,RJ=e.length;l<RJ;l++){let r=e[l],XJ=A(r,T),OJ=I%P,jJ=OJ%XJ.boundary,$J=OJ+jJ;if(I+=jJ,$J!==0&&P-$J<XJ.storage)I+=P-$J;if(l===0)a=I;I+=XJ.storage}let WJ=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new WJ((I-a)/Float32Array.BYTES_PER_ELEMENT),u.__offset=a}}let f=I%P;if(f>0)I+=P-f;return _.__size=I,_.__cache={},this}function A(_,k){let I={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")I.boundary=4,I.storage=4;else if(_.isVector2)I.boundary=8,I.storage=8;else if(_.isVector3||_.isColor)I.boundary=16,I.storage=12;else if(_.isVector4)I.boundary=16,I.storage=16;else if(_.isMatrix3)I.boundary=16,I.storage=48;else if(_.isMatrix4)I.boundary=16,I.storage=64;else if(_.isTexture)nJ("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))I.boundary=16,I.storage=_.byteLength;else nJ("WebGLRenderer: Unsupported uniform value type.",_);if(k===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function F(_){let k=_.target;k.removeEventListener("dispose",F),J.deleteBuffer(K[k.id]),delete K[k.id],delete W[k.id]}function N(){for(let _ in K)J.deleteBuffer(K[_]);K={},W={}}return{bind:Y,update:H,dispose:N}}var WN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),H8=null;function YN(){if(H8===null)H8=new YK(WN,16,16,J6,X8),H8.name="DFG_LUT",H8.minFilter=u9,H8.magFilter=u9,H8.wrapS=zQ,H8.wrapT=zQ,H8.generateMipmaps=!1,H8.needsUpdate=!0;return H8}class PK{constructor(J={}){let{canvas:Q=eY(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:Y=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:U=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:G=!1,outputBufferType:E=r9}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let L=E,A=new Set([VZ,RZ,OZ]),F=new Set([r9,x8,O7,e8,NZ,FZ]),N=new Uint32Array(4),_=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},I=null,P=null,f=[],R=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Y8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,d=!1,v=null,u=null,e=null,T=null;this._outputColorSpace=$6;let a=0,WJ=0,l=null,RJ=-1,r=null,XJ=new x0,OJ=new x0,jJ=null,$J=new tJ(0),NJ=0,CJ=Q.width,uJ=Q.height,lJ=1,SJ=null,F0=null,Q0=new x0(0,0,CJ,uJ),oJ=new x0(0,0,CJ,uJ),_0=!1,H0=new r8,g0=new mQ,S0=!1,M9=!1,U9=new P0,l0=new x,n0=new x0,s0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D9=!1;function T9(){return l===null?lJ:1}let b=$;function S9(D,y){return Q.getContext(D,y)}let L0,v0,IJ,A0,dJ,sJ,d0,C,M,g,YJ,ZJ,VJ,MJ,i,JJ,FJ,j,t,o,EJ,S,HJ;try{let D={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:H,preserveDrawingBuffer:U,powerPreference:X,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${KY}`);if(Q.addEventListener("webglcontextlost",DJ,!1),Q.addEventListener("webglcontextrestored",hJ,!1),Q.addEventListener("webglcontextcreationerror",cJ,!1),b===null){if(b=S9("webgl2",D),b===null)if(S9("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}PJ()}catch(D){throw Q.removeEventListener("webglcontextlost",DJ,!1),Q.removeEventListener("webglcontextrestored",hJ,!1),Q.removeEventListener("webglcontextcreationerror",cJ,!1),iJ("WebGLRenderer: "+D.message),D}function PJ(){if(L0=new VG(b),L0.init(),EJ=new eE(b,L0),v0=new YG(b,L0,J,EJ),IJ=new rE(b,L0),v0.reversedDepthBuffer&&G)IJ.buffers.depth.setReversed(!0);u=b.createFramebuffer(),e=b.createFramebuffer(),T=b.createFramebuffer(),A0=new DG(b),dJ=new xE,sJ=new tE(b,L0,IJ,dJ,v0,EJ,A0),d0=new RG(w),C=new A5(b),S=new KG(b,C),M=new LG(b,C,A0,S),g=new AG(b,M,C,S,A0),j=new BG(b,v0,sJ),i=new XG(dJ),YJ=new hE(w,d0,L0,v0,S,i),ZJ=new ZN(w,dJ),VJ=new gE,MJ=new cE(L0),FJ=new ZG(w,d0,IJ,g,O,H),JJ=new aE(w,g,v0),HJ=new KN(b,A0,v0,IJ),t=new WG(b,L0,A0),o=new MG(b,L0,A0),A0.programs=YJ.programs,w.capabilities=v0,w.extensions=L0,w.properties=dJ,w.renderLists=VJ,w.shadowMap=JJ,w.state=IJ,w.info=A0}if(L!==r9)B=new _G(L,Q.width,Q.height,Y,Z,K);let _J=new tX(w,b);this.xr=_J,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let D=L0.get("WEBGL_lose_context");if(D)D.loseContext()},this.forceContextRestore=function(){let D=L0.get("WEBGL_lose_context");if(D)D.restoreContext()},this.getPixelRatio=function(){return lJ},this.setPixelRatio=function(D){if(D===void 0)return;lJ=D,this.setSize(CJ,uJ,!1)},this.getSize=function(D){return D.set(CJ,uJ)},this.setSize=function(D,y,n=!0){if(_J.isPresenting){nJ("WebGLRenderer: Can't change size while VR device is presenting.");return}if(CJ=D,uJ=y,Q.width=Math.floor(D*lJ),Q.height=Math.floor(y*lJ),n===!0)Q.style.width=D+"px",Q.style.height=y+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,D,y)},this.getDrawingBufferSize=function(D){return D.set(CJ*lJ,uJ*lJ).floor()},this.setDrawingBufferSize=function(D,y,n){CJ=D,uJ=y,lJ=n,Q.width=Math.floor(D*n),Q.height=Math.floor(y*n),this.setViewport(0,0,D,y)},this.setEffects=function(D){if(L===r9){iJ("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let y=0;y<D.length;y++)if(D[y].isOutputPass===!0){nJ("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(XJ)},this.getViewport=function(D){return D.copy(Q0)},this.setViewport=function(D,y,n,p){if(D.isVector4)Q0.set(D.x,D.y,D.z,D.w);else Q0.set(D,y,n,p);IJ.viewport(XJ.copy(Q0).multiplyScalar(T9()).round())},this.getScissor=function(D){return D.copy(oJ)},this.setScissor=function(D,y,n,p){if(D.isVector4)oJ.set(D.x,D.y,D.z,D.w);else oJ.set(D,y,n,p);IJ.scissor(OJ.copy(oJ).multiplyScalar(T9()).round())},this.getScissorTest=function(){return _0},this.setScissorTest=function(D){IJ.setScissorTest(_0=D)},this.setOpaqueSort=function(D){SJ=D},this.setTransparentSort=function(D){F0=D},this.getClearColor=function(D){return D.copy(FJ.getClearColor())},this.setClearColor=function(){FJ.setClearColor(...arguments)},this.getClearAlpha=function(){return FJ.getClearAlpha()},this.setClearAlpha=function(){FJ.setClearAlpha(...arguments)},this.clear=function(D=!0,y=!0,n=!0){let p=0;if(D){let h=!1;if(l!==null){let BJ=l.texture.format;h=A.has(BJ)}if(h){let BJ=l.texture.type,wJ=F.has(BJ),LJ=FJ.getClearColor(),zJ=FJ.getClearAlpha(),yJ=LJ.r,aJ=LJ.g,K0=LJ.b;if(wJ)N[0]=yJ,N[1]=aJ,N[2]=K0,N[3]=zJ,b.clearBufferuiv(b.COLOR,0,N);else _[0]=yJ,_[1]=aJ,_[2]=K0,_[3]=zJ,b.clearBufferiv(b.COLOR,0,_)}else p|=b.COLOR_BUFFER_BIT}if(y)p|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(n)p|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)b.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),v=D},this.dispose=function(){Q.removeEventListener("webglcontextlost",DJ,!1),Q.removeEventListener("webglcontextrestored",hJ,!1),Q.removeEventListener("webglcontextcreationerror",cJ,!1),FJ.dispose(),VJ.dispose(),MJ.dispose(),sJ.dispose(),dJ.dispose(),d0.dispose(),g.dispose(),M.dispose(),S.dispose(),HJ.dispose(),YJ.dispose(),_J.dispose(),_J.removeEventListener("sessionstart",b7),_J.removeEventListener("sessionend",g7),G8.stop()};function DJ(D){D.preventDefault(),X7("WebGLRenderer: Context Lost."),d=!0}function hJ(){X7("WebGLRenderer: Context Restored."),d=!1;let D=A0.autoReset,y=JJ.enabled,n=JJ.autoUpdate,p=JJ.needsUpdate,h=JJ.type;PJ(),A0.autoReset=D,JJ.enabled=y,JJ.autoUpdate=n,JJ.needsUpdate=p,JJ.type=h}function cJ(D){iJ("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function s(D){let y=D.target;y.removeEventListener("dispose",s),R0(y)}function R0(D){p0(D),dJ.remove(D)}function p0(D){let y=dJ.get(D).programs;if(y!==void 0){if(y.forEach(function(n){YJ.releaseProgram(n)}),D.isShaderMaterial)YJ.releaseShaderCache(D)}}this.renderBufferDirect=function(D,y,n,p,h,BJ){if(y===null)y=s0;let wJ=h.isMesh&&h.matrixWorld.determinantAffine()<0,LJ=A$(D,y,n,p,h);IJ.setMaterial(p,wJ);let zJ=n.index,yJ=1;if(p.wireframe===!0){if(zJ=M.getWireframeAttribute(n),zJ===void 0)return;yJ=2}let aJ=n.drawRange,K0=n.attributes.position,TJ=aJ.start*yJ,W0=(aJ.start+aJ.count)*yJ;if(BJ!==null)TJ=Math.max(TJ,BJ.start*yJ),W0=Math.min(W0,(BJ.start+BJ.count)*yJ);if(zJ!==null)TJ=Math.max(TJ,0),W0=Math.min(W0,zJ.count);else if(K0!==void 0&&K0!==null)TJ=Math.max(TJ,0),W0=Math.min(W0,K0.count);let y0=W0-TJ;if(y0<0||y0===1/0)return;S.setup(h,p,LJ,n,zJ);let D0,M0=t;if(zJ!==null)D0=C.get(zJ),M0=o,M0.setIndex(D0);if(h.isMesh)if(p.wireframe===!0)IJ.setLineWidth(p.wireframeLinewidth*T9()),M0.setMode(b.LINES);else M0.setMode(b.TRIANGLES);else if(h.isLine){let e0=p.linewidth;if(e0===void 0)e0=1;if(IJ.setLineWidth(e0*T9()),h.isLineSegments)M0.setMode(b.LINES);else if(h.isLineLoop)M0.setMode(b.LINE_LOOP);else M0.setMode(b.LINE_STRIP)}else if(h.isPoints)M0.setMode(b.POINTS);else if(h.isSprite)M0.setMode(b.TRIANGLES);if(h.isBatchedMesh)if(!L0.get("WEBGL_multi_draw")){let{_multiDrawStarts:e0,_multiDrawCounts:fJ,_multiDrawCount:W9}=h,Y0=zJ?C.get(zJ).bytesPerElement:1,t9=dJ.get(p).currentProgram.getUniforms();for(let J9=0;J9<W9;J9++)t9.setValue(b,"_gl_DrawID",J9),M0.render(e0[J9]/Y0,fJ[J9])}else M0.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)M0.renderInstances(TJ,y0,h.count);else if(n.isInstancedBufferGeometry){let e0=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,fJ=Math.min(n.instanceCount,e0);M0.renderInstances(TJ,y0,fJ)}else M0.render(TJ,y0)};function f0(D,y,n,p){if(v!==null&&D.isNodeMaterial)v.setObject(p,D);if(S0===!0)i.setState(D,n,!1);if(D.transparent===!0&&D.side===F9&&D.forceSinglePass===!1)D.side=C9,D.needsUpdate=!0,u8(D,y,p),D.side=h6,D.needsUpdate=!0,u8(D,y,p),D.side=F9;else u8(D,y,p)}this.compile=function(D,y,n=null){if(n===null)n=D;if(v!==null)v.renderStart(D,y,n);if(P=MJ.get(n),P.init(y),R.push(P),n.traverseVisible(function(h){if(h.isLight&&h.layers.test(y.layers)){if(P.pushLight(h),h.castShadow)P.pushShadow(h)}}),D!==n)D.traverseVisible(function(h){if(h.isLight&&h.layers.test(y.layers)){if(P.pushLight(h),h.castShadow)P.pushShadow(h)}});if(P.setupLights(),v!==null)v.updateLights(P.state.lightsArray);if(M9=this.localClippingEnabled,S0=i.init(this.clippingPlanes,M9),S0===!0)i.setGlobalState(this.clippingPlanes,y);if(v!==null)JJ.render(P.state.shadowsArray,n,y);let p=new Set;if(D.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let BJ=h.material;if(BJ)if(Array.isArray(BJ))for(let wJ=0;wJ<BJ.length;wJ++){let LJ=BJ[wJ];f0(LJ,n,y,h),p.add(LJ)}else f0(BJ,n,y,h),p.add(BJ)}),P=R.pop(),v!==null)v.renderEnd();return p},this.compileAsync=function(D,y,n=null){let p=this.compile(D,y,n);return new Promise((h)=>{function BJ(){if(p.forEach(function(wJ){let zJ=dJ.get(wJ).currentProgram;if(zJ===void 0||zJ.isReady())p.delete(wJ)}),p.size===0){h(D);return}setTimeout(BJ,10)}if(L0.get("KHR_parallel_shader_compile")!==null)BJ();else setTimeout(BJ,10)})};let c9=null;function x7(D){if(c9)c9(D)}function b7(){G8.stop()}function g7(){G8.start()}let G8=new hX;if(G8.setAnimationLoop(x7),typeof self!=="undefined")G8.setContext(self);this.setAnimationLoop=function(D){c9=D,_J.setAnimationLoop(D),D===null?G8.stop():G8.start()},_J.addEventListener("sessionstart",b7),_J.addEventListener("sessionend",g7),this.render=function(D,y){if(y!==void 0&&y.isCamera!==!0){iJ("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(d===!0)return;if(v!==null)v.renderStart(D,y);let n=_J.enabled===!0&&_J.isPresenting===!0,p=B!==null&&(l===null||n)&&B.begin(w,l);if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(_J.enabled===!0&&_J.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(_J.cameraAutoUpdate===!0)_J.updateCamera(y);y=_J.getCamera()}if(D.isScene===!0)D.onBeforeRender(w,D,y,l);if(P=MJ.get(D,R.length),P.init(y),P.state.textureUnits=sJ.getTextureUnits(),R.push(P),U9.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera)g0.setFromArrayCamera(y);else H0.setFromProjectionMatrix(U9,QK,y.reversedDepth);if(M9=this.localClippingEnabled,S0=i.init(this.clippingPlanes,M9),I=VJ.get(D,f.length),I.init(),f.push(I),this.info.render.frame++,_J.enabled===!0&&_J.isPresenting===!0){let wJ=w.xr.getDepthSensingMesh();if(wJ!==null)s6(wJ,y,-1/0,w.sortObjects)}if(s6(D,y,0,w.sortObjects),I.finish(),v!==null)v.updateLights(P.state.lightsArray);if(w.sortObjects===!0)I.sort(SJ,F0);if(D9=_J.enabled===!1||_J.isPresenting===!1||_J.hasDepthSensing()===!1,D9)FJ.addToRenderList(I,D);if(this.info.autoReset===!0)this.info.reset();if(S0===!0)i.beginShadows();let h=P.state.shadowsArray;if(JJ.render(h,D,y),S0===!0)i.endShadows();if((p&&B.hasRenderPass())===!1){let{opaque:wJ,transmissive:LJ}=I;if(P.setupLights(),y.isArrayCamera){let zJ=y.cameras;if(LJ.length>0)for(let yJ=0,aJ=zJ.length;yJ<aJ;yJ++){let K0=zJ[yJ];m7(wJ,LJ,D,K0)}if(D9)FJ.render(D);for(let yJ=0,aJ=zJ.length;yJ<aJ;yJ++){let K0=zJ[yJ];p7(I,D,K0,K0.viewport)}}else{if(LJ.length>0)m7(wJ,LJ,D,y);if(D9)FJ.render(D);p7(I,D,y)}}if(l!==null&&WJ===0)sJ.updateMultisampleRenderTarget(l),sJ.updateRenderTargetMipmap(l);if(p)B.end(w);if(D.isScene===!0)D.onAfterRender(w,D,y);if(S.resetDefaultState(),RJ=-1,r=null,R.pop(),R.length>0){if(P=R[R.length-1],sJ.setTextureUnits(P.state.textureUnits),S0===!0)i.setGlobalState(w.clippingPlanes,P.state.camera)}else P=null;if(f.pop(),f.length>0)I=f[f.length-1];else I=null;if(v!==null)v.renderEnd()};function s6(D,y,n,p){if(D.visible===!1)return;if(D.layers.test(y.layers)){if(D.isGroup)n=D.renderOrder;else if(D.isLOD){if(D.autoUpdate===!0)D.update(y)}else if(D.isLight){if(P.pushLight(D),D.castShadow)P.pushShadow(D)}else if(D.isSprite){let wJ=y.isArrayCamera?g0:H0;if(!D.frustumCulled||D.intersectsFrustum(wJ)){if(p)n0.setFromMatrixPosition(D.matrixWorld).applyMatrix4(U9);let LJ=g.update(D),zJ=D.material;if(zJ.visible)I.push(D,LJ,zJ,n,n0.z,null,y)}}else if(D.isMesh||D.isLine||D.isPoints){let wJ=y.isArrayCamera?g0:H0;if(!D.frustumCulled||D.intersectsFrustum(wJ)){let LJ=g.update(D),zJ=D.material;if(p){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();n0.copy(D.boundingSphere.center)}else{if(LJ.boundingSphere===null)LJ.computeBoundingSphere();n0.copy(LJ.boundingSphere.center)}n0.applyMatrix4(D.matrixWorld).applyMatrix4(U9)}if(Array.isArray(zJ)){let yJ=LJ.groups;for(let aJ=0,K0=yJ.length;aJ<K0;aJ++){let TJ=yJ[aJ],W0=zJ[TJ.materialIndex];if(W0&&W0.visible)I.push(D,LJ,W0,n,n0.z,TJ,y)}}else if(zJ.visible)I.push(D,LJ,zJ,n,n0.z,null,y)}}}let BJ=D.children;for(let wJ=0,LJ=BJ.length;wJ<LJ;wJ++)s6(BJ[wJ],y,n,p)}function p7(D,y,n,p){let{opaque:h,transmissive:BJ,transparent:wJ}=D;if(P.setupLightsView(n),S0===!0)i.setGlobalState(w.clippingPlanes,n);if(p)IJ.viewport(XJ.copy(p));if(h.length>0)F6(h,y,n);if(BJ.length>0)F6(BJ,y,n);if(wJ.length>0)F6(wJ,y,n);IJ.buffers.depth.setTest(!0),IJ.buffers.depth.setMask(!0),IJ.buffers.color.setMask(!0),IJ.setPolygonOffset(!1)}function m7(D,y,n,p){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[p.id]===void 0){let TJ=L0.has("EXT_color_buffer_half_float")||L0.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[p.id]=new l9(1,1,{generateMipmaps:!0,type:TJ?X8:r9,minFilter:h8,samples:Math.max(4,v0.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q0.workingColorSpace})}let BJ=P.state.transmissionRenderTarget[p.id],wJ=p.viewport||XJ;BJ.setSize(wJ.z*w.transmissionResolutionScale,wJ.w*w.transmissionResolutionScale);let LJ=w.getRenderTarget(),zJ=w.getActiveCubeFace(),yJ=w.getActiveMipmapLevel();if(w.setRenderTarget(BJ),w.getClearColor($J),NJ=w.getClearAlpha(),NJ<1)w.setClearColor(16777215,0.5);if(w.clear(),D9)FJ.render(n);let aJ=w.toneMapping;w.toneMapping=Y8;let K0=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(P.setupLightsView(p),S0===!0)i.setGlobalState(w.clippingPlanes,p);if(F6(D,n,p),sJ.updateMultisampleRenderTarget(BJ),sJ.updateRenderTargetMipmap(BJ),L0.has("WEBGL_multisampled_render_to_texture")===!1){let TJ=!1;for(let W0=0,y0=y.length;W0<y0;W0++){let D0=y[W0],{object:M0,geometry:e0,material:fJ,group:W9}=D0;if(fJ.side===F9&&M0.layers.test(p.layers)){let Y0=fJ.side;fJ.side=C9,fJ.needsUpdate=!0,i6(M0,n,p,e0,fJ,W9),fJ.side=Y0,fJ.needsUpdate=!0,TJ=!0}}if(TJ===!0)sJ.updateMultisampleRenderTarget(BJ),sJ.updateRenderTargetMipmap(BJ)}if(w.setRenderTarget(LJ,zJ,yJ),w.setClearColor($J,NJ),K0!==void 0)p.viewport=K0;w.toneMapping=aJ}function F6(D,y,n){let p=y.isScene===!0?y.overrideMaterial:null;for(let h=0,BJ=D.length;h<BJ;h++){let wJ=D[h],{object:LJ,geometry:zJ,group:yJ}=wJ,aJ=wJ.material;if(aJ.allowOverride===!0&&p!==null)aJ=p;if(LJ.layers.test(n.layers))i6(LJ,y,n,zJ,aJ,yJ)}}function i6(D,y,n,p,h,BJ){if(v!==null&&h.isNodeMaterial)v.setObject(D,h);if(D.onBeforeRender(w,y,n,p,h,BJ),D.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),h.onBeforeRender(w,y,n,p,D,BJ),h.transparent===!0&&h.side===F9&&h.forceSinglePass===!1)h.side=C9,h.needsUpdate=!0,w.renderBufferDirect(n,y,p,h,D,BJ),h.side=h6,h.needsUpdate=!0,w.renderBufferDirect(n,y,p,h,D,BJ),h.side=F9;else w.renderBufferDirect(n,y,p,h,D,BJ);D.onAfterRender(w,y,n,p,h,BJ)}function n9(D){let y=0;for(let n of D)if(n.texture!==null)y++;return y}function u8(D,y,n){if(y.isScene!==!0)y=s0;let p=dJ.get(D),h=P.state.lights,BJ=P.state.shadowsArray,wJ=h.state.version,LJ=YJ.getParameters(D,h.state,BJ,y,n,P.state.lightProbeGridArray),zJ=YJ.getProgramCacheKey(LJ),yJ=p.programs;p.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?y.environment:null,p.fog=y.fog;let aJ=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;if(p.envMap=d0.get(D.envMap||p.environment,aJ),p.envMapRotation=p.environment!==null&&D.envMap===null?y.environmentRotation:D.envMapRotation,yJ===void 0)D.addEventListener("dispose",s),yJ=new Map,p.programs=yJ,p.programVariants=new Map;let K0=yJ.get(zJ);if(K0!==void 0){if(p.currentProgram===K0&&p.lightsStateVersion===wJ)return s9(D,LJ),K0}else{if(LJ.uniforms=YJ.getUniforms(D),v!==null&&D.isNodeMaterial)v.build(D,n,LJ);D.onBeforeCompile(LJ,w),K0=YJ.acquireProgram(LJ,zJ),yJ.set(zJ,K0),p.uniforms=LJ.uniforms}let TJ=p.uniforms;if(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)TJ.clippingPlanes=i.uniform;if(s9(D,LJ),p.needsLights=l8(D),p.lightsStateVersion=wJ,p.needsLights)TJ.ambientLightColor.value=h.state.ambient,TJ.lightProbe.value=h.state.probe,TJ.sunLights.value=h.state.sun,TJ.sunLightShadows.value=h.state.sunShadow,TJ.directionalLights.value=h.state.directional,TJ.directionalLightShadows.value=h.state.directionalShadow,TJ.spotLights.value=h.state.spot,TJ.spotLightShadows.value=h.state.spotShadow,TJ.rectAreaLights.value=h.state.rectArea,TJ.ltc_1.value=h.state.rectAreaLTC1,TJ.ltc_2.value=h.state.rectAreaLTC2,TJ.pointLights.value=h.state.point,TJ.pointLightShadows.value=h.state.pointShadow,TJ.hemisphereLights.value=h.state.hemi,TJ.sunShadowMatrix.value=h.state.sunShadowMatrix,TJ.sunShadowCascade.value=h.state.sunShadowCascade,TJ.directionalShadowMatrix.value=h.state.directionalShadowMatrix,TJ.spotLightMatrix.value=h.state.spotLightMatrix,TJ.spotLightMap.value=h.state.spotLightMap,TJ.pointShadowMatrix.value=h.state.pointShadowMatrix;return p.numLightProbeGrids=n9(P.state.lightProbeGridArray),p.currentProgram=K0,p.uniformsList=null,K0}function B$(D,y,n,p,h){let BJ=dJ.get(D),wJ=BJ.currentProgram.id+","+p+","+h,LJ=BJ.programVariants.get(wJ);if(LJ===void 0)LJ=u8(D,y,n),BJ.programVariants.set(wJ,LJ);else BJ.currentProgram=LJ,BJ.uniformsList=null,BJ.outputColorSpace=p,BJ.toneMapping=h;return LJ}function u7(D){if(D.uniformsList===null){let y=D.currentProgram.getUniforms();D.uniformsList=k7.seqWithValue(y.seq,D.uniforms)}return D.uniformsList}function s9(D,y){let n=dJ.get(D);n.outputColorSpace=y.outputColorSpace,n.batching=y.batching,n.batchingColor=y.batchingColor,n.instancing=y.instancing,n.instancingColor=y.instancingColor,n.instancingMorph=y.instancingMorph,n.skinning=y.skinning,n.morphTargets=y.morphTargets,n.morphNormals=y.morphNormals,n.morphColors=y.morphColors,n.morphTargetsCount=y.morphTargetsCount,n.numClippingPlanes=y.numClippingPlanes,n.numIntersection=y.numClipIntersection,n.vertexAlphas=y.vertexAlphas,n.vertexTangents=y.vertexTangents,n.toneMapping=y.toneMapping}function A$(D,y,n,p,h){if(y.isScene!==!0)y=s0;sJ.resetTextureUnits();let BJ=y.fog,wJ=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?y.environment:null,LJ=l===null?w.outputColorSpace:l.isXRRenderTarget===!0?l.texture.colorSpace:q0.workingColorSpace,zJ=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,yJ=d0.get(p.envMap||wJ,zJ),aJ=p.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,K0=!!n.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),TJ=!!n.morphAttributes.position,W0=!!n.morphAttributes.normal,y0=!!n.morphAttributes.color,D0=Y8;if(p.toneMapped){if(l===null||l.isXRRenderTarget===!0)D0=w.toneMapping}let M0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,e0=M0!==void 0?M0.length:0,fJ=dJ.get(p),W9=P.state.lights;if(S0===!0){if(M9===!0||D!==r){let j0=D===r&&p.id===RJ;i.setState(p,D,j0)}}let Y0=!1,t9=!1;if(p.version===fJ.__version){if(fJ.needsLights&&fJ.lightsStateVersion!==W9.state.version)Y0=!0;else if(h.isBatchedMesh&&fJ.batching===!1)Y0=!0;else if(!h.isBatchedMesh&&fJ.batching===!0)Y0=!0;else if(h.isBatchedMesh&&fJ.batchingColor===!0&&h._colorsTexture===null)Y0=!0;else if(h.isBatchedMesh&&fJ.batchingColor===!1&&h._colorsTexture!==null)Y0=!0;else if(h.isInstancedMesh&&fJ.instancing===!1)Y0=!0;else if(!h.isInstancedMesh&&fJ.instancing===!0)Y0=!0;else if(h.isSkinnedMesh&&fJ.skinning===!1)Y0=!0;else if(!h.isSkinnedMesh&&fJ.skinning===!0)Y0=!0;else if(h.isInstancedMesh&&fJ.instancingColor===!0&&h.instanceColor===null)Y0=!0;else if(h.isInstancedMesh&&fJ.instancingColor===!1&&h.instanceColor!==null)Y0=!0;else if(h.isInstancedMesh&&fJ.instancingMorph===!0&&h.morphTexture===null)Y0=!0;else if(h.isInstancedMesh&&fJ.instancingMorph===!1&&h.morphTexture!==null)Y0=!0;else if(fJ.envMap!==yJ)Y0=!0;else if(p.fog===!0&&fJ.fog!==BJ)Y0=!0;else if(fJ.numClippingPlanes!==void 0&&(fJ.numClippingPlanes!==i.numPlanes||fJ.numIntersection!==i.numIntersection))Y0=!0;else if(fJ.vertexAlphas!==aJ)Y0=!0;else if(fJ.vertexTangents!==K0)Y0=!0;else if(fJ.morphTargets!==TJ)Y0=!0;else if(fJ.morphNormals!==W0)Y0=!0;else if(fJ.morphColors!==y0)Y0=!0;else if(fJ.morphTargetsCount!==e0)Y0=!0;else if(fJ.numLightProbeGrids!==n9(P.state.lightProbeGridArray))Y0=!0;else if(fJ.outputColorSpace!==LJ||fJ.toneMapping!==D0)t9=!0}else Y0=!0,fJ.__version=p.version;let J9=fJ.currentProgram;if(Y0===!0||t9===!0){if(J9=t9===!0?B$(p,y,h,LJ,D0):u8(p,y,h),v&&p.isNodeMaterial)v.onUpdateProgram(p,J9,fJ)}let d8=!1,i0=!1,e9=!1,xJ=J9.getUniforms(),h0=fJ.uniforms;if(IJ.useProgram(J9.program))d8=!0,i0=!0,e9=!0;if(p.id!==RJ)RJ=p.id,i0=!0;if(d8||r!==D){if(IJ.buffers.depth.getReversed()&&D.reversedDepth!==!0)D._reversedDepth=!0,D.updateProjectionMatrix();xJ.setValue(b,"projectionMatrix",D.projectionMatrix),xJ.setValue(b,"viewMatrix",D.matrixWorldInverse);let X0=xJ.map.cameraPosition;if(X0!==void 0)X0.setValue(b,l0.setFromMatrixPosition(D.matrixWorld));if(v0.logarithmicDepthBuffer)xJ.setValue(b,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)xJ.setValue(b,"isOrthographic",D.isOrthographicCamera===!0);if(r!==D)r=D,i0=!0,e9=!0}if(fJ.needsLights){if(W9.state.sunShadowMap.length>0)xJ.setValue(b,"sunShadowMap",W9.state.sunShadowMap,sJ);if(W9.state.directionalShadowMap.length>0)xJ.setValue(b,"directionalShadowMap",W9.state.directionalShadowMap,sJ);if(W9.state.spotShadowMap.length>0)xJ.setValue(b,"spotShadowMap",W9.state.spotShadowMap,sJ);if(W9.state.pointShadowMap.length>0)xJ.setValue(b,"pointShadowMap",W9.state.pointShadowMap,sJ)}if(h.isSkinnedMesh){xJ.setOptional(b,h,"bindMatrix"),xJ.setOptional(b,h,"bindMatrixInverse");let j0=h.skeleton;if(j0){if(j0.boneTexture===null)j0.computeBoneTexture();xJ.setValue(b,"boneTexture",j0.boneTexture,sJ)}}if(h.isBatchedMesh){if(xJ.setOptional(b,h,"batchingTexture"),xJ.setValue(b,"batchingTexture",h._matricesTexture,sJ),xJ.setOptional(b,h,"batchingIdTexture"),xJ.setValue(b,"batchingIdTexture",h._indirectTexture,sJ),xJ.setOptional(b,h,"batchingColorTexture"),h._colorsTexture!==null)xJ.setValue(b,"batchingColorTexture",h._colorsTexture,sJ)}let q9=n.morphAttributes;if(q9.position!==void 0||q9.normal!==void 0||q9.color!==void 0)j.update(h,n,J9);if(i0||fJ.receiveShadow!==h.receiveShadow)fJ.receiveShadow=h.receiveShadow,xJ.setValue(b,"receiveShadow",h.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&y.environment!==null)h0.envMapIntensity.value=y.environmentIntensity;if(h0.dfgLUT!==void 0)h0.dfgLUT.value=YN();if(i0){if(xJ.setValue(b,"toneMappingExposure",w.toneMappingExposure),fJ.needsLights)I$(h0,e9);if(BJ&&p.fog===!0)ZJ.refreshFogUniforms(h0,BJ);if(ZJ.refreshMaterialUniforms(h0,p,lJ,uJ,P.state.transmissionRenderTarget[D.id]),fJ.needsLights&&fJ.numLightProbeGrids>0){let j0=k,X0=0;for(let g9 of P.state.lightProbeGridArray){if(g9.texture===null)continue;j0.textures[X0]=g9.texture,j0.min[X0]=g9.boundingBox.min,j0.max[X0]=g9.boundingBox.max,j0.resolution[X0]=g9.resolution,X0++}for(let g9 in j0)j0[g9].length=X0;h0.probesSH.value=j0.textures,h0.probesMin.value=j0.min,h0.probesMax.value=j0.max,h0.probesResolution.value=j0.resolution}k7.upload(b,u7(fJ),h0,sJ)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)k7.upload(b,u7(fJ),h0,sJ),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)xJ.setValue(b,"center",h.center);if(xJ.setValue(b,"modelViewMatrix",h.modelViewMatrix),xJ.setValue(b,"normalMatrix",h.normalMatrix),xJ.setValue(b,"modelMatrix",h.matrixWorld),p.uniformsGroups!==void 0){let j0=p.uniformsGroups;for(let X0=0,g9=j0.length;X0<g9;X0++){let Y9=j0[X0];HJ.update(Y9,J9),HJ.bind(Y9,J9)}}return J9}function I$(D,y){D.ambientLightColor.needsUpdate=y,D.lightProbe.needsUpdate=y,D.sunLights.needsUpdate=y,D.sunLightShadows.needsUpdate=y,D.directionalLights.needsUpdate=y,D.directionalLightShadows.needsUpdate=y,D.pointLights.needsUpdate=y,D.pointLightShadows.needsUpdate=y,D.spotLights.needsUpdate=y,D.spotLightShadows.needsUpdate=y,D.rectAreaLights.needsUpdate=y,D.hemisphereLights.needsUpdate=y}function l8(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return a},this.getActiveMipmapLevel=function(){return WJ},this.getRenderTarget=function(){return l},this.setRenderTargetTextures=function(D,y,n){let p=dJ.get(D);if(p.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;dJ.get(D.texture).__webglTexture=y,dJ.get(D.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:n,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,y){let n=dJ.get(D);n.__webglFramebuffer=y,n.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(D,y=0,n=0){l=D,a=y,WJ=n;let p=null,h=!1,BJ=!1;if(D){let LJ=dJ.get(D);if(LJ.__useDefaultFramebuffer!==void 0){IJ.bindFramebuffer(b.FRAMEBUFFER,LJ.__webglFramebuffer),XJ.copy(D.viewport),OJ.copy(D.scissor),jJ=D.scissorTest,IJ.viewport(XJ),IJ.scissor(OJ),IJ.setScissorTest(jJ),RJ=-1;return}else if(LJ.__webglFramebuffer===void 0)sJ.setupRenderTarget(D);else if(LJ.__hasExternalTextures)sJ.rebindTextures(D,dJ.get(D.texture).__webglTexture,dJ.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let aJ=D.depthTexture;if(LJ.__boundDepthTexture!==aJ){if(aJ!==null&&dJ.has(aJ)&&(D.width!==aJ.image.width||D.height!==aJ.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");sJ.setupDepthRenderbuffer(D)}}let zJ=D.texture;if(zJ.isData3DTexture||zJ.isDataArrayTexture||zJ.isCompressedArrayTexture)BJ=!0;let yJ=dJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget){if(Array.isArray(yJ[y]))p=yJ[y][n];else p=yJ[y];h=!0}else if(D.samples>0&&sJ.useMultisampledRTT(D)===!1)p=dJ.get(D).__webglMultisampledFramebuffer;else if(Array.isArray(yJ))p=yJ[n];else p=yJ;XJ.copy(D.viewport),OJ.copy(D.scissor),jJ=D.scissorTest}else XJ.copy(Q0).multiplyScalar(lJ).floor(),OJ.copy(oJ).multiplyScalar(lJ).floor(),jJ=_0;if(n!==0)p=u;if(IJ.bindFramebuffer(b.FRAMEBUFFER,p))IJ.drawBuffers(D,p);if(IJ.viewport(XJ),IJ.scissor(OJ),IJ.setScissorTest(jJ),h){let LJ=dJ.get(D.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+y,LJ.__webglTexture,n)}else if(BJ){let LJ=y;for(let zJ=0;zJ<D.textures.length;zJ++){let yJ=dJ.get(D.textures[zJ]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+zJ,yJ.__webglTexture,n,LJ)}}else if(D!==null&&n!==0){let LJ=dJ.get(D.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,LJ.__webglTexture,n)}RJ=-1};function o6(D){let y=dJ.get(D);if(y.__readFormat!==D.format||y.__readType!==D.type)y.__readFormat=D.format,y.__readType=D.type,y.__formatReadable=v0.textureFormatReadable(D.format),y.__typeReadable=v0.textureTypeReadable(D.type);return y}if(this.readRenderTargetPixels=function(D,y,n,p,h,BJ,wJ,LJ=0){if(!(D&&D.isWebGLRenderTarget)){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zJ=dJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wJ!==void 0){if(zJ=zJ[wJ],Array.isArray(zJ))zJ=zJ[0]}if(zJ){IJ.bindFramebuffer(b.FRAMEBUFFER,zJ);try{let yJ=D.textures[LJ],aJ=yJ.format,K0=yJ.type;if(D.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+LJ);let TJ=o6(yJ);if(TJ.__formatReadable===!1){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(TJ.__typeReadable===!1){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=D.width-p&&(n>=0&&n<=D.height-h))b.readPixels(y,n,p,h,EJ.convert(aJ),EJ.convert(K0),BJ)}finally{let yJ=l!==null?dJ.get(l).__webglFramebuffer:null;IJ.bindFramebuffer(b.FRAMEBUFFER,yJ)}}},this.readRenderTargetPixelsAsync=async function(D,y,n,p,h,BJ,wJ,LJ=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zJ=dJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wJ!==void 0){if(zJ=zJ[wJ],Array.isArray(zJ))zJ=zJ[0]}if(zJ)if(y>=0&&y<=D.width-p&&(n>=0&&n<=D.height-h)){IJ.bindFramebuffer(b.FRAMEBUFFER,zJ);let yJ=D.textures[LJ],aJ=yJ.format,K0=yJ.type;if(D.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+LJ);let TJ=o6(yJ);if(TJ.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(TJ.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W0=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,W0),b.bufferData(b.PIXEL_PACK_BUFFER,BJ.byteLength,b.STREAM_READ),b.readPixels(y,n,p,h,EJ.convert(aJ),EJ.convert(K0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);let y0=l!==null?dJ.get(l).__webglFramebuffer:null;IJ.bindFramebuffer(b.FRAMEBUFFER,y0);let D0=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await QX(b,D0,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,W0),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,BJ),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(W0),b.deleteSync(D0),BJ}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,y=null,n=0){let p=Math.pow(2,-n),h=Math.floor(D.image.width*p),BJ=Math.floor(D.image.height*p),wJ=y!==null?y.x:0,LJ=y!==null?y.y:0;sJ.setTexture2D(D,0),b.copyTexSubImage2D(b.TEXTURE_2D,n,0,0,wJ,LJ,h,BJ),IJ.unbindTexture()},this.copyTextureToTexture=function(D,y,n=null,p=null,h=0,BJ=0){let wJ,LJ,zJ,yJ,aJ,K0,TJ,W0,y0,D0=D.isCompressedTexture?D.mipmaps[BJ]:D.image;if(n!==null)wJ=n.max.x-n.min.x,LJ=n.max.y-n.min.y,zJ=n.isBox3?n.max.z-n.min.z:1,yJ=n.min.x,aJ=n.min.y,K0=n.isBox3?n.min.z:0;else{let xJ=Math.pow(2,-h);if(wJ=Math.floor(D0.width*xJ),LJ=Math.floor(D0.height*xJ),D.isDataArrayTexture)zJ=D0.depth;else if(D.isData3DTexture)zJ=Math.floor(D0.depth*xJ);else zJ=1;yJ=0,aJ=0,K0=0}if(p!==null)TJ=p.x,W0=p.y,y0=p.z;else TJ=0,W0=0,y0=0;let M0=EJ.convert(y.format),e0=EJ.convert(y.type),fJ;if(y.isData3DTexture)sJ.setTexture3D(y,0),fJ=b.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)sJ.setTexture2DArray(y,0),fJ=b.TEXTURE_2D_ARRAY;else sJ.setTexture2D(y,0),fJ=b.TEXTURE_2D;IJ.activeTexture(b.TEXTURE0),IJ.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,y.flipY),IJ.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),IJ.pixelStorei(b.UNPACK_ALIGNMENT,y.unpackAlignment);let W9=IJ.getParameter(b.UNPACK_ROW_LENGTH),Y0=IJ.getParameter(b.UNPACK_IMAGE_HEIGHT),t9=IJ.getParameter(b.UNPACK_SKIP_PIXELS),J9=IJ.getParameter(b.UNPACK_SKIP_ROWS),d8=IJ.getParameter(b.UNPACK_SKIP_IMAGES);IJ.pixelStorei(b.UNPACK_ROW_LENGTH,D0.width),IJ.pixelStorei(b.UNPACK_IMAGE_HEIGHT,D0.height),IJ.pixelStorei(b.UNPACK_SKIP_PIXELS,yJ),IJ.pixelStorei(b.UNPACK_SKIP_ROWS,aJ),IJ.pixelStorei(b.UNPACK_SKIP_IMAGES,K0);let i0=D.isDataArrayTexture||D.isData3DTexture,e9=y.isDataArrayTexture||y.isData3DTexture;if(D.isDepthTexture){let xJ=dJ.get(D),h0=dJ.get(y),q9=dJ.get(xJ.__renderTarget),j0=dJ.get(h0.__renderTarget);IJ.bindFramebuffer(b.READ_FRAMEBUFFER,q9.__webglFramebuffer),IJ.bindFramebuffer(b.DRAW_FRAMEBUFFER,j0.__webglFramebuffer);for(let X0=0;X0<zJ;X0++){if(i0)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,dJ.get(D).__webglTexture,h,K0+X0),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,dJ.get(y).__webglTexture,BJ,y0+X0);b.blitFramebuffer(yJ,aJ,yJ+wJ,aJ+LJ,TJ,W0,TJ+wJ,W0+LJ,b.DEPTH_BUFFER_BIT,b.NEAREST)}IJ.bindFramebuffer(b.READ_FRAMEBUFFER,null),IJ.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(h!==0||D.isRenderTargetTexture||dJ.has(D)){let xJ=dJ.get(D),h0=dJ.get(y);IJ.bindFramebuffer(b.READ_FRAMEBUFFER,e),IJ.bindFramebuffer(b.DRAW_FRAMEBUFFER,T);for(let q9=0;q9<zJ;q9++){if(i0)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,xJ.__webglTexture,h,K0+q9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,xJ.__webglTexture,h);if(e9)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,h0.__webglTexture,BJ,y0+q9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,h0.__webglTexture,BJ);if(h!==0)b.blitFramebuffer(yJ,aJ,yJ+wJ,aJ+LJ,TJ,W0,TJ+wJ,W0+LJ,b.COLOR_BUFFER_BIT,b.NEAREST);else if(e9)b.copyTexSubImage3D(fJ,BJ,TJ,W0,y0+q9,yJ,aJ,wJ,LJ);else b.copyTexSubImage2D(fJ,BJ,TJ,W0,yJ,aJ,wJ,LJ)}IJ.bindFramebuffer(b.READ_FRAMEBUFFER,null),IJ.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(e9)if(D.isDataTexture||D.isData3DTexture)b.texSubImage3D(fJ,BJ,TJ,W0,y0,wJ,LJ,zJ,M0,e0,D0.data);else if(y.isCompressedArrayTexture)b.compressedTexSubImage3D(fJ,BJ,TJ,W0,y0,wJ,LJ,zJ,M0,D0.data);else b.texSubImage3D(fJ,BJ,TJ,W0,y0,wJ,LJ,zJ,M0,e0,D0);else if(D.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,BJ,TJ,W0,wJ,LJ,M0,e0,D0.data);else if(D.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,BJ,TJ,W0,D0.width,D0.height,M0,D0.data);else b.texSubImage2D(b.TEXTURE_2D,BJ,TJ,W0,wJ,LJ,M0,e0,D0);if(IJ.pixelStorei(b.UNPACK_ROW_LENGTH,W9),IJ.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Y0),IJ.pixelStorei(b.UNPACK_SKIP_PIXELS,t9),IJ.pixelStorei(b.UNPACK_SKIP_ROWS,J9),IJ.pixelStorei(b.UNPACK_SKIP_IMAGES,d8),BJ===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0)b.generateMipmap(fJ);IJ.unbindTexture()},this.initRenderTarget=function(D){if(dJ.get(D).__webglFramebuffer===void 0)sJ.setupRenderTarget(D)},this.initTexture=function(D){if(D.isCubeTexture)sJ.setTextureCube(D,0);else if(D.isData3DTexture)sJ.setTexture3D(D,0);else if(D.isDataArrayTexture||D.isCompressedArrayTexture)sJ.setTexture2DArray(D,0);else sJ.setTexture2D(D,0);IJ.unbindTexture()},this.resetState=function(){a=0,WJ=0,l=null,IJ.reset(),S.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return QK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=q0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=q0._getUnpackColorSpace()}}class JH{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(J){this.flush(),this._parts.push(J)}append(J){this._pieces.push(J)}flush(){if(this._pieces.length>0){let J=new Uint8Array(this._pieces);this._parts.push(J),this._pieces=[]}}toArrayBuffer(){let J=[];for(let Q of this._parts)J.push(Q);return HN(J).buffer}}function HN(J){let Q=0;for(let K of J)Q+=K.byteLength;let $=new Uint8Array(Q),Z=0;for(let K of J){let W=new Uint8Array(K.buffer,K.byteOffset,K.byteLength);$.set(W,Z),Z+=K.byteLength}return $}function TK(J){return new QH(J).unpack()}function SK(J){let Q=new $H,$=Q.pack(J);if($ instanceof Promise)return $.then(()=>Q.getBuffer());return Q.getBuffer()}class QH{constructor(J){this.index=0,this.dataBuffer=J,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let J=this.unpack_uint8();if(J<128)return J;else if((J^224)<32)return(J^224)-32;let Q;if((Q=J^160)<=15)return this.unpack_raw(Q);else if((Q=J^176)<=15)return this.unpack_string(Q);else if((Q=J^144)<=15)return this.unpack_array(Q);else if((Q=J^128)<=15)return this.unpack_map(Q);switch(J){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return Q=this.unpack_uint16(),this.unpack_string(Q);case 217:return Q=this.unpack_uint32(),this.unpack_string(Q);case 218:return Q=this.unpack_uint16(),this.unpack_raw(Q);case 219:return Q=this.unpack_uint32(),this.unpack_raw(Q);case 220:return Q=this.unpack_uint16(),this.unpack_array(Q);case 221:return Q=this.unpack_uint32(),this.unpack_array(Q);case 222:return Q=this.unpack_uint16(),this.unpack_map(Q);case 223:return Q=this.unpack_uint32(),this.unpack_map(Q)}}unpack_uint8(){let J=this.dataView[this.index]&255;return this.index++,J}unpack_uint16(){let J=this.read(2),Q=(J[0]&255)*256+(J[1]&255);return this.index+=2,Q}unpack_uint32(){let J=this.read(4),Q=((J[0]*256+J[1])*256+J[2])*256+J[3];return this.index+=4,Q}unpack_uint64(){let J=this.read(8),Q=((((((J[0]*256+J[1])*256+J[2])*256+J[3])*256+J[4])*256+J[5])*256+J[6])*256+J[7];return this.index+=8,Q}unpack_int8(){let J=this.unpack_uint8();return J<128?J:J-256}unpack_int16(){let J=this.unpack_uint16();return J<32768?J:J-65536}unpack_int32(){let J=this.unpack_uint32();return J<2147483648?J:J-4294967296}unpack_int64(){let J=this.unpack_uint64();return J<9223372036854776000?J:J-18446744073709552000}unpack_raw(J){if(this.length<this.index+J)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${J} ${this.length}`);let Q=this.dataBuffer.slice(this.index,this.index+J);return this.index+=J,Q}unpack_string(J){let Q=this.read(J),$=0,Z="",K,W;while($<J){if(K=Q[$],K<160)W=K,$++;else if((K^192)<32)W=(K&31)<<6|Q[$+1]&63,$+=2;else if((K^224)<16)W=(K&15)<<12|(Q[$+1]&63)<<6|Q[$+2]&63,$+=3;else W=(K&7)<<18|(Q[$+1]&63)<<12|(Q[$+2]&63)<<6|Q[$+3]&63,$+=4;Z+=String.fromCodePoint(W)}return this.index+=J,Z}unpack_array(J){let Q=new Array(J);for(let $=0;$<J;$++)Q[$]=this.unpack();return Q}unpack_map(J){let Q={};for(let $=0;$<J;$++){let Z=this.unpack();Q[Z]=this.unpack()}return Q}unpack_float(){let J=this.unpack_uint32(),Q=J>>31,$=(J>>23&255)-127,Z=J&8388607|8388608;return(Q===0?1:-1)*Z*2**($-23)}unpack_double(){let J=this.unpack_uint32(),Q=this.unpack_uint32(),$=J>>31,Z=(J>>20&2047)-1023,W=(J&1048575|1048576)*2**(Z-20)+Q*2**(Z-52);return($===0?1:-1)*W}read(J){let Q=this.index;if(Q+J<=this.length)return this.dataView.subarray(Q,Q+J);else throw new Error("BinaryPackFailure: read index out of range")}}class $H{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(J){if(typeof J==="string")this.pack_string(J);else if(typeof J==="number")if(Math.floor(J)===J)this.pack_integer(J);else this.pack_double(J);else if(typeof J==="boolean"){if(J===!0)this._bufferBuilder.append(195);else if(J===!1)this._bufferBuilder.append(194)}else if(J===void 0)this._bufferBuilder.append(192);else if(typeof J==="object")if(J===null)this._bufferBuilder.append(192);else{let Q=J.constructor;if(J instanceof Array){let $=this.pack_array(J);if($ instanceof Promise)return $.then(()=>this._bufferBuilder.flush())}else if(J instanceof ArrayBuffer)this.pack_bin(new Uint8Array(J));else if("BYTES_PER_ELEMENT"in J){let $=J;this.pack_bin(new Uint8Array($.buffer,$.byteOffset,$.byteLength))}else if(J instanceof Date)this.pack_string(J.toString());else if(J instanceof Blob)return J.arrayBuffer().then(($)=>{this.pack_bin(new Uint8Array($)),this._bufferBuilder.flush()});else if(Q==Object||Q.toString().startsWith("class")){let $=this.pack_object(J);if($ instanceof Promise)return $.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${Q.toString()}" not yet supported`)}else throw new Error(`Type "${typeof J}" not yet supported`);this._bufferBuilder.flush()}pack_bin(J){let Q=J.length;if(Q<=15)this.pack_uint8(160+Q);else if(Q<=65535)this._bufferBuilder.append(218),this.pack_uint16(Q);else if(Q<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(Q);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(J)}pack_string(J){let Q=this._textEncoder.encode(J),$=Q.length;if($<=15)this.pack_uint8(176+$);else if($<=65535)this._bufferBuilder.append(216),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(217),this.pack_uint32($);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(Q)}pack_array(J){let Q=J.length;if(Q<=15)this.pack_uint8(144+Q);else if(Q<=65535)this._bufferBuilder.append(220),this.pack_uint16(Q);else if(Q<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(Q);else throw new Error("Invalid length");let $=(Z)=>{if(Z<Q){let K=this.pack(J[Z]);if(K instanceof Promise)return K.then(()=>$(Z+1));return $(Z+1)}};return $(0)}pack_integer(J){if(J>=-32&&J<=127)this._bufferBuilder.append(J&255);else if(J>=0&&J<=255)this._bufferBuilder.append(204),this.pack_uint8(J);else if(J>=-128&&J<=127)this._bufferBuilder.append(208),this.pack_int8(J);else if(J>=0&&J<=65535)this._bufferBuilder.append(205),this.pack_uint16(J);else if(J>=-32768&&J<=32767)this._bufferBuilder.append(209),this.pack_int16(J);else if(J>=0&&J<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(J);else if(J>=-2147483648&&J<=2147483647)this._bufferBuilder.append(210),this.pack_int32(J);else if(J>=-9223372036854776000&&J<=9223372036854776000)this._bufferBuilder.append(211),this.pack_int64(J);else if(J>=0&&J<=18446744073709552000)this._bufferBuilder.append(207),this.pack_uint64(J);else throw new Error("Invalid integer")}pack_double(J){let Q=0;if(J<0)Q=1,J=-J;let $=Math.floor(Math.log(J)/Math.LN2),Z=J/2**$-1,K=Math.floor(Z*4503599627370496),W=4294967296,Y=Q<<31|$+1023<<20|K/W&1048575,H=K%W;this._bufferBuilder.append(203),this.pack_int32(Y),this.pack_int32(H)}pack_object(J){let Q=Object.keys(J),$=Q.length;if($<=15)this.pack_uint8(128+$);else if($<=65535)this._bufferBuilder.append(222),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(223),this.pack_uint32($);else throw new Error("Invalid length");let Z=(K)=>{if(K<Q.length){let W=Q[K];if(J.hasOwnProperty(W)){this.pack(W);let Y=this.pack(J[W]);if(Y instanceof Promise)return Y.then(()=>Z(K+1))}return Z(K+1)}};return Z(0)}pack_uint8(J){this._bufferBuilder.append(J)}pack_uint16(J){this._bufferBuilder.append(J>>8),this._bufferBuilder.append(J&255)}pack_uint32(J){let Q=J&4294967295;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255)}pack_uint64(J){let Q=J/4294967296,$=J%4294967296;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255),this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255)}pack_int8(J){this._bufferBuilder.append(J&255)}pack_int16(J){this._bufferBuilder.append((J&65280)>>8),this._bufferBuilder.append(J&255)}pack_int32(J){this._bufferBuilder.append(J>>>24&255),this._bufferBuilder.append((J&16711680)>>>16),this._bufferBuilder.append((J&65280)>>>8),this._bufferBuilder.append(J&255)}pack_int64(J){let Q=Math.floor(J/4294967296),$=J%4294967296;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255),this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255)}constructor(){this._bufferBuilder=new JH,this._textEncoder=new TextEncoder}}var KH=!0,WH=!0;function d6(J,Q,$){let Z=J.match(Q);return Z&&Z.length>=$&&parseFloat(Z[$],10)}function q8(J,Q,$){if(!J.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){P7("Unable to polyfill events");return}let K=J.RTCPeerConnection.prototype,W=K.addEventListener;K.addEventListener=function(H,U){if(H!==Q)return W.apply(this,arguments);let X=(q)=>{let G=$(q);if(G)if(U.handleEvent)U.handleEvent(G);else U(G)};if(this._eventMap=this._eventMap||{},!this._eventMap[Q])this._eventMap[Q]=new Map;return this._eventMap[Q].set(U,X),W.apply(this,[H,X])};let Y=K.removeEventListener;K.removeEventListener=function(H,U){if(H!==Q||!this._eventMap||!this._eventMap[Q])return Y.apply(this,arguments);if(!this._eventMap[Q].has(U))return Y.apply(this,arguments);let X=this._eventMap[Q].get(U);if(this._eventMap[Q].delete(U),this._eventMap[Q].size===0)delete this._eventMap[Q];if(Object.keys(this._eventMap).length===0)delete this._eventMap;return Y.apply(this,[H,X])},Object.defineProperty(K,"on"+Q,{get(){return this["_on"+Q]},set(H){if(this["_on"+Q])this.removeEventListener(Q,this["_on"+Q]),delete this["_on"+Q];if(H)this.addEventListener(Q,this["_on"+Q]=H)},enumerable:!0,configurable:!0})}function YH(J){if(typeof J!=="boolean")return new Error("Argument type: "+typeof J+". Please use a boolean.");return KH=J,J?"adapter.js logging disabled":"adapter.js logging enabled"}function XH(J){if(typeof J!=="boolean")return new Error("Argument type: "+typeof J+". Please use a boolean.");return WH=!J,"adapter.js deprecation warnings "+(J?"disabled":"enabled")}function P7(){if(typeof window==="object"){if(KH)return;if(typeof console!=="undefined"&&typeof console.log==="function")console.log.apply(console,arguments)}}function c6(J,Q){if(!WH)return;console.warn(J+" is deprecated, please use "+Q+" instead.")}function HH(J){let Q={browser:null,version:null};if(typeof J==="undefined"||!J.navigator||!J.navigator.userAgent)return Q.browser="Not a browser.",Q;let{navigator:$}=J;if($.userAgentData&&$.userAgentData.brands){let Z=$.userAgentData.brands.find((K)=>{return K.brand==="Chromium"});if(Z){let K=parseInt(Z.version,10);if(K>=90)return{browser:"chrome",version:K}}}if($.mozGetUserMedia)Q.browser="firefox",Q.version=parseInt(d6($.userAgent,/Firefox\/(\d+)\./,1));else if($.webkitGetUserMedia||J.isSecureContext===!1&&J.webkitRTCPeerConnection)Q.browser="chrome",Q.version=parseInt(d6($.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(J.RTCPeerConnection&&$.userAgent.match(/AppleWebKit\/(\d+)\./))Q.browser="safari",Q.version=parseInt(d6($.userAgent,/AppleWebKit\/(\d+)\./,1)),Q.supportsUnifiedPlan=J.RTCRtpTransceiver&&"currentDirection"in J.RTCRtpTransceiver.prototype,Q._safariVersion=d6($.userAgent,/Version\/(\d+(\.?\d+))/,1);else return Q.browser="Not a supported browser.",Q;return Q}function ZH(J){return Object.prototype.toString.call(J)==="[object Object]"}function wK(J){if(!ZH(J))return J;return Object.keys(J).reduce(function(Q,$){let Z=ZH(J[$]),K=Z?wK(J[$]):J[$],W=Z&&!Object.keys(K).length;if(K===void 0||W)return Q;return Object.assign(Q,{[$]:K})},{})}function jK(J,Q,$){if(!Q||$.has(Q.id))return;$.set(Q.id,Q),Object.keys(Q).forEach((Z)=>{if(Z.endsWith("Id"))jK(J,J.get(Q[Z]),$);else if(Z.endsWith("Ids"))Q[Z].forEach((K)=>{jK(J,J.get(K),$)})})}function fK(J,Q,$){let Z=$?"outbound-rtp":"inbound-rtp",K=new Map;if(Q===null)return K;let W=[];return J.forEach((Y)=>{if(Y.type==="track"&&Y.trackIdentifier===Q.id)W.push(Y)}),W.forEach((Y)=>{J.forEach((H)=>{if(H.type===Z&&H.trackId===Y.id)jK(J,H,K)})}),K}var X$={};a7(X$,{shimSenderReceiverGetStats:()=>xK,shimPeerConnection:()=>Y$,shimOnTrack:()=>yK,shimMediaStream:()=>vK,shimGetUserMedia:()=>W$,shimGetSendersWithDtmf:()=>hK,shimAddTrackRemoveTrackWithNative:()=>qH,shimAddTrackRemoveTrack:()=>bK,fixNegotiationNeeded:()=>gK});var UH=P7;function W$(J,Q){if(Q.version>=64)return;let $=J&&J.navigator;if(!$.mediaDevices)return;let Z=function(H){if(typeof H!=="object"||H.mandatory||H.optional)return H;let U={};if(Object.keys(H).forEach((X)=>{if(X==="require"||X==="advanced"||X==="mediaSource")return;let q=typeof H[X]==="object"?H[X]:{ideal:H[X]};if(q.exact!==void 0&&typeof q.exact==="number")q.min=q.max=q.exact;let G=function(E,O){if(E)return E+O.charAt(0).toUpperCase()+O.slice(1);return O==="deviceId"?"sourceId":O};if(q.ideal!==void 0){U.optional=U.optional||[];let E={};if(typeof q.ideal==="number")E[G("min",X)]=q.ideal,U.optional.push(E),E={},E[G("max",X)]=q.ideal,U.optional.push(E);else E[G("",X)]=q.ideal,U.optional.push(E)}if(q.exact!==void 0&&typeof q.exact!=="number")U.mandatory=U.mandatory||{},U.mandatory[G("",X)]=q.exact;else["min","max"].forEach((E)=>{if(q[E]!==void 0)U.mandatory=U.mandatory||{},U.mandatory[G(E,X)]=q[E]})}),H.advanced)U.optional=(U.optional||[]).concat(H.advanced);return U},K=function(H,U){if(Q.version>=61)return U(H);if(H=JSON.parse(JSON.stringify(H)),H&&typeof H.audio==="object"){let X=function(q,G,E){if(G in q&&!(E in q))q[E]=q[G],delete q[G]};H=JSON.parse(JSON.stringify(H)),X(H.audio,"autoGainControl","googAutoGainControl"),X(H.audio,"noiseSuppression","googNoiseSuppression"),H.audio=Z(H.audio)}if(H&&typeof H.video==="object"){let X=H.video.facingMode;X=X&&(typeof X==="object"?X:{ideal:X});let q=Q.version<66;if(X&&(X.exact==="user"||X.exact==="environment"||X.ideal==="user"||X.ideal==="environment")&&!($.mediaDevices.getSupportedConstraints&&$.mediaDevices.getSupportedConstraints().facingMode&&!q)){delete H.video.facingMode;let G;if(X.exact==="environment"||X.ideal==="environment")G=["back","rear"];else if(X.exact==="user"||X.ideal==="user")G=["front"];if(G)return $.mediaDevices.enumerateDevices().then((E)=>{E=E.filter((L)=>L.kind==="videoinput");let O=E.find((L)=>G.some((A)=>L.label.toLowerCase().includes(A)));if(!O&&E.length&&G.includes("back"))O=E[E.length-1];if(O)H.video.deviceId=X.exact?{exact:O.deviceId}:{ideal:O.deviceId};return H.video=Z(H.video),UH("chrome: "+JSON.stringify(H)),U(H)})}H.video=Z(H.video)}return UH("chrome: "+JSON.stringify(H)),U(H)},W=function(H){if(Q.version>=64)return H;return{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[H.name]||H.name,message:H.message,constraint:H.constraint||H.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},Y=function(H,U,X){K(H,(q)=>{$.webkitGetUserMedia(q,U,(G)=>{if(X)X(W(G))})})};if($.getUserMedia=Y.bind($),$.mediaDevices.getUserMedia){let H=$.mediaDevices.getUserMedia.bind($.mediaDevices);$.mediaDevices.getUserMedia=function(U){return K(U,(X)=>H(X).then((q)=>{if(X.audio&&!q.getAudioTracks().length||X.video&&!q.getVideoTracks().length)throw q.getTracks().forEach((G)=>{G.stop()}),new DOMException("","NotFoundError");return q},(q)=>Promise.reject(W(q))))}}}function vK(J){J.MediaStream=J.MediaStream||J.webkitMediaStream}function yK(J,Q){if(Q.version>102)return;if(typeof J==="object"&&J.RTCPeerConnection&&!("ontrack"in J.RTCPeerConnection.prototype)){Object.defineProperty(J.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(Z){if(this._ontrack)this.removeEventListener("track",this._ontrack);this.addEventListener("track",this._ontrack=Z)},enumerable:!0,configurable:!0});let $=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function Z(){if(!this._ontrackpoly)this._ontrackpoly=(K)=>{K.stream.addEventListener("addtrack",(W)=>{let Y;if(J.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===W.track.id);else Y={track:W.track};let H=new Event("track");H.track=W.track,H.receiver=Y,H.transceiver={receiver:Y},H.streams=[K.stream],this.dispatchEvent(H)}),K.stream.getTracks().forEach((W)=>{let Y;if(J.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===W.id);else Y={track:W};let H=new Event("track");H.track=W,H.receiver=Y,H.transceiver={receiver:Y},H.streams=[K.stream],this.dispatchEvent(H)})},this.addEventListener("addstream",this._ontrackpoly);return $.apply(this,arguments)}}else q8(J,"track",($)=>{if(!$.transceiver)Object.defineProperty($,"transceiver",{value:{receiver:$.receiver}});return $})}function hK(J){if(typeof J==="object"&&J.RTCPeerConnection&&!("getSenders"in J.RTCPeerConnection.prototype)&&"createDTMFSender"in J.RTCPeerConnection.prototype){let Q=function(K,W){return{track:W,get dtmf(){if(this._dtmf===void 0)if(W.kind==="audio")this._dtmf=K.createDTMFSender(W);else this._dtmf=null;return this._dtmf},_pc:K}};if(!J.RTCPeerConnection.prototype.getSenders){J.RTCPeerConnection.prototype.getSenders=function Y(){return this._senders=this._senders||[],this._senders.slice()};let K=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addTrack=function Y(H,U){let X=K.apply(this,arguments);if(!X)X=Q(this,H),this._senders.push(X);return X};let W=J.RTCPeerConnection.prototype.removeTrack;J.RTCPeerConnection.prototype.removeTrack=function Y(H){W.apply(this,arguments);let U=this._senders.indexOf(H);if(U!==-1)this._senders.splice(U,1)}}let $=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function K(W){this._senders=this._senders||[],$.apply(this,[W]),W.getTracks().forEach((Y)=>{this._senders.push(Q(this,Y))})};let Z=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function K(W){this._senders=this._senders||[],Z.apply(this,[W]),W.getTracks().forEach((Y)=>{let H=this._senders.find((U)=>U.track===Y);if(H)this._senders.splice(this._senders.indexOf(H),1)})}}else if(typeof J==="object"&&J.RTCPeerConnection&&"getSenders"in J.RTCPeerConnection.prototype&&"createDTMFSender"in J.RTCPeerConnection.prototype&&J.RTCRtpSender&&!("dtmf"in J.RTCRtpSender.prototype)){let Q=J.RTCPeerConnection.prototype.getSenders;J.RTCPeerConnection.prototype.getSenders=function $(){let Z=Q.apply(this,[]);return Z.forEach((K)=>K._pc=this),Z},Object.defineProperty(J.RTCRtpSender.prototype,"dtmf",{get(){if(this._dtmf===void 0)if(this.track.kind==="audio")this._dtmf=this._pc.createDTMFSender(this.track);else this._dtmf=null;return this._dtmf}})}}function xK(J,Q){if(Q.version>=67)return;if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender&&J.RTCRtpReceiver))return;if(!("getStats"in J.RTCRtpSender.prototype)){let Z=J.RTCPeerConnection.prototype.getSenders;if(Z)J.RTCPeerConnection.prototype.getSenders=function W(){let Y=Z.apply(this,[]);return Y.forEach((H)=>H._pc=this),Y};let K=J.RTCPeerConnection.prototype.addTrack;if(K)J.RTCPeerConnection.prototype.addTrack=function W(){let Y=K.apply(this,arguments);return Y._pc=this,Y};J.RTCRtpSender.prototype.getStats=function W(){let Y=this;return this._pc.getStats().then((H)=>fK(H,Y.track,!0))}}if(!("getStats"in J.RTCRtpReceiver.prototype)){let Z=J.RTCPeerConnection.prototype.getReceivers;if(Z)J.RTCPeerConnection.prototype.getReceivers=function K(){let W=Z.apply(this,[]);return W.forEach((Y)=>Y._pc=this),W};q8(J,"track",(K)=>{return K.receiver._pc=K.srcElement,K}),J.RTCRtpReceiver.prototype.getStats=function K(){let W=this;return this._pc.getStats().then((Y)=>fK(Y,W.track,!1))}}if(!(("getStats"in J.RTCRtpSender.prototype)&&("getStats"in J.RTCRtpReceiver.prototype)))return;let $=J.RTCPeerConnection.prototype.getStats;J.RTCPeerConnection.prototype.getStats=function Z(){if(arguments.length>0&&arguments[0]instanceof J.MediaStreamTrack){let K=arguments[0],W,Y,H;if(this.getSenders().forEach((U)=>{if(U.track===K)if(W)H=!0;else W=U}),this.getReceivers().forEach((U)=>{if(U.track===K)if(Y)H=!0;else Y=U;return U.track===K}),H||W&&Y)return Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError"));else if(W)return W.getStats();else if(Y)return Y.getStats();return Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return $.apply(this,arguments)}}function qH(J){J.RTCPeerConnection.prototype.getLocalStreams=function W(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map((Y)=>this._shimmedLocalStreams[Y][0])};let Q=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addTrack=function W(Y,H){if(!H)return Q.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let U=Q.apply(this,arguments);if(!this._shimmedLocalStreams[H.id])this._shimmedLocalStreams[H.id]=[H,U];else if(this._shimmedLocalStreams[H.id].indexOf(U)===-1)this._shimmedLocalStreams[H.id].push(U);return U};let $=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function W(Y){this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y.getTracks().forEach((X)=>{if(this.getSenders().find((G)=>G.track===X))throw new DOMException("Track already exists.","InvalidAccessError")});let H=this.getSenders();$.apply(this,arguments);let U=this.getSenders().filter((X)=>H.indexOf(X)===-1);this._shimmedLocalStreams[Y.id]=[Y].concat(U)};let Z=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function W(Y){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[Y.id],Z.apply(this,arguments)};let K=J.RTCPeerConnection.prototype.removeTrack;J.RTCPeerConnection.prototype.removeTrack=function W(Y){if(this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y)Object.keys(this._shimmedLocalStreams).forEach((H)=>{let U=this._shimmedLocalStreams[H].indexOf(Y);if(U!==-1)this._shimmedLocalStreams[H].splice(U,1);if(this._shimmedLocalStreams[H].length===1)delete this._shimmedLocalStreams[H]});return K.apply(this,arguments)}}function bK(J,Q){if(!J.RTCPeerConnection)return;if(J.RTCPeerConnection.prototype.addTrack&&Q.version>=65)return qH(J);let $=J.RTCPeerConnection.prototype.getLocalStreams;J.RTCPeerConnection.prototype.getLocalStreams=function X(){let q=$.apply(this);return this._reverseStreams=this._reverseStreams||{},q.map((G)=>this._reverseStreams[G.id])};let Z=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function X(q){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},q.getTracks().forEach((G)=>{if(this.getSenders().find((O)=>O.track===G))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[q.id]){let G=new J.MediaStream(q.getTracks());this._streams[q.id]=G,this._reverseStreams[G.id]=q,q=G}Z.apply(this,[q])};let K=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function X(q){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},K.apply(this,[this._streams[q.id]||q]),delete this._reverseStreams[this._streams[q.id]?this._streams[q.id].id:q.id],delete this._streams[q.id]},J.RTCPeerConnection.prototype.addTrack=function X(q,G){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let E=[].slice.call(arguments,1);if(E.length!==1||!E[0].getTracks().find((A)=>A===q))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find((A)=>A.track===q))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let L=this._streams[G.id];if(L)L.addTrack(q),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let A=new J.MediaStream([q]);this._streams[G.id]=A,this._reverseStreams[A.id]=G,this.addStream(A)}return this.getSenders().find((A)=>A.track===q)};function W(X,q){let G=q.sdp;return Object.keys(X._reverseStreams||[]).forEach((E)=>{let O=X._reverseStreams[E],L=X._streams[O.id];G=G.replace(new RegExp(L.id,"g"),O.id)}),new RTCSessionDescription({type:q.type,sdp:G})}function Y(X,q){let G=q.sdp;return Object.keys(X._reverseStreams||[]).forEach((E)=>{let O=X._reverseStreams[E],L=X._streams[O.id];G=G.replace(new RegExp(O.id,"g"),L.id)}),new RTCSessionDescription({type:q.type,sdp:G})}["createOffer","createAnswer"].forEach(function(X){let q=J.RTCPeerConnection.prototype[X],G={[X](){let E=arguments;if(arguments.length&&typeof arguments[0]==="function")return q.apply(this,[(L)=>{let A=W(this,L);E[0].apply(null,[A])},(L)=>{if(E[1])E[1].apply(null,L)},arguments[2]]);return q.apply(this,arguments).then((L)=>W(this,L))}};J.RTCPeerConnection.prototype[X]=G[X]});let H=J.RTCPeerConnection.prototype.setLocalDescription;J.RTCPeerConnection.prototype.setLocalDescription=function X(){if(!arguments.length||!arguments[0].type)return H.apply(this,arguments);return arguments[0]=Y(this,arguments[0]),H.apply(this,arguments)};let U=Object.getOwnPropertyDescriptor(J.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(J.RTCPeerConnection.prototype,"localDescription",{get(){let X=U.get.apply(this);if(X.type==="")return X;return W(this,X)}}),J.RTCPeerConnection.prototype.removeTrack=function X(q){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!q._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(q._pc!==this)throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let E;if(Object.keys(this._streams).forEach((O)=>{if(this._streams[O].getTracks().find((A)=>q.track===A))E=this._streams[O]}),E){if(E.getTracks().length===1)this.removeStream(this._reverseStreams[E.id]);else E.removeTrack(q.track);this.dispatchEvent(new Event("negotiationneeded"))}}}function Y$(J,Q){if(!J.RTCPeerConnection&&J.webkitRTCPeerConnection)J.RTCPeerConnection=J.webkitRTCPeerConnection;if(!J.RTCPeerConnection)return;if(Q.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function($){let Z=J.RTCPeerConnection.prototype[$],K={[$](){return arguments[0]=new($==="addIceCandidate"?J.RTCIceCandidate:J.RTCSessionDescription)(arguments[0]),Z.apply(this,arguments)}};J.RTCPeerConnection.prototype[$]=K[$]})}function gK(J,Q){if(Q.version>102)return;q8(J,"negotiationneeded",($)=>{let Z=$.target;if(Q.version<72||Z.getConfiguration&&Z.getConfiguration().sdpSemantics==="plan-b"){if(Z.signalingState!=="stable")return}return $})}var q$={};a7(q$,{shimSenderGetStats:()=>uK,shimRemoveStream:()=>dK,shimReceiverGetStats:()=>lK,shimRTCDataChannel:()=>cK,shimPeerConnection:()=>U$,shimOnTrack:()=>pK,shimGetUserMedia:()=>H$,shimGetStats:()=>mK,shimGetParameters:()=>sK,shimGetDisplayMedia:()=>GH,shimCreateOffer:()=>iK,shimCreateAnswer:()=>oK,shimAddTransceiver:()=>nK});function H$(J,Q){let $=J&&J.navigator;if(!$.mediaDevices)return;let Z=J&&J.MediaStreamTrack;if($.getUserMedia=function(K,W,Y){c6("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),$.mediaDevices.getUserMedia(K).then(W,Y)},!(Q.version>55&&("autoGainControl"in $.mediaDevices.getSupportedConstraints()))){let K=function(Y,H,U){if(H in Y&&!(U in Y))Y[U]=Y[H],delete Y[H]},W=$.mediaDevices.getUserMedia.bind($.mediaDevices);if($.mediaDevices.getUserMedia=function(Y){if(typeof Y==="object"&&typeof Y.audio==="object")Y=JSON.parse(JSON.stringify(Y)),K(Y.audio,"autoGainControl","mozAutoGainControl"),K(Y.audio,"noiseSuppression","mozNoiseSuppression");return W(Y)},Z&&Z.prototype.getSettings){let Y=Z.prototype.getSettings;Z.prototype.getSettings=function(){let H=Y.apply(this,arguments);return K(H,"mozAutoGainControl","autoGainControl"),K(H,"mozNoiseSuppression","noiseSuppression"),H}}if(Z&&Z.prototype.applyConstraints){let Y=Z.prototype.applyConstraints;Z.prototype.applyConstraints=function(H){if(this.kind==="audio"&&typeof H==="object")H=JSON.parse(JSON.stringify(H)),K(H,"autoGainControl","mozAutoGainControl"),K(H,"noiseSuppression","mozNoiseSuppression");return Y.apply(this,[H])}}}}function GH(J,Q){if(!J.navigator.mediaDevices)return;if(J.navigator.mediaDevices&&"getDisplayMedia"in J.navigator.mediaDevices)return;J.navigator.mediaDevices.getDisplayMedia=function $(Z){if(!(Z&&Z.video)){let K=new DOMException("getDisplayMedia without video constraints is undefined");return K.name="NotFoundError",K.code=8,Promise.reject(K)}if(Z.video===!0)Z.video={mediaSource:Q};else Z.video.mediaSource=Q;return J.navigator.mediaDevices.getUserMedia(Z)}}function pK(J){if(typeof J==="object"&&J.RTCTrackEvent&&"receiver"in J.RTCTrackEvent.prototype&&!("transceiver"in J.RTCTrackEvent.prototype))Object.defineProperty(J.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function U$(J,Q){if(typeof J!=="object"||!(J.RTCPeerConnection||J.mozRTCPeerConnection))return;if(!J.RTCPeerConnection&&J.mozRTCPeerConnection)J.RTCPeerConnection=J.mozRTCPeerConnection;if(Q.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function($){let Z=J.RTCPeerConnection.prototype[$],K={[$](){return arguments[0]=new($==="addIceCandidate"?J.RTCIceCandidate:J.RTCSessionDescription)(arguments[0]),Z.apply(this,arguments)}};J.RTCPeerConnection.prototype[$]=K[$]})}function mK(J,Q){if(typeof J!=="object"||!(J.RTCPeerConnection||J.mozRTCPeerConnection))return;if(Q.version>=151)return;let $={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},Z=J.RTCPeerConnection.prototype.getStats;J.RTCPeerConnection.prototype.getStats=function K(){let[W,Y,H]=arguments;if(this.signalingState==="closed")return Promise.resolve(new Map);return Z.apply(this,[W||null]).then((U)=>{if(Q.version<53&&!Y)try{U.forEach((X)=>{X.type=$[X.type]||X.type})}catch(X){if(X.name!=="TypeError")throw X;U.forEach((q,G)=>{U.set(G,Object.assign({},q,{type:$[q.type]||q.type}))})}return U}).then(Y,H)}}function uK(J){if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender))return;if(J.RTCRtpSender&&"getStats"in J.RTCRtpSender.prototype)return;let Q=J.RTCPeerConnection.prototype.getSenders;if(Q)J.RTCPeerConnection.prototype.getSenders=function Z(){let K=Q.apply(this,[]);return K.forEach((W)=>W._pc=this),K};let $=J.RTCPeerConnection.prototype.addTrack;if($)J.RTCPeerConnection.prototype.addTrack=function Z(){let K=$.apply(this,arguments);return K._pc=this,K};J.RTCRtpSender.prototype.getStats=function Z(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function lK(J){if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender))return;if(J.RTCRtpSender&&"getStats"in J.RTCRtpReceiver.prototype)return;let Q=J.RTCPeerConnection.prototype.getReceivers;if(Q)J.RTCPeerConnection.prototype.getReceivers=function $(){let Z=Q.apply(this,[]);return Z.forEach((K)=>K._pc=this),Z};q8(J,"track",($)=>{return $.receiver._pc=$.srcElement,$}),J.RTCRtpReceiver.prototype.getStats=function $(){return this._pc.getStats(this.track)}}function dK(J){if(!J.RTCPeerConnection||"removeStream"in J.RTCPeerConnection.prototype)return;J.RTCPeerConnection.prototype.removeStream=function Q($){c6("removeStream","removeTrack"),this.getSenders().forEach((Z)=>{if(Z.track&&$.getTracks().includes(Z.track))this.removeTrack(Z)})}}function cK(J){if(J.DataChannel&&!J.RTCDataChannel)J.RTCDataChannel=J.DataChannel}function nK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.addTransceiver;if($)J.RTCPeerConnection.prototype.addTransceiver=function Z(){this.setParametersPromises=[];let K=arguments[1]&&arguments[1].sendEncodings;if(K===void 0)K=[];K=[...K];let W=K.length>0;if(W)K.forEach((H)=>{if("rid"in H){if(!/^[a-z0-9]{0,16}$/i.test(H.rid))throw new TypeError("Invalid RID value provided.")}if("scaleResolutionDownBy"in H){if(!(parseFloat(H.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0")}if("maxFramerate"in H){if(!(parseFloat(H.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")}});let Y=$.apply(this,arguments);if(W){let{sender:H}=Y,U=H.getParameters();if(!("encodings"in U)||U.encodings.length===1&&Object.keys(U.encodings[0]).length===0)U.encodings=K,H.sendEncodings=K,this.setParametersPromises.push(H.setParameters(U).then(()=>{delete H.sendEncodings}).catch(()=>{delete H.sendEncodings}))}return Y}}function sK(J,Q){if(!(typeof J==="object"&&J.RTCRtpSender))return;if(Q.version>=110)return;let $=J.RTCRtpSender.prototype.getParameters;if($)J.RTCRtpSender.prototype.getParameters=function Z(){let K=$.apply(this,arguments);if(!("encodings"in K))K.encodings=[].concat(this.sendEncodings||[{}]);return K}}function iK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.createOffer;J.RTCPeerConnection.prototype.createOffer=function Z(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return $.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return $.apply(this,arguments)}}function oK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.createAnswer;J.RTCPeerConnection.prototype.createAnswer=function Z(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return $.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return $.apply(this,arguments)}}var G$={};a7(G$,{shimTrackEventTransceiver:()=>QW,shimRemoteStreamsAPI:()=>rK,shimRTCIceServerUrls:()=>JW,shimLocalStreamsAPI:()=>aK,shimGetUserMedia:()=>eK,shimCreateOfferLegacy:()=>$W,shimConstraints:()=>EH,shimCallbacksAPI:()=>tK,shimAudioContext:()=>ZW});function aK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;if(!("getLocalStreams"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.getLocalStreams=function Q(){if(!this._localStreams)this._localStreams=[];return this._localStreams};if(!("addStream"in J.RTCPeerConnection.prototype)){let Q=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addStream=function $(Z){if(!this._localStreams)this._localStreams=[];if(!this._localStreams.includes(Z))this._localStreams.push(Z);Z.getAudioTracks().forEach((K)=>Q.call(this,K,Z)),Z.getVideoTracks().forEach((K)=>Q.call(this,K,Z))},J.RTCPeerConnection.prototype.addTrack=function $(Z,...K){if(K)K.forEach((W)=>{if(!this._localStreams)this._localStreams=[W];else if(!this._localStreams.includes(W))this._localStreams.push(W)});return Q.apply(this,arguments)}}if(!("removeStream"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.removeStream=function Q($){if(!this._localStreams)this._localStreams=[];let Z=this._localStreams.indexOf($);if(Z===-1)return;this._localStreams.splice(Z,1);let K=$.getTracks();this.getSenders().forEach((W)=>{if(K.includes(W.track))this.removeTrack(W)})}}function rK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;if(!("getRemoteStreams"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.getRemoteStreams=function Q(){return this._remoteStreams?this._remoteStreams:[]};if(!("onaddstream"in J.RTCPeerConnection.prototype)){Object.defineProperty(J.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set($){if(this._onaddstream)this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly);this.addEventListener("addstream",this._onaddstream=$),this.addEventListener("track",this._onaddstreampoly=(Z)=>{Z.streams.forEach((K)=>{if(!this._remoteStreams)this._remoteStreams=[];if(this._remoteStreams.includes(K))return;this._remoteStreams.push(K);let W=new Event("addstream");W.stream=K,this.dispatchEvent(W)})})}});let Q=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function $(){let Z=this;if(!this._onaddstreampoly)this.addEventListener("track",this._onaddstreampoly=function(K){K.streams.forEach((W)=>{if(!Z._remoteStreams)Z._remoteStreams=[];if(Z._remoteStreams.indexOf(W)>=0)return;Z._remoteStreams.push(W);let Y=new Event("addstream");Y.stream=W,Z.dispatchEvent(Y)})});return Q.apply(Z,arguments)}}}function tK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;let Q=J.RTCPeerConnection.prototype,$=Q.createOffer,Z=Q.createAnswer,K=Q.setLocalDescription,W=Q.setRemoteDescription,Y=Q.addIceCandidate;Q.createOffer=function U(X,q){let G=arguments.length>=2?arguments[2]:arguments[0],E=$.apply(this,[G]);if(!q)return E;return E.then(X,q),Promise.resolve()},Q.createAnswer=function U(X,q){let G=arguments.length>=2?arguments[2]:arguments[0],E=Z.apply(this,[G]);if(!q)return E;return E.then(X,q),Promise.resolve()};let H=function(U,X,q){let G=K.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()};Q.setLocalDescription=H,H=function(U,X,q){let G=W.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()},Q.setRemoteDescription=H,H=function(U,X,q){let G=Y.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()},Q.addIceCandidate=H}function eK(J){let Q=J&&J.navigator;if(Q.mediaDevices&&Q.mediaDevices.getUserMedia){let $=Q.mediaDevices,Z=$.getUserMedia.bind($);Q.mediaDevices.getUserMedia=(K)=>{return Z(EH(K))}}if(!Q.getUserMedia&&Q.mediaDevices&&Q.mediaDevices.getUserMedia)Q.getUserMedia=function $(Z,K,W){Q.mediaDevices.getUserMedia(Z).then(K,W)}.bind(Q)}function EH(J){if(J&&J.video!==void 0)return Object.assign({},J,{video:wK(J.video)});return J}function JW(J){if(!J.RTCPeerConnection)return;let Q=J.RTCPeerConnection;if(J.RTCPeerConnection=function $(Z,K){if(Z&&Z.iceServers){let W=[];for(let Y=0;Y<Z.iceServers.length;Y++){let H=Z.iceServers[Y];if(H.urls===void 0&&H.url)c6("RTCIceServer.url","RTCIceServer.urls"),H=JSON.parse(JSON.stringify(H)),H.urls=H.url,delete H.url,W.push(H);else W.push(Z.iceServers[Y])}Z.iceServers=W}return new Q(Z,K)},J.RTCPeerConnection.prototype=Q.prototype,"generateCertificate"in Q)Object.defineProperty(J.RTCPeerConnection,"generateCertificate",{get(){return Q.generateCertificate}})}function QW(J){if(typeof J==="object"&&J.RTCTrackEvent&&"receiver"in J.RTCTrackEvent.prototype&&!("transceiver"in J.RTCTrackEvent.prototype))Object.defineProperty(J.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $W(J){let Q=J.RTCPeerConnection.prototype.createOffer;J.RTCPeerConnection.prototype.createOffer=function $(Z){if(Z){if(typeof Z.offerToReceiveAudio!=="undefined")Z.offerToReceiveAudio=!!Z.offerToReceiveAudio;let K=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="audio");if(Z.offerToReceiveAudio===!1&&K){if(K.direction==="sendrecv")if(K.setDirection)K.setDirection("sendonly");else K.direction="sendonly";else if(K.direction==="recvonly")if(K.setDirection)K.setDirection("inactive");else K.direction="inactive"}else if(Z.offerToReceiveAudio===!0&&!K)this.addTransceiver("audio",{direction:"recvonly"});if(typeof Z.offerToReceiveVideo!=="undefined")Z.offerToReceiveVideo=!!Z.offerToReceiveVideo;let W=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="video");if(Z.offerToReceiveVideo===!1&&W){if(W.direction==="sendrecv")if(W.setDirection)W.setDirection("sendonly");else W.direction="sendonly";else if(W.direction==="recvonly")if(W.setDirection)W.setDirection("inactive");else W.direction="inactive"}else if(Z.offerToReceiveVideo===!0&&!W)this.addTransceiver("video",{direction:"recvonly"})}return Q.apply(this,arguments)}}function ZW(J){if(typeof J!=="object"||J.AudioContext)return;J.AudioContext=J.webkitAudioContext}var YW={};a7(YW,{shimSendThrowTypeError:()=>j7,shimRTCIceCandidateRelayProtocol:()=>E$,shimRTCIceCandidate:()=>T7,shimParameterlessSetLocalDescription:()=>f7,shimMaxMessageSize:()=>S7,shimConnectionState:()=>N$,shimAddIceCandidateNullOrEmpty:()=>w7,removeExtmapAllowMixed:()=>F$});var n6=TW(WW());function T7(J){if(!J.RTCIceCandidate||J.RTCIceCandidate&&"foundation"in J.RTCIceCandidate.prototype)return;let Q=J.RTCIceCandidate;J.RTCIceCandidate=function $(Z){if(typeof Z==="object"&&Z.candidate&&Z.candidate.indexOf("a=")===0)Z=JSON.parse(JSON.stringify(Z)),Z.candidate=Z.candidate.substring(2);if(Z.candidate&&Z.candidate.length){let K=new Q(Z),W=n6.default.parseCandidate(Z.candidate);for(let Y in W)if(!(Y in K))Object.defineProperty(K,Y,{value:W[Y]});return K.toJSON=function Y(){return{candidate:K.candidate,sdpMid:K.sdpMid,sdpMLineIndex:K.sdpMLineIndex,usernameFragment:K.usernameFragment}},K}return new Q(Z)},J.RTCIceCandidate.prototype=Q.prototype,q8(J,"icecandidate",($)=>{if($.candidate)Object.defineProperty($,"candidate",{value:new J.RTCIceCandidate($.candidate),writable:"false"});return $})}function E$(J){if(!J.RTCIceCandidate||J.RTCIceCandidate&&"relayProtocol"in J.RTCIceCandidate.prototype)return;q8(J,"icecandidate",(Q)=>{if(Q.candidate){let $=n6.default.parseCandidate(Q.candidate.candidate);if($.type==="relay")Q.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[$.priority>>24]}return Q})}function S7(J,Q){if(!J.RTCPeerConnection)return;if(Q.browser==="chrome"&&Q.version>102)return;if(Q.browser==="firefox"&&Q.version>=113)return;if(!("sctp"in J.RTCPeerConnection.prototype))Object.defineProperty(J.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp}});let $=function(H){if(!H||!H.sdp)return!1;let U=n6.default.splitSections(H.sdp);return U.shift(),U.some((X)=>{let q=n6.default.parseMLine(X);return q&&q.kind==="application"&&q.protocol.indexOf("SCTP")!==-1})},Z=function(H){let U=H.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(U===null||U.length<2)return-1;let X=parseInt(U[1],10);return X!==X?-1:X},K=function(H){let U=65536;if(Q.browser==="firefox")if(Q.version<57)if(H===-1)U=16384;else U=2147483637;else if(Q.version<60)U=Q.version===57?65535:65536;else U=2147483637;return U},W=function(H,U){let X=65536;if(Q.browser==="firefox"&&Q.version===57)X=65535;let q=n6.default.matchPrefix(H.sdp,"a=max-message-size:");if(q.length>0)X=parseInt(q[0].substring(19),10);else if(Q.browser==="firefox"&&U!==-1)X=2147483637;return X},Y=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function H(){if(this._sctp=null,Q.browser==="chrome"&&Q.version>=76){let{sdpSemantics:U}=this.getConfiguration();if(U==="plan-b")Object.defineProperty(this,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if($(arguments[0])){let U=Z(arguments[0]),X=K(U),q=W(arguments[0],U),G;if(X===0&&q===0)G=Number.POSITIVE_INFINITY;else if(X===0||q===0)G=Math.max(X,q);else G=Math.min(X,q);let E={};Object.defineProperty(E,"maxMessageSize",{get(){return G}}),this._sctp=E}return Y.apply(this,arguments)}}function j7(J,Q){if(!(J.RTCPeerConnection&&("createDataChannel"in J.RTCPeerConnection.prototype)))return;if(Q.browser==="chrome"&&Q.version>=149)return;if(Q.browser==="firefox"&&Q.version>60)return;function $(K,W){let Y=K.send;K.send=function H(){let U=arguments[0],X=U.length||U.size||U.byteLength;if(K.readyState==="open"&&W.sctp&&X>W.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+W.sctp.maxMessageSize+" bytes)");return Y.apply(K,arguments)}}let Z=J.RTCPeerConnection.prototype.createDataChannel;J.RTCPeerConnection.prototype.createDataChannel=function K(){let W=Z.apply(this,arguments);return $(W,this),W},q8(J,"datachannel",(K)=>{return $(K.channel,K.target),K})}function N$(J){if(!J.RTCPeerConnection||"connectionState"in J.RTCPeerConnection.prototype)return;let Q=J.RTCPeerConnection.prototype;Object.defineProperty(Q,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(Q,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set($){if(this._onconnectionstatechange)this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange;if($)this.addEventListener("connectionstatechange",this._onconnectionstatechange=$)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(($)=>{let Z=Q[$];Q[$]=function(){if(!this._connectionstatechangepoly)this._connectionstatechangepoly=(K)=>{let W=K.target;if(W._lastConnectionState!==W.connectionState){W._lastConnectionState=W.connectionState;let Y=new Event("connectionstatechange",K);W.dispatchEvent(Y)}return K},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly);return Z.apply(this,arguments)}})}function F$(J,Q){if(!J.RTCPeerConnection)return;if(Q.browser==="chrome"&&Q.version>=71)return;if(Q.browser==="safari"&&Q._safariVersion>=13.1)return;let $=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function Z(K){if(K&&K.sdp&&K.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let W=K.sdp.split(`
`).filter((Y)=>{return Y.trim()!=="a=extmap-allow-mixed"}).join(`
`);if(J.RTCSessionDescription&&K instanceof J.RTCSessionDescription)arguments[0]=new J.RTCSessionDescription({type:K.type,sdp:W});else K.sdp=W}return $.apply(this,arguments)}}function w7(J,Q){if(!(J.RTCPeerConnection&&J.RTCPeerConnection.prototype))return;let $=J.RTCPeerConnection.prototype.addIceCandidate;if(!$||$.length===0)return;J.RTCPeerConnection.prototype.addIceCandidate=function Z(){if(!arguments[0]){if(arguments[1])arguments[1].apply(null);return Promise.resolve()}if((Q.browser==="chrome"&&Q.version<78||Q.browser==="firefox"&&Q.version<68||Q.browser==="safari")&&arguments[0]&&arguments[0].candidate==="")return Promise.resolve();return $.apply(this,arguments)}}function f7(J,Q){if(!(J.RTCPeerConnection&&J.RTCPeerConnection.prototype))return;let $=J.RTCPeerConnection.prototype.setLocalDescription;if(!$||$.length===0)return;J.RTCPeerConnection.prototype.setLocalDescription=function Z(){let K=arguments[0]||{};if(typeof K!=="object"||K.type&&K.sdp)return $.apply(this,arguments);if(K={type:K.type,sdp:K.sdp},!K.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":K.type="offer";break;default:K.type="answer";break}if(K.sdp||K.type!=="offer"&&K.type!=="answer")return $.apply(this,[K]);return(K.type==="offer"?this.createOffer:this.createAnswer).apply(this).then((Y)=>$.apply(this,[Y]))}}var UN=TW(WW());function NH({window:J}={},Q={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let $=P7,Z=HH(J),K={browserDetails:Z,commonShim:YW,extractVersion:d6,disableLog:YH,disableWarnings:XH,sdp:UN};switch(Z.browser){case"chrome":if(!X$||!Y$||!Q.shimChrome)return $("Chrome shim is not included in this adapter release."),K;if(Z.version===null)return $("Chrome shim can not determine version, not shimming."),K;$("adapter.js shimming chrome."),K.browserShim=X$,w7(J,Z),f7(J,Z),W$(J,Z),vK(J,Z),Y$(J,Z),yK(J,Z),bK(J,Z),hK(J,Z),xK(J,Z),gK(J,Z),T7(J,Z),E$(J,Z),N$(J,Z),S7(J,Z),j7(J,Z),F$(J,Z);break;case"firefox":if(!q$||!U$||!Q.shimFirefox)return $("Firefox shim is not included in this adapter release."),K;$("adapter.js shimming firefox."),K.browserShim=q$,w7(J,Z),f7(J,Z),H$(J,Z),U$(J,Z),mK(J,Z),pK(J,Z),dK(J,Z),uK(J,Z),lK(J,Z),cK(J,Z),nK(J,Z),sK(J,Z),iK(J,Z),oK(J,Z),T7(J,Z),N$(J,Z),S7(J,Z),j7(J,Z);break;case"safari":if(!G$||!Q.shimSafari)return $("Safari shim is not included in this adapter release."),K;$("adapter.js shimming safari."),K.browserShim=G$,w7(J,Z),f7(J,Z),JW(J,Z),$W(J,Z),tK(J,Z),aK(J,Z),rK(J,Z),QW(J,Z),eK(J,Z),ZW(J,Z),T7(J,Z),E$(J,Z),S7(J,Z),j7(J,Z),F$(J,Z);break;default:$("Unsupported browser!");break}return K}var qN=NH({window:typeof window==="undefined"?void 0:window}),XW=qN;function E6(J,Q,$,Z){Object.defineProperty(J,Q,{get:$,set:Z,enumerable:!0,configurable:!0})}class qW{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=(J)=>{let Q=[],$=J.byteLength,Z=Math.ceil($/this.chunkedMTU),K=0,W=0;while(W<$){let Y=Math.min($,W+this.chunkedMTU),H=J.slice(W,Y),U={__peerData:this._dataCount,n:K,data:H,total:Z};Q.push(U),W=Y,K++}return this._dataCount++,Q}}}function GN(J){let Q=0;for(let K of J)Q+=K.byteLength;let $=new Uint8Array(Q),Z=0;for(let K of J)$.set(K,Z),Z+=K.byteLength;return $}var HW=XW.default||XW,v7=new class{isWebRTCSupported(){return typeof RTCPeerConnection!=="undefined"}isBrowserSupported(){let J=this.getBrowser(),Q=this.getVersion();if(!this.supportedBrowsers.includes(J))return!1;if(J==="chrome")return Q>=this.minChromeVersion;if(J==="firefox")return Q>=this.minFirefoxVersion;if(J==="safari")return!this.isIOS&&Q>=this.minSafariVersion;return!1}getBrowser(){return HW.browserDetails.browser}getVersion(){return HW.browserDetails.version||0}isUnifiedPlanSupported(){let J=this.getBrowser(),Q=HW.browserDetails.version||0;if(J==="chrome"&&Q<this.minChromeVersion)return!1;if(J==="firefox"&&Q>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let $,Z=!1;try{$=new RTCPeerConnection,$.addTransceiver("audio"),Z=!0}catch(K){}finally{if($)$.close()}return Z}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!=="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},EN=(J)=>{return!J||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(J)},OH=()=>Math.random().toString(36).slice(2),FH={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class RH extends qW{noop(){}blobToArrayBuffer(J,Q){let $=new FileReader;return $.onload=function(Z){if(Z.target)Q(Z.target.result)},$.readAsArrayBuffer(J),$}binaryStringToArrayBuffer(J){let Q=new Uint8Array(J.length);for(let $=0;$<J.length;$++)Q[$]=J.charCodeAt($)&255;return Q.buffer}isSecure(){return location.protocol==="https:"}constructor(...J){super(...J),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=FH,this.browser=v7.getBrowser(),this.browserVersion=v7.getVersion(),this.pack=SK,this.unpack=TK,this.supports=function(){let Q={browser:v7.isBrowserSupported(),webRTC:v7.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!Q.webRTC)return Q;let $;try{$=new RTCPeerConnection(FH),Q.audioVideo=!0;let Z;try{Z=$.createDataChannel("_PEERJSTEST",{ordered:!0}),Q.data=!0,Q.reliable=!!Z.ordered;try{Z.binaryType="blob",Q.binaryBlob=!v7.isIOS}catch(K){}}catch(K){}finally{if(Z)Z.close()}}catch(Z){}finally{if($)$.close()}return Q}(),this.validateId=EN,this.randomToken=OH}}var P9=new RH,NN="PeerJS: ";class VH{get logLevel(){return this._logLevel}set logLevel(J){this._logLevel=J}log(...J){if(this._logLevel>=3)this._print(3,...J)}warn(...J){if(this._logLevel>=2)this._print(2,...J)}error(...J){if(this._logLevel>=1)this._print(1,...J)}setLogFunction(J){this._print=J}_print(J,...Q){let $=[NN,...Q];for(let Z in $)if($[Z]instanceof Error)$[Z]="("+$[Z].name+") "+$[Z].message;if(J>=3)console.log(...$);else if(J>=2)console.warn("WARNING",...$);else if(J>=1)console.error("ERROR",...$)}constructor(){this._logLevel=0}}var vJ=new VH,GW={},FN=Object.prototype.hasOwnProperty,k9="~";function y7(){}if(Object.create){if(y7.prototype=Object.create(null),!new y7().__proto__)k9=!1}function ON(J,Q,$){this.fn=J,this.context=Q,this.once=$||!1}function LH(J,Q,$,Z,K){if(typeof $!=="function")throw new TypeError("The listener must be a function");var W=new ON($,Z||J,K),Y=k9?k9+Q:Q;if(!J._events[Y])J._events[Y]=W,J._eventsCount++;else if(!J._events[Y].fn)J._events[Y].push(W);else J._events[Y]=[J._events[Y],W];return J}function O$(J,Q){if(--J._eventsCount===0)J._events=new y7;else delete J._events[Q]}function L9(){this._events=new y7,this._eventsCount=0}L9.prototype.eventNames=function J(){var Q=[],$,Z;if(this._eventsCount===0)return Q;for(Z in $=this._events)if(FN.call($,Z))Q.push(k9?Z.slice(1):Z);if(Object.getOwnPropertySymbols)return Q.concat(Object.getOwnPropertySymbols($));return Q};L9.prototype.listeners=function J(Q){var $=k9?k9+Q:Q,Z=this._events[$];if(!Z)return[];if(Z.fn)return[Z.fn];for(var K=0,W=Z.length,Y=new Array(W);K<W;K++)Y[K]=Z[K].fn;return Y};L9.prototype.listenerCount=function J(Q){var $=k9?k9+Q:Q,Z=this._events[$];if(!Z)return 0;if(Z.fn)return 1;return Z.length};L9.prototype.emit=function J(Q,$,Z,K,W,Y){var H=k9?k9+Q:Q;if(!this._events[H])return!1;var U=this._events[H],X=arguments.length,q,G;if(U.fn){if(U.once)this.removeListener(Q,U.fn,void 0,!0);switch(X){case 1:return U.fn.call(U.context),!0;case 2:return U.fn.call(U.context,$),!0;case 3:return U.fn.call(U.context,$,Z),!0;case 4:return U.fn.call(U.context,$,Z,K),!0;case 5:return U.fn.call(U.context,$,Z,K,W),!0;case 6:return U.fn.call(U.context,$,Z,K,W,Y),!0}for(G=1,q=new Array(X-1);G<X;G++)q[G-1]=arguments[G];U.fn.apply(U.context,q)}else{var E=U.length,O;for(G=0;G<E;G++){if(U[G].once)this.removeListener(Q,U[G].fn,void 0,!0);switch(X){case 1:U[G].fn.call(U[G].context);break;case 2:U[G].fn.call(U[G].context,$);break;case 3:U[G].fn.call(U[G].context,$,Z);break;case 4:U[G].fn.call(U[G].context,$,Z,K);break;default:if(!q)for(O=1,q=new Array(X-1);O<X;O++)q[O-1]=arguments[O];U[G].fn.apply(U[G].context,q)}}}return!0};L9.prototype.on=function J(Q,$,Z){return LH(this,Q,$,Z,!1)};L9.prototype.once=function J(Q,$,Z){return LH(this,Q,$,Z,!0)};L9.prototype.removeListener=function J(Q,$,Z,K){var W=k9?k9+Q:Q;if(!this._events[W])return this;if(!$)return O$(this,W),this;var Y=this._events[W];if(Y.fn){if(Y.fn===$&&(!K||Y.once)&&(!Z||Y.context===Z))O$(this,W)}else{for(var H=0,U=[],X=Y.length;H<X;H++)if(Y[H].fn!==$||K&&!Y[H].once||Z&&Y[H].context!==Z)U.push(Y[H]);if(U.length)this._events[W]=U.length===1?U[0]:U;else O$(this,W)}return this};L9.prototype.removeAllListeners=function J(Q){var $;if(Q){if($=k9?k9+Q:Q,this._events[$])O$(this,$)}else this._events=new y7,this._eventsCount=0;return this};L9.prototype.off=L9.prototype.removeListener;L9.prototype.addListener=L9.prototype.on;L9.prefixed=k9;L9.EventEmitter=L9;GW=L9;var N6={};E6(N6,"ConnectionType",()=>m8);E6(N6,"PeerErrorType",()=>t0);E6(N6,"BaseConnectionErrorType",()=>UW);E6(N6,"DataConnectionErrorType",()=>EW);E6(N6,"SerializationType",()=>M$);E6(N6,"SocketEventType",()=>p8);E6(N6,"ServerMessageType",()=>V9);var m8=function(J){return J.Data="data",J.Media="media",J}({}),t0=function(J){return J.BrowserIncompatible="browser-incompatible",J.Disconnected="disconnected",J.InvalidID="invalid-id",J.InvalidKey="invalid-key",J.Network="network",J.PeerUnavailable="peer-unavailable",J.SslUnavailable="ssl-unavailable",J.ServerError="server-error",J.SocketError="socket-error",J.SocketClosed="socket-closed",J.UnavailableID="unavailable-id",J.WebRTC="webrtc",J}({}),UW=function(J){return J.NegotiationFailed="negotiation-failed",J.ConnectionClosed="connection-closed",J}({}),EW=function(J){return J.NotOpenYet="not-open-yet",J.MessageToBig="message-too-big",J}({}),M$=function(J){return J.Binary="binary",J.BinaryUTF8="binary-utf8",J.JSON="json",J.None="raw",J}({}),p8=function(J){return J.Message="message",J.Disconnected="disconnected",J.Error="error",J.Close="close",J}({}),V9=function(J){return J.Heartbeat="HEARTBEAT",J.Candidate="CANDIDATE",J.Offer="OFFER",J.Answer="ANSWER",J.Open="OPEN",J.Error="ERROR",J.IdTaken="ID-TAKEN",J.InvalidKey="INVALID-KEY",J.Leave="LEAVE",J.Expire="EXPIRE",J}({}),MH="1.5.5";class DH extends GW.EventEmitter{constructor(J,Q,$,Z,K,W=5000){super(),this.pingInterval=W,this._disconnected=!0,this._messagesQueue=[];let Y=J?"wss://":"ws://";this._baseUrl=Y+Q+":"+$+Z+"peerjs?key="+K}start(J,Q){this._id=J;let $=`${this._baseUrl}&id=${J}&token=${Q}`;if(!!this._socket||!this._disconnected)return;this._socket=new WebSocket($+"&version="+MH),this._disconnected=!1,this._socket.onmessage=(Z)=>{let K;try{K=JSON.parse(Z.data),vJ.log("Server message received:",K)}catch(W){vJ.log("Invalid server message",Z.data);return}this.emit(p8.Message,K)},this._socket.onclose=(Z)=>{if(this._disconnected)return;vJ.log("Socket closed.",Z),this._cleanup(),this._disconnected=!0,this.emit(p8.Disconnected)},this._socket.onopen=()=>{if(this._disconnected)return;this._sendQueuedMessages(),vJ.log("Socket open"),this._scheduleHeartbeat()}}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){vJ.log("Cannot send heartbeat, because socket closed");return}let J=JSON.stringify({type:V9.Heartbeat});this._socket.send(J),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let J=[...this._messagesQueue];this._messagesQueue=[];for(let Q of J)this.send(Q)}send(J){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(J);return}if(!J.type){this.emit(p8.Error,"Invalid message");return}if(!this._wsOpen())return;let Q=JSON.stringify(J);this._socket.send(Q)}close(){if(this._disconnected)return;this._cleanup(),this._disconnected=!0}_cleanup(){if(this._socket)this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0;clearTimeout(this._wsPingTimer)}}class NW{constructor(J){this.connection=J}startConnection(J){let Q=this._startPeerConnection();if(this.connection.peerConnection=Q,this.connection.type===m8.Media&&J._stream)this._addTracksToConnection(J._stream,Q);if(J.originator){let $=this.connection,Z={ordered:!!J.reliable},K=Q.createDataChannel($.label,Z);$._initializeDataChannel(K),this._makeOffer()}else this.handleSDP("OFFER",J.sdp)}_startPeerConnection(){vJ.log("Creating RTCPeerConnection.");let J=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(J),J}_setupListeners(J){let Q=this.connection.peer,$=this.connection.connectionId,Z=this.connection.type,K=this.connection.provider;vJ.log("Listening for ICE candidates."),J.onicecandidate=(W)=>{if(!W.candidate||!W.candidate.candidate)return;vJ.log(`Received ICE candidates for ${Q}:`,W.candidate),K.socket.send({type:V9.Candidate,payload:{candidate:W.candidate,type:Z,connectionId:$},dst:Q})},J.oniceconnectionstatechange=()=>{switch(J.iceConnectionState){case"failed":vJ.log("iceConnectionState is failed, closing connections to "+Q),this.connection.emitError(UW.NegotiationFailed,"Negotiation of connection to "+Q+" failed."),this.connection.close();break;case"closed":vJ.log("iceConnectionState is closed, closing connections to "+Q),this.connection.emitError(UW.ConnectionClosed,"Connection to "+Q+" closed."),this.connection.close();break;case"disconnected":vJ.log("iceConnectionState changed to disconnected on the connection with "+Q);break;case"completed":J.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",J.iceConnectionState)},vJ.log("Listening for data channel"),J.ondatachannel=(W)=>{vJ.log("Received data channel");let Y=W.channel;K.getConnection(Q,$)._initializeDataChannel(Y)},vJ.log("Listening for remote stream"),J.ontrack=(W)=>{vJ.log("Received remote stream");let Y=W.streams[0],H=K.getConnection(Q,$);if(H.type===m8.Media){let U=H;this._addStreamToMediaConnection(Y,U)}}}cleanup(){vJ.log("Cleaning up PeerConnection to "+this.connection.peer);let J=this.connection.peerConnection;if(!J)return;this.connection.peerConnection=null,J.onicecandidate=J.oniceconnectionstatechange=J.ondatachannel=J.ontrack=()=>{};let Q=J.signalingState!=="closed",$=!1,Z=this.connection.dataChannel;if(Z)$=!!Z.readyState&&Z.readyState!=="closed";if(Q||$)J.close()}async _makeOffer(){let J=this.connection.peerConnection,Q=this.connection.provider;try{let $=await J.createOffer(this.connection.options.constraints);if(vJ.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")$.sdp=this.connection.options.sdpTransform($.sdp)||$.sdp;try{await J.setLocalDescription($),vJ.log("Set localDescription:",$,`for:${this.connection.peer}`);let Z={sdp:$,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===m8.Data){let K=this.connection;Z={...Z,label:K.label,reliable:K.reliable,serialization:K.serialization}}Q.socket.send({type:V9.Offer,payload:Z,dst:this.connection.peer})}catch(Z){if(Z!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer")Q.emitError(t0.WebRTC,Z),vJ.log("Failed to setLocalDescription, ",Z)}}catch($){Q.emitError(t0.WebRTC,$),vJ.log("Failed to createOffer, ",$)}}async _makeAnswer(){let J=this.connection.peerConnection,Q=this.connection.provider;try{let $=await J.createAnswer();if(vJ.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")$.sdp=this.connection.options.sdpTransform($.sdp)||$.sdp;try{await J.setLocalDescription($),vJ.log("Set localDescription:",$,`for:${this.connection.peer}`),Q.socket.send({type:V9.Answer,payload:{sdp:$,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(Z){Q.emitError(t0.WebRTC,Z),vJ.log("Failed to setLocalDescription, ",Z)}}catch($){Q.emitError(t0.WebRTC,$),vJ.log("Failed to create answer, ",$)}}async handleSDP(J,Q){Q=new RTCSessionDescription(Q);let $=this.connection.peerConnection,Z=this.connection.provider;vJ.log("Setting remote description",Q);let K=this;try{if(await $.setRemoteDescription(Q),vJ.log(`Set remoteDescription:${J} for:${this.connection.peer}`),J==="OFFER")await K._makeAnswer()}catch(W){Z.emitError(t0.WebRTC,W),vJ.log("Failed to setRemoteDescription, ",W)}}async handleCandidate(J){vJ.log("handleCandidate:",J);try{await this.connection.peerConnection.addIceCandidate(J),vJ.log(`Added ICE candidate for:${this.connection.peer}`)}catch(Q){this.connection.provider.emitError(t0.WebRTC,Q),vJ.log("Failed to handleCandidate, ",Q)}}_addTracksToConnection(J,Q){if(vJ.log(`add tracks from stream ${J.id} to peer connection`),!Q.addTrack)return vJ.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");J.getTracks().forEach(($)=>{Q.addTrack($,J)})}_addStreamToMediaConnection(J,Q){vJ.log(`add stream ${J.id} to media connection ${Q.connectionId}`),Q.addStream(J)}}class FW extends GW.EventEmitter{emitError(J,Q){vJ.error("Error:",Q),this.emit("error",new BH(`${J}`,Q))}}class BH extends Error{constructor(J,Q){if(typeof Q==="string")super(Q);else{super();Object.assign(this,Q)}this.type=J}}class OW extends FW{get open(){return this._open}constructor(J,Q,$){super(),this.peer=J,this.provider=Q,this.options=$,this._open=!1,this.metadata=$.metadata}}class V$ extends OW{static#J=this.ID_PREFIX="mc_";get type(){return m8.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(J,Q,$){super(J,Q,$);if(this._localStream=this.options._stream,this.connectionId=this.options.connectionId||V$.ID_PREFIX+P9.randomToken(),this._negotiator=new NW(this),this._localStream)this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(J){this.dataChannel=J,this.dataChannel.onopen=()=>{vJ.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{vJ.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(J){vJ.log("Receiving stream",J),this._remoteStream=J,super.emit("stream",J)}handleMessage(J){let{type:Q,payload:$}=J;switch(J.type){case V9.Answer:this._negotiator.handleSDP(Q,$.sdp),this._open=!0;break;case V9.Candidate:this._negotiator.handleCandidate($.candidate);break;default:vJ.warn(`Unrecognized message type:${Q} from peer:${this.peer}`);break}}answer(J,Q={}){if(this._localStream){vJ.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}if(this._localStream=J,Q&&Q.sdpTransform)this.options.sdpTransform=Q.sdpTransform;this._negotiator.startConnection({...this.options._payload,_stream:J});let $=this.provider._getMessages(this.connectionId);for(let Z of $)this.handleMessage(Z);this._open=!0}close(){if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this._localStream=null,this._remoteStream=null,this.provider)this.provider._removeConnection(this),this.provider=null;if(this.options&&this.options._stream)this.options._stream=null;if(!this.open)return;this._open=!1,super.emit("close")}}class AH{constructor(J){this._options=J}_buildRequest(J){let Q=this._options.secure?"https":"http",{host:$,port:Z,path:K,key:W}=this._options,Y=new URL(`${Q}://${$}:${Z}${K}${W}/${J}`);return Y.searchParams.set("ts",`${Date.now()}${Math.random()}`),Y.searchParams.set("version",MH),fetch(Y.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let J=await this._buildRequest("id");if(J.status!==200)throw new Error(`Error. Status:${J.status}`);return J.text()}catch(J){vJ.error("Error retrieving ID",J);let Q="";if(this._options.path==="/"&&this._options.host!==P9.CLOUD_HOST)Q=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer.";throw new Error("Could not get an ID from the server."+Q)}}async listAllPeers(){try{let J=await this._buildRequest("peers");if(J.status!==200){if(J.status===401){let Q="";if(this._options.host===P9.CLOUD_HOST)Q="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.";else Q="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.";throw new Error("It doesn't look like you have permission to list peers IDs. "+Q)}throw new Error(`Error. Status:${J.status}`)}return J.json()}catch(J){throw vJ.error("Error retrieving list peers",J),new Error("Could not get list peers from the server."+J)}}}class L$ extends OW{static#J=this.ID_PREFIX="dc_";static#Q=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return m8.Data}constructor(J,Q,$){super(J,Q,$);this.connectionId=this.options.connectionId||L$.ID_PREFIX+OH(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new NW(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(J){this.dataChannel=J,this.dataChannel.onopen=()=>{vJ.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=(Q)=>{vJ.log(`DC#${this.connectionId} dc onmessage:`,Q.data)},this.dataChannel.onclose=()=>{vJ.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(J){if(J?.flush){this.send({__peerData:{type:"close"}});return}if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this.provider)this.provider._removeConnection(this),this.provider=null;if(this.dataChannel)this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null;if(!this.open)return;this._open=!1,super.emit("close")}send(J,Q=!1){if(!this.open){this.emitError(EW.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(J,Q)}async handleMessage(J){let Q=J.payload;switch(J.type){case V9.Answer:await this._negotiator.handleSDP(J.type,Q.sdp);break;case V9.Candidate:await this._negotiator.handleCandidate(Q.candidate);break;default:vJ.warn("Unrecognized message type:",J.type,"from peer:",this.peer);break}}}class D$ extends L${get bufferSize(){return this._bufferSize}_initializeDataChannel(J){super._initializeDataChannel(J),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",(Q)=>this._handleDataMessage(Q))}_bufferedSend(J){if(this._buffering||!this._trySend(J))this._buffer.push(J),this._bufferSize=this._buffer.length}_trySend(J){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>L$.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(J)}catch(Q){return vJ.error(`DC#:${this.connectionId} Error when sending:`,Q),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open)return;if(this._buffer.length===0)return;let J=this._buffer[0];if(this._trySend(J))this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer()}close(J){if(J?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...J){super(...J),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class R$ extends D${close(J){super.close(J),this._chunkedData={}}constructor(J,Q,$){super(J,Q,$),this.chunker=new qW,this.serialization=M$.Binary,this._chunkedData={}}_handleDataMessage({data:J}){let Q=TK(J),$=Q.__peerData;if($){if($.type==="close"){this.close();return}this._handleChunk(Q);return}this.emit("data",Q)}_handleChunk(J){let Q=J.__peerData,$=this._chunkedData[Q]||{data:[],count:0,total:J.total};if($.data[J.n]=new Uint8Array(J.data),$.count++,this._chunkedData[Q]=$,$.total===$.count){delete this._chunkedData[Q];let Z=GN($.data);this._handleDataMessage({data:Z})}}_send(J,Q){let $=SK(J);if($ instanceof Promise)return this._send_blob($);if(!Q&&$.byteLength>this.chunker.chunkedMTU){this._sendChunks($);return}this._bufferedSend($)}async _send_blob(J){let Q=await J;if(Q.byteLength>this.chunker.chunkedMTU){this._sendChunks(Q);return}this._bufferedSend(Q)}_sendChunks(J){let Q=this.chunker.chunk(J);vJ.log(`DC#${this.connectionId} Try to send ${Q.length} chunks...`);for(let $ of Q)this.send($,!0)}}class IH extends D${_handleDataMessage({data:J}){super.emit("data",J)}_send(J,Q){this._bufferedSend(J)}constructor(...J){super(...J),this.serialization=M$.None}}class _H extends D${_handleDataMessage({data:J}){let Q=this.parse(this.decoder.decode(J)),$=Q.__peerData;if($&&$.type==="close"){this.close();return}this.emit("data",Q)}_send(J,Q){let $=this.encoder.encode(this.stringify(J));if($.byteLength>=P9.chunkedMTU){this.emitError(EW.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend($)}constructor(...J){super(...J),this.serialization=M$.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class h7 extends FW{static#J=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let J=Object.create(null);for(let[Q,$]of this._connections)J[Q]=$;return J}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(J,Q){super(),this._serializers={raw:IH,json:_H,binary:R$,"binary-utf8":R$,default:R$},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let $;if(J&&J.constructor==Object)Q=J;else if(J)$=J.toString();if(Q={debug:0,host:P9.CLOUD_HOST,port:P9.CLOUD_PORT,path:"/",key:h7.DEFAULT_KEY,token:P9.randomToken(),config:P9.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...Q},this._options=Q,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/")this._options.host=window.location.hostname;if(this._options.path){if(this._options.path[0]!=="/")this._options.path="/"+this._options.path;if(this._options.path[this._options.path.length-1]!=="/")this._options.path+="/"}if(this._options.secure===void 0&&this._options.host!==P9.CLOUD_HOST)this._options.secure=P9.isSecure();else if(this._options.host==P9.CLOUD_HOST)this._options.secure=!0;if(this._options.logFunction)vJ.setLogFunction(this._options.logFunction);if(vJ.logLevel=this._options.debug||0,this._api=new AH(Q),this._socket=this._createServerConnection(),!P9.supports.audioVideo&&!P9.supports.data){this._delayedAbort(t0.BrowserIncompatible,"The current browser does not support WebRTC");return}if(!!$&&!P9.validateId($)){this._delayedAbort(t0.InvalidID,`ID "${$}" is invalid`);return}if($)this._initialize($);else this._api.retrieveId().then((Z)=>this._initialize(Z)).catch((Z)=>this._abort(t0.ServerError,Z))}_createServerConnection(){let J=new DH(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return J.on(p8.Message,(Q)=>{this._handleMessage(Q)}),J.on(p8.Error,(Q)=>{this._abort(t0.SocketError,Q)}),J.on(p8.Disconnected,()=>{if(this.disconnected)return;this.emitError(t0.Network,"Lost connection to server."),this.disconnect()}),J.on(p8.Close,()=>{if(this.disconnected)return;this._abort(t0.SocketClosed,"Underlying socket is already closed.")}),J}_initialize(J){this._id=J,this.socket.start(J,this._options.token)}_handleMessage(J){let{type:Q,payload:$,src:Z}=J;switch(Q){case V9.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case V9.Error:this._abort(t0.ServerError,$.msg);break;case V9.IdTaken:this._abort(t0.UnavailableID,`ID "${this.id}" is taken`);break;case V9.InvalidKey:this._abort(t0.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case V9.Leave:vJ.log(`Received leave message from ${Z}`),this._cleanupPeer(Z),this._connections.delete(Z);break;case V9.Expire:this.emitError(t0.PeerUnavailable,`Could not connect to peer ${Z}`);break;case V9.Offer:{let K=$.connectionId,W=this.getConnection(Z,K);if(W)W.close(),vJ.warn(`Offer received for existing Connection ID:${K}`);if($.type===m8.Media){let H=new V$(Z,this,{connectionId:K,_payload:$,metadata:$.metadata});W=H,this._addConnection(Z,W),this.emit("call",H)}else if($.type===m8.Data){let H=new this._serializers[$.serialization](Z,this,{connectionId:K,_payload:$,metadata:$.metadata,label:$.label,serialization:$.serialization,reliable:$.reliable});W=H,this._addConnection(Z,W),this.emit("connection",H)}else{vJ.warn(`Received malformed connection type:${$.type}`);return}let Y=this._getMessages(K);for(let H of Y)W.handleMessage(H);break}default:{if(!$){vJ.warn(`You received a malformed message from ${Z} of type ${Q}`);return}let K=$.connectionId,W=this.getConnection(Z,K);if(W&&W.peerConnection)W.handleMessage(J);else if(K)this._storeMessage(K,J);else vJ.warn("You received an unrecognized message:",J);break}}}_storeMessage(J,Q){if(!this._lostMessages.has(J))this._lostMessages.set(J,[]);this._lostMessages.get(J).push(Q)}_getMessages(J){let Q=this._lostMessages.get(J);if(Q)return this._lostMessages.delete(J),Q;return[]}connect(J,Q={}){if(Q={serialization:"default",...Q},this.disconnected){vJ.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(t0.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let $=new this._serializers[Q.serialization](J,this,Q);return this._addConnection(J,$),$}call(J,Q,$={}){if(this.disconnected){vJ.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(t0.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!Q){vJ.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let Z=new V$(J,this,{...$,_stream:Q});return this._addConnection(J,Z),Z}_addConnection(J,Q){if(vJ.log(`add connection ${Q.type}:${Q.connectionId} to peerId:${J}`),!this._connections.has(J))this._connections.set(J,[]);this._connections.get(J).push(Q)}_removeConnection(J){let Q=this._connections.get(J.peer);if(Q){let $=Q.indexOf(J);if($!==-1)Q.splice($,1)}this._lostMessages.delete(J.connectionId)}getConnection(J,Q){let $=this._connections.get(J);if(!$)return null;for(let Z of $)if(Z.connectionId===Q)return Z;return null}_delayedAbort(J,Q){setTimeout(()=>{this._abort(J,Q)},0)}_abort(J,Q){if(vJ.error("Aborting!"),this.emitError(J,Q),!this._lastServerId)this.destroy();else this.disconnect()}destroy(){if(this.destroyed)return;vJ.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close")}_cleanup(){for(let J of this._connections.keys())this._cleanupPeer(J),this._connections.delete(J);this.socket.removeAllListeners()}_cleanupPeer(J){let Q=this._connections.get(J);if(!Q)return;for(let $ of Q)$.close()}disconnect(){if(this.disconnected)return;let J=this.id;vJ.log(`Disconnect peer with ID:${J}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=J,this._id=null,this.emit("disconnected",J)}reconnect(){if(this.disconnected&&!this.destroyed)vJ.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");else if(!this.disconnected&&!this.open)vJ.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(J=(Q)=>{}){this._api.listAllPeers().then((Q)=>J(Q)).catch((Q)=>this._abort(t0.ServerError,Q))}}(function(){let $=[{id:"plaza",name:"Площадь Капучино",x:0,z:0,color:"#e2a447",fog:1708070,radius:75},{id:"neon",name:"Ночной Неон-Сити",x:0,z:-135,color:"#22d3ee",fog:725036,radius:75},{id:"ice",name:"Ледяной Хребет",x:-135,z:0,color:"#7dd3fc",fog:859960,radius:75},{id:"volcano",name:"Долина Обжарки",x:135,z:0,color:"#fb923c",fog:2494216,radius:75},{id:"citadel",name:"Лапшичная Цитадель",x:0,z:145,color:"#ef4444",fog:2164242,radius:78}],Z={plaza_intro:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Жреба! Наконец-то ты прилетел на своём Samsung Galaxy Toilet! У нас беда мирового масштаба."},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Злодей Зворочив захватил Южную Цитадель и выкрал три Кофейных Ядра, чтобы залить весь мир гигантской лапшой!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Лети на Север в Ночной Неон-Сити и найди нашего хакера Кибер-Бина. Он поможет вернуть Ядро Скорости! (Открой карту клавишей M для быстрого перелёта.)"}],neon_intro:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Бип-боп! Привет, Жреба! Мои сканеры засекли Ядро Скорости прямо над небоскрёбами Неон-Сити."},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Пролети сквозь 3 светящихся энергокольца в небе (Space — взлёт, Shift — турбо), чтобы зарядить стабилизатор!"}],neon_done:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Идеально! Ядро Скорости твоё — теперь твой Турбо-ускоритель работает на полную мощность!"},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Держи курс на Запад, к Ледяному Хребту. Леди Фрост ждёт тебя у хрустального озера!"}],ice_intro:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Добро пожаловать в морозные пики, Жреба. Приспешники Зворочива расставили здесь 3 ледяных Лапше-Тотема."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Разбей все 3 тотема выстрелами горячего кофе (клавиша F или клик мышью) и получишь Ядро Льда с Кофейным Щитом!"}],ice_done:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Тотемы разрушены! Ядро Льда активировало твой 3D Кофейный Щит (клавиша 3 или Q)."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Теперь лети на Восток, в Долину Обжарки. Мастер Эспрессо выкует для тебя последнее оружие!"}],volcano_intro:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Ха! Славный реактивный агрегат, Жреба! Но против Зворочива одних стаканчиков мало."},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Подлети и зажги 3 вулканические жаровни в долине (клавиша E рядом с жаровней или пролети сквозь них), чтобы пробудить Ядро Пламени!"}],volcano_done:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Мощь вулкана в твоих очках! Ты открыл Двойной Красный Лазер из глаз (клавиша 2 или R)!"},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Все 3 Ядра собраны! Лети на Юг в Лапшичную Цитадель и останови Босса Зворочива раз и навсегда!"}],boss_intro:[{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"ААААА! ТЫ ВСЁ-ТАКИ ДОБРАЛСЯ ДО МОЕЙ ЦИТАДЕЛИ, ЖРЕБА?!"},{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"НЕ БЫВАТЬ КОФЕ В ЭТОМ МИРЕ! ПОПРОБУЙ МОИ ГИГАНТСКИЕ СПАГЕТТИ И БОЛОНЬЕЗЕ-МЕТЕОРЫ!"}],boss_victory:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"НЕВЕРОЯТНО! Босс Зворочив повержен, а Кофейные Ядра вернули гармонию во все пять земель!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Ты получил +1 500 монет в основной профиль! Теперь открыт свободный режим: исследуй 3D-мир, собирай золотые чашки или сразись со Зворочивым снова!"}]},K={chapter:1,talkedPlaza:!1,talkedNeon:!1,talkedIce:!1,talkedVolcano:!1,ringsCleared:[!1,!1,!1],totemsCleared:[!1,!1,!1],braziersCleared:[!1,!1,!1],cores:{speed:!1,ice:!1,flame:!1},goldenCups:[],bossDefeated:!1,bossWins:0};for(let V=0;V<15;V++)K.goldenCups.push(!1);function W(){try{let V=localStorage.getItem("schreba_openworld_v1");if(!V)return;let z=JSON.parse(V);if(!z||typeof z!=="object")return;if(typeof z.chapter==="number")K.chapter=Math.max(1,Math.min(6,z.chapter));if(K.talkedPlaza=!!z.talkedPlaza,K.talkedNeon=!!z.talkedNeon,K.talkedIce=!!z.talkedIce,K.talkedVolcano=!!z.talkedVolcano,Array.isArray(z.ringsCleared)&&z.ringsCleared.length===3)K.ringsCleared=z.ringsCleared.map(Boolean);if(Array.isArray(z.totemsCleared)&&z.totemsCleared.length===3)K.totemsCleared=z.totemsCleared.map(Boolean);if(Array.isArray(z.braziersCleared)&&z.braziersCleared.length===3)K.braziersCleared=z.braziersCleared.map(Boolean);if(z.cores)K.cores.speed=!!z.cores.speed,K.cores.ice=!!z.cores.ice,K.cores.flame=!!z.cores.flame;if(Array.isArray(z.goldenCups)&&z.goldenCups.length===15)K.goldenCups=z.goldenCups.map(Boolean);if(K.bossDefeated=!!z.bossDefeated,typeof z.bossWins==="number")K.bossWins=z.bossWins}catch(V){}}function Y(){try{localStorage.setItem("schreba_openworld_v1",JSON.stringify(K))}catch(V){}}function H(V){try{let z=localStorage.getItem("schreba_progress_v1"),m=z?JSON.parse(z):{coins:1000};m.coins=Math.floor((Number(m.coins)||1000)+V),localStorage.setItem("schreba_progress_v1",JSON.stringify(m))}catch(z){}}W();let U=new URLSearchParams(window.location.search),X={enabled:U.get("mp")==="host"||U.get("mp")==="join",isHost:U.get("mp")==="host",code:(U.get("code")||"").replace(/\D/g,"").slice(0,4),mode:U.get("mode")==="coop"||U.get("mode")==="free"?U.get("mode"):"pvp",nick:(U.get("nick")||"Игрок").trim().slice(0,16)||"Игрок",peer:null,moveConn:null,evConn:null,connected:!1,matchStarted:!1,helloAck:!1,pingMs:0,pingAcc:0,helloAcc:0,myKills:0,remoteKills:0,respawnT:0,sendAcc:0,remote:{nick:"Друг",hp:100,maxHp:100,hasPos:!1,targetPos:new x(2.5,2.5,10),targetYaw:Math.PI/2,yaw:Math.PI/2,fwd:0,right:0,turbo:!1,laser:!1,shield:!1,alive:!0}};if(X.enabled)K.cores.speed=!0,K.cores.ice=!0,K.cores.flame=!0;function q(V,z,m){let c=document.createElement("canvas");c.width=256,c.height=72;let KJ=new W6(c);KJ.colorSpace=$6;let QJ=new M7({map:KJ,transparent:!0,depthTest:!1}),qJ=new gQ(QJ);return qJ.scale.set(4.6,1.3,1),qJ.userData={canvas:c,tex:KJ,lastNick:"",lastHp:-1},G(qJ,V,z,m),qJ}function G(V,z,m,c){let KJ=V.userData,QJ=Math.max(0,Math.ceil(m));if(KJ.lastNick===z&&KJ.lastHp===QJ)return;KJ.lastNick=z,KJ.lastHp=QJ;let qJ=KJ.canvas.getContext("2d");qJ.clearRect(0,0,256,72),qJ.fillStyle="rgba(14, 6, 28, 0.82)",qJ.fillRect(16,6,224,58),qJ.strokeStyle="#38bdf8",qJ.lineWidth=3,qJ.strokeRect(16,6,224,58),qJ.fillStyle="#ffffff",qJ.font="800 22px Inter, Arial, sans-serif",qJ.textAlign="center",qJ.textBaseline="middle",qJ.fillText(z,128,26),qJ.fillStyle="rgba(255,255,255,0.18)",qJ.fillRect(34,44,188,12);let mJ=Math.max(0,Math.min(1,m/Math.max(1,c)));qJ.fillStyle=mJ>0.35?"#4ade80":"#fb7185",qJ.fillRect(34,44,188*mJ,12),KJ.tex.needsUpdate=!0}let E=null;function O(){try{let V=localStorage.getItem("schreba_progress_v1");if(V){let z=JSON.parse(V);if(z&&z.profile&&z.profile.music&&z.profile.music.sfx===!1)return!1}}catch(V){}return!0}function L(V){if(!O())return;try{let z=window.AudioContext||window.webkitAudioContext;if(!z)return;if(!E)E=new z;if(E.state==="suspended")E.resume();let m=E.currentTime,c=(KJ,QJ,qJ,mJ,U0,gJ)=>{let $0=E.createOscillator(),eJ=E.createGain(),O0=m+(gJ||0);if($0.type=mJ||"triangle",$0.frequency.setValueAtTime(KJ,O0),QJ)$0.frequency.exponentialRampToValueAtTime(QJ,O0+qJ);eJ.gain.setValueAtTime(0.0001,O0),eJ.gain.linearRampToValueAtTime(U0||0.08,O0+0.01),eJ.gain.exponentialRampToValueAtTime(0.0001,O0+qJ),$0.connect(eJ),eJ.connect(E.destination),$0.start(O0),$0.stop(O0+qJ+0.02)};if(V==="shoot")c(420,720,0.1,"triangle",0.06);else if(V==="laser")c(820,240,0.25,"sawtooth",0.07);else if(V==="shield")c(440,960,0.2,"sine",0.08);else if(V==="ring")c(587,880,0.12,"triangle",0.08,0),c(880,1174,0.18,"triangle",0.08,0.07);else if(V==="cup")c(660,990,0.1,"sine",0.08,0),c(990,1320,0.14,"triangle",0.07,0.06);else if(V==="hit")c(260,150,0.08,"square",0.06);else if(V==="hurt")c(180,62,0.22,"sawtooth",0.1);else if(V==="talk")c(480,560,0.05,"sine",0.045);else if(V==="win")c(523,523,0.12,"triangle",0.09,0),c(659,659,0.12,"triangle",0.09,0.11),c(784,1046,0.3,"triangle",0.1,0.22)}catch(z){}}function A(V,z){let m=Math.hypot(V,z),c=Math.hypot(V,z+135),KJ=Math.hypot(V+135,z),QJ=Math.hypot(V-135,z),qJ=Math.hypot(V,z-145),mJ=Math.abs(V)<11&&z>-145&&z<155,U0=Math.abs(z)<11&&V>-145&&V<145,gJ=Math.sin(V*0.032)*Math.cos(z*0.032)*3.8+Math.sin((V+z)*0.018)*2.2;if(V<-70)gJ+=Math.max(0,(-V-70)*0.045);if(V>70)gJ+=Math.max(0,(V-70)*0.035);let $0=(O0,Q9)=>Math.max(0,Math.min(1,(O0-Q9)/26)),eJ=1;if(eJ=Math.min(eJ,$0(m,32)),eJ=Math.min(eJ,$0(c,36)),eJ=Math.min(eJ,$0(KJ,34)),eJ=Math.min(eJ,$0(QJ,34)),eJ=Math.min(eJ,$0(qJ,38)),mJ)eJ=Math.min(eJ,Math.max(0,(Math.abs(V)-6)/5));if(U0)eJ=Math.min(eJ,Math.max(0,(Math.abs(z)-6)/5));return gJ*eJ}function F(){let V=document.createElement("canvas");V.width=256,V.height=96;let z=V.getContext("2d");z.clearRect(0,0,256,96),z.fillStyle="#ffffff",z.font='900 34px "Montserrat", Arial, sans-serif',z.textAlign="center",z.textBaseline="middle",z.fillText("SAMSUNG",128,34),z.fillStyle="#e9d5ff",z.font='600 22px "Inter", Arial, sans-serif',z.fillText("Galaxy Toilet",128,68);let m=new W6(V);return m.colorSpace=$6,m}function N(V){let z=document.createElement("canvas");z.width=128,z.height=256;let m=z.getContext("2d");m.fillStyle="#0e0a1f",m.fillRect(0,0,128,256);for(let KJ=10;KJ<246;KJ+=16)for(let QJ=10;QJ<118;QJ+=18){let qJ=(QJ*13+KJ*7)%11>3;m.fillStyle=qJ?V||"#38bdf8":"#1c1538",m.globalAlpha=qJ?0.45+(QJ+KJ)%5*0.11:0.7,m.fillRect(QJ,KJ,10,9)}m.globalAlpha=1;let c=new W6(z);return c.wrapS=N7,c.wrapT=N7,c.colorSpace=$6,c}function _(){let V=document.createElement("canvas");V.width=128,V.height=128;let z=V.getContext("2d");z.fillStyle="#8f1d14",z.fillRect(0,0,128,128);for(let c=0;c<90;c++){let KJ=c*37%128,QJ=c*53%128,qJ=3+c%6;z.fillStyle=c%3===0?"#c8321e":c%3===1?"#5c120c":"#e0a952",z.beginPath(),z.arc(KJ,QJ,qJ,0,Math.PI*2),z.fill()}let m=new W6(V);return m.colorSpace=$6,m}function k(){let V=new z0,z=new J0({color:1117720,roughness:0.16,metalness:0.72}),m=new J0({color:2366771,roughness:0.3,metalness:0.8}),c=new J0({color:12616956,emissive:11032055,emissiveIntensity:2.2,roughness:0.2}),KJ=new J0({color:9062182,roughness:0.78}),QJ=new J0({color:16047816,roughness:0.75}),qJ=new J0({color:15185560,roughness:0.82}),mJ=new J0({color:14238495,roughness:0.65}),U0=new J0({color:2497820,roughness:0.6}),gJ=new J0({color:460553,roughness:0.08,metalness:0.9,emissive:0,emissiveIntensity:0}),$0=[new bJ(0,-0.75),new bJ(0.55,-0.68),new bJ(0.92,-0.35),new bJ(1.06,0.18),new bJ(1.02,0.56),new bJ(0.84,0.58),new bJ(0.75,0.15)],eJ=new UJ(new B7($0,28),z);eJ.scale.set(1,1,1.18),eJ.position.y=0.25,V.add(eJ);let O0=new UJ(new O9(0.95,0.036,12,32),c);O0.rotation.x=Math.PI/2,O0.scale.set(1,1.16,1),O0.position.y=0.05,V.add(O0);let Q9=new UJ(new O9(0.76,0.03,12,32),c);Q9.rotation.x=Math.PI/2,Q9.scale.set(1,1.15,1),Q9.position.y=-0.22,V.add(Q9);let E0=new z0;E0.position.set(0,1.45,0.88),E0.rotation.x=-0.14;let w0=new UJ(new T0(0.88,0.92,1.65,24,1,!1,-Math.PI*0.35,Math.PI*0.7),z);w0.scale.set(1,1,0.42),w0.rotation.y=Math.PI,E0.add(w0);let m0=new UJ(new O9(0.86,0.032,10,28,Math.PI),c);m0.position.set(0,0.18,-0.05),m0.scale.set(1,1.25,1),E0.add(m0),V.add(E0);let j9=new UJ(new c0(0.78,0.14,0.42),m);j9.position.set(0,0.82,-0.82),j9.rotation.x=0.32,V.add(j9);let Q8=new UJ(new c0(0.68,0.04,0.3),c);Q8.position.set(0,0.88,-0.82),Q8.rotation.x=0.32,V.add(Q8);let w9=new b0({map:F(),transparent:!0}),$8=new UJ(new k8(1.12,0.42),w9);$8.position.set(0,0.36,-1.25),$8.rotation.y=Math.PI,V.add($8);let Z8=[];for(let G9 of[-1,1]){let I0=new z0;I0.position.set(G9*1.12,0.12,0.25),I0.rotation.z=G9*-0.25,I0.rotation.x=0.25;let I9=new UJ(new T0(0.24,0.32,0.88,16),m);I9.rotation.x=Math.PI/2,I0.add(I9);let E8=new UJ(new O9(0.28,0.035,10,20),c);E8.position.z=0.42,I0.add(E8);let vH=new b0({color:15235577,transparent:!0,opacity:0.88}),o7=new UJ(new b9(0.25,1.15,12),vH);o7.rotation.x=Math.PI/2,o7.position.z=0.96,I0.add(o7);let yH=new b0({color:16777215,transparent:!0,opacity:0.95}),T$=new UJ(new b9(0.13,0.72,10),yH);T$.rotation.x=Math.PI/2,T$.position.z=0.78,I0.add(T$),Z8.push(o7),V.add(I0)}let p9=new z0;p9.position.set(0,1.05,-0.58),p9.rotation.x=0.55;let P$=new UJ(new O9(0.28,0.045,10,22),z);p9.add(P$);let n8=new UJ(new T0(0.08,0.08,0.06,12),m);n8.rotation.x=Math.PI/2,p9.add(n8),V.add(p9);let f9=new z0;f9.position.set(0,0.92,0.06);let s7=new UJ(new z8(0.34,0.34,8,16),mJ);f9.add(s7);for(let G9 of[-1,1]){let I0=new UJ(new c0(0.08,0.44,0.36),U0);I0.position.set(G9*0.16,0.06,-0.02),f9.add(I0);let I9=new UJ(new z8(0.09,0.36,6,10),mJ);I9.position.set(G9*0.28,0.06,-0.28),I9.rotation.x=1.15,I9.rotation.z=G9*0.25,f9.add(I9);let E8=new UJ(new C0(0.1,10,10),KJ);E8.position.set(G9*0.24,0.13,-0.52),f9.add(E8)}let AJ=new z0;AJ.position.set(0,0.62,-0.02);let pJ=new UJ(new C0(0.46,20,18),KJ);pJ.scale.set(1.06,0.95,1),AJ.add(pJ);let u0=new UJ(new C0(0.34,16,14),QJ);u0.position.set(0,-0.1,-0.22),u0.scale.set(1.18,0.72,0.88),AJ.add(u0);let $9=new UJ(new C0(0.068,12,10),gJ);$9.position.set(0,-0.06,-0.5),AJ.add($9);let A9=[];for(let G9 of[-1,1]){let I0=new z0;I0.position.set(G9*0.34,0.28,0.02),I0.rotation.z=G9*-0.42,I0.rotation.y=G9*-0.18;let I9=new UJ(new b9(0.28,0.78,14),KJ);I9.scale.set(1,1,0.38),I9.position.y=0.34,I0.add(I9);let E8=new UJ(new b9(0.18,0.58,12),qJ);E8.scale.set(1,1,0.28),E8.position.set(0,0.32,-0.06),I0.add(E8),A9.push(I0),AJ.add(I0)}let SH=[];for(let G9 of[-1,1]){let I0=new UJ(new C0(0.175,14,12),gJ);I0.scale.set(1.12,0.9,0.34),I0.position.set(G9*0.2,0.06,-0.42),SH.push(I0),AJ.add(I0)}let CW=new UJ(new c0(0.16,0.035,0.04),m);CW.position.set(0,0.1,-0.46),AJ.add(CW),f9.add(AJ),V.add(f9);let jH=new b0({color:3718648,transparent:!0,opacity:0.22,wireframe:!1}),i7=new UJ(new C0(2.15,22,18),jH);i7.position.y=0.9,i7.visible=!1,V.add(i7);let O6=new z0;O6.position.set(0,1.58,-0.45);let wH=new b0({color:16720452,transparent:!0,opacity:0.9}),fH=new b0({color:16777215});for(let G9 of[-1,1]){let I0=new UJ(new T0(0.11,0.16,48,10),wH);I0.rotation.x=Math.PI/2,I0.position.set(G9*0.19,0,-24),O6.add(I0);let I9=new UJ(new T0(0.045,0.06,48,8),fH);I9.rotation.x=Math.PI/2,I9.position.set(G9*0.19,0,-24),O6.add(I9)}O6.visible=!1,V.add(O6);let PW=new P8(11032055,2.8,14);return PW.position.set(0,-0.6,0),V.add(PW),V.userData={flames:Z8,wheelGroup:p9,headGroup:AJ,ears:A9,glassesMat:gJ,shieldDome:i7,laserGroup:O6},V}function I(){let V=new z0,z=new J0({color:15114076,roughness:0.62}),m=new J0({color:16041835,roughness:0.48}),c=new J0({map:_(),roughness:0.25,metalness:0.1}),KJ=new J0({color:16777215,roughness:0.2}),QJ=new J0({color:1707272,roughness:0.15}),qJ=new J0({color:3868428,roughness:0.7}),mJ=new z0;V.add(mJ);let U0=new UJ(new C0(1.55,22,18),c);U0.scale.set(1.05,1.22,0.92),mJ.add(U0);for(let E0=0;E0<6;E0++){let w0=new UJ(new O9(1.48-Math.abs(E0-2.5)*0.1,0.11,8,24),m);w0.rotation.x=Math.PI/2+(E0%2===0?0.18:-0.18),w0.position.y=-0.9+E0*0.36,mJ.add(w0)}let gJ=new z0;gJ.position.set(0,2.35,0.18);let $0=new UJ(new C0(1.38,24,20),z);$0.scale.set(1.04,0.98,1),gJ.add($0);for(let E0=0;E0<12;E0++){let w0=E0/12*Math.PI*2,m0=new UJ(new O9(0.45,0.11,8,16),m);m0.position.set(Math.cos(w0)*0.65,1.05+E0%2*0.14,Math.sin(w0)*0.55),m0.rotation.set(w0*0.5,w0,0.4),gJ.add(m0)}for(let E0 of[-1,1]){let w0=new UJ(new C0(0.32,16,14),KJ);w0.position.set(E0*0.48,0.12,1.15),gJ.add(w0);let m0=new UJ(new C0(0.16,12,10),QJ);m0.position.set(E0*0.45,0.1,1.38),gJ.add(m0);let j9=new UJ(new z8(0.08,0.46,6,8),m);j9.position.set(E0*0.48,0.52,1.24),j9.rotation.z=E0*-0.35+Math.PI/2,gJ.add(j9)}let eJ=new UJ(new C0(0.17,12,10),z);eJ.position.set(0,-0.1,1.38),gJ.add(eJ);let O0=new UJ(new C0(0.42,16,12),qJ);O0.scale.set(1.05,1.15,0.55),O0.position.set(0,-0.58,1.18),gJ.add(O0),mJ.add(gJ);for(let E0 of[-1,1]){let w0=new UJ(new z8(0.42,1.15,8,12),z);w0.position.set(E0*1.95,1.25,0.2),w0.rotation.z=E0*-0.75,mJ.add(w0);let m0=new UJ(new C0(0.46,12,10),z);m0.position.set(E0*2.55,1.85,0.25),mJ.add(m0);let j9=new UJ(new T0(0.18,0.2,18,10),m);j9.position.set(E0*4.4,10.2,0.25),j9.rotation.z=E0*-0.22,mJ.add(j9);for(let w9=0;w9<3;w9++){let $8=new UJ(new T0(0.05,0.04,1.5+w9*0.35,6),m);$8.position.set(E0*(2.35+w9*0.18),0.95-w9*0.15,0.25),$8.rotation.z=E0*0.15,mJ.add($8)}let Q8=new UJ(new z8(0.48,1.1,8,12),z);Q8.position.set(E0*0.85,-2.05,0.35),Q8.rotation.x=-0.35,Q8.rotation.z=E0*0.22,mJ.add(Q8)}let Q9=new P8(16729122,3.5,32);return Q9.position.set(0,1,2),mJ.add(Q9),V.userData={bodyPivot:mJ,sauceMat:c,pastaSkin:z},V}function P(){let V=new z0,z=new J0({color:16446959,roughness:0.22}),m=new J0({color:16043936,roughness:0.7}),c=new J0({color:3875606,roughness:0.75}),KJ=new J0({color:14853191,metalness:0.82,roughness:0.25}),QJ=new b0({color:16758531}),qJ=new UJ(new T0(0.52,0.72,1.35,18),c);qJ.position.y=0.85,V.add(qJ);let mJ=new UJ(new c0(0.36,0.14,0.14),KJ);mJ.position.set(0,1.4,0.52),V.add(mJ);let U0=new UJ(new T0(0.76,0.56,1.05,22),z);U0.position.y=2.05,V.add(U0);let gJ=new UJ(new O9(0.32,0.08,10,18),z);gJ.position.set(0.76,2.05,0),V.add(gJ);let $0=new UJ(new C0(0.68,18,12),m);$0.scale.set(1,0.45,1),$0.position.y=2.6,V.add($0);for(let E0 of[-1,1]){let w0=new UJ(new C0(0.11,10,10),QJ);w0.position.set(E0*0.25,2.08,0.65),V.add(w0)}let eJ=new UJ(new T0(0.055,0.055,2.6,10),KJ);eJ.position.set(-0.88,1.45,0.2),V.add(eJ);let O0=new UJ(new C0(0.22,14,12),QJ);O0.position.set(-0.88,2.82,0.2),V.add(O0);let Q9=new P8(14853191,2.5,14);return Q9.position.set(0,2.6,1),V.add(Q9),V}function f(){let V=new z0,z=new J0({color:1446436,metalness:0.85,roughness:0.18}),m=new b0({color:2282478}),c=new b0({color:6809849,transparent:!0,opacity:0.55,side:F9}),KJ=new UJ(new C0(0.85,20,18),z);KJ.scale.set(0.88,1.18,0.78),KJ.position.y=2,V.add(KJ);let QJ=new UJ(new c0(0.95,0.42,0.24),new J0({color:400169,emissive:959977,emissiveIntensity:0.6}));QJ.position.set(0,2.1,0.58),V.add(QJ);for(let U0 of[-1,1]){let gJ=new UJ(new c0(0.2,0.16,0.06),m);gJ.position.set(U0*0.22,2.12,0.71),V.add(gJ);let $0=new UJ(new k8(1.1,0.55),c);$0.position.set(U0*1.15,2.25,-0.15),$0.rotation.y=U0*-0.4,$0.rotation.z=U0*0.35,V.add($0)}let qJ=new UJ(new O9(1.35,0.04,10,32),m);qJ.rotation.x=Math.PI/2.4,qJ.position.y=1.95,V.add(qJ),V.userData.ring=qJ;let mJ=new P8(2282478,2.8,16);return mJ.position.set(0,2.2,1),V.add(mJ),V}function R(){let V=new z0,z=new J0({color:14412542,roughness:0.55}),m=new J0({color:3718648,emissive:165063,emissiveIntensity:0.45,roughness:0.18,transparent:!0,opacity:0.88}),c=new J0({color:12248829,emissive:8246268,emissiveIntensity:1.2,roughness:0.1}),KJ=new UJ(new b9(0.88,1.95,8),m);KJ.position.y=1.05,V.add(KJ);let QJ=new UJ(new C0(0.52,18,16),z);QJ.position.y=2.28,V.add(QJ);for(let gJ of[-1,1]){let $0=new UJ(new b9(0.22,0.65,8),z);$0.position.set(gJ*0.36,2.75,0),$0.rotation.z=gJ*-0.35,V.add($0);let eJ=new UJ(new C0(0.08,10,10),c);eJ.position.set(gJ*0.19,2.32,0.46),V.add(eJ)}let qJ=new UJ(new u6(0.28,0),c);qJ.position.y=3.05,V.add(qJ),V.userData.crown=qJ;let mJ=new UJ(new T0(0.05,0.05,2.7,8),c);mJ.position.set(0.85,1.45,0.25),V.add(mJ);let U0=new P8(8246268,2.8,16);return U0.position.set(0,2.4,1),V.add(U0),V}function B(){let V=new z0,z=new J0({color:2694168,roughness:0.82,metalness:0.35}),m=new J0({color:13202498,roughness:0.32,metalness:0.85}),c=new b0({color:16739072}),KJ=new UJ(new c0(1.55,1.65,1.15),z);KJ.position.y=1.65,V.add(KJ);let QJ=new UJ(new C0(0.48,14,12),c);QJ.position.set(0,1.72,0.45),V.add(QJ),V.userData.core=QJ;for(let gJ of[-1,1]){let $0=new UJ(new C0(0.5,12,10),m);$0.position.set(gJ*1.02,2.2,0),V.add($0);let eJ=new UJ(new c0(0.48,1.25,0.48),z);eJ.position.set(gJ*1.12,1.42,0.15),V.add(eJ);let O0=new UJ(new c0(0.52,0.95,0.56),z);O0.position.set(gJ*0.45,0.48,0),V.add(O0);let Q9=new UJ(new T0(0.14,0.18,0.95,10),m);Q9.position.set(gJ*0.55,2.85,-0.32),V.add(Q9)}let qJ=new UJ(new c0(0.86,0.72,0.8),m);qJ.position.y=2.82,V.add(qJ);let mJ=new UJ(new c0(0.64,0.18,0.1),c);mJ.position.set(0,2.84,0.39),V.add(mJ);let U0=new P8(16347926,3,18);return U0.position.set(0,2,1.2),V.add(U0),V}function w(V){let z=new z0,m=new J0({color:V?16436245:9647082,emissive:V?14251782:8266446,emissiveIntensity:V?0.65:0.45,roughness:0.25,metalness:V?0.6:0.2}),c=new J0({color:16777215,roughness:0.3}),KJ=new UJ(new T0(0.45,0.32,0.92,14),m);z.add(KJ);let QJ=new UJ(new T0(0.5,0.48,0.18,14),c);return QJ.position.y=0.52,z.add(QJ),z}function d(V){let z=new z0,m=new J0({color:16638023,emissive:14251782,emissiveIntensity:0.4,roughness:0.4}),c=new J0({color:14427686,emissive:10033947,emissiveIntensity:0.5,roughness:0.25});if(V){let KJ=new UJ(new C0(1.15,14,12),c);z.add(KJ);for(let QJ=0;QJ<3;QJ++){let qJ=new UJ(new O9(1.05,0.16,8,18),m);qJ.rotation.set(QJ*1.1,QJ*0.7,0),z.add(qJ)}}else{for(let QJ=-1;QJ<=1;QJ++){let qJ=new UJ(new T0(0.14,0.14,1.85,8),m);qJ.position.set(QJ*0.26,0,0),qJ.rotation.z=QJ*0.18,z.add(qJ)}let KJ=new UJ(new C0(0.28,10,8),c);z.add(KJ)}return z}let v=document.getElementById("worldCanvasWrap"),u=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>0&&window.innerWidth<1100,e=new PK({antialias:!u,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,u?1.15:1.75)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=G7,e.toneMappingExposure=1.15,v.appendChild(e.domElement);let T=new hQ;T.background=new tJ(1248036),T.fog=new L7(1248036,0.0042);let a=new z9(58,Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),0.4,520);function WJ(){let V=Math.max(1,v.clientWidth||window.innerWidth||800),z=Math.max(1,v.clientHeight||window.innerHeight||450);e.setSize(V,z,!1),a.aspect=V/z,a.updateProjectionMatrix()}if(WJ(),typeof ResizeObserver!=="undefined")new ResizeObserver(WJ).observe(v);window.addEventListener("orientationchange",()=>setTimeout(WJ,120)),setTimeout(WJ,180);let l=new iQ(14202110,2496533,1.15);T.add(l);let RJ=new tQ(16773590,1.45);RJ.position.set(80,140,60),T.add(RJ);let r=new r0,XJ=new Float32Array(2700);for(let V=0;V<900;V++){let z=V*73.1%360*Math.PI/180,m=Math.acos(0.15+V*29.7%85/100),c=290+V%50;XJ[V*3]=c*Math.sin(m)*Math.cos(z),XJ[V*3+1]=c*Math.cos(m),XJ[V*3+2]=c*Math.sin(m)*Math.sin(z)}r.setAttribute("position",new x9(XJ,3));let OJ=new uQ(r,new D7({color:16116735,size:1.8,transparent:!0,opacity:0.85}));T.add(OJ);let jJ=new k8(440,440,96,96);jJ.rotateX(-Math.PI/2);let $J=jJ.attributes.position,NJ=new Float32Array($J.count*3),CJ=new tJ;for(let V=0;V<$J.count;V++){let z=$J.getX(V),m=$J.getZ(V),c=A(z,m);if($J.setY(V,c),Math.abs(z)<7&&m>-145&&m<155||Math.abs(m)<7&&z>-145&&z<145)CJ.setHex(3811876);else if(Math.hypot(z,m)<34)CJ.setHex(3811390);else if(m<-68)CJ.setHex(1446960);else if(z<-68)CJ.setHex(8176872);else if(z>68)CJ.setHex(3545105);else if(m>75)CJ.setHex(3018520);else CJ.setHex(2169134);NJ[V*3]=CJ.r,NJ[V*3+1]=CJ.g,NJ[V*3+2]=CJ.b}jJ.setAttribute("color",new x9(NJ,3)),jJ.computeVertexNormals();let uJ=new UJ(jJ,new J0({vertexColors:!0,roughness:0.88,metalness:0.08}));T.add(uJ);let lJ=new b0({color:14853191,transparent:!0,opacity:0.65});for(let[V,z,m,c]of[[0,-68,0.5,130],[0,72,0.5,135],[-68,0,130,0.5],[68,0,130,0.5]]){let KJ=new UJ(new c0(m,0.14,c),lJ);KJ.position.set(V,0.12,z),T.add(KJ)}let SJ=new z0,F0=new UJ(new Y6(24,27,48),new b0({color:14853191,side:F9}));F0.rotation.x=-Math.PI/2,F0.position.y=0.12,SJ.add(F0);let Q0=new UJ(new T0(5.5,7.2,12,16),new J0({color:2758715,roughness:0.4}));Q0.position.set(0,6,-24),SJ.add(Q0);let oJ=w(!0);oJ.scale.setScalar(8.5),oJ.position.set(0,16.5,-24),SJ.add(oJ),T.add(SJ);let _0=N("#38bdf8"),H0=N("#e879f9");[[-28,-118,12,34,12],[28,-118,13,40,12],[-36,-145,14,48,14],[36,-145,14,44,14],[-22,-172,15,54,14],[22,-172,15,50,14],[0,-182,16,62,16]].forEach(([V,z,m,c,KJ],QJ)=>{let qJ=new J0({map:QJ%2===0?_0:H0,roughness:0.35}),mJ=new UJ(new c0(m,c,KJ),qJ);mJ.position.set(V,A(V,z)+c*0.5-1,z),T.add(mJ)});let S0=[];[[0,11,-112],[-18,16,-136],[18,14,-156]].forEach(([V,z,m],c)=>{let KJ=new b0({color:2282478}),QJ=new UJ(new O9(5.2,0.35,12,32),KJ);QJ.position.set(V,z,m),QJ.rotation.y=c===0?0:c===1?0.5:-0.5,T.add(QJ),S0.push({mesh:QJ,idx:c,pos:new x(V,z,m)})});let U9=new J0({color:8246268,emissive:165063,emissiveIntensity:0.35,roughness:0.12,transparent:!0,opacity:0.85});[[-115,-24,16],[-155,-28,22],[-162,12,26],[-125,32,18],[-150,34,20]].forEach(([V,z,m])=>{let c=new UJ(new b9(4.8,m,6),U9);c.position.set(V,A(V,z)+m*0.5-1,z),T.add(c)});let n0=new UJ(new m6(24,32),new J0({color:12248829,roughness:0.08,metalness:0.55}));n0.rotation.x=-Math.PI/2,n0.position.set(-135,0.14,0),T.add(n0);let s0=[];[[-122,-16],[-150,-8],[-132,20]].forEach(([V,z],m)=>{let c=new z0,KJ=A(V,z),QJ=new UJ(new T0(1.4,1.8,5.2,8),new J0({color:16096779,emissive:11817737,emissiveIntensity:0.4}));QJ.position.y=2.6,c.add(QJ);let qJ=new UJ(new u6(2.6,0),U9);qJ.position.y=3.2,c.add(qJ),c.position.set(V,KJ,z),T.add(c),s0.push({group:c,idx:m,hp:3,pos:new x(V,KJ+3,z)})});let T9=new b0({color:16733440}),b=new UJ(new m6(22,28),T9);b.rotation.x=-Math.PI/2,b.position.set(135,0.15,0),T.add(b);let S9=[[118,-28,18],[156,-24,24],[164,18,22],[122,30,16]],L0=new J0({color:2495762,roughness:0.9});S9.forEach(([V,z,m])=>{let c=new UJ(new b9(7.5,m,7),L0);c.position.set(V,A(V,z)+m*0.5-1,z),T.add(c)});let v0=[];[[120,-14],[148,-12],[144,18]].forEach(([V,z],m)=>{let c=new z0,KJ=A(V,z),QJ=new UJ(new T0(2.2,1.3,2.4,12),L0);QJ.position.y=1.2,c.add(QJ);let qJ=new UJ(new b9(1.5,3.8,10),new b0({color:16739072}));qJ.position.y=3.6,qJ.visible=!1,c.add(qJ);let mJ=new UJ(new O9(2.6,0.16,8,20),new b0({color:16486972}));mJ.rotation.x=Math.PI/2,mJ.position.y=2.4,c.add(mJ),c.position.set(V,KJ,z),T.add(c),v0.push({group:c,flame:qJ,ring:mJ,idx:m,pos:new x(V,KJ+2.5,z)})});let A0=new J0({color:2297113,roughness:0.7}),dJ=new J0({color:16041835,roughness:0.45});for(let V=0;V<8;V++){let z=V/8*Math.PI*2,m=Math.cos(z)*34,c=145+Math.sin(z)*34,KJ=new UJ(new T0(2.1,2.6,26,10),A0);KJ.position.set(m,12.5,c),T.add(KJ);let QJ=new UJ(new T0(0.28,0.28,34,8),dJ);QJ.position.set(m*0.5,22,145+Math.sin(z)*17),QJ.rotation.z=Math.cos(z)*1.1,QJ.rotation.x=Math.sin(z)*1.1,T.add(QJ)}let sJ=new UJ(new Y6(28,31,48),new b0({color:15680580,side:F9}));sJ.rotation.x=-Math.PI/2,sJ.position.set(0,0.16,145),T.add(sJ);let d0=P();d0.position.set(8,A(8,-10),-10),d0.rotation.y=-0.6,T.add(d0);let C=f();C.position.set(0,A(0,-135),-135),T.add(C);let M=R();M.position.set(-135,A(-135,4),4),M.rotation.y=Math.PI*0.5,T.add(M);let g=B();g.position.set(135,A(135,4),4),g.rotation.y=-Math.PI*0.5,T.add(g);let YJ=I();YJ.position.set(0,11.5,160),YJ.rotation.y=Math.PI,T.add(YJ);let ZJ=[{id:"barista",name:"Бариста Капуч",mesh:d0,pos:new x(8,2,-10)},{id:"cyber",name:"Кибер-Бин",mesh:C,pos:new x(0,2,-135)},{id:"frost",name:"Леди Фрост",mesh:M,pos:new x(-135,2,4)},{id:"master",name:"Мастер Эспрессо",mesh:g,pos:new x(135,2,4)}],MJ=[[-16,2.5,-14],[18,2.5,12],[0,5.5,24],[-14,3.5,-100],[16,4.5,-128],[0,8.5,-162],[-95,3.5,-8],[-145,3.5,-20],[-125,3.5,16],[95,3.5,8],[148,4.5,14],[130,5.5,-24],[-18,3.5,128],[18,3.5,128],[0,6.5,168]].map(([V,z,m],c)=>{let KJ=w(!0);KJ.scale.setScalar(1.35);let QJ=A(V,m)+z;return KJ.position.set(V,QJ,m),KJ.visible=!K.goldenCups[c],T.add(KJ),{mesh:KJ,idx:c,baseY:QJ,pos:new x(V,QJ,m)}}),i=new b0({color:16436245,transparent:!0,opacity:0.32,side:F9}),JJ=new UJ(new T0(1.1,2.2,65,12,1,!0),i);JJ.position.y=32,T.add(JJ);let FJ=k();FJ.position.set(0,2.5,12),T.add(FJ);let j=k(),t=q("Друг",100,100);t.position.set(0,3.45,0),j.add(t);let o=new UJ(new Y6(1.5,2,28),new b0({color:3718648,side:F9,transparent:!0,opacity:0.85}));o.rotation.x=-Math.PI/2,o.position.y=-0.65,j.add(o),j.visible=!1,T.add(j);let EJ=[],S={pos:new x(0,2.5,12),vel:new x,yaw:0,hp:100,maxHp:100,shield:0,shieldT:0,laserT:0,laserTick:0,fireCd:0,laserCd:0,shieldCd:0,turboEnergy:100},HJ={yaw:0,pitch:0.28,dist:13.5,dragging:!1,lastX:0,lastY:0},PJ={},_J={active:!1,dx:0,dy:0,id:null,cx:0,cy:0},DJ={up:!1,turbo:!1},hJ=[],cJ=[],s={active:!1,hp:800,maxHp:800,atkCd:1,bombCd:3.8,phase:1,hitFlash:0,swingT:0},R0=[],p0=null,f0=!1,c9=!1,x7=document.getElementById("hudZone"),b7=document.getElementById("hudQuestTitle"),g7=document.getElementById("hudQuestDesc"),G8=document.getElementById("hudHpFill"),s6=document.getElementById("hudHpText"),p7=document.getElementById("hudTurboFill"),m7=document.getElementById("hudCups"),F6=document.getElementById("hudCores"),i6=document.getElementById("interactPrompt"),n9=document.getElementById("dialogueBox"),u8=document.getElementById("dlgWho"),B$=document.getElementById("dlgRole"),u7=document.getElementById("dlgText"),s9=document.getElementById("bossHud"),A$=document.getElementById("bossHpFill"),I$=document.getElementById("bossHpText"),l8=document.getElementById("mapModal"),o6=document.getElementById("pauseModal"),D=document.getElementById("owToast"),y=document.getElementById("btnSkillLaser"),n=document.getElementById("btnSkillShield"),p=document.getElementById("radarCanvas"),h=p.getContext("2d"),BJ=document.getElementById("mpBanner"),wJ=document.getElementById("mpDot"),LJ=document.getElementById("mpModeTag"),zJ=document.getElementById("mpCodeTag"),yJ=document.getElementById("mpStatusText"),aJ=document.getElementById("questCard"),K0=document.getElementById("btnMpCopy"),TJ="https://schreba-game-m27u.onrender.com",W0=document.getElementById("mpLobbyOverlay"),y0=document.getElementById("mpLobbyModeLabel"),D0=document.getElementById("mpLobbyCode"),M0=document.getElementById("mpLobbyDot"),e0=document.getElementById("mpLobbyStatus"),fJ=document.getElementById("lobbyHostNick"),W9=document.getElementById("lobbyGuestNick"),Y0=document.getElementById("lobbyGuestState"),t9=document.getElementById("lobbySlotGuest"),J9=Array.from(document.querySelectorAll("[data-lobby-mode]")),d8=document.getElementById("btnLobbyCopy"),i0=document.getElementById("btnLobbyStart"),e9=document.getElementById("btnLobbyLeave"),xJ={active:!1,connected:!1,outEvents:[],lastSyncMs:0,inFlight:!1,latestMyState:null,timer:null};function h0(){return Boolean(X.evConn&&X.evConn.open||X.moveConn&&X.moveConn.open)}function q9(){return Boolean(X.connected||xJ.connected||h0())}function j0(V){if(xJ.latestMyState=V,X.moveConn&&X.moveConn.open)try{X.moveConn.send(V);return}catch(z){}if(X.evConn&&X.evConn.open)try{X.evConn.send(V)}catch(z){}}function X0(V){let z=!1;if(X.evConn&&X.evConn.open)try{X.evConn.send(V),z=!0}catch(m){}else if(X.moveConn&&X.moveConn.open)try{X.moveConn.send(V),z=!0}catch(m){}if(!z&&X.enabled){if(xJ.outEvents.push(V),xJ.outEvents.length>24)xJ.outEvents.shift()}}function g9(V){if(V==="coop")return"Босс 3D (Кооператив)";if(V==="free")return"Свободный полёт (Вдвоём)";return"1 на 1 (Дуэль PvP)"}function Y9(){if(!X.enabled)return;let V=q9();if(X.connected=V,BJ.classList.add("open"),aJ.style.display="none",zJ.textContent="#"+X.code,wJ.classList.toggle("ok",V),M0)M0.classList.toggle("ok",V);let z=g9(X.mode);if(y0)y0.textContent=z.toUpperCase();if(D0)D0.textContent=X.code;if(J9.forEach((qJ)=>{let mJ=qJ.getAttribute("data-lobby-mode");qJ.classList.toggle("active",mJ===X.mode),qJ.disabled=!X.isHost}),fJ)fJ.textContent=X.isHost?X.nick:V?X.remote.nick:"Хост #"+X.code;if(W9)W9.textContent=X.isHost?V?X.remote.nick:"Ожидание…":X.nick;if(t9)t9.classList.toggle("ready",V||!X.isHost);if(Y0)if(X.isHost)Y0.textContent=V?"Подключён ✓":"Введите код #"+X.code,Y0.classList.toggle("wait",!V);else Y0.textContent=V?"Подключён ✓":"Подключение…",Y0.classList.toggle("wait",!V);if(X.mode==="pvp")LJ.textContent="1 на 1 • Счёт "+X.myKills+" : "+X.remoteKills;else if(X.mode==="coop")LJ.textContent="Кооператив vs Босс";else LJ.textContent="Свободный мир (2 игрока)";let m=h0()?"P2P":xJ.connected?"Облако":"",c=X.pingMs>0?" • "+X.pingMs+" мс":"",KJ=m?" ["+m+c+"]":c,QJ;if(!V)QJ=X.isHost?"Комната #"+X.code+" открыта — ждём друга…":"Подключение к комнате #"+X.code+"…";else QJ="Подключено: "+X.remote.nick+KJ;if(yJ.textContent=QJ,e0)e0.textContent=QJ;if(i0)if(X.isHost)i0.style.display="",i0.disabled=!V,i0.classList.toggle("locked",!V),i0.textContent=V?"Начать матч ▶":"Ждём друга…";else i0.style.display="",i0.disabled=!0,i0.classList.add("locked"),i0.textContent=V?"Ждём старт хоста…":"Подключение…";if(W0)W0.classList.toggle("open",!X.matchStarted)}function T8(){if(!X.enabled)return;let V,z,m,c,KJ,QJ;if(X.mode==="coop")V=X.isHost?-2.2:2.2,z=122,m=Math.PI,c=X.isHost?2.2:-2.2,KJ=122,QJ=Math.PI,s.maxHp=1400,s.hp=1400,s.active=X.matchStarted,s9.classList.toggle("open",X.matchStarted);else V=X.isHost?-2.5:2.5,z=10,m=X.isHost?-Math.PI*0.5:Math.PI*0.5,c=X.isHost?2.5:-2.5,KJ=10,QJ=X.isHost?Math.PI*0.5:-Math.PI*0.5,s.active=!1,s9.classList.remove("open");let qJ=A(V,z)+2.2,mJ=A(c,KJ)+2.2;if(S.pos.set(V,qJ,z),S.yaw=m,HJ.yaw=m,S.vel.set(0,0,0),S.hp=S.maxHp,S.shield=0,X.remote.targetPos.set(c,mJ,KJ),X.remote.targetYaw=QJ,X.remote.yaw=QJ,!X.remote.hasPos)j.position.set(c,mJ,KJ),j.rotation.y=QJ}function RW(){let V={t:"mv",x:+S.pos.x.toFixed(2),y:+S.pos.y.toFixed(2),z:+S.pos.z.toFixed(2),yaw:+S.yaw.toFixed(3),f:0,r:0,tb:!1,ls:S.laserT>0,sh:S.shield>0,hp:Math.ceil(S.hp),maxHp:S.maxHp};if(X.isHost&&X.mode==="coop")V.bx=+YJ.position.x.toFixed(2),V.by=+YJ.position.y.toFixed(2),V.bz=+YJ.position.z.toFixed(2),V.bhp=Math.ceil(s.hp),V.bmax=s.maxHp,V.bph=s.phase;return V}function a6(){let V=RW();xJ.latestMyState=V,X0(V)}function l7(V){if(X.matchStarted=!0,X.remote.hasPos=!1,T8(),X.mode==="coop")s.active=!0,s9.classList.add("open");if(j.visible=q9(),G(t,X.remote.nick,X.remote.hp,X.remote.maxHp),Y9(),a6(),!V&&X.isHost)X0({t:"startMatch",mode:X.mode}),fetch(TJ+"/api/room/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:X.code,mode:X.mode})}).catch(()=>{});L("ring"),V0(X.mode==="coop"?"Кооперативный бой против 3D Босса Зворочива начался!":X.mode==="free"?"Свободный 3D-полёт вдвоём начался!":"Матч 1 на 1 начался!")}function _$(V){if(!V||typeof V!=="object")return;if(V.t==="ping"){X0({t:"pong",ts:V.ts});return}if(V.t==="pong"){if(typeof V.ts==="number")X.pingMs=Math.max(1,Math.min(999,Math.round(performance.now()-V.ts))),Y9();return}if(V.t==="mode"){if(!X.isHost&&(V.mode==="coop"||V.mode==="pvp"||V.mode==="free"))X.mode=V.mode,T8(),Y9(),V0("Хост выбрал режим: "+g9(X.mode));return}if(V.t==="mv"){let z=Math.max(A(V.x||0,V.z||0)+1.65,Number(V.y)||2.2);if(X.remote.targetPos.set(Number(V.x)||0,z,Number(V.z)||0),X.remote.targetYaw=Number(V.yaw)||0,!X.remote.hasPos)X.remote.hasPos=!0,j.position.copy(X.remote.targetPos),X.remote.yaw=X.remote.targetYaw,j.rotation.y=X.remote.yaw;if(X.remote.fwd=V.f||0,X.remote.right=V.r||0,X.remote.turbo=!!V.tb,X.remote.laser=!!V.ls,X.remote.shield=!!V.sh,typeof V.hp==="number")X.remote.hp=V.hp;if(typeof V.maxHp==="number")X.remote.maxHp=V.maxHp;if(j.visible=X.remote.alive,!X.isHost&&X.mode==="coop"&&typeof V.bhp==="number")YJ.position.set(V.bx,V.by,V.bz),s.hp=V.bhp,s.maxHp=V.bmax||1400,s.phase=V.bph||1,s.active=X.matchStarted&&s.hp>0,s9.classList.toggle("open",s.active);return}if(V.t==="hello"){if(X.remote.nick=String(V.nick||"Друг").slice(0,16),!X.isHost&&(V.mode==="coop"||V.mode==="pvp"||V.mode==="free"))X.mode=V.mode,T8();if(X.connected=!0,j.visible=!0,G(t,X.remote.nick,X.remote.hp,X.remote.maxHp),Y9(),X0({t:"helloAck",nick:X.nick,mode:X.mode,started:X.matchStarted}),a6(),!X.helloAck)X.helloAck=!0,V0("Игрок "+X.remote.nick+" подключился!"),L("ring");return}if(V.t==="helloAck"){if(X.remote.nick=String(V.nick||"Друг").slice(0,16),!X.isHost&&(V.mode==="coop"||V.mode==="pvp"||V.mode==="free"))X.mode=V.mode,T8();if(X.connected=!0,X.helloAck=!0,j.visible=!0,G(t,X.remote.nick,X.remote.hp,X.remote.maxHp),Y9(),a6(),!X.isHost&&V.started&&!X.matchStarted)l7(!0);return}if(V.t==="startMatch"){if(V.mode==="coop"||V.mode==="pvp"||V.mode==="free")X.mode=V.mode;if(!X.matchStarted)l7(!0);return}if(V.t==="shot"){let z=w(!1);z.position.set(V.x,V.y,V.z),T.add(z),EJ.push({mesh:z,vel:new x(V.vx,V.vy,V.vz),life:1.9});return}if(V.t==="hitPlayer"&&X.mode==="pvp"&&X.matchStarted&&X.respawnT<=0){let z=Math.max(1,Number(V.dmg)||15);if(S.shield>0){let m=Math.min(S.shield,z);S.shield-=m,z-=m}if(z>0)S.hp=Math.max(0,S.hp-z),L("hurt");if(S.hp<=0)X.remoteKills+=1,X.respawnT=3,Y9(),X0({t:"killed"}),V0("Вас победил "+X.remote.nick+"! Возрождение через 3 сек…");return}if(V.t==="killed"){X.myKills+=1,X.remote.alive=!1,j.visible=!1,Y9(),L("win"),V0("Победа в стычке! Счёт "+X.myKills+" : "+X.remoteKills);return}if(V.t==="respawn"){X.remote.alive=!0,X.remote.hp=100,X.remote.targetPos.set(V.x,V.y,V.z),j.position.set(V.x,V.y,V.z),j.visible=!0;return}if(V.t==="bossDmg"&&X.isHost&&X.mode==="coop"&&s.active){C$(Number(V.dmg)||24);return}if(V.t==="bossNoodle"&&!X.isHost&&X.mode==="coop"){let z=d(!!V.bomb);z.position.set(V.x,V.y,V.z),T.add(z),cJ.push({mesh:z,vel:new x(V.vx,V.vy,V.vz),bomb:!!V.bomb,life:3.4});return}if(V.t==="bossWin"&&!X.isHost)s.active=!1,s.hp=0,s9.classList.remove("open"),cJ.forEach((z)=>T.remove(z.mesh)),cJ.length=0,H(1500),L("win"),V0("Кооперативная победа! +1 500 монет!")}function VW(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(X.code).then(()=>V0("Код "+X.code+" скопирован!"),()=>V0("Код комнаты: "+X.code));else V0("Код комнаты: "+X.code)}async function zH(){xJ.active=!0;let V=X.isHost?"host":"guest",z=X.isHost?"/api/room/create":"/api/room/join";try{let c=await fetch(TJ+z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:X.code,nick:X.nick,mode:X.mode})});if(c.ok){let KJ=await c.json();if(KJ&&KJ.room){if(!X.isHost&&KJ.room.mode)X.mode=KJ.room.mode,T8();if(!X.isHost&&KJ.room.hostNick)X.remote.nick=KJ.room.hostNick,G(t,X.remote.nick,X.remote.hp,X.remote.maxHp);Y9()}}}catch(c){}let m=async()=>{if(!xJ.active||xJ.inFlight)return;let c=h0()&&X.matchStarted?1500:X.matchStarted?95:550,KJ=performance.now();if(KJ-xJ.lastSyncMs<c)return;xJ.lastSyncMs=KJ,xJ.inFlight=!0;let QJ=performance.now();try{let qJ=xJ.outEvents.splice(0,xJ.outEvents.length),mJ=xJ.latestMyState||RW(),U0=await fetch(TJ+"/api/room/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:X.code,role:V,nick:X.nick,state:mJ,events:qJ})});if(U0.ok){let gJ=await U0.json(),$0=Math.max(1,Math.min(999,Math.round(performance.now()-QJ)));if(!h0())X.pingMs=$0;let eJ=xJ.connected;if(xJ.connected=!!gJ.peerConnected,gJ.room){let O0=X.isHost?gJ.room.guestNick:gJ.room.hostNick;if(O0&&O0!==X.remote.nick)X.remote.nick=O0,G(t,X.remote.nick,X.remote.hp,X.remote.maxHp);if(!X.isHost&&gJ.room.mode&&gJ.room.mode!==X.mode)X.mode=gJ.room.mode,T8();if(!X.isHost&&gJ.room.started&&!X.matchStarted)l7(!0)}if(xJ.connected&&!eJ&&!X.helloAck)X.helloAck=!0,j.visible=!0,V0("Игрок "+X.remote.nick+" подключился!"),L("ring");if(xJ.connected&&!h0()&&gJ.peerState)_$(gJ.peerState);if(Array.isArray(gJ.peerEvents))for(let O0 of gJ.peerEvents)_$(O0);Y9()}}catch(qJ){}finally{xJ.inFlight=!1}};xJ.timer=setInterval(m,90),m()}function kH(){if(!X.enabled||X.code.length!==4)return;if(T8(),Y9(),K0)K0.addEventListener("click",VW);if(d8)d8.addEventListener("click",VW);if(J9.forEach((QJ)=>{QJ.addEventListener("click",()=>{if(!X.isHost)return;let qJ=QJ.getAttribute("data-lobby-mode");if(qJ!=="pvp"&&qJ!=="coop"&&qJ!=="free")return;X.mode=qJ,T8(),Y9(),X0({t:"mode",mode:qJ}),fetch(TJ+"/api/room/mode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:X.code,mode:qJ})}).catch(()=>{})})}),i0)i0.addEventListener("click",()=>{if(X.isHost&&q9())l7(!1)});if(e9)e9.addEventListener("click",()=>{if(xJ.active=!1,xJ.timer)clearInterval(xJ.timer);if(X.peer)try{X.peer.destroy()}catch(QJ){}window.location.href="./schreba-game.html#rooms"});zH();let V={debug:1,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}]}},z="schreba-openworld-3d-v2-"+X.code,m=X.isHost?new h7(z,V):new h7(void 0,V);X.peer=m;function c(QJ,qJ){if(X.connected=!0,Y9(),!qJ){if(X0({t:"hello",nick:X.nick,mode:X.mode}),a6(),X0({t:"ping",ts:performance.now()}),!X.isHost&&!X.moveConn&&X.peer&&!X.peer.destroyed)try{let mJ=X.peer.connect(z,{label:"move",reliable:!1,serialization:"json"});KJ(mJ)}catch(mJ){}}}function KJ(QJ){let qJ=QJ.label==="move";if(qJ)X.moveConn=QJ;else X.evConn=QJ;if(QJ.open)c(QJ,qJ);else QJ.on("open",()=>c(QJ,qJ));QJ.on("data",_$),QJ.on("close",()=>{if(qJ)X.moveConn=null;else X.evConn=null;if(!q9())X.connected=!1,X.helloAck=!1,X.pingMs=0,j.visible=!1,Y9(),V0("Второй игрок отключился")})}m.on("open",()=>{if(X.isHost)Y9();else{let QJ=m.connect(z,{label:"events",reliable:!0,serialization:"json"});KJ(QJ)}}),m.on("connection",(QJ)=>{KJ(QJ)}),m.on("disconnected",()=>{if(!m.destroyed)try{m.reconnect()}catch(QJ){}}),m.on("error",()=>{Y9()})}let z$=null;function V0(V){if(D.textContent=V,D.classList.add("show"),z$)clearTimeout(z$);z$=setTimeout(()=>D.classList.remove("show"),2600)}function J8(V,z){R0=V.slice(),p0=z||null,d7()}function d7(){if(R0.length===0){n9.classList.remove("open");let z=p0;if(p0=null,z)z();return}let V=R0.shift();u8.textContent=V.who,B$.textContent=V.role,u7.textContent=V.text,n9.classList.add("open"),L("talk")}function CH(){if(K.chapter===1)return{title:"Глава 1: Площадь Капучино",desc:"Поговори с Баристой Капучем на площади [E]",target:ZJ[0].pos,color:14853191};if(K.chapter===2){if(!K.talkedNeon)return{title:"Глава 2: Неоновый след",desc:"Лети на Север в Неон-Сити и найди Кибер-Бина [E]",target:ZJ[1].pos,color:2282478};let V=K.ringsCleared.filter((m)=>!m).length,z=S0.find((m)=>!K.ringsCleared[m.idx]);return{title:"Глава 2: Энергокольца ("+(3-V)+"/3)",desc:"Пролети сквозь 3 светящихся кольца в небе Неон-Сити",target:z?z.pos:ZJ[1].pos,color:2282478}}if(K.chapter===3){if(!K.talkedIce)return{title:"Глава 3: Холодная обжарка",desc:"Лети на Запад на Ледяной Хребет к Леди Фрост [E]",target:ZJ[2].pos,color:8246268};let V=K.totemsCleared.filter((m)=>!m).length,z=s0.find((m)=>!K.totemsCleared[m.idx]);return{title:"Глава 3: Лапше-Тотемы ("+(3-V)+"/3)",desc:"Разбей 3 тотема выстрелами кофе [F / Клик]",target:z?z.pos:ZJ[2].pos,color:8246268}}if(K.chapter===4){if(!K.talkedVolcano)return{title:"Глава 4: Кузница Эспрессо",desc:"Лети на Восток в Долину Обжарки к Мастеру Эспрессо [E]",target:ZJ[3].pos,color:16486972};let V=K.braziersCleared.filter((m)=>!m).length,z=v0.find((m)=>!K.braziersCleared[m.idx]);return{title:"Глава 4: Жаровни ("+(3-V)+"/3)",desc:"Зажги 3 вулканические жаровни (подлети ближе)",target:z?z.pos:ZJ[3].pos,color:16486972}}if(K.chapter===5)return{title:"Глава 5: Цитадель Спагетти",desc:s.active?"Победи 3D Босса Зворочива! Кофе [F], Лазер [2], Щит [3]":"Лети на Юг в Цитадель и сразись со Зворочивым!",target:new x(0,8,152),color:15680580};return{title:"Свободный режим 3D",desc:"Исследуй мир, собери 15 золотых чашек или сразись со Зворочивым на Юге!",target:null,color:16436245}}function r6(){S0.forEach((V)=>{V.mesh.visible=K.chapter>=2&&!K.ringsCleared[V.idx]}),s0.forEach((V)=>{V.group.visible=!K.totemsCleared[V.idx]}),v0.forEach((V)=>{V.flame.visible=!!K.braziersCleared[V.idx]}),MJ.forEach((V)=>{V.mesh.visible=!K.goldenCups[V.idx]})}r6();function k$(){if(S.fireCd>0||n9.classList.contains("open")||f0||c9)return;S.fireCd=0.28;let V=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw)).normalize();if(s.active){let c=YJ.position.clone().sub(S.pos);if(c.length()<75)V.copy(c.normalize())}let z=w(!1);z.position.copy(S.pos).add(new x(0,1,0)).addScaledVector(V,1.5),T.add(z);let m=V.multiplyScalar(58);if(hJ.push({mesh:z,vel:m,life:1.9}),X.enabled&&X.connected)X0({t:"shot",x:z.position.x,y:z.position.y,z:z.position.z,vx:m.x,vy:m.y,vz:m.z});L("shoot")}function LW(){if(!K.cores.flame){V0("Лазер откроется в Главе 4 (Долина Обжарки)");return}if(S.laserCd>0){V0("Лазер перезаряжается ("+S.laserCd.toFixed(1)+"с)");return}S.laserT=2.6,S.laserCd=7.5,S.laserTick=0,L("laser"),V0("Двойной Лазер из глаз!")}function MW(){if(!K.cores.ice){V0("Щит откроется в Главе 3 (Ледяной Хребет)");return}if(S.shieldCd>0){V0("Щит перезаряжается ("+S.shieldCd.toFixed(1)+"с)");return}S.shield=60,S.shieldT=5.5,S.shieldCd=9,S.hp=Math.min(S.maxHp,S.hp+20),L("shield"),V0("Кофейный Щит +60 / +20 HP!")}function DW(){s.active=!0,s.hp=s.maxHp,s.atkCd=1.1,s.bombCd=3.5,s.phase=1,S.hp=S.maxHp,s9.classList.add("open")}function BW(){if(n9.classList.contains("open")){d7();return}if(f0||c9)return;for(let V of ZJ)if(S.pos.distanceTo(V.pos)<13){if(V.id==="barista"){if(K.chapter===1)J8(Z.plaza_intro,()=>{K.talkedPlaza=!0,K.chapter=2,r6(),Y(),V0("Глава 2 открыта: лети в Ночной Неон-Сити!")});else if(K.chapter>=6)V0("Бариста Капуч: «Славная победа, Жреба! Исследуй мир!»");else V0("Бариста Капуч: «Следуй за золотым лучом-маяком!»");return}if(V.id==="cyber"){if(K.chapter===2&&!K.talkedNeon)J8(Z.neon_intro,()=>{K.talkedNeon=!0,r6(),Y()});else V0("Кибер-Бин: «Пролетай сквозь голубые кольца в небе!»");return}if(V.id==="frost"){if(K.chapter===3&&!K.talkedIce)J8(Z.ice_intro,()=>{K.talkedIce=!0,r6(),Y()});else V0("Леди Фрост: «Разбей 3 Лапше-Тотема горячим кофе (F)!»");return}if(V.id==="master"){if(K.chapter===4&&!K.talkedVolcano)J8(Z.volcano_intro,()=>{K.talkedVolcano=!0,r6(),Y()});else V0("Мастер Эспрессо: «Зажги все 3 вулканические жаровни!»");return}}if(K.chapter===6&&!s.active&&S.pos.distanceTo(new x(0,4,145))<28)J8(Z.boss_intro,DW)}function PH(V){let z=$.find((QJ)=>QJ.id===V);if(!z)return;let m=z.x,c=z.id==="citadel"?z.z-22:z.z+12;S.pos.set(m,A(m,c)+2.8,c),S.vel.set(0,0,0);let KJ=z.id==="citadel"?Math.PI:z.id==="ice"?Math.PI*0.5:z.id==="volcano"?-Math.PI*0.5:0;S.yaw=KJ,HJ.yaw=KJ,f0=!1,l8.classList.remove("open"),V0("Перелёт: "+z.name),L("ring")}window.addEventListener("keydown",(V)=>{let z=V.code;if(PJ[z]=!0,z==="KeyE")V.preventDefault(),BW();else if(z==="KeyF")V.preventDefault(),k$();else if(z==="Digit2"||z==="KeyR")V.preventDefault(),LW();else if(z==="Digit3"||z==="KeyQ")V.preventDefault(),MW();else if(z==="KeyM")V.preventDefault(),f0=!f0,l8.classList.toggle("open",f0);else if(z==="Escape")if(f0)f0=!1,l8.classList.remove("open");else if(n9.classList.contains("open"))d7();else c9=!c9,o6.classList.toggle("open",c9)}),window.addEventListener("keyup",(V)=>{PJ[V.code]=!1}),e.domElement.addEventListener("pointerdown",(V)=>{if(V.button===0)HJ.dragging=!0,HJ.lastX=V.clientX,HJ.lastY=V.clientY}),window.addEventListener("pointermove",(V)=>{if(!HJ.dragging)return;let z=V.clientX-HJ.lastX,m=V.clientY-HJ.lastY;HJ.lastX=V.clientX,HJ.lastY=V.clientY,HJ.yaw-=z*0.0055,HJ.pitch=Math.max(0.08,Math.min(0.82,HJ.pitch+m*0.0045))}),window.addEventListener("pointerup",()=>{HJ.dragging=!1}),e.domElement.addEventListener("dblclick",()=>k$()),document.getElementById("btnBackModes").addEventListener("click",()=>{if(Y(),X.peer)try{X.peer.destroy()}catch(V){}window.location.href=X.enabled?"./schreba-game.html#rooms":"./schreba-game.html#modes"}),document.getElementById("btnOpenMap").addEventListener("click",()=>{f0=!f0,l8.classList.toggle("open",f0)}),document.getElementById("btnCloseMap").addEventListener("click",()=>{f0=!1,l8.classList.remove("open")}),document.querySelectorAll("[data-travel]").forEach((V)=>{V.addEventListener("click",()=>PH(V.getAttribute("data-travel")))}),document.getElementById("btnDlgNext").addEventListener("click",d7),document.getElementById("btnSkillCoffee").addEventListener("click",k$),y.addEventListener("click",LW),n.addEventListener("click",MW),document.getElementById("btnInteract").addEventListener("click",BW),document.getElementById("btnPauseResume").addEventListener("click",()=>{c9=!1,o6.classList.remove("open")}),document.getElementById("btnPauseReset").addEventListener("click",()=>{localStorage.removeItem("schreba_openworld_v1"),window.location.reload()}),document.getElementById("btnPauseExit").addEventListener("click",()=>{Y(),window.location.href="./schreba-game.html#modes"});let c8=document.getElementById("touchStick"),AW=document.getElementById("touchKnob");if(c8){c8.addEventListener("pointerdown",(z)=>{z.stopPropagation();let m=c8.getBoundingClientRect();_J.active=!0,_J.id=z.pointerId,_J.cx=m.left+m.width*0.5,_J.cy=m.top+m.height*0.5,c8.setPointerCapture(z.pointerId)}),c8.addEventListener("pointermove",(z)=>{if(!_J.active||z.pointerId!==_J.id)return;let m=38,c=z.clientX-_J.cx,KJ=z.clientY-_J.cy,QJ=Math.hypot(c,KJ);if(QJ>m)c=c/QJ*m,KJ=KJ/QJ*m;_J.dx=c/m,_J.dy=KJ/m,AW.style.transform="translate("+c+"px, "+KJ+"px)"});let V=()=>{_J.active=!1,_J.dx=0,_J.dy=0,AW.style.transform="translate(0px, 0px)"};c8.addEventListener("pointerup",V),c8.addEventListener("pointercancel",V)}let c7=document.getElementById("btnTouchUp");if(c7)c7.addEventListener("pointerdown",(V)=>{V.stopPropagation(),DJ.up=!0}),c7.addEventListener("pointerup",()=>{DJ.up=!1}),c7.addEventListener("pointercancel",()=>{DJ.up=!1});let n7=document.getElementById("btnTouchTurbo");if(n7)n7.addEventListener("pointerdown",(V)=>{V.stopPropagation(),DJ.turbo=!0}),n7.addEventListener("pointerup",()=>{DJ.turbo=!1}),n7.addEventListener("pointercancel",()=>{DJ.turbo=!1});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)});function TH(V){let{width:z,height:m}=p,c=z*0.5,KJ=m*0.5;h.clearRect(0,0,z,m),h.save(),h.beginPath(),h.arc(c,KJ,c-2,0,Math.PI*2),h.fillStyle="rgba(12, 6, 24, 0.84)",h.fill(),h.strokeStyle="rgba(226, 164, 71, 0.55)",h.lineWidth=2,h.stroke(),h.clip();let QJ=0.29;h.strokeStyle="rgba(255, 255, 255, 0.16)",h.lineWidth=2,h.beginPath(),h.moveTo(c,KJ-150*QJ),h.lineTo(c,KJ+150*QJ),h.moveTo(c-150*QJ,KJ),h.lineTo(c+150*QJ,KJ),h.stroke();for(let U0 of $){let gJ=c+U0.x*QJ,$0=KJ+U0.z*QJ;h.fillStyle=U0.color,h.beginPath(),h.arc(gJ,$0,5,0,Math.PI*2),h.fill()}if(V&&V.target){let U0=c+V.target.x*QJ,gJ=KJ+V.target.z*QJ;h.strokeStyle="#fde047",h.lineWidth=2,h.beginPath(),h.arc(U0,gJ,7+Math.sin(performance.now()*0.008)*2.5,0,Math.PI*2),h.stroke()}if(X.enabled&&X.connected&&X.remote.alive){let U0=c+j.position.x*QJ,gJ=KJ+j.position.z*QJ;h.fillStyle="#38bdf8",h.beginPath(),h.arc(U0,gJ,5.5,0,Math.PI*2),h.fill(),h.strokeStyle="#ffffff",h.lineWidth=1.5,h.stroke()}let qJ=c+S.pos.x*QJ,mJ=KJ+S.pos.z*QJ;h.save(),h.translate(qJ,mJ),h.rotate(-S.yaw),h.fillStyle="#ffffff",h.beginPath(),h.moveTo(0,-6),h.lineTo(4.5,5),h.lineTo(-4.5,5),h.closePath(),h.fill(),h.restore(),h.restore()}let IW=performance.now(),B9=0;function _W(V){requestAnimationFrame(_W);let z=Math.min(0.05,Math.max(0.001,(V-IW)/1000));if(IW=V,c9){e.render(T,a);return}if(B9+=z,S.fireCd>0)S.fireCd=Math.max(0,S.fireCd-z);if(S.laserCd>0)S.laserCd=Math.max(0,S.laserCd-z);if(S.shieldCd>0)S.shieldCd=Math.max(0,S.shieldCd-z);if(S.shieldT>0){if(S.shieldT=Math.max(0,S.shieldT-z),S.shieldT<=0)S.shield=0}let m=!n9.classList.contains("open")&&!f0&&(!X.enabled||X.matchStarted),c=0,KJ=0,QJ=0,qJ=!1;if(m){if(PJ.KeyW||PJ.ArrowUp)c+=1;if(PJ.KeyS||PJ.ArrowDown)c-=1;if(PJ.KeyD||PJ.ArrowRight)KJ+=1;if(PJ.KeyA||PJ.ArrowLeft)KJ-=1;if(_J.active)KJ+=_J.dx,c-=_J.dy;if(PJ.Space||DJ.up)QJ+=1;if(PJ.KeyC)QJ-=1;qJ=(PJ.ShiftLeft||PJ.ShiftRight||DJ.turbo)&&S.turboEnergy>4}let mJ=qJ?K.cores.speed?1.95:1.55:1;if(qJ&&(Math.abs(c)>0.1||Math.abs(KJ)>0.1))S.turboEnergy=Math.max(0,S.turboEnergy-28*z);else S.turboEnergy=Math.min(100,S.turboEnergy+22*z);let U0=24*mJ,gJ=Math.sin(HJ.yaw),$0=Math.cos(HJ.yaw),eJ=-gJ*c+$0*KJ,O0=-$0*c-gJ*KJ,Q9=Math.hypot(eJ,O0);if(Q9>0.05){let AJ=eJ/Math.max(1,Q9),pJ=O0/Math.max(1,Q9);S.vel.x+=(AJ*U0-S.vel.x)*Math.min(1,z*7),S.vel.z+=(pJ*U0-S.vel.z)*Math.min(1,z*7);let $9=Math.atan2(-AJ,-pJ)-S.yaw;while($9>Math.PI)$9-=Math.PI*2;while($9<-Math.PI)$9+=Math.PI*2;S.yaw+=$9*Math.min(1,z*9)}else S.vel.x*=Math.pow(0.06,z),S.vel.z*=Math.pow(0.06,z);let E0=A(S.pos.x,S.pos.z)+1.85;if(QJ>0)S.vel.y+=(18-S.vel.y)*Math.min(1,z*6);else if(QJ<0)S.vel.y+=(-18-S.vel.y)*Math.min(1,z*6);else{let AJ=Math.max(E0,S.pos.y-3.2*z);S.vel.y+=((AJ-S.pos.y)*5-S.vel.y)*Math.min(1,z*5)}S.pos.addScaledVector(S.vel,z),S.pos.x=Math.max(-205,Math.min(205,S.pos.x)),S.pos.z=Math.max(-205,Math.min(205,S.pos.z));let w0=A(S.pos.x,S.pos.z)+1.65;if(S.pos.y<w0){if(S.pos.y=w0,S.vel.y<0)S.vel.y=0}if(S.pos.y>42)S.pos.y=42;FJ.position.copy(S.pos),FJ.position.y+=Math.sin(B9*3.8)*0.18,FJ.rotation.y=S.yaw,FJ.rotation.z=-KJ*0.16,FJ.rotation.x=c*0.1;let m0=FJ.userData,j9=(qJ?1.7:0.95)+Math.sin(B9*36)*0.18;if(m0.flames.forEach((AJ)=>AJ.scale.set(1,j9,1)),m0.wheelGroup.rotation.z=-KJ*0.5,m0.ears[0].rotation.z=0.42+Math.sin(B9*6)*0.05,m0.ears[1].rotation.z=-0.42-Math.sin(B9*6)*0.05,m0.shieldDome.visible=S.shield>0||S.shieldT>0,m0.laserGroup.visible=S.laserT>0,m0.glassesMat.emissive.setHex(S.laserT>0?16716083:0),m0.glassesMat.emissiveIntensity=S.laserT>0?2.5:0,S.laserT>0){if(S.laserT=Math.max(0,S.laserT-z),S.laserTick-=z,S.laserTick<=0){if(S.laserTick=0.14,s.active){let AJ=YJ.position.clone().sub(S.pos),pJ=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw));if(AJ.length()<62&&AJ.clone().setY(0).normalize().dot(pJ)>0.65)if(X.enabled&&!X.isHost)X0({t:"bossDmg",dmg:24});else C$(24)}if(X.enabled&&X.connected&&X.mode==="pvp"&&X.remote.alive){let AJ=j.position.clone().sub(S.pos),pJ=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw));if(AJ.length()<52&&AJ.clone().setY(0).normalize().dot(pJ)>0.72)X0({t:"hitPlayer",dmg:14}),L("hit")}s0.forEach((AJ)=>{if(K.totemsCleared[AJ.idx])return;if(S.pos.distanceTo(AJ.pos)<38)zW(AJ,2)})}}if(oJ.rotation.y=B9*0.45,C.userData.ring)C.userData.ring.rotation.z=B9*1.4;if(C.position.y=A(0,-135)+Math.sin(B9*2.8)*0.35,M.userData.crown)M.userData.crown.rotation.y=B9*1.6;if(g.userData.core){let AJ=1+Math.sin(B9*5)*0.08;g.userData.core.scale.setScalar(AJ)}if(MJ.forEach((AJ)=>{if(K.goldenCups[AJ.idx])return;if(AJ.mesh.rotation.y=B9*2.2+AJ.idx,AJ.mesh.position.y=AJ.baseY+Math.sin(B9*3+AJ.idx)*0.45,S.pos.distanceTo(AJ.mesh.position)<4.2)K.goldenCups[AJ.idx]=!0,AJ.mesh.visible=!1,H(100),Y(),L("cup"),V0("Золотой капучино! +100 монет ("+K.goldenCups.filter(Boolean).length+"/15)")}),K.chapter===2&&K.talkedNeon)S0.forEach((AJ)=>{if(K.ringsCleared[AJ.idx])return;if(AJ.mesh.rotation.z=B9*1.5,S.pos.distanceTo(AJ.pos)<6.4){K.ringsCleared[AJ.idx]=!0,AJ.mesh.visible=!1,L("ring");let pJ=K.ringsCleared.filter(Boolean).length;if(V0("Энергокольцо пройдено ("+pJ+"/3)!"),pJ===3)K.cores.speed=!0,K.chapter=3,Y(),J8(Z.neon_done);else Y()}});if(K.chapter===4&&K.talkedVolcano)v0.forEach((AJ)=>{if(K.braziersCleared[AJ.idx])return;if(AJ.ring.rotation.z=B9*2,S.pos.distanceTo(AJ.pos)<6.5){K.braziersCleared[AJ.idx]=!0,AJ.flame.visible=!0,L("ring");let pJ=K.braziersCleared.filter(Boolean).length;if(V0("Жаровня зажжена ("+pJ+"/3)!"),pJ===3)K.cores.flame=!0,K.chapter=5,Y(),J8(Z.volcano_done);else Y()}});if(K.chapter===5&&!s.active&&!n9.classList.contains("open")){if(S.pos.distanceTo(new x(0,4,145))<36)J8(Z.boss_intro,DW)}for(let AJ=hJ.length-1;AJ>=0;AJ--){let pJ=hJ[AJ];pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=6*z,pJ.life-=z;let u0=pJ.life<=0;if(!u0&&K.chapter===3&&K.talkedIce)for(let $9 of s0){if(K.totemsCleared[$9.idx])continue;if(pJ.mesh.position.distanceTo($9.pos)<4.2){zW($9,1),u0=!0;break}}if(!u0&&s.active){if(pJ.mesh.position.distanceTo(YJ.position)<4.8){if(X.enabled&&!X.isHost)X0({t:"bossDmg",dmg:26});else C$(26);u0=!0}}if(!u0&&X.enabled&&X.connected&&X.mode==="pvp"&&X.remote.alive){if(pJ.mesh.position.distanceTo(j.position)<3)X0({t:"hitPlayer",dmg:18}),L("hit"),u0=!0}if(u0)T.remove(pJ.mesh),hJ.splice(AJ,1)}s.swingT+=z;let Q8=s.active?18:8;if(YJ.position.x=Math.sin(s.swingT*(s.phase>=2?1.45:0.95))*Q8,YJ.position.y=11.5+Math.cos(s.swingT*2.1)*1.4,YJ.userData.bodyPivot.rotation.z=Math.cos(s.swingT*0.95)*0.14,s.hitFlash>0)s.hitFlash=Math.max(0,s.hitFlash-z),YJ.userData.pastaSkin.emissive.setHex(s.hitFlash>0?6693376:0);if(s.active&&(!X.enabled||X.isHost)){if(s.phase=s.hp<s.maxHp*0.45?2:1,s.atkCd-=z,s.atkCd<=0)s.atkCd=s.phase===2?0.85:1.25,kW(!1);if(s.bombCd-=z,s.bombCd<=0)s.bombCd=s.phase===2?2.8:4,kW(!0)}for(let AJ=cJ.length-1;AJ>=0;AJ--){let pJ=cJ[AJ];pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=4.5*z,pJ.mesh.rotation.y+=3.2*z,pJ.life-=z;let u0=pJ.life<=0||pJ.mesh.position.y<0;if(!u0&&pJ.mesh.position.distanceTo(S.pos)<(pJ.bomb?3.2:2.3)){let $9=pJ.bomb?22:12;if(S.shield>0){let A9=Math.min(S.shield,$9);S.shield-=A9,$9-=A9}if($9>0)S.hp=Math.max(0,S.hp-$9),L("hurt");if(S.hp<=0)s.active=!1,s9.classList.remove("open"),S.hp=S.maxHp,S.pos.set(0,3,108),V0("Жреба отступил! Подлечись и попробуй снова!");u0=!0}if(u0)T.remove(pJ.mesh),cJ.splice(AJ,1)}let w9=$[0],$8=1/0;for(let AJ of $){let pJ=Math.hypot(S.pos.x-AJ.x,S.pos.z-AJ.z);if(pJ<$8)$8=pJ,w9=AJ}T.fog.color.lerp(new tJ(w9.fog),z*2.5),T.background.lerp(new tJ(w9.fog),z*2.5);let Z8=CH();if(Z8.target)JJ.visible=!0,JJ.position.set(Z8.target.x,32,Z8.target.z),i.color.setHex(Z8.color);else JJ.visible=!1;let p9="";for(let AJ of ZJ)if(S.pos.distanceTo(AJ.pos)<13){p9="Нажми [E] — поговорить с "+AJ.name;break}if(!p9&&K.chapter===6&&!s.active&&S.pos.distanceTo(new x(0,4,145))<28)p9="Нажми [E] — реванш с 3D Боссом Зворочивым";i6.textContent=p9,i6.classList.toggle("show",!!p9&&!n9.classList.contains("open")&&!f0),x7.textContent=w9.name,x7.style.borderColor=w9.color,b7.textContent=Z8.title,g7.textContent=Z8.desc,G8.style.width=Math.round(S.hp/S.maxHp*100)+"%",s6.textContent=Math.ceil(S.hp)+" HP"+(S.shield>0?" (+"+Math.ceil(S.shield)+" щит)":""),p7.style.width=Math.round(S.turboEnergy)+"%",m7.textContent=K.goldenCups.filter(Boolean).length+" / 15";let P$=(K.cores.speed?1:0)+(K.cores.ice?1:0)+(K.cores.flame?1:0);if(F6.textContent=P$+" / 3",y.classList.toggle("locked",!K.cores.flame),n.classList.toggle("locked",!K.cores.ice),y.textContent=!K.cores.flame?"Лазер \uD83D\uDD12":S.laserCd>0?"Лазер "+S.laserCd.toFixed(1)+"с":"Лазер [2]",n.textContent=!K.cores.ice?"Щит \uD83D\uDD12":S.shieldCd>0?"Щит "+S.shieldCd.toFixed(1)+"с":"Щит [3]",s.active)A$.style.width=Math.round(s.hp/s.maxHp*100)+"%",I$.textContent=Math.ceil(s.hp)+" / "+s.maxHp+" HP";if(X.enabled){if(X.respawnT>0){if(X.respawnT=Math.max(0,X.respawnT-z),FJ.visible=!1,X.respawnT<=0){FJ.visible=!0,S.hp=S.maxHp,S.shield=0;let AJ=(Math.random()-0.5)*26,pJ=X.mode==="coop"?120:(Math.random()-0.5)*26;S.pos.set(AJ,A(AJ,pJ)+2.8,pJ),X0({t:"respawn",x:S.pos.x,y:S.pos.y,z:S.pos.z}),V0("Вы возродились!")}}if(X.connected){if(X.pingAcc+=z,X.pingAcc>=1.5)X.pingAcc=0,X0({t:"ping",ts:performance.now()});if(!X.helloAck){if(X.helloAcc+=z,X.helloAcc>=1.2)X.helloAcc=0,X0({t:"hello",nick:X.nick,mode:X.mode}),a6()}if(X.sendAcc+=z,X.sendAcc>=0.04){X.sendAcc=0;let A9={t:"mv",x:+S.pos.x.toFixed(2),y:+S.pos.y.toFixed(2),z:+S.pos.z.toFixed(2),yaw:+S.yaw.toFixed(3),f:+c.toFixed(2),r:+KJ.toFixed(2),tb:qJ,ls:S.laserT>0,sh:S.shield>0||S.shieldT>0,hp:Math.ceil(S.hp),maxHp:S.maxHp};if(X.isHost&&X.mode==="coop")A9.bx=+YJ.position.x.toFixed(2),A9.by=+YJ.position.y.toFixed(2),A9.bz=+YJ.position.z.toFixed(2),A9.bhp=Math.ceil(s.hp),A9.bmax=s.maxHp,A9.bph=s.phase;j0(A9)}let AJ=1-Math.exp(-16*z);j.position.lerp(X.remote.targetPos,AJ);let pJ=X.remote.targetYaw-X.remote.yaw;while(pJ>Math.PI)pJ-=Math.PI*2;while(pJ<-Math.PI)pJ+=Math.PI*2;X.remote.yaw+=pJ*AJ,j.rotation.y=X.remote.yaw,j.rotation.z=-X.remote.right*0.16,j.rotation.x=X.remote.fwd*0.1;let u0=j.userData;u0.shieldDome.visible=X.remote.shield,u0.laserGroup.visible=X.remote.laser,u0.glassesMat.emissive.setHex(X.remote.laser?16716083:0),u0.glassesMat.emissiveIntensity=X.remote.laser?2.5:0;let $9=(X.remote.turbo?1.7:0.95)+Math.sin(B9*36)*0.15;u0.flames.forEach((A9)=>A9.scale.set(1,$9,1)),G(t,X.remote.nick,X.remote.hp,X.remote.maxHp)}for(let AJ=EJ.length-1;AJ>=0;AJ--){let pJ=EJ[AJ];if(pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=6*z,pJ.life-=z,pJ.life<=0)T.remove(pJ.mesh),EJ.splice(AJ,1)}}let n8=new x(S.pos.x,S.pos.y+2.2,S.pos.z),f9=new x(n8.x+Math.sin(HJ.yaw)*Math.cos(HJ.pitch)*HJ.dist,n8.y+Math.sin(HJ.pitch)*HJ.dist,n8.z+Math.cos(HJ.yaw)*Math.cos(HJ.pitch)*HJ.dist),s7=A(f9.x,f9.z)+1.5;if(f9.y<s7)f9.y=s7;a.position.lerp(f9,Math.min(1,z*8)),a.lookAt(n8),TH(Z8),e.render(T,a)}function zW(V,z){if(V.hp-=z,L("hit"),V.hp<=0&&!K.totemsCleared[V.idx]){K.totemsCleared[V.idx]=!0,V.group.visible=!1,L("ring");let m=K.totemsCleared.filter(Boolean).length;if(V0("Лапше-Тотем разрушен ("+m+"/3)!"),m===3)K.cores.ice=!0,K.chapter=4,Y(),J8(Z.ice_done);else Y()}}function kW(V){let z=S.pos.clone().add(new x(0,1.2,0)).sub(YJ.position).normalize(),m=d(V);m.position.copy(YJ.position),T.add(m);let c=z.multiplyScalar(V?28:36);if(cJ.push({mesh:m,vel:c,bomb:V,life:3.4}),X.enabled&&X.isHost&&X.connected&&X.mode==="coop")X0({t:"bossNoodle",x:m.position.x,y:m.position.y,z:m.position.z,vx:c.x,vy:c.y,vz:c.z,bomb:V})}function C$(V){if(!s.active)return;if(s.hp=Math.max(0,s.hp-V),s.hitFlash=0.14,L("hit"),s.hp<=0)if(s.active=!1,s9.classList.remove("open"),cJ.forEach((z)=>T.remove(z.mesh)),cJ.length=0,K.bossDefeated=!0,K.bossWins+=1,K.chapter=6,H(1500),Y(),L("win"),X.enabled&&X.isHost&&X.mode==="coop")X0({t:"bossWin"}),V0("Кооперативная победа! +1 500 монет!");else J8(Z.boss_victory)}if(K.chapter===1&&!K.talkedPlaza)setTimeout(()=>V0("Добро пожаловать в Schreba: open world! Подойди к Баристе Капучу [E]"),500);kH(),requestAnimationFrame(_W)})();})();
